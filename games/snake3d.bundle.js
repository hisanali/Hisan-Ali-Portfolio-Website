"use strict";(()=>{var Ef=Object.defineProperty;var Tf=(r,t,e)=>t in r?Ef(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var fa=(r,t,e)=>Tf(r,typeof t!="symbol"?t+"":t,e);var xu=0,Ih=1,vu=2;var Wr=1,yu=2,en=3,pn=0,ii=1,ce=2,xn=0,Kn=1,Xi=2,Ph=3,Dh=4,ro=5,Dn=100,_u=101,Mu=102,bu=103,wu=104,Su=200,ao=201,Eu=202,Tu=203,Ba=204,zs=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Du=211,Lu=212,Uu=213,Fu=214,oo=0,lo=1,ho=2,Jn=3,co=4,uo=5,fo=6,po=7,mo=0,Nu=1,zu=2,vn=0,Bu=1,ku=2,Ou=3,go=4,Hu=5,Vu=6,Gu=7,_h="attached",Wu="detached",Lh=300,as=301,os=302,js=303,xo=304,qr=306,Fi=1e3,Pn=1001,ka=1002,_i=1003,qu=1004;var Xr=1005;var Je=1006,vo=1007;var Bn=1008;var Yi=1009,Uh=1010,Fh=1011,$s=1012,yo=1013,kn=1014,zi=1015,nn=1016,_o=1017,Mo=1018,Zs=1020,Nh=35902,zh=35899,Bh=1021,kh=1022,Ye=1023,Bs=1026,Ks=1027,bo=1028,wo=1029,Oh=1030,So=1031;var Eo=1033,Yr=33776,jr=33777,$r=33778,Zr=33779,To=35840,Ao=35841,Ro=35842,Co=35843,Io=36196,Po=37492,Do=37496,Lo=37808,Uo=37809,Fo=37810,No=37811,zo=37812,Bo=37813,ko=37814,Oo=37815,Ho=37816,Vo=37817,Go=37818,Wo=37819,qo=37820,Xo=37821,Yo=36492,jo=36494,$o=36495,Zo=36283,Ko=36284,Jo=36285,Qo=36286;var Sr=2300,Oa=2301,Na=2302,Mh=2400,bh=2401,wh=2402;var Xu=3200,tl=3201;var el=0,Yu=1,yn="",Oe="srgb",Qn="srgb-linear",Er="linear",_e="srgb";var Zn=7680;var Sh=519,ju=512,$u=513,Zu=514,Hh=515,Ku=516,Ju=517,Qu=518,td=519,Eh=35044,Ci=35048;var Vh="300 es",Gi=2e3,Tr=2001;var mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jl=Math.PI/180,Ha=180/Math.PI;function Js(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function me(r,t,e){return Math.max(t,Math.min(e,r))}function Af(r,t){return(r%t+t)%t}function $l(r,t,e){return(1-e)*r+e*t}function xr(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function yi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var re=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],x=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==d||h!==p||c!==x){let m=1-o,f=l*d+h*p+c*x+u*g,v=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let b=Math.sqrt(_),E=Math.atan2(b,f*v);m=Math.sin(m*E)/b,o=Math.sin(o*E)/b}let y=o*v;if(l=l*m+d*y,h=h*m+p*y,c=c*m+x*y,u=u*m+g*y,m===1-o){let b=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=b,h*=b,c*=b,u*=b}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=s[a],d=s[a+1],p=s[a+2],x=s[a+3];return t[e]=o*x+c*u+l*p-h*d,t[e+1]=l*x+c*d+h*u-o*p,t[e+2]=h*x+c*p+o*d-l*u,t[e+3]=c*x-o*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),x=l(s/2);switch(a){case"XYZ":this._x=d*c*u+h*p*x,this._y=h*p*u-d*c*x,this._z=h*c*x+d*p*u,this._w=h*c*u-d*p*x;break;case"YXZ":this._x=d*c*u+h*p*x,this._y=h*p*u-d*c*x,this._z=h*c*x-d*p*u,this._w=h*c*u+d*p*x;break;case"ZXY":this._x=d*c*u-h*p*x,this._y=h*p*u+d*c*x,this._z=h*c*x+d*p*u,this._w=h*c*u-d*p*x;break;case"ZYX":this._x=d*c*u-h*p*x,this._y=h*p*u+d*c*x,this._z=h*c*x-d*p*u,this._w=h*c*u+d*p*x;break;case"YZX":this._x=d*c*u+h*p*x,this._y=h*p*u+d*c*x,this._z=h*c*x-d*p*u,this._w=h*c*u-d*p*x;break;case"XZY":this._x=d*c*u-h*p*x,this._y=h*p*u-d*c*x,this._z=h*c*x+d*p*u,this._w=h*c*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-h)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-h)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-s*l,this._y=n*c+a*l+s*o-i*h,this._z=s*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class r{constructor(t=0,e=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-s*u,this.z=n+l*u+s*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zl.copy(this).projectOnVector(t),this.sub(Zl)}reflect(t){return this.sub(Zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new H,Vc=new Ni,ae=class r{constructor(t,e,i,n,s,a,o,l,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h)}set(t,e,i,n,s,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],x=i[8],g=n[0],m=n[3],f=n[6],v=n[1],_=n[4],y=n[7],b=n[2],E=n[5],A=n[8];return s[0]=a*g+o*v+l*b,s[3]=a*m+o*_+l*E,s[6]=a*f+o*y+l*A,s[1]=h*g+c*v+u*b,s[4]=h*m+c*_+u*E,s[7]=h*f+c*y+u*A,s[2]=d*g+p*v+x*b,s[5]=d*m+p*_+x*E,s[8]=d*f+p*y+x*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*s*c+i*o*l+n*s*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*s,p=h*s-a*l,x=e*u+i*d+n*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(n*h-c*i)*g,t[2]=(o*i-n*a)*g,t[3]=d*g,t[4]=(c*e-n*l)*g,t[5]=(n*s-o*e)*g,t[6]=p*g,t[7]=(i*l-h*e)*g,t[8]=(a*e-i*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Kl.makeScale(t,e)),this}rotate(t){return this.premultiply(Kl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new ae;function Gh(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ks(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ed(){let r=ks("canvas");return r.style.display="block",r}var Gc={};function Os(r){r in Gc||(Gc[r]=!0,console.warn(r))}function id(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Wc=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let r={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_e&&(n.r=fn(n.r),n.g=fn(n.g),n.b=fn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===yn?Er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Qn]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:Wc,fromXYZ:qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Wc,fromXYZ:qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),r}var xe=Rf();function fn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ns(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var bs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=ks("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=fn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fn(e[i]/255)*255):e[i]=fn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cf=0,Hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Jl(n[a].image)):s.push(Jl(n[a]))}else s=Jl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Jl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Va.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var If=0,Ql=new H,li=class r extends mn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Pn,n=Pn,s=Je,a=Bn,o=Ye,l=Yi,h=r.DEFAULT_ANISOTROPY,c=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Js(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Lh;li.DEFAULT_ANISOTROPY=1;var Me=class r{constructor(t=0,e=0,i=0,n=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],x=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,y=(p+1)/2,b=(f+1)/2,E=(c+d)/4,A=(u+g)/4,R=(x+m)/4;return _>y&&_>b?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=E/i,s=A/i):y>b?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=E/n,s=R/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=A/s,n=R/s),this.set(i,n,s,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-c)/v,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let n={width:t,height:e,depth:i.depth},s=new li(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ji=class extends Ga{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ar=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=_i,this.minFilter=_i,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=_i,this.minFilter=_i,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(s,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),ma.subVectors(this.max,vr),ws.subVectors(t.a,vr),Ss.subVectors(t.b,vr),Es.subVectors(t.c,vr),Sn.subVectors(Ss,ws),En.subVectors(Es,Ss),Xn.subVectors(ws,Es);let e=[0,-Sn.z,Sn.y,0,-En.z,En.y,0,-Xn.z,Xn.y,Sn.z,0,-Sn.x,En.z,0,-En.x,Xn.z,0,-Xn.x,-Sn.y,Sn.x,0,-En.y,En.x,0,-Xn.y,Xn.x,0];return!th(e,ws,Ss,Es,ma)||(e=[1,0,0,0,1,0,0,0,1],!th(e,ws,Ss,Es,ma))?!1:(ga.crossVectors(Sn,En),e=[ga.x,ga.y,ga.z],th(e,ws,Ss,Es,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},on=[new H,new H,new H,new H,new H,new H,new H,new H],Oi=new H,pa=new mi,ws=new H,Ss=new H,Es=new H,Sn=new H,En=new H,Xn=new H,vr=new H,ma=new H,ga=new H,Yn=new H;function th(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Yn.fromArray(r,s);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=t.dot(Yn),h=e.dot(Yn),c=i.dot(Yn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Pf=new mi,yr=new H,eh=new H,Qe=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pf.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(yr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(eh)),this.expandByPoint(yr.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ln=new H,ih=new H,xa=new H,Tn=new H,nh=new H,va=new H,sh=new H,Vs=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ih.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(ih);let s=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=Tn.dot(this.direction),l=-Tn.dot(xa),h=Tn.lengthSq(),c=Math.abs(1-a*a),u,d,p,x;if(c>0)if(u=a*l-o,d=a*o-l,x=s*c,u>=0)if(d>=-x)if(d<=x){let g=1/c;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-x?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h):d<=x?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ih).addScaledVector(xa,d),p}intersectSphere(t,e){ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),n=ln.dot(ln)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,n,s){nh.subVectors(e,t),va.subVectors(i,t),sh.crossVectors(nh,va);let a=this.direction.dot(sh),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tn.subVectors(this.origin,t);let l=o*this.direction.dot(va.crossVectors(Tn,va));if(l<0)return null;let h=o*this.direction.dot(nh.cross(Tn));if(h<0||l+h>a)return null;let c=-o*Tn.dot(sh);return c<0?null:this.at(c/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class r{constructor(t,e,i,n,s,a,o,l,h,c,u,d,p,x,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h,c,u,d,p,x,g,m)}set(t,e,i,n,s,a,o,l,h,c,u,d,p,x,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Ts.setFromMatrixColumn(t,0).length(),s=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*c,p=a*u,x=o*c,g=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+x*h,e[5]=d-g*h,e[9]=-o*l,e[2]=g-d*h,e[6]=x+p*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,x=h*c,g=h*u;e[0]=d+g*o,e[4]=x*o-p,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-x,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,x=h*c,g=h*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*c,e[9]=g-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,p=a*u,x=o*c,g=o*u;e[0]=l*c,e[4]=x*h-p,e[8]=d*h+g,e[1]=l*u,e[5]=g*h+d,e[9]=p*h-x,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,x=o*l,g=o*h;e[0]=l*c,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,p=a*h,x=o*l,g=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+g,e[5]=a*c,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*c,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Lf)}lookAt(t,e,i){let n=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),An.crossVectors(i,Ti),An.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),An.crossVectors(i,Ti)),An.normalize(),ya.crossVectors(Ti,An),n[0]=An.x,n[4]=ya.x,n[8]=Ti.x,n[1]=An.y,n[5]=ya.y,n[9]=Ti.y,n[2]=An.z,n[6]=ya.z,n[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],f=i[14],v=i[3],_=i[7],y=i[11],b=i[15],E=n[0],A=n[4],R=n[8],w=n[12],S=n[1],M=n[5],C=n[9],F=n[13],N=n[2],P=n[6],D=n[10],O=n[14],z=n[3],W=n[7],Z=n[11],B=n[15];return s[0]=a*E+o*S+l*N+h*z,s[4]=a*A+o*M+l*P+h*W,s[8]=a*R+o*C+l*D+h*Z,s[12]=a*w+o*F+l*O+h*B,s[1]=c*E+u*S+d*N+p*z,s[5]=c*A+u*M+d*P+p*W,s[9]=c*R+u*C+d*D+p*Z,s[13]=c*w+u*F+d*O+p*B,s[2]=x*E+g*S+m*N+f*z,s[6]=x*A+g*M+m*P+f*W,s[10]=x*R+g*C+m*D+f*Z,s[14]=x*w+g*F+m*O+f*B,s[3]=v*E+_*S+y*N+b*z,s[7]=v*A+_*M+y*P+b*W,s[11]=v*R+_*C+y*D+b*Z,s[15]=v*w+_*F+y*O+b*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+s*l*u-n*h*u-s*o*d+i*h*d+n*o*p-i*l*p)+g*(+e*l*p-e*h*d+s*a*d-n*a*p+n*h*c-s*l*c)+m*(+e*h*u-e*o*p-s*a*u+i*a*p+s*o*c-i*h*c)+f*(-n*o*c-e*l*u+e*o*d+n*a*u-i*a*d+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],f=t[15],v=u*m*h-g*d*h+g*l*p-o*m*p-u*l*f+o*d*f,_=x*d*h-c*m*h-x*l*p+a*m*p+c*l*f-a*d*f,y=c*g*h-x*u*h+x*o*p-a*g*p-c*o*f+a*u*f,b=x*u*l-c*g*l-x*o*d+a*g*d+c*o*m-a*u*m,E=e*v+i*_+n*y+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=v*A,t[1]=(g*d*s-u*m*s-g*n*p+i*m*p+u*n*f-i*d*f)*A,t[2]=(o*m*s-g*l*s+g*n*h-i*m*h-o*n*f+i*l*f)*A,t[3]=(u*l*s-o*d*s-u*n*h+i*d*h+o*n*p-i*l*p)*A,t[4]=_*A,t[5]=(c*m*s-x*d*s+x*n*p-e*m*p-c*n*f+e*d*f)*A,t[6]=(x*l*s-a*m*s-x*n*h+e*m*h+a*n*f-e*l*f)*A,t[7]=(a*d*s-c*l*s+c*n*h-e*d*h-a*n*p+e*l*p)*A,t[8]=y*A,t[9]=(x*u*s-c*g*s-x*i*p+e*g*p+c*i*f-e*u*f)*A,t[10]=(a*g*s-x*o*s+x*i*h-e*g*h-a*i*f+e*o*f)*A,t[11]=(c*o*s-a*u*s-c*i*h+e*u*h+a*i*p-e*o*p)*A,t[12]=b*A,t[13]=(c*g*n-x*u*n+x*i*d-e*g*d-c*i*m+e*u*m)*A,t[14]=(x*o*n-a*g*n-x*i*l+e*g*l+a*i*m-e*o*m)*A,t[15]=(a*u*n-c*o*n+c*i*l-e*u*l-a*i*d+e*o*d)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,c=a+a,u=o+o,d=s*h,p=s*c,x=s*u,g=a*c,m=a*u,f=o*u,v=l*h,_=l*c,y=l*u,b=i.x,E=i.y,A=i.z;return n[0]=(1-(g+f))*b,n[1]=(p+y)*b,n[2]=(x-_)*b,n[3]=0,n[4]=(p-y)*E,n[5]=(1-(d+f))*E,n[6]=(m+v)*E,n[7]=0,n[8]=(x+_)*A,n[9]=(m-v)*A,n[10]=(1-(d+g))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Ts.set(n[0],n[1],n[2]).length(),a=Ts.set(n[4],n[5],n[6]).length(),o=Ts.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Hi.copy(this);let h=1/s,c=1/a,u=1/o;return Hi.elements[0]*=h,Hi.elements[1]*=h,Hi.elements[2]*=h,Hi.elements[4]*=c,Hi.elements[5]*=c,Hi.elements[6]*=c,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,n,s,a,o=Gi,l=!1){let h=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===Gi)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Tr)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Gi,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===Gi)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===Tr)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=x,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ts=new H,Hi=new qt,Df=new H(0,0,0),Lf=new H(1,1,1),An=new H,ya=new H,Ti=new H,Xc=new qt,Yc=new Ni,Mi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-me(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uf=0,jc=new H,As=new Ni,hn=new qt,_a=new H,_r=new H,Ff=new H,Nf=new Ni,$c=new H(1,0,0),Zc=new H(0,1,0),Kc=new H(0,0,1),Jc={type:"added"},zf={type:"removed"},Rs={type:"childadded",child:null},rh={type:"childremoved",child:null},De=class r extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new H,e=new Mi,i=new Ni,n=new H(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qt},normalMatrix:{value:new ae}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_a.copy(t):_a.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_r,_a,this.up):hn.lookAt(_a,_r,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),As.setFromRotationMatrix(hn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};De.DEFAULT_UP=new H(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new H,cn=new H,ah=new H,un=new H,Cs=new H,Is=new H,Qc=new H,oh=new H,lh=new H,hh=new H,ch=new Me,uh=new Me,dh=new Me,In=class r{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Vi.subVectors(t,e),n.cross(Vi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Vi.subVectors(n,e),cn.subVectors(i,e),ah.subVectors(t,e);let a=Vi.dot(Vi),o=Vi.dot(cn),l=Vi.dot(ah),h=cn.dot(cn),c=cn.dot(ah),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,x=(a*c-o*l)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,un.x),l.addScaledVector(a,un.y),l.addScaledVector(o,un.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return ch.setScalar(0),uh.setScalar(0),dh.setScalar(0),ch.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ch,s.x),a.addScaledVector(uh,s.y),a.addScaledVector(dh,s.z),a}static isFrontFacing(t,e,i,n){return Vi.subVectors(i,e),cn.subVectors(t,e),Vi.cross(cn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Vi.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Cs.subVectors(n,i),Is.subVectors(s,i),oh.subVectors(t,i);let l=Cs.dot(oh),h=Is.dot(oh);if(l<=0&&h<=0)return e.copy(i);lh.subVectors(t,n);let c=Cs.dot(lh),u=Is.dot(lh);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(i).addScaledVector(Cs,a);hh.subVectors(t,s);let p=Cs.dot(hh),x=Is.dot(hh);if(x>=0&&p<=x)return e.copy(s);let g=p*h-l*x;if(g<=0&&h>=0&&x<=0)return o=h/(h-x),e.copy(i).addScaledVector(Is,o);let m=c*x-p*u;if(m<=0&&u-c>=0&&p-x>=0)return Qc.subVectors(s,n),o=(u-c)/(u-c+(p-x)),e.copy(n).addScaledVector(Qc,o);let f=1/(m+g+d);return a=g*f,o=d*f,e.copy(i).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function fh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=Af(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=fh(a,s,t+1/3),this.g=fh(a,s,t),this.b=fh(a,s,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=Oe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fn(t.r),this.g=fn(t.g),this.b=fn(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return xe.workingToColorSpace(ai.copy(this),t),Math.round(me(ai.r*255,0,255))*65536+Math.round(me(ai.g*255,0,255))*256+Math.round(me(ai.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,s=ai.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Oe){xe.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Ma);let i=$l(Rn.h,Ma.h,e),n=$l(Rn.s,Ma.s,e),s=$l(Rn.l,Ma.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Yt;Yt.NAMES=nd;var Bf=0,Qi=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Kn,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=zs,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Kn&&(i.blending=this.blending),this.side!==pn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ba&&(i.blendSrc=this.blendSrc),this.blendDst!==zs&&(i.blendDst=this.blendDst),this.blendEquation!==Dn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ln=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dn=kf();function kf(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[l]=h|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function Of(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=me(r,-65504,65504),dn.floatView[0]=r;let t=dn.uint32View[0],e=t>>23&511;return dn.baseTable[e]+((t&8388607)>>dn.shiftTable[e])}function Hf(r){let t=r>>10;return dn.uint32View[0]=dn.mantissaTable[dn.offsetTable[t]+(r&1023)]+dn.exponentTable[t],dn.floatView[0]}var ts=class{static toHalfFloat(t){return Of(t)}static fromHalfFloat(t){return Hf(t)}},qe=new H,ba=new re,Vf=0,te=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Eh,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),i=yi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),i=yi(i,this.array),n=yi(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),i=yi(i,this.array),n=yi(n,this.array),s=yi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eh&&(t.usage=this.usage),t}};var es=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Cr=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _t=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gf=0,Ui=new qt,ph=new De,Ps=new H,Ai=new mi,Mr=new mi,Ze=new H,Vt=class r extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?Cr:es)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ae().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return ph.lookAt(t),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ai.setFromBufferAttribute(s),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Ai.min,Mr.min),Ai.expandByPoint(Ze),Ze.addVectors(Ai.max,Mr.max),Ai.expandByPoint(Ze)):(Ai.expandByPoint(Mr.min),Ai.expandByPoint(Mr.max))}Ai.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Ze.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ze));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ze.fromBufferAttribute(o,h),l&&(Ps.fromBufferAttribute(t,h),Ze.add(Ps)),n=Math.max(n,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new te(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new H,l[R]=new H;let h=new H,c=new H,u=new H,d=new re,p=new re,x=new re,g=new H,m=new H;function f(R,w,S){h.fromBufferAttribute(i,R),c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,w),x.fromBufferAttribute(s,S),c.sub(h),u.sub(h),p.sub(d),x.sub(d);let M=1/(p.x*x.y-x.x*p.y);isFinite(M)&&(g.copy(c).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(M),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(M),o[R].add(g),o[w].add(g),o[S].add(g),l[R].add(m),l[w].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,w=v.length;R<w;++R){let S=v[R],M=S.start,C=S.count;for(let F=M,N=M+C;F<N;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new H,y=new H,b=new H,E=new H;function A(R){b.fromBufferAttribute(n,R),E.copy(b);let w=o[R];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(E,w);let M=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,M)}for(let R=0,w=v.length;R<w;++R){let S=v[R],M=S.start,C=S.count;for(let F=M,N=M+C;F<N;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new H,s=new H,a=new H,o=new H,l=new H,h=new H,c=new H,u=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?p=l[g]*o.data.stride+o.offset:p=l[g]*c;for(let f=0;f<c;f++)d[x++]=h[p++]}return new te(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new qt,jn=new Vs,wa=new Qe,eu=new H,Sa=new H,Ea=new H,Ta=new H,mh=new H,Aa=new H,iu=new H,Ra=new H,Qt=class extends De{constructor(t=new Vt,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Aa.set(0,0,0);for(let l=0,h=s.length;l<h;l++){let c=o[l],u=s[l];c!==0&&(mh.fromBufferAttribute(u,t),a?Aa.addScaledVector(mh,c):Aa.addScaledVector(mh.sub(e),c))}e.add(Aa)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),jn.copy(t.ray).recast(t.near),!(wa.containsPoint(jn.origin)===!1&&(jn.intersectSphere(wa,eu)===null||jn.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(s).invert(),jn.copy(t.ray).applyMatrix4(tu),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=_;y<b;y+=3){let E=o.getX(y),A=o.getX(y+1),R=o.getX(y+2);n=Ca(this,f,t,i,h,c,u,E,A,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);n=Ca(this,a,t,i,h,c,u,v,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=a[m.materialIndex],v=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,b=_;y<b;y+=3){let E=y,A=y+1,R=y+2;n=Ca(this,f,t,i,h,c,u,E,A,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let v=m,_=m+1,y=m+2;n=Ca(this,a,t,i,h,c,u,v,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Wf(r,t,e,i,n,s,a,o){let l;if(t.side===ii?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===pn,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(r.matrixWorld);let h=e.ray.origin.distanceTo(Ra);return h<e.near||h>e.far?null:{distance:h,point:Ra.clone(),object:r}}function Ca(r,t,e,i,n,s,a,o,l,h){r.getVertexPosition(o,Sa),r.getVertexPosition(l,Ea),r.getVertexPosition(h,Ta);let c=Wf(r,t,e,i,Sa,Ea,Ta,iu);if(c){let u=new H;In.getBarycoord(iu,Sa,Ea,Ta,u),n&&(c.uv=In.getInterpolatedAttribute(n,o,l,h,u,new re)),s&&(c.uv1=In.getInterpolatedAttribute(s,o,l,h,u,new re)),a&&(c.normal=In.getInterpolatedAttribute(a,o,l,h,u,new H),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new H,materialIndex:0};In.getNormal(Sa,Ea,Ta,d.normal),c.face=d,c.barycoord=u}return c}var Gs=class r extends Vt{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,a,s,0),x("z","y","x",1,-1,i,e,-t,a,s,1),x("x","z","y",1,1,t,i,e,n,a,2),x("x","z","y",1,-1,t,i,-e,n,a,3),x("x","y","z",1,-1,t,e,i,n,s,4),x("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(u,2));function x(g,m,f,v,_,y,b,E,A,R,w){let S=y/A,M=b/R,C=y/2,F=b/2,N=E/2,P=A+1,D=R+1,O=0,z=0,W=new H;for(let Z=0;Z<D;Z++){let B=Z*M-F;for(let G=0;G<P;G++){let tt=G*S-C;W[g]=tt*v,W[m]=B*_,W[f]=N,h.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[f]=E>0?1:-1,c.push(W.x,W.y,W.z),u.push(G/A),u.push(1-Z/R),O+=1}}for(let Z=0;Z<R;Z++)for(let B=0;B<A;B++){let G=d+B+P*Z,tt=d+B+P*(Z+1),dt=d+(B+1)+P*(Z+1),it=d+(B+1)+P*Z;l.push(G,tt,it),l.push(tt,dt,it),z+=6}o.addGroup(p,z,w),p+=z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ci(r){let t={};for(let e=0;e<r.length;e++){let i=ls(r[e]);for(let n in i)t[n]=i[n]}return t}function qf(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Wh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var sd={clone:ls,merge:ci},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ir=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=new H,nu=new re,su=new re,oi=class extends Ir{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,nu,su),e.subVectors(su,nu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Ls=1,qa=class extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new oi(Ds,Ls,t,e);n.layers=this.layers,this.add(n);let s=new oi(Ds,Ls,t,e);s.layers=this.layers,this.add(s);let a=new oi(Ds,Ls,t,e);a.layers=this.layers,this.add(a);let o=new oi(Ds,Ls,t,e);o.layers=this.layers,this.add(o);let l=new oi(Ds,Ls,t,e);l.layers=this.layers,this.add(l);let h=new oi(Ds,Ls,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let h of e)this.remove(h);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Pr=class extends li{constructor(t=[],e=as,i,n,s,a,o,l,h,c){super(t,e,i,n,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xa=class extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Pr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Gs(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:xn});s.uniforms.tEquirect.value=e;let a=new Qt(n,s),o=e.minFilter;return e.minFilter===Bn&&(e.minFilter=Je),new qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Pe=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},jf={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(h,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,x=.005;h.inputState.pinching&&d>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Dr=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Lr=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ru=new H,au=new Me,ou=new Me,$f=new H,lu=new qt,Ia=new H,gh=new Qe,hu=new qt,xh=new Vs,is=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_h,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ia),this.boundingBox.expandByPoint(Ia)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ia),this.boundingSphere.expandByPoint(Ia)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gh.copy(this.boundingSphere),gh.applyMatrix4(n),t.ray.intersectsSphere(gh)!==!1&&(hu.copy(n).invert(),xh.copy(t.ray).applyMatrix4(hu),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,xh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;au.fromBufferAttribute(n.attributes.skinIndex,t),ou.fromBufferAttribute(n.attributes.skinWeight,t),ru.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let a=ou.getComponent(s);if(a!==0){let o=au.getComponent(s);lu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector($f.copy(ru).applyMatrix4(lu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Un=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wi=class extends li{constructor(t=null,e=1,i=1,n,s,a,o,l,h=_i,c=_i,u,d){super(null,a,o,l,h,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cu=new qt,Zf=new qt,ns=class r{constructor(t=[],e=[]){this.uuid=Js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:Zf;cu.multiplyMatrices(o,e[s]),cu.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Wi(e,t,t,Ye,zi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],a=e[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Un),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},bi=class extends te{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new qt,uu=new qt,Pa=[],du=new mi,Kf=new qt,br=new Qt,wr=new Qe,ti=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Kf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),du.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),wr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Us),uu.multiplyMatrices(i,Us),br.matrixWorld=uu,br.raycast(t,Pa);for(let a=0,o=Pa.length;a<o;a++){let l=Pa[a];l.instanceId=s,l.object=this,e.push(l)}Pa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wi(new Float32Array(n*this.count),n,this.count,bo,zi));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vh=new H,Jf=new H,Qf=new ae,Ki=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=vh.subVectors(i,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(vh),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qf.getNormalMatrix(t),n=this.coplanarPoint(vh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new Qe,tp=new re(.5,.5),Da=new H,Fn=class{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,s=new Ki,a=new Ki){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],h=s[3],c=s[4],u=s[5],d=s[6],p=s[7],x=s[8],g=s[9],m=s[10],f=s[11],v=s[12],_=s[13],y=s[14],b=s[15];if(n[0].setComponents(h-a,p-c,f-x,b-v).normalize(),n[1].setComponents(h+a,p+c,f+x,b+v).normalize(),n[2].setComponents(h+o,p+u,f+g,b+_).normalize(),n[3].setComponents(h-o,p-u,f-g,b-_).normalize(),i)n[4].setComponents(l,d,m,y).normalize(),n[5].setComponents(h-l,p-d,f-m,b-y).normalize();else if(n[4].setComponents(h-l,p-d,f-m,b-y).normalize(),e===Gi)n[5].setComponents(h+l,p+d,f+m,b+y).normalize();else if(e===Tr)n[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);let e=tp.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Da.x=n.normal.x>0?t.max.x:t.min.x,Da.y=n.normal.y>0?t.max.y:t.min.y,Da.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ya=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fu=new qt,Th=new Vs,La=new Qe,Ua=new H,qi=class extends De{constructor(t=new Vt,e=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(n),La.radius+=s,t.ray.intersectsSphere(La)===!1)return;fu.copy(n).invert(),Th.copy(t.ray).applyMatrix4(fu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p;x<g;x++){let m=h.getX(x);Ua.fromBufferAttribute(u,m),pu(Ua,m,l,n,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p;x<g;x++)Ua.fromBufferAttribute(u,x),pu(Ua,x,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function pu(r,t,e,i,n,s,a){let o=Th.distanceSqToPoint(r);if(o<e){let l=new H;Th.closestPointToPoint(r,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var hi=class extends li{constructor(t,e,i,n,s,a,o,l,h){super(t,e,i,n,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ur=class extends li{constructor(t,e,i=kn,n,s,a,o=_i,l=_i,h,c=Bs,u=1){if(c!==Bs&&c!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fr=class extends li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Nr=class r extends Vt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],l=[],h=new H,c=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*n;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qs=class r extends Vt{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],p=[],x=0,g=[],m=i/2,f=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(p,2));function v(){let y=new H,b=new H,E=0,A=(e-t)/i;for(let R=0;R<=s;R++){let w=[],S=R/s,M=S*(e-t)+t;for(let C=0;C<=n;C++){let F=C/n,N=F*l+o,P=Math.sin(N),D=Math.cos(N);b.x=M*P,b.y=-S*i+m,b.z=M*D,u.push(b.x,b.y,b.z),y.set(P,A,D).normalize(),d.push(y.x,y.y,y.z),p.push(F,1-S),w.push(x++)}g.push(w)}for(let R=0;R<n;R++)for(let w=0;w<s;w++){let S=g[w][R],M=g[w+1][R],C=g[w+1][R+1],F=g[w][R+1];(t>0||w!==0)&&(c.push(S,M,F),E+=3),(e>0||w!==s-1)&&(c.push(M,C,F),E+=3)}h.addGroup(f,E,0),f+=E}function _(y){let b=x,E=new re,A=new H,R=0,w=y===!0?t:e,S=y===!0?1:-1;for(let C=1;C<=n;C++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),x++;let M=x;for(let C=0;C<=n;C++){let N=C/n*l+o,P=Math.cos(N),D=Math.sin(N);A.x=w*D,A.y=m*S,A.z=w*P,u.push(A.x,A.y,A.z),d.push(0,S,0),E.x=P*.5+.5,E.y=D*.5*S+.5,p.push(E.x,E.y),x++}for(let C=0;C<n;C++){let F=b+C,N=M+C;y===!0?c.push(N,N+1,F):c.push(N+1,N,F),R+=3}h.addGroup(f,R,y===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class r extends qs{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class r extends Vt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,p=[],x=[],g=[],m=[];for(let f=0;f<c;f++){let v=f*d-a;for(let _=0;_<h;_++){let y=_*u-s;x.push(y,-v,0),g.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let _=v+h*f,y=v+h*(f+1),b=v+1+h*(f+1),E=v+1+h*f;p.push(_,y,E),p.push(y,b,E)}this.setIndex(p),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(g,3)),this.setAttribute("uv",new _t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var gn=class r extends Vt{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new H,d=new H,p=[],x=[],g=[],m=[];for(let f=0;f<=i;f++){let v=[],_=f/i,y=0;f===0&&a===0?y=.5/e:f===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let E=b/e;u.x=-t*Math.cos(n+E*s)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(n+E*s)*Math.sin(a+_*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(E+y,1-_),v.push(h++)}c.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let _=c[f][v+1],y=c[f][v],b=c[f+1][v],E=c[f+1][v+1];(f!==0||a>0)&&p.push(_,y,E),(f!==i-1||l<Math.PI)&&p.push(y,b,E)}this.setIndex(p),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(g,3)),this.setAttribute("uv",new _t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var de=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tn=class extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xs=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fa(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ep(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ss=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$a=class extends ss{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case bh:s=t,o=2*e-i;break;case wh:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bh:a=t,l=2*i-e;break;case wh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(n-e),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,_=(-1-p)*m+(1.5+p)*g+.5*x,y=p*m-p*g;for(let b=0;b!==o;++b)s[b]=f*a[c+b]+v*a[h+b]+_*a[l+b]+y*a[u+b];return s}},Za=class extends ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)s[d]=a[h+d]*u+a[l+d]*c;return s}},Ka=class extends ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fa(e,this.TimeBufferType),this.values=Fa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fa(t.times,Array),values:Fa(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&ep(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Na,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Oa;var Nn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Nn.prototype.ValueTypeName="bool";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Sr;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Ja.prototype.ValueTypeName="color";var Qa=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Qa.prototype.ValueTypeName="number";var to=class extends ss{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)Ni.slerpFlat(s,0,a,h-o,a,h,l);return s}},Br=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends Ri{constructor(t,e,i){super(t,e,i)}};zn.prototype.ValueTypeName="string";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=Sr;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};eo.prototype.ValueTypeName="vector";var za={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},io=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],x=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rd=new io,Ys=class{constructor(t){this.manager=t!==void 0?t:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=new WeakMap,no=class extends Ys{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=Fs.get(a);u===void 0&&(u=[],Fs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=ks("img");function l(){c(),e&&e(this);let u=Fs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Fs.delete(this),s.manager.itemEnd(t)}function h(u){c(),n&&n(u),za.remove(`image:${t}`);let d=Fs.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}Fs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),za.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var kr=class extends Ys{constructor(t){super(t)}load(t,e,i,n){let s=new li,a=new no(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,n),s}},Or=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Hr=class extends Or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yh=new qt,mu=new H,gu=new H,Ah=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Yi,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fn,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),yh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Vr=class extends Ir{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends Ah{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rs=class extends Vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var so=class extends oi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var qh="\\[\\]\\.:\\/",ip=new RegExp("["+qh+"]","g"),Xh="[^"+qh+"]",np="[^"+qh.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",Xh),rp=/(WCOD+)?/.source.replace("WCOD",np),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),lp=new RegExp("^"+sp+rp+ap+op+"$"),hp=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let n=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ip,"")}static parseTrackName(t){let e=lp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);hp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Ch;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);function Yh(r,t,e,i){let n=cp(i);switch(e){case Bh:return r*t;case bo:return r*t/n.components*n.byteLength;case wo:return r*t/n.components*n.byteLength;case Oh:return r*t*2/n.components*n.byteLength;case So:return r*t*2/n.components*n.byteLength;case kh:return r*t*3/n.components*n.byteLength;case Ye:return r*t*4/n.components*n.byteLength;case Eo:return r*t*4/n.components*n.byteLength;case Yr:case jr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $r:case Zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Co:return Math.max(r,16)*Math.max(t,8)/4;case To:case Ro:return Math.max(r,8)*Math.max(t,8)/2;case Io:case Po:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case No:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case qo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Yo:case jo:case $o:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Zo:case Ko:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Jo:case Qo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(r){switch(r){case Yi:case Uh:return{byteLength:1,components:1};case $s:case Fh:case nn:return{byteLength:2,components:1};case _o:case Mo:return{byteLength:2,components:4};case kn:case yo:case zi:return{byteLength:4,components:1};case Nh:case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cd(){let r=null,t=!1,e=null,i=null;function n(s,a){e(s,a),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function xp(r){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(r.bindBuffer(h,o),u.length===0)r.bufferSubData(h,0,c);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];r.bufferSubData(h,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:s,update:a}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,E0=`#define DISTANCE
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
}`,T0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,$0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:vp,alphahash_pars_fragment:yp,alphamap_fragment:_p,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Sp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Ip,iridescence_fragment:Pp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Lp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Np,color_fragment:zp,color_pars_fragment:Bp,color_pars_vertex:kp,color_vertex:Op,common:Hp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:qp,emissivemap_fragment:Xp,emissivemap_pars_fragment:Yp,colorspace_fragment:jp,colorspace_pars_fragment:$p,envmap_fragment:Zp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:cm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:im,fog_fragment:nm,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:lm,lights_pars_begin:hm,lights_toon_fragment:um,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:vm,lights_fragment_end:ym,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Sm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Im,morphcolor_vertex:Pm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Um,normal_fragment_begin:Fm,normal_fragment_maps:Nm,normal_pars_fragment:zm,normal_pars_vertex:Bm,normal_vertex:km,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:qm,packing:Xm,premultiplied_alpha_fragment:Ym,project_vertex:jm,dithering_fragment:$m,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:t0,shadowmap_vertex:e0,shadowmask_pars_fragment:i0,skinbase_vertex:n0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:a0,specularmap_fragment:o0,specularmap_pars_fragment:l0,tonemapping_fragment:h0,tonemapping_pars_fragment:c0,transmission_fragment:u0,transmission_pars_fragment:d0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:x0,background_frag:v0,backgroundCube_vert:y0,backgroundCube_frag:_0,cube_vert:M0,cube_frag:b0,depth_vert:w0,depth_frag:S0,distanceRGBA_vert:E0,distanceRGBA_frag:T0,equirect_vert:A0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:I0,meshbasic_vert:P0,meshbasic_frag:D0,meshlambert_vert:L0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:N0,meshnormal_vert:z0,meshnormal_frag:B0,meshphong_vert:k0,meshphong_frag:O0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:q0,points_frag:X0,shadow_vert:Y0,shadow_frag:j0,sprite_vert:$0,sprite_frag:Z0},Et={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},sn={basic:{uniforms:ci([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:ci([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:ci([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:ci([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:ci([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:ci([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:ci([Et.points,Et.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:ci([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:ci([Et.common,Et.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:ci([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:ci([Et.sprite,Et.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:ci([Et.common,Et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:ci([Et.lights,Et.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};sn.physical={uniforms:ci([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var il={r:0,b:0,g:0},hs=new Mi,K0=new qt;function J0(r,t,e,i,n,s,a){let o=new Yt(0),l=s===!0?0:1,h,c,u=null,d=0,p=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function g(_){let y=!1,b=x(_);b===null?f(o,l):b&&b.isColor&&(f(b,1),y=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,y){let b=x(y);b&&(b.isCubeTexture||b.mapping===qr)?(c===void 0&&(c=new Qt(new Gs(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:ls(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),hs.copy(y.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(hs)),c.material.toneMapped=xe.getTransfer(b.colorSpace)!==_e,(u!==b||d!==b.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,p=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Qt(new ei(2,2),new Le({name:"BackgroundMaterial",uniforms:ls(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=xe.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,p=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function f(_,y){_.getRGB(il,Wh(r)),i.buffers.color.setClear(il.r,il.g,il.b,y,a)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:g,addToRenderList:m,dispose:v}}function Q0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(S,M,C,F,N){let P=!1,D=u(F,C,M);s!==D&&(s=D,h(s.object)),P=p(S,F,C,N),P&&x(S,F,C,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,y(S,M,C,F),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return r.createVertexArray()}function h(S){return r.bindVertexArray(S)}function c(S){return r.deleteVertexArray(S)}function u(S,M,C){let F=C.wireframe===!0,N=i[S.id];N===void 0&&(N={},i[S.id]=N);let P=N[M.id];P===void 0&&(P={},N[M.id]=P);let D=P[F];return D===void 0&&(D=d(l()),P[F]=D),D}function d(S){let M=[],C=[],F=[];for(let N=0;N<e;N++)M[N]=0,C[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:C,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,M,C,F){let N=s.attributes,P=M.attributes,D=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let Z=N[z],B=P[z];if(B===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),Z===void 0||Z.attribute!==B||B&&Z.data!==B.data)return!0;D++}return s.attributesNum!==D||s.index!==F}function x(S,M,C,F){let N={},P=M.attributes,D=0,O=C.getAttributes();for(let z in O)if(O[z].location>=0){let Z=P[z];Z===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));let B={};B.attribute=Z,Z&&Z.data&&(B.data=Z.data),N[z]=B,D++}s.attributes=N,s.attributesNum=D,s.index=F}function g(){let S=s.newAttributes;for(let M=0,C=S.length;M<C;M++)S[M]=0}function m(S){f(S,0)}function f(S,M){let C=s.newAttributes,F=s.enabledAttributes,N=s.attributeDivisors;C[S]=1,F[S]===0&&(r.enableVertexAttribArray(S),F[S]=1),N[S]!==M&&(r.vertexAttribDivisor(S,M),N[S]=M)}function v(){let S=s.newAttributes,M=s.enabledAttributes;for(let C=0,F=M.length;C<F;C++)M[C]!==S[C]&&(r.disableVertexAttribArray(C),M[C]=0)}function _(S,M,C,F,N,P,D){D===!0?r.vertexAttribIPointer(S,M,C,N,P):r.vertexAttribPointer(S,M,C,F,N,P)}function y(S,M,C,F){g();let N=F.attributes,P=C.getAttributes(),D=M.defaultAttributeValues;for(let O in P){let z=P[O];if(z.location>=0){let W=N[O];if(W===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){let Z=W.normalized,B=W.itemSize,G=t.get(W);if(G===void 0)continue;let tt=G.buffer,dt=G.type,it=G.bytesPerElement,X=dt===r.INT||dt===r.UNSIGNED_INT||W.gpuType===yo;if(W.isInterleavedBufferAttribute){let q=W.data,rt=q.stride,ot=W.offset;if(q.isInstancedInterleavedBuffer){for(let J=0;J<z.locationSize;J++)f(z.location+J,q.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<z.locationSize;J++)m(z.location+J);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let J=0;J<z.locationSize;J++)_(z.location+J,B/z.locationSize,dt,Z,rt*it,(ot+B/z.locationSize*J)*it,X)}else{if(W.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)f(z.location+q,W.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let q=0;q<z.locationSize;q++)m(z.location+q);r.bindBuffer(r.ARRAY_BUFFER,tt);for(let q=0;q<z.locationSize;q++)_(z.location+q,B/z.locationSize,dt,Z,B*it,B/z.locationSize*q*it,X)}}else if(D!==void 0){let Z=D[O];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(z.location,Z);break;case 3:r.vertexAttrib3fv(z.location,Z);break;case 4:r.vertexAttrib4fv(z.location,Z);break;default:r.vertexAttrib1fv(z.location,Z)}}}}v()}function b(){R();for(let S in i){let M=i[S];for(let C in M){let F=M[C];for(let N in F)c(F[N].object),delete F[N];delete M[C]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let M=i[S.id];for(let C in M){let F=M[C];for(let N in F)c(F[N].object),delete F[N];delete M[C]}delete i[S.id]}function A(S){for(let M in i){let C=i[M];if(C[S.id]===void 0)continue;let F=C[S.id];for(let N in F)c(F[N].object),delete F[N];delete C[S.id]}}function R(){w(),a=!0,s!==n&&(s=n,h(s.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function tg(r,t,e){let i;function n(h){i=h}function s(h,c){r.drawArrays(i,h,c),e.update(c,i,1)}function a(h,c,u){u!==0&&(r.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x];e.update(p,i,1)}function l(h,c,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)a(h[x],c[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,c,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=c[g]*d[g];e.update(x,i,1)}}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function eg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Ye&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yi&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zi&&!R)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:E}}function ig(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Ki,o=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=r.get(u);if(!n||x===null||x.length===0||s&&!m)s?c(null):h();else{let v=s?0:i,_=v*4,y=f.clippingState||null;l.value=y,y=c(x,d,_,p);for(let b=0;b!==_;++b)y[b]=e[b];f.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let f=p+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=p;_!==g;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function ng(r){let t=new WeakMap;function e(a,o){return o===js?a.mapping=as:o===xo&&(a.mapping=os),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===js||o===xo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Xa(l.height);return h.fromEquirectangularTexture(r,a),t.set(a,h),a.addEventListener("dispose",n),e(h.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var tr=4,ad=[.125,.215,.35,.446,.526,.582],ds=20,jh=new Vr,od=new Yt,$h=null,Zh=0,Kh=0,Jh=!1,us=(1+Math.sqrt(5))/2,Qs=1/us,ld=[new H(-us,Qs,0),new H(us,Qs,0),new H(-Qs,0,us),new H(Qs,0,us),new H(0,us,-Qs),new H(0,us,Qs),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],sg=new H,ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=sg}=s;$h=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($h,Zh,Kh),this._renderer.xr.enabled=Jh,t.scissorTest=!1,nl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$h=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:nn,format:Ye,colorSpace:Qn,depthBuffer:!1},n=hd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(s)),this._blurMaterial=ag(s,t,e)}return n}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,jh)}_sceneToCubeUV(t,e,i,n,s){let l=new oi(90,1,e,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(od),u.toneMapping=vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let g=new Ln({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),m=new Qt(new Gs,g),f=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,f=!0):(g.color.copy(od),f=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,h[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[_],s.y,s.z)):y===1?(l.up.set(0,0,h[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[_],s.z)):(l.up.set(0,h[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[_]));let b=this._cubeSize;nl(n,y*b,_>2?b:0,b,b),u.setRenderTarget(n),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===as||t.mapping===os;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;nl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,jh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ld[(n-s-1)%ld.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",s),this._halfBlur(a,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Qt(this._lodPlanes[n],h),d=h.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ds-1),g=s/x,m=isFinite(s)?1+Math.floor(c*g):ds;m>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);let f=[],v=0;for(let A=0;A<ds;++A){let R=A/g,w=Math.exp(-R*R/2);f.push(w),A===0?v+=w:A<m&&(v+=2*w)}for(let A=0;A<f.length;A++)f[A]=f[A]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-i;let y=this._sizeLods[n],b=3*y*(n>_-tr?n-_+tr:0),E=4*(this._cubeSize-y);nl(e,b,E,3*y,2*y),l.setRenderTarget(e),l.render(u,jh)}};function rg(r){let t=[],e=[],i=[],n=r,s=r-tr+1+ad.length;for(let a=0;a<s;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>r-tr?l=ad[a-r+tr-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,x=6,g=3,m=2,f=1,v=new Float32Array(g*x*p),_=new Float32Array(m*x*p),y=new Float32Array(f*x*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,R=E>2?0:-1,w=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(w,g*x*E),_.set(d,m*x*E);let S=[E,E,E,E,E,E];y.set(S,f*x*E)}let b=new Vt;b.setAttribute("position",new te(v,g)),b.setAttribute("uv",new te(_,m)),b.setAttribute("faceIndex",new te(y,f)),t.push(b),n>tr&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hd(r,t,e){let i=new Ji(r,t,e);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nl(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function ag(r,t,e){let i=new Float32Array(ds),n=new H(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:lc(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function cd(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function ud(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function og(r){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===js||l===xo,c=l===as||l===os;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ir(r)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&n(p)?(e===null&&(e=new ir(r)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function n(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function s(o){let l=o.target;l.removeEventListener("dispose",s);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function lg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Os("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function hg(r,t,e,i){let n={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete n[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",a),n[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],r.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],E=v[_+1],A=v[_+2];d.push(b,E,E,A,A,b)}}else if(x!==void 0){let v=x.array;g=x.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,E=_+1,A=_+2;d.push(b,E,E,A,A,b)}}else return;let m=new(Gh(d)?Cr:es)(d,1);m.version=g;let f=s.get(u);f&&t.remove(f),s.set(u,m)}function c(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function cg(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){r.drawElements(i,p,s,d*a),e.update(p,i,1)}function h(d,p,x){x!==0&&(r.drawElementsInstanced(i,p,s,d*a,x),e.update(p,i,x))}function c(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];e.update(m,i,1)}function u(d,p,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,g,0,x);let f=0;for(let v=0;v<x;v++)f+=p[v]*g[v];e.update(f,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function ug(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function dg(r,t,e){let i=new WeakMap,n=new Me;function s(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let y=o.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*b*4*u),A=new Ar(E,y,b,u);A.type=zi,A.needsUpdate=!0;let R=_*4;for(let S=0;S<u;S++){let M=m[S],C=f[S],F=v[S],N=y*b*4*S;for(let P=0;P<M.count;P++){let D=P*R;p===!0&&(n.fromBufferAttribute(M,P),E[N+D+0]=n.x,E[N+D+1]=n.y,E[N+D+2]=n.z,E[N+D+3]=0),x===!0&&(n.fromBufferAttribute(C,P),E[N+D+4]=n.x,E[N+D+5]=n.y,E[N+D+6]=n.z,E[N+D+7]=0),g===!0&&(n.fromBufferAttribute(F,P),E[N+D+8]=n.x,E[N+D+9]=n.y,E[N+D+10]=n.z,E[N+D+11]=F.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new re(y,b)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<h.length;g++)p+=h[g];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function fg(r,t,e,i){let n=new WeakMap;function s(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return u}function a(){n=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:s,dispose:a}}var Id=new li,dd=new Ur(1,1),Pd=new Ar,Dd=new Wa,Ld=new Pr,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function nr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=fd[n];if(s===void 0&&(s=new Float32Array(n),fd[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function je(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function $e(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function al(r,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function pg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function mg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2fv(this.addr,t),$e(e,t)}}function gg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;r.uniform3fv(this.addr,t),$e(e,t)}}function xg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4fv(this.addr,t),$e(e,t)}}function vg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(je(e,i))return;xd.set(i),r.uniformMatrix2fv(this.addr,!1,xd),$e(e,i)}}function yg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(je(e,i))return;gd.set(i),r.uniformMatrix3fv(this.addr,!1,gd),$e(e,i)}}function _g(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(je(e,i))return;md.set(i),r.uniformMatrix4fv(this.addr,!1,md),$e(e,i)}}function Mg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function bg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2iv(this.addr,t),$e(e,t)}}function wg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3iv(this.addr,t),$e(e,t)}}function Sg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4iv(this.addr,t),$e(e,t)}}function Eg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Tg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;r.uniform2uiv(this.addr,t),$e(e,t)}}function Ag(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;r.uniform3uiv(this.addr,t),$e(e,t)}}function Rg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;r.uniform4uiv(this.addr,t),$e(e,t)}}function Cg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(dd.compareFunction=Hh,s=dd):s=Id,e.setTexture2D(t||s,n)}function Ig(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Dd,n)}function Pg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ld,n)}function Dg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Pd,n)}function Lg(r){switch(r){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return vg;case 35675:return yg;case 35676:return _g;case 5124:case 35670:return Mg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ug(r,t){r.uniform1fv(this.addr,t)}function Fg(r,t){let e=nr(t,this.size,2);r.uniform2fv(this.addr,e)}function Ng(r,t){let e=nr(t,this.size,3);r.uniform3fv(this.addr,e)}function zg(r,t){let e=nr(t,this.size,4);r.uniform4fv(this.addr,e)}function Bg(r,t){let e=nr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function kg(r,t){let e=nr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Og(r,t){let e=nr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Hg(r,t){r.uniform1iv(this.addr,t)}function Vg(r,t){r.uniform2iv(this.addr,t)}function Gg(r,t){r.uniform3iv(this.addr,t)}function Wg(r,t){r.uniform4iv(this.addr,t)}function qg(r,t){r.uniform1uiv(this.addr,t)}function Xg(r,t){r.uniform2uiv(this.addr,t)}function Yg(r,t){r.uniform3uiv(this.addr,t)}function jg(r,t){r.uniform4uiv(this.addr,t)}function $g(r,t,e){let i=this.cache,n=t.length,s=al(e,n);je(i,s)||(r.uniform1iv(this.addr,s),$e(i,s));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Id,s[a])}function Zg(r,t,e){let i=this.cache,n=t.length,s=al(e,n);je(i,s)||(r.uniform1iv(this.addr,s),$e(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Dd,s[a])}function Kg(r,t,e){let i=this.cache,n=t.length,s=al(e,n);je(i,s)||(r.uniform1iv(this.addr,s),$e(i,s));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Ld,s[a])}function Jg(r,t,e){let i=this.cache,n=t.length,s=al(e,n);je(i,s)||(r.uniform1iv(this.addr,s),$e(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Pd,s[a])}function Qg(r){switch(r){case 5126:return Ug;case 35664:return Fg;case 35665:return Ng;case 35666:return zg;case 35674:return Bg;case 35675:return kg;case 35676:return Og;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return qg;case 36294:return Xg;case 36295:return Yg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Jg}}var tc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},ec=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}},ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function vd(r,t){r.seq.push(t),r.map[t.id]=t}function tx(r,t,e){let i=r.name,n=i.length;for(Qh.lastIndex=0;;){let s=Qh.exec(i),a=Qh.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){vd(e,h===void 0?new tc(o,r,t):new ec(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new ic(o),vd(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),a=t.getUniformLocation(e,s.name);tx(s,a,this)}}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function yd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var ex=37297,ix=0;function nx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var _d=new ae;function sx(r){xe._getMatrix(_d,xe.workingColorSpace,r);let t=`mat3( ${_d.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(r)){case Er:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Md(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+nx(r.getShaderSource(t),o)}else return s}function rx(r,t){let e=sx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ax(r,t){let e;switch(t){case Bu:e="Linear";break;case ku:e="Reinhard";break;case Ou:e="Cineon";break;case go:e="ACESFilmic";break;case Vu:e="AgX";break;case Gu:e="Neutral";break;case Hu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sl=new H;function ox(){xe.getLuminanceCoefficients(sl);let r=sl.x.toFixed(4),t=sl.y.toFixed(4),e=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function hx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Kr(r){return r!==""}function bd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(r){return r.replace(ux,fx)}var dx=new Map;function fx(r,t){let e=oe[t];if(e===void 0){let i=dx.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(r){return r.replace(px,mx)}function mx(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ed(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function gx(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Wr?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===yu?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===en&&(t="SHADOWMAP_TYPE_VSM"),t}function xx(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case as:case os:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function vx(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===os&&(t="ENVMAP_MODE_REFRACTION"),t}function yx(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case mo:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case zu:t="ENVMAP_BLENDING_ADD";break}return t}function _x(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Mx(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gx(e),h=xx(e),c=vx(e),u=yx(e),d=_x(e),p=lx(e),x=hx(s),g=n.createProgram(),m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Kr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Kr).join(`
`),f.length>0&&(f+=`
`)):(m=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),f=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?oe.tonemapping_pars_fragment:"",e.toneMapping!==vn?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,rx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=nc(a),a=bd(a,e),a=wd(a,e),o=nc(o),o=bd(o,e),o=wd(o,e),a=Sd(a),o=Sd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=v+m+a,y=v+f+o,b=yd(n,n.VERTEX_SHADER,_),E=yd(n,n.FRAGMENT_SHADER,y);n.attachShader(g,b),n.attachShader(g,E),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function A(M){if(r.debug.checkShaderErrors){let C=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(b)||"",N=n.getShaderInfoLog(E)||"",P=C.trim(),D=F.trim(),O=N.trim(),z=!0,W=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,b,E);else{let Z=Md(n,b,"vertex"),B=Md(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+P+`
`+Z+`
`+B)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||O==="")&&(W=!1);W&&(M.diagnostics={runnable:z,programLog:P,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:f}})}n.deleteShader(b),n.deleteShader(E),R=new er(n,g),w=cx(n,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(g,ex)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=E,this}var bx=0,sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rc(t),e.set(t,i)),i}},rc=class{constructor(t){this.id=bx++,this.code=t,this.usedTimes=0}};function wx(r,t,e,i,n,s,a){let o=new Rr,l=new sc,h=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,S,M,C,F){let N=C.fog,P=F.geometry,D=w.isMeshStandardMaterial?C.environment:null,O=(w.isMeshStandardMaterial?e:t).get(w.envMap||D),z=O&&O.mapping===qr?O.image.height:null,W=x[w.type];w.precision!==null&&(p=n.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,B=Z!==void 0?Z.length:0,G=0;P.morphAttributes.position!==void 0&&(G=1),P.morphAttributes.normal!==void 0&&(G=2),P.morphAttributes.color!==void 0&&(G=3);let tt,dt,it,X;if(W){let ye=sn[W];tt=ye.vertexShader,dt=ye.fragmentShader}else tt=w.vertexShader,dt=w.fragmentShader,l.update(w),it=l.getVertexShaderID(w),X=l.getFragmentShaderID(w);let q=r.getRenderTarget(),rt=r.state.buffers.depth.getReversed(),ot=F.isInstancedMesh===!0,J=F.isBatchedMesh===!0,lt=!!w.map,vt=!!w.matcap,U=!!O,Ut=!!w.aoMap,wt=!!w.lightMap,St=!!w.bumpMap,gt=!!w.normalMap,se=!!w.displacementMap,Mt=!!w.emissiveMap,Ot=!!w.metalnessMap,he=!!w.roughnessMap,Dt=w.anisotropy>0,L=w.clearcoat>0,T=w.dispersion>0,Y=w.iridescence>0,K=w.sheen>0,ht=w.transmission>0,nt=Dt&&!!w.anisotropyMap,Lt=L&&!!w.clearcoatMap,yt=L&&!!w.clearcoatNormalMap,Ft=L&&!!w.clearcoatRoughnessMap,Nt=Y&&!!w.iridescenceMap,ft=Y&&!!w.iridescenceThicknessMap,Rt=K&&!!w.sheenColorMap,Kt=K&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,Ct=!!w.specularColorMap,le=!!w.specularIntensityMap,V=ht&&!!w.transmissionMap,xt=ht&&!!w.thicknessMap,bt=!!w.gradientMap,Bt=!!w.alphaMap,pt=w.alphaTest>0,ct=!!w.alphaHash,Ht=!!w.extensions,ie=vn;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ie=r.toneMapping);let Te={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:tt,fragmentShader:dt,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:X,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:J,batchingColor:J&&F._colorsTexture!==null,instancing:ot,instancingColor:ot&&F.instanceColor!==null,instancingMorph:ot&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?r.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Qn,alphaToCoverage:!!w.alphaToCoverage,map:lt,matcap:vt,envMap:U,envMapMode:U&&O.mapping,envMapCubeUVHeight:z,aoMap:Ut,lightMap:wt,bumpMap:St,normalMap:gt,displacementMap:d&&se,emissiveMap:Mt,normalMapObjectSpace:gt&&w.normalMapType===Yu,normalMapTangentSpace:gt&&w.normalMapType===el,metalnessMap:Ot,roughnessMap:he,anisotropy:Dt,anisotropyMap:nt,clearcoat:L,clearcoatMap:Lt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ft,dispersion:T,iridescence:Y,iridescenceMap:Nt,iridescenceThicknessMap:ft,sheen:K,sheenColorMap:Rt,sheenRoughnessMap:Kt,specularMap:Wt,specularColorMap:Ct,specularIntensityMap:le,transmission:ht,transmissionMap:V,thicknessMap:xt,gradientMap:bt,opaque:w.transparent===!1&&w.blending===Kn&&w.alphaToCoverage===!1,alphaMap:Bt,alphaTest:pt,alphaHash:ct,combine:w.combine,mapUv:lt&&g(w.map.channel),aoMapUv:Ut&&g(w.aoMap.channel),lightMapUv:wt&&g(w.lightMap.channel),bumpMapUv:St&&g(w.bumpMap.channel),normalMapUv:gt&&g(w.normalMap.channel),displacementMapUv:se&&g(w.displacementMap.channel),emissiveMapUv:Mt&&g(w.emissiveMap.channel),metalnessMapUv:Ot&&g(w.metalnessMap.channel),roughnessMapUv:he&&g(w.roughnessMap.channel),anisotropyMapUv:nt&&g(w.anisotropyMap.channel),clearcoatMapUv:Lt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:yt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&g(w.sheenRoughnessMap.channel),specularMapUv:Wt&&g(w.specularMap.channel),specularColorMapUv:Ct&&g(w.specularColorMap.channel),specularIntensityMapUv:le&&g(w.specularIntensityMap.channel),transmissionMapUv:V&&g(w.transmissionMap.channel),thicknessMapUv:xt&&g(w.thicknessMap.channel),alphaMapUv:Bt&&g(w.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(gt||Dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(lt||Bt),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:G,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&M.length>0,shadowMapType:r.shadowMap.type,toneMapping:ie,decodeVideoTexture:lt&&w.map.isVideoTexture===!0&&xe.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:Mt&&w.emissiveMap.isVideoTexture===!0&&xe.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ce,flipSided:w.side===ii,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Te.vertexUv1s=h.has(1),Te.vertexUv2s=h.has(2),Te.vertexUv3s=h.has(3),h.clear(),Te}function f(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let M in w.defines)S.push(M),S.push(w.defines[M]);return w.isRawShaderMaterial===!1&&(v(S,w),_(S,w),S.push(r.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let S=x[w.type],M;if(S){let C=sn[S];M=sd.clone(C.uniforms)}else M=w.uniforms;return M}function b(w,S){let M;for(let C=0,F=c.length;C<F;C++){let N=c[C];if(N.cacheKey===S){M=N,++M.usedTimes;break}}return M===void 0&&(M=new Mx(r,S,w,s),c.push(M)),M}function E(w){if(--w.usedTimes===0){let S=c.indexOf(w);c[S]=c[c.length-1],c.pop(),w.destroy()}}function A(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:R}}function Sx(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ex(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Td(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Ad(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u,d,p,x,g,m){let f=r[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function o(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?i.push(f):p.transparent===!0?n.push(f):e.push(f)}function l(u,d,p,x,g,m){let f=a(u,d,p,x,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function h(u,d){e.length>1&&e.sort(u||Ex),i.length>1&&i.sort(d||Td),n.length>1&&n.sort(d||Td)}function c(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:o,unshift:l,finish:c,sort:h}}function Tx(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Ad,r.set(i,[a])):n>=s.length?(a=new Ad,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Ax(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Yt};break;case"SpotLight":e={position:new H,direction:new H,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new H,halfWidth:new H,halfHeight:new H};break}return r[t.id]=e,e}}}function Rx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Cx=0;function Ix(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Px(r){let t=new Ax,e=Rx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new H);let n=new H,s=new qt,a=new qt;function o(h){let c=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,x=0,g=0,m=0,f=0,v=0,_=0,y=0,b=0,E=0,A=0;h.sort(Ix);for(let w=0,S=h.length;w<S;w++){let M=h[w],C=M.color,F=M.intensity,N=M.distance,P=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)c+=C.r*F,u+=C.g*F,d+=C.b*F;else if(M.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(M.sh.coefficients[D],F);A++}else if(M.isDirectionalLight){let D=t.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let O=M.shadow,z=e.get(M);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=M.shadow.matrix,v++}i.directional[p]=D,p++}else if(M.isSpotLight){let D=t.get(M);D.position.setFromMatrixPosition(M.matrixWorld),D.color.copy(C).multiplyScalar(F),D.distance=N,D.coneCos=Math.cos(M.angle),D.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),D.decay=M.decay,i.spot[g]=D;let O=M.shadow;if(M.map&&(i.spotLightMap[b]=M.map,b++,O.updateMatrices(M),M.castShadow&&E++),i.spotLightMatrix[g]=O.matrix,M.castShadow){let z=e.get(M);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[g]=z,i.spotShadowMap[g]=P,y++}g++}else if(M.isRectAreaLight){let D=t.get(M);D.color.copy(C).multiplyScalar(F),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=D,m++}else if(M.isPointLight){let D=t.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),D.distance=M.distance,D.decay=M.decay,M.castShadow){let O=M.shadow,z=e.get(M);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[x]=z,i.pointShadowMap[x]=P,i.pointShadowMatrix[x]=M.shadow.matrix,_++}i.point[x]=D,x++}else if(M.isHemisphereLight){let D=t.get(M);D.skyColor.copy(M.color).multiplyScalar(F),D.groundColor.copy(M.groundColor).multiplyScalar(F),i.hemi[f]=D,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=A,i.version=Cx++)}function l(h,c){let u=0,d=0,p=0,x=0,g=0,m=c.matrixWorldInverse;for(let f=0,v=h.length;f<v;f++){let _=h[f];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Rd(r){let t=new Px(r),e=[],i=[];function n(c){h.camera=c,e.length=0,i.length=0}function s(c){e.push(c)}function a(c){i.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Dx(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Rd(r),t.set(n,[o])):s>=a.length?(o=new Rd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`;function Fx(r,t,e){let i=new Fn,n=new re,s=new re,a=new Me,o=new Xs({depthPacking:tl}),l=new ja,h={},c=e.maxTextureSize,u={[pn]:ii,[ii]:pn,[ce]:ce},d=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Lx,fragmentShader:Ux}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Vt;x.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let f=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=r.getRenderTarget(),S=r.getActiveCubeFace(),M=r.getActiveMipmapLevel(),C=r.state;C.setBlending(xn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=f!==en&&this.type===en,N=f===en&&this.type!==en;for(let P=0,D=E.length;P<D;P++){let O=E[P],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let W=z.getFrameExtents();if(n.multiply(W),s.copy(z.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/W.x),n.x=s.x*W.x,z.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/W.y),n.y=s.y*W.y,z.mapSize.y=s.y)),z.map===null||F===!0||N===!0){let B=this.type!==en?{minFilter:_i,magFilter:_i}:{};z.map!==null&&z.map.dispose(),z.map=new Ji(n.x,n.y,B),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();let Z=z.getViewportCount();for(let B=0;B<Z;B++){let G=z.getViewport(B);a.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),C.viewport(a),z.updateMatrices(O,B),i=z.getFrustum(),y(A,R,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===en&&v(z,R),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(w,S,M)};function v(E,A){let R=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ji(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,R,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,R,p,g,null)}function _(E,A,R,w){let S=null,M=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(M!==void 0)S=M;else if(S=R.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=S.uuid,F=A.uuid,N=h[C];N===void 0&&(N={},h[C]=N);let P=N[F];P===void 0&&(P=S.clone(),N[F]=P,A.addEventListener("dispose",b)),S=P}if(S.visible=A.visible,S.wireframe=A.wireframe,w===en?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=r.properties.get(S);C.light=R}return S}function y(E,A,R,w,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===en)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let F=t.update(E),N=E.material;if(Array.isArray(N)){let P=F.groups;for(let D=0,O=P.length;D<O;D++){let z=P[D],W=N[z.materialIndex];if(W&&W.visible){let Z=_(E,W,w,S);E.onBeforeShadow(r,E,A,R,F,Z,z),r.renderBufferDirect(R,null,F,Z,E,z),E.onAfterShadow(r,E,A,R,F,Z,z)}}}else if(N.visible){let P=_(E,N,w,S);E.onBeforeShadow(r,E,A,R,F,P,null),r.renderBufferDirect(R,null,F,P,E,null),E.onAfterShadow(r,E,A,R,F,P,null)}}let C=E.children;for(let F=0,N=C.length;F<N;F++)y(C[F],A,R,w,S)}function b(E){E.target.removeEventListener("dispose",b);for(let R in h){let w=h[R],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Nx={[oo]:lo,[ho]:fo,[co]:po,[Jn]:uo,[lo]:oo,[fo]:ho,[po]:co,[uo]:Jn};function zx(r,t){function e(){let V=!1,xt=new Me,bt=null,Bt=new Me(0,0,0,0);return{setMask:function(pt){bt!==pt&&!V&&(r.colorMask(pt,pt,pt,pt),bt=pt)},setLocked:function(pt){V=pt},setClear:function(pt,ct,Ht,ie,Te){Te===!0&&(pt*=ie,ct*=ie,Ht*=ie),xt.set(pt,ct,Ht,ie),Bt.equals(xt)===!1&&(r.clearColor(pt,ct,Ht,ie),Bt.copy(xt))},reset:function(){V=!1,bt=null,Bt.set(-1,0,0,0)}}}function i(){let V=!1,xt=!1,bt=null,Bt=null,pt=null;return{setReversed:function(ct){if(xt!==ct){let Ht=t.get("EXT_clip_control");ct?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),xt=ct;let ie=pt;pt=null,this.setClear(ie)}},getReversed:function(){return xt},setTest:function(ct){ct?q(r.DEPTH_TEST):rt(r.DEPTH_TEST)},setMask:function(ct){bt!==ct&&!V&&(r.depthMask(ct),bt=ct)},setFunc:function(ct){if(xt&&(ct=Nx[ct]),Bt!==ct){switch(ct){case oo:r.depthFunc(r.NEVER);break;case lo:r.depthFunc(r.ALWAYS);break;case ho:r.depthFunc(r.LESS);break;case Jn:r.depthFunc(r.LEQUAL);break;case co:r.depthFunc(r.EQUAL);break;case uo:r.depthFunc(r.GEQUAL);break;case fo:r.depthFunc(r.GREATER);break;case po:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Bt=ct}},setLocked:function(ct){V=ct},setClear:function(ct){pt!==ct&&(xt&&(ct=1-ct),r.clearDepth(ct),pt=ct)},reset:function(){V=!1,bt=null,Bt=null,pt=null,xt=!1}}}function n(){let V=!1,xt=null,bt=null,Bt=null,pt=null,ct=null,Ht=null,ie=null,Te=null;return{setTest:function(ye){V||(ye?q(r.STENCIL_TEST):rt(r.STENCIL_TEST))},setMask:function(ye){xt!==ye&&!V&&(r.stencilMask(ye),xt=ye)},setFunc:function(ye,an,Zi){(bt!==ye||Bt!==an||pt!==Zi)&&(r.stencilFunc(ye,an,Zi),bt=ye,Bt=an,pt=Zi)},setOp:function(ye,an,Zi){(ct!==ye||Ht!==an||ie!==Zi)&&(r.stencilOp(ye,an,Zi),ct=ye,Ht=an,ie=Zi)},setLocked:function(ye){V=ye},setClear:function(ye){Te!==ye&&(r.clearStencil(ye),Te=ye)},reset:function(){V=!1,xt=null,bt=null,Bt=null,pt=null,ct=null,Ht=null,ie=null,Te=null}}}let s=new e,a=new i,o=new n,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,v=null,_=null,y=null,b=null,E=null,A=new Yt(0,0,0),R=0,w=!1,S=null,M=null,C=null,F=null,N=null,P=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,O=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=O>=2);let W=null,Z={},B=r.getParameter(r.SCISSOR_BOX),G=r.getParameter(r.VIEWPORT),tt=new Me().fromArray(B),dt=new Me().fromArray(G);function it(V,xt,bt,Bt){let pt=new Uint8Array(4),ct=r.createTexture();r.bindTexture(V,ct),r.texParameteri(V,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(V,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ht=0;Ht<bt;Ht++)V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY?r.texImage3D(xt,0,r.RGBA,1,1,Bt,0,r.RGBA,r.UNSIGNED_BYTE,pt):r.texImage2D(xt+Ht,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pt);return ct}let X={};X[r.TEXTURE_2D]=it(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=it(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=it(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=it(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(r.DEPTH_TEST),a.setFunc(Jn),St(!1),gt(Ih),q(r.CULL_FACE),Ut(xn);function q(V){c[V]!==!0&&(r.enable(V),c[V]=!0)}function rt(V){c[V]!==!1&&(r.disable(V),c[V]=!1)}function ot(V,xt){return u[V]!==xt?(r.bindFramebuffer(V,xt),u[V]=xt,V===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=xt),V===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=xt),!0):!1}function J(V,xt){let bt=p,Bt=!1;if(V){bt=d.get(xt),bt===void 0&&(bt=[],d.set(xt,bt));let pt=V.textures;if(bt.length!==pt.length||bt[0]!==r.COLOR_ATTACHMENT0){for(let ct=0,Ht=pt.length;ct<Ht;ct++)bt[ct]=r.COLOR_ATTACHMENT0+ct;bt.length=pt.length,Bt=!0}}else bt[0]!==r.BACK&&(bt[0]=r.BACK,Bt=!0);Bt&&r.drawBuffers(bt)}function lt(V){return x!==V?(r.useProgram(V),x=V,!0):!1}let vt={[Dn]:r.FUNC_ADD,[_u]:r.FUNC_SUBTRACT,[Mu]:r.FUNC_REVERSE_SUBTRACT};vt[bu]=r.MIN,vt[wu]=r.MAX;let U={[Su]:r.ZERO,[ao]:r.ONE,[Eu]:r.SRC_COLOR,[Ba]:r.SRC_ALPHA,[Pu]:r.SRC_ALPHA_SATURATE,[Cu]:r.DST_COLOR,[Au]:r.DST_ALPHA,[Tu]:r.ONE_MINUS_SRC_COLOR,[zs]:r.ONE_MINUS_SRC_ALPHA,[Iu]:r.ONE_MINUS_DST_COLOR,[Ru]:r.ONE_MINUS_DST_ALPHA,[Du]:r.CONSTANT_COLOR,[Lu]:r.ONE_MINUS_CONSTANT_COLOR,[Uu]:r.CONSTANT_ALPHA,[Fu]:r.ONE_MINUS_CONSTANT_ALPHA};function Ut(V,xt,bt,Bt,pt,ct,Ht,ie,Te,ye){if(V===xn){g===!0&&(rt(r.BLEND),g=!1);return}if(g===!1&&(q(r.BLEND),g=!0),V!==ro){if(V!==m||ye!==w){if((f!==Dn||y!==Dn)&&(r.blendEquation(r.FUNC_ADD),f=Dn,y=Dn),ye)switch(V){case Kn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xi:r.blendFunc(r.ONE,r.ONE);break;case Ph:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Dh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Kn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ph:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,_=null,b=null,E=null,A.set(0,0,0),R=0,m=V,w=ye}return}pt=pt||xt,ct=ct||bt,Ht=Ht||Bt,(xt!==f||pt!==y)&&(r.blendEquationSeparate(vt[xt],vt[pt]),f=xt,y=pt),(bt!==v||Bt!==_||ct!==b||Ht!==E)&&(r.blendFuncSeparate(U[bt],U[Bt],U[ct],U[Ht]),v=bt,_=Bt,b=ct,E=Ht),(ie.equals(A)===!1||Te!==R)&&(r.blendColor(ie.r,ie.g,ie.b,Te),A.copy(ie),R=Te),m=V,w=!1}function wt(V,xt){V.side===ce?rt(r.CULL_FACE):q(r.CULL_FACE);let bt=V.side===ii;xt&&(bt=!bt),St(bt),V.blending===Kn&&V.transparent===!1?Ut(xn):Ut(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let Bt=V.stencilWrite;o.setTest(Bt),Bt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Mt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?q(r.SAMPLE_ALPHA_TO_COVERAGE):rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function St(V){S!==V&&(V?r.frontFace(r.CW):r.frontFace(r.CCW),S=V)}function gt(V){V!==xu?(q(r.CULL_FACE),V!==M&&(V===Ih?r.cullFace(r.BACK):V===vu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):rt(r.CULL_FACE),M=V}function se(V){V!==C&&(D&&r.lineWidth(V),C=V)}function Mt(V,xt,bt){V?(q(r.POLYGON_OFFSET_FILL),(F!==xt||N!==bt)&&(r.polygonOffset(xt,bt),F=xt,N=bt)):rt(r.POLYGON_OFFSET_FILL)}function Ot(V){V?q(r.SCISSOR_TEST):rt(r.SCISSOR_TEST)}function he(V){V===void 0&&(V=r.TEXTURE0+P-1),W!==V&&(r.activeTexture(V),W=V)}function Dt(V,xt,bt){bt===void 0&&(W===null?bt=r.TEXTURE0+P-1:bt=W);let Bt=Z[bt];Bt===void 0&&(Bt={type:void 0,texture:void 0},Z[bt]=Bt),(Bt.type!==V||Bt.texture!==xt)&&(W!==bt&&(r.activeTexture(bt),W=bt),r.bindTexture(V,xt||X[V]),Bt.type=V,Bt.texture=xt)}function L(){let V=Z[W];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{r.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{r.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{r.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{r.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{r.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{r.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{r.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{r.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{r.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(V){tt.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),tt.copy(V))}function Kt(V){dt.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),dt.copy(V))}function Wt(V,xt){let bt=h.get(xt);bt===void 0&&(bt=new WeakMap,h.set(xt,bt));let Bt=bt.get(V);Bt===void 0&&(Bt=r.getUniformBlockIndex(xt,V.name),bt.set(V,Bt))}function Ct(V,xt){let Bt=h.get(xt).get(V);l.get(xt)!==Bt&&(r.uniformBlockBinding(xt,Bt,V.__bindingPointIndex),l.set(xt,Bt))}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},W=null,Z={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,v=null,_=null,y=null,b=null,E=null,A=new Yt(0,0,0),R=0,w=!1,S=null,M=null,C=null,F=null,N=null,tt.set(0,0,r.canvas.width,r.canvas.height),dt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:q,disable:rt,bindFramebuffer:ot,drawBuffers:J,useProgram:lt,setBlending:Ut,setMaterial:wt,setFlipSided:St,setCullFace:gt,setLineWidth:se,setPolygonOffset:Mt,setScissorTest:Ot,activeTexture:he,bindTexture:Dt,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:Y,texImage2D:Nt,texImage3D:ft,updateUBOMapping:Wt,uniformBlockBinding:Ct,texStorage2D:yt,texStorage3D:Ft,texSubImage2D:K,texSubImage3D:ht,compressedTexSubImage2D:nt,compressedTexSubImage3D:Lt,scissor:Rt,viewport:Kt,reset:le}}function Bx(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new re,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return p?new OffscreenCanvas(L,T):ks("canvas")}function g(L,T,Y){let K=1,ht=Dt(L);if((ht.width>Y||ht.height>Y)&&(K=Y/Math.max(ht.width,ht.height)),K<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let nt=Math.floor(K*ht.width),Lt=Math.floor(K*ht.height);u===void 0&&(u=x(nt,Lt));let yt=T?x(nt,Lt):u;return yt.width=nt,yt.height=Lt,yt.getContext("2d").drawImage(L,0,0,nt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+nt+"x"+Lt+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){r.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,T,Y,K,ht=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let nt=T;if(T===r.RED&&(Y===r.FLOAT&&(nt=r.R32F),Y===r.HALF_FLOAT&&(nt=r.R16F),Y===r.UNSIGNED_BYTE&&(nt=r.R8)),T===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.R8UI),Y===r.UNSIGNED_SHORT&&(nt=r.R16UI),Y===r.UNSIGNED_INT&&(nt=r.R32UI),Y===r.BYTE&&(nt=r.R8I),Y===r.SHORT&&(nt=r.R16I),Y===r.INT&&(nt=r.R32I)),T===r.RG&&(Y===r.FLOAT&&(nt=r.RG32F),Y===r.HALF_FLOAT&&(nt=r.RG16F),Y===r.UNSIGNED_BYTE&&(nt=r.RG8)),T===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RG8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RG16UI),Y===r.UNSIGNED_INT&&(nt=r.RG32UI),Y===r.BYTE&&(nt=r.RG8I),Y===r.SHORT&&(nt=r.RG16I),Y===r.INT&&(nt=r.RG32I)),T===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),Y===r.UNSIGNED_INT&&(nt=r.RGB32UI),Y===r.BYTE&&(nt=r.RGB8I),Y===r.SHORT&&(nt=r.RGB16I),Y===r.INT&&(nt=r.RGB32I)),T===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),Y===r.UNSIGNED_INT&&(nt=r.RGBA32UI),Y===r.BYTE&&(nt=r.RGBA8I),Y===r.SHORT&&(nt=r.RGBA16I),Y===r.INT&&(nt=r.RGBA32I)),T===r.RGB&&(Y===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(nt=r.R11F_G11F_B10F)),T===r.RGBA){let Lt=ht?Er:xe.getTransfer(K);Y===r.FLOAT&&(nt=r.RGBA32F),Y===r.HALF_FLOAT&&(nt=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(nt=Lt===_e?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(L,T){let Y;return L?T===null||T===kn||T===Zs?Y=r.DEPTH24_STENCIL8:T===zi?Y=r.DEPTH32F_STENCIL8:T===$s&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===kn||T===Zs?Y=r.DEPTH_COMPONENT24:T===zi?Y=r.DEPTH_COMPONENT32F:T===$s&&(Y=r.DEPTH_COMPONENT16),Y}function b(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==_i&&L.minFilter!==Je?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){let T=L.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&c.delete(T)}function A(L){let T=L.target;T.removeEventListener("dispose",A),S(T)}function R(L){let T=i.get(L);if(T.__webglInit===void 0)return;let Y=L.source,K=d.get(Y);if(K){let ht=K[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&w(L),Object.keys(K).length===0&&d.delete(Y)}i.remove(L)}function w(L){let T=i.get(L);r.deleteTexture(T.__webglTexture);let Y=L.source,K=d.get(Y);delete K[T.__cacheKey],a.memory.textures--}function S(L){let T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let ht=0;ht<T.__webglFramebuffer[K].length;ht++)r.deleteFramebuffer(T.__webglFramebuffer[K][ht]);else r.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)r.deleteFramebuffer(T.__webglFramebuffer[K]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=L.textures;for(let K=0,ht=Y.length;K<ht;K++){let nt=i.get(Y[K]);nt.__webglTexture&&(r.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(Y[K])}i.remove(L)}let M=0;function C(){M=0}function F(){let L=M;return L>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+n.maxTextures),M+=1,L}function N(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function P(L,T){let Y=i.get(L);if(L.isVideoTexture&&Ot(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let K=L.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,L,T);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+T)}function D(L,T){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){X(Y,L,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+T)}function O(L,T){let Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){X(Y,L,T);return}e.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+T)}function z(L,T){let Y=i.get(L);if(L.version>0&&Y.__version!==L.version){q(Y,L,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+T)}let W={[Fi]:r.REPEAT,[Pn]:r.CLAMP_TO_EDGE,[ka]:r.MIRRORED_REPEAT},Z={[_i]:r.NEAREST,[qu]:r.NEAREST_MIPMAP_NEAREST,[Xr]:r.NEAREST_MIPMAP_LINEAR,[Je]:r.LINEAR,[vo]:r.LINEAR_MIPMAP_NEAREST,[Bn]:r.LINEAR_MIPMAP_LINEAR},B={[ju]:r.NEVER,[td]:r.ALWAYS,[$u]:r.LESS,[Hh]:r.LEQUAL,[Zu]:r.EQUAL,[Qu]:r.GEQUAL,[Ku]:r.GREATER,[Ju]:r.NOTEQUAL};function G(L,T){if(T.type===zi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Je||T.magFilter===vo||T.magFilter===Xr||T.magFilter===Bn||T.minFilter===Je||T.minFilter===vo||T.minFilter===Xr||T.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,W[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,W[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,W[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Z[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,B[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_i||T.minFilter!==Xr&&T.minFilter!==Bn||T.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function tt(L,T){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E));let K=T.source,ht=d.get(K);ht===void 0&&(ht={},d.set(K,ht));let nt=N(T);if(nt!==L.__cacheKey){ht[nt]===void 0&&(ht[nt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ht[nt].usedTimes++;let Lt=ht[L.__cacheKey];Lt!==void 0&&(ht[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(T)),L.__cacheKey=nt,L.__webglTexture=ht[nt].texture}return Y}function dt(L,T,Y){return Math.floor(Math.floor(L/Y)/T)}function it(L,T,Y,K){let nt=L.updateRanges;if(nt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,Y,K,T.data);else{nt.sort((ft,Rt)=>ft.start-Rt.start);let Lt=0;for(let ft=1;ft<nt.length;ft++){let Rt=nt[Lt],Kt=nt[ft],Wt=Rt.start+Rt.count,Ct=dt(Kt.start,T.width,4),le=dt(Rt.start,T.width,4);Kt.start<=Wt+1&&Ct===le&&dt(Kt.start+Kt.count-1,T.width,4)===Ct?Rt.count=Math.max(Rt.count,Kt.start+Kt.count-Rt.start):(++Lt,nt[Lt]=Kt)}nt.length=Lt+1;let yt=r.getParameter(r.UNPACK_ROW_LENGTH),Ft=r.getParameter(r.UNPACK_SKIP_PIXELS),Nt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let ft=0,Rt=nt.length;ft<Rt;ft++){let Kt=nt[ft],Wt=Math.floor(Kt.start/4),Ct=Math.ceil(Kt.count/4),le=Wt%T.width,V=Math.floor(Wt/T.width),xt=Ct,bt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,le),r.pixelStorei(r.UNPACK_SKIP_ROWS,V),e.texSubImage2D(r.TEXTURE_2D,0,le,V,xt,bt,Y,K,T.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,yt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ft),r.pixelStorei(r.UNPACK_SKIP_ROWS,Nt)}}function X(L,T,Y){let K=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=r.TEXTURE_3D);let ht=tt(L,T),nt=T.source;e.bindTexture(K,L.__webglTexture,r.TEXTURE0+Y);let Lt=i.get(nt);if(nt.version!==Lt.__version||ht===!0){e.activeTexture(r.TEXTURE0+Y);let yt=xe.getPrimaries(xe.workingColorSpace),Ft=T.colorSpace===yn?null:xe.getPrimaries(T.colorSpace),Nt=T.colorSpace===yn||yt===Ft?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ft=g(T.image,!1,n.maxTextureSize);ft=he(T,ft);let Rt=s.convert(T.format,T.colorSpace),Kt=s.convert(T.type),Wt=_(T.internalFormat,Rt,Kt,T.colorSpace,T.isVideoTexture);G(K,T);let Ct,le=T.mipmaps,V=T.isVideoTexture!==!0,xt=Lt.__version===void 0||ht===!0,bt=nt.dataReady,Bt=b(T,ft);if(T.isDepthTexture)Wt=y(T.format===Ks,T.type),xt&&(V?e.texStorage2D(r.TEXTURE_2D,1,Wt,ft.width,ft.height):e.texImage2D(r.TEXTURE_2D,0,Wt,ft.width,ft.height,0,Rt,Kt,null));else if(T.isDataTexture)if(le.length>0){V&&xt&&e.texStorage2D(r.TEXTURE_2D,Bt,Wt,le[0].width,le[0].height);for(let pt=0,ct=le.length;pt<ct;pt++)Ct=le[pt],V?bt&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Rt,Kt,Ct.data):e.texImage2D(r.TEXTURE_2D,pt,Wt,Ct.width,Ct.height,0,Rt,Kt,Ct.data);T.generateMipmaps=!1}else V?(xt&&e.texStorage2D(r.TEXTURE_2D,Bt,Wt,ft.width,ft.height),bt&&it(T,ft,Rt,Kt)):e.texImage2D(r.TEXTURE_2D,0,Wt,ft.width,ft.height,0,Rt,Kt,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Bt,Wt,le[0].width,le[0].height,ft.depth);for(let pt=0,ct=le.length;pt<ct;pt++)if(Ct=le[pt],T.format!==Ye)if(Rt!==null)if(V){if(bt)if(T.layerUpdates.size>0){let Ht=Yh(Ct.width,Ct.height,T.format,T.type);for(let ie of T.layerUpdates){let Te=Ct.data.subarray(ie*Ht/Ct.data.BYTES_PER_ELEMENT,(ie+1)*Ht/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,ie,Ct.width,Ct.height,1,Rt,Te)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,ft.depth,Rt,Ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,pt,Wt,Ct.width,Ct.height,ft.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?bt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,pt,0,0,0,Ct.width,Ct.height,ft.depth,Rt,Kt,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,pt,Wt,Ct.width,Ct.height,ft.depth,0,Rt,Kt,Ct.data)}else{V&&xt&&e.texStorage2D(r.TEXTURE_2D,Bt,Wt,le[0].width,le[0].height);for(let pt=0,ct=le.length;pt<ct;pt++)Ct=le[pt],T.format!==Ye?Rt!==null?V?bt&&e.compressedTexSubImage2D(r.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,pt,Wt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?bt&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,Ct.width,Ct.height,Rt,Kt,Ct.data):e.texImage2D(r.TEXTURE_2D,pt,Wt,Ct.width,Ct.height,0,Rt,Kt,Ct.data)}else if(T.isDataArrayTexture)if(V){if(xt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Bt,Wt,ft.width,ft.height,ft.depth),bt)if(T.layerUpdates.size>0){let pt=Yh(ft.width,ft.height,T.format,T.type);for(let ct of T.layerUpdates){let Ht=ft.data.subarray(ct*pt/ft.data.BYTES_PER_ELEMENT,(ct+1)*pt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ct,ft.width,ft.height,1,Rt,Kt,Ht)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Rt,Kt,ft.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Wt,ft.width,ft.height,ft.depth,0,Rt,Kt,ft.data);else if(T.isData3DTexture)V?(xt&&e.texStorage3D(r.TEXTURE_3D,Bt,Wt,ft.width,ft.height,ft.depth),bt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Rt,Kt,ft.data)):e.texImage3D(r.TEXTURE_3D,0,Wt,ft.width,ft.height,ft.depth,0,Rt,Kt,ft.data);else if(T.isFramebufferTexture){if(xt)if(V)e.texStorage2D(r.TEXTURE_2D,Bt,Wt,ft.width,ft.height);else{let pt=ft.width,ct=ft.height;for(let Ht=0;Ht<Bt;Ht++)e.texImage2D(r.TEXTURE_2D,Ht,Wt,pt,ct,0,Rt,Kt,null),pt>>=1,ct>>=1}}else if(le.length>0){if(V&&xt){let pt=Dt(le[0]);e.texStorage2D(r.TEXTURE_2D,Bt,Wt,pt.width,pt.height)}for(let pt=0,ct=le.length;pt<ct;pt++)Ct=le[pt],V?bt&&e.texSubImage2D(r.TEXTURE_2D,pt,0,0,Rt,Kt,Ct):e.texImage2D(r.TEXTURE_2D,pt,Wt,Rt,Kt,Ct);T.generateMipmaps=!1}else if(V){if(xt){let pt=Dt(ft);e.texStorage2D(r.TEXTURE_2D,Bt,Wt,pt.width,pt.height)}bt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Rt,Kt,ft)}else e.texImage2D(r.TEXTURE_2D,0,Wt,Rt,Kt,ft);m(T)&&f(K),Lt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function q(L,T,Y){if(T.image.length!==6)return;let K=tt(L,T),ht=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+Y);let nt=i.get(ht);if(ht.version!==nt.__version||K===!0){e.activeTexture(r.TEXTURE0+Y);let Lt=xe.getPrimaries(xe.workingColorSpace),yt=T.colorSpace===yn?null:xe.getPrimaries(T.colorSpace),Ft=T.colorSpace===yn||Lt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,ft=T.image[0]&&T.image[0].isDataTexture,Rt=[];for(let ct=0;ct<6;ct++)!Nt&&!ft?Rt[ct]=g(T.image[ct],!0,n.maxCubemapSize):Rt[ct]=ft?T.image[ct].image:T.image[ct],Rt[ct]=he(T,Rt[ct]);let Kt=Rt[0],Wt=s.convert(T.format,T.colorSpace),Ct=s.convert(T.type),le=_(T.internalFormat,Wt,Ct,T.colorSpace),V=T.isVideoTexture!==!0,xt=nt.__version===void 0||K===!0,bt=ht.dataReady,Bt=b(T,Kt);G(r.TEXTURE_CUBE_MAP,T);let pt;if(Nt){V&&xt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Bt,le,Kt.width,Kt.height);for(let ct=0;ct<6;ct++){pt=Rt[ct].mipmaps;for(let Ht=0;Ht<pt.length;Ht++){let ie=pt[Ht];T.format!==Ye?Wt!==null?V?bt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,0,0,ie.width,ie.height,Wt,ie.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,le,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?bt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,0,0,ie.width,ie.height,Wt,Ct,ie.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht,le,ie.width,ie.height,0,Wt,Ct,ie.data)}}}else{if(pt=T.mipmaps,V&&xt){pt.length>0&&Bt++;let ct=Dt(Rt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Bt,le,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ft){V?bt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Rt[ct].width,Rt[ct].height,Wt,Ct,Rt[ct].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,le,Rt[ct].width,Rt[ct].height,0,Wt,Ct,Rt[ct].data);for(let Ht=0;Ht<pt.length;Ht++){let Te=pt[Ht].image[ct].image;V?bt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,0,0,Te.width,Te.height,Wt,Ct,Te.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,le,Te.width,Te.height,0,Wt,Ct,Te.data)}}else{V?bt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Wt,Ct,Rt[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,le,Wt,Ct,Rt[ct]);for(let Ht=0;Ht<pt.length;Ht++){let ie=pt[Ht];V?bt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,0,0,Wt,Ct,ie.image[ct]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ht+1,le,Wt,Ct,ie.image[ct])}}}m(T)&&f(r.TEXTURE_CUBE_MAP),nt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function rt(L,T,Y,K,ht,nt){let Lt=s.convert(Y.format,Y.colorSpace),yt=s.convert(Y.type),Ft=_(Y.internalFormat,Lt,yt,Y.colorSpace),Nt=i.get(T),ft=i.get(Y);if(ft.__renderTarget=T,!Nt.__hasExternalTextures){let Rt=Math.max(1,T.width>>nt),Kt=Math.max(1,T.height>>nt);ht===r.TEXTURE_3D||ht===r.TEXTURE_2D_ARRAY?e.texImage3D(ht,nt,Ft,Rt,Kt,T.depth,0,Lt,yt,null):e.texImage2D(ht,nt,Ft,Rt,Kt,0,Lt,yt,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),Mt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,ht,ft.__webglTexture,0,se(T)):(ht===r.TEXTURE_2D||ht>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,ht,ft.__webglTexture,nt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ot(L,T,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){let K=T.depthTexture,ht=K&&K.isDepthTexture?K.type:null,nt=y(T.stencilBuffer,ht),Lt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=se(T);Mt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt,nt,T.width,T.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt,nt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,nt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Lt,r.RENDERBUFFER,L)}else{let K=T.textures;for(let ht=0;ht<K.length;ht++){let nt=K[ht],Lt=s.convert(nt.format,nt.colorSpace),yt=s.convert(nt.type),Ft=_(nt.internalFormat,Lt,yt,nt.colorSpace),Nt=se(T);Y&&Mt(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,Ft,T.width,T.height):Mt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Nt,Ft,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Ft,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function J(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),P(T.depthTexture,0);let ht=K.__webglTexture,nt=se(T);if(T.depthTexture.format===Bs)Mt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ht,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ht,0);else if(T.depthTexture.format===Ks)Mt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ht,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function lt(L){let T=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let K=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let ht=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",ht)};K.addEventListener("dispose",ht),T.__depthDisposeCallback=ht}T.__boundDepthTexture=K}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let K=L.texture.mipmaps;K&&K.length>0?J(T.__webglFramebuffer[0],L):J(T.__webglFramebuffer,L)}else if(Y){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=r.createRenderbuffer(),ot(T.__webglDepthbuffer[K],L,!1);else{let ht=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,nt)}}else{let K=L.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ot(T.__webglDepthbuffer,L,!1);else{let ht=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,nt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function vt(L,T,Y){let K=i.get(L);T!==void 0&&rt(K.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&lt(L)}function U(L){let T=L.texture,Y=i.get(L),K=i.get(T);L.addEventListener("dispose",A);let ht=L.textures,nt=L.isWebGLCubeRenderTarget===!0,Lt=ht.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=T.version,a.memory.textures++),nt){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Ft=0;Ft<T.mipmaps.length;Ft++)Y.__webglFramebuffer[yt][Ft]=r.createFramebuffer()}else Y.__webglFramebuffer[yt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<T.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Lt)for(let yt=0,Ft=ht.length;yt<Ft;yt++){let Nt=i.get(ht[yt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=r.createTexture(),a.memory.textures++)}if(L.samples>0&&Mt(L)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let yt=0;yt<ht.length;yt++){let Ft=ht[yt];Y.__webglColorRenderbuffer[yt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[yt]);let Nt=s.convert(Ft.format,Ft.colorSpace),ft=s.convert(Ft.type),Rt=_(Ft.internalFormat,Nt,ft,Ft.colorSpace,L.isXRRenderTarget===!0),Kt=se(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Kt,Rt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,Y.__webglColorRenderbuffer[yt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),ot(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),G(r.TEXTURE_CUBE_MAP,T);for(let yt=0;yt<6;yt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)rt(Y.__webglFramebuffer[yt][Ft],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ft);else rt(Y.__webglFramebuffer[yt],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(T)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let yt=0,Ft=ht.length;yt<Ft;yt++){let Nt=ht[yt],ft=i.get(Nt),Rt=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Rt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ft.__webglTexture),G(Rt,Nt),rt(Y.__webglFramebuffer,L,Nt,r.COLOR_ATTACHMENT0+yt,Rt,0),m(Nt)&&f(Rt)}e.unbindTexture()}else{let yt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(yt,K.__webglTexture),G(yt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)rt(Y.__webglFramebuffer[Ft],L,T,r.COLOR_ATTACHMENT0,yt,Ft);else rt(Y.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,yt,0);m(T)&&f(yt),e.unbindTexture()}L.depthBuffer&&lt(L)}function Ut(L){let T=L.textures;for(let Y=0,K=T.length;Y<K;Y++){let ht=T[Y];if(m(ht)){let nt=v(L),Lt=i.get(ht).__webglTexture;e.bindTexture(nt,Lt),f(nt),e.unbindTexture()}}}let wt=[],St=[];function gt(L){if(L.samples>0){if(Mt(L)===!1){let T=L.textures,Y=L.width,K=L.height,ht=r.COLOR_BUFFER_BIT,nt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Lt=i.get(L),yt=T.length>1;if(yt)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Ft=L.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ht|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ht|=r.STENCIL_BUFFER_BIT)),yt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let ft=i.get(T[Nt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ft,0)}r.blitFramebuffer(0,0,Y,K,0,0,Y,K,ht,r.NEAREST),l===!0&&(wt.length=0,St.length=0,wt.push(r.COLOR_ATTACHMENT0+Nt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(wt.push(nt),St.push(nt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,St)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),yt)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[Nt]);let ft=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.TEXTURE_2D,ft,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function se(L){return Math.min(n.maxSamples,L.samples)}function Mt(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ot(L){let T=a.render.frame;c.get(L)!==T&&(c.set(L,T),L.update())}function he(L,T){let Y=L.colorSpace,K=L.format,ht=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Qn&&Y!==yn&&(xe.getTransfer(Y)===_e?(K!==Ye||ht!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=C,this.setTexture2D=P,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=vt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Mt}function kx(r,t){function e(i,n=yn){let s,a=xe.getTransfer(n);if(i===Yi)return r.UNSIGNED_BYTE;if(i===_o)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Mo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return r.BYTE;if(i===Fh)return r.SHORT;if(i===$s)return r.UNSIGNED_SHORT;if(i===yo)return r.INT;if(i===kn)return r.UNSIGNED_INT;if(i===zi)return r.FLOAT;if(i===nn)return r.HALF_FLOAT;if(i===Bh)return r.ALPHA;if(i===kh)return r.RGB;if(i===Ye)return r.RGBA;if(i===Bs)return r.DEPTH_COMPONENT;if(i===Ks)return r.DEPTH_STENCIL;if(i===bo)return r.RED;if(i===wo)return r.RED_INTEGER;if(i===Oh)return r.RG;if(i===So)return r.RG_INTEGER;if(i===Eo)return r.RGBA_INTEGER;if(i===Yr||i===jr||i===$r||i===Zr)if(a===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$r)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===To||i===Ao||i===Ro||i===Co)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===To)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Co)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Po||i===Do)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Io||i===Po)return a===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Do)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lo||i===Uo||i===Fo||i===No||i===zo||i===Bo||i===ko||i===Oo||i===Ho||i===Vo||i===Go||i===Wo||i===qo||i===Xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===No)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ko)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Go)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xo)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yo||i===jo||i===$o)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Yo)return a===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zo||i===Ko||i===Jo||i===Qo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`,ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Le({vertexShader:Ox,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oc=class extends mn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new ac,f={},v=e.getContextAttributes(),_=null,y=null,b=[],E=[],A=new re,R=null,w=new oi;w.viewport=new Me;let S=new oi;S.viewport=new Me;let M=[w,S],C=new so,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=b[X];return q===void 0&&(q=new Ws,b[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=b[X];return q===void 0&&(q=new Ws,b[X]=q),q.getGripSpace()},this.getHand=function(X){let q=b[X];return q===void 0&&(q=new Ws,b[X]=q),q.getHandSpace()};function P(X){let q=E.indexOf(X.inputSource);if(q===-1)return;let rt=b[q];rt!==void 0&&(rt.update(X.inputSource,X.frame,h||a),rt.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){n.removeEventListener("select",P),n.removeEventListener("selectstart",P),n.removeEventListener("selectend",P),n.removeEventListener("squeeze",P),n.removeEventListener("squeezestart",P),n.removeEventListener("squeezeend",P),n.removeEventListener("end",D),n.removeEventListener("inputsourceschange",O);for(let X=0;X<b.length;X++){let q=E[X];q!==null&&(E[X]=null,b[X].disconnect(q))}F=null,N=null,m.reset();for(let X in f)delete f[X];t.setRenderTarget(_),p=null,d=null,u=null,n=null,y=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",P),n.addEventListener("selectstart",P),n.addEventListener("selectend",P),n.addEventListener("squeeze",P),n.addEventListener("squeezestart",P),n.addEventListener("squeezeend",P),n.addEventListener("end",D),n.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ot=null,J=null;v.depth&&(J=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?Ks:Bs,ot=v.stencil?Zs:kn);let lt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(lt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ji(d.textureWidth,d.textureHeight,{format:Ye,type:Yi,depthTexture:new Ur(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ji(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),it.setContext(n),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(X){for(let q=0;q<X.removed.length;q++){let rt=X.removed[q],ot=E.indexOf(rt);ot>=0&&(E[ot]=null,b[ot].disconnect(rt))}for(let q=0;q<X.added.length;q++){let rt=X.added[q],ot=E.indexOf(rt);if(ot===-1){for(let lt=0;lt<b.length;lt++)if(lt>=E.length){E.push(rt),ot=lt;break}else if(E[lt]===null){E[lt]=rt,ot=lt;break}if(ot===-1)break}let J=b[ot];J&&J.connect(rt)}}let z=new H,W=new H;function Z(X,q,rt){z.setFromMatrixPosition(q.matrixWorld),W.setFromMatrixPosition(rt.matrixWorld);let ot=z.distanceTo(W),J=q.projectionMatrix.elements,lt=rt.projectionMatrix.elements,vt=J[14]/(J[10]-1),U=J[14]/(J[10]+1),Ut=(J[9]+1)/J[5],wt=(J[9]-1)/J[5],St=(J[8]-1)/J[0],gt=(lt[8]+1)/lt[0],se=vt*St,Mt=vt*gt,Ot=ot/(-St+gt),he=Ot*-St;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(he),X.translateZ(Ot),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),J[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Dt=vt+Ot,L=U+Ot,T=se-he,Y=Mt+(ot-he),K=Ut*U/L*Dt,ht=wt*U/L*Dt;X.projectionMatrix.makePerspective(T,Y,K,ht,Dt,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function B(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let q=X.near,rt=X.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),C.near=S.near=w.near=q,C.far=S.far=w.far=rt,(F!==C.near||N!==C.far)&&(n.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,N=C.far),C.layers.mask=X.layers.mask|6,w.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let ot=X.parent,J=C.cameras;B(C,ot);for(let lt=0;lt<J.length;lt++)B(J[lt],ot);J.length===2?Z(C,w,S):C.projectionMatrix.copy(w.projectionMatrix),G(X,C,ot)};function G(X,q,rt){rt===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(rt.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ha*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(X){return f[X]};let tt=null;function dt(X,q){if(c=q.getViewerPose(h||a),x=q,c!==null){let rt=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ot=!1;rt.length!==C.cameras.length&&(C.cameras.length=0,ot=!0);for(let U=0;U<rt.length;U++){let Ut=rt[U],wt=null;if(p!==null)wt=p.getViewport(Ut);else{let gt=u.getViewSubImage(d,Ut);wt=gt.viewport,U===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let St=M[U];St===void 0&&(St=new oi,St.layers.enable(U),St.viewport=new Me,M[U]=St),St.matrix.fromArray(Ut.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Ut.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(wt.x,wt.y,wt.width,wt.height),U===0&&(C.matrix.copy(St.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ot===!0&&C.cameras.push(St)}let J=n.enabledFeatures;if(J&&J.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let U=u.getDepthInformation(rt[0]);U&&U.isValid&&U.texture&&m.init(U,n.renderState)}if(J&&J.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<rt.length;U++){let Ut=rt[U].camera;if(Ut){let wt=f[Ut];wt||(wt=new Fr,f[Ut]=wt);let St=u.getCameraImage(Ut);wt.sourceTexture=St}}}}for(let rt=0;rt<b.length;rt++){let ot=E[rt],J=b[rt];ot!==null&&J!==void 0&&J.update(ot,q,h||a)}tt&&tt(X,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),x=null}let it=new Cd;it.setAnimationLoop(dt),this.setAnimationLoop=function(X){tt=X},this.dispose=function(){}}},cs=new Mi,Vx=new qt;function Gx(r,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Wh(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,v,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),c(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),g(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,v,_):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ii&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ii&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=t.get(f),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,cs.copy(y),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(cs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ii&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wx(r,t,e,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function h(v,_){let y=n[v.id];y===void 0&&(x(v),y=c(v),n[v.id]=y,v.addEventListener("dispose",m));let b=_.program;i.updateUBOMapping(v,b);let E=t.render.frame;s[v.id]!==E&&(d(v),s[v.id]=E)}function c(v){let _=u();v.__bindingPointIndex=_;let y=r.createBuffer(),b=v.__size,E=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,b,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=n[v.id],y=v.uniforms,b=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let E=0,A=y.length;E<A;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,S=R.length;w<S;w++){let M=R[w];if(p(M,E,w,b)===!0){let C=M.__offset,F=Array.isArray(M.value)?M.value:[M.value],N=0;for(let P=0;P<F.length;P++){let D=F[P],O=g(D);typeof D=="number"||typeof D=="boolean"?(M.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,C+N,M.__data)):D.isMatrix3?(M.__data[0]=D.elements[0],M.__data[1]=D.elements[1],M.__data[2]=D.elements[2],M.__data[3]=0,M.__data[4]=D.elements[3],M.__data[5]=D.elements[4],M.__data[6]=D.elements[5],M.__data[7]=0,M.__data[8]=D.elements[6],M.__data[9]=D.elements[7],M.__data[10]=D.elements[8],M.__data[11]=0):(D.toArray(M.__data,N),N+=O.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,C,M.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(v,_,y,b){let E=v.value,A=_+"_"+y;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{let R=b[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return b[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function x(v){let _=v.uniforms,y=0,b=16;for(let A=0,R=_.length;A<R;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,M=w.length;S<M;S++){let C=w[S],F=Array.isArray(C.value)?C.value:[C.value];for(let N=0,P=F.length;N<P;N++){let D=F[N],O=g(D),z=y%b,W=z%O.boundary,Z=z+W;y+=W,Z!==0&&b-Z<O.storage&&(y+=b-Z),C.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=O.storage}}}let E=y%b;return E>0&&(y+=b-E),v.__size=y,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),r.deleteBuffer(n[_.id]),delete n[_.id],delete s[_.id]}function f(){for(let v in n)r.deleteBuffer(n[v]);a=[],n={},s={}}return{bind:l,update:h,dispose:f}}var rl=class{constructor(t={}){let{canvas:e=ed(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Oe;let E=0,A=0,R=null,w=-1,S=null,M=new Me,C=new Me,F=null,N=new Yt(0),P=0,D=e.width,O=e.height,z=1,W=null,Z=null,B=new Me(0,0,D,O),G=new Me(0,0,D,O),tt=!1,dt=new Fn,it=!1,X=!1,q=new qt,rt=new H,ot=new Me,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function vt(){return R===null?z:1}let U=i;function Ut(I,j){return e.getContext(I,j)}try{let I={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let j="webgl2";if(U=Ut(j,I),U===null)throw Ut(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let wt,St,gt,se,Mt,Ot,he,Dt,L,T,Y,K,ht,nt,Lt,yt,Ft,Nt,ft,Rt,Kt,Wt,Ct,le;function V(){wt=new lg(U),wt.init(),Wt=new kx(U,wt),St=new eg(U,wt,t,Wt),gt=new zx(U,wt),St.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),se=new ug(U),Mt=new Sx,Ot=new Bx(U,wt,gt,Mt,St,Wt,se),he=new ng(y),Dt=new og(y),L=new xp(U),Ct=new Q0(U,L),T=new hg(U,L,se,Ct),Y=new fg(U,T,L,se),ft=new dg(U,St,Ot),yt=new ig(Mt),K=new wx(y,he,Dt,wt,St,Ct,yt),ht=new Gx(y,Mt),nt=new Tx,Lt=new Dx(wt),Nt=new J0(y,he,Dt,gt,Y,p,l),Ft=new Fx(y,Y,St),le=new Wx(U,se,St,gt),Rt=new tg(U,wt,se),Kt=new cg(U,wt,se),se.programs=K.programs,y.capabilities=St,y.extensions=wt,y.properties=Mt,y.renderLists=nt,y.shadowMap=Ft,y.state=gt,y.info=se}V();let xt=new oc(y,U);this.xr=xt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=wt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=wt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(D,O,!1))},this.getSize=function(I){return I.set(D,O)},this.setSize=function(I,j,Q=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=I,O=j,e.width=Math.floor(I*z),e.height=Math.floor(j*z),Q===!0&&(e.style.width=I+"px",e.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(D*z,O*z).floor()},this.setDrawingBufferSize=function(I,j,Q){D=I,O=j,z=Q,e.width=Math.floor(I*Q),e.height=Math.floor(j*Q),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(M)},this.getViewport=function(I){return I.copy(B)},this.setViewport=function(I,j,Q,et){I.isVector4?B.set(I.x,I.y,I.z,I.w):B.set(I,j,Q,et),gt.viewport(M.copy(B).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(G)},this.setScissor=function(I,j,Q,et){I.isVector4?G.set(I.x,I.y,I.z,I.w):G.set(I,j,Q,et),gt.scissor(C.copy(G).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(I){gt.setScissorTest(tt=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,Q=!0){let et=0;if(I){let $=!1;if(R!==null){let mt=R.texture.format;$=mt===Eo||mt===So||mt===wo}if($){let mt=R.texture.type,Pt=mt===Yi||mt===kn||mt===$s||mt===Zs||mt===_o||mt===Mo,kt=Nt.getClearColor(),zt=Nt.getClearAlpha(),Zt=kt.r,Jt=kt.g,Xt=kt.b;Pt?(x[0]=Zt,x[1]=Jt,x[2]=Xt,x[3]=zt,U.clearBufferuiv(U.COLOR,0,x)):(g[0]=Zt,g[1]=Jt,g[2]=Xt,g[3]=zt,U.clearBufferiv(U.COLOR,0,g))}else et|=U.COLOR_BUFFER_BIT}j&&(et|=U.DEPTH_BUFFER_BIT),Q&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt.dispose(),nt.dispose(),Lt.dispose(),Mt.dispose(),he.dispose(),Dt.dispose(),Y.dispose(),Ct.dispose(),le.dispose(),K.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Zi),xt.removeEventListener("sessionend",Nc),Wn.stop()};function bt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=se.autoReset,j=Ft.enabled,Q=Ft.autoUpdate,et=Ft.needsUpdate,$=Ft.type;V(),se.autoReset=I,Ft.enabled=j,Ft.autoUpdate=Q,Ft.needsUpdate=et,Ft.type=$}function pt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ct(I){let j=I.target;j.removeEventListener("dispose",ct),Ht(j)}function Ht(I){ie(I),Mt.remove(I)}function ie(I){let j=Mt.get(I).programs;j!==void 0&&(j.forEach(function(Q){K.releaseProgram(Q)}),I.isShaderMaterial&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,Q,et,$,mt){j===null&&(j=J);let Pt=$.isMesh&&$.matrixWorld.determinant()<0,kt=yf(I,j,Q,et,$);gt.setMaterial(et,Pt);let zt=Q.index,Zt=1;if(et.wireframe===!0){if(zt=T.getWireframeAttribute(Q),zt===void 0)return;Zt=2}let Jt=Q.drawRange,Xt=Q.attributes.position,pe=Jt.start*Zt,we=(Jt.start+Jt.count)*Zt;mt!==null&&(pe=Math.max(pe,mt.start*Zt),we=Math.min(we,(mt.start+mt.count)*Zt)),zt!==null?(pe=Math.max(pe,0),we=Math.min(we,zt.count)):Xt!=null&&(pe=Math.max(pe,0),we=Math.min(we,Xt.count));let ke=we-pe;if(ke<0||ke===1/0)return;Ct.setup($,et,kt,Q,zt);let Ce,Ee=Rt;if(zt!==null&&(Ce=L.get(zt),Ee=Kt,Ee.setIndex(Ce)),$.isMesh)et.wireframe===!0?(gt.setLineWidth(et.wireframeLinewidth*vt()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if($.isLine){let $t=et.linewidth;$t===void 0&&($t=1),gt.setLineWidth($t*vt()),$.isLineSegments?Ee.setMode(U.LINES):$.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else $.isPoints?Ee.setMode(U.POINTS):$.isSprite&&Ee.setMode(U.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let $t=$._multiDrawStarts,Ne=$._multiDrawCounts,ve=$._multiDrawCount,Si=zt?L.get(zt).bytesPerElement:1,Ms=Mt.get(et).currentProgram.getUniforms();for(let Ei=0;Ei<ve;Ei++)Ms.setValue(U,"_gl_DrawID",Ei),Ee.render($t[Ei]/Si,Ne[Ei])}else if($.isInstancedMesh)Ee.renderInstances(pe,ke,$.count);else if(Q.isInstancedBufferGeometry){let $t=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,$t);Ee.renderInstances(pe,ke,Ne)}else Ee.render(pe,ke)};function Te(I,j,Q){I.transparent===!0&&I.side===ce&&I.forceSinglePass===!1?(I.side=ii,I.needsUpdate=!0,da(I,j,Q),I.side=pn,I.needsUpdate=!0,da(I,j,Q),I.side=ce):da(I,j,Q)}this.compile=function(I,j,Q=null){Q===null&&(Q=I),f=Lt.get(Q),f.init(j),_.push(f),Q.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),I!==Q&&I.traverseVisible(function($){$.isLight&&$.layers.test(j.layers)&&(f.pushLight($),$.castShadow&&f.pushShadow($))}),f.setupLights();let et=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let mt=$.material;if(mt)if(Array.isArray(mt))for(let Pt=0;Pt<mt.length;Pt++){let kt=mt[Pt];Te(kt,Q,$),et.add(kt)}else Te(mt,Q,$),et.add(mt)}),f=_.pop(),et},this.compileAsync=function(I,j,Q=null){let et=this.compile(I,j,Q);return new Promise($=>{function mt(){if(et.forEach(function(Pt){Mt.get(Pt).currentProgram.isReady()&&et.delete(Pt)}),et.size===0){$(I);return}setTimeout(mt,10)}wt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ye=null;function an(I){ye&&ye(I)}function Zi(){Wn.stop()}function Nc(){Wn.start()}let Wn=new Cd;Wn.setAnimationLoop(an),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(I){ye=I,xt.setAnimationLoop(I),I===null?Wn.stop():Wn.start()},xt.addEventListener("sessionstart",Zi),xt.addEventListener("sessionend",Nc),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(j),j=xt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,j,R),f=Lt.get(I,_.length),f.init(j),_.push(f),q.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),dt.setFromProjectionMatrix(q,Gi,j.reversedDepth),X=this.localClippingEnabled,it=yt.init(this.clippingPlanes,X),m=nt.get(I,v.length),m.init(),v.push(m),xt.enabled===!0&&xt.isPresenting===!0){let mt=y.xr.getDepthSensingMesh();mt!==null&&Xl(mt,j,-1/0,y.sortObjects)}Xl(I,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,Z),lt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,lt&&Nt.addToRenderList(m,I),this.info.render.frame++,it===!0&&yt.beginShadows();let Q=f.state.shadowsArray;Ft.render(Q,I,j),it===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,$=m.transmissive;if(f.setupLights(),j.isArrayCamera){let mt=j.cameras;if($.length>0)for(let Pt=0,kt=mt.length;Pt<kt;Pt++){let zt=mt[Pt];Bc(et,$,I,zt)}lt&&Nt.render(I);for(let Pt=0,kt=mt.length;Pt<kt;Pt++){let zt=mt[Pt];zc(m,I,zt,zt.viewport)}}else $.length>0&&Bc(et,$,I,j),lt&&Nt.render(I),zc(m,I,j);R!==null&&A===0&&(Ot.updateMultisampleRenderTarget(R),Ot.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,j),Ct.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(f=_[_.length-1],it===!0&&yt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Xl(I,j,Q,et){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||dt.intersectsSprite(I)){et&&ot.setFromMatrixPosition(I.matrixWorld).applyMatrix4(q);let Pt=Y.update(I),kt=I.material;kt.visible&&m.push(I,Pt,kt,Q,ot.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||dt.intersectsObject(I))){let Pt=Y.update(I),kt=I.material;if(et&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ot.copy(I.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),ot.copy(Pt.boundingSphere.center)),ot.applyMatrix4(I.matrixWorld).applyMatrix4(q)),Array.isArray(kt)){let zt=Pt.groups;for(let Zt=0,Jt=zt.length;Zt<Jt;Zt++){let Xt=zt[Zt],pe=kt[Xt.materialIndex];pe&&pe.visible&&m.push(I,Pt,pe,Q,ot.z,Xt)}}else kt.visible&&m.push(I,Pt,kt,Q,ot.z,null)}}let mt=I.children;for(let Pt=0,kt=mt.length;Pt<kt;Pt++)Xl(mt[Pt],j,Q,et)}function zc(I,j,Q,et){let $=I.opaque,mt=I.transmissive,Pt=I.transparent;f.setupLightsView(Q),it===!0&&yt.setGlobalState(y.clippingPlanes,Q),et&&gt.viewport(M.copy(et)),$.length>0&&ua($,j,Q),mt.length>0&&ua(mt,j,Q),Pt.length>0&&ua(Pt,j,Q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Bc(I,j,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[et.id]===void 0&&(f.state.transmissionRenderTarget[et.id]=new Ji(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?nn:Yi,minFilter:Bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let mt=f.state.transmissionRenderTarget[et.id],Pt=et.viewport||M;mt.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);let kt=y.getRenderTarget(),zt=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(mt),y.getClearColor(N),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Nt.render(Q);let Jt=y.toneMapping;y.toneMapping=vn;let Xt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),f.setupLightsView(et),it===!0&&yt.setGlobalState(y.clippingPlanes,et),ua(I,Q,et),Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt),wt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let we=0,ke=j.length;we<ke;we++){let Ce=j[we],Ee=Ce.object,$t=Ce.geometry,Ne=Ce.material,ve=Ce.group;if(Ne.side===ce&&Ee.layers.test(et.layers)){let Si=Ne.side;Ne.side=ii,Ne.needsUpdate=!0,kc(Ee,Q,et,$t,Ne,ve),Ne.side=Si,Ne.needsUpdate=!0,pe=!0}}pe===!0&&(Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt))}y.setRenderTarget(kt,zt,Zt),y.setClearColor(N,P),Xt!==void 0&&(et.viewport=Xt),y.toneMapping=Jt}function ua(I,j,Q){let et=j.isScene===!0?j.overrideMaterial:null;for(let $=0,mt=I.length;$<mt;$++){let Pt=I[$],kt=Pt.object,zt=Pt.geometry,Zt=Pt.group,Jt=Pt.material;Jt.allowOverride===!0&&et!==null&&(Jt=et),kt.layers.test(Q.layers)&&kc(kt,j,Q,zt,Jt,Zt)}}function kc(I,j,Q,et,$,mt){I.onBeforeRender(y,j,Q,et,$,mt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(y,j,Q,et,I,mt),$.transparent===!0&&$.side===ce&&$.forceSinglePass===!1?($.side=ii,$.needsUpdate=!0,y.renderBufferDirect(Q,j,et,$,I,mt),$.side=pn,$.needsUpdate=!0,y.renderBufferDirect(Q,j,et,$,I,mt),$.side=ce):y.renderBufferDirect(Q,j,et,$,I,mt),I.onAfterRender(y,j,Q,et,$,mt)}function da(I,j,Q){j.isScene!==!0&&(j=J);let et=Mt.get(I),$=f.state.lights,mt=f.state.shadowsArray,Pt=$.state.version,kt=K.getParameters(I,$.state,mt,j,Q),zt=K.getProgramCacheKey(kt),Zt=et.programs;et.environment=I.isMeshStandardMaterial?j.environment:null,et.fog=j.fog,et.envMap=(I.isMeshStandardMaterial?Dt:he).get(I.envMap||et.environment),et.envMapRotation=et.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,Zt===void 0&&(I.addEventListener("dispose",ct),Zt=new Map,et.programs=Zt);let Jt=Zt.get(zt);if(Jt!==void 0){if(et.currentProgram===Jt&&et.lightsStateVersion===Pt)return Hc(I,kt),Jt}else kt.uniforms=K.getUniforms(I),I.onBeforeCompile(kt,y),Jt=K.acquireProgram(kt,zt),Zt.set(zt,Jt),et.uniforms=kt.uniforms;let Xt=et.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Xt.clippingPlanes=yt.uniform),Hc(I,kt),et.needsLights=Mf(I),et.lightsStateVersion=Pt,et.needsLights&&(Xt.ambientLightColor.value=$.state.ambient,Xt.lightProbe.value=$.state.probe,Xt.directionalLights.value=$.state.directional,Xt.directionalLightShadows.value=$.state.directionalShadow,Xt.spotLights.value=$.state.spot,Xt.spotLightShadows.value=$.state.spotShadow,Xt.rectAreaLights.value=$.state.rectArea,Xt.ltc_1.value=$.state.rectAreaLTC1,Xt.ltc_2.value=$.state.rectAreaLTC2,Xt.pointLights.value=$.state.point,Xt.pointLightShadows.value=$.state.pointShadow,Xt.hemisphereLights.value=$.state.hemi,Xt.directionalShadowMap.value=$.state.directionalShadowMap,Xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xt.spotShadowMap.value=$.state.spotShadowMap,Xt.spotLightMatrix.value=$.state.spotLightMatrix,Xt.spotLightMap.value=$.state.spotLightMap,Xt.pointShadowMap.value=$.state.pointShadowMap,Xt.pointShadowMatrix.value=$.state.pointShadowMatrix),et.currentProgram=Jt,et.uniformsList=null,Jt}function Oc(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=er.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function Hc(I,j){let Q=Mt.get(I);Q.outputColorSpace=j.outputColorSpace,Q.batching=j.batching,Q.batchingColor=j.batchingColor,Q.instancing=j.instancing,Q.instancingColor=j.instancingColor,Q.instancingMorph=j.instancingMorph,Q.skinning=j.skinning,Q.morphTargets=j.morphTargets,Q.morphNormals=j.morphNormals,Q.morphColors=j.morphColors,Q.morphTargetsCount=j.morphTargetsCount,Q.numClippingPlanes=j.numClippingPlanes,Q.numIntersection=j.numClipIntersection,Q.vertexAlphas=j.vertexAlphas,Q.vertexTangents=j.vertexTangents,Q.toneMapping=j.toneMapping}function yf(I,j,Q,et,$){j.isScene!==!0&&(j=J),Ot.resetTextureUnits();let mt=j.fog,Pt=et.isMeshStandardMaterial?j.environment:null,kt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qn,zt=(et.isMeshStandardMaterial?Dt:he).get(et.envMap||Pt),Zt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Jt=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Xt=!!Q.morphAttributes.position,pe=!!Q.morphAttributes.normal,we=!!Q.morphAttributes.color,ke=vn;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ke=y.toneMapping);let Ce=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ee=Ce!==void 0?Ce.length:0,$t=Mt.get(et),Ne=f.state.lights;if(it===!0&&(X===!0||I!==S)){let pi=I===S&&et.id===w;yt.setState(et,I,pi)}let ve=!1;et.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ne.state.version||$t.outputColorSpace!==kt||$.isBatchedMesh&&$t.batching===!1||!$.isBatchedMesh&&$t.batching===!0||$.isBatchedMesh&&$t.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&$t.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&$t.instancing===!1||!$.isInstancedMesh&&$t.instancing===!0||$.isSkinnedMesh&&$t.skinning===!1||!$.isSkinnedMesh&&$t.skinning===!0||$.isInstancedMesh&&$t.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&$t.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&$t.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&$t.instancingMorph===!1&&$.morphTexture!==null||$t.envMap!==zt||et.fog===!0&&$t.fog!==mt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==yt.numPlanes||$t.numIntersection!==yt.numIntersection)||$t.vertexAlphas!==Zt||$t.vertexTangents!==Jt||$t.morphTargets!==Xt||$t.morphNormals!==pe||$t.morphColors!==we||$t.toneMapping!==ke||$t.morphTargetsCount!==Ee)&&(ve=!0):(ve=!0,$t.__version=et.version);let Si=$t.currentProgram;ve===!0&&(Si=da(et,j,$));let Ms=!1,Ei=!1,gr=!1,ze=Si.getUniforms(),Di=$t.uniforms;if(gt.useProgram(Si.program)&&(Ms=!0,Ei=!0,gr=!0),et.id!==w&&(w=et.id,Ei=!0),Ms||S!==I){gt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ze.setValue(U,"projectionMatrix",I.projectionMatrix),ze.setValue(U,"viewMatrix",I.matrixWorldInverse);let vi=ze.map.cameraPosition;vi!==void 0&&vi.setValue(U,rt.setFromMatrixPosition(I.matrixWorld)),St.logarithmicDepthBuffer&&ze.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ze.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,Ei=!0,gr=!0)}if($.isSkinnedMesh){ze.setOptional(U,$,"bindMatrix"),ze.setOptional(U,$,"bindMatrixInverse");let pi=$.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),ze.setValue(U,"boneTexture",pi.boneTexture,Ot))}$.isBatchedMesh&&(ze.setOptional(U,$,"batchingTexture"),ze.setValue(U,"batchingTexture",$._matricesTexture,Ot),ze.setOptional(U,$,"batchingIdTexture"),ze.setValue(U,"batchingIdTexture",$._indirectTexture,Ot),ze.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&ze.setValue(U,"batchingColorTexture",$._colorsTexture,Ot));let Li=Q.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&ft.update($,Q,Si),(Ei||$t.receiveShadow!==$.receiveShadow)&&($t.receiveShadow=$.receiveShadow,ze.setValue(U,"receiveShadow",$.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Di.envMap.value=zt,Di.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&j.environment!==null&&(Di.envMapIntensity.value=j.environmentIntensity),Ei&&(ze.setValue(U,"toneMappingExposure",y.toneMappingExposure),$t.needsLights&&_f(Di,gr),mt&&et.fog===!0&&ht.refreshFogUniforms(Di,mt),ht.refreshMaterialUniforms(Di,et,z,O,f.state.transmissionRenderTarget[I.id]),er.upload(U,Oc($t),Di,Ot)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(er.upload(U,Oc($t),Di,Ot),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ze.setValue(U,"center",$.center),ze.setValue(U,"modelViewMatrix",$.modelViewMatrix),ze.setValue(U,"normalMatrix",$.normalMatrix),ze.setValue(U,"modelMatrix",$.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let pi=et.uniformsGroups;for(let vi=0,Yl=pi.length;vi<Yl;vi++){let qn=pi[vi];le.update(qn,Si),le.bind(qn,Si)}}return Si}function _f(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Mf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,j,Q){let et=Mt.get(I);et.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Mt.get(I.texture).__webglTexture=j,Mt.get(I.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let Q=Mt.get(I);Q.__webglFramebuffer=j,Q.__useDefaultFramebuffer=j===void 0};let bf=U.createFramebuffer();this.setRenderTarget=function(I,j=0,Q=0){R=I,E=j,A=Q;let et=!0,$=null,mt=!1,Pt=!1;if(I){let zt=Mt.get(I);if(zt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(U.FRAMEBUFFER,null),et=!1;else if(zt.__webglFramebuffer===void 0)Ot.setupRenderTarget(I);else if(zt.__hasExternalTextures)Ot.rebindTextures(I,Mt.get(I.texture).__webglTexture,Mt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Xt=I.depthTexture;if(zt.__boundDepthTexture!==Xt){if(Xt!==null&&Mt.has(Xt)&&(I.width!==Xt.image.width||I.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(I)}}let Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Pt=!0);let Jt=Mt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[j])?$=Jt[j][Q]:$=Jt[j],mt=!0):I.samples>0&&Ot.useMultisampledRTT(I)===!1?$=Mt.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?$=Jt[Q]:$=Jt,M.copy(I.viewport),C.copy(I.scissor),F=I.scissorTest}else M.copy(B).multiplyScalar(z).floor(),C.copy(G).multiplyScalar(z).floor(),F=tt;if(Q!==0&&($=bf),gt.bindFramebuffer(U.FRAMEBUFFER,$)&&et&&gt.drawBuffers(I,$),gt.viewport(M),gt.scissor(C),gt.setScissorTest(F),mt){let zt=Mt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+j,zt.__webglTexture,Q)}else if(Pt){let zt=j;for(let Zt=0;Zt<I.textures.length;Zt++){let Jt=Mt.get(I.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,Jt.__webglTexture,Q,zt)}}else if(I!==null&&Q!==0){let zt=Mt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zt.__webglTexture,Q)}w=-1},this.readRenderTargetPixels=function(I,j,Q,et,$,mt,Pt,kt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){gt.bindFramebuffer(U.FRAMEBUFFER,zt);try{let Zt=I.textures[kt],Jt=Zt.format,Xt=Zt.type;if(!St.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-et&&Q>=0&&Q<=I.height-$&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+kt),U.readPixels(j,Q,et,$,Wt.convert(Jt),Wt.convert(Xt),mt))}finally{let Zt=R!==null?Mt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(I,j,Q,et,$,mt,Pt,kt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt)if(j>=0&&j<=I.width-et&&Q>=0&&Q<=I.height-$){gt.bindFramebuffer(U.FRAMEBUFFER,zt);let Zt=I.textures[kt],Jt=Zt.format,Xt=Zt.type;if(!St.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,pe),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+kt),U.readPixels(j,Q,et,$,Wt.convert(Jt),Wt.convert(Xt),0);let we=R!==null?Mt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,we);let ke=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await id(U,ke,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,pe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.deleteBuffer(pe),U.deleteSync(ke),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,Q=0){let et=Math.pow(2,-Q),$=Math.floor(I.image.width*et),mt=Math.floor(I.image.height*et),Pt=j!==null?j.x:0,kt=j!==null?j.y:0;Ot.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Pt,kt,$,mt),gt.unbindTexture()};let wf=U.createFramebuffer(),Sf=U.createFramebuffer();this.copyTextureToTexture=function(I,j,Q=null,et=null,$=0,mt=null){mt===null&&($!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=$,$=0):mt=0);let Pt,kt,zt,Zt,Jt,Xt,pe,we,ke,Ce=I.isCompressedTexture?I.mipmaps[mt]:I.image;if(Q!==null)Pt=Q.max.x-Q.min.x,kt=Q.max.y-Q.min.y,zt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,Jt=Q.min.y,Xt=Q.isBox3?Q.min.z:0;else{let Li=Math.pow(2,-$);Pt=Math.floor(Ce.width*Li),kt=Math.floor(Ce.height*Li),I.isDataArrayTexture?zt=Ce.depth:I.isData3DTexture?zt=Math.floor(Ce.depth*Li):zt=1,Zt=0,Jt=0,Xt=0}et!==null?(pe=et.x,we=et.y,ke=et.z):(pe=0,we=0,ke=0);let Ee=Wt.convert(j.format),$t=Wt.convert(j.type),Ne;j.isData3DTexture?(Ot.setTexture3D(j,0),Ne=U.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Ot.setTexture2DArray(j,0),Ne=U.TEXTURE_2D_ARRAY):(Ot.setTexture2D(j,0),Ne=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,j.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,j.unpackAlignment);let ve=U.getParameter(U.UNPACK_ROW_LENGTH),Si=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ms=U.getParameter(U.UNPACK_SKIP_PIXELS),Ei=U.getParameter(U.UNPACK_SKIP_ROWS),gr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);let ze=I.isDataArrayTexture||I.isData3DTexture,Di=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Li=Mt.get(I),pi=Mt.get(j),vi=Mt.get(Li.__renderTarget),Yl=Mt.get(pi.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,vi.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yl.__webglFramebuffer);for(let qn=0;qn<zt;qn++)ze&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,$,Xt+qn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(j).__webglTexture,mt,ke+qn)),U.blitFramebuffer(Zt,Jt,Pt,kt,pe,we,Pt,kt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||Mt.has(I)){let Li=Mt.get(I),pi=Mt.get(j);gt.bindFramebuffer(U.READ_FRAMEBUFFER,wf),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sf);for(let vi=0;vi<zt;vi++)ze?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Li.__webglTexture,$,Xt+vi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Li.__webglTexture,$),Di?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pi.__webglTexture,mt,ke+vi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pi.__webglTexture,mt),$!==0?U.blitFramebuffer(Zt,Jt,Pt,kt,pe,we,Pt,kt,U.COLOR_BUFFER_BIT,U.NEAREST):Di?U.copyTexSubImage3D(Ne,mt,pe,we,ke+vi,Zt,Jt,Pt,kt):U.copyTexSubImage2D(Ne,mt,pe,we,Zt,Jt,Pt,kt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Di?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Ne,mt,pe,we,ke,Pt,kt,zt,Ee,$t,Ce.data):j.isCompressedArrayTexture?U.compressedTexSubImage3D(Ne,mt,pe,we,ke,Pt,kt,zt,Ee,Ce.data):U.texSubImage3D(Ne,mt,pe,we,ke,Pt,kt,zt,Ee,$t,Ce):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,pe,we,Pt,kt,Ee,$t,Ce.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,pe,we,Ce.width,Ce.height,Ee,Ce.data):U.texSubImage2D(U.TEXTURE_2D,mt,pe,we,Pt,kt,Ee,$t,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Si),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ms),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ei),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gr),mt===0&&j.generateMipmaps&&U.generateMipmap(Ne),gt.unbindTexture()},this.initRenderTarget=function(I){Mt.get(I).__webglFramebuffer===void 0&&Ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ot.setTextureCube(I,0):I.isData3DTexture?Ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ot.setTexture2DArray(I,0):Ot.setTexture2D(I,0),gt.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,gt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ut=Math.PI*2,at=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),st=(r,t,e)=>r+(t-r)*e,k=(r,t,e)=>{let i=at((e-r)/(t-r));return i*i*(3-2*i)},Tt=(r,t,e,i)=>st(r,t,1-Math.exp(-e*i)),jt=r=>Math.atan2(Math.sin(r),Math.cos(r)),Ud=(r,t,e)=>r+at(jt(t-r),-e,e);function Ae(r){let t=r>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[Math.floor(e()*i.length)],e}var ol=(r,t)=>{let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Gt(r,t){let e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,a=n*n*(3-2*n),o=s*s*(3-2*s);return st(st(ol(e,i),ol(e+1,i),a),st(ol(e,i+1),ol(e+1,i+1),a),o)*2-1}var On=(r,t,e=3)=>{let i=0,n=.5;for(let s=0;s<e;s++)i+=n*Gt(r,t),r=r*2.03+17.1,t=t*2.03-9.7,n*=.5;return i};var be=150,_n=-.24,It={x:18.5,z:-32,r:6.4},Jr=new H(-.42,1,.34).normalize(),ne={uTime:{value:0},uGobo:{value:null},uSun:{value:Jr},uHawk:{value:new Me(0,0,0,0)},uTrail:{value:null},uFocus:{value:new H(0,0,-1)},uCut:{value:0},uHeight:{value:null},uDapple:{value:1},uCover:{value:new Me(0,0,0,0)},uRain:{value:0},uSoak:{value:0},uMist:{value:0},uPond:{value:null},uPondAt:{value:new H(1e6,1e6,1)},uPools:{value:Array.from({length:6},()=>new H(0,0,0))}};function Fd(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Ae(5);t.width=t.height=512,e.fillStyle="#000",e.fillRect(0,0,512,512),e.globalCompositeOperation="lighter";for(let s=0;s<26;s++){let a=i()*512,o=i()*512,l=i.range(14,58),h=5+i()*22;for(let c=0;c<h;c++){let u=i()*ut,d=Math.sqrt(i())*l,p=i.range(3,15),x=i.range(.25,.8);for(let g of[-512,0,512])for(let m of[-512,0,512]){let f=a+Math.cos(u)*d+g,v=o+Math.sin(u)*d+m;if(f<-20||v<-20||f>532||v>532)continue;let _=e.createRadialGradient(f,v,0,f,v,p);_.addColorStop(0,`rgba(255,255,255,${x})`),_.addColorStop(.55,`rgba(255,255,255,${x*.8})`),_.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=_,e.beginPath(),e.ellipse(f,v,p,p*.8,u,0,ut),e.fill()}}}let n=new hi(t);return n.wrapS=n.wrapT=Fi,n.anisotropy=4,n}var Nd=`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`,hc="vec3 jMurk(vec3 c, float path, float clear, float lit) { vec3 keep = exp(-mix(vec3(1.75, 1.05, 2.0), vec3(.27, .082, .120), clear) * path); return c * keep + mix(vec3(.034, .046, .022), vec3(.013, .066, .056), clear) * lit * (1. - keep); }",qx=`
uniform float uTime, uCut, uDapple, uRain, uSoak, uMist; uniform vec4 uCover;${Nd} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk; uniform vec3 uPools[6];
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
${hc}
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
`,Xx=oe.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;");function ue(r,t={}){let e=(n,s)=>{Object.assign(n.uniforms,ne,t.uniforms);let a=t.sway?`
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
${Nd}
${t.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertex||""}
${a}`),s)return;t.vertexNormal&&(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vertexNormal}`));let o=n.fragmentShader.replace("#include <common>",`#include <common>
${t.fragmentHead||""}`).replace("void main() {",`${qx}
void main() {`).replace("#include <lights_fragment_begin>",`float jSunlight = jDapple(jWorld());
${Xx}`);t.cut&&(o=o.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      { vec3 v = -vViewPosition; float along = dot(v, uFocus) / dot(uFocus, uFocus);
        float keep = smoothstep(1.2, 3.4, length(v));
        if (along < .93) keep = min(keep, mix(1., smoothstep(.9, 2.6, length(v - uFocus * along)), uCut));
        if (keep < .98 && jDither(gl_FragCoord.xy) > keep) discard; }`));let l=/^(ground|rock|log|stump|bark|litter|vine|root)/.test(t.tag)?".56":/^(fern|leaves|crown|grass|drift)/.test(t.tag)?".84":"",h=l?`diffuseColor.rgb *= mix(1., ${l}, uSoak);${t.tag==="ground"?`
      if (uSoak > 0.) { vec3 w = jWorld(); float level = smoothstep(.965, .99, dot(normalize(vNormal), normalize(viewMatrix[1].xyz))); jPuddle = smoothstep(.64, .74, jCloud(w.xz * .55 + 3.7) + (.12 - dot(diffuseColor.rgb, vec3(.5))) * .9) * level * smoothstep(.02, .10, w.y - ${_n}) * smoothstep(.35, .9, uSoak); vec2 ring = uRain > 0. ? jRings(w.xz) * uRain : vec2(0.);
        // Clear water over the leaves, with a broken reflection of canopy and sky that strengthens at a glance.
        vec3 look = normalize(cameraPosition - w); float graze = pow(1. - max(0., look.y), 2.5), gap = smoothstep(.42, .72, jCloud((w.xz - look.xz / max(.25, look.y) * 5. + ring * .5) * vec2(.9, .55)));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .6 + vec3(.050, .066, .060) * ((.12 + .9 * graze) * (.25 + gap) + max(0., dot(ring, vec2(.75, .65))) * .55), jPuddle); }`:""}`:"",c=/^(fern|leaves|crown)/.test(t.tag)?"roughnessFactor = mix(roughnessFactor, .2, uSoak);":l?`roughnessFactor = mix(roughnessFactor, ${t.tag==="ground"?".55":".42"}, uSoak * .9);${t.tag==="ground"?" roughnessFactor = mix(roughnessFactor, .07, jPuddle);":""}`:"";t.tag==="ground"&&(o=o.replace("void main() {",`float jPuddle = 0.;
void main() {`)),(t.color||h)&&(o=o.replace("#include <map_fragment>",`#include <map_fragment>
${t.color||""}
${h}`)),t.normal&&(o=o.replace("#include <normal_fragment_maps>",t.normal+(t.tag==="ground"?`
      if (jPuddle > 0.) { vec2 r = uRain > 0. ? jRings(jWorld().xz) * uRain * .5 : vec2(0.); normal = normalize(mix(normal, (viewMatrix * vec4(-r.x, 1., -r.y, 0.)).xyz, jPuddle * .94)); }`:""))),(t.rough||c)&&(o=o.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.rough||""}
${c}`)),o=o.replace("#include <fog_fragment>",`#include <fog_fragment>
      #ifdef USE_FOG
      if (uMist > 0. && cameraPosition.y > ${_n}) { vec3 w = jWorld(); float bank = jCloud(w.xz * .115 + uTime * vec2(.075, .05)); float m = uMist * exp(-max(0., w.y + .1) * .62) * (1. - exp(-max(0., vFogDepth - 3.) * .055)) * (.30 + .95 * smoothstep(.28, .78, bank)); m = min(m, .82);
        gl_FragColor = mix(gl_FragColor, vec4(fogColor * 1.12 + .05, 1.), m); }
      #endif`);let u=t.leaf?`
      { float through = max(0., dot(-normal, directLight.direction)); float look = pow(max(0., dot(normalize(-vViewPosition), directLight.direction)), 3.);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.25, .35) * directLight.color * (through * .34 + look * .12) * ${t.leaf.toFixed(2)}; }`:"";t.tag!=="water"&&t.tag!=="pool"&&(o=o.replace("#include <opaque_fragment>",`{ vec3 jw = jWorld(); float jsub = ${_n.toFixed(2)} - jw.y;
      float below = ${_n.toFixed(2)} - cameraPosition.y; vec3 to = cameraPosition - jw;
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
${t.end||""}`),n.fragmentShader=o};r.onBeforeCompile=n=>e(n,!1);let i=`jungle-${t.tag||""}-${t.sway||0}-${t.leaf||0}-${t.cut?1:0}`;if(r.customProgramCacheKey=()=>i,t.sway||t.vertex){let n=new Xs({depthPacking:tl,map:r.map,alphaTest:r.alphaTest,side:r.side});n.onBeforeCompile=s=>e(s,!0),n.customProgramCacheKey=()=>i+"-depth",r.userData.depth=n}return r}var ll=class{constructor(t=256){this.n=t,this.data=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)this.data[e*4]=this.data[e*4+1]=128;this.level=new Float32Array(t*t),this.live=new Set,this.texture=new Wi(this.data,t,t,Ye),this.texture.minFilter=this.texture.magFilter=Je,this.texture.needsUpdate=!0,ne.uTrail.value=this.texture}press(t,e,i,n){let s=this.n,a=s/be,o=(t/be+.5)*s-.5,l=(e/be+.5)*s-.5,h=i*a;for(let c=Math.max(0,Math.ceil(l-h));c<=Math.min(s-1,l+h);c++)for(let u=Math.max(0,Math.ceil(o-h));u<=Math.min(s-1,o+h);u++){let d=u-o,p=c-l,x=Math.hypot(d,p)/h;if(x>=1)continue;let g=c*s+u,m=n*(1-x*x);if(m<this.level[g])continue;this.level[g]=m,this.live.add(g);let f=Math.hypot(d,p)||1;this.data[g*4]=128+d/f*120,this.data[g*4+1]=128+p/f*120,this.data[g*4+2]=m*255}}update(t){if(!this.live.size)return;let e=Math.exp(-t*.55);for(let i of this.live)(this.level[i]*=e)<.012&&(this.level[i]=0,this.live.delete(i)),this.data[i*4+2]=this.level[i]*255;this.texture.needsUpdate=!0}clear(){this.live.clear(),this.level.fill(0);for(let t=0;t<this.level.length;t++)this.data[t*4+2]=0;this.texture.needsUpdate=!0}};function Mn(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Vt,h=0;for(let c=0;c<r.length;++c){let u=r[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+c);c+=r[d].attributes.position.count}l.setIndex(u)}for(let c in s){let u=zd(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<a[c].length;++g)p.push(a[c][g][d]);let x=zd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(x)}}return l}function zd(r){let t,e,i,n=-1,s=0;for(let h=0;h<r.length;++h){let c=r[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}let a=new t(s),o=new te(a,e,i),l=0;for(let h=0;h<r.length;++h){let c=r[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=c.count;d<p;d++)for(let x=0;x<e;x++){let g=c.getComponent(d,x);o.setComponent(d+u,x,g)}}else a.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var ge={x:18,z:12,corner:5},He=60,At=_n;var Xe=257,Ge=1024,ui=r=>7.5+4.6*Math.sin(r*.062)+1.7*Math.sin(r*.16+1),ul=r=>2.35+.5*Math.sin(r*.13+2);function rn(r,t){let e=ui(t+.5)-ui(t-.5);return Math.abs(r-ui(t))/Math.sqrt(1+e*e)-ul(t)}function Re(r,t){let e=Math.atan2(t-It.z,r-It.x);return Math.hypot(r-It.x,t-It.z)-It.r*(1+.05*Math.sin(e*3+1)+.03*Math.sin(e*5+.4))}var fs=(r,t)=>Math.min(rn(r,t),Re(r,t));function gi(r,t){let e=Math.abs(r)-ge.x+ge.corner,i=Math.abs(t)-ge.z+ge.corner;return Math.hypot(Math.max(e,0),Math.max(i,0))+Math.min(Math.max(e,i),0)-ge.corner}function Yx(r,t){let e=rn(r,t),i=gi(r,t),n=.34+On(r*.055,t*.055,3)*st(.45,1.7,k(0,14,i))+On(r*.22+40,t*.22,2)*.24;n=Math.max(n,.06+n*.25);let s=Math.hypot(r,t);n+=k(He-6,He+12,s)*3.2;let a=-.62-.55*k(-.7,-2.1,e)+Gt(r*.5,t*.5)*.09,o=st(a,n,k(-1.5,1.1,e+Gt(r*.35,t*.35)*.35)),l=Re(r,t);if(l>6)return o;let h=st(.05+o*.3,o,k(.5,6,l)),c=_n-.1-3*k(.2,-4.6,l)+Gt(r*.6,t*.6)*.05;return st(c,h,k(-.7,.9,l))}var cc=132,Bd=768,jx=(r,t,e,i,n)=>{let s=at((i/e+.5)*t-.5,0,t-1.001),a=at((n/e+.5)*t-.5,0,t-1.001),o=s|0,l=a|0,h=s-o,c=a-l,u=l*t+o;return(r[u]*(1-h)+r[u+1]*h)*(1-c)+(r[u+t]*(1-h)+r[u+t+1]*h)*c};function hl(r,t){let e=new Float32Array(t*t),i=new Float32Array(t),n=new Int32Array(t),s=new Float32Array(t+1);for(let o=0;o<t*t;o++)e[o]=r[o]?0:1e9;let a=(o,l)=>{for(let c=0;c<t;c++)i[c]=e[o+c*l];let h=0;n[0]=0,s[0]=-1e18,s[1]=1e18;for(let c=1;c<t;c++){let u;for(;(u=(i[c]+c*c-i[n[h]]-n[h]*n[h])/(2*c-2*n[h]))<=s[h];)h--;h++,n[h]=c,s[h]=u,s[h+1]=1e18}for(let c=0,u=0;c<t;c++){for(;s[u+1]<c;)u++;e[o+c*l]=(c-n[u])**2+i[n[u]]}};for(let o=0;o<t;o++)a(o,t);for(let o=0;o<t;o++)a(o*t,1);for(let o=0;o<t*t;o++)e[o]=Math.sqrt(e[o]);return e}var cl=class r{constructor(){this.ground=new Float32Array(Xe*Xe);for(let t=0;t<Xe;t++)for(let e=0;e<Xe;e++)this.ground[t*Xe+e]=Yx((e/(Xe-1)-.5)*be,(t/(Xe-1)-.5)*be);this.top=new Float32Array(Ge*Ge);for(let t=0;t<Ge;t++)for(let e=0;e<Ge;e++)this.top[t*Ge+e]=this.groundHeight((e/(Ge-1)-.5)*be,(t/(Ge-1)-.5)*be);this.solids=[],this.layout()}static sample(t,e,i,n){let s=at((i/be+.5)*(e-1),0,e-1.001),a=at((n/be+.5)*(e-1),0,e-1.001),o=s|0,l=a|0,h=s-o,c=a-l,u=l*e+o;return(t[u]*(1-h)+t[u+1]*h)*(1-c)+(t[u+e]*(1-h)+t[u+e+1]*h)*c}groundHeight(t,e){return r.sample(this.ground,Xe,t,e)}height(t,e){return r.sample(this.top,Ge,t,e)}stamp(t,e,i,n){let s=(Ge-1)/be,a=(t/be+.5)*(Ge-1),o=(i/be+.5)*(Ge-1),l=n*s;for(let h=Math.max(0,Math.ceil(o-l));h<=Math.min(Ge-1,o+l);h++)for(let c=Math.max(0,Math.ceil(a-l));c<=Math.min(Ge-1,a+l);c++){let u=(c-a)**2+(h-o)**2;if(u<l*l){let d=h*Ge+c;this.top[d]=Math.max(this.top[d],e+Math.sqrt(l*l-u)/s)}}}layout(){let t=Ae(77),e=(a,o,l,h)=>h.every(c=>Math.hypot(c.x-a,c.z-o)>c.r+l);this.trees=[],this.cover=[],this.rocks=[];let i=(a,o,l)=>{gi(a,o)>l+1.6&&rn(a,o)>l+.6&&e(a,o,l+2.6,this.trees)&&this.trees.push({x:a,z:o,r:l,kind:Math.floor(t()*3),turn:t()*ut,tall:t.range(.9,1.2)})};for(let a=0;a<70;a++){let o=t()*ut,l=t.range(3,9);i(Math.cos(o)*(ge.x+l),Math.sin(o)*(ge.z+l),t.range(.8,1.6))}for(let a=0;a<260;a++){let o=t()*ut,l=Math.sqrt(t())*He;i(Math.cos(o)*l,Math.sin(o)*l,t.range(.8,2))}for(let a=0;a<90;a++){let o=a/90*ut,l=He+t.range(1,11);i(Math.cos(o)*l,Math.sin(o)*l,t.range(1,2.2))}for(let a of this.trees)this.solids.push({x:a.x,z:a.z,r:a.r*1.25});for(let a=0;a<900&&this.cover.length<17;a++){let o=t()*ut,l=Math.sqrt(t())*(He-6),h=Math.cos(o)*l,c=Math.sin(o)*l,u=t.range(3.6,5);gi(h,c)>u+.8&&rn(h,c)>u+.5&&this.cover.every(d=>Math.hypot(d.x-h,d.z-c)>15)&&this.trees.every(d=>Math.hypot(d.x-h,d.z-c)>d.r+2.2)&&this.cover.push({x:h,z:c,r:u})}for(let a=0;a<400&&this.rocks.length<64;a++){let o=t()<.62,l=t.range(-He,He),h=t()<.5?-1:1,c=o?ui(l)+h*(ul(l)+t.range(-.9,1.6)):t.range(-He,He),u=gi(c,l)<1.5,d=u?t.range(.28,.5):t.range(.6,1.9);Math.hypot(c,l)>He||u&&!o||!e(c,l,d+.5,this.trees)||!e(c,l,d+1,this.cover)||!e(c,l,d+.8,this.rocks)||(this.rocks.push({x:c,z:l,r:d,kind:Math.floor(t()*5),turn:t()*ut}),this.rocks.at(-1).low=u,u||this.solids.push({x:c,z:l,r:d*.88}))}this.logs=[];for(let a=0;a<300&&this.logs.length<9;a++){let o=t()*ut,l=t.range(24,He-6),h=Math.cos(o)*l,c=Math.sin(o)*l;if(gi(h,c)<5||rn(h,c)<4||!e(h,c,4.5,this.trees)||!e(h,c,3,this.cover)||!e(h,c,3,this.rocks)||!e(h,c,10,this.logs))continue;let u=t()*ut,d=this.logs.length%3===2,p=t.range(2.1,2.7);if(this.logs.push({x:h,z:c,r:2,turn:u,stump:d,scale:p}),d)this.solids.push({x:h,z:c,r:1.5});else for(let x=-3;x<=3;x++)this.solids.push({x:h+Math.cos(u)*x*.42*p,z:c-Math.sin(u)*x*.42*p,r:.62})}let n=a=>Re(a.x,a.z)<a.r+(a.tall?1.5:.9);this.roots=[];let s=(a,o,l,h,c,u,d)=>{let p=[],x=t.range(-.05,.05),g=l;for(let m=0;m<=h;m+=.3){let f=m/h,v=c*Math.pow(1-f,.75)+.035,_=this.groundHeight(a,o);p.push({x:a,y:_-v*(u?.42:.2)+Math.max(0,Gt(m*.5+a,o))*v*.6-k(.8,1,f)*v*1.4,z:o,r:v}),g+=x+Gt(m*.55+l*9,h)*.16,a+=Math.cos(g)*.3,o+=Math.sin(g)*.3}if(!(d||p.some(m=>Re(m.x,m.z)<.6))){for(let m of p)this.stamp(m.x,m.y,m.z,m.r);this.roots.push(p)}};for(let a of this.trees)if(Math.hypot(a.x,a.z)<He){let o=gi(a.x,a.z)<9,l=o?5:3;for(let h=0;h<l;h++){let c=a.turn+(h+t.range(-.25,.25))/l*ut;s(a.x+Math.cos(c)*a.r*1.15,a.z+Math.sin(c)*a.r*1.15,c,t.range(3.5,o?11:7),a.r*t.range(.2,.3),!1,n(a))}}s(-19,-5,.32,15,.27,!0),s(-5,13,-1.05,11,.25,!0),s(17,8.5,-2.75,9,.24,!0),s(-14,13,-.9,10,.2,!0);for(let a of["trees","cover","rocks","logs","solids"])this[a]=this[a].filter(o=>!n(o))}solidify(t){let e=Bd,i=cc/e,n=new Uint8Array(e*e),s=f=>Math.floor((f/cc+.5)*e),a=(Ge-1)/be,o=new H;for(let{geometry:f,matrix:v,low:_}of t){if(Math.hypot(v.elements[12],v.elements[14])>He+4)continue;let y=f.attributes.position,b=f.index,E=new Float32Array(y.count*3);for(let A=0;A<y.count;A++)o.fromBufferAttribute(y,A).applyMatrix4(v).toArray(E,A*3);for(let A=0;A<b.count;A+=3){let R=b.getX(A)*3,w=b.getX(A+1)*3,S=b.getX(A+2)*3;if(Math.min(E[R+1],E[w+1],E[S+1])>3)continue;let M=Math.max(Math.hypot(E[R]-E[w],E[R+1]-E[w+1],E[R+2]-E[w+2]),Math.hypot(E[S]-E[w],E[S+1]-E[w+1],E[S+2]-E[w+2]),Math.hypot(E[R]-E[S],E[R+1]-E[S+1],E[R+2]-E[S+2])),C=Math.min(40,Math.ceil(M/.11));for(let F=0;F<=C;F++)for(let N=0;N<=C-F;N++){let P=F/C,D=N/C,O=1-P-D,z=E[R]*O+E[w]*P+E[S]*D,W=E[R+1]*O+E[w+1]*P+E[S+1]*D,Z=E[R+2]*O+E[w+2]*P+E[S+2]*D,B=Math.max(this.groundHeight(z,Z),At-.35);if(!(W<B||W>B+1.5))if(_||W<B+.2){let G=Math.round((z/be+.5)*(Ge-1)),tt=Math.round((Z/be+.5)*(Ge-1));G>=0&&tt>=0&&G<Ge&&tt<Ge&&(this.top[tt*Ge+G]=Math.max(this.top[tt*Ge+G],W))}else{let G=s(z),tt=s(Z);G>=0&&tt>=0&&G<e&&tt<e&&(n[tt*e+G]=1)}}}}let l=1.05/i,h=hl(n,e),c=new Uint8Array(e*e),u=[s(-9)+s(5)*e];c[u[0]]=1;for(let f=0;f<u.length;f++){let v=u[f],_=v%e;for(let y of[_?v-1:-1,_<e-1?v+1:-1,v-e,v+e])y>=0&&y<e*e&&!c[y]&&h[y]>l&&(c[y]=1,u.push(y))}let d=hl(c,e),p=new Uint8Array(e*e),x=new Uint8Array(e*e);for(let f=0;f<e*e;f++)p[f]=d[f]>l-.5?1:0,x[f]=1-p[f];let g=hl(p,e),m=hl(x,e);this.field=new Float32Array(e*e);for(let f=0;f<e*e;f++)this.field[f]=(g[f]>0?g[f]-.5:.5-m[f])*i;this.mesh=h}still(t,e){return Math.min(this.field?jx(this.field,Bd,cc,t,e):9,He-Math.hypot(t,e))}clearance(t,e){let i=this.still(t,e);return this.guest?Math.min(i,this.guest(t,e)):i}away(t,e,i){let s=this.clearance(t+.16,e)-this.clearance(t-.16,e),a=this.clearance(t,e+.16)-this.clearance(t,e-.16),o=Math.hypot(s,a)||1;return i.x=s/o,i.z=a/o,i}resolve(t,e){let i=!1,n=this.push||(this.push={});for(let s=0;s<4;s++){let a=this.clearance(t.x,t.z);if(a>=e-.001)break;this.away(t.x,t.z,n),t.x+=n.x*(e-a),t.z+=n.z*(e-a),i=!0}return i}coverAt(t,e){let i=0;for(let n of this.cover)i=Math.max(i,k(n.r+.2,n.r-1.2,Math.hypot(n.x-t,n.z-e)));return i}};function Qr(r,t,e,i=.12){let n=r.length,s=new Float32Array(n*(t+1)*3),a=new Float32Array(n*(t+1)*2),o=[],l=x=>r[at(x,0,n-1)],h=new H,c=new H,u=new H,d=0;for(let x=0;x<n;x++){let g=l(x-1),m=l(x+1),f=l(x);h.set(m.x-g.x,m.y-g.y,m.z-g.z).normalize(),c.set(0,1,0),Math.abs(h.y)>.9&&c.set(1,0,0),u.crossVectors(h,c).normalize(),c.crossVectors(u,h),x&&(d+=Math.hypot(f.x-l(x-1).x,f.y-l(x-1).y,f.z-l(x-1).z));for(let v=0;v<=t;v++){let _=v/t*ut,y=f.r*(1+i*(Gt(Math.cos(_)*1.4+d*.5+f.r*90,Math.sin(_)*1.4+d*.3)+.5*Gt(Math.cos(_)*3+d*1.4,Math.sin(_)*3))),b=x*(t+1)+v,E=Math.cos(_)*y,A=Math.sin(_)*y;if(s[b*3]=f.x+u.x*E+c.x*A,s[b*3+1]=f.y+u.y*E+c.y*A,s[b*3+2]=f.z+u.z*E+c.z*A,a[b*2]=v/t*Math.max(1,Math.round(f.r*ut*e)),a[b*2+1]=d*e,x<n-1&&v<t){let R=b+t+1;o.push(b,b+1,R,b+1,R+1,R)}}}let p=new Vt;return p.setAttribute("position",new te(s,3)),p.setAttribute("uv",new te(a,2)),p.setIndex(o),p.computeVertexNormals(),p}var sr="uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;",ps=r=>({uMoss:{value:r.moss_d},uMossN:{value:r.moss_n}}),rr=(r,t="1.1")=>`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${t} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${r}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;function kd(r,t){let e=new ei(be,be,Xe-1,Xe-1);e.rotateX(-Math.PI/2);let i=e.attributes.position,n=new Float32Array(Xe*Xe*3),s=new Uint16Array(Xe*Xe*4),a=ts.toHalfFloat;for(let c=0;c<Xe*Xe;c++){let u=i.getX(c),d=i.getZ(c),p=r.ground[c],x=fs(u,d),g=gi(u,d);i.setY(c,p);let m=k(-.22,.16,On(u*.09+7,d*.09,3)+k(4.5,.5,x)*.16-.02);n[c*3]=m,n[c*3+1]=k(1.5,-.3,x),n[c*3+2]=.82+.3*On(u*.3,d*.3,2);let f=k(-.26,.16,On(u*.16+90,d*.16,3)+.06)*k(.1,.9,x);f*=g<0?.4+.3*k(-3,0,g):st(.62,1,k(0,5,g));for(let v of r.trees){let _=Math.hypot(v.x-u,v.z-d);_<v.r+1&&(f*=k(v.r*.9,v.r+1,_))}s[c*4]=a(p),s[c*4+1]=a(f),s[c*4+2]=a(m),s[c*4+3]=a(1)}e.setAttribute("aMix",new te(n,3)),e.computeVertexNormals();let o=new Wi(s,Xe,Xe,Ye,nn);o.minFilter=o.magFilter=Je,o.needsUpdate=!0,ne.uHeight.value=o;let l=e.attributes.uv;for(let c=0;c<Xe*Xe;c++)l.setXY(c,i.getX(c)/7.5,i.getZ(c)/7.5);let h=new de({map:t.ground_d,normalMap:t.ground_n,roughness:.96,normalScale:new re(1,1)});return ue(h,{tag:"ground",uniforms:ps(t),vertexHead:"attribute vec3 aMix; varying vec3 vMix;",vertex:"vMix = aMix;",fragmentHead:"uniform sampler2D uMoss, uMossN; varying vec3 vMix; float jMoss; vec2 jBend;",color:`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${At} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      // Rounded pebbles over pale sand on the floor of the pool.
      float depth = ${At} - jw.y + (jCloud(jw.xz * 1.7) - .5) * .30 + (jCloud(jw.xz * 6.) - .5) * .14, pool = jPool(jw.xz) * smoothstep(.02, .34, depth); if (pool > 0.) { vec2 u = (vMapUv + jBend) * 7.5; float gap = smoothstep(.35, .7, jCloud(u * .9 + 4.)); vec3 sand = mix(vec3(.105, .082, .05), vec3(.27, .235, .16), smoothstep(.15, 1.1, depth)) * (.86 + .28 * m.g) * (.9 + .2 * jCloud(u * 5.)), bed = sand;
        for (int n = 0; n < 2; n++) { vec2 q = u * (n == 0 ? 2.6 : 5.2) + float(n) * 9.1, c = floor(q), at = vec2(0.); float d = 9.; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 k = c + vec2(float(i), float(j)), o = k + .5 + (vec2(jHash(k), jHash(k + 7.3)) - .5) * .7 - q; float e = dot(o, o) / (.55 + .6 * jHash(k + 3.1)); if (e < d) { d = e; at = k; } }
          float r = sqrt(d), h = jHash(at + 1.7), on = step(jHash(at + 5.), n == 0 ? .3 + .4 * gap : .75); vec3 stone = mix(mix(vec3(.075, .075, .07), vec3(.27, .22, .155), h * h), vec3(.13, .16, .13), step(.7, h) * .7) * (.55 + .75 * smoothstep(.47, .05, length(q - at - .5 - (vec2(jHash(at), jHash(at + 7.3)) - .5) * .7 - vec2(.10, .12)))) * (.85 + .3 * jCloud(u * 9.)); bed = mix(bed * mix(1., .55, on * smoothstep(.62, .46, r)), stone, on * smoothstep(.47, .42, r)); }
        diffuseColor.rgb = mix(diffuseColor.rgb * vMix.z * mix(1., .62, vMix.y), bed, pool); jMoss *= 1. - pool; }
      else diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y); }`,rough:"roughnessFactor = mix(roughnessFactor, .42, vMix.y);",normal:"normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.));"}),Od(e,h,6,!1)}function ta(r,t=".0",e=!0,i="bark"){return ue(new de({map:r.bark_d,normalMap:r.bark_n,roughness:.92}),{tag:i+t,cut:e,uniforms:ps(r),fragmentHead:sr.replace("varying vec2 vJ;",""),color:rr(t)})}function Od(r,t,e,i){let n=r.attributes.position.array,s=r.index.array,a=Array.from({length:e*e},()=>[]),o=new Pe;for(let l=0;l<s.length;l+=3){let h=c=>at(((n[s[l]*3+c]+n[s[l+1]*3+c]+n[s[l+2]*3+c])/3/be+.5)*e|0,0,e-1);a[h(2)*e+h(0)].push(s[l],s[l+1],s[l+2])}for(let l of a){if(!l.length)continue;let h=new Vt,c=new mi,u=new H;for(let p in r.attributes)h.setAttribute(p,r.attributes[p]);h.setIndex(l);for(let p of l)c.expandByPoint(u.fromArray(n,p*3));h.boundingBox=c,h.boundingSphere=c.getBoundingSphere(new Qe);let d=new Qt(h,t);d.castShadow=i,d.receiveShadow=!0,o.add(d)}return o}function Hd(r,t){return Od(Mn(r.roots.map(e=>Qr(e,7,.45))),ta(t,".12",!1,"root"),6,!0)}function Vd(r,t){let e=[],i=Ae(12),n=(a,o)=>{let l=ge.x-ge.corner,h=ge.z-ge.corner,c=ge.corner,u=c*Math.PI/2,d=4*(l+h)+4*u,p=(a%1+1)%1*d,x=[[2*h,1,0,0,1],[u,1,1,0],[2*l,0,1,-1,0],[u,-1,1,1],[2*h,-1,0,0,-1],[u,-1,-1,2],[2*l,0,-1,1,0],[u,1,-1,3]];for(let g of x){if(p>g[0]){p-=g[0];continue}if(g.length===5)return[g[1]*(ge.x+o)+g[3]*(p-l),g[2]*(ge.z+o)+g[4]*(p-h)];let m=(g[3]+p/u)*Math.PI/2;return[g[1]*l+Math.cos(m)*(c+o),g[2]*h+Math.sin(m)*(c+o)]}return[ge.x,0]};for(let a=0;a<3;a++){let o=[],h=[.5,.3,.24][a];for(let c=0;c<=300;c++){let u=c/300,d=Math.sin(u*ut*(5+a*2)+a*2)*(a?.42:.14),[p,x]=n(u,.75+(a-.6)*.24+d),g=Math.max(r.groundHeight(p,x),At-.1);o.push({x:p,z:x,y:g+h*.35+(a?.22+.3*Math.sin(u*ut*(7+a*3)+a):0),r:h*(1+.28*Math.sin(u*ut*6+a)*Math.cos(u*ut))})}e.push(Qr(o,10,.4,.2))}for(let a=0;a<40;a++){let o=i(),[l,h]=n(o,.8),c=i()*ut,u=i.range(1.2,2.6),d=[],p=Math.max(r.groundHeight(l,h),At)+.35;for(let x=0;x<=7;x++){let g=x/7-.5;d.push({x:l+Math.cos(c)*g*u,z:h+Math.sin(c)*g*u*.6,y:p-g*g*2.4+.1,r:.13*(1-Math.abs(g))+.03})}e.push(Qr(d,6,.6))}let s=new Qt(Mn(e),ta(t,".34",!1,"ring"));return s.castShadow=s.receiveShadow=!0,s}var ee=144,We=.13,$x=ee*We,ar=1/60,Zx=.42,ea=110;function Kx(){let t=document.createElement("canvas"),e=t.getContext("2d"),i=e.createImageData(256,256),n=new Float32Array(256*256),s=Ae(2),a=Array.from({length:34},()=>[Math.round(s.range(-9,9)),Math.round(s.range(-9,9)),s()*ut]);t.width=t.height=256;for(let h=0;h<256;h++)for(let c=0;c<256;c++){let u=0;for(let d of a)u+=Math.sin((c*d[0]+h*d[1])/256*ut+d[2])/(2+Math.hypot(d[0],d[1]));n[h*256+c]=u}let o=(h,c)=>n[(c+256)%256*256+(h+256)%256];for(let h=0;h<256;h++)for(let c=0;c<256;c++){let u=(h*256+c)*4,d=(o(c-1,h)-o(c+1,h))*5,p=(o(c,h-1)-o(c,h+1))*5,x=1/Math.hypot(d,p,1);i.data[u]=127+d*x*127,i.data[u+1]=127+p*x*127,i.data[u+2]=127+x*127,i.data[u+3]=255}e.putImageData(i,0,0);let l=new hi(t);return l.wrapS=l.wrapT=Fi,l}function dc(r,t=!1){let e=i=>(t?i*.16:i).toFixed(4);return ue(new de({color:2898468,transparent:!0,roughness:.06,metalness:0,envMapIntensity:1.25,depthWrite:!1,blending:ro,blendSrc:ao,blendDst:zs}),{tag:t?"pool":"water",uniforms:{uWaves:{value:r}},vertexHead:"attribute vec3 aFlow; varying vec3 vW, vFlow;",vertex:"vW = position; vFlow = aFlow;",fragmentHead:"uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam;",color:`{ float h = texture2D(uHeight, (vW.xz / ${be}. + .5) * (256. / 257.) + .5 / 257.).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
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
      }`})}var uc=class{constructor(){let t=ee*ee;this.h=new Float32Array(t),this.v=new Float32Array(t),this.foam=new Float32Array(t),this.body=new Float32Array(t),this.last=new Float32Array(t),this.wet=new Uint8Array(t),this.cells=new Int32Array(0),this.data=new Uint16Array(t*4),this.texture=new Wi(this.data,ee,ee,Ye,nn),this.texture.minFilter=this.texture.magFilter=Je,this.texture.needsUpdate=!0,this.x=this.z=1e6,this.rem=0,this.energy=0,this.seed=0,ne.uPond.value=this.texture}cell(t,e){let i=Math.round((t-this.x)/We+ee/2-.5),n=Math.round((e-this.z)/We+ee/2-.5);return i<1||n<1||i>ee-2||n>ee-2?-1:n*ee+i}follow(t,e,i){let n=Math.round(t/We)*We,s=Math.round(e/We)*We;if(Math.abs(n-this.x)<2&&Math.abs(s-this.z)<2)return;let a=Math.round((n-this.x)/We),o=Math.round((s-this.z)/We);for(let h of["h","v","foam","last"]){let c=this[h],u=new Float32Array(ee*ee);for(let d=Math.max(0,-o);d<Math.min(ee,ee-o);d++)for(let p=Math.max(0,-a);p<Math.min(ee,ee-a);p++)u[d*ee+p]=c[(d+o)*ee+p+a];this[h]=u}this.x=n,this.z=s;let l=[];this.wet.fill(0);for(let h=1;h<ee-1;h++)for(let c=1;c<ee-1;c++){let u=h*ee+c;i.height(n+(c+.5-ee/2)*We,s+(h+.5-ee/2)*We)<At-.015?(this.wet[u]=1,l.push(u)):this.h[u]=this.v[u]=this.foam[u]=0}this.cells=Int32Array.from(l),ne.uPondAt.value.set(n,s,$x),this.energy=Math.max(this.energy,.001)}poke(t,e,i,n,s=0){let a=this.cell(t,e),o=Math.ceil(i/We);if(a<0)return;let l=a%ee,h=a/ee|0;for(let c=Math.max(1,h-o);c<=Math.min(ee-2,h+o);c++)for(let u=Math.max(1,l-o);u<=Math.min(ee-2,l+o);u++){let d=Math.hypot(u-l,c-h)*We/i,p=c*ee+u;if(d<1&&this.wet[p]){let x=(1-d*d)**2;this.h[p]+=n*x,this.foam[p]=Math.min(1,this.foam[p]+s*x)}}this.energy=1}hold(t,e){let i=this.body;i.fill(0);let n=!1;if(!t.c)return;for(let{c:h,y:c,r:u,rings:d}of e?.group.visible?[t,e]:[t])for(let p=0;p<=d;p++){let x=c[p]-At,g=u[p];if(x>g||x<-g*2.2)continue;let m=this.cell(h[p*3],h[p*3+2]);if(m<0||!this.wet[m])continue;n=!0;let f=Math.sqrt(Math.max(.05,1-Math.min(1,Math.max(0,x)/g)**2))*g+.07,v=Math.ceil(f/We),_=m%ee,y=m/ee|0,b=h[p*3],E=h[p*3+2];for(let A=Math.max(1,y-v);A<=Math.min(ee-2,y+v);A++)for(let R=Math.max(1,_-v);R<=Math.min(ee-2,_+v);R++){let w=this.x+(R+.5-ee/2)*We-b,S=this.z+(A+.5-ee/2)*We-E,M=Math.sqrt(w*w+S*S)/f;if(M<1){let C=(1-M*M)*g,F=A*ee+R;C>i[F]&&(i[F]=C)}}}n&&(this.energy=1);let{h:s,foam:a,last:o,cells:l}=this;for(let h=0;h<l.length;h++){let c=l[h],u=i[c]-o[c];u&&(s[c]+=u*.42,a[c]=Math.min(1,a[c]+Math.max(0,Math.abs(u)-.004)*4)),o[c]=i[c]}}update(t,e,i,n){this.follow(e.pos.x,e.pos.z,i);let s=this.cells.length;if(!s)return;if(this.hold(e,n),(this.seed+=t)>.35){this.seed=0;let g=this.cells[Math.random()*s|0];this.h[g]+=(Math.random()-.5)*.012}if(this.energy<2e-4)return;let{h:a,v:o,foam:l,wet:h,cells:c,data:u}=this,d=ts.toHalfFloat,p=2.1*2.1/(We*We)*ar;this.rem=Math.min(this.rem+t,ar*3);let x=Re(e.pos.x,e.pos.z)<3?0:Zx/We*ar;for(;this.rem>=ar;){this.rem-=ar;let g=0;for(let m=0;m<s;m++){let f=c[m],v=a[f];o[f]=(o[f]+((h[f-1]?a[f-1]:v)+(h[f+1]?a[f+1]:v)+(h[f-ee]?a[f-ee]:v)+(h[f+ee]?a[f+ee]:v)-4*v)*p)*.984}for(let m=s-1;m>=0;m--){let f=c[m];a[f]=(a[f]+o[f]*ar)*.996;let v=l[f]+(l[f-ee]-l[f])*x;l[f]=v*.9835;let _=Math.abs(a[f])+v*.02;_>g&&(g=_)}this.energy=g}for(let g=0;g<s;g++){let m=c[g],f=a[m],v=m*4,_=(h[m+1]?a[m+1]:f)-(h[m-1]?a[m-1]:f),y=(h[m+ee]?a[m+ee]:f)-(h[m-ee]?a[m-ee]:f);u[v]=d(at(_/(2*We),-1.2,1.2)),u[v+1]=d(at(y/(2*We),-1.2,1.2)),u[v+2]=d(f),u[v+3]=d(l[m])}this.texture.needsUpdate=!0}},dl=class{constructor(t){let e=[],i=[],n=[],o=0;for(let c=0;c<=200;c++){let u=(c/200-.5)*be,d=be/200;o+=Math.hypot(d,ui(u)-ui(u-d));for(let p=0;p<=10;p++){let x=(p/10*2-1)*(ul(u)+2.6);e.push(ui(u)+x,At,u),i.push(x,o,ui(u+.5)-ui(u-.5))}}for(let c=0;c<200;c++)for(let u=0;u<10;u++){let d=c*11+u;n.push(d,d+10+1,d+1,d+1,d+10+1,d+10+2)}let l=new Vt;l.setAttribute("position",new _t(e,3)),l.setAttribute("aFlow",new _t(i,3)),l.setIndex(n),l.computeVertexNormals(),this.waves=Kx(),this.mesh=new Qt(l,dc(this.waves)),this.mesh.receiveShadow=!0,this.mesh.renderOrder=2,this.pond=new uc,t.add(this.mesh),this.inside=0,this.trail=0;let h=this.drops=new Vt;this.p=new Float32Array(ea*3),this.vel=new Float32Array(ea*3),this.size=new Float32Array(ea),this.at=0,h.setAttribute("position",new te(this.p,3).setUsage(Ci)),h.setAttribute("aSize",new te(this.size,1).setUsage(Ci)),this.scale={value:700},this.spray=new qi(h,new Le({uniforms:{uScale:this.scale},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale; void main() { vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }",fragmentShader:"void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.34, .46, .34), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }"})),this.spray.frustumCulled=!1,this.spray.renderOrder=3,this.spray.visible=!1,t.add(this.spray)}drop(t,e,i,n,s,a,o){let l=this.at=(this.at+1)%ea;this.p.set([t,e,i],l*3),this.vel.set([n,s,a],l*3),this.size[l]=o,this.spray.visible=!0}ripple(t,e,i){this.pond.poke(t,e,.26,-.05*i)}splash(t,e,i,n){this.pond.poke(t,e,.55,-.1*i,.5*i);let s=Math.round(9+i*13);for(let a=0;a<s;a++){let o=n+(Math.random()<.5?-1:1)*(.35+Math.random()*1.2),l=(.7+Math.random()*1.5)*i;this.drop(t+Math.cos(o)*.2,At+.03,e+Math.sin(o)*.2,Math.cos(o)*l,1.1+Math.random()*2*i,Math.sin(o)*l,.012+Math.random()*.024)}}update(t,e,i,n){this.pond.update(t,e,i,n);let s=e.snout,a=e.sunk>.3,o=i.height(s.x,s.z)<At-.1&&e.y[0]<At+.5,l=this.inside;if(a!==!!this.dived&&(this.dived=a,this.splash(s.x,s.z,a?.75:.5,e.headYaw)),this.inside=o?1:0,o!==!!l&&e.speed>.8&&this.splash(s.x,s.z,at(e.speed/7,.3,1.15)*(o?1:.55),e.headYaw),o&&!a&&e.speed>4.6&&(this.trail-=t)<0){this.trail=.07;let p=Math.random()<.5?-1:1,x=e.headYaw+p*1.1;this.drop(s.x,At+.02,s.z,Math.cos(x)*1.1,.8+Math.random()*.8,Math.sin(x)*1.1,.01+Math.random()*.012)}if(!o&&e.wetness>.35&&e.speed>.3&&Math.random()<t*14*e.wetness){let p=Math.min(e.rings-1,2+Math.random()*40|0),x=e.c;x[p*3+1]>At+.2&&this.drop(x[p*3],x[p*3+1]-e.r[p]*.8,x[p*3+2],0,0,0,.01+Math.random()*.008)}if(!this.spray.visible)return;let h=0,{p:c,vel:u,size:d}=this;for(let p=0;p<ea;p++){if(!d[p])continue;let x=p*3;h++,u[x+1]-=9.2*t;for(let m=0;m<3;m++)c[x+m]+=u[x+m]*t;let g=i.height(c[x],c[x+2]);c[x+1]<Math.max(g,At)&&(g<At&&this.pond.poke(c[x],c[x+2],.16,-.012),d[p]=0)}this.drops.attributes.position.needsUpdate=this.drops.attributes.aSize.needsUpdate=!0,this.spray.visible=h>0}};var fl=70,pl=170;function Jx(r,t,e,i){let s=[],a=[],o=[],l=[],h=r()*ut,c=Math.cos(h),u=Math.sin(h),d=r.range(-.5,.9),p=r.range(0,.09),x=r()*ut;for(let m=0;m<=7;m++){let f=m/7,v=e*Math.sin(Math.min(1,f*3+.35)*Math.PI/2)*Math.sqrt(1-f*f*.96),_=p+i*f*f*t,y=t*f*(1-i*f*.3),b=d*f;for(let E of[-1,0,1]){let A=Math.cos(x)*_+c*E*v*Math.cos(b),R=Math.sin(x)*_+u*E*v*Math.cos(b);s.push(A,y+E*v*Math.sin(b)*.5+(E?0:-.12*v),R),a.push(-u*.5+E*c*.4,.75,c*.5+E*u*.4);let w=st(.55,1.15,f)*(E?1:.8);o.push(w,w,w*.9)}if(m<7)for(let E=0;E<2;E++){let A=m*3+E;l.push(A,A+1,A+3,A+1,A+4,A+3)}}let g=new Vt;return g.setAttribute("position",new _t(s,3)),g.setAttribute("normal",new _t(a,3)),g.setAttribute("color",new _t(o,3)),g.setIndex(l),g}var fc=(r,t,e,i,n)=>Mn(Array.from({length:t},()=>Jx(r,e*r.range(.55,1.1),i*r.range(.8,1.2),n*r.range(.3,1.3))));function Qx(){let e=[],i=[],n=[];for(let o=0;o<=5;o++)for(let l=0;l<=40;l++){let h=o/5,c=.16+l/40*(ut-.16*2),u=1+.025*Math.sin(c*7)*h;if(e.push(Math.cos(c)*h*u,.03*h**6+.012*Math.sin(c*5)*h*h,Math.sin(c)*h*u),i.push(.5+Math.cos(c)*h*.5,.5+Math.sin(c)*h*.5),o<5&&l<40){let d=o*41+l;n.push(d,d+1,d+40+1,d+1,d+40+2,d+40+1)}}let a=new Vt;return a.setAttribute("position",new _t(e,3)),a.setAttribute("uv",new _t(i,2)),a.setIndex(n),a.computeVertexNormals(),a}function tv(){let r=document.createElement("canvas"),t=r.getContext("2d"),e=Ae(31);r.width=r.height=256;let i=t.createRadialGradient(128,128,6,128,128,128);i.addColorStop(0,"#9fb552"),i.addColorStop(.2,"#5f8a34"),i.addColorStop(.86,"#3f6d28"),i.addColorStop(1,"#7a6a34"),t.fillStyle=i,t.fillRect(0,0,256,256);for(let s=0;s<240;s++)t.fillStyle=e()<.5?`rgba(24,52,16,${e()*.22})`:`rgba(160,190,90,${e()*.16})`,t.beginPath(),t.ellipse(e()*256,e()*256,e.range(2,15),e.range(1,7),e()*3,0,ut),t.fill();t.strokeStyle="rgba(176,200,110,.55)";for(let s=0;s<17;s++){let a=s/17*ut;t.lineWidth=2,t.beginPath(),t.moveTo(128,128),t.lineTo(128+Math.cos(a)*84,128+Math.sin(a)*84),t.stroke(),t.lineWidth=1;for(let o of[-.14,.14])t.beginPath(),t.moveTo(128+Math.cos(a)*72,128+Math.sin(a)*72),t.lineTo(128+Math.cos(a+o)*122,128+Math.sin(a+o)*122),t.stroke()}let n=new hi(r);return n.colorSpace=Oe,n.anisotropy=4,n}function ev(){let r=[];for(let[e,i,n,s]of[[9,.3,.35,.085],[8,.25,.8,.075],[6,.18,1.25,.06]])for(let a=0;a<e;a++){let o=a/e*ut+i*9,l=new ei(1,1,2,5),h=l.attributes.position;for(let u=0;u<h.count;u++){let d=h.getX(u)*2,p=h.getY(u)+.5,x=s*Math.sin(Math.min(1,p*1.5+.12)*Math.PI/2)*Math.sqrt(Math.max(0,1-p**4)),g=Math.cos(n*(1-p*.35))*i*p,m=Math.sin(n*(1-p*.35))*i*p+d*d*.02;h.setXYZ(u,Math.cos(o)*g-Math.sin(o)*d*x,m+.03,Math.sin(o)*g+Math.cos(o)*d*x)}l.computeVertexNormals();let c=new Float32Array(h.count*3);for(let u=0;u<h.count;u++){let d=at(Math.hypot(h.getX(u),h.getZ(u))/i);c.set([1,st(.78,.97,d),st(.72,.93,d)],u*3)}l.setAttribute("color",new te(c,3)),l.deleteAttribute("uv"),r.push(l)}let t=new gn(.05,10,8);return t.translate(0,.1,0),t.deleteAttribute("uv"),t.setAttribute("color",new te(new Float32Array(t.attributes.position.count*3).map((e,i)=>[1,.66,.06][i%3]),3)),r.push(t),Mn(r)}var ml=class{constructor(t,e,{tex:i,props:n},s){this.terrain=e,this.group=new Pe,t.add(this.group);let a=Ae(204),o=this.group,l=(y,b)=>({x:It.x+Math.cos(y)*b,z:It.z+Math.sin(y)*b}),c=((y,b,E)=>{let A=[],R=[],w=[];for(let M=0;M<=y;M++)for(let C=0;C<=b;C++){let F=l(C/b*ut,E*M/y);if(A.push(F.x,At,F.z),R.push(F.x,F.z,0),M<y&&C<b){let N=M*(b+1)+C;w.push(N,N+1,N+b+1,N+1,N+b+2,N+b+1)}}let S=new Vt;return S.setAttribute("position",new _t(A,3)),S.setAttribute("aFlow",new _t(R,3)),S.setAttribute("normal",new _t(A.map((M,C)=>C%3===1?1:0),3)),S.setIndex(w),S})(8,48,It.r+1.9);this.top=new Qt(c,dc(s.waves,!0)),this.top.renderOrder=2,this.top.receiveShadow=!0,this.under=new Qt(c,new Le({side:ii,transparent:!0,depthWrite:!1,uniforms:{...ne,uWaves:{value:s.waves}},vertexShader:"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`uniform float uTime, uRain; uniform sampler2D uWaves, uPond, uGobo; uniform vec3 uPondAt; varying vec3 vW; ${hc}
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
        }`})),this.under.renderOrder=2,this.under.visible=!1,o.add(this.top,this.under);let u=(y,b,E,A,R,w,S,M=1)=>{this.o.position.set(E,A,R),this.o.rotation.set(0,S,0),this.o.scale.set(w,w*M,w),this.o.updateMatrix(),y.setMatrixAt(b,this.o.matrix)};this.o=new De;let d=(y,b,E,A,R,w)=>{let S=new ti(y,ue(new tn({color:b,vertexColors:!0,side:ce}),{tag:A,sway:R,leaf:.8,normal:"normal = normalize(vNormal);"}),E);S.receiveShadow=!0;let M=0;for(let C=0;C<E*12&&M<E;C++){let F=w(C);F&&u(S,M++,F.x,F.y,F.z,F.s,a()*ut,F.tall)}return S.count=S.userData.full=M,S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),o.add(S),S},p=y=>e.groundHeight(y.x,y.z);this.plants=[d(fc(a,11,1.05,.034,.5),5212716,90,"eelgrass",.07,()=>{let y=l(a()*ut,a.range(2.4,It.r-.7)),b=p(y),E=At-b;return E<.55||Gt(y.x*.5+3,y.z*.5)<.04?null:{...y,y:b-.03,s:a.range(.7,1.15)*k(.4,1.6,E),tall:1.05}}),d(fc(a,14,.42,.05,1.1),7110446,70,"rosette",.05,()=>{let y=l(a()*ut,Math.sqrt(a())*(It.r-.6)),b=p(y);return At-b<.4||Gt(y.x*.4+40,y.z*.4)<.02?null:{...y,y:b-.02,s:a.range(.6,1.1)}}),d(fc(a,9,1.5,.03,.28),6131507,60,"reed",.035,()=>{let y=a()*ut,b=l(y,It.r+a.range(-1.1,.7)),E=p(b);return E>At+.1||E<At-.55||Gt(Math.cos(y)*2.2+9,Math.sin(y)*2.2)<.08?null:{...b,y:E-.05,s:a.range(.7,1.15)}})],this.stones=[0,2,4].map(y=>{let b=n[`rock${y}`],E=new mi().setFromBufferAttribute(b.attributes.position),A=E.getSize(new H),R=2/Math.max(A.x,A.z),w=34,S=new ti(b,ue(new de({map:i.rock_d,normalMap:i.rock_n,roughness:.9,color:13222576}),{tag:"rock-pool",uniforms:ps(i),fragmentHead:sr.replace("varying vec2 vJ;",""),color:rr("-.42")}),w);S.receiveShadow=S.castShadow=!0;for(let M=0;M<w;M++){let C=l(a()*ut,M%3?It.r+a.range(-.9,.35):Math.sqrt(a.range(.06,1))*It.r),F=a.range(.12,.34)*(a()<.25?1.5:1);u(S,M,C.x,p(C)-A.y*R*F*.3,C.z,R*F,a()*ut,.7)}return S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere(),o.add(S),S});let x=this.pads=[];for(let y=0;y<400&&x.length<15;y++){let b=-.5+a.range(-.95,.95),E=a.range(.34,.66),A=l(b,It.r-a.range(.7,2.4));At-p(A)>.22&&Re(A.x,A.z)<-E&&x.every(R=>Math.hypot(R.x-A.x,R.z-A.z)>(R.r+E)*.96)&&x.push({...A,r:E,turn:a()*ut,dx:0,dz:0})}this.lily=new ti(Qx(),ue(new de({map:tv(),side:ce,roughness:.5}),{tag:"pad",leaf:.7}),x.length),this.lily.castShadow=this.lily.receiveShadow=!0,this.lily.frustumCulled=!1,this.lily.renderOrder=3,o.add(this.lily),this.bloom=new ti(ev(),ue(new de({vertexColors:!0,side:ce,roughness:.6}),{tag:"lily",leaf:.3}),3),this.bloom.castShadow=!0,this.bloom.frustumCulled=!1,o.add(this.bloom);let g={uTime:ne.uTime,uGobo:ne.uGobo,uSun:ne.uSun},m=ne.uSun.value;this.beams=new ti(new ei(1,1),new Le({uniforms:g,transparent:!0,depthWrite:!1,side:ce,blending:Xi,vertexShader:"uniform vec3 uSun; varying vec2 vUv; varying float vId, vNear; void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x * 3.1; vec3 up = normalize(vec3(uSun.x * .7, 1., uSun.z * .7)), side = normalize(cross(up, cameraPosition - o)); vec4 v = viewMatrix * vec4(o + up * (uv.y - 1.) * 3.3 + side * (uv.x - .5) * w * (1.6 - uv.y * .6), 1.); vNear = smoothstep(.8, 2.6, -v.z); gl_Position = projectionMatrix * v; }",fragmentShader:"uniform float uTime; varying vec2 vUv; varying float vId, vNear; void main() { float x = abs(vUv.x - .5) * 2., s = .6 + .4 * sin(vUv.x * 11. + vId + uTime * .5), a = smoothstep(1., .0, x) * s * smoothstep(0., .5, vUv.y) * (.55 + .45 * sin(uTime * .6 + vId * 2.)); gl_FragColor = vec4(vec3(.62, .95, .74) * a * vNear * .10, 1.); }"}),22);let f=new qt;for(let y=0;y<22;y++){let b=l(a()*ut,Math.sqrt(a())*(It.r-1.6));f.makeScale(a.range(.25,.9),1,1),f.setPosition(b.x+m.x*0,At-.01,b.z),this.beams.setMatrixAt(y,f)}this.beams.frustumCulled=!1,this.beams.renderOrder=4,this.beams.visible=!1,o.add(this.beams);let v=new Float32Array(pl*3);for(let y=0;y<pl;y++){let b=l(a()*ut,Math.sqrt(a())*(It.r-.5));v.set([b.x,At-a.range(.05,2.9),b.z],y*3)}let _=(y,b,E,A)=>{let R=new Vt;R.setAttribute("position",new te(y,3).setUsage(Ci)),R.setAttribute("aSize",new te(b,1).setUsage(Ci));let w=new qi(R,new Le({uniforms:{uScale:s.scale,uTime:ne.uTime},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale, uTime; varying float vFar; void main() { vec3 p = position + vec3(sin(uTime * .3 + position.z * 3.), sin(uTime * .23 + position.x * 4.), cos(uTime * .27 + position.x * 2.)) * .07; vec4 v = viewMatrix * vec4(p, 1.); vFar = exp(v.z * .22) * smoothstep(.3, .9, -v.z); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : clamp(aSize * uScale / -v.z, 1.2, 26.); }",fragmentShader:`varying float vFar; void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; ${E} }`}));return w.frustumCulled=!1,w.renderOrder=5,w.visible=!1,o.add(w),w.userData.count=A,w};this.specks=_(v,new Float32Array(pl).map(()=>a.range(.006,.016)),"gl_FragColor = vec4(.72, .86, .66, .34 * vFar * smoothstep(.5, .1, d));"),this.air=new Float32Array(fl*3),this.fat=new Float32Array(fl),this.next=0,this.bubbles=_(this.air,this.fat,"float hi = smoothstep(.16, .0, length(q + vec2(.14, .16))); gl_FragColor = vec4(mix(vec3(.45, .78, .68), vec3(1.), hi), (.10 + .75 * smoothstep(.30, .47, d) + hi) * smoothstep(.5, .46, d) * (.35 + .65 * vFar));"),this.below=0}tier(t){this.plants.forEach(e=>{e.count=Math.round(e.userData.full*[.45,.75,1][t])}),this.stones.forEach(e=>{e.count=[16,25,34][t]}),this.beams.count=[0,12,22][t],this.specks.geometry.setDrawRange(0,[50,100,pl][t])}bubble(t,e,i,n){let s=this.next=(this.next+1)%fl;this.air.set([t,e,i],s*3),this.fat[s]=n,this.live=!0}update(t,e,i){let n=Math.hypot(i.position.x-It.x,i.position.z-It.z)<70;if(this.group.visible=n,!n)return;let s=this.below=i.position.y<At?1:0;this.top.visible=!s,this.under.visible=this.specks.visible=this.beams.visible=!!s;let a=ne.uTime.value,o=this.o;if(o.rotation.order="YXZ",this.pads.forEach((c,u)=>{let d=0,p=0;if(e.c)for(let m=0;m<=e.rings;m+=6){let f=c.x+c.dx-e.c[m*3],v=c.z+c.dz-e.c[m*3+2],_=Math.hypot(f,v),y=c.r+e.r[m];_<y&&e.y[m]>At-.5&&(d+=f/(_||1)*(y-_),p+=v/(_||1)*(y-_))}let x=1-Math.exp(-(d||p?9:.5)*t);c.dx+=d||p?at(d,-.4,.4)*x*2:-c.dx*x,c.dz+=d||p?at(p,-.4,.4)*x*2:-c.dz*x;let g=Math.hypot(c.dx,c.dz);g>1.1&&(c.dx*=1.1/g,c.dz*=1.1/g),o.position.set(c.x+c.dx,At+.022+.008*Math.sin(a*1.3+u),c.z+c.dz),o.rotation.set(.012*Math.sin(a*1.1+u*2)+c.dz*.06,c.turn+c.dx*.3,.012*Math.cos(a*.9+u*3)-c.dx*.06),o.scale.setScalar(c.r),o.updateMatrix(),this.lily.setMatrixAt(u,o.matrix),u%5===1&&u/5<3&&(o.position.x+=Math.cos(c.turn)*c.r*1.02,o.position.z-=Math.sin(c.turn)*c.r*1.02,o.scale.setScalar(.95),o.updateMatrix(),this.bloom.setMatrixAt(u/5|0,o.matrix))}),this.lily.instanceMatrix.needsUpdate=this.bloom.instanceMatrix.needsUpdate=!0,o.rotation.order="XYZ",e.sunk>.35&&(this.puff=(this.puff??.4)-t,this.puff<0)){let c=e.snout;this.bubble(c.x+(Math.random()-.5)*.1,e.head.position.y+.05,c.z+(Math.random()-.5)*.1,.018+Math.random()*.04),this.run=(this.run||0)-1,this.puff=this.run>0?.07+Math.random()*.08:(this.run=3+Math.random()*6|0,.7+Math.random()*1.3)}if(e.sunk>.3!=!!this.down){this.down=!this.down;let c=e.snout;if(this.down)for(let u=0;u<22;u++)this.bubble(c.x+(Math.random()-.5)*.9,At-.1-Math.random()*.9,c.z+(Math.random()-.5)*.9,.02+Math.random()**3*.08)}if(this.bubbles.visible=!!this.live,!this.live)return;let l=!1;for(let c=0;c<fl;c++){if(!this.fat[c])continue;let u=this.air[c*3+1]+=(.55+this.fat[c]*9)*t;this.air[c*3]+=Math.sin(u*9+c)*.12*t,u>At-.02?this.fat[c]=0:l=!0}this.live=l;let h=this.bubbles.geometry.attributes;h.position.needsUpdate=h.aSize.needsUpdate=!0}};async function Wd(r,t=()=>{}){let e={},i=["bark_d","fern_d","ground_d","leaves_d","leafbranch","litter","log_d","moss_d","rock_d","stump_d"],n=["bark_n","fern_n","ground_n","leaves_n","log_n","moss_n","rock_n","stump_n"],s=new kr,a=0,o=i.length+n.length+2,l=x=>(t(++a/o),x),h=[...i,...n].map(x=>s.loadAsync(`${r}${x}.webp`).then(g=>{/^(fern|rock|log|stump)_/.test(x)&&(g.flipY=!1),g.wrapS=g.wrapT=Fi,g.anisotropy=4,i.includes(x)&&(g.colorSpace=Oe),e[x]=l(g)})),c=(x,g)=>fetch(r+x).then(m=>{if(!m.ok)throw new Error(`${x}: ${m.status}`);return m[g]()}).then(l),[u,d]=await Promise.all([c("props.json","json"),c("props.bin","arrayBuffer"),...h]),p={};for(let[x,g]of Object.entries(u)){let m=new Vt,f=new Int16Array(d,g.p,g.n*3),v=new Float32Array(g.n*3);for(let _=0;_<v.length;_++)v[_]=f[_]/32767*g.size;m.setAttribute("position",new te(v,3)),m.setAttribute("normal",new te(Float32Array.from(new Int8Array(d,g.q,g.n*3),_=>_/127),3)),m.setAttribute("uv",new te(new Uint16Array(d,g.u,g.n*2),2,!0)),m.setIndex(new te(new Uint16Array(d,g.i,g.tris*3),1)),m.userData=g,p[x]=m}return{tex:e,props:p}}var mc=class{constructor(t,e,i,n=!0){this.geometry=t,this.material=e,this.reach=i,this.shadow=n,this.items=[]}add(t,e,i,n,s,a=0,o=0,l=1){let h=new qt,c=new Ni().setFromAxisAngle(new H(Math.cos(o),0,Math.sin(o)),a);c.multiply(new Ni().setFromAxisAngle(new H(0,1,0),s)),h.compose(new H(t,e,i),c,new H(n,n*l,n)),this.items.push({x:t,z:i,m:h})}build(t){if(!this.items.length)return this;let e=this.mesh=new ti(this.geometry,this.material,this.items.length);return e.frustumCulled=!1,e.castShadow=this.shadow,e.receiveShadow=!0,this.material.userData.depth&&(e.customDepthMaterial=this.material.userData.depth),t.add(e),this}gather(t,e,i,n,s){if(!this.mesh)return;let a=(this.reach*i)**2,o=0,l=this.mesh.instanceMatrix.array;for(let h=0;h<this.items.length;h++){let c=this.items[h];if((c.x-t)**2+(c.z-e)**2>a||n<1&&!this.keep&&h*.618034%1>n)continue;let u=c.x-s.x,d=c.z-s.z,p=3.5+.16*Math.hypot(u,d);u*s.lx+d*s.lz<-p||u*s.rx+d*s.rz<-p||u*s.fx+d*s.fz<-p||c.m.toArray(l,o++*16)}this.mesh.count=o,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,o*16),this.mesh.instanceMatrix.needsUpdate=!0}};function gl(r,t,e,{length:i,width:n,rise:s,droop:a,stem:o}){let l=[],h=[],c=[],u=r%2,d=r<2?1:0,p=5;for(let g=0;g<t;g++){let m=g*2.39996+e.range(-.3,.3),f=g/t,v=s*(1.15-f*.55)*e.range(.8,1.15),_=i*e.range(.72,1.1),y=n*_,b=o*(.45+f*.8),E=Math.cos(m),A=Math.sin(m),R=e.range(-.35,.35),w=l.length/3,S=.02,M=0,C=1.35-f*.3;for(let N=0;N<5;N++)S+=Math.cos(C)*b/5,M+=Math.sin(C)*v/4,C-=.1;for(let[N,P]of[[0,.035],[1,.022]])for(let D of[-1,1]){let O=S*N,z=M*N*(1+.25*Math.sin(N*3));l.push(E*O-A*D*P,z,A*O+E*D*P),h.push((u+.5+D*.008)/2,(d+.12+N*.05)/2)}c.push(w,w+1,w+2,w+1,w+3,w+2);let F=l.length/3;C=.5-f*.5;for(let N=0;N<=p;N++){let P=N/p;for(let D=-1;D<=1;D++){let O=D*y/2,z=Math.abs(D)*y*.13+D*R*y*.3+(D?Math.sin(P*9+g)*y*.03:0);l.push(E*S-A*O,M+z,A*S+E*O),h.push((u+.5+D*.49)/2,(d+.008+P*.984)/2)}S+=Math.cos(C)*_/p,M+=Math.sin(C)*_/p,C-=a/p*(1+P)}for(let N=0;N<p;N++)for(let P=0;P<2;P++){let D=F+N*3+P;c.push(D,D+3,D+1,D+1,D+3,D+4)}}let x=new Vt;return x.setAttribute("position",new _t(l,3)),x.setAttribute("uv",new _t(h,2)),x.setIndex(c),x.computeVertexNormals(),x}function pc(r){let t=Ae(r),e=4+Math.floor(t()*3),i=t()*ut,n=26,s=[-.6,0,.35,.8,1.4,2.2,3.4,5,8,13,20,27],a=[],o=[],l=[];s.forEach((c,u)=>{let d=Math.exp(-Math.max(0,c)/1.5),p=Gt(c*.12,r)*1.1*k(1,14,c),x=Gt(c*.12,r+40)*1.1*k(1,14,c);for(let g=0;g<=n;g++){let m=g/n*ut,f=Math.pow(.5+.5*Math.cos(m*e+i+Math.sin(m)*.7),3),v=(.62-Math.max(0,c)*.011)*(1+Gt(Math.cos(m)*1.6+r,Math.sin(m)*1.6+c*.35)*.13)+d*(.12+f*.75);if(a.push(Math.cos(m)*v+p,c,Math.sin(m)*v+x),o.push(g/n*3,c/2.4),u<s.length-1&&g<n){let _=u*(n+1)+g;l.push(_,_+n+1,_+1,_+1,_+n+1,_+n+2)}}});let h=new Vt;return h.setAttribute("position",new _t(a,3)),h.setAttribute("uv",new _t(o,2)),h.setIndex(l),h.computeVertexNormals(),h}function Gd(r,t,e,i){let n=Ae(i),s=[];for(let a=0;a<r;a++){let o=n()*ut,l=new ei(t,t,1,2),h=l.attributes.position;for(let c=0;c<h.count;c++)h.setZ(c,-Math.abs(h.getY(c))*.25);l.translate(0,t*.45,0),l.rotateX(n.range(.9,1.75)),l.rotateY(o+Math.PI/2),l.translate(Math.cos(o)*n()*e*.4,n.range(-e*.6,e*.6),Math.sin(o)*n()*e*.4),s.push(l)}return Mn(s)}var or=34;function iv(r){let t=Ae(3),e=[],i=[],n=[],s=[];for(let d=0;d<7;d++){let p=d/7*ut+t()*.8,x=t()*.13,g=t.range(.6,1.1),m=t.range(.022,.038),f=t.range(.2,.62),v=Math.cos(p),_=Math.sin(p),y=e.length/3;for(let b=0;b<=3;b++)for(let E of b<3?[-1,1]:[0]){let A=b/3,R=x+f*A*A*g,w=m*(1-A*.55)*E;e.push(v*R-_*w,g*A*(1-f*A*.25),_*R+v*w),i.push(d/7,A),n.push(v*.5,.85,_*.5)}s.push(y,y+2,y+1,y+1,y+2,y+3,y+2,y+4,y+3,y+3,y+4,y+5,y+4,y+6,y+5)}let a=new rs;a.setAttribute("position",new _t(e,3)),a.setAttribute("normal",new _t(n,3)),a.setAttribute("uv",new _t(i,2)),a.setIndex(s);let o=7200,l=new Float32Array(o*4);for(let d=0;d<o;d++)l[d*4]=d*.7548776662%1*or,l[d*4+1]=d*.569840291%1*or,l[d*4+2]=t()*ut,l[d*4+3]=t.range(.55,1.15);a.setAttribute("aSeed",new bi(l,4)),a.instanceCount=o;let h={value:new re},c=ue(new tn({side:ce}),{tag:"grass",sway:.1,leaf:.8,cut:!0,uniforms:{uGrass:h},vertexHead:"attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;",vertexNormal:"objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));",vertex:`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${or}.) - ${or/2}.;
      vec4 gf = texture2D(uHeight, (gp / ${be}. + .5) * (256. / 257.) + .5 / 257.);
      float gs = aSeed.w * gf.g * smoothstep(${or/2}., ${or/2-4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,fragmentHead:"varying vec3 vBlade;",color:"diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));"}),u=new Qt(a,c);return u.frustumCulled=!1,u.receiveShadow=!0,u.userData={centre:h,max:o},u}var xl=class{constructor(t,e,{tex:i,props:n}){this.scene=t,this.sets=[],this.terrain=e;let s=Ae(21),a=e,o=(M,C)=>a.groundHeight(M,C),l=(...M)=>{let C=new mc(...M);return this.sets.push(C),C},h=(M,C,F)=>a.trees.every(N=>Math.hypot(N.x-M,N.z-C)>N.r+F)&&a.rocks.every(N=>Math.hypot(N.x-M,N.z-C)>N.r*.8+F*.4),c=ue(new de({map:i.fern_d,normalMap:i.fern_n,side:ce,roughness:.62,alphaTest:.4}),{tag:"fern",sway:.035,leaf:.9,cut:!0,color:"diffuseColor.rgb *= vec3(1.15, 1.3, .8);"}),u=[0,1,2,3].map(M=>l(n[`fern${M}`],c,33)),d=ue(new de({map:i.leaves_d,normalMap:i.leaves_n,side:ce,roughness:.42,alphaTest:.45}),{tag:"leaves",sway:.03,leaf:1,cut:!0}),x=[gl(0,9,s,{length:1.15,width:.92,rise:1.25,droop:1.5,stem:1}),gl(1,12,s,{length:1.9,width:.3,rise:.5,droop:1.7,stem:.4}),gl(2,10,s,{length:1.05,width:.6,rise:.55,droop:1.1,stem:.5}),gl(3,8,s,{length:1.7,width:.95,rise:1.7,droop:1.6,stem:1.3})].map(M=>l(M,d,34));for(let M of a.cover){for(let C=0;C<17;C++){let F=C*2.4,N=Math.sqrt(C/17)*M.r,P=M.x+Math.cos(F)*N,D=M.z+Math.sin(F)*N;u[C%2].add(P,o(P,D)-.05,D,s.range(4,5.6),s()*ut,s()*.12,s()*ut,1.35)}for(let C=0;C<4;C++){let F=s()*ut,N=M.x+Math.cos(F)*M.r*.9,P=M.z+Math.sin(F)*M.r*.9;x[3].add(N,o(N,P)-.04,P,s.range(.9,1.25),s()*ut)}}for(let M=0;M<2600;M++){let C=s()*ut,F=M<620,N=Math.sqrt(s())*(He+11),P=1.7+Math.pow(s(),1.4)*9,D=Math.cos(C)*N,O=Math.sin(C)*N;if(F){let G=s()*4|0,tt=s.range(-1,1);D=G<2?tt*(ge.x+4):(G===2?1:-1)*(ge.x+P),O=G<2?(G?1:-1)*(ge.z+P):tt*(ge.z+4)}let z=gi(D,O),W=On(D*.1+11,O*.1,2);if(z<1.5||fs(D,O)<.35||!h(D,O,.35)||!F&&W<.02&&s()>.1)continue;let Z=s(),B=z<3?.62:1;if(Z<.42)u[s()*4|0].add(D,o(D,O)-.04,O,s.range(1.9,4)*B,s()*ut,s()*.2,s()*ut);else{let G=Z<.62?0:Z<.74?1:Z<.9?2:3;x[G].add(D,o(D,O)-.04,O,s.range(.6,1.2)*B,s()*ut,s()*.15,s()*ut)}}for(let M=0;M<90;M++){let C=s.range(-ge.x,ge.x),F=s.range(-ge.z,ge.z);gi(C,F)>-.8||fs(C,F)<.3||(M%3?u[2+M%2].add(C,o(C,F)-.03,F,s.range(.7,1.35),s()*ut,0,0,.8):x[2].add(C,o(C,F)-.02,F,s.range(.22,.4),s()*ut))}let g=ue(new tn({map:i.litter,side:ce,alphaTest:.4}),{tag:"litter",sway:0,color:"diffuseColor.rgb *= 1.15;",vertex:`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${be.toFixed(1)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b; vec3 m = vec3(d.x * b * .22, b * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }`});this.litter={material:g,shapes:[]};for(let M=0;M<4;M++){let C=new ei(1,1,3,3),F=C.attributes.position,N=C.attributes.uv;C.rotateX(-Math.PI/2);for(let D=0;D<F.count;D++){let O=F.getX(D),z=F.getZ(D);F.setY(D,(O*O*1.1+z*z*.5)*(M%2?.75:.35)+.02),N.setXY(D,(N.getX(D)+M%2)/2,(N.getY(D)+(M>>1))/2)}C.computeVertexNormals(),this.litter.shapes.push(C);let P=l(C,g,24,!1);for(let D=0;D<1e3;D++){let O=D<200,z=O?s.range(-ge.x-2,ge.x+2):s.range(-He,He),W=O?s.range(-ge.z-2,ge.z+2):s.range(-He,He);fs(z,W)<.3||P.add(z,a.height(z,W)+.015,W,s.range(.24,.6),s()*ut,s()*.3,s()*ut)}}let m=ue(new de({map:i.rock_d,normalMap:i.rock_n,roughness:.8}),{tag:"rock",cut:!0,uniforms:ps(i),fragmentHead:sr.replace("varying vec2 vJ;",""),color:rr(".02","1.6")}),f=[0,1,2,3,4].map(M=>l(n[`rock${M}`],m,44));for(let M of a.rocks){let C=n[`rock${M.kind}`].userData,F=M.r/((C.hi[0]-C.lo[0]+C.hi[2]-C.lo[2])/4);f[M.kind].add(M.x,o(M.x,M.z)-C.lo[1]*F*.55-(M.r<.6?M.r*.45:0),M.z,F,M.turn),f[M.kind].items.at(-1).low=M.low}let v=M=>ue(new de({map:i[`${M}_d`],normalMap:i[`${M}_n`],roughness:.9}),{tag:M,cut:!0,uniforms:ps(i),fragmentHead:sr.replace("varying vec2 vJ;",""),color:rr(".1")}),_=l(n.log,v("log"),46),y=l(n.stump,v("stump"),46);for(let M of a.logs){let C=(M.stump?n.stump:n.log).userData,F=M.stump?2.6/Math.max(C.hi[0]-C.lo[0],.1):M.scale;(M.stump?y:_).add(M.x,o(M.x,M.z)-C.lo[1]*F-.12,M.z,F,M.turn)}let b=ta(i),E=[pc(4),pc(9),pc(15)].map(M=>l(M,b,60)),A=ue(new de({map:i.leafbranch,side:ce,alphaTest:.45,roughness:.55}),{tag:"crown",sway:.006,leaf:1,cut:!0,color:"diffuseColor.rgb *= vec3(.4, .6, .26);"}),R=l(Gd(34,5.4,9,8),A,60,!1),w=l(Gd(5,2.6,1.6,31),A,44);for(let M of a.trees)E[M.kind].add(M.x,o(M.x,M.z),M.z,M.r,M.turn,0,0,M.tall/Math.max(.8,M.r*.8)),E[M.kind].keep=!0,R.add(M.x,17+s()*3,M.z,s.range(.9,1.3),s()*ut),s()<.5&&w.add(M.x+s.range(-.4,.4),s.range(2.5,6),M.z+s.range(-.4,.4),s.range(.7,1.1),s()*ut);a.solidify([_,y,...f,...E].flatMap(M=>M.items.map(C=>({geometry:M.geometry,matrix:C.m,low:C.low})))),this.crown=R,[_,y,R,...f].forEach(M=>{M.keep=!0});let S=[];if(a.trees.forEach((M,C)=>{let F=a.trees[C+1];if(!F||C>46)return;let N=Math.hypot(M.x-F.x,M.z-F.z);if(N>24||N<4)return;let P=[],D=s.range(8,13),O=s.range(8,13),z=s.range(2,4.4);if(!(gi((M.x+F.x)/2,(M.z+F.z)/2)<0)){for(let W=0;W<=22;W++){let Z=W/22;P.push({x:M.x+(F.x-M.x)*Z+Gt(Z*5,C)*.5,z:M.z+(F.z-M.z)*Z+Gt(Z*5,C+9)*.5,y:D+(O-D)*Z-Math.sin(Z*Math.PI)*z,r:.1+.05*Gt(Z*6,C)})}S.push(Qr(P,5,.8))}}),S.length){let M=new Qt(Mn(S),ta(i,".2",!0,"vine"));M.castShadow=!0,t.add(M)}this.grass=iv(i),t.add(this.grass),this.sets.forEach(M=>M.build(t)),this.x=1e9,this.z=0}update(t,e,i,n,s){this.grass.userData.centre.value.set(t,e),this.grass.geometry.instanceCount=this.grass.userData.max*i.grass|0;let a=n.matrixWorld.elements,o=Math.hypot(a[8],a[10]),l=Math.tan(n.fov*Math.PI/360),h=o<.6,c=Math.atan(l*n.aspect*(1+l*1.2)),u=Math.atan2(-a[8],-a[10]);if(!s&&Math.hypot(a[12]-this.cx,a[14]-this.cz)<1.2&&Math.hypot(t-this.x,e-this.z)<1.6&&Math.abs(jt(u-this.yaw))<.1&&h===this.steep)return;this.x=t,this.z=e,this.cx=a[12],this.cz=a[14],this.yaw=u,this.steep=h;let d=y=>[Math.sin(y),Math.cos(y)],[p,x]=h?[0,0]:d(u+Math.PI/2-c),[g,m]=h?[0,0]:d(u-Math.PI/2+c),[f,v]=h?[0,0]:d(u),_={x:a[12],z:a[14],lx:p,lz:x,rx:g,rz:m,fx:f,fz:v};for(let y of this.sets)y.gather(t,e,i.reach,i.plants,_)}};var di=r=>new Yt(r),ia={clear:{sun:di(16770996),power:5.4,dir:[-.42,1,.34],sky:di(12179124),earth:di(4867110),fill:2.3,env:.62,haze:di(4875334),fog:1,dapple:1,expose:1,rain:0,mist:0,dusk:0,shafts:1},rain:{sun:di(14477542),power:2.5,dir:[-.3,1,.3],sky:di(11979720),earth:di(4014128),fill:3.2,env:.95,haze:di(5465695),fog:1.3,dapple:.5,expose:1.02,rain:1,mist:.22,dusk:0,shafts:.06},dusk:{sun:di(16756848),power:5.2,dir:[.86,1,.5],sky:di(10726344),earth:di(4865072),fill:2.15,env:.5,haze:di(6444622),fog:1.12,dapple:1,expose:1.02,rain:0,mist:.15,dusk:1,shafts:1.5},mist:{sun:di(16767396),power:4.3,dir:[-.74,1,-.3],sky:di(12833743),earth:di(4670768),fill:2.35,env:.6,haze:di(8557448),fog:1.42,dapple:.9,expose:1,rain:0,mist:1,dusk:0,shafts:1.7}},Hn=["clear","rain","dusk","mist"],nv=62,sv=26,gc=`float ground(vec2 p) { return max(texture2D(uHeight, (p / ${be}. + .5) * (256. / 257.) + .5 / 257.).r, ${_n}); } float rand(float n) { return fract(sin(n) * 43758.5453); }`;function qd(r,t){let e=new rs,i=Ae(t),n=new Float32Array(r*4);for(let s=0;s<n.length;s++)n[s]=i();for(let s=0;s<r;s++)n[s*4+3]=(s+.5)/r;return e.setAttribute("position",new _t([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),e.setIndex([0,1,2,2,1,3]),e.setAttribute("aSeed",new bi(n,4)),e}var vl=class{constructor(t,e,i){this.scene=t,this.sun=e,this.hemi=i,this.now={...ia.clear,dir:[...ia.clear.dir]};for(let c of["sun","sky","earth","haze"])this.now[c]=ia.clear[c].clone();this.i=0,this.t=0,this.wet=0,this.calm=!1,this.fall=1;let n=this.uniforms={uTime:ne.uTime,uHeight:ne.uHeight,uRain:ne.uRain,uSoak:ne.uSoak,uAt:{value:new H},uBox:{value:26},uTint:{value:new Yt(1,1,1)},uPixel:{value:.001},uBig:{value:1}},s=(c,u)=>(c.frustumCulled=!1,c.renderOrder=u,c.visible=!1,t.add(c),c);this.streaks=s(new Qt(qd(1500,31),new Le({uniforms:n,transparent:!0,depthWrite:!1,side:ce,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uSoak, uBox, uPixel, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vA; ${gc}
        void main() { float drip = step(uRain, aSeed.w), speed = mix(13., 7.5, drip) + aSeed.x * 3., H = 15., fall = aSeed.y * H + uTime * speed, turn = floor(fall / H); vec3 dir = normalize(vec3(.10, -1., .07) * vec3(uBig, 1., uBig) * vec3(1. - drip, 1., 1. - drip));
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 91. + turn), rand(aSeed.z * 73. + turn * 1.7)) * uBox - uAt.xz, uBox) - uBox * .5; float y = H - mod(fall, H) + uAt.y - 1.; q += dir.xz * (H - y);
          float len = mix(.55 + .45 * aSeed.z, .13, drip) * uBig; vec3 a = vec3(q.x, y, q.y), to = cameraPosition - a; float dist = length(to), wide = max(mix(.012, .016, drip) * uBig, uPixel * dist); vec3 side = normalize(cross(dir, to));
          vec3 p = a - dir * len * position.y + side * position.x * wide; vUv = vec2(position.x + .5, position.y); float on = step(aSeed.w, max(uRain, uSoak * .035)) * step(ground(q), y);
          vA = on * smoothstep(2.4, 6., dist) * mix(.5, .6, drip); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (on < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:"uniform vec3 uTint; varying vec2 vUv; varying float vA; void main() { gl_FragColor = vec4(uTint, vA * smoothstep(1., .35, vUv.y) * smoothstep(0., .12, vUv.y) * smoothstep(.5, .1, abs(vUv.x - .5))); }"})),6),this.splashes=s(new Qt(qd(460,47),new Le({uniforms:n,transparent:!0,depthWrite:!1,side:ce,vertexShader:`attribute vec4 aSeed; uniform float uTime, uRain, uBox, uBig; uniform vec3 uAt; uniform sampler2D uHeight; varying vec2 vUv; varying float vT, vCrown; ${gc}
        void main() { float life = uTime * (2.1 + aSeed.x) + aSeed.y * 9., n = floor(life); vT = fract(life); vCrown = step(.5, aSeed.z); vUv = vec2(position.x * 2., position.y * 2. - 1.);
          vec2 q = uAt.xz + mod(vec2(rand(aSeed.x * 57. + n), rand(aSeed.y * 83. + n * 1.3)) * uBox - uAt.xz, uBox) - uBox * .5; float r = (.05 + .12 * vT) * uBig; vec3 a = vec3(q.x, ground(q) + .025, q.y);
          vec3 side = normalize(cross(vec3(0., 1., 0.), cameraPosition - a)); vec3 p = vCrown > .5 ? a + side * position.x * .17 * uBig + vec3(0., position.y * .16 * uBig, 0.) : a + vec3(vUv.x * r, 0., vUv.y * r);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); if (aSeed.w > uRain) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`uniform vec3 uTint; varying vec2 vUv; varying float vT, vCrown; void main() { float a;
          if (vCrown > .5) { float h = vUv.y * .5 + .5, arc = vT * 3.4 * (1. - vT); a = 0.; for (int i = -1; i < 2; i++) { vec2 c = vec2(float(i) * .75 * vT, arc * (i == 0 ? 1. : .7)); a += smoothstep(.17, .05, length(vec2(vUv.x, h) - c)); } a *= .75 * (1. - vT * vT); }
          else { float d = length(vUv); a = smoothstep(.22, 0., abs(d - .78)) * .55 * (1. - vT); }
          if (a < .01) discard; gl_FragColor = vec4(uTint, a); }`})),3);let a=46,o=Ae(77),l=new Float32Array(a*3).map(()=>o()),h=new Vt;h.setAttribute("position",new te(l,3)),this.scale={value:40},this.glow={value:0},this.fireflies=s(new qi(h,new Le({uniforms:{...n,uScale:this.scale,uGlow:this.glow},transparent:!0,depthWrite:!1,blending:Xi,vertexShader:`uniform float uTime, uScale, uGlow; uniform vec3 uAt; uniform sampler2D uHeight; varying float vA; ${gc}
        void main() { vec3 s = position; float t = uTime * .5 + s.x * 40.; vec2 q = s.xz * 30. + vec2(sin(t) + sin(t * .43 + s.y * 9.) * 1.6, cos(t * .81) + sin(t * .37 + s.x * 9.) * 1.6); q = uAt.xz + mod(q - uAt.xz, 30.) - 15.;
          float edge = smoothstep(15., 11., length(q - uAt.xz)); vA = uGlow * edge * pow(max(0., sin(uTime * (1.1 + s.y) + s.z * 40.)), 3.); vec4 v = viewMatrix * vec4(q.x, ground(q) + .5 + s.y * 1.7 + .25 * sin(t * 1.7), q.y, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * 2.4 / -v.z; }`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5) * 2.; float a = exp(-d * d * 26.) * 1.5 + exp(-d * d * 5.) * .22 - .003; if (d > 1.) discard; gl_FragColor = vec4(mix(vec3(.62, .9, .16), vec3(1., 1., .7), exp(-d * d * 30.)) * max(0., a) * vA, 1.); }"})),6),this.apply()}get name(){return Hn[this.i]}open(t){this.i=(t%Hn.length+Hn.length)%Hn.length,this.t=0,this.blend(this.i,this.i,0),this.wet=this.now.rain?1:0,this.apply()}tier(t){this.fall=[.3,.6,1][t],this.apply()}blend(t,e,i){let n=ia[Hn[t]],s=ia[Hn[e]],a=this.now;for(let o in n){let l=n[o];if(l.isColor)a[o].lerpColors(l,s[o],i);else if(o==="dir")for(let h=0;h<3;h++)a.dir[h]=st(l[h],s.dir[h],i);else a[o]=st(l,s[o],i)}a.rain=n.rain?1-k(0,.55,i)*(1-s.rain):s.rain*k(.35,1,i)}update(t,e,i){this.t+=t;let n=at((this.t-nv)/sv);this.blend(this.i,(this.i+1)%Hn.length,n*n*(3-2*n)),n>=1&&(this.i=(this.i+1)%Hn.length,this.t=0),this.wet=this.now.rain>this.wet?Tt(this.wet,this.now.rain,.22,t):Tt(this.wet,this.now.rain,.03,t),this.wet<.01&&!this.now.rain&&(this.wet=0),this.top=!!i,this.uniforms.uAt.value.set(e.x,0,e.z),this.uniforms.uBox.value=i?44:26,this.uniforms.uBig.value=i?2.4:1,this.apply()}apply(){let t=this.now,e=ne;this.sun.color.copy(t.sun),this.sun.intensity=t.power,this.hemi.color.copy(t.sky),this.hemi.groundColor.copy(t.earth),this.hemi.intensity=t.fill,this.scene.environmentIntensity=t.env,this.scene.background.copy(t.haze),this.scene.fog.color.copy(t.haze),Jr.set(...t.dir).normalize(),e.uRain.value=t.rain,e.uSoak.value=this.wet,e.uMist.value=t.mist*(this.top?.3:1),this.uniforms.uTint.value.set(.82,.9,.9).lerp(t.sky,.3);let i=this.fall*(this.calm?.3:1);this.streaks.geometry.instanceCount=1500*i|0,this.splashes.geometry.instanceCount=460*i|0,this.streaks.visible=!this.sunken&&(t.rain>0||this.wet>.12),this.splashes.visible=!this.sunken&&t.rain>0,this.glow.value=k(.45,1,t.dusk),this.fireflies.visible=this.glow.value>0&&!this.top}};var Vn=(r,t,e,i=e)=>(n,s,a)=>{let o=t[0]-r[0],l=t[1]-r[1],h=t[2]-r[2],c=at(((n-r[0])*o+(s-r[1])*l+(a-r[2])*h)/(o*o+l*l+h*h));return Math.hypot(n-r[0]-o*c,s-r[1]-l*c,a-r[2]-h*c)-st(e,i,c)},Ue=(r,t,e=0)=>(i,n,s)=>{n-=r[1],s-=r[2];let a=Math.cos(e),o=Math.sin(e),l=a*n-o*s,h=o*n+a*s;i-=r[0];let c=Math.hypot(i/t[0],l/t[1],h/t[2]),u=Math.hypot(i/t[0]**2,l/t[1]**2,h/t[2]**2);return u>1e-6?c*(c-1)/u:-Math.min(...t)},Se=(r,t,e)=>{let i=at(.5+.5*(t-r)/e);return st(t,r,i)-e*i*(1-i)},$i=r=>[r(1),r(-1)],Ii=(r,t,e)=>[st(r[0],t[0],e),st(r[1],t[1],e),st(r[2],t[2],e)];function bl(...r){let t=bc(...r),e;do e=t.next();while(!e.done);return e.value}function*bc(r,t,e,i,n){let s=e.map((g,m)=>Math.ceil((i[m]-g)/n)+1),a=(g,m,f)=>(f*s[1]+m)*s[0]+g,o=new Float32Array(s[0]*s[1]*s[2]);for(let g=0;g<s[2];g++){yield;for(let m=0;m<s[1];m++)for(let f=0;f<s[0];f++)o[a(f,m,g)]=r(e[0]+f*n,e[1]+m*n,e[2]+g*n)}let l=new Int32Array(o.length).fill(-1),h=[],c=[],u=[],d=[];for(let g=0;g<s[2]-1;g++)for(let m=0;m<s[1]-1;m++)for(let f=0;f<s[0]-1;f++){!f&&!(m&7)&&(yield);let v=0,_=0,y=0,b=0,E=(C,F)=>{let N=o[a(f+C[0],m+C[1],g+C[2])],P=o[a(f+F[0],m+F[1],g+F[2])];if(N<0==P<0)return;let D=N/(N-P);v+=st(C[0],F[0],D),_+=st(C[1],F[1],D),y+=st(C[2],F[2],D),b++};for(let C=0;C<2;C++)for(let F=0;F<2;F++)E([0,C,F],[1,C,F]),E([C,0,F],[C,1,F]),E([C,F,0],[C,F,1]);if(!b)continue;let A=e[0]+(f+v/b)*n,R=e[1]+(m+_/b)*n,w=e[2]+(g+y/b)*n,S=n*.6;l[a(f,m,g)]=h.length/3,h.push(A,R,w),c.push(...t(A,R,w));let M=new H(r(A+S,R,w)-r(A-S,R,w),r(A,R+S,w)-r(A,R-S,w),r(A,R,w+S)-r(A,R,w-S)).normalize();u.push(M.x,M.y,M.z)}let p=(g,m,f,v,_)=>{g<0||m<0||f<0||v<0||(_?d.push(g,f,m,g,v,f):d.push(g,m,f,g,f,v))};for(let g=1;g<s[2]-1;g++)for(let m=1;m<s[1]-1;m++)for(let f=1;f<s[0]-1;f++){let v=o[a(f,m,g)]<0;v!==o[a(f+1,m,g)]<0&&p(l[a(f,m-1,g-1)],l[a(f,m,g-1)],l[a(f,m,g)],l[a(f,m-1,g)],!v),v!==o[a(f,m+1,g)]<0&&p(l[a(f-1,m,g-1)],l[a(f-1,m,g)],l[a(f,m,g)],l[a(f,m,g-1)],!v),v!==o[a(f,m,g+1)]<0&&p(l[a(f-1,m-1,g)],l[a(f,m-1,g)],l[a(f,m,g)],l[a(f-1,m,g)],!v)}let x=new Vt;return x.setAttribute("position",new _t(h,3)),x.setAttribute("normal",new _t(u,3)),x.setAttribute("color",new _t(c,3)),x.setIndex(d),x}var cr=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.b=[],this.w=[],this.i=[[],[],[]]}add(t,e,i,{color:n,weigh:s,fur:a,layers:o=0}={}){let l=t.attributes.position,h=t.attributes.normal,c=t.attributes.color,u=t.index?.array||Array.from({length:l.count},(d,p)=>p);for(let d of[].concat(e))for(let p=0;p<=o;p++){let x=this.p.length/3,g=o?p/o:0;for(let v=0;v<l.count;v++){let _=l.getX(v),y=l.getY(v),b=l.getZ(v),E=h.getX(v),A=h.getY(v),R=h.getZ(v),w=a&&p?a(_,y,b)*g:0;this.p.push(_+E*w,y+(A-.25*g)*w,b+(R-.9*g)*w),this.n.push(E,A,R),this.c.push(...n?n(_,y,b,E,A,R):[c.getX(v),c.getY(v),c.getZ(v)]),this.k.push(i,g);let S=s?.(_,y,b);S?(this.b.push(S[0],S[1],0,0),this.w.push(1-S[2],S[2],0,0)):(this.b.push(d,0,0,0),this.w.push(1,0,0,0))}let m=p?p%(o>6?3:2)?2:1:0,f=this.i[m];if(p&&a)for(let v=0;v<u.length;v+=3)a(l.getX(u[v]),l.getY(u[v]),l.getZ(u[v]))>.002&&f.push(x+u[v],x+u[v+1],x+u[v+2]);else for(let v of u)f.push(x+v)}return this}done(){let t=new Vt,e=(a,o)=>new _t(a,o);t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aKind",e(this.k,2)),t.setAttribute("skinIndex",new es(this.b,4)),t.setAttribute("skinWeight",e(this.w,4)),t.setIndex(this.i.flat());let[i,n,s]=this.i.map(a=>a.length);return t.userData.coats=[i,i+n,i+n+s],t}};function fi(r,t,e=1,i=9){let n=[],s=[],a=[],o=i>8?10:4,l=p=>{let x=at(p)*(t.length-1),g=Math.min(t.length-2,x|0),m=x-g;return st(t[g],t[g+1],m*m*(3-2*m))},h=(p,x,g)=>{for(let m=0;m<=i;m++){let f=m/i*ut;n.push(Math.cos(f)*x,Math.sin(f)*x*e,p),s.push(Math.cos(f),Math.sin(f)/e,g)}};for(let p of[1,.7,.35])h(-t[0]*p*.95,t[0]*Math.sqrt(1-(p*.98)**2),-p*1.6);for(let p=0;p<=o;p++)h(r*p/o,l(p/o),(l(p/o-.05)-l(p/o+.05))/(r*.1));let c=t[t.length-1];for(let p of[.35,.7,1])h(r+c*p*.95,c*Math.sqrt(1-(p*.98)**2),p*1.6);let u=o+7;for(let p=0;p<u-1;p++)for(let x=0;x<i;x++){let g=p*(i+1)+x,m=g+i+1;a.push(g,g+1,m,g+1,m+1,m)}let d=new Vt;return d.setAttribute("position",new _t(n,3)),d.setAttribute("normal",new _t(s,3)),d.setIndex(a),d.normalizeNormals(),d}function ur(r,t,e,i){let n=[];for(let[s,a,o=0]of r){let l=fi(a,[t*1.15,t,t*.8,t*i],.8,6);l.rotateX(.05),l.rotateY(s),l.translate(Math.sin(s)*o,0,o),n.push(l)}if(e){let s=[],a=[],o=[];for(let h=0;h<r.length-1;h++){let[c,u]=r[h],[d,p]=r[h+1],x=s.length/3,g=(c+d)/2,m=Math.min(u,p)*e*.82;for(let f of[.002,-.002])for(let[v,_]of[[0,0],[c,u*e],[g,m],[d,p*e]])s.push(Math.sin(v)*_,f,Math.cos(v)*_),a.push(0,Math.sign(f),0);o.push(x,x+1,x+2,x,x+2,x+3,x+4,x+6,x+5,x+4,x+7,x+6)}let l=new Vt;l.setAttribute("position",new _t(s,3)),l.setAttribute("normal",new _t(a,3)),l.setIndex(o),n.push(l)}return n}function wl(r,t,e,i,n){let s=new gn(r,18,14),a=s.attributes.normal,o=new Float32Array(a.count*3);for(let l=0;l<a.count;l++)o[l*3]=a.getX(l)*e*.5+.5,o[l*3+1]=a.getY(l)*.5+.5,o[l*3+2]=a.getZ(l)*.5+.5;return s.setAttribute("color",new te(o,3)),s.rotateX(-n),s.rotateY(e*i),s.translate(e*t[0],t[1],t[2]),s}var jd=`
varying vec3 vRest; varying vec2 vKind;
float aHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float aNoise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(aHash(i), aHash(i + vec3(1, 0, 0)), f.x), mix(aHash(i + vec3(0, 1, 0)), aHash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(aHash(i + vec3(0, 0, 1)), aHash(i + vec3(1, 0, 1)), f.x), mix(aHash(i + vec3(0, 1, 1)), aHash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 aBump(vec3 N, float h) { vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), a = cross(dy, N), b = cross(N, dx); float d = dot(dx, a); return normalize(abs(d) * N - sign(d) * (dFdx(h) * a + dFdy(h) * b)); }
float aFine(float freq) { return smoothstep(1.1, .25, length(fwidth(vRest)) * freq); }
float aFar() { return smoothstep(3.5, 10., vViewPosition.z); }
vec3 aLift(vec3 c, float amount) { return c * aFar() * amount; }`,na={vertexHead:"attribute vec2 aKind; varying vec3 vRest; varying vec2 vKind;",vertex:"vRest = position; vKind = aKind;",fragmentHead:jd},$d=.275,Zd=.28,Kd=.145,Jd=.115,Qd=.13;function rv(){let r=new cr,t=Ue([0,-.004,.05],[.118,.092,.165],-.05),e=Ue([0,-.008,.22],[.142,.1,.155]),i=Ue([0,.018,.345],[.132,.07,.135],.1),n=Ue([0,.012,.438],[.078,.046,.066],.16),s=Ue([0,-.022,.36],[.118,.046,.125]),a=$i(_=>Ue([_*.086,.068,.342],[.0505,.0465,.053])),o=$i(_=>Ue([_*.07,-.005,-.03],[.062,.06,.085])),l=(_,y,b)=>{let E=Se(t(_,y,b),e(_,y,b),.09);E=Se(E,i(_,y,b),.06),E=Se(E,n(_,y,b),.05),E=Se(E,s(_,y,b),.035);for(let R of a)E=Se(E,R(_,y,b),.022);for(let R of o)E=Se(E,R(_,y,b),.04);let A=Math.abs(_);return E-=.0055*Math.exp(-(((A-.098-.02*Math.sin(b*9))/.011)**2))*k(.02,.05,y)*k(-.06,0,b)*k(.3,.26,b),E+=.006*Math.exp(-(((y+.006-.02*k(.42,.27,b))/.006)**2))*k(.24,.29,b),E-=.004*Math.exp(-(((Math.hypot(A-.132,y-.016,b-.262)-.02)/.006)**2)),E+Gt(_*34,b*34+y*20)*.0016},h=[.6,.165,.016],c=[.7,.285,.04],u=[.05,.018,.008],d=[.62,.52,.32],p=[.36,.1,.016],x=(_,y,b)=>{let E=Math.abs(_),A=Gt(_*30+7,b*30+y*22),R=.098+.02*Math.sin(b*9),w=Ii(h,c,at(.35+A*.45+Gt(_*9,b*9)*.4));w=Ii(w,p,k(R-.004,R+.018,E)*k(.3,.26,b)*k(.085,.06,y)),w=Ii(w,[.72,.4,.09],Math.exp(-(((E-R)/.01)**2))*k(.02,.045,y)*k(-.06,0,b)*k(.3,.27,b));let S=k(0,-.045,y+A*.012);w=Ii(w,d,S),w=Ii(w,[.3,.16,.06],S*k(.25,.5,Gt(_*26,b*26))*.5);let M=-.006+.02*k(.42,.27,b),C=Math.exp(-(((y-M-.036+.05*k(.32,.2,b))/.02)**2))*k(.17,.21,b)*k(.47,.44,b)*k(.06,.085,E+k(.38,.45,b)*.05);return w=Ii(w,u,C*.92),w=Ii(w,[.74,.6,.33],Math.exp(-(((y-M-.011)/.008)**2))*k(.2,.25,b)),w=Ii(w,u,Math.exp(-(((y-M)/.0045)**2))*k(.25,.3,b)),Math.hypot(E-.132,y-.016,b-.262)<.019&&(w=[.33,.13,.035]),Math.hypot(E-.03,y-.042,b-.478)<.009&&(w=[.015,.006,.003]),w};r.add(bl(l,x,[-.18,-.14,-.16],[.18,.15,.53],.0125),0,0,{weigh:(_,y,b)=>{let E=k(0,-.05,y)*k(.16,.25,b)*k(.46,.38,b)*k(.13,.06,Math.abs(_));return E>.01?[0,1,E]:null}}),$i(_=>r.add(wl(.0405,[.0985,.0735,.354],_,1.02,.22),2,1));let g=(_,y,b,E,A)=>Ii(Ii(h,c,.5+.5*Gt(b*30,_*40)),d,k(-.1,-.75,A)),m=()=>[.6,.3,.07],f=[[-.62,.1],[-.3,.15],[0,.19],[.3,.215],[.58,.165]],v=[[-.75,.07],[-.25,.088],[.25,.092],[.75,.075]];r.add(fi($d,[.056,.072,.066,.034],.9,12),[3,10],2,{color:g}),r.add(fi(Zd,[.032,.05,.043,.021],.92,11),[4,11],2,{color:g}),r.add(fi(Kd,[.021,.0185,.017],.85),[5,12],2,{color:g});for(let _ of ur(f,.0082,.74,1.15))r.add(_,[6,13],3,{color:m});r.add(fi(Jd,[.036,.038,.025],1,10),[7,14],2,{color:g}),r.add(fi(Qd,[.024,.031,.025,.0165],.95,10),[8,15],2,{color:g});for(let _ of ur(v,.0085,0,1.3))r.add(_,[9,16],3,{color:m});return r.done()}var av=()=>ue(new de({vertexColors:!0,roughness:.3,envMapIntensity:1.1}),{tag:"frog",...na,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), pupil = length(e.xy * vec2(1., 1.75) + vec2(0., .02)); float vein = aNoise(vec3(atan(e.y, e.x) * 9., iris * 6., 2.));
      vec3 gold = mix(vec3(.62, .30, .035), vec3(.16, .045, .008), smoothstep(.32, .0, abs(e.y) + vein * .16 - .05)) * (.55 + .8 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .455, pupil)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .5, .1), smoothstep(.05, .0, abs(pupil - .475)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.02, .009, .004), smoothstep(.76, .86, iris) + step(e.z, 0.)); roughnessFactor = .04; }
    else { float spot = 0.;
      if (vKind.x < .5) { float n = aNoise(vRest * vec3(21., 14., 17.) + 3.) * .72 + aNoise(vRest * 47.) * .28; spot = smoothstep(.60, .67, n) * smoothstep(.03, .06, vRest.y) * .82; }
      else if (vKind.x < 2.5) spot = smoothstep(.12, .42, sin(vRest.z * 74. + aNoise(vRest * 30.) * 2.6) ) * smoothstep(-.012, .012, vRest.y) * .8;
      spot *= 1. - .45 * aFar(); // markings soften with distance, so the animal stays one clear shape
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.17, .13, .15), spot); diffuseColor.rgb *= .84 + .32 * aNoise(vRest * 150.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.56, .098, .003), aFar() * .72);
      roughnessFactor = vKind.x > 2.5 ? .4 : .24 + .2 * aNoise(vRest * 60.); }`,normal:"if (vKind.x < .5 || vKind.x > 1.5) { float f = aFine(120.); if (f > 0.) { float g = aNoise(vRest * 120.); normal = aBump(normal, (g * g * .0024 + aNoise(vRest * 46.) * .0028) * f); } }",end:"if (vKind.x > 2.5) reflectedLight.indirectDiffuse += diffuseColor.rgb * jSunlight * .12; if (vKind.x < .5 || vKind.x > 1.5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .14);"}),vc=.115,yc=.125,_c=.085,Mc=.1,Xd={chest:[0,.185,-.02],head:[0,.2,.2]};function ov(){let r=new cr,t=Ue([0,.185,-.19],[.128,.137,.205],.05),e=Ue([0,.172,.06],[.1,.108,.19],-.05),i=Vn([0,.185,.12],[0,.2,.26],.085,.07),n=Ue([0,.206,.285],[.073,.07,.11],.12),s=Vn([0,.194,.33],[0,.172,.452],.05,.0225),a=$i(f=>Ue([f*.034,.172,.345],[.036,.034,.06])),o=$i(f=>Ue([f*.045,.232,.305],[.024,.02,.035])),l=Ue([0,.215,-.09],[.095,.098,.2]),h=(f,v,_)=>{let y=Se(t(f,v,_),e(f,v,_),.1);y=Se(y,l(f,v,_),.06),y=Se(y,i(f,v,_),.05),y=Se(y,n(f,v,_),.04),y=Se(y,s(f,v,_),.035);for(let b of a)y=Se(y,b(f,v,_),.02);for(let b of o)y=Se(y,b(f,v,_),.015);return y+=.006*Math.exp(-(((v-.156)/.005)**2))*k(.36,.4,_),y+Gt(f*30,_*24+v*26)*.0022},c=(f,v,_,y)=>{let b=Gt(f*34,_*22+v*30),E=k(.08,0,Math.abs(f))*k(.24,.3,v);return Ii(Ii([.27,.148,.068],[.12,.06,.027],at(E*.75+.22+b*.3)),[.52,.42,.3],y)},u=(f,v,_)=>_>.462&&v>.158?[.85,.34,.29]:_>.37&&Math.abs(v-.156)<.0035?[.17,.085,.055]:Math.hypot(Math.abs(f)-.052,v-.222,_-.33)<.021?[.03,.014,.008]:c(f,v,_,Math.max(k(.13,.075,v),k(.17,.15,v)*k(.28,.34,_))),d=(f,v,_)=>_>.452?0:st(.031,.0075,k(.13,.37,_))*(1-.3*k(.12,.07,v))*(Math.hypot(Math.abs(f)-.054,v-.222,_-.332)<.025?0:1),p=(f,v,_)=>_<.1?[0,1,k(-.14,.06,_)]:[1,2,k(.12,.25,_)];r.add(bl(h,u,[-.17,.02,-.45],[.17,.35,.5],.0175),0,0,{weigh:p,fur:d,layers:9}),$i(f=>r.add(wl(.0225,[.0545,.224,.332],f,1.15,.2),2,1)),$i(f=>{let v=[],_=[],y=[],b=[];for(let w of[1,-1]){let S=v.length/3;for(let M=0;M<=8;M++)for(let C=0;C<14;C++){let F=M/8,N=C/14*ut,P=Math.cos(N)*F*.043,D=Math.sin(N)*F*.053+.042,O=.03*F*F*(1+.3*Math.cos(N));if(v.push(P,D,O+w*.0015),_.push(-Math.cos(N)*F*.9*w,-Math.sin(N)*F*.9*w,w),b.push(...Ii([.4,.165,.125],[.17,.082,.05],(w<0?.75:0)+.25*k(.75,1,F))),M<8){let z=S+M*14+C,W=S+M*14+(C+1)%14;w>0?y.push(z,z+14,W,W,z+14,W+14):y.push(z,W,z+14,W,W+14,z+14)}}}let R=new Vt;R.setAttribute("position",new _t(v,3)),R.setAttribute("normal",new _t(_,3)),R.setAttribute("color",new _t(b,3)),R.setIndex(y),R.normalizeNormals(),R.rotateX(-.32),R.rotateZ(-f*.42),R.rotateY(f*.72),R.translate(f*.046,.245,.232),r.add(R,3,2)}),$i(f=>{for(let v=0;v<9;v++){let _=v%3,y=.1+.05*(v*7%5)/4,b=.55+v%4*.24,E=(_-1)*.3,A=[],R=[],w=[];for(let M=0;M<=6;M++){let C=M/6,F=y*C,N=f*(.022+Math.sin(b)*F),P=.176+_*.008+Math.sin(E)*F-C*C*.022,D=.43-_*.008-v*.002+Math.cos(b)*F*.5-C*C*.03,O=st(.0014,4e-4,C);if(A.push(N,P+O,D,N,P-O,D),R.push(0,1,0,0,1,0),M<6){let z=M*2;w.push(z,z+1,z+2,z+1,z+3,z+2,z,z+2,z+1,z+1,z+2,z+3)}}let S=new Vt;S.setAttribute("position",new _t(A,3)),S.setAttribute("normal",new _t(R,3)),S.setIndex(w),r.add(S,2,3,{color:()=>[.5,.44,.36]})}});let x=(f,v,_,y,b)=>c(f+.3,.19,_,k(-.1,-.8,b)*.6),g=(f,v)=>(_,y,b)=>v*k(f*1.12,f*.55,b),m=()=>[.47,.215,.165];r.add(fi(vc,[.066,.076,.062,.036],.95,12),[4,10],0,{color:x,fur:g(vc*1.4,.022),layers:6}),r.add(fi(yc,[.036,.033,.02,.0135],1,9),[5,11],0,{color:x,fur:g(yc,.011),layers:4}),r.add(fi(_c,[.044,.041,.027],1,10),[7,13],0,{color:x,fur:g(_c*1.4,.016),layers:5}),r.add(fi(Mc,[.0255,.0215,.012],1,8),[8,14],0,{color:x,fur:g(Mc,.009),layers:4}),r.add(fi(.068,[.0135,.0165,.017],.62,8),[6,12],2,{color:m});for(let f of ur([[-.42,.035],[-.2,.046],[0,.05],[.2,.046],[.42,.035]],.0062,0,.7))f.translate(0,-.001,.066),r.add(f,[6,12],2,{color:m});r.add(fi(.022,[.012,.0145,.013],.7,8),[9,15],2,{color:m});for(let f of ur([[-.5,.028],[-.17,.036],[.17,.036],[.5,.028]],.0056,0,.7))f.translate(0,-.001,.02),r.add(f,[9,15],2,{color:m});return r.done()}var lv=()=>ue(new de({vertexColors:!0,roughness:.8}),{tag:"rat",...na,rough:`
    if (vKind.x < .5) { vec3 q = vRest * vec3(300., 300., 74.); q += (aNoise(vRest * 42.) - .5) * vec3(3.4, 3.4, 2.); float hair = aHash(floor(q)), clump = aNoise(vRest * vec3(38., 38., 15.)); vec3 c = fract(q) - .5; float d = length(c.xy) * 1.7, f = 1. - aFar(), tall = .28 + .72 * mix(.55, hair, f) * (.6 + .55 * clump);
      if (vKind.y > 0. && (vKind.y > tall || d > mix(1.15, 1.25 - vKind.y * .75, f))) discard;
      float tone = mix(.5, hair, f); diffuseColor.rgb *= mix(.5, 1.12, vKind.y) * (.86 + .28 * tone) * (.72 + .5 * mix(.55, clump, 1. - aFar())); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.65, 1.5, 1.25), smoothstep(.5, .9, vKind.y) * smoothstep(.3, .8, tone) * .8); roughnessFactor = .74; }
    else if (vKind.x < 1.5) { diffuseColor.rgb = vec3(.006, .003, .002); roughnessFactor = .03; }
    else if (vKind.x < 2.5) { diffuseColor.rgb *= .82 + .36 * aNoise(vRest * 90.); roughnessFactor = .52; }`,normal:"if (vKind.x > 1.5 && vKind.x < 2.5) normal = aBump(normal, aNoise(vRest * 150.) * .003 * aFine(150.));",end:"if (vKind.x < .5) { float rim = pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.indirectDiffuse += diffuseColor.rgb * rim * (.5 + 1.1 * jSunlight) * vKind.y; } else if (vKind.x > 1.5 && vKind.x < 2.5) reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.3, .55, .4) * max(0., dot(-normal, directLight.direction)) * directLight.color * .3; if (vKind.x < .5) reflectedLight.indirectDiffuse += aLift(diffuseColor.rgb, .55);"}),hv=()=>ue(new de({color:10250840,roughness:.62}),{tag:"tail",fragmentHead:jd.replace("varying vec3 vRest; varying vec2 vKind;","varying vec2 vRing; vec3 vRest;"),vertexHead:"attribute vec2 aRing; varying vec2 vRing;",vertex:"vRing = aRing;",rough:"vRest = vec3(vRing * vec2(3., 1.), 0.); float ring = abs(fract(vRing.y * 62.) - .5) * 2.; diffuseColor.rgb *= mix(.55, 1.08, smoothstep(.05, .5, ring)) * mix(.72, 1.1, vRing.y) * (.85 + .3 * aNoise(vec3(vRing.x * 9., vRing.y * 90., 1.)));"}),xc={},gs=()=>new H,Bi=gs(),hr=gs(),ms=gs(),tf=new H(0,1,0),ji=gs(),ef=gs(),cv=r=>xc[r]||(xc[r]=r==="frog"?{g:rv(),m:av(),bones:17}:{g:ov(),m:lv(),bones:16,tail:hv()}),yl=class{constructor(t){let e=this.kit=cv(t);this.root=new Pe,this.bones=Array.from({length:e.bones},()=>{let a=new Un;return a.matrixAutoUpdate=!1,this.root.add(a),a});let i=this.mesh=new is(e.g,e.m);i.castShadow=i.receiveShadow=!0,i.boundingSphere=new Qe(new H(0,.2,0),1.3),this.root.add(i);let n=e.g.userData.coats,s=a=>e.g.setDrawRange(0,n[a]);i.onBeforeShadow=()=>s(0),i.onBeforeRender=(a,o,l)=>{let h=i.matrixWorld.elements,c=Math.hypot(l.position.x-h[12],l.position.y-h[13],l.position.z-h[14])*Math.tan((l.fov||46)*.00873);s(o.userData.tier>0&&c<3.4?2:1)},this.skeleton=new ns(this.bones,this.bones.map(()=>new qt)),i.bind(this.skeleton,new qt)}lay(t,e,i,n=tf){ms.subVectors(i,e).normalize(),Bi.crossVectors(n,ms),Bi.lengthSq()<1e-6&&Bi.set(1,0,0),Bi.normalize(),hr.crossVectors(ms,Bi),this.bones[t].matrix.makeBasis(Bi,hr,ms).setPosition(e)}reach(t,e,i,n,s,a,o=ef){ji.subVectors(i,e);let l=ji.length(),h=(n+s)*.995;l>h&&(i.copy(e).addScaledVector(ji,h/l),l=h),ji.normalize();let c=at((n*n+l*l-s*s)/(2*n*l),-1,1),u=Bi.copy(a).addScaledVector(ji,-a.dot(ji)).normalize();o.copy(e).addScaledVector(ji,n*c).addScaledVector(u,n*Math.sqrt(1-c*c)),this.lay(t,e,o),this.lay(t+1,o,i)}dispose(){this.skeleton.dispose()}},Yd={sit:[[.185,.045,.2],[.075,-.075,-.03],[.165,-.107,.075],[.21,-.11,.26]],out:[[.075,-.03,-.264],[.03,-.055,-.54],[.04,-.075,-.685],[.075,-.12,-.88]]},_l=class extends yl{constructor(){super("frog"),this.m=new qt,this.j=Array.from({length:6},gs)}pose({air:t=null,crouch:e=0,throat:i=0,blink:n=0,look:s=0,shift:a=0}){let o=t==null?0:k(0,.13,t)*(1-k(.62,.97,t)),l=t==null?0:k(.42,.75,t),h=t==null?0:k(0,.15,t)*(1-k(.9,1,t)),c=st(.47-e*.2,.08,o),u=st(.122-e*.03,.16,o),d=this.m.makeRotationX(-c);d.setPosition(0,u,-.17);let[p,x,g,m,f,v]=this.j,_=new qt().makeRotationY(s);this.bones[0].matrix.copy(d).multiply(_),this.bones[1].matrix.copy(this.bones[0].matrix).multiply(_.makeTranslation(0,-.016*i,.003*i)),this.bones[2].matrix.copy(this.bones[0].matrix).multiply(_.makeTranslation(0,-.036*n,0));for(let y of[1,-1]){let b=y>0?3:10,E=(R,w)=>{let S=Yd.sit[R],M=Yd.out[R];return w.set(y*st(S[0],M[0],o),st(S[1],M[1],o)-(o?0:u-.122),st(S[2],M[2],o))};p.set(y*.062,-.012,0).applyMatrix4(d);let A=(R,w,S,M)=>{E(w,R),R.x+=y*.062,R.y+=st(.122,u,o),R.z-=.17,ji.subVectors(R,S).normalize(),R.copy(S).addScaledVector(ji,M)};A(x,0,p,$d),A(g,1,x,Zd),o||(g.y=Math.max(g.y,.03)),A(m,2,g,Kd),o||(m.y=.014),A(f,3,m,.2),o||(f.y=.01),this.lay(b,p,x),this.lay(b+1,x,g),this.lay(b+2,g,m),this.lay(b+3,m,f),p.set(y*.098,-.045,.225).applyMatrix4(d),x.set(y*(.168+.01*a*y),.018,.125),g.set(p.x+y*.035,p.y-.075,p.z-.17),m.set(p.x+y*.03,p.y-.13,p.z+.16),g.lerp(m,l),x.lerp(g,h),v.set(y*.75,.1,-.8),this.reach(b+4,p,x,Jd,Qd,v),f.copy(x),f.x+=y*.03,f.z+=.1,h&&(ji.subVectors(x,ef).normalize(),f.lerp(g.copy(x).addScaledVector(ji,.1),h)),this.lay(b+6,x,f)}}},lr=22,bn=7,Ml=class extends yl{constructor(){super("rat"),this.j=Array.from({length:5},gs),this.hip=new qt,this.chest=new qt,this.head=new qt,this.t=new qt,this.e=new Mi;let t=new Vt,e=[],i=[];for(let n=0;n<lr;n++)for(let s=0;s<=bn;s++)if(i.push(s/bn,n/(lr-1)),n<lr-1&&s<bn){let a=n*(bn+1)+s,o=a+bn+1;e.push(a,o,a+1,a+1,o,o+1)}for(let n of["position","normal"])t.setAttribute(n,new te(new Float32Array(lr*(bn+1)*3),3));t.setAttribute("aRing",new _t(i,2)),t.setIndex(e),this.tail=new Qt(t,this.kit.tail),this.tail.frustumCulled=!1,this.tail.castShadow=this.tail.receiveShadow=!0,this.root.add(this.tail)}about(t,e,i,n,s,a){return t.makeRotationFromEuler(this.e.set(n,s,a,"YXZ")).multiply(this.t.makeTranslation(-i[0],-i[1],-i[2])),t.premultiply(this.t.makeTranslation(i[0],i[1],i[2])).premultiply(e),t}pose({t,stride:e,run:i,gallop:n,upright:s,wash:a,lookY:o,sniff:l,turn:h,breath:c}){let u=Math.sin(e)*n,d=this.t.identity().clone(),p=Math.abs(Math.sin(e*.5+.6))*.045*n+.006*Math.sin(e*2)*i*(1-n);this.about(this.hip,d.makeTranslation(0,p-.02*s,0),[0,.16,-.2],-s*.62+u*.16,0,Math.sin(e)*.05*i*(1-n)),this.about(this.chest,this.hip,Xd.chest,-s*.42-u*.3+c,h*.5,0),this.about(this.head,this.chest,Xd.head,s*.72+u*.16+l+a*.4,o+h*.4,o*-.25),this.bones[0].matrix.copy(this.hip),this.bones[1].matrix.copy(this.chest),this.bones[2].matrix.copy(this.head),this.bones[3].matrix.copy(this.head);let[x,g,m,f,v]=this.j,_=R=>{let w=(R/ut%1+1)%1;return w<.5?[st(.095,-.095,w*2),0,0]:[st(-.095,.095,k(0,1,w*2-1)),Math.sin((w*2-1)*Math.PI)*st(.035,.06,n),1]};for(let R of[1,-1]){let w=R>0?4:10,S=R>0?0:1,M=_(e+st(S*Math.PI,S*.5,n)),C=_(e+st((1-S)*Math.PI,2.7+S*.8,n));x.set(R*.078,.165,-.2).applyMatrix4(this.hip),g.set(R*.088,.034+M[1]*i,-.235+M[0]*i+s*.05),M[2]&&(g.y+=.02*i),v.set(R*.25,.25,1),this.reach(w,x,g,vc,yc,v),m.set(g.x+R*.012,.009+M[1]*i*.9,g.z+.1),M[2]&&(m.y-=M[1]*i*.5),this.lay(w+2,g,m),x.set(R*.062,.15,.115).applyMatrix4(this.chest),g.set(R*.06,.022+C[1]*i,.155+C[0]*i),f.set(R*.035,x.y-.055,x.z+.105),g.lerp(f,k(.12,.5,s)),a>.01&&(f.set(R*(.036+.012*Math.sin(t*17)),.19+.022*Math.sin(t*17+R*.5),.425).applyMatrix4(this.head),g.lerp(f,a)),v.set(R*.3,-.1,-1),this.reach(w+3,x,g,_c,Mc,v),m.set(g.x,g.y-.015-.04*s,g.z+.05*(1-a*.6)),C[2]&&(m.y-=.035*i),this.lay(w+5,g,m)}let y=this.tail.geometry.attributes.position,b=this.tail.geometry.attributes.normal,E=g.set(0,.15,-.375).applyMatrix4(this.hip),A=(R,w)=>w.set(E.x+(Math.sin(R*5.2-t*1.3-e*.35)*.09*R-h*.5*R*R),st(E.y,.022+.05*n*Math.sin(R*6-e),k(0,.34,R)),E.z-R*.74);for(let R=0;R<lr;R++){let w=R/(lr-1),S=st(.0215,.0045,w**.8);A(w,m),A(Math.min(1,w+.03),f),A(Math.max(0,w-.03),x),ms.subVectors(f,x).normalize(),Bi.crossVectors(tf,ms).normalize(),hr.crossVectors(ms,Bi);for(let M=0;M<=bn;M++){let C=M/bn*ut,F=Math.cos(C),N=Math.sin(C),P=R*(bn+1)+M;b.setXYZ(P,Bi.x*F+hr.x*N,Bi.y*F+hr.y*N,Bi.z*F+hr.z*N),y.setXYZ(P,m.x+b.getX(P)*S,m.y+b.getY(P)*S,m.z+b.getZ(P)*S)}}y.needsUpdate=b.needsUpdate=!0}dispose(){super.dispose(),this.tail.geometry.dispose()}};var fe=1.12,ra=9,xi=[2.24,1.18,.72,0,-.72,...Array.from({length:ra},(r,t)=>-.72-.275*(t+1))],ni=xi.length,fr=ni-1,Sc=ni,nf=ni+12,aa=.22,Ke=[0,-.075,1.2],pr=[[-3.21,.008,.03,-.02],[-2.9,.024,.11,-.06],[-2.4,.05,.16,-.1],[-1.9,.094,.18,-.13],[-1.5,.14,.182,-.155],[-1.1,.205,.205,-.2],[-.8,.275,.235,-.245],[-.45,.355,.262,-.285],[0,.465,.3,-.315],[.4,.45,.29,-.31],[.75,.365,.258,-.285],[1,.3,.226,-.248],[1.2,.255,.205,-.215],[1.34,.16,.15,-.15]],uv=[[1.1,.225,.2,-.06],[1.3,.25,.182,-.055],[1.45,.238,.164,-.052],[1.6,.21,.13,-.05],[1.76,.184,.1,-.05],[1.9,.184,.082,-.05],[2,.166,.074,-.05],[2.1,.156,.076,-.05],[2.18,.13,.054,-.048],[2.24,.07,.012,-.04]],dv=[[1.08,.235,-.06,-.225],[1.3,.242,-.04,-.225],[1.5,.208,-.026,-.2],[1.75,.16,-.02,-.18],[2,.142,-.02,-.16],[2.1,.128,-.022,-.146],[2.19,.06,-.035,-.105]],ki=(r,t,e)=>{let i=0;for(;i<r.length-2&&t>r[i+1][0];)i++;let n=r[i],s=r[i+1],a=k(n[0],s[0],t)*.5+at((t-n[0])/(s[0]-n[0]))*.5;return e.w=st(n[1],s[1],a),e.t=st(n[2],s[2],a),e.b=st(n[3],s[3],a),e},sf=r=>.013*Math.sin((r-1.5)*13.5)*k(1.36,1.5,r)*k(2.2,2.08,r),of=(r,t)=>{let e=[],i=r[0][0],n=r.at(-1)[0],s=Math.ceil((n-i)/.035);for(let a=0;a<=s;a++){let o=st(i,n,a/s),l=ki(r,o,{});t?l.t+=sf(o):l.b+=sf(o),e.push([o,l.w,l.t,l.b])}return e},Ac=(r,t)=>{let e={},i=r[0][0],n=r.at(-1)[0];return(s,a,o)=>{ki(r,at(o,i,n),e);let l=(e.t-e.b)/2,h=((Math.abs(s)/e.w)**t+(Math.abs(a-(e.t+e.b)/2)/l)**t)**(1/t),c=(h-1)*Math.min(e.w,l),u=Math.max(i-o,o-n);return u>0?Math.max(c,u):Math.max(c,u*.8-.004)}},El=of(uv,0),Tl=of(dv,1),fv=Ac(pr,2.25),Rc=Ac(El,2.7),Cc=Ac(Tl,2.5),Al=Math.cos(aa),Rl=Math.sin(aa),Ic=(r,t)=>{let e=r-Ke[1],i=t-Ke[2];return[Al*e+Rl*i+Ke[1],-Rl*e+Al*i+Ke[2]]},rf=(r,t)=>{let e=r-Ke[1],i=t-Ke[2];return[Al*e-Rl*i+Ke[1],Rl*e+Al*i+Ke[2]]},pv=Ue([.128,.172,1.455],[.07,.058,.104]),mv=Ue([.128,.168,1.26],[.052,.036,.16]),gv=Vn([.118,.176,1.53],[.07,.092,1.86],.026,.012),xv=Ue([.046,.074,2.12],[.05,.036,.062]),vv=Ue([.198,-.11,1.225],[.092,.12,.2]),yv=Ue([.1,-.115,1.19],[.125,.15,.135]),_v=Ue([.31,-.07,.52],[.13,.16,.2]),Mv=Ue([.245,-.05,-.6],[.15,.185,.27]);function Ve(r,t,e){let i=Math.abs(r),n=fv(r,t,e);if(e<1&&(e>.1?n=Se(n,_v(i,t,e),.09):e<-.1&&e>-1.2&&(n=Se(n,Mv(i,t,e),.09)),e<.85))return n;let s=Se(Rc(r,t,e),pv(i,t,e),.03);s=Se(s,mv(i,t,e),.035),s=Se(s,gv(i,t,e),.03),s=Se(s,xv(i,t,e),.045),s+=.012*Math.exp(-(((t-.118-.1*(e-1.3))/.011)**2))*k(1.18,1.23,e)*k(1.4,1.35,e)*k(.12,.17,i);let[a,o]=Ic(t,e),l=Se(Cc(r,a,o),vv(i,a,o),.04),h=k(1.42,1.2,e);return s=Se(Se(s,l,.012+.05*h),yv(i,t,e),.05),Se(n,s,.09)}var Fe={back:[.066,.072,.028],flank:[.132,.124,.05],dark:[.016,.016,.008],horn:[.25,.215,.11],belly:[.33,.27,.135],gum:[.56,.27,.13],tongue:[.6,.27,.165],throat:[.085,.022,.014]},Be=(r,t,e)=>[st(r[0],t[0],e),st(r[1],t[1],e),st(r[2],t[2],e)];function sa(r,t,e){let i=Math.abs(r),n=ki(pr,at(e,-3.2,1.2),{}),s=Gt(r*7+3,e*7+t*6),a=Gt(r*19,e*19+t*15),o=Be(Fe.back,Fe.flank,k(.4,-.35,t/Math.max(.05,n.t))*.8+.2*s),l=e<.9?k(.22,.62,Math.sin(e*(e<-.7?10.4:8.2)+Gt(e*3,i*5)*1.1)+s*.35)*k(-.75,.25,t/Math.max(.05,-n.b)):0;if(o=Be(o,Fe.dark,at(l*.72+k(.35,.6,a)*.32)),e<1.12)return Be(o,Fe.belly,k(-.42,-.82,t/Math.max(.03,-n.b)+a*.12)*(.55+.45*k(-2.6,-1,e)));let[h,c]=Ic(t,e),u=Cc(r,h,c)<Rc(r,t,e);o=Be(Be(Fe.back,Fe.flank,.35+.3*Gt(r*26,e*20+t*24)),Fe.dark,.18+.34*k(.05,.5,Gt(r*34+9,e*22+t*30)));let d=ki(u?Tl:El,at(u?c:e,1.1,2.2),{});u&&(o=Be(o,Fe.belly,k(d.b+.03,d.b+.002,h+a*.01)*.62));let p=u?d.t-h:t-d.b;return e>1.2&&(o=Be(o,Be(Fe.throat,Fe.gum,k(1.33,1.6,e)),k(.034,.014,Math.abs(p))*k(d.w*.84,d.w*.76,i)*(u?1:k(2.2,2.14,e)))),i>.1&&(o=Be(o,Fe.dark,.85*Math.exp(-(((t-.118-.1*(e-1.3))/.012)**2))*k(1.18,1.23,e)*k(1.4,1.35,e))),o}var af=r=>{for(let t=1;t<ni-1;t++){let e=t<4?.15:.13;if(r>xi[t]+e)return[t-1,0,0];if(r>xi[t]-e)return[t-1,t,k(xi[t]+e,xi[t]-e,r)]}return[ni-2,0,0]};function*bv(r){let t=new cr,e=P=>st(st(.34,1,k(-7.2,-3.1,P)),.5,k(.55,1.5,P)),i=[],n=0;for(let P=0;P<5;P+=.01)i.push([P,n]),n+=e(P)*.01;n=0;for(let P=0;P>-9;P-=.01)P&&i.unshift([P,n]),n-=e(P)*.01;let s=P=>{let D=at((P-i[0][0])/.01,0,i.length-1.001),O=D|0;return st(i[O][1],i[O+1][1],D-O)},a=P=>i.find(D=>D[1]>P)[0],l=yield*bc((P,D,O)=>{let z=e(O);return Ve(P*z,D*z,s(O))/z},(P,D,O)=>{let z=e(O);return sa(P*z,D*z,s(O))},[-.66,-.86,a(-3.3)],[.66,.52,a(2.32)],.05),h=l.attributes.position,c=l.attributes.normal,u=new H,d=[];for(let P=0;P<h.count;P++){P&255||(yield);let D=h.getZ(P),O=e(D),z=h.getX(P)*O,W=h.getY(P)*O,Z=s(D),B=.008;h.setXYZ(P,z,W,Z),u.set(Ve(z+B,W,Z)-Ve(z-B,W,Z),Ve(z,W+B,Z)-Ve(z,W-B,Z),Ve(z,W,Z+B)-Ve(z,W,Z-B)).normalize(),c.setXYZ(P,u.x,u.y,u.z)}let p=(P,D,O)=>{if(O<1.12)return 0;let[z,W]=Ic(D,O);return Cc(P,z,W)<Rc(P,D,O)+.01*k(1.3,1.2,O)?k(1.13,1.3,O):0};yield,t.add(l,0,0,{weigh:(P,D,O)=>{let z=p(P,D,O);return z?[0,fr,z]:af(O)}});let x=(P,D,O,z,W,Z,B,G)=>{let tt=[],dt=[],it=r?10:8,X=(J,lt,vt)=>tt.push(P+(J*Math.cos(B)+lt*Math.sin(B)),D+(lt*Math.cos(B)-J*Math.sin(B)),O+vt);for(let[J,lt,vt]of[[0,1,-.35],[1,.78,.42]])for(let U=0;U<it;U++){let Ut=U/it*ut,wt=se=>Math.sign(se)*Math.abs(se)**(G>.4?1:.62),St=wt(Math.cos(Ut)),gt=wt(Math.sin(Ut));X(St*z*lt,Z*vt*(J?1-.35*Math.abs(St):1),gt*W*lt-(J?Z*G*.5:0))}X(0,Z*.86,W*.42-Z*G*.55),X(0,Z,-W*.3-Z*G*.8);for(let J=0;J<it;J++){let lt=(J+1)%it;dt.push(J,J+it,lt,lt,J+it,lt+it);let vt=Math.sin((J+.5)/it*ut)>0?2*it:2*it+1;dt.push(J+it,vt,lt+it)}dt.push(it,2*it+1,2*it,it+it/2,2*it,2*it+1);let q=new Vt;q.setAttribute("position",new _t(tt,3)),q.setIndex(dt),q.computeVertexNormals();let rt=af(O),ot=.85+.3*Math.random();t.add(q,0,4,{color:(J,lt,vt)=>{let U=at(((lt-D)*Math.cos(B)+(J-P)*Math.sin(B))/Z);return Be(Be(sa(J,D,O),Fe.dark,.3),Fe.horn,U*U*U*.4).map(Ut=>Ut*ot)},weigh:()=>rt[2]?rt:[rt[0],rt[0],0]})},g=(P,D)=>{let O=.4;for(let z=0;z<40&&Ve(P,O,D)>0;z++)O-=.012;return O},m=(P,D)=>Math.atan(-(g(P+.02,D)-g(P-.02,D))/.04);for(let P of[1,-1]){yield;for(let[D,O,z]of[[.07,.98,.042],[.16,.95,.036],[.065,.86,.046],[.155,.84,.04],[.24,.82,.034]])x(P*D,g(D,O),O,z,.05,.034,m(P*D,O),.3);for(let D=0;D<14;D++){yield;let O=.66-D*.1,z=ki(pr,O,{}),W=z.w/.465;for(let Z=0;Z<4;Z++){if(Z===3&&(D<2||D>9))continue;let B=P*(.052+Z*.104)*W;x(B,g(B,O),O,.05*W,.05,.04-Z*.004,m(B,O),.25)}}for(let D=0;D<11;D++){yield;let O=-.76-D*.092,z=ki(pr,O,{}),W=P*st(.125,.022,k(-.7,-1.7,O));if(x(W,g(W,O),O,.03,.052,st(.05,.135,D/10),m(W,O)*.6,.5),D<7){let Z=P*z.w*.3*(1-D*.1);D<4&&x(Z*.55,g(Z*.55,O),O,.03,.05,.024,0,.3)}}}for(let P=0;P<16;P++){let D=-1.79-P*.089;x(0,g(0,D),D,.017+.012*k(-3,-1.7,D),.054,.15*k(-3.6,-2.2,D)+.012,0,.55)}let f=(P,D,O,z=9)=>{let W=[],Z=[];for(let tt=0;tt<=6;tt++){let dt=tt/6,it=D*Math.sqrt(1-dt)*(1-.18*dt)*(tt===6?0:1);for(let X=0;X<=z;X++){let q=X/z*ut;W.push(Math.cos(q)*it,P*dt,Math.sin(q)*it+O*P*dt*dt)}}for(let tt=0;tt<6;tt++)for(let dt=0;dt<z;dt++){let it=tt*(z+1)+dt,X=it+z+1;Z.push(it,X,it+1,it+1,X,X+1)}let G=new Vt;return G.setAttribute("position",new _t(W,3)),G.setIndex(Z),G.computeVertexNormals(),G},v=P=>{let D=P?Tl:El,O=2.105,z=1.33,W=O-z,Z=P?.085:.125,B=.82,G=P?2.5:2.7,tt=1-(1-B**G)**(1/G),dt=ki(D,O,{}).w*B,it=W+.2;return X=>{let q=X*it,rt={},ot,J;if(q<W)J=z+q,ot=ki(D,J,rt).w*B;else{let vt=(q-W)/.2*Math.PI/2;ot=dt*Math.cos(vt),J=O+Z*Math.sin(vt)}ki(D,J,rt);let lt=tt*(rt.t-rt.b)/2+(P?.001:.003);return[ot,P?rt.t-lt:rt.b+lt,J]}},_=(P,D)=>{for(let O=0;O<4;O++){let[z,W,Z]=P,B=Ve(z,W,Z),G=.006,tt=Ve(z+G,W,Z)-Ve(z-G,W,Z),dt=Ve(z,W+G,Z)-Ve(z,W-G,Z),it=Ve(z,W,Z+G)-Ve(z,W,Z-G),X=Math.hypot(tt,dt,it)||1,q=at(D-B,-.02,.02)/X;P=[z+tt*q,W+dt*q,Z+it*q]}return P},y=(P,[D,O,z])=>{if(!P)return[D,O,z];let[W,Z]=rf(O,z);return[D,W,Z]},b=17,E=(P,D)=>(P+(D?.98:.55))/(b+.1),A=(P,D)=>D?[12,13].includes(P)?1.08:[4,5].includes(P)?1.2:.72+.26*Math.abs(Math.sin(P*2.7)):[3,4].includes(P)?1.3:[8,9].includes(P)?1.6:P===13?1.35:.74+.28*Math.abs(Math.sin(P*2.3));for(let P of[!1,!0]){yield;let D=v(P),O=70,z=6,W=[],Z=[],B=[];for(let ot=0;ot<=2*O;ot++){ot&3||(yield);let J=ot<=O?ot/O:2-ot/O,lt=ot<=O?1:-1,[vt,U,Ut]=D(J),[wt,,St]=D(Math.min(1,J+.004)),[gt,,se]=D(Math.max(0,J-.004)),Mt=St-se,Ot=gt-wt,he=Math.hypot(Mt,Ot)||1;Mt/=he,Ot/=he;let Dt=0;for(let T=0;T<b;T++)Dt=Math.max(Dt,Math.exp(-(((J-E(T,P))/.017)**2))*A(T,P));let L=k(-.02,.1,J);for(let T=0;T<=z;T++){let Y=T/z*ut,K=Math.cos(Y)*.017,ht=Math.sin(Y)*.021,nt=k(-.15,-.8,Math.cos(Y)),Lt=_(y(P,[lt*(vt+Mt*K),U+ht,Ut+Ot*K]),-.004+(.012+.005*Dt)*L*k(-.35,.75,Math.cos(Y-(P?.6:-.6))));W.push(...Lt),B.push(...Be(Be(sa(...Lt),Be(Fe.flank,Fe.dark,.4),.6),Fe.gum,nt))}}for(let ot=0;ot<2*O;ot++)for(let J=0;J<z;J++){let lt=ot*(z+1)+J,vt=lt+z+1;Z.push(...P?[lt,lt+1,vt,lt+1,vt+1,vt]:[lt,lt+1,vt,lt+1,vt+1,vt])}let G=new Vt;G.setAttribute("position",new _t(W,3)),G.setAttribute("color",new _t(B,3)),G.setIndex(Z),G.computeVertexNormals();{let ot=G.attributes.normal,J=new H,lt=new H,vt=.01;for(let U=0;U<ot.count;U++){let[Ut,wt,St]=[W[U*3],W[U*3+1],W[U*3+2]];J.set(Ve(Ut+vt,wt,St)-Ve(Ut-vt,wt,St),Ve(Ut,wt+vt,St)-Ve(Ut,wt-vt,St),Ve(Ut,wt,St+vt)-Ve(Ut,wt,St-vt)).normalize(),lt.fromBufferAttribute(ot,U),J.addScaledVector(lt,.7*at(J.dot(lt)*2)).normalize(),ot.setXYZ(U,J.x,J.y,J.z)}}t.add(G,P?fr:0,0);for(let ot of[1,-1])for(let J=0;J<b;J++){let lt=E(J,P);if(lt>.985)continue;let[vt,U,Ut]=D(lt),[wt,,St]=D(Math.min(1,lt+.01)),gt=St-Ut,se=vt-wt,Mt=Math.atan2(ot*gt,se),Ot=A(J,P),he=.047*Ot+.01,Dt=f(he,.0118*Math.sqrt(Ot),P?.1:-.16);P?Dt.rotateX(-.06):(Dt.rotateX(Math.PI),Dt.rotateX(-.2)),Dt.rotateY(Mt),Dt.translate(ot*vt,U+(P?.002:-.002),Ut),P&&(Dt.translate(0,-Ke[1],-Ke[2]),Dt.rotateX(aa),Dt.translate(...Ke));let[L,T,Y]=y(P,[ot*vt,U,Ut]);t.add(Dt,P?fr:0,3,{color:(K,ht,nt)=>Be([.3,.17,.055],[.7,.6,.38],k(.012,.04,Math.hypot(K-L,ht-T,nt-Y)))})}let tt=12,dt=22,it=[],X=[],q=[];for(let ot=0;ot<=dt;ot++)for(let J=0;J<=tt;J++){let lt=J/tt*2-1,vt=st(1.27,P?2.165:2.205,ot/dt),U=ki(P?Tl:El,vt,{}).w*.82*Math.sqrt(1-.75*k(2.08,2.24,vt)),Ut=lt*U,wt=P?rf(-.03,vt)[1]:vt,St=Ke[1]+.02-Math.tan(aa/2)*(wt-Ke[2]);for(let Dt=0;Dt<90&&Ve(Ut,St,wt)>-.001;Dt++)St+=P?-.004:.004;let gt=Math.abs(lt),se=P?k(.7,.48,gt+.5*k(1.8,1.98,vt))*k(1.24,1.42,vt):0,Mt=P?0:.003*Math.sin(vt*95+gt*2.5)*k(.8,.4,gt),Ot=P?se*(.03-.01*gt*gt-.007*Math.exp(-((lt/.07)**2))):0;it.push(Ut,St+(P?.005+Ot:-.005+Mt),wt);let he=P?Be(Fe.gum,Fe.tongue,se):Be(Fe.gum,[.5,.23,.13],k(.5,.1,gt));he=Be(he,[.36,.12,.07],P?.75*Math.exp(-(((gt+.5*k(1.8,1.98,vt)-.62)/.07)**2))*k(1.3,1.45,vt):.5*k(.4,1,Math.sin(vt*95+gt*2.5))*k(.8,.4,gt)),X.push(...Be(Fe.throat,he,k(1.33,1.64,vt)))}for(let ot=0;ot<dt;ot++)for(let J=0;J<tt;J++){let lt=ot*(tt+1)+J,vt=lt+tt+1;q.push(...P?[lt,vt,lt+1,lt+1,vt,vt+1]:[lt,lt+1,vt,lt+1,vt+1,vt])}let rt=new Vt;rt.setAttribute("position",new _t(it,3)),rt.setAttribute("color",new _t(X,3)),rt.setIndex(q),rt.computeVertexNormals(),t.add(rt,0,6,{weigh:(ot,J,lt)=>P?[0,fr,k(1.13,1.3,lt)]:null})}let R=[.158,.184,1.47],w=.043;for(let P of[1,-1]){yield,t.add(wl(w,R,P,1.16,.12),0,1);let D=[],O=[],z=[],W=r?56:24,Z=[[0,.985,.9],[.02,1.08,.8],[.1,1.19,.35],[.24,1.17,.05],[.36,1.21,.1],[.52,1.15,0],[.9,1.08,0],[1.5,.9,0]];for(let[rt,ot,J]of Z)for(let lt=0;lt<=W;lt++){let vt=lt/W*ut,U=Math.cos(vt),Ut=Math.sin(vt),wt=1/Math.hypot(U/1.02,Ut/(Ut>0?.46:.56)),St=wt+rt,gt=w*ot*(rt?1+.1*Math.max(0,Ut):1);D.push(Math.cos(vt)*Math.sin(St)*gt,Math.sin(vt)*Math.sin(St)*gt,Math.cos(St)*gt),O.push(...Be(sa(P*.13,.16+.02*Ut,1.5+.05*U),Fe.dark,J))}for(let rt=0;rt<Z.length-1;rt++)for(let ot=0;ot<W;ot++){let J=rt*(W+1)+ot,lt=J+W+1;z.push(J,lt,J+1,J+1,lt,lt+1)}let B=new Vt;B.setAttribute("position",new _t(D,3)),B.setAttribute("color",new _t(O,3)),B.setIndex(z),B.computeVertexNormals(),B.rotateX(-.12),B.rotateY(P*1.16),B.translate(P*R[0],R[1],R[2]),t.add(B,0,0);let G=_([P*.047,.13,2.112],0),tt=_(G,.02),dt=new H(tt[0]-G[0],tt[1]-G[1],tt[2]-G[2]).normalize(),it=new H(Math.sin(P*.55),0,Math.cos(P*.55));it.addScaledVector(dt,-it.dot(dt)).normalize();let X=new H().crossVectors(dt,it),q=(rt,ot,J,lt,vt)=>{let U=[],Ut=[],wt=[],St=lt?5:16,gt=40;for(let Mt=0;Mt<=St;Mt++)for(let Ot=0;Ot<=gt;Ot++){let he=Ot/gt*ut,Dt=st(rt,ot,Mt/St),L=Math.cos(he)*Dt*st(.55,.92,k(.3,1,Dt))*.044+P*.006*Math.sin(he)**2*(1-Dt),T=Math.sin(he)*Dt*.046,Y=_([0,1,2].map(K=>G[K]+X.getComponent(K)*L+it.getComponent(K)*T),J(Dt));U.push(...Y),Ut.push(...vt(Y,Dt))}for(let Mt=0;Mt<St;Mt++)for(let Ot=0;Ot<gt;Ot++){let he=Mt*(gt+1)+Ot,Dt=he+gt+1;wt.push(he,he+1,Dt,he+1,Dt+1,Dt)}let se=new Vt;se.setAttribute("position",new _t(U,3)),se.setAttribute("color",new _t(Ut,3)),se.setIndex(wt),se.computeVertexNormals(),t.add(se,0,lt)};q(.3,1,rt=>.0085*k(.3,.46,rt)*k(1,.46,rt)+.0016-.004*k(.86,1,rt),0,(rt,ot)=>Be([.006,.005,.003],sa(...rt),k(.32,.47,ot))),q(.001,.36,()=>.0018,5,()=>[.004,.003,.002])}let S=(P,D,O,z,W)=>Be(Be(Fe.back,Fe.flank,.5+.5*Gt(P*20,O*14)),Fe.belly,k(-.35,-.9,W)*.5),M=(P,D,O)=>{for(let[z,W]of P){let Z=f(.066,D*.72,-.3,8);Z.rotateX(Math.PI/2+.12),Z.translate(0,D*.3,W-.008),Z.rotateY(z),t.add(Z,O,3,{color:()=>[.03,.025,.018]})}},C=[[-.9,.135],[-.42,.175],[0,.19],[.42,.175],[.85,.14]],F=[[-.55,.2],[-.16,.25],[.22,.255],[.62,.21]];for(let[P,D]of[[0,0],[1,0],[2,1],[3,1]]){yield;let O=Sc+P*3,[z,W,Z,B,G,tt]=D?[[.145,.15,.118,.08],[.084,.082,.062,.044],Tc[0],Tc[1],F,.021]:[[.11,.115,.092,.064],[.066,.068,.052,.038],Ec[0],Ec[1],C,.019];t.add(fi(Z,z,.92,12),O,2,{color:S}),t.add(fi(B,W,.92,11),O+1,2,{color:S}),t.add(fi(D?.13:.1,D?[.046,.052,.05,.034]:[.04,.046,.044,.03],.62,12),O+2,2.2,{color:S});for(let dt of ur(G,tt,D?1:.3,.9))t.add(dt,O+2,2.2,{color:S});M(G,tt,O+2)}yield;let N=t.done();return N.scale(fe,fe,fe),N}var Ec=[.29,.27],Tc=[.36,.33],wv=(r,t)=>ue(new de({vertexColors:!0,roughness:.5,envMapIntensity:.9}),{tag:"croc",...na,uniforms:{uDry:r,uBlink:t},fragmentHead:na.fragmentHead+`
uniform float uDry; float cHide;
uniform float uBlink;
// One tiling: q in cells, how far centres wander, how square they are, and after how many rows it closes on itself.
float cTile(vec2 q, float wander, float square, float around, float brick, inout float seed) { vec2 i = floor(q); float a = 9., b = 9.;
  for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 n = i + vec2(x, y); float row = around > 0. ? mod(n.y, around) : n.y, h = aHash(vec3(n.x, row, 3.)); vec2 c = n + .5 + vec2(brick * (mod(row, 2.) - .5), 0.) + wander * (vec2(h, fract(h * 57.3)) - .5) - q; float d = mix(length(c), max(abs(c.x), abs(c.y)), square); if (d < a) { b = a; a = d; seed = h; } else if (d < b) b = d; }
  return smoothstep(-.02, .42, b - a); }
// Small and round on the flanks, square on the belly, blocks along the tail, cracked hide drawn over the bone of the head.
float cScales(vec3 p, out float seed) { seed = .5; float s2 = .5;
  if (vKind.x > 2.1) return cTile(vec2(p.z, p.x) * vec2(44., 40.), .3, .5, 0., .5, seed);
  if (vKind.x > 1.5) return cTile(vec2(p.z * 24., atan(p.y, p.x) / 6.28318 * 14.), .45, .35, 14., .5, seed);
  float head = smoothstep(1.10, 1.30, p.z), belly = smoothstep(-.13, -.21, p.y) * (1. - head), tail = smoothstep(-.80, -1.0, p.z) * (1. - belly), side = 1. - max(belly, tail), h = 0.; vec3 w = p + .045 * (vec3(aNoise(p * 9.), aNoise(p * 9. + 7.), aNoise(p * 9. + 19.)) - .5);
  if (head < 1.) { if (side > 0.) { h += side * cTile(vec2(w.z * 21., atan(w.x, w.y) * 7.6), .42, .1, 0., .5, s2); seed = s2; } if (belly > 0.) { h += belly * cTile(vec2(p.z, p.x) * 14., .08, .8, 0., .5, s2); seed = mix(seed, s2, belly); } if (tail > 0.) { h += tail * cTile(vec2(p.z * 11., p.y * 15.), .06, .85, 0., 0., s2); seed = mix(seed, s2, tail); } }
  if (head > 0.) { vec3 q = p * vec3(1., 1., .62) + .03 * aNoise(p * 14.); float c1 = abs(aNoise(q * 21.) - .5), c2 = abs(aNoise(q * 43. + 5.) - .5), c3 = abs(aNoise(q * 88. + 11.) - .5), jaw = smoothstep(-.07, -.13, p.y); float k = .30 * smoothstep(0., .08, c1) + .36 * mix(.8, smoothstep(0., .12, c2), aFine(80.)) + .34 * mix(.8, smoothstep(0., .16, c3), aFine(170.)); h = mix(h, k, head); seed = mix(seed, .30 + .5 * aNoise(p * 12.) , head); }
  return h; }`,rough:`
    if (vKind.x > .5 && vKind.x < 1.5) { vec3 e = normalize(vColor * 2. - 1.); float iris = length(e.xy), slit = length(e.xy * vec2(3.6, .92)), vein = aNoise(vec3(atan(e.y, e.x) * 8., iris * 7., 4.)); vec3 gold = mix(vec3(.30, .19, .025), vec3(.10, .10, .014), vein) * (.6 + .6 * vein); diffuseColor.rgb = mix(vec3(.003), gold, smoothstep(.40, .50, slit)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012, .010, .005), smoothstep(.80, .92, iris) + step(e.z, 0.)); float skinned = smoothstep(uBlink * 2.3 - 1.15, uBlink * 2.3 - 1.28, e.x) * step(.01, uBlink); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.16, .15, .10) * (.8 + .4 * vein), skinned * .86); roughnessFactor = .05; cHide = 0.; }
    else if (vKind.x > 5.5) { float grain = aNoise(vRest * 150.), wet = aNoise(vRest * 24.); cHide = grain * .5 + wet * .5; diffuseColor.rgb *= .80 + .24 * grain + .18 * wet; float thread = smoothstep(.05, .0, abs(aNoise(vRest * vec3(34., 20., 13.)) - .5)); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.86, .52, .48), thread * .22); roughnessFactor = .24 + .22 * wet; }
    else { float seed = 0.; cHide = vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) ? cScales(vRest / ${fe}, seed) : 1.; float f = aFine(30.) * (vKind.x > 2.5 ? 0. : 1.);
      diffuseColor.rgb *= mix(1., mix(.50, .84 + .34 * seed, smoothstep(.0, .55, cHide)), f); diffuseColor.rgb *= .86 + .28 * aNoise(vRest * 60.); if (vKind.x > 3.5) diffuseColor.rgb *= .72 + .5 * aNoise(vRest * vec3(90., 90., 40.));
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.32 + vec3(.012, .011, .007), vKind.x > 4.5 && vKind.x < 5.5 ? 0. : uDry); roughnessFactor = vKind.x > 4.5 ? 1. : vKind.x > 2.5 && vKind.x < 3.5 ? .32 : mix(.38, .80, uDry) + .12 * aNoise(vRest * 40.); }`,normal:"if (vKind.x < .5 || (vKind.x > 1.5 && vKind.x < 2.5) || vKind.x > 5.5) { float f = aFine(55.); if (f > 0.) { normal = aBump(normal, (cHide * (vKind.x > 5.5 ? .0022 : mix(.0046, .0036, smoothstep(1.2, 1.7, vRest.z))) + aNoise(vRest * 70.) * .0014) * f); } }"}),dr,Sl,Gn=()=>new H,wc=new H(0,1,0),Sv=[.27,.235,.12,0,-.02,...Array.from({length:ra},(r,t)=>-.03-.022*t)],Ev=xi.map((r,t)=>t?-ki(pr,Math.min(r,1.1),{}).b:.13),Tv=[1.25,1.2,1.05,1,.92,.62,.36,.18,.07,0,0,0,0,0],xs=class r{static warm(t,e){if(dr)return!0;Sl||(Sl=bv(t));let i=performance.now()+e,n;do n=Sl.next();while(!n.done&&performance.now()<i);return n.done&&r.finish(n.value),n.done}static prepare(t){r.warm(t,1e9)}static finish(t){let e={value:0},i={value:0};dr={g:t,dry:e,blink:i,m:wv(e,i)},Sl=null}constructor(t,e,i){this.scene=t,this.terrain=e,r.prepare(i),this.dry=dr.dry,this.blink=dr.blink,this.lid=3,this.group=new Pe,this.bones=Array.from({length:nf},()=>{let a=new Un;return a.matrixAutoUpdate=!1,this.group.add(a),a});let n=this.mesh=new is(dr.g,dr.m);n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.group.add(n);let s=Array.from({length:nf},(a,o)=>o<ni-1?new qt().makeTranslation(0,0,-xi[o+1]*fe):new qt);s[fr].makeTranslation(-Ke[0]*fe,-Ke[1]*fe,-Ke[2]*fe),this.skeleton=new ns(this.bones,s),n.bind(this.skeleton,new qt),this.group.visible=!1,t.add(this.group),this.p=xi.map(Gn),this.level=new Float32Array(ni).fill(-9),this.tail=new Float32Array(ra),this.yaws=new Float32Array(ni),this.lift=new Float32Array(ni),this.c=new Float32Array(ni*3),this.y=new Float32Array(ni),this.r=Float32Array.from(xi,(a,o)=>fe*(o?st(ki(pr,Math.min(a,1.1),{}).w,.3,.15):.1)),this.rings=ni-1,this.legs=[[1,0],[-1,0],[1,1],[-1,1]].map(([a,o],l)=>({i:l,side:a,hind:o,z:(o?-.62:.56)*fe,out:(o?.6:.58)*fe,at:Gn(),from:Gn(),to:Gn(),foot:Gn(),q:1,off:[0,.5,.56,.06][l],len:(o?Tc:Ec).map(h=>h*fe)})),this.u=Array.from({length:8},Gn),this.m=new qt,this.place(0,0,0)}dispose(){this.scene.remove(this.group),this.skeleton.dispose()}place(t,e,i,n=-9){this.x=t,this.z=e,this.yaw=i,this.speed=this.turn=this.look=this.nod=this.gape=this.stand=this.cycle=this.wave=this.flex=this.roll=this.swim=this.thrash=0,this.tail.fill(i),this.level.fill(n),this.goal=n,this.t=Math.random()*9,this.shake=0,this.fresh=!0,this.dry.value=n>-9?0:1,this.move(1e-4);for(let s of this.legs)this.home(s,s.at,0),s.q=1;this.fresh=!1,this.move(1e-4)}get head(){return this.p[0]}floor(t,e,i,n){let s=this.terrain,a=Math.sin(i),o=Math.cos(i),l=s.height(t-a*n,e+o*n),h=s.height(t+a*n,e-o*n),c=s.height(t,e);return this.leaning=(h-l)/(2*n),Math.max(c,(l+h)/2)}home(t,e,i){let n=Math.sin(this.yaw),s=Math.cos(this.yaw),a=t.z+i;return e.set(this.x+s*a-n*t.out*-t.side,0,this.z+n*a+s*t.out*-t.side),e.y=this.terrain.height(e.x,e.z)+.045*fe,e}move(t){this.t+=t;let e=this.p,i=this.t,n=Math.abs(this.speed);this.yaw=jt(this.yaw+this.turn*t),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t;let s=this.swim,a=Math.sin(this.cycle*ut)*k(.05,.5,n)*(1-s);this.flex=Tt(this.flex,at(this.turn*.2,-.24,.24),5,t),this.wave+=t*(1.5+n*(s>.5?2.3:0))*s;let o=this.yaws,l=s*(.045+.13*k(.2,2.5,n)+.05*this.thrash);o[3]=this.yaw-this.flex*.6-a*.11,o[2]=this.yaw+this.flex*.6+a*.11;let h=this.shake*Math.sin(i*24)*.3;o[1]=o[2]+this.look*.45-a*.1+h*.4-l*.35*Math.sin(this.wave),o[0]=o[1]+this.look*.55-a*.06+h*.6;let c=o[3];for(let v=0;v<ra;v++){let _=n/(.275*fe)*.8+1.5+s*1.2;this.tail[v]+=jt(c-this.tail[v])*(1-Math.exp(-_*t)),this.tail[v]=jt(c+at(jt(this.tail[v]-c),-.42,.42)),c=this.tail[v]}let u=v=>l*(v+1)*.42*Math.sin(this.wave-v*.52)+a*.05*(v+1)*Math.cos(v*.5)+.012*v*Math.sin(i*.5-v*.4)*(1-s);for(let v=0;v<ra;v++)o[4+v]=this.tail[v]+u(v);{let v=this.quick||.7;this.level[0]+=at((this.goal-this.level[0])*2.2,-v,v)*t}for(let v=1;v<ni;v++){let _=1.6+n/(.3*fe);this.level[v]=st(this.level[v],this.level[v-1],1-Math.exp(-_*t))}let d=this.goal>At-.75?1:0;this.rise=Tt(this.rise??d,d,2.5,t);let p=0,x=0;this.sway=Tt(this.sway||0,this.stand,4,t);let g=(v,_)=>{let y=e[v],b=(v<5?.26:.1)*fe,E=this.floor(y.x,y.z,_,b),A=E+(Ev[v]-(v>1&&v<6?.022:0)+Tv[v]*.2*this.sway+(v?0:.03+.1*this.nod))*fe;(v===2||v===3||v===4)&&(p+=at(this.leaning,-.5,.5)/3);let R=this.level[v]+Sv[v]*fe*this.rise+.012*Math.sin(i*1.15+v*.35)*s,w=A-R,S=.1;return v===3&&(x=R-A),y.y=w>S?A:w<-S?R:R+(w+S)**2/(4*S),y},m=this.x,f=this.z;e[3].set(m,0,f),g(3,this.yaw);for(let v=2;v>=0;v--){let _=(xi[v]-xi[v+1])*fe,y=o[v];e[v].set(e[v+1].x+Math.cos(y)*_,0,e[v+1].z+Math.sin(y)*_),g(v,y);let b=e[v].y-e[v+1].y,E=Math.sqrt(Math.max(_*_*.3,_*_-b*b));e[v].x=e[v+1].x+Math.cos(y)*E,e[v].z=e[v+1].z+Math.sin(y)*E}for(let v=4;v<ni;v++){let _=(xi[v-1]-xi[v])*fe,y=o[v-1];e[v].set(e[v-1].x-Math.cos(y)*_,0,e[v-1].z-Math.sin(y)*_),g(v,y);let b=e[v].y-e[v-1].y,E=Math.sqrt(Math.max(_*_*.3,_*_-b*b));e[v].x=e[v-1].x-Math.cos(y)*E,e[v].z=e[v-1].z-Math.sin(y)*E}for(let v=0;v<3;v++)for(let _=1;_<ni-1;_++){let y=(e[_-1].y+e[_+1].y)/2,b=_<5?.035:.06;if(e[_].y<y-b)e[_].y=y-b;else if(e[_].y>y+b){let E=(e[_].y-y-b)*.5;e[_-1].y+=E,e[_+1].y+=E}}this.swim=Tt(this.swim,k(.03,.3,x),5,t),this.held=x,this.fresh&&(this.swim=x>.2?1:0),this.roll=Tt(this.roll,at(p,-.35,.35)*(1-this.swim),6,t),this.dry.value=Tt(this.dry.value,e[3].y>At+.15?1:0,e[3].y>At+.15?.05:3,t),this.lid-=t,this.lid<-.42&&(this.lid=3+Math.random()*6),this.blink.value=this.shake>.1?1:this.lid<0?Math.sin(-this.lid/.42*Math.PI):0,this.lay(t)}frame(t,e,i,n){let[,,,,,s,a,o]=this.u;return o.subVectors(i,e).normalize(),s.crossVectors(n,o),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),a.crossVectors(o,s),t.makeBasis(s,a,o)}lay(t){let e=this.p,i=this.u[4];for(let o=0;o<ni-1;o++){let l=-this.yaws[o],h=this.roll*(o===2||o===3?1:o===1||o===4?.6:o>4?Math.max(0,.5-(o-4)*.12):.15);i.set(Math.sin(l)*h*-1,1,Math.cos(l)*h*-1).normalize(),this.frame(this.bones[o].matrix,e[o+1],e[o],i).setPosition(e[o+1])}let n=this.m,s=this.bones[0].matrix;s.multiply(n.makeRotationX(-this.gape*.3)),this.bones[fr].matrix.copy(s).multiply(n.makeTranslation(0,Ke[1]*fe,(Ke[2]-xi[1])*fe)).multiply(n.makeRotationX(st(-aa,.26,this.gape))),this.walk(t);let a=1+.014*Math.sin(this.t*1.15);for(let o of[2,3])this.bones[o].matrix.scale(i.set(a,1+(a-1)*.6,1));for(let o=0;o<ni;o++)this.c[o*3]=e[o].x,this.c[o*3+1]=this.y[o]=e[o].y,this.c[o*3+2]=e[o].z}walk(t){let e=this.terrain,i=.64,n=.8*fe,s=this.speed<0?-1:1,a=Math.abs(this.speed)+Math.abs(this.turn)*.55,o=this.cycle,l=this.swim;this.cycle+=a*t/n;let[h,c,u,d,p]=this.u,x=Math.cos(this.yaw),g=Math.sin(this.yaw),m=this.legs.reduce((f,v)=>f+(v.q<1),0);for(let f of this.legs){let v=(o+f.off)%1,_=(this.cycle+f.off)%1;this.home(f,f.to,s*Math.min(1,Math.abs(this.speed)/.25)*n*i*.46);let y=Math.hypot(f.at.x-f.to.x,f.at.z-f.to.z);if(l>.9?(this.home(f,f.at,0),f.q=1):f.q>=1&&(v<i&&_>=i&&y>.05||y>n*.95||a<.05&&y>.16*fe&&!m)&&(f.q=0,f.from.copy(f.at),m++),f.q<1){f.q=Math.min(1,f.q+Math.max(a*t/n/(1-i),t*2));let P=k(0,1,f.q);f.at.lerpVectors(f.from,f.to,P),f.at.y=Math.max(st(f.from.y,f.to.y,P)+Math.sin(f.q*Math.PI)*.13*fe,e.height(f.at.x,f.at.z)+.045*fe),f.q===1&&f.at.copy(f.to)}let b=this.bones[f.hind?3:2].matrix,E=xi[f.hind?4:3]*fe,A=f.side;h.set(A*(f.hind?.255:.31)*fe,-.09*fe,(f.hind?-.6:.54)*fe-E).applyMatrix4(b);let R=Math.sin(this.wave*.8+f.i*1.9)*.05*fe;u.set(A*(f.hind?.42:.5)*fe,(-.22+(f.hind?.02:0))*fe+R,(f.hind?-1.1:.1)*fe-E).applyMatrix4(b);let w=k(.05,.95,l);u.lerpVectors(f.at,u,w);let S=e.height(u.x,u.z)+.045*fe;u.y<S&&(u.y=S),f.foot.copy(u),d.set(-g*-A*1+x*(f.hind?.75:-.8),(.08+.5*this.sway)*(1-w)+.1,x*-A*1+g*(f.hind?.75:-.8)),this.reach(Sc+f.i*3,h,u,f.len[0],f.len[1],d,c);let M=A*(f.hind?.42:.3),C=Math.cos(this.yaw-M),F=Math.sin(this.yaw-M),N=.18*fe;p.set(u.x+C*N,0,u.z+F*N),p.y=st(e.height(p.x,p.z)+.03*fe,u.y,f.q<1?.3:0)-(f.q<1?Math.sin(f.q*Math.PI)*.07:0),w>0&&(d.subVectors(u,c).normalize().multiplyScalar(N).add(u),p.lerp(d,w)),this.frame(this.bones[Sc+f.i*3+2].matrix,u,p,wc).setPosition(u)}}reach(t,e,i,n,s,a,o){let l=this.v0||(this.v0=Gn()),h=this.v1||(this.v1=Gn());l.subVectors(i,e);let c=l.length(),u=(n+s)*.998;c>u&&(i.copy(e).addScaledVector(l,u/c),c=u),l.normalize();let d=at((n*n+c*c-s*s)/(2*n*c),-1,1);h.copy(a).addScaledVector(l,-a.dot(l)).normalize(),o.copy(e).addScaledVector(l,n*d).addScaledVector(h,n*Math.sqrt(1-d*d)),this.frame(this.bones[t].matrix,e,o,wc).setPosition(e),this.frame(this.bones[t+1].matrix,o,i,wc).setPosition(o)}};var oa=(r,t,e,i,n)=>{let s=n*n,a=s*n;return(2*a-3*s+1)*r+(a-2*s+n)*t+(3*s-2*a)*e+(a-s)*i},wn=.05,Pi=2600,mr=22,lf=9,hf=1.25,Cl=[.2,.31,.45,.32,.7,.25,.95,.18],Pc=r=>t=>{let e=0;for(;e<r.length-2&&t>r[e+1][0];)e++;let i=h=>r[at(h,0,r.length-1)],n=i(e),s=i(e+1),a=at((t-n[0])/(s[0]-n[0])),o=(s[1]-i(e-1)[1])/Math.max(.001,s[0]-i(e-1)[0])*(s[0]-n[0]),l=(i(e+2)[1]-n[1])/Math.max(.001,i(e+2)[0]-n[0])*(s[0]-n[0]);return(2*a**3-3*a*a+1)*n[1]+(a**3-2*a*a+a)*o+(-2*a**3+3*a*a)*s[1]+(a**3-a*a)*l};function Av(){let i=new Float32Array(262144),n=new Float32Array(512*512),s=Ae(9),a=Array.from({length:128},()=>s());for(let h=0;h<512;h++)for(let c=0;c<512;c++){let u=-9,d=0,p=c/64,x=h/64;for(let g=0;g<2;g++){let m=Math.floor(p-g*.5)+.5+g*.5,f=Math.floor(x-g*.5)+.5+g*.5,v=(p-m)*2,_=(x-f)*2,y=Math.pow(Math.pow(Math.abs(v),1.25)+Math.pow(Math.abs(_),1.25),.8),b=1-Math.pow(at(y/1.03),3.2)+Math.max(0,.05-Math.abs(v)*.3)*1.2-_*.2;b>u&&(u=b,d=((Math.floor(f)+8)%8*8+(Math.floor(m)+8)%8)*2+g)}i[h*512+c]=u,n[h*512+c]=a[d]}let o=h=>{let c=document.createElement("canvas"),u=c.getContext("2d");c.width=c.height=512;let d=u.createImageData(512,512);for(let x=0;x<512;x++)for(let g=0;g<512;g++)h(d.data,(x*512+g)*4,g,x),d.data[(x*512+g)*4+3]=255;u.putImageData(d,0,0);let p=new hi(c);return p.flipY=!1,p.wrapS=p.wrapT=Fi,p.anisotropy=8,p},l=(h,c)=>i[(c+512)%512*512+(h+512)%512];return{normal:o((h,c,u,d)=>{let p=(l(u-1,d)-l(u+1,d))*7,x=(l(u,d-1)-l(u,d+1))*7,g=1/Math.hypot(p,x,1);h[c]=127+p*g*127,h[c+1]=127+x*g*127,h[c+2]=127+g*127}),shade:o((h,c,u,d)=>{h[c]=at(l(u,d)*.9+.1)*255,h[c+1]=n[d*512+u]*255,h[c+2]=0})}}var df={value:1},Dc={value:0},ff=`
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
}`,vs={w:.212,top:.196,low:.186};function cf(r,t){let e=Pc([[0,vs.w],[.1,.234],[.26,.318],[.4,.328],[.54,.275],[.7,.222],[.84,.196],[1,.172]]),i=Pc([[0,vs.top],[.14,.22],[.32,.252],[.48,.245],[.64,.222],[.76,.168],[.88,.138],[1,.118]]),n=Pc([[0,vs.low],[.2,.176],[.4,.148],[.6,.122],[.8,.098],[1,.078]]),s={value:0},a=56,o=34,l=[],h=[],c=[],u=[],d=[],p=(S,M,C)=>Math.exp(-(((S-M)/C)**2));for(let S=0;S<=a;S++){let M=S/a,C=1-Math.pow(1-M,1.35),F=C>.86?Math.pow(Math.max(0,1-((C-.86)/.14)**2),.5):1,N=-.06+C*1.06;for(let P=0;P<=o;P++){let D=P/o*Math.PI,O=Math.cos(D),z=Math.sin(D),W=Math.abs(P/o-.5)*2,Z=e(C)*F,B=(r?i(C):n(C))*F,G=0,tt=1,dt=0,it=0;if(r){G+=.034*p(C,.2,.11)*p(W,.5,.24)-.03*p(W,0,.16)*k(.52,.3,C)*k(.06,.26,C)+.036*p(C,.635,.1)*p(W,.44,.13)-.022*p(C,.8,.07)*p(W,.52,.2)-.012*p(C,.655,.06)*p(W,.72,.13);let U=p(C,.945,.014)*p(W,.5,.055);G-=U*.022,it+=U;for(let Ut of[.79,.84,.885,.925]){let wt=p(C,Ut,.011)*p(W,.9,.032);G-=wt*.018,it+=wt*.85}dt=k(.78,.97,W)*k(.12,.4,C)}else{G+=.02*p(C,.2,.13)*p(W,.7,.3);for(let U of[.5,.56,.62,.68]){let Ut=p(C,U,.012)*p(W,.9,.04);G-=Ut*.012,it+=Ut*.6}}G*=k(0,.1,C);let X=st(1,.79,k(0,.3,C)),q=Math.sign(O)*Math.pow(Math.abs(O),X)*(Z+G*Math.abs(O)),rt=(r?1:-1)*Math.pow(Math.abs(z),X)*(B+G*z)+(r?-.006:.002)*k(0,.2,C);l.push(q,rt+(C-.5)*.012*k(0,.2,C),N),tt=1-.8*at(it),W>.985&&(tt*=st(1,.4,k(.16,.42,C)));let ot=new Yt(.036,.19,.026).lerp(new Yt(.13,.35,.035),k(.2,.75,W)),J=new Yt(.56,.6,.19),lt=r?ot.lerp(J,dt*.75):new Yt(.32,.47,.08).lerp(new Yt(.74,.7,.34),k(.95,.5,W)),vt=r?k(.55,.8,Gt(q*26+40,N*26))*.35*k(.9,.5,C):0;if(lt.lerp(new Yt(.62,.72,.4),vt),h.push(lt.r,lt.g,lt.b,k(.1,.55,C)*(r?st(.3,.85,dt):.6)),c.push(tt),u.push((r?D+Math.PI/2:Math.PI/2-D)/ut*5,N),S<a&&P<o){let U=S*(o+1)+P;r?d.push(U,U+1,U+o+1,U+1,U+o+2,U+o+1):d.push(U,U+o+1,U+1,U+1,U+o+1,U+o+2)}}}let x=new Vt;x.setAttribute("position",new _t(l,3)),x.setAttribute("aTint",new _t(h,4)),x.setAttribute("aDim",new _t(c,1)),x.setAttribute("uv",new _t(u,2)),x.setIndex(d),x.computeVertexNormals();let g=(S,M)=>`{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${S} = vec3(${S}.x, c * ${S}.y - s * (${S}.z - ${M}), s * ${S}.y + c * (${S}.z - ${M}) + ${M}); }`,m={uniforms:{uJaw:s,uScale:{value:t.shade},uLen:df,uWet:Dc},vertexNormal:g("objectNormal","0.")},f=ue(new de({normalMap:t.normal,normalScale:new re(.72,.72),roughness:.4,side:ce}),{...m,tag:"head",vertexHead:"uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;",vertex:`${g("transformed",".12")} vTint = aTint; vDim = aDim;
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);
#endif`,fragmentHead:`uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;
${ff}`,color:`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = mix(skin, tint, vTint.a) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet);"}),v=new Qt(x,f);v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,v.customDepthMaterial=f.userData.depth,v.userData.jaw=s;let _=[],y=[];for(let S=0;S<=16;S++){let M=S/16*.955,C=M>.86?Math.sqrt(Math.max(0,1-((M-.86)/.14)**2)):1;for(let F=0;F<=8;F++){let N=F/4-1;if(_.push(N*e(M)*C*.93,(r?1:-1)*((1-N*N)*(r?.1:.05)*C+.004)+(M-.5)*.012,-.06+M*1.06),S<16&&F<8){let P=S*9+F;y.push(P,P+1,P+9,P+1,P+10,P+9)}}}let b=new Vt;b.setAttribute("position",new _t(_,3)),b.setIndex(y),b.computeVertexNormals(),v.add(new Qt(b,ue(new de({color:14191238,roughness:.32,side:ce}),{...m,tag:"mouth",vertexHead:"uniform float uJaw;",vertex:g("transformed",".12")})));let E=[],A=new zr(.0085,.06,5);A.translate(0,.03,0);let R=ue(new de({color:15985362,roughness:.3}),{tag:"tooth"});for(let S=0;S<9;S++)for(let M of[-1,1]){let C=.5+S*.05,F=new Qt(A,R),N=C>.86?Math.sqrt(1-((C-.86)/.14)**2):1;F.position.set(M*e(C)*N*.84,0,-.06+C*1.06),F.rotation.x=r?Math.PI+.5:-.5,F.scale.setScalar(S>5?1.25:1),E.push(F)}let w=new Pe;return w.add(...E),v.userData.teeth=w,w.visible=!1,v}function uf(r){let t=ue(new de({roughness:.06,metalness:0,envMapIntensity:1.6}),{tag:"eye",vertexHead:"varying vec3 vEye;",vertex:"vEye = normalize(position);",fragmentHead:"varying vec3 vEye;",color:`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(vec3(.004), iris, slit); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), vec3(.07, .24, .03), lid); }`}),e=new Qt(new gn(.058,24,18),t);return e.position.set(r*.2,.122,.64),e.rotation.set(-.14,r*1.18,0,"YXZ"),e}var Il=class{constructor(t,e,i){this.scene=t,this.terrain=e,this.trail=i,this.px=new Float32Array(Pi),this.pz=new Float32Array(Pi),this.at=0,this.rem=0,this.pos={x:0,z:0},this.heading=0,this.travel=0,this.phase=0,this.speed=0,this.odometer=0,this.time=0,this.length=this.grown=9,this.bulges=[],this.slack=0,this.drag=0,this.mouth=0,this.mouthTo=0,this.lift=0,this.liftTo=0,this.tongue=0,this.nextTongue=1,this.headYaw=0,this.pitch=0,this.stretch=1,this.spin=0,this.lookAt=null,this.dead=0,this.overlap=!0,this.textures=Av(),this.build(300)}build(t){this.mesh&&(this.scene.remove(this.mesh,this.shade),this.mesh.geometry.dispose(),this.shade.geometry.dispose());let e=this.rings=t,i=new Vt,n=[],s=mr+1,a=(h,c)=>{let u=new te(new Float32Array(h*c),c);return u.setUsage(Ci),u};i.setAttribute("position",a((e+1)*s,3)),i.setAttribute("normal",a((e+1)*s,3)),i.setAttribute("uv",a((e+1)*s,2)),i.setAttribute("aTouch",a((e+1)*s,1));for(let h=0;h<e;h++)for(let c=0;c<mr;c++){let u=h*s+c;n.push(u,u+s,u+1,u+1,u+s,u+s+1)}i.setIndex(n),this.section=Array.from({length:s},(h,c)=>{let u=c/mr*ut,d=b=>{let E=-Math.cos(b),A=-Math.sin(b),R=E<0?.74:1,w=1+.055*Math.pow(Math.max(0,E),6);return[A*(1.03+.03*Math.max(0,-E)),Math.sign(E)*Math.pow(Math.abs(E),E<0?.8:1)*R*w]},[p,x]=d(u),g=d(u-.02),m=d(u+.02),f=g[1]-m[1],v=m[0]-g[0],_=Math.hypot(f,v)||1,y=f*p+v*x<0?-1:1;return{x:p,y:x,nx:f/_*y,ny:v/_*y}}),this.material||(this.material=ue(new de({normalMap:this.textures.normal,normalScale:new re(.72,.72),roughness:.4}),{tag:"python",uniforms:{uScale:{value:this.textures.shade},uWet:Dc,uSunk:this.steady={value:0}},vertexHead:"uniform float uSunk; attribute float aTouch; varying float vTouch;",fragmentHead:`varying float vTouch; uniform float uWet; uniform sampler2D uScale;
${ff}`,vertex:`vTouch = aTouch; { float d = max(0., ${At} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10 * (1. - uSunk); }`,color:"diffuseColor.rgb = jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv) * (1. - .82 * vTouch * vTouch);",rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet); roughnessFactor = mix(roughnessFactor, .9, vTouch);"})),this.mesh=new Qt(i,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let o=new Vt,l=[];o.setAttribute("position",a((e+1)*5,3)),o.setAttribute("color",a((e+1)*5,4));for(let h=0;h<e;h++)for(let c=0;c<4;c++){let u=h*5+c;l.push(u,u+1,u+5,u+1,u+6,u+5)}o.setIndex(l),this.shade=new Qt(o,new Ln({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:ce,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.head||this.buildHead(),this.scene.add(this.mesh,this.shade),this.c=new Float32Array((e+1)*3),this.y=new Float32Array(e+1),this.raw=new Float32Array(e+1),this.tmp=new Float32Array(e+1),this.r=new Float32Array(e+1),this.s=new Float32Array(e+1),this.curve=new Float32Array(e+1)}buildHead(){this.head=new Pe,this.upper=new Pe,this.lower=new Pe;let t=this.upperShell=cf(!0,this.textures),e=this.lowerShell=cf(!1,this.textures),i=(h,...c)=>{let u=new Pe;u.position.z=-.12,h.position.z=.12,u.add(...c),h.add(u)};i(this.upper,uf(1),uf(-1),t.userData.teeth),i(this.lower,e.userData.teeth),this.head.add(t,e,this.upper,this.lower);let n=14,s=new Vt;s.setAttribute("position",new te(new Float32Array(n*2*6),3));let a=[];for(let h=0;h<2;h++)for(let c=0;c<n-1;c++){let u=(h*n+c)*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}s.setIndex(a),this.tongueMesh=new Qt(s,new Ln({color:1512220,side:ce})),this.tongueMesh.frustumCulled=!1,this.head.add(this.tongueMesh);let o=new Nr(1,24),l=new Float32Array(o.attributes.position.count*4);l[3]=.72,o.rotateX(-Math.PI/2),o.setAttribute("color",new te(l,4)),this.headShade=new Qt(o,this.shade.material),this.headShade.renderOrder=1,this.scene.add(this.head,this.headShade)}reset(t,e,i,n){this.layN=0,this.pos.x=t,this.pos.z=e,this.heading=this.travel=this.headYaw=i,this.length=this.grown=n,this.bulges.length=0,this.was?.fill(0),this.seen=void 0,this.out=this.wary=this.trapped=this.amp=this.side=this.slack=this.speed=this.drag=this.mouth=this.mouthTo=this.lift=this.liftTo=this.dead=this.spin=this.ahead=this.swerve=0,this.phase=0,this.stretch=1,this.rem=0,this.at=0,this.lookAt=null,this.sunk=this.sunkTo=this.fall=0,this.sink?.fill(0);let s=i,a=t,o=e;for(let l=0;l<Pi;l++){let h=(Pi-l)%Pi;this.px[h]=a,this.pz[h]=o,s=i+Math.sin(-l*wn*ut/7.4)*.62*k(0,2,l*wn),a-=Math.cos(s)*wn,o-=Math.sin(s)*wn}this.trail.clear()}get girth(){return .37+.25*(1-Math.exp(-Math.max(0,this.length-8)/26))}get headLength(){return .62+this.girth*1.42}get snout(){let t=this.headLength*.72;return{x:this.pos.x+Math.cos(this.headYaw)*t,z:this.pos.z+Math.sin(this.headYaw)*t}}radius(t){let e=this.girth,i=t/this.length,n=e*st(.63,1,k(.2,Math.min(5.5,this.length*.3),t))*Math.pow(at((1-i)/.42),.72);n=Math.max(n,.028+.05*(1-i));for(let a of this.bulges){let o=(t-a.s)/a.w;n+=a.size*Math.exp(-o*o)*k(0,.15,1-i)}let s=(1-i)*this.length;return s<.16?n*Math.sqrt(Math.max(.002,1-(1-s/.16)**2)):n}path(t,e){if(t<=this.rem){let l=this.rem>1e-5?t/this.rem:0;return e.x=st(this.pos.x,this.px[this.at],l),e.z=st(this.pos.z,this.pz[this.at],l),e}let i=Math.min((t-this.rem)/wn,Pi-2),n=i|0,s=i-n,a=(this.at-n+Pi)%Pi,o=(a-1+Pi)%Pi;return e.x=st(this.px[a],this.px[o],s),e.z=st(this.pz[a],this.pz[o],s),e}grow(t){this.grown+=t}swallow(t){this.bulges.push({s:.15,size:t*this.girth,w:.62+t,age:0})}get room(){return this.girth*1.04+.05}get tightest(){return this.girth*1.55}headSpace(t,e=this.pos.x,i=this.pos.z){let n=this.headLength,s=Math.cos(t)*n,a=Math.sin(t)*n,o=9;for(let l=0;l<Cl.length;l+=2)o=Math.min(o,this.terrain.clearance(e+s*Cl[l],i+a*Cl[l])-Cl[l+1]*n);return o}feel(t,e){let i=this.headLength*.7+.5+this.speed*.24+(this.wary>0?2.6:0),n=.2,s=Math.ceil(i/n),a=this.room,o=this.terrain;if(o.clearance(this.pos.x,this.pos.z)>i+this.headLength+a)return this.side=0,{goal:t,clear:1};let l=(d,p)=>{let x=this.pos.x,g=this.pos.z,m=this.heading,f=Math.min(0,o.clearance(x,g)-a+.02),v=Math.min(0,this.headSpace(m));for(let _=1;_<=s;_++){m+=at(jt(d-m),-n/p,n/p),x+=Math.cos(m)*n,g+=Math.sin(m)*n;let y=o.clearance(x,g)-a+.02,b=this.headSpace(m,x,g);if(y<f-.001||b<v-.001)return(_-1)/s;f=Math.min(0,y),v=Math.min(0,b)}return 1},h=-1,c=t,u=0;for(let d of[e,this.tightest]){for(let p=0;p<=20;p++)for(let x of p?[this.side||1,-(this.side||1)]:[0]){let g=t+x*p*.155,m=l(g,d),f=m-p*.004-(x&&x!==this.side?.03:0)+(m<.2?.2*Math.min(0,this.headSpace(g)):0);if(f>h&&(h=f,c=g,u=m,x&&(this.turning=x)),m===1&&(!p||x===this.side||!this.side))return this.side=p?x:0,{goal:g,clear:1,tight:d!==e}}if(u===1)break}return this.side=this.turning,{goal:c,clear:u,tight:!0}}steer(t,{want:e,speed:i,agility:n=3.6,sway:s=.5,accel:a=4,solid:o=!1}){o&&(i*=1-.16*(this.swim||0));let l=Math.max(this.girth*2.15,this.speed/Math.max(n,.05)),h=e??this.travel,c=1;if(o&&this.withdraw(t,h,i))return;if(o&&this.speed>.02||o&&i>0){let m=this.feel(h,l);if((m.goal!==h||m.tight)&&(e=h=m.goal,m.tight&&(l=this.tightest,i=Math.min(i,3.2),n=6)),i*=k(0,.5,m.clear),this.trapped=m.clear<.2&&this.speed<.5?(this.trapped||0)+t:m.clear>.6?0:this.trapped,m.clear<.6&&this.trapped>.12){let f=t*1.8;this.back(f),this.bend(h,f*1.5),this.travel=this.heading}c=k(this.room,this.room+1.3,this.terrain.clearance(this.pos.x,this.pos.z))}if(this.speed=Tt(this.speed,i,i>this.speed?a:a*(c<1?3:1.5),t),this.speed<.02){this.speed=0,this.spin=Tt(this.spin,0,8,t);return}n=Math.min(n,Math.max(this.speed,.3)/l);let u=e==null?0:jt(h-this.travel),d=at(u*7,-n,n);this.spin=Tt(this.spin,d,14,t),this.travel=jt(this.travel+this.spin*t);let p=6.2+this.girth*3.4;this.phase+=this.speed*t*ut/p,this.amp=Tt(this.amp??0,s*(1-.75*k(.25,1.3,Math.abs(u)))*k(.2,2,this.speed)*c,6,t);let x=this.travel+Math.sin(this.phase)*this.amp,g=this.speed*t;for(;g>1e-6;){let m=Math.min(g,wn*.8);this.bend(x,m),this.advance(Math.cos(this.heading)*m,Math.sin(this.heading)*m,o),g-=m}Math.abs(jt(this.travel-this.heading))>.9&&(this.travel=jt(this.heading+at(jt(this.travel-this.heading),-.9,.9)))}withdraw(t,e,i){this.wary=Math.max(0,(this.wary||0)-t);let n=this.mark||(this.mark={x:0,z:0,t:0});if(!this.out){if(i<1||Math.hypot(this.pos.x-n.x,this.pos.z-n.z)>.9?(n.x=this.pos.x,n.z=this.pos.z,n.t=0):n.t+=t,n.t<.9||this.terrain.clearance(this.pos.x,this.pos.z)>2.2)return!1;this.out=.001,this.speed=0,n.tries=Math.hypot(this.pos.x-(n.px??99),this.pos.z-(n.pz??99))<5?n.tries+1:0,n.px=this.pos.x,n.pz=this.pos.z}this.speed=Tt(this.speed,3.4,6,t);let s=this.speed*t,a=Math.floor(this.out/.3);this.out+=s,this.back(s,!0),this.wary=4+n.tries*2;let o={};return this.path(.5,o),this.heading=this.travel=this.heading+at(jt(Math.atan2(this.pos.z-o.z,this.pos.x-o.x)-this.heading),-4*t,4*t),this.spin=this.amp=0,Math.floor(this.out/.3)!==a&&this.out>.9+Math.min(4,n.tries)*2.5&&(this.out>9+Math.min(4,n.tries)*2||this.feel(e,this.tightest).clear===1)&&(this.out=0,this.speed=.3,n.t=0,n.x=this.pos.x,n.z=this.pos.z,this.trapped=0),!0}back(t,e){if(e)this.odometer-=t;else{if(this.slack>1.2)return;this.slack+=t,this.speed=Math.min(this.speed,.8)}let i=t;for(;i>0;){let n=this.px[this.at],s=this.pz[this.at],a=Math.hypot(this.pos.x-n,this.pos.z-s);if(a>i){this.pos.x+=(n-this.pos.x)/a*i,this.pos.z+=(s-this.pos.z)/a*i,this.rem=a-i;return}this.pos.x=n,this.pos.z=s,this.rem=0,i-=a,this.at=(this.at-1+Pi)%Pi}}bend(t,e){this.heading=jt(this.heading+at(jt(t-this.heading),-e/this.tightest,e/this.tightest))}advance(t,e,i){let n=this.pos.x,s=this.pos.z;if(this.pos.x+=t,this.pos.z+=e,i&&(this.blocked=this.terrain.resolve(this.pos,this.room),this.blocked)){let l=this.pos.x-n,h=this.pos.z-s,c=Math.hypot(l,h),u=Math.hypot(t,e);c>u*.2&&this.bend(Math.atan2(h,l),u*1.5),c>u&&(this.pos.x=n+l/c*u,this.pos.z=s+h/c*u)}let a=Math.hypot(this.pos.x-n,this.pos.z-s);this.odometer+=a,this.drag+=a;let o=Math.hypot(this.pos.x-this.px[this.at],this.pos.z-this.pz[this.at]);for(;o>=wn;){let l=wn/o,h=st(this.px[this.at],this.pos.x,l),c=st(this.pz[this.at],this.pos.z,l);this.at=(this.at+1)%Pi,this.px[this.at]=h,this.pz[this.at]=c,o-=wn}this.rem=o}get gather(){let t=Math.min(lf,this.length*.55),e=t/hf/ut/(this.girth*1.75),i=1,n={},s={};for(let a=0;a<t;a+=.75)this.path(a,n),this.path(a+2.5,s),i=Math.min(i,Math.hypot(n.x-s.x,n.z-s.z)/2.5);return Math.min(2.3,t*e*e/4)*st(.2,1,k(.7,.97,i))}touches(t,e,i,n){let s={};for(let a=n;a<this.length-.4;a+=.2)if(this.path(a,s),(s.x-t)**2+(s.z-e)**2<(i+this.radius(a)*.8)**2)return a;return 0}update(t){this.time+=t,this.length=Math.min(this.grown,this.length+t*1.5);let e=this.snout;this.swim=Tt(this.swim||0,k(-.12,-.42,this.terrain.height(e.x,e.z)-At),5,t),this.stroke=(this.stroke||0)+(this.speed*1.5+.7)*t,this.rest=Tt(this.rest||0,this.speed<.6?1:0,1.4,t),this.wetness=this.swim>.3?Tt(this.wetness||0,1,4,t):Math.max(0,(this.wetness||0)-t/9),Dc.value=Math.max(this.wetness,ne.uSoak.value*.75);for(let n of this.bulges)n.age+=t,n.s+=t*(1.1+this.length*.035),n.size*=Math.exp(-t*.12);this.bulges=this.bulges.filter(n=>n.s<this.length*.55&&n.age<9),this.mouth=Tt(this.mouth,this.mouthTo,this.mouthTo>this.mouth?26:12,t),this.lift=Tt(this.lift,this.liftTo,7,t),this.stretch=Tt(this.stretch,1,4.5,t),this.speed+this.slack>.01&&this.headSpace(this.headYaw)<-.04&&this.back(t*2.2),this.dive(t),this.shape(t),this.pose(t),this.skin(),this.flick(t);let i={};for(let n=0;n<this.length;n+=.7)this.path(n,i),this.trail.press(i.x,i.z,this.radius(n)+.75,at(this.radius(n)*2.2))}dive(t){let e=this.snout,i=At-Math.max(this.terrain.height(e.x,e.z),this.terrain.height(this.pos.x,this.pos.z)),n=Math.max(0,i+.13*this.headLength-this.girth*.72),s=this.speed<.5,a=this.sunkTo>0?Math.min(this.sunkTo,Math.max(0,n-(s?0:.22))):0;this.fall=Tt(this.fall,at((a-this.sunk)*2.6,-1.7,1.45),6,t),this.sunk=at(this.sunk+this.fall*t,0,n),this.sunk<.004&&!this.sunkTo&&(this.sunk=this.fall=0),this.steady.value=k(.05,.5,this.sunk)}shape(t=0){let e=this.rings,i=this.length,n=this.c,s=this.y,a=this.r,o=this.s,l=this.slack,h=Math.min(lf,i*.55),c=h/(h+l),u={},d=this.terrain,p=hf,x=(h+l)*c/p,g=x/Math.PI*Math.sqrt(Math.max(0,1/(c*c)-1))*.78*k(0,.7,l),m=Math.cos(this.headYaw),f=Math.sin(this.headYaw);for(let B=0;B<=e;B++){let G=B/e,tt=i*(G*.82+G*G*.18);o[B]=tt,a[B]=this.radius(tt),this.path((tt<h+l?tt*c:tt-l)*this.stretch,u),n[B*3]=u.x,n[B*3+2]=u.z}if(l>.02){let B=[],G=[];for(let tt=0;tt<=e&&o[tt]<h+l;tt++){let dt=Math.max(2,Math.round(.7*e/i)),it=Math.max(0,tt-dt),X=Math.min(e,tt+dt),q=n[it*3]-n[X*3],rt=n[it*3+2]-n[X*3+2],ot=Math.hypot(q,rt)||1,J=o[tt]/(h+l),lt=g*Math.sin(J*p*ut)*k(0,.25,J)*k(1,.75,J);lt=this.fit(tt,dt,lt),B.push(-rt/ot*lt),G.push(q/ot*lt)}B.forEach((tt,dt)=>{n[dt*3]+=tt,n[dt*3+2]+=G[dt]})}{let B=this.deep||(this.deep=new Float32Array(4096)),G=!1;for(let tt=0;tt<=e;tt++)B[tt]=k(-.15,-.5,d.groundHeight(n[tt*3],n[tt*3+2])-At),G||(G=B[tt]>0);if(this.floating=G,G){let tt=[],dt=.35+.65*k(.3,3,this.speed);for(let it=0;it<=e;it++){if(!B[it]){tt.push(0,0);continue}let X=Math.max(0,it-1)*3,q=Math.min(e,it+1)*3,rt=n[X]-n[q],ot=n[X+2]-n[q+2],J=Math.hypot(rt,ot)||1,lt=B[it]*dt*(.1+.2*o[it]/i)*k(1,4,o[it])*Math.sin(o[it]*1.25-this.stroke)*(1-this.dead),vt=this.fit(it,9,lt);tt.push(-ot/J*vt,rt/J*vt)}for(let it=0;it<=e;it++)n[it*3]+=tt[it*2],n[it*3+2]+=tt[it*2+1]}}let v=Math.min(1.5+this.girth*1.5,i*.34),_=Math.max(v,Math.min(v*2.1,i*.46)),y=B=>{let G=2;for(;G<e-3&&o[G]<B;)G++;return G},b=B=>{let G=n[B*3],tt=n[B*3+2],dt=n[(B+2)*3]-n[(B-2)*3],it=n[(B+2)*3+2]-n[(B-2)*3+2],X=Math.min(o[B],Math.hypot(G-this.pos.x,tt-this.pos.z)*1.15),q=X/(Math.hypot(dt,it)||1);return[G,tt,dt*q,it*q,X]},E=B=>{let[G,tt,dt,it,X]=b(B),q=this.pos.x,rt=this.pos.z,ot=Math.atan2(-f,-m),J=0;for(let lt=1;lt<=12;lt++){let vt=lt/12,U=oa(this.pos.x,-m*X,G,dt,vt),Ut=oa(this.pos.z,-f*X,tt,it,vt),wt=Math.atan2(Ut-rt,U-q);J=Math.max(J,Math.abs(jt(wt-ot))/Math.max(.02,Math.hypot(U-q,Ut-rt))*this.girth*.72),ot=wt,q=U,rt=Ut}return J},A=v,R=1e9;for(let B=0;B<=5;B++){let G=st(v,_,B/5),tt=E(y(G))+B*.02;if(tt<R&&(R=tt,A=G),tt<.42)break}this.reach=t&&this.reach?this.reach+at((A-this.reach)*6,-1.6,1.6)*t:A;let w=this.nk=y(at(this.reach,v,_)),S=o[w];{let[B,G,tt,dt,it]=b(w),X=1;for(let q=0;q<w;q++){let rt=o[q]/S;n[q*3]=oa(this.pos.x,-m*it,B,tt*X,rt),n[q*3+2]=oa(this.pos.z,-f*it,G,dt*X,rt)}}this.ease(l>.02?12:5),this.part(),this.ease(1),this.part();for(let B=0;B<=e;B++){let G=n[B*3],tt=n[B*3+2],dt=Math.max(0,B-1)*3,it=Math.min(e,B+1)*3,X=n[dt]-n[it],q=n[dt+2]-n[it+2],rt=Math.hypot(X,q)||1,ot=a[B]*.6/rt,J=Math.max(d.height(G,tt),d.height(G-q*ot,tt+X*ot)-a[B]*.16,d.height(G+q*ot,tt-X*ot)-a[B]*.16);if(s[B]=J+a[B]*.7,(this.bed||(this.bed=new Float32Array(4096)))[B]=s[B],this.floating){let lt=o[B],vt=k(.4,3.4,lt),U=At+st(.13*this.headLength,-a[B]*(.5+.22*lt/i+.22*this.rest),vt)+(.022+.02*vt)*Math.sin(this.time*1.7-lt*.75)-this.dead*.25*vt;this.under&&(this.sink[B]=Math.min(this.sink[B],Math.max(0,U-s[B]))),s[B]=Math.max(s[B],U-(this.under?this.sink[B]:0))}}if(this.sunk>0||this.under){let B=this.sink||(this.sink=new Float32Array(4096)),G=this.sinkS||(this.sinkS=new Float32Array(4096)),tt=this.sinkWas||(this.sinkWas=new Float32Array(4096)),dt=Math.max(0,this.odometer-(this.sunkAt??this.odometer));tt.set(B);let it=0;for(let X=0,q=0;X<=e;X++){let rt=o[X]-dt;for(;q<e-1&&G[q+1]<rt;)q++;let ot=rt<=0?this.sunk:st(tt[q],tt[q+1],at((rt-G[q])/(G[q+1]-G[q]||1))),J=this.sunk+3*k(1.5,9,o[X])*k(.2,1,this.sunk);B[X]=ot+(J-ot)*(1-Math.exp(-t*5/(1+o[X]*.5))),it=Math.max(it,B[X])}B[0]=this.sunk,G.set(o),this.under=it>.004,this.under||B.fill(0)}this.sunkAt=this.odometer;let M=this.base||(this.base=new Float32Array(e+1));if(M.set(s),this.floating&&this.overlap)this.layers(t);else{if(this.overlap)for(let B=e;B>=0;B--){let G=n[B*3],tt=n[B*3+2],dt=s[B];for(let it=B+4;it<=e;it+=2){if(o[it]-o[B]<a[B]*5+1)continue;let X=n[it*3]-G,q=n[it*3+2]-tt,rt=a[B]+a[it]+(o[B]<1.5?this.speed*.05:0),ot=X*X+q*q;if(ot<rt*rt){let J=s[it]+Math.sqrt(1-ot/(rt*rt))*(a[B]*.7+a[it]*1.02);J>dt&&(dt=J)}}s[B]=dt,B<e&&(s[B]=Math.max(s[B],s[B+1]-(o[B+1]-o[B])*.62))}this.overlap&&(s[0]=this.climb(s[0]));for(let B=1;B<=e;B++)s[B]=Math.max(s[B],s[B-1]-(o[B]-o[B-1])*.62)}let C=this.floating&&this.overlap,F=this.lifts||(this.lifts=new Float32Array(e+1)),N=this.was||(this.was=new Float32Array(e+1)),P=this.wasS||(this.wasS=new Float32Array(e+1)),D=this.odometer-(this.seen??this.odometer),O=t&&!C?1-Math.exp(-(this.dart?34:l>.05||this.under?22:12+this.speed*2)*t):1;this.seen=this.odometer;for(let B=0,G=0;B<=e;B++){let tt=o[B]-D;for(;G<e-1&&P[G+1]<tt;)G++;let dt=tt<=0||!P[e]?0:at((tt-P[G])/(P[G+1]-P[G]||1)),it=tt<=0?N[0]:st(N[G],N[G+1],dt);F[B]=it+(s[B]-M[B]-it)*O,s[B]=M[B]+F[B]}let z=this.rests||(this.rests=new Float32Array(e+1));z.set(s),N.set(F),P.set(o);{let B=this.tmp;B.set(s);for(let G=0;G<=e;G++){let tt=.42/a[G];for(let dt of[-1,1])for(let it=G+dt;it>=0&&it<=e;it+=dt){let X=Math.abs(o[it]-o[G]);if(X>1.3)break;let q=B[it]-X*X*tt;q>s[G]&&(s[G]=q)}}}this.raw.set(s);let W=this.tmp,Z=Math.round(at((.2/(i/e))**2*2,5,24));for(let B=0;B<Z;B++){W.set(s);for(let G=1;G<e;G++)s[G]=W[G-1]*.25+W[G]*.5+W[G+1]*.25}for(let B=0;B<=e;B++)s[B]=Math.max(s[B],this.raw[B]-.035);if(C)for(let B=0;B<3;B++){this.apart(),W.set(s);for(let G=1;G<e;G++)s[G]=Math.max(this.bed[G],W[G-1]*.25+W[G]*.5+W[G+1]*.25)}C&&(t&&this.calm(t),z.set(s)),(this.lay||(this.lay=new Float32Array(4096))).set(s);for(let B=0;B<=e;B++)o[B]<3.6&&(s[B]+=this.lift*(1-o[B]/3.6)**2);{let B=y(v),G=o[B],tt=s[0],dt=s[B],it=(s[B+2]-s[B-2])/(o[B+2]-o[B-2])*G,X=-Math.tan(this.pitch)*G;for(let q=1;q<B;q++){let rt=Math.max(oa(tt,X,dt,it,o[q]/G),z[q]-a[q]*.12);s[q]=C?Math.min(rt,z[q]+this.lift*(1-o[q]/3.6)**2+a[q]*.12+Math.max(0,.5-o[q])*.3):rt}}for(let B=0;B<=e;B++)n[B*3+1]=s[B];(this.layS||(this.layS=new Float32Array(4096))).set(o),this.laid=this.odometer,this.layN=e}calm(t){if(!this.known)return;let e=this.y,i=this.had,n=t*(1.6+this.speed*.6+(this.dart?9:0));for(let s=0;s<=this.rings;s++){let a=n*(1+.6*k(0,3,this.s[s]));e[s]=Math.max(this.bed[s],at(e[s],i[s]-a,i[s]+a))}}apart(t){let e=this.y,i=this.bed,n=this.deep,s=this.meets;for(let a=0;a<this.met;a+=3){let o=s[a],l=s[a+1],h=s[a+2]-(e[o]-e[l]);if(h<=0)continue;let c=t?0:Math.min(Math.max(0,e[l]-i[l])*n[l],h*(.5+.4*k(-.9,-.3,e[o]-At)));e[l]-=c,e[o]+=h-c}}layers(t){let e=this.rings,i=this.c,n=this.y,s=this.r,a=this.s,o=this.bed,l=this.deep,h=this.had||(this.had=new Float32Array(4096)),c=this.meets||(this.meets=[]),u=this.headLength,d=this.brow||(this.brow=[]),p=0;d.length=0;let x=this.layN===e,g=this.odometer-(this.laid??this.odometer);for(let v=0,_=0;v<=e;v++){let y=a[v]-g;if(!x||y<=0){h[v]=x?this.lay[0]:n[v];continue}for(;_<e-1&&this.layS[_+1]<y;)_++;h[v]=st(this.lay[_],this.lay[_+1],at((y-this.layS[_])/(this.layS[_+1]-this.layS[_]||1)))}if(x&&t){let v=1-Math.exp(-7*t);for(let _=0;_<=e;_++){let y=st(1,v,l[_]*k(.3,2,a[_]));n[_]=Math.max(o[_],st(h[_],n[_],y))}}let m=(v,_,y)=>{c[p++]=v,c[p++]=_,c[p++]=y};for(let v=0;v<=e;v+=2)for(let _=v+4;_<=e;_+=2){if(a[_]-a[v]<s[v]*5+1)continue;let y=s[v]+s[_]+.04,b=i[_*3]-i[v*3];if(b>y||b<-y)continue;let E=i[_*3+2]-i[v*3+2],A=b*b+E*E;A>=y*y||m(v,_,Math.sqrt(1-A/(y*y))*(s[v]*.74+s[_]*1.02))}{let v=0;for(;v<e&&a[v]<this.girth*5+1;)v++;let _=Math.cos(this.headYaw),y=Math.sin(this.headYaw),b=u*1.05+Math.max(this.speed*.32,this.ahead||0);for(let E=0;E<=b;E+=.12){let A=E/u,R=u*(A<.6?.3:A<1?st(.3,.14,(A-.6)/.4):.24),w=i[0]+_*E,S=i[2]+y*E;for(let M=v;M<=e;M+=2){let C=R+s[M]+.03,F=i[M*3]-w,N=i[M*3+2]-S,P=F*F+N*N;if(P>=C*C)continue;let D=Math.sqrt(1-P/(C*C))*(R*.6+s[M]+.03),O=Math.tan(at(this.pitch,-.6,.6))*Math.min(E,u);m(0,M,D-Math.max(0,E-u)*.5-O),E<=u&&d.push(E,M,D)}}}this.met=p,this.known=x;for(let v=0;v<14;v++){let _=v>7;this.apart(_);for(let y=0;y<=e;y++)n[y]=Math.max(o[y],l[y]>.5?Math.min(n[y],At+.8):n[y]);if(_||v%2){for(let y=1;y<=e;y++)n[y]=Math.max(n[y],n[y-1]-(a[y]-a[y-1])*.7);for(let y=e-1;y>=0;y--)n[y]=Math.max(n[y],n[y+1]-(a[y+1]-a[y])*.7)}else{for(let y=1;y<=e;y++)n[y]=Math.max(o[y],Math.min(n[y],n[y-1]+(a[y]-a[y-1])*.7));for(let y=e-1;y>=0;y--)n[y]=Math.max(o[y],Math.min(n[y],n[y+1]+(a[y+1]-a[y])*.7))}}let f=0;for(let v=0;v<d.length;v+=3)d[f++]=d[v],d[f++]=n[d[v+1]]+d[v+2];d.length=f}climb(t){let e=this.c,i=this.y,n=this.r,s=this.s,a=this.rings,o=this.headLength,l=Math.cos(this.headYaw),h=Math.sin(this.headYaw),c=o*1.05+Math.max(this.speed*.32,this.ahead||0),u=this.brow||(this.brow=[]);u.length=0;let d=0;for(;d<a&&s[d]<this.girth*5+1;)d++;let p=this.ahead?0:at(this.spin/Math.max(this.speed,1.5),-.7,.7),x=e[0],g=e[2],m=this.headYaw;for(let f=0;f<=c;f+=.12){f<=o?(x=e[0]+l*f,g=e[2]+h*f):(m+=p*.12,x+=Math.cos(m)*.12,g+=Math.sin(m)*.12);let v=f/o,_=o*(v<.6?.3:v<1?st(.3,.14,(v-.6)/.4):.22+Math.min(.16,(v-1)*.12)),y=-9;for(let b=d;b<=a;b+=2){let E=e[b*3]-x,A=e[b*3+2]-g,R=_+n[b]+.03,w=E*E+A*A;w<R*R&&(y=Math.max(y,Math.max(i[b],e[b*3+1]||0)+Math.sqrt(1-w/(R*R))*(_*.6+n[b]+.03)))}y<-8||(f<=o&&u.push(f,y),t=Math.max(t,y-f*(this.ahead?.1:.5)))}return t}around(t,e){let i=-1,n=t,s=this.girth*7+2.2;for(let a=0;a<=9;a++)for(let o of a?[this.swerve||1,-(this.swerve||1)]:[1]){let l=t+o*a*.22,h=this.pos.x,c=this.pos.z,u=this.travel,d=0;for(;d<e&&(u+=at(jt(l-u),-.3,.3),h+=Math.cos(u)*.6,c+=Math.sin(u)*.6,!this.touches(h,c,this.girth+.3,s));d+=.6);if(d-a*.05>i&&(i=d-a*.05,n=l,a&&(this.turned=o)),d>=e)return this.swerve=a?o:0,l}return this.swerve=this.turned,n}fit(t,e,i){let n=this.c,s=this.rings,a=at(t,e,s-e),o=(a-e)*3,l=a*3,h=(a+e)*3,c=n[l]-n[o],u=n[l+2]-n[o+2],d=n[h]-n[l],p=n[h+2]-n[l+2],x=(Math.hypot(c,u)+Math.hypot(d,p))/2||1,g=Math.abs(Math.atan2(c*p-u*d,c*d+u*p))/x,m=Math.min(Math.max(0,this.terrain.clearance(n[t*3],n[t*3+2])-this.r[t]*1.05-.04),.45/Math.max(.05,g));return m*Math.tanh(i/Math.max(m,.001))}ease(t){let e=this.rings,i=this.c,n=this.r,s=Math.max(2,Math.round(.3*e/this.length)),a=this.eased||(this.eased=new Float32Array(4096*3));for(let o=0;o<t;o++){for(let l=1;l<e;l++){let h=Math.min(s,l,e-l),c=(l-h)*3,u=l*3,d=(l+h)*3,p=i[u]-i[c],x=i[u+2]-i[c+2],g=i[d]-i[u],m=i[d+2]-i[u+2],f=Math.hypot(p,x),v=Math.hypot(g,m),_=Math.abs(Math.atan2(p*m-x*g,p*g+x*m))/((f+v)/2||1)*n[l],y=.55*k(.62,1.1,_);a[l*2]=i[u]+((i[c]+i[d])/2-i[u])*y,a[l*2+1]=i[u+2]+((i[c+2]+i[d+2])/2-i[u+2])*y}for(let l=1;l<e;l++)i[l*3]=a[l*2],i[l*3+2]=a[l*2+1]}}part(){let t=this.rings,e=this.c,i=this.r,n=this.terrain,s={};for(let a=1;a<=t;a++){let o=a*3,l=i[a]*1.03+.03-n.clearance(e[o],e[o+2]);l>0&&(n.away(e[o],e[o+2],s),e[o]+=s.x*l,e[o+2]+=s.z*l)}}touching(){let t=this.rings,e=this.c,i=this.s,n=this.r,s=this.pairs||(this.pairs=[]),a=this.beside||(this.beside=new Uint32Array(8192)),o=0;for(let l=0;l<=t;l++){a[l*2]=o;let h=e[l*3],c=e[l*3+1],u=e[l*3+2],d=n[l]*5+1,p=(n[l]+this.girth*1.1)*1.3;for(let x=0;x<=t;x+=2){let g=e[x*3]-h;if(g>p||g<-p)continue;let m=e[x*3+2]-u;if(m>p||m<-p||Math.abs(i[x]-i[l])<d)continue;let f=e[x*3+1]-c;g*g+f*f+m*m<p*p&&(s[o++]=x)}a[l*2+1]=o}}supple(t,e){let i=this.rings,n=this.c,s=this.s,a=this.r,o=this.eased,l=this.way||(this.way=new Float32Array(4096*3)),h=this.sum||(this.sum=new Float64Array(4096*3)),c=s[1]||.03,u=Math.max(1,Math.min(t-1,Math.round(.42/c))),d=1;for(;d<t&&s[d]<5;)d++;for(let g=0,m=!0;g<14&&m;g++){let f=Math.max(1,u>>g%3);m=g%3<2&&g>2?m:!1;for(let v=1;v<d;v++){let _=Math.min(f,i-v),y=v*3,b=(v+_)*3,E=0,A=0,R=0,w=v-_;for(let N=0;N<3;N++){let P=w>=0?n[w*3+N]:n[N]-e[N]*w*c,D=n[y+N]-P,O=n[b+N]-n[y+N];o[y+N]=(P+n[b+N])/2,E+=D*O,A+=D*D,R+=O*O}A=Math.sqrt(A),R=Math.sqrt(R);let S=at(E/(A*R||1),-1,1),M=.4+.22*k(2,4,s[v]),C=2*(1-S)*(4*a[v]*a[v])/((A+R)**2||1),F=C<M*M?0:.6*k(M,M*1.9,Math.sqrt(C))*k(0,.3,s[v])*k(0,1.2,s[d]-s[v]);F>0&&(m=!0);for(let N=0;N<3;N++)o[y+N]=st(n[y+N],o[y+N],F)}for(let v=3;v<d*3;v++)n[v]=o[v]}{let g={},m=this.terrain;for(let f=1;f<d;f++){let v=f*3,_=(a[f]*1.03+.02-m.clearance(n[v],n[v+2]))*k(.1,.9,s[f]);_>0&&(m.away(n[v],n[v+2],g),n[v]+=g.x*_,n[v+2]+=g.z*_)}}for(let g=1;g<d;g++){let m=Math.max(this.terrain.height(n[g*3],n[g*3+2]),-9)+a[g]*.6;n[g*3+1]<m&&(n[g*3+1]=st(n[g*3+1],m,k(.1,.8,s[g])))}for(let g=0;g<4;g++){let m=n[0],f=n[1],v=n[2];for(let _=1;_<d;_++){let y=_*3,b=.25*k(0,.25,s[_])*k(0,.8,s[d]-s[_]),E=n[y],A=n[y+1],R=n[y+2];n[y]+=(m+n[y+3]-2*E)*b,n[y+1]+=(f+n[y+4]-2*A)*b,n[y+2]+=(v+n[y+5]-2*R)*b,m=E,f=A,v=R}}let p=Math.min(i-1,t+u*2);for(let g=0;g<=p;g++){let m=Math.max(0,g-1)*3,f=(g+1)*3,v=n[m]-n[f],_=n[m+1]-n[f+1],y=n[m+2]-n[f+2],b=Math.hypot(v,_,y)||1;l[g*3]=v/b,l[g*3+1]=_/b,l[g*3+2]=y/b}for(let g=0;g<2;g++){for(let m=0;m<3;m++){let f=0;for(let v=0;v<=p;v++)f+=l[v*3+m],h[v*3+m]=f}for(let m=0;m<t;m++){let f=Math.min(u,p-m),v=m-f-1,_=k(0,.5,s[t]-s[m]),y=0;for(let b=0;b<3;b++){let E=h[(m+f)*3+b]-(v>=0?h[v*3+b]:(v+1)*e[b]);o[m*3+b]=st(l[m*3+b],E/(2*f+1),_),y+=o[m*3+b]**2}y=Math.sqrt(y)||1;for(let b=0;b<3;b++)o[m*3+b]/=y}for(let m=0;m<t*3;m++)l[m]=o[m]}let x=[e[0]-l[0],e[1]-l[1],e[2]-l[2]];for(let g=0;g<t;g++){let m=1-k(.05,1.3,s[g]),f=0;for(let v=0;v<3;v++)l[g*3+v]+=x[v]*m,f+=l[g*3+v]**2;f=Math.sqrt(f)||1;for(let v=0;v<3;v++)l[g*3+v]/=f}}skin(){let t=this.rings,e=this.c,i=this.y,n=this.r,s=this.s,a=this.terrain,o=this.headLength,l=this.head.matrix.elements,h=this.head.position,c=1-k(.2,2,this.speed),u=this.wide||(this.wide=new Float32Array(4096)),d=M=>1-k(.06*o,.06*o+.95,M),p=Math.min(16,this.length*.92),x=[l[8]/o,l[9]/o,l[10]/o],g=this.pin||(this.pin=new Float32Array(3)),m=1;for(;m<t-2&&s[m]<p;)m++;for(let M=0;M<3;M++)g[M]=h.getComponent(M)-e[M];for(let M=0;M<=m;M++){let C=1-k(0,1.9,s[M]),F=d(s[M])**3;for(let N=0;N<3;N++){let P=e[M*3+N]+g[N]*C;e[M*3+N]=st(P,h.getComponent(N)-x[N]*s[M],F)}}this.supple(m,x);for(let M=0;M<=t;M++)u[M]=st(n[M],vs.w*o,d(s[M]));this.touching();let f=this.mesh.geometry,v=f.attributes.aTouch.array,_=this.beside,y=f.attributes.position.array,b=f.attributes.normal.array,E=f.attributes.uv.array,A=this.shade.geometry.attributes.position.array,R=this.shade.geometry.attributes.color.array,w=this.section,S=mr+1;for(let M=0;M<=t;M++){let C=Math.max(0,M-1)*3,F=Math.min(t,M+1)*3,N=e[C]-e[F],P=e[C+1]-e[F+1],D=e[C+2]-e[F+2],O=Math.hypot(N,P,D)||1;N/=O,P/=O,D/=O,M<m&&(N=this.way[M*3],P=this.way[M*3+1],D=this.way[M*3+2]);let z=-D,W=0,Z=N;O=Math.hypot(z,Z)||1,z/=O,Z/=O;let B=-P*Z,G=D*-z+N*Z,tt=P*z;G<0&&(B=-B,G=-G,tt=-tt);let dt=d(s[M]);if(dt>0&&this.dead){let Dt=this.dead*.5*dt,L=Math.cos(Dt),T=Math.sin(Dt),Y=z,K=W,ht=Z;z=Y*L-B*T,W=K*L-G*T,Z=ht*L-tt*T,B=B*L+Y*T,G=G*L+K*T,tt=tt*L+ht*T}let it=Math.max(0,M-1),X=Math.min(t,M+1),q=at((u[X]-u[it])/(s[X]-s[it]||1),-.7,.7),rt=o*(s[M]<.05*o?.97:.997),ot=Math.max(0,M-4)*3,J=Math.min(t,M+4)*3,lt=jt(Math.atan2(e[ot+2]-e[M*3+2],e[ot]-e[M*3])-Math.atan2(e[M*3+2]-e[J+2],e[M*3]-e[J]))||0,vt=M>4&&M<t-4?at(lt*.16,-.09,.09):0,U=1+(.012+.014*c)*Math.sin(this.time*1.5)*k(1,3,s[M])*k(11,5,s[M])+.013*(1-c)*Math.sin(s[M]*2.6+this.odometer*1.4)*k(1.4,3,s[M]),Ut=n[M]*U,wt=e[M*3],St=e[M*3+1],gt=e[M*3+2],se=s[M]/.62,Mt=a.height(wt,gt);for(let Dt=0;Dt<S;Dt++){let L=w[Dt],T=M*S+Dt,Y=1+vt*L.x,K=L.x*Ut*Y,ht=L.y*Ut,nt=L.nx,Lt=L.ny;if(dt>0){let Ft=Dt/mr*ut,Nt=-Math.sin(Ft),ft=-Math.cos(Ft),Rt=ft<0?vs.low:vs.top;K=st(K,Nt*vs.w*rt,dt),ht=st(ht,ft*Rt*rt,dt),nt=st(nt,Nt,dt),Lt=st(Lt,ft,dt)}y[T*3]=wt+z*K+B*ht,y[T*3+1]=St+W*K+G*ht,y[T*3+2]=gt+Z*K+tt*ht,b[T*3]=z*nt+B*Lt+N*q,b[T*3+1]=W*nt+G*Lt+P*q,b[T*3+2]=Z*nt+tt*Lt+D*q,E[T*2]=Dt/mr*5,E[T*2+1]=se;let yt=.8*at(1-(y[T*3+1]-Mt)/(n[M]*.5))*at(.35-Lt*1.2);for(let Ft=_[M*2];Ft<_[M*2+1];Ft++){let Nt=this.pairs[Ft]*3,ft=Math.hypot(y[T*3]-e[Nt],(y[T*3+1]-e[Nt+1])*1.08,y[T*3+2]-e[Nt+2])-n[Nt/3];yt=Math.max(yt,at(1-ft/(n[M]*.6)))}v[T]=yt}let Ot=i[M]<At-.4,he=.62*k(1.4,.1,i[M]-n[M]-(Ot?Mt:Math.max(Mt,At)))*(Ot?.8:k(-.5,-.12,Mt))*(M&&M<t?1:0);for(let Dt=0;Dt<5;Dt++){let L=(Dt-2)*.5*(n[M]*1.75+.06),T=wt+z*L-.1*n[M],Y=gt+Z*L+.1*n[M],K=M*5+Dt;A[K*3]=T,A[K*3+1]=a.height(T,Y)+.035,A[K*3+2]=Y,R[K*4]=R[K*4+1]=R[K*4+2]=0,R[K*4+3]=Dt===0||Dt===4?0:Dt===2?he:he*.72}}for(let M of["position","normal","uv","aTouch"])f.attributes[M].needsUpdate=!0;this.shade.geometry.attributes.position.needsUpdate=this.shade.geometry.attributes.color.needsUpdate=!0}pose(t){let e=this.speed>.1?this.travel+jt(this.heading-this.travel)*.45+at(this.spin*.07,-.35,.35)+Gt(this.time*.8,21)*.09:this.travel+Gt(this.time*.32,3)*.5*(this.dead?0:1);if(this.lookAt&&(e=this.heading+at(jt(Math.atan2(this.lookAt.z-this.pos.z,this.lookAt.x-this.pos.x)-this.heading),-.9,.9)),this.headYaw=this.headYaw+jt(e-this.headYaw)*(1-Math.exp(-(this.dart?34:11)*t)),this.headSpace(this.headYaw)<0){let u=-9,d=this.headYaw;for(let p=0;p<=40;p++)for(let x of[1,-1]){let g=this.headYaw+x*p*.04,m=Math.min(0,this.headSpace(g))-Math.max(0,Math.abs(jt(g-this.travel))-1.1);m>u+1e-4&&(u=m,d=g)}this.headYaw=Ud(this.headYaw,d,13*t)}let i=this.headLength,n={x:this.pos.x+Math.cos(this.headYaw)*i*.7,z:this.pos.z+Math.sin(this.headYaw)*i*.7},s=Math.max(this.terrain.height(n.x,n.z),At-.05-this.sunk),a=this.y[0]+.035*i,o=Math.atan2(s+i*.165-a,i*.7),l=Math.atan2(this.y[0]-this.y[8],this.s[8])*.55,h=Math.max(o,this.dead?-.4:Math.max(-.32-.3*k(0,.5,this.sunk),l)-(this.sunk>0?Math.atan2(this.fall,Math.max(this.speed,2))*.75:0)-this.lift*.22+Gt(this.time*.4,9)*.05),c=h;if(this.overlap&&this.brow)for(let u=0;u<this.brow.length;u+=2)this.brow[u]>i*.2&&(c=Math.max(c,Math.min(.8,Math.atan2(this.brow[u+1]-a,this.brow[u]))));this.pitch=Tt(this.pitch,c,c>h?24:12,t),this.head.position.set(this.pos.x,a,this.pos.z),this.head.scale.setScalar(i),df.value=i,this.head.rotation.set(-this.pitch,Math.PI/2-this.headYaw,this.dead*.5,"YXZ"),this.headShade.position.set(st(this.pos.x,n.x,.5),s+.05,st(this.pos.z,n.z,.5)),this.headShade.rotation.y=-this.headYaw,this.headShade.scale.set(i*.72,1,i*.46),this.headShade.visible=a-s<.8&&s>At-.04,this.lower.rotation.x=this.lowerShell.userData.jaw.value=this.mouth*.72,this.upper.rotation.x=this.upperShell.userData.jaw.value=-this.mouth*.4,this.upperShell.userData.teeth.visible=this.lowerShell.userData.teeth.visible=this.mouth>.08,this.head.updateMatrix(),this.head.updateMatrixWorld()}flick(t){this.nextTongue-=t,this.nextTongue<-.62&&(this.nextTongue=1.1+Math.random()*2.4);let e=this.nextTongue<0&&this.mouth<.15&&!this.dead?Math.sin(at(-this.nextTongue/.62)*Math.PI):0;if(this.tongue=Math.pow(e,.6),this.tongueMesh.visible=e>.01,!this.tongueMesh.visible)return;let i=this.tongueMesh.geometry.attributes.position,n=14,s=.56*this.tongue,a=Math.sin(this.time*34)*.55;for(let o=0;o<2;o++)for(let l=0;l<n;l++){let h=l/(n-1),c=Math.max(0,h-.58)/.42,u=(o?1:-1)*c*c*.1,d=.9+h*s,p=-.012+a*h*h*s*.8,x=st(.017,.004,h);for(let g=0;g<2;g++)i.setXYZ((o*n+l)*2+g,u+(g?x:-x),p,d)}i.needsUpdate=!0}};var pf=[{name:"low",dpr:.8,shadow:1024,grass:.34,plants:.55,reach:.72,rings:190,motes:60},{name:"medium",dpr:1.15,shadow:1536,grass:.62,plants:.8,reach:.86,rings:240,motes:140},{name:"high",dpr:1.7,shadow:2048,grass:1,plants:1,reach:1,rings:300,motes:240}];function Rv(r){let t=document.createElement("canvas"),e=t.getContext("2d"),i=Ae(8);t.width=512,t.height=256;let n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#8fae86"),n.addColorStop(.35,"#4e6b45"),n.addColorStop(.52,"#26361f"),n.addColorStop(1,"#17130b"),e.fillStyle=n,e.fillRect(0,0,512,256);for(let l=0;l<420;l++){let h=Math.pow(i(),1.2)*130,c=i.range(3,15);e.fillStyle=i()<.36?`rgba(240,250,220,${i.range(.3,.95)})`:`rgba(18,38,12,${i.range(.3,.7)})`,e.beginPath(),e.ellipse(i()*512,h,c,c*.6,i()*3,0,ut),e.fill()}let s=new hi(t);s.mapping=js,s.colorSpace=Oe;let a=new ir(r),o=a.fromEquirectangular(s).texture;return s.dispose(),a.dispose(),o}var Lc=class{constructor(t,e=12){let i=document.createElement("canvas"),n=i.getContext("2d");i.width=i.height=128;let s=(x,g)=>{n.beginPath(),x(),n.closePath(),n.fillStyle="#0b0c12",n.fill(),n.save(),n.clip();let m=n.createRadialGradient(10,62,4,30,62,g);m.addColorStop(0,"#0d3f9e"),m.addColorStop(.45,"#1f7df2"),m.addColorStop(.72,"#46b4ff"),m.addColorStop(.86,"#0c1c44"),m.addColorStop(1,"#08090d"),n.fillStyle=m,n.fillRect(0,0,128,128),n.strokeStyle="rgba(6,14,40,.5)",n.lineWidth=1.4;for(let f=-4;f<6;f++)n.beginPath(),n.moveTo(4,62),n.lineTo(124,62+f*20),n.stroke();n.restore()};s(()=>{n.moveTo(2,62),n.bezierCurveTo(30,6,96,-4,122,12),n.bezierCurveTo(124,40,84,66,2,68)},108),s(()=>{n.moveTo(2,62),n.bezierCurveTo(60,60,104,66,96,98),n.bezierCurveTo(74,128,26,118,2,70)},88);let a=new hi(i);a.colorSpace=Oe;let o=new Vt,l=[],h=[],c=[];for(let x of[-1,1]){let g=l.length/3;l.push(0,0,.5,x,0,.5,0,0,-.5,x,0,-.5),h.push(0,1,1,1,0,0,1,0),c.push(g,g+2,g+1,g+1,g+2,g+3)}o.setAttribute("position",new _t(l,3)),o.setAttribute("uv",new _t(h,2)),o.setIndex(c),o.computeVertexNormals();let u=new Float32Array(e);o.setAttribute("aFlap",new bi(u,1).setUsage(Ci)),this.phase=u;let d=ue(new de({map:a,side:ce,alphaTest:.5,roughness:.3,emissive:666214,emissiveMap:a,emissiveIntensity:.9}),{tag:"butterfly",vertexHead:"attribute float aFlap;",vertex:"transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);"});this.mesh=new ti(o,d,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=d.userData.depth,t.add(this.mesh);let p=Ae(6);this.list=Array.from({length:e},()=>({a:p()*ut,x:p.range(-22,22),z:p.range(-14,14),y:p.range(1,2.6),t:p()*50,flap:0}))}update(t,e,i){let n=new De,s=1-k(.1,.7,this.rest||0);n.rotation.order="YXZ",this.list.forEach((a,o)=>{a.t+=t;let l=k(.2,.7,Gt(a.t*.6,o));a.flap+=t*st(19,3,l),this.phase[o]=st(Math.sin(a.flap)*1.15+.3,.32,l*.8),a.a+=Gt(a.t*.55,o*7)*t*3.4;let h=Math.hypot(a.x-e.x,a.z-e.z);h>15&&(a.a+=Math.sin(Math.atan2(e.z-a.z,e.x-a.x)-a.a)*t*2.4),h>36&&(a.x=e.x+Math.cos(o*2.4)*24,a.z=e.z+Math.sin(o*2.4)*24),a.x+=Math.cos(a.a)*t*2.1,a.z+=Math.sin(a.a)*t*2.1;let c=Math.max(i.groundHeight(a.x,a.z),At)+1.5+Gt(a.t*.4,o*3)*1.2+Math.sin(a.flap)*.05;a.y=Tt(a.y,c,3,t),n.position.set(a.x,a.y,a.z),n.rotation.set(-.2,Math.PI/2-a.a,0),n.scale.setScalar(Math.max(1e-4,(.28+o%4*.04)*s)),n.updateMatrix(),this.mesh.setMatrixAt(o,n.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.geometry.attributes.aFlap.needsUpdate=!0}},Uc=class{constructor(t,{material:e,shapes:i}){this.sets=[0,3].map(n=>{let s=new ti(i[n],ue(new tn({map:e.map,side:ce,alphaTest:.4}),{tag:"drift",color:"diffuseColor.rgb *= vec3(1.2, 1.2, .95);"}),11);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,t.add(s),s}),this.list=Array.from({length:22},(n,s)=>({state:"wait",t:s*.8,i:s})),this.o=new De,this.o.rotation.order="YXZ"}update(t,e,i,n){let s=this.o;for(let a of this.list){a.t-=t;let o=1;if(a.state==="wait"){if(a.t<=0){let l=Math.random()*ut,h=2+Math.sqrt(Math.random())*13;a.x=e.x+Math.cos(l)*h,a.z=e.z+Math.sin(l)*h,a.y=7+Math.random()*3,a.a=Math.random()*ut,a.p=Math.random()*ut,a.size=.26+Math.random()*.24,a.rate=2.1+Math.random()*.9,a.state="fall",a.born=0}o=0}else if(a.state==="fall"){a.p+=t*a.rate,a.born+=t,o=k(0,.5,a.born);let l=Math.cos(a.p);a.x+=(Math.cos(a.a)*l*1.25+.28)*t,a.z+=(Math.sin(a.a)*l*1.25+.19)*t,a.y-=(.55+.75*l*l)*t,a.a+=t*.35,a.tip=Math.sin(a.p)*.75;let h=i.height(a.x,a.z),c=h<At-.03,u=Math.max(h,At)+.03;a.y<=u&&(a.y=u,a.state=c?"float":"rest",a.t=14+Math.random()*12,c&&n.ripple(a.x,a.z,.22))}else{if(a.tip=Tt(a.tip,0,5,t),o=k(0,1.5,a.t),a.state==="float"&&Re(a.x,a.z)<1)a.a+=t*.05,a.y=At+.02;else if(a.state==="float"){let l=a.x-ui(a.z);a.z+=.42*t,a.x=ui(a.z)+l*(1-t*.05)+Math.sin(a.p+=t)*.03*t,a.a+=t*.22,a.y=At+.025+Math.sin(a.p*1.7)*.008,i.height(a.x,a.z)>At&&(a.state="rest")}a.t<=0&&(a.state="wait",a.t=Math.random()*5)}o&&(s.position.set(a.x,a.y,a.z),s.rotation.set(a.tip||0,-a.a,(a.tip||0)*.4)),s.scale.setScalar(Math.max(1e-4,o*(a.size||0))),s.updateMatrix(),this.sets[a.i%2].setMatrixAt(a.i>>1,s.matrix)}for(let a of this.sets)a.instanceMatrix.needsUpdate=!0}},Fc=class{constructor(t){let e=new qs(.92,1,1,40,1,!0);e.translate(0,.5,0),this.uniforms={uShow:{value:0},uTime:ne.uTime},this.mesh=new Qt(e,new Le({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:ce,blending:Xi,vertexShader:"varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.show=0,t.add(this.mesh)}update(t,e,i){let n=ne.uCover.value;e&&(this.mesh.position.set(e.x,i.groundHeight(e.x,e.z)-.1,e.z),this.mesh.scale.set(e.r,11,e.r),n.x=e.x,n.y=e.z,n.z=e.r),this.show=Tt(this.show,e?e.level:0,5,t),this.show<.01&&(this.show=0),n.w=this.show,this.uniforms.uShow.value=this.show*(.8+.2*Math.sin(ne.uTime.value*4.2)),this.mesh.visible=this.show>0}};function Cv(r){let e=Ae(14),i=new Float32Array(720);for(let c=0;c<240;c++)i[c*3]=e()*26,i[c*3+1]=e.range(.2,7),i[c*3+2]=e()*26;let n=new Vt;n.setAttribute("position",new te(i,3));let s={uTime:ne.uTime,uGobo:ne.uGobo,uSun:ne.uSun,uAt:{value:new H},uScale:{value:1},uShow:{value:1},uTint:{value:new Yt(1,.95,.7)}},a=new qi(n,new Le({uniforms:s,transparent:!0,depthWrite:!1,blending:Xi,vertexShader:`uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,fragmentShader:"varying float vA; uniform float uShow; uniform vec3 uTint; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(uTint * min(uShow, 1.) * vA * smoothstep(.5, .05, d) * .55, 1.); }"}));a.frustumCulled=!1,r.add(a);let o=new ei(1,1),l=new ti(o,new Le({uniforms:s,transparent:!0,depthWrite:!1,side:ce,blending:Xi,vertexShader:`uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:"uniform float uTime, uShow; uniform vec3 uTint; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(uTint * a * .085 * uShow, 1.); }"}),40),h=new qt;for(let c=0;c<40;c++)h.makeScale(e.range(.8,2.8),1,1),h.setPosition(e.range(-50,50),0,e.range(-50,50)),l.setMatrixAt(c,h);return l.frustumCulled=!1,l.renderOrder=4,r.add(l),{motes:a,shafts:l,at:s.uAt.value,scale:s.uScale,show:s.uShow,tint:s.uTint.value}}var Pl=class{constructor(t,e){this.renderer=new rl({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=go,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wr,this.scene=new Lr,this.scene.background=new Yt(4875334),this.scene.fog=new Dr(4875334,.02),this.camera=new oi(46,1,.3,170),this.focus=new H,this.tier=e,this.quality=pf[e],this.time=0}async load(t,e){let{scene:i,renderer:n}=this;ne.uGobo.value=Fd();let s=!0,a=()=>{s&&!xs.warm(this.tier>1,12)&&setTimeout(a,4)};setTimeout(a);try{this.assets=await Wd(t,e)}finally{s=!1}let{tex:o}=this.assets;i.environment=Rv(n),i.environmentIntensity=.62,this.sun=new Gr(16770996,5.4),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,i.add(this.sun,this.sun.target);let l=new Hr(12179124,4867110,2.3);i.add(l),this.weather=new vl(i,this.sun,l),this.terrain=new cl,this.trail=new ll;let h=kd(this.terrain,o);i.add(h,Hd(this.terrain,o)),this.ring=Vd(this.terrain,o),i.add(this.ring),this.flora=new xl(i,this.terrain,this.assets),this.water=new dl(i),this.pool=new ml(i,this.terrain,this.assets,this.water),this.python=new Il(i,this.terrain,this.trail),this.butterflies=new Lc(i),this.air=Cv(i),this.drift=new Uc(i,this.flora.litter),this.beacon=new Fc(i),this.shelter=null,this.setTier(this.tier,!0)}warm(t){return xs.warm(this.tier>1,t)}setTier(t,e){if(t=at(t,0,2),t===this.tier&&!e)return;this.tier=this.scene.userData.tier=t;let i=this.quality=pf[t];this.flora&&(this.flora.x=1e9),this.sun.shadow.mapSize.set(i.shadow,i.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.python.build(i.rings),this.weather.tier(t),this.pool.tier(t),this.air.motes.geometry.setDrawRange(0,i.motes),this.flora.x=1e9,this.resize()}resize(t=this.w,e=this.h){!t||!e||(this.w=t,this.h=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.dpr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.air.scale.value=this.renderer.domElement.height*.05,this.water.scale.value=this.renderer.domElement.height*1.2,this.weather.scale.value=this.renderer.domElement.height*.05,this.weather.uniforms.uPixel.value=1.1/this.renderer.domElement.height)}light(t,e,i){let n=this.sun,s=n.shadow.camera;s.right!==i&&(s.left=s.bottom=-i,s.right=s.top=i,s.near=1,s.far=90,s.updateProjectionMatrix());let a=i*2/this.quality.shadow,o=Jr,l=new H(0,0,1).cross(o).normalize(),h=o.clone().cross(l),c=new H(t,0,e),u=Math.round(c.dot(l)/a)*a,d=Math.round(c.dot(h)/a)*a;n.target.position.copy(l).multiplyScalar(u).addScaledVector(h,d),n.position.copy(n.target.position).addScaledVector(o,48),n.shadow.camera.up.copy(h)}update(t,e,i){this.time+=t,ne.uTime.value=this.time,this.focus.copy(e);let n=this.weather,s=n.now;n.update(t,e,!this.center),this.air.show.value=s.shafts,this.air.tint.setRGB(.98,.93,.65).lerp(s.sun,.45),this.butterflies.rest=Math.max(s.rain,s.dusk),this.trail.update(t),this.water.update(t,this.python,this.terrain,this.guest),this.butterflies.update(t,e,this.terrain),this.drift.update(t,e,this.terrain,this.water),this.beacon.update(t,this.shelter,this.terrain),this.pool.update(t,this.python,this.camera),this.air.at.copy(e),this.light(e.x,e.z,i),this.camera.updateMatrixWorld(),this.flora.update(e.x,e.z,this.quality,this.camera)}render(){this.camera.updateMatrixWorld(),ne.uFocus.value.copy(this.focus).applyMatrix4(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.camera)}};var Dl=9;function Iv(){let r=[],t=[],e=[],s=u=>Math.pow(Math.sin(Math.PI*Math.pow(u,.72)),.8),a=(u,d)=>(r.push(...u),t.push(...d),r.length/3-1);for(let u=0;u<=18;u++){let d=u/18,p=.5-d*.78,x=Math.max(.004,.165*s(d*.93)+.028*k(.55,1,d)),g=Math.max(.004,.082*s(d*.96)+.008*k(.6,1,d));for(let m=0;m<=12;m++){let f=m/12*ut,v=Math.cos(f),_=Math.sin(f),y=.9+.1*Math.sin(d*60+m%2*3),b=k(.15,.85,v),E=k(-.1,-.9,v),A=[st(.62,.16,b),st(.58,.2,b),st(.36,.08,b)].map((w,S)=>st(w,[.86,.84,.74][S],E)*y),R=Math.max(k(.045,.02,Math.abs(d-.27)),k(.05,.02,Math.abs(d-.6))*.9,k(.04,.015,Math.abs(d-.93))*.7)*(1-E*.7);A=A.map(w=>w*(1-.84*R)),a([_*g,v*x+.006*Math.sin(d*3),p],A)}}for(let u=0;u<18;u++)for(let d=0;d<12;d++){let p=u*13+d;e.push(p,p+1,p+12+1,p+1,p+12+2,p+12+1)}let o=(u,d,p)=>{let x=u.map(([g,m,f],v)=>a([g,m,f],v===0?d:p));for(let g=1;g<x.length-1;g++)e.push(x[0],x[g],x[g+1])},l=[.62,.15,.06],h=[.86,.42,.16];o([[0,0,-.24],[0,.16,-.5],[0,.1,-.43],[0,0,-.36],[0,-.1,-.43],[0,-.16,-.5]],l,h),o([[0,.13,.03],[0,.14,.12],[0,.27,-.02],[0,.2,-.09],[0,.12,-.12]],l,h),o([[0,-.1,-.08],[0,-.13,-.01],[0,-.23,-.11],[0,-.15,-.17],[0,-.08,-.18]],l,h);for(let u of[-1,1])o([[u*.07,-.05,.2],[u*.11,-.04,.16],[u*.155,-.1,.08],[u*.1,-.11,.09]],l,h),o([[u*.03,-.13,.06],[u*.05,-.15,.05],[u*.06,-.22,-.04],[u*.03,-.17,-.02]],l,h);for(let u of[-1,1])for(let[d,p,x]of[[.03,.052,[.92,.72,.22]],[.018,.0555,[.01,.01,.01]]]){let g=a([u*(p+.004),.035,.385],x),m=r.length/3;for(let f=0;f<=10;f++)a([u*(p-.01),.035+Math.sin(f/10*ut)*d,.385+Math.cos(f/10*ut)*d],x);for(let f=0;f<10;f++)e.push(g,m+f,m+f+1)}let c=new Vt;return c.setAttribute("position",new _t(r,3)),c.setAttribute("color",new _t(t,3)),c.setIndex(e),c.computeVertexNormals(),c}var Ll,Ul=class{constructor(t,e){this.scene=t,this.terrain=e,Ll||(Ll={g:Iv(),m:ue(new de({vertexColors:!0,side:ce,roughness:.34,metalness:.15}),{tag:"fish",vertexHead:"attribute vec3 aSwim;",vertex:"float back = .5 - transformed.z; transformed.x += (sin(aSwim.x - back * 4.6) * aSwim.y * (.12 + back * back * 1.15) + aSwim.z * back * back) * .5;"})});let i=Ll.g.clone();this.swim=new bi(new Float32Array(Dl*3),3).setUsage(Ci),i.setAttribute("aSwim",this.swim),this.mesh=new ti(i,Ll.m,Dl),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh),this.o=new De,this.o.rotation.order="YXZ",this.t=0,this.fish=Array.from({length:Dl},(n,s)=>{let a={kind:"fish",i:s,size:.5+s*.37%1*.2,phase:s*2,away:0,remove:()=>{a.gone=!0,a.away=14+Math.random()*8}};return this.settle(a),a})}settle(t,e){for(let i=0;i<30;i++){let n=Math.random()*ut,s=Math.sqrt(Math.random())*(It.r-2.2);if(t.x=It.x+Math.cos(n)*s,t.z=It.z+Math.sin(n)*s,!e||Math.hypot(t.x-e.x,t.z-e.z)>5)break}t.gone=!1,t.away=0,t.yaw=Math.random()*ut,t.pitch=t.bend=t.fear=0,t.speed=.5,t.y=At-st(.6,1.2,Math.random())}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.dispose()}update(t,e,i){let n=e,s=Math.hypot(n.x-It.x,n.z-It.z);if(this.mesh.visible=s<48,s>48)return;this.t+=t;let a=this.o,o=this.t;for(let l of this.fish){if(l.gone){l.away-=t,l.away<=0&&s>4&&this.settle(l,e),a.scale.setScalar(0),a.updateMatrix(),this.mesh.setMatrixAt(l.i,a.matrix);continue}n=i&&Math.hypot(l.x-i.x,l.z-i.z,l.y-i.y)-i.noise*2<Math.hypot(l.x-e.x,l.z-e.z,l.y-e.y)-e.noise*2?i:e;let h=l.x-n.x,c=l.z-n.z,u=Math.hypot(h,c,(l.y-n.y)*1.4),d=1.7+n.noise*2.9;l.fear=u<d?Math.min(1,l.fear+t*5):Math.max(0,l.fear-t*.7);let p=Re(l.x+Math.cos(l.yaw)*.7,l.z+Math.sin(l.yaw)*.7),x=this.fish[(l.i+3)%Dl],g=l.yaw+Gt(o*.32+l.i*7.7,l.i*3.1)*1.5;!x.gone&&l.i%3&&(g+=at(jt(Math.atan2(x.z-l.z,x.x-l.x)-l.yaw),-.6,.6)*k(1.2,3,Math.hypot(x.x-l.x,x.z-l.z))*.7),l.fear>.2&&(g=Math.atan2(c,h)+Gt(o*1.3,l.i*5)*.9);let m=Math.atan2(It.z-l.z,It.x-l.x);p>-1.9&&(g+=jt(m+(l.i%2?.9:-.9)-g)*k(-1.9,-1.1,p));let f=at(jt(g-l.yaw)*3,-1,1)*(1.5+l.fear*5.5);l.yaw=jt(l.yaw+f*t),l.bend=Tt(l.bend,at(-f*.13,-.5,.5),9,t);let v=.45+.55*k(-.2,.4,Gt(o*.7,l.i*9));l.speed=Tt(l.speed,l.fear>.2?4.1:.55*v+.12,l.fear>.2?9:2,t),l.x+=Math.cos(l.yaw)*l.speed*t,l.z+=Math.sin(l.yaw)*l.speed*t;let _=Re(l.x,l.z)+.95;_>0&&(l.x+=Math.cos(m)*_,l.z+=Math.sin(m)*_);let y=this.terrain.groundHeight(l.x,l.z),b=at(st(y+.45,At-.35,.5+.5*Gt(o*.13+l.i*4,l.i)),y+.28,At-.22),E=l.y;l.y=Tt(l.y,b,1.1,t),l.pitch=Tt(l.pitch,at((l.y-E)/Math.max(t,.001)*.8,-.5,.5),4,t),l.phase+=(4+l.speed*9)*t,this.swim.setXYZ(l.i,l.phase,.16+.13*k(.3,2.5,l.speed),l.bend),a.position.set(l.x,l.y,l.z),a.rotation.set(-l.pitch,Math.PI/2-l.yaw,l.bend*.3),a.scale.setScalar(l.size),a.updateMatrix(),this.mesh.setMatrixAt(l.i,a.matrix)}this.mesh.instanceMatrix.needsUpdate=this.swim.needsUpdate=!0}};var la=At-.36,Pv=60,mf=2.4,Dv=14,ha=12,gf=new Fn,Lv=new qt,xf=new Qe,Fl=class{constructor(t,e,i){fa(this,"near",(t,e)=>{if(this.solid<.02)return 9;let i=this.croc,n=i.p;if(Math.abs(t-i.x)>6||Math.abs(e-i.z)>6)return 9;let s=9,a=this.biting?2:0;for(let o=a;o<n.length-1;o++){let l=n[o],h=n[o+1],c=h.x-l.x,u=h.z-l.z,d=at(((t-l.x)*c+(e-l.z)*u)/(c*c+u*u+1e-6)),p=Math.hypot(t-l.x-c*d,e-l.z-u*d)-st(i.r[o],i.r[o+1],d)*1.05;p<s&&(s=p)}return Math.min(9,s+(1-this.solid)*1.4)});this.world=t,this.terrain=t.terrain,this.sound=e,this.tell=i,this.croc=new xs(t.scene,t.terrain,t.tier>1),this.state="away",this.t=0,this.time=0,this.aware=0,this.cool=0,this.solid=0,this.bank=this.site(),this.sun=45+Math.random()*25,this.side=1,this.terrain.guest=this.near,t.guest=this.croc,t.renderer.compileAsync?.(this.croc.group,t.camera,t.scene)?.catch?.(()=>{})}dispose(){this.terrain.guest=this.world.guest=null,this.croc.dispose()}site(){let t=this.terrain,e=(a,o)=>{let l=It.r;for(let h=0;h<8;h++)l+=(o-Re(It.x+Math.cos(a)*l,It.z+Math.sin(a)*l))*.8;return[It.x+Math.cos(a)*l,It.z+Math.sin(a)*l]},i=null,n=-1e9,s=[[-1.15,-2.7],[-.9,-1.5],[-.66,-.3],[-.42,.75],[-.18,1.45],[.06,1.65],[.3,1.45],[.54,.7],[.78,-.4],[1.02,-1.7],[1.2,-2.8]];for(let a=0;a<48;a++)for(let o of[1,-1]){let l=a/48*ut,h=s.map(([p,x])=>e(l+p*o,x)),c=9,u=0;for(let p=0;p<h.length;p++){let x=h[p],g=h[Math.min(p+1,h.length-1)];for(let m=0;m<3;m++){let f=st(x[0],g[0],m/3),v=st(x[1],g[1],m/3);c=Math.min(c,t.still(f,v),rn(f,v)+.2),p>2&&p<7&&(u=Math.max(u,Math.abs(t.height(f,v)-t.height(h[5][0],h[5][1]))))}}let d=Math.min(c,1.2)-u*.8;d>n&&(n=d,i={lane:h,stop:5,room:c,steep:u})}return i.room>.62?i:null}get biting(){return this.state==="lunge"||this.state==="hold"}get angry(){return this.state==="stalk"||this.state==="lunge"}get asleep(){return this.state==="away"||this.state==="bask"||this.state==="haul"||this.cool>9}seen(t,e,i,n=3){let s=this.world.camera;return gf.setFromProjectionMatrix(Lv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),gf.intersectsSphere(xf.set(xf.center.set(t,e,i),n))}go(t,e=0){this.state=t,this.t=0,this.long=e,this.step=0}body(t,e,i,n=1){let s=this.world.python,a=s.c,o=9,l=-1;for(let h=0;h<=s.rings;h+=2){let c=Math.hypot(a[h*3]-t,a[h*3+2]-e)-s.r[h];c<o&&Math.abs(a[h*3+1]-i)<n&&(o=c,l=h)}return this.at=l,o}swim(t,e,i,n,s=-2.1){let a=this.croc,o=i,l=Re(a.x,a.z),h=Math.atan2(It.z-a.z,It.x-a.x);if(l>s-1.4&&Math.cos(e-h)<.2&&(e=jt(h+at(jt(e-h),-1.2,1.2)*(1-k(s-1.4,s,l)*.6))),!this.biting){let u=a.head,d=a.yaws[0],p=Math.min(this.body(u.x+Math.cos(d)*.5,u.z+Math.sin(d)*.5,u.y),this.body(u.x+Math.cos(d)*1.3,u.z+Math.sin(d)*1.3,u.y)+.2);p<.7&&(o*=k(.05,.7,p),!this.angry&&p<.3&&(o=-.35,e=a.yaw+this.side*.8))}let c=at(jt(e-a.yaw)*2.2,-1,1)*n;a.turn=Tt(a.turn,c,4,t),a.speed=Tt(a.speed,o*(1-.55*k(.5,2,Math.abs(jt(e-a.yaw)))),o>a.speed?this.state==="lunge"?9:1.4:2.2,t),a.stand=0,l>s&&!this.biting&&(a.x+=Math.cos(h)*Math.min(l-s,t*.9),a.z+=Math.sin(h)*Math.min(l-s,t*.9))}follow(t,e,i){let n=this.bank.lane,s=this.croc,a=n[Math.min(this.step,n.length-1)],o=Math.hypot(a[0]-s.x,a[1]-s.z);o<.75&&this.step<e&&this.step++;let l=Math.atan2(a[1]-s.z,a[0]-s.x),h=jt(l-s.yaw),c=s.head,u=s.yaws[0],d=Math.sign(h),p=-Math.sin(s.yaw)*d,x=Math.cos(s.yaw)*d,g=k(.1,.8,this.body(c.x+Math.cos(u)*.7,c.z+Math.sin(u)*.7,c.y)),m=9;for(let _ of[0,1,2]){let y=s.p[_],b=s.r[_]+.25;m=Math.min(m,this.body(y.x+p*b,y.z+x*b,y.y)-.05)}for(let _ of[4,6,8,10]){let y=s.p[_],b=s.r[_]+.2;m=Math.min(m,this.body(y.x-p*b,y.z-x*b,y.y)-.05)}this.shut=Math.min(g,k(0,.4,m));let f=9;for(let _ of[1,2,3,4])f=Math.min(f,this.body(s.p[_].x,s.p[_].z,s.p[_].y)-s.r[_]);let v=g<.2&&this.body(s.p[ha].x-Math.cos(s.yaws[ha-1])*.4,s.p[ha].z-Math.sin(s.yaws[ha-1])*.4,s.p[ha].y)>.3;return s.turn=Tt(s.turn,at(h*1.8,-.75,.75)*(.25+.75*g)*k(0,.4,m),9,t),s.speed=Tt(s.speed,v?-.35:i*g*k(-.12,.12,f)*(1-.7*k(.6,1.6,Math.abs(h))),4,t),this.step>=e&&o<.75}update(t,e,i){let n=this.croc,s=this.terrain,a=this.world.python,o=a.pos;this.time+=t,this.t+=t,this.cool=Math.max(0,this.cool-t);let l=Math.hypot(o.x-It.x,o.z-It.z);if(this.state==="away"){this.solid=0,this.time>Pv&&!i&&l>It.r+3&&(l>36||!this.seen(It.x,At,It.z,It.r+1))&&this.arrive();return}n.group.visible=Math.hypot(n.x-this.world.camera.position.x,n.z-this.world.camera.position.z)<46;let h=n.head,c=o.x-h.x,u=o.z-h.z,d=Math.hypot(c,u),p=Re(o.x,o.z)<-.35,x=a.y[0],g=this.state==="bask"||this.state==="haul"?.45:1;p&&!i&&this.cool<=0&&!this.biting?this.aware=at(this.aware+t*g*(e.noise>.37?e.noise*.36*(1.25-Math.min(1,d/12)):-.12)):this.state!=="stalk"&&(this.aware=Math.max(0,this.aware-t*.25)),!this.met&&n.group.visible&&l<17&&this.seen(n.x,n.p[3].y,n.z,1)&&(this.met=!0,this.tell("croc","seen"));let m=this.state==="float"||this.state==="sink",f=0,v=0,_=0,y=la;if(n.shake=0,n.thrash=0,m)if(this.aware>=1)this.stalk();else{let A=this.state==="sink",R=Math.max(0,Gt(this.time*.09,4)-.42)*3.2;if(this.t<.1||(this.hop-=t)<=0){this.hop=7+Math.random()*6;let M=Math.random()*ut,C=Math.random()*2.4;this.x=It.x+Math.cos(M)*C,this.z=It.z+Math.sin(M)*C}let w=Math.atan2(this.z-n.z,this.x-n.x),S=Math.hypot(this.x-n.x,this.z-n.z)<.9;this.swim(t,S?n.yaw:w,S?0:A?.5:.35+R*.5,.55),y=A?s.groundHeight(n.x,n.z)+.1:la,this.aware>.35&&(f=at(jt(Math.atan2(u,c)-n.yaw),-.6,.6)*k(.35,.8,this.aware)),A&&this.t>.5&&Math.random()<t*.5&&this.world.pool.bubble(h.x,h.y+.1,h.z,.02+Math.random()*.03),this.t>this.long&&(!A&&this.time>this.sun&&this.bank&&!p&&this.free()?this.go("haul"):this.go(A?"float":"sink",A?16+Math.random()*12:10+Math.random()*8))}else if(this.state==="haul")n.stand=k(.1,.5,n.p[2].y-(At-.1)),this.aware>=1&&this.step<3?this.stalk():this.follow(t,this.bank.stop,this.step>2?.85:.8)?this.go("bask",36+Math.random()*22):this.t>45&&(this.sun=this.time+40,this.go("leave"));else if(this.state==="bask"){n.speed=Tt(n.speed,0,4,t),n.turn=Tt(n.turn,0,4,t),n.stand=0;let A=jt(Math.atan2(u,c)-n.yaw),R=d<5.2+a.headLength&&!i;_=k(8,11,this.t)*(.5+.1*Math.sin(this.time*.7)),v=_,R?(this.hiss||(this.hiss=.01,this.sound.hiss(h.x,h.z),this.tell("croc","hiss")),this.hiss+=t,f=at(A,-.85,.85),v=.6,_=.75,this.hiss>1.1&&d<1.9+a.headLength*.5&&Math.abs(A)<1&&this.cool<=0&&(this.go("snap"),this.aim=A,this.sound.snap(h.x,h.z,1))):this.hiss&&(this.hiss+=t,d>9&&(this.hiss=0,this.t>12&&(this.t=this.long))),(this.t>this.long||this.aware>=1)&&this.go("leave")}else if(this.state==="snap"){let A=this.t;f=at(this.aim,-.9,.9),v=.3,_=A<.16?1:0,n.speed=Tt(n.speed,A<.22?2.2:0,14,t),A>.12&&A<.3&&!this.done&&this.touch(.42)&&(this.done=!0,this.bite(28)),A>.55&&(this.done=!1,this.cool=7,this.go("leave"))}else if(this.state==="leave"){let A=this.bank.lane;if(!this.step){let R=1e9;A.forEach((w,S)=>{let M=Math.hypot(w[0]-n.x,w[1]-n.z);M<R&&S<A.length-1&&(R=M,this.step=S+1)})}n.stand=k(.1,.5,n.p[2].y-(At-.1)),(this.follow(t,A.length-1,1.15)||this.t>30&&this.shut>.9)&&(this.hiss=0,this.sun=this.time+60+Math.random()*40,this.go("float",14+Math.random()*10)),this.aware>=1&&Re(n.x,n.z)<-1.6&&this.stalk()}else if(this.state==="stalk"){let A=Math.atan2(u,c),R=Math.abs(jt(A-n.yaw));if(this.swim(t,A,R<.9?st(.35,1.3,k(0,mf,this.t))*k(1.6,3,d):0,1.05,-1.5),f=at(jt(A-n.yaw),-.6,.6),y=at(x+.05,s.groundHeight(n.x,n.z)+.2,la+.05),n.thrash=.3,(this.ring=(this.ring||0)-t)<0){this.ring=.34;for(let w of[1,3])n.p[w].y>At-.7&&this.world.water.ripple(n.p[w].x+(Math.random()-.5)*.6,n.p[w].z+(Math.random()-.5)*.6,.9);for(let w=0;w<3;w++)this.world.pool.bubble(h.x+(Math.random()-.5)*.3,h.y+.1,h.z+(Math.random()-.5)*.3,.02+Math.random()*.04)}!p||i?this.calm(i?"end":"lost",6):this.t>mf&&R<.3&&d<6.6?(this.go("lunge"),this.sound.lunge(h.x,h.z),h.y>At-.8&&this.world.water.splash(h.x,h.z,1.1,n.yaw)):this.t>9&&this.calm("lost",5)}else if(this.state==="lunge"){let A=at(d/12,0,.45),R=Math.atan2(u+Math.sin(a.heading)*a.speed*A*.6,c+Math.cos(a.heading)*a.speed*A*.6);this.swim(t,R,9.4,1.25,-1.3),n.speed=Math.max(n.speed,1),f=at(jt(R-n.yaw),-.4,.4),y=at(x,s.groundHeight(n.x,n.z)+.2,la+.15),_=k(0,.16,this.t),n.thrash=1;let w=Re(n.x,n.z)+1.1;if(w>0){let S=Math.atan2(It.z-n.z,It.x-n.x);n.x+=Math.cos(S)*w,n.z+=Math.sin(S)*w}!i&&this.touch(.34)?(this.bite(this.at<a.rings*.45?45:25),this.go("hold")):(this.t>.78||Re(o.x,o.z)>.5)&&(this.sound.snap(h.x,h.z,.7),this.calm(i?"end":"missed",8))}else this.state==="hold"&&(n.speed=Tt(n.speed,0,9,t),n.turn=Tt(n.turn,0,6,t),n.shake=k(.7,.3,this.t),_=.22,y=n.level[0],a.speed*=Math.exp(-4*t),this.t>.7&&(this.side=Math.random()<.5?1:-1,this.go("sink",11),this.x=It.x*2-o.x,this.z=It.z*2-o.z,this.hop=9,this.t=.2,this.cool=Dv,this.aware=0));n.look=Tt(n.look,f,this.state==="snap"?18:2.6,t),n.nod=Tt(n.nod,v,4,t),n.gape=Tt(n.gape,_,this.biting||this.state==="snap"?22:1.8,t),n.goal=y,n.quick=this.angry?1.6:.7,n.move(t);let b=9,E=a.c;if(l<18)for(let A=0;A<=a.rings;A+=4){let R=A*3;if(!(Math.abs(E[R]-n.x)>5||Math.abs(E[R+2]-n.z)>5))for(let w=0;w<n.p.length;w+=2){let S=n.p[w];Math.hypot(S.x-E[R],S.z-E[R+2])<1.5+a.r[A]&&(b=Math.min(b,Math.abs(S.y-E[R+1])-a.r[A]*.6-n.r[w]*.4))}}this.solid=Tt(this.solid,b>8?1:k(.75,.3,b),5,t)}arrive(){let t=this.croc,e=this.world.python.pos,i=Math.atan2(It.z-e.z,It.x-e.x);t.place(It.x+Math.cos(i)*1.5,It.z+Math.sin(i)*1.5,Math.random()*ut,la),this.go("float",12+Math.random()*10),this.x=t.x,this.z=t.z,this.hop=6,this.sun=Math.max(this.sun,this.time+25)}free(){return this.bank.lane.every(([t,e])=>this.body(t,e,At,9)>2.2)}touch(t){let e=this.croc,i=e.head,n=e.yaws[0];for(let s of[-.35,.05,.3])if(this.body(i.x+Math.cos(n)*s,i.z+Math.sin(n)*s,i.y,.95)<t)return!0;return!1}stalk(){let t=this.croc.head;this.go("stalk"),this.aware=0,this.ring=0,this.sound.growl(t.x,t.z),this.tell("croc","warn")}bite(t){let e=this.croc.head;this.sound.snap(e.x,e.z,1),this.tell("croc","bite",t)}calm(t,e){this.cool=e,this.aware=0,this.go("float",12+Math.random()*8),this.x=It.x,this.z=It.z,this.hop=5,this.t=.2,this.tell("croc",t)}};var Nl=class{constructor(t,e,i){this.kind=i,this.scene=t,this.terrain=e,this.group=new Pe,this.body=new Pe,this.group.add(this.body),this.x=this.z=0,this.y=0,this.yaw=Math.random()*ut,this.t=Math.random()*9,this.fear=0,this.wait=1+Math.random()*3,this.hop=null,this.flee=0,this.speed=0,this.gone=!1,this.size=i==="frog"?1.08:1.1,this.model=i==="frog"?new _l:new Ml,this.body.add(this.model.root),this.gait={},this.group.scale.setScalar(this.size),t.add(this.group)}place(t,e){this.x=t,this.z=e,this.y=this.terrain.height(t,e),this.hop=null,this.fear=this.flee=0,this.gone=!1,this.group.visible=!0,this.group.position.set(t,this.y,e)}remove(){this.scene.remove(this.group),this.gone=!0,this.model.dispose()}jump(t,e,i){this.hop={t:0,time:i,x0:this.x,z0:this.z,x1:this.x+Math.cos(t)*e,z1:this.z+Math.sin(t)*e,y0:this.y,high:e*.32},this.yaw=t;let n={x:this.hop.x1,z:this.hop.z1};this.terrain.resolve(n,.5),this.hop.x1=n.x,this.hop.z1=n.z}update(t,e,i,n){this.t+=t;let s=this.x-(e?.x??1e6),a=this.z-(e?.z??1e6),o=Math.hypot(s,a),l=Math.atan2(a,s);if(e&&!this.flee){let d=Math.cos(jt(this.yaw-(l+Math.PI))),p=(this.kind==="mouse"?8.4:6.6)*e.noise*st(.72,1.12,d*.5+.5);this.fear=at(this.fear+t*(o<p?1.1+(1-o/p)*2.4:-.5)),o<1.1&&(this.fear=1),this.fear>=1&&(this.flee=this.kind==="mouse"?2.6:2.2,this.wait=0)}this.flee=Math.max(0,this.flee-t),!this.flee&&this.fear>=1&&(this.fear=.35);let h=this.flee>0,c=(d,p)=>!i||i(this.x+Math.cos(d)*p,this.z+Math.sin(d)*p),u=d=>{let p=h?l+(Math.random()-.5)*.9:Math.random()*ut;for(let x=0;x<9;x++){let g=p+(x%2?1:-1)*Math.ceil(x/2)*.5;if(c(g,d))return g}return null};if(this.kind==="frog"){if(this.hop){let g=this.hop;g.t+=t/g.time;let m=at(g.t);this.x=st(g.x0,g.x1,m),this.z=st(g.z0,g.z1,m);let f=this.terrain.height(g.x1,g.z1);this.y=Math.max(st(g.y0,f,m)+Math.sin(m*Math.PI)*g.high,this.terrain.height(this.x,this.z)),this.body.rotation.x=-Math.cos(m*Math.PI)*.5*k(0,.12,m)*k(1,.85,m),g.t>=1&&(this.hop=null,this.landed=.22,this.wait=h?.1:n?3+Math.random()*4:1.8+Math.random()*3.4)}else if(this.body.rotation.x=Tt(this.body.rotation.x,0,20,t),this.wait-=t,this.y=Tt(this.y,this.terrain.height(this.x,this.z),14,t),this.wait<=0){let g=h?2.9:n?1:1.5,m=u(g);m!=null?this.jump(m,g,h?.33:.36):this.wait=.5}this.landed=Math.max(0,(this.landed||0)-t);let d=!this.hop&&!this.flee,p=d&&this.wait<.18?1-this.wait/.18:0,x=Gt(this.t*.35,5);this.crouch=Tt(this.crouch||0,Math.max(Math.sin(this.landed/.22*Math.PI)*1.2,p*.9,this.fear*.7),22,t),this.look=Tt(this.look||0,d?x>.25?.16:x<-.25?-.16:0:0,6,t),this.blink=(this.blink??2)-t,this.blink<-.2&&(this.blink=2+Math.random()*4),this.model.pose({air:this.hop?at(this.hop.t):null,crouch:this.crouch,throat:.5+.5*Math.sin(this.t*(13+this.fear*6))*k(-.4,.2,Gt(this.t*.5,9)),blink:this.blink<0?Math.sin(-this.blink/.2*Math.PI):0,look:this.look})}else{this.wait-=t;let d=0;h?(d=6.1,this.wait<=0&&(this.goal=u(3)??l+Math.PI,this.wait=.35+Math.random()*.3)):this.wait<=0&&(this.run=this.run?0:1,this.goal=u(2.5)??this.yaw+Math.PI,this.wait=this.run?.5+Math.random()*1.1:1.4+Math.random()*2.8),h||(d=this.run?1.9:0),n&&d&&(d=2.6),d&&!c(this.goal??this.yaw,1.2)&&(this.goal=u(2)??this.yaw+Math.PI),this.speed=Tt(this.speed,d,9,t),d&&(this.yaw+=jt((this.goal??this.yaw)-this.yaw)*(1-Math.exp(-9*t))),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t,this.terrain.resolve(this,.35),this.stride=(this.stride||0)+this.speed*t*12;let p=k(.2,2.5,this.speed),x=!p&&Math.sin(this.t*.7)>.55?1:0;this.upright=Tt(this.upright||0,Math.max(x,this.fear*.6)*(1-p),6,t),this.y=Tt(this.y,this.terrain.height(this.x,this.z),18,t);let g=(1-p)*(1-this.fear),m=jt(this.yaw-(this.faced??this.yaw))/Math.max(t,.001);this.faced=this.yaw,this.bent=Tt(this.bent||0,at(-m*.07,-.5,.5),8,t),this.wash=Tt(this.wash||0,this.upright>.5&&Gt(this.t*.5,4)>.1?g:0,6,t),this.gazed=Tt(this.gazed||0,Gt(this.t*.6,8)*.7*g,9,t),this.model.pose({t:this.t,stride:this.stride,run:k(.1,.9,this.speed),gallop:k(2.6,4.6,this.speed),upright:this.upright,wash:this.wash,lookY:this.gazed,sniff:Math.sin(this.t*26)*.022*k(-.1,.3,Gt(this.t*.9,2))*(.3+g),turn:this.bent,breath:Math.sin(this.t*9)*.008})}this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=Math.PI/2-this.yaw}};function vf(r){let t=document.createElement("canvas");t.width=768,t.height=512;let e=t.getContext("2d"),i=Ae(r?9:4),n=(o,l,h,c,u,d,p)=>{e.save(),e.translate(o,l),e.rotate(h);let x=new Path2D(`M${-u*.3} 0 C${-u*.62} ${c*.3} ${-u*.6} ${c*.8} 0 ${c} C${u*.6} ${c*.86} ${u*.56} ${c*.3} ${u*.3} 0Z`),g=e.createLinearGradient(-u/2,0,u/2,0);g.addColorStop(0,`rgb(${d.map(m=>m*.62|0)})`),g.addColorStop(.45,`rgb(${d})`),g.addColorStop(1,`rgb(${d.map(m=>m*.74|0)})`),e.fillStyle=g,e.fill(x),e.save(),e.clip(x),e.fillStyle="rgba(18,10,5,.62)";for(let m=0;m<p;m++)e.fillRect(-u,c*(.34+m/p*.62),u*2,c*.055);e.fillStyle="rgba(14,8,4,.75)",p&&e.fillRect(-u,c*.93,u*2,c*.1),e.restore(),e.strokeStyle="rgba(10,6,3,.55)",e.lineWidth=1.6,e.stroke(x),e.strokeStyle="rgba(190,160,120,.4)",e.beginPath(),e.moveTo(0,0),e.lineTo(0,c*.94),e.stroke(),e.restore()},s=o=>{let l=o*(.86+i()*.28);return[88*l|0,66*l|0,47*l|0]};if(r){for(let o of[0,11,1,10,2,9,3,8,4,7,5,6])n(384,20,(o-5.5)*-.085,470,92,s(1.1),5);for(let o=0;o<8;o++)n(330+o*15,0,(o-3.5)*-.1,170,48,s(.8),0)}else{for(let o=0;o<9;o++)n(530-o*11,140+o*8,-1.42+o*.175,236-Math.abs(o-3)*9,34,s(.9),5);for(let o=0;o<13;o++)n(462-o*36,178-o*2,-.1+o*.012,250-o*4,50,s(1),5);for(let o=0;o<5;o++)for(let l=0;l<24;l++){let h=566-l*24+o*7;n(h,128-o*21+Math.max(0,h-430)*.1+Math.abs(h-300)*.05,-.42*k(300,560,h),112-o*13,34,s(.74+o*.05),0)}}let a=new hi(t);return a.colorSpace=Oe,a.anisotropy=4,a}var zl=class{constructor(t){let e=m=>ue(new de({map:m,alphaTest:.5,side:ce,roughness:.85,color:10984076}),{tag:"feather"}),i=[],n=[],s=[];for(let m of[1,-1]){let f=i.length/3;for(let v=0;v<=20;v++)for(let _=0;_<=8;_++){let y=v/20,b=_/8;if(i.push(m*(.02+y*2.75),.09*Math.sin(Math.min(1,b*1.7)*Math.PI)*(1-y*.6),.62-b*1.75),n.push(y,1-b),v<20&&_<8){let E=f+v*9+_;s.push(E,E+1,E+8+1,E+1,E+8+2,E+8+1)}}}let l=new Vt;l.setAttribute("position",new _t(i,3)),l.setAttribute("uv",new _t(n,2)),l.setIndex(s),l.computeVertexNormals(),this.rest=Float32Array.from(i),this.wings=new Qt(l,e(vf(!1)));let h=[Ue([0,0,-.05],[.21,.18,.62]),Ue([0,.07,.6],[.135,.13,.19])],c=Vn([0,.05,.74],[0,-.03,.86],.05,.012),u=$i(m=>Vn([m*.1,-.12,-.05],[m*.15,-.38,.24],.05,.028)),d=$i(m=>Vn([m*.15,-.38,.24],[m*.16,-.44,.4],.035,.008)),p=bl((m,f,v)=>{let _=Se(Se(h[0](m,f,v),h[1](m,f,v),.13),c(m,f,v),.03);for(let y of[...u,...d])_=Se(_,y(m,f,v),.03);return _},(m,f,v)=>{let _=1+Gt(m*34,v*40)*.5;return v>.82?[.03,.025,.02]:v>.74?[.26,.18,.03]:f<-.2&&v>0?[.4,.27,.03]:Math.hypot(Math.abs(m)-.112,f-.1,v-.68)<.034?[.01,.006,0]:f<-.02?[.3*_,.235*_,.15*_].map(y=>Math.sin(v*46+m*9)>.55?y*.3:y):[.115*_,.062*_,.028*_]},[-.32,-.5,-.72],[.32,.3,.95],.034);this.group=new Pe;let x=new Qt(p,ue(new de({vertexColors:!0,roughness:.85}),{tag:"hawk"})),g=new ei(1.5,1);g.rotateX(-Math.PI/2),g.rotateY(Math.PI),g.translate(0,.02,-.95),g.setAttribute("uv",new _t([1,0,0,0,1,1,0,1],2)),this.tail=new Qt(g,e(vf(!0))),this.group.add(x,this.wings,this.tail),this.group.scale.setScalar(1.35),this.group.visible=!1,t.add(this.group)}pose(t,e,i,n,s,a,o=0,l=0,h=1){this.group.position.set(t,e,i),this.group.rotation.set(-s,Math.PI/2-n,l,"YXZ");let c=this.wings.geometry.attributes.position,u=this.rest;for(let d=0;d<c.count;d++){let p=Math.abs(u[d*3]);c.setXYZ(d,u[d*3]*(1-o*.35),u[d*3+1]+Math.sin(a-p*.5)*p*p*.16*h+p*p*.035*(1-h)+p*.06,u[d*3+2]-o*p*.28)}c.needsUpdate=!0,this.wings.geometry.computeVertexNormals()}};var ca=class{constructor(t,e,i,n){this.name=n,this.world=t,this.python=t.python,this.terrain=t.terrain,this.sound=e,this.tell=i,this.prey=[],this.time=0,this.score=0,this.eaten=0,this.over=null,this.wet=0}spawn(t,e,i){let n=new Nl(this.world.scene,this.terrain,t);return this.name==="classic"&&n.group.scale.multiplyScalar(1.7),n.place(e,i),this.prey.push(n),n}dispose(){this.prey.forEach(t=>t.remove()),this.prey=[],ne.uPools.value.forEach(t=>{t.z=0}),ne.uHawk.value.w=0}pools(){let t=this.python.pos,e=this.prey.map(i=>[Math.hypot(i.x-t.x,i.z-t.z),i]).sort((i,n)=>i[0]-n[0]);ne.uPools.value.forEach((i,n)=>{let s=e[n]?.[1];s?i.set(s.x,s.z,this.name==="classic"?1.35:.5):i.z=0})}capture(t){t.kind!=="fish"&&this.prey.splice(this.prey.indexOf(t),1),t.remove(),this.eaten++;let e=t.kind==="mouse";return this.python.swallow(e?.5:.36),this.sound.gulp(t.x,t.z),e}end(t){this.over||(this.over=t,this.python.liftTo=0,this.python.mouthTo=0,this.sound.thud(),this.tell("over",t))}stream(t){let e=this.python,i=e.snout,n=this.terrain.height(i.x,i.z)<At-.1;this.wet-=t,e.speed>.4&&n&&(this.wet<=0||!this.inside)&&(this.wet=.5+Math.random()*.35,this.sound.splash(i.x,i.z)),this.inside=n}},kl=class extends ca{constructor(...t){super(...t,"classic"),this.python.overlap=!0,this.python.reset(-11,.5,0,8.4),this.want=0,this.world.ring.visible=!0,this.food(3,0)}open(t,e){return gi(t,e)<-1.9&&rn(t,e)>.5}food(t,e){let i=t,n=e;for(let s=0;s<200&&(t==null||s);s++){i=(Math.random()*2-1)*ge.x,n=(Math.random()*2-1)*ge.z;let a=this.python.pos;if(this.open(i,n)&&Math.hypot(i-a.x,n-a.z)>6&&!this.python.touches(i,n,1.1,0))break}t!=null&&!this.open(t,e)&&(i=-1,n=0),this.spawn("frog",i,n)}step(t,e){let i=this.python;if(this.over){i.steer(t,{want:null,speed:0,sway:0}),i.dead=Tt(i.dead,1,5,t),i.update(t);return}this.time+=t,e.angle!=null&&(this.want=e.angle);let n=5.1+Math.min(3,this.eaten*.085),s=i.snout,a=this.prey.reduce((l,h)=>Math.min(l,Math.hypot(h.x-s.x,h.z-s.z)),99);i.steer(t,{want:this.want,speed:n*(e.sprint?1.5:1),agility:4.1+n*.16,sway:.4,accel:5}),i.mouthTo=a<1.9?.55:0,i.update(t);for(let l of[...this.prey]){l.update(t,null,(c,u)=>this.open(c,u)&&!i.touches(c,u,.6,0),!0),l.hop&&!l.heard&&(l.heard=!0,this.sound.hop(l.x,l.z)),l.hop||(l.heard=!1);let h=i.snout;if(Math.hypot(l.x-h.x,l.z-h.z)<.62+i.girth){let c=this.capture(l);if(this.score+=c?3:1,i.grow(c?3.4:2.2),this.tell("score"),!c&&(this.food(),this.eaten%5===0)){this.food();let u=this.prey.pop(),d=this.spawn("mouse",u.x,u.z);u.remove(),d.leaves=11}}else l.leaves&&(l.leaves-=t)<=0&&(this.prey.splice(this.prey.indexOf(l),1),l.remove())}this.stream(t),this.pools();let o=i.snout;if(gi(o.x,o.z)>-.1)return this.end("edge");i.touches(o.x,o.z,i.girth*.3,i.girth*7+2.6)&&this.end("tail")}},Bl=4.6,Ol=class extends ca{constructor(...e){super(...e,"survival");fa(this,"open",(e,i)=>Math.hypot(e,i)<He-3&&fs(e,i)>.3&&this.terrain.clearance(e,i)>.75);this.python.reset(-9,5,-.3,8.6),this.world.ring.visible=!1,this.energy=100,this.want=-.3,this.idle=0,this.strike=null,this.cool=0,this.cover=0,this.evaded=0,this.coiling=0,this.hawk=new zl(this.world.scene),this.danger={state:"away",t:26},this.jolt=0,this.shoal=new Ul(this.world.scene,this.terrain),this.under=!1,this.breath=1,this.near=!1,this.bitten=0,this.lurker=new Fl(this.world,this.sound,(i,n,s)=>{n==="bite"?(this.energy-=s,this.bitten=.6,this.jolt=.5,this.sound.thud(),this.under=!1):n==="missed"&&(this.score+=15,this.dodged=(this.dodged||0)+1,this.tell("score")),this.tell(i,n)}),this.spawn("frog",-1,2.5),this.spawn("mouse",1.5,-5);for(let i=0;i<9;i++)this.populate(12)}dispose(){super.dispose(),this.world.shelter=null,this.world.scene.remove(this.hawk.group),this.shoal.dispose(),this.lurker.dispose()}populate(e=20){let i=this.python.pos;for(let n=0;n<60;n++){let s=Math.random()*ut,a=e+Math.random()*17,o=i.x+Math.cos(s)*a,l=i.z+Math.sin(s)*a;if(this.open(o,l)&&this.prey.every(h=>Math.hypot(h.x-o,h.z-l)>6)){let h=this.prey.filter(c=>c.kind==="frog").length;this.spawn(h<7&&(this.prey.length-h>=4||Math.random()<.64)?"frog":"mouse",o,l);return}}}target(){let e=this.python,i=e.snout,n=null,s=1e9;for(let a of e.sunk>.4?this.shoal.fish:this.prey){if(a.gone)continue;let o=Math.hypot(a.x-i.x,a.z-i.z),l=Math.abs(jt(Math.atan2(a.z-e.pos.z,a.x-e.pos.x)-e.headYaw));o>Bl+1.4||l>.75||o+l*4<s&&(s=o+l*4,n=a)}return n}striking(e){let i=this.strike,n=this.python;if(i.t+=e,n.dart=i.phase==="launch",n.ahead=i.phase==="load"?Bl:i.phase==="launch"?i.reach-i.moved:0,i.phase==="load")i.aim&&(n.lookAt=i.aim),n.speed=Tt(n.speed,0,9,e),i.coil=n.gather,n.slack=Math.min(i.coil,n.slack+e*10),n.liftTo=.5,n.mouthTo=i.t>.1?.7:0,n.speed>.2&&n.steer(e,{want:null,speed:0,sway:0,solid:!0}),i.t>.19&&(i.phase="launch",i.t=0,i.moved=0,i.from=n.length-n.slack,i.reach=i.aim&&!i.aim.gone?at(Math.hypot(i.aim.x-n.pos.x,i.aim.z-n.pos.z)-n.headLength*.35,1.4,Bl+.8):Bl,this.sound.strike());else if(i.phase==="launch"){let s=st(38,22,at(i.moved/i.reach)),a=Math.min(s*e,i.reach-i.moved),o=n.odometer,l=i.aim&&!i.aim.gone&&i.reach-i.moved>.6?i.aim:null,h=!1;for(let u=0;u<a&&!h;u+=.04){let d=Math.min(.04,a-u);l&&n.bend(Math.atan2(l.z-n.pos.z,l.x-n.pos.x),d),h=n.headSpace(n.heading,n.pos.x+Math.cos(n.heading)*.06,n.pos.z+Math.sin(n.heading)*.06)<0,h||n.advance(Math.cos(n.heading)*d,Math.sin(n.heading)*d,!0)}n.travel=n.heading,n.phase=0,n.lookAt=null,i.met=h,i.moved+=a,n.slack=Math.max(0,i.coil*(1-i.moved/i.reach*1.1)),n.stretch=at((i.from+i.moved)/(n.length-n.slack),1,1.13),n.mouthTo=1,n.liftTo=.28;let c=n.snout;for(let u of n.sunk>.4?this.shoal.fish:[...this.prey])if(!u.gone&&Math.hypot(u.x-c.x,u.z-c.z)<1.05){this.feed(u),i.hit=!0,i.moved=i.reach;break}(h||i.moved>=i.reach-.01||a>.1&&n.odometer-o<a*.3)&&(i.phase="recover",i.t=0,n.speed=0)}else n.mouthTo=i.hit&&i.t<.5?.35*(1+Math.sin(i.t*26))*.5:0,n.liftTo=0,n.lookAt=null,i.met&&i.t<.2?n.back(e*2.6):n.slack=Tt(n.slack,0,7,e),i.t>(i.hit?.42:.3)&&(this.strike=null,this.cool=.22,n.mouthTo=0)}diving(e,i){let n=this.python,s=n.snout,a=Re(s.x,s.z),o=this.near;this.near=a<-1,this.near&&!o&&this.tell("pool","near"),i.dive&&!this.over&&(this.under?this.under=!1:this.near&&this.breath>.25&&(this.under=!0,this.dived=!0,this.tell("pool","down"))),this.under&&(this.over||this.breath<=0||a>-.7)&&(this.under=!1,this.tell("pool","up")),this.breath=at(this.breath+(n.sunk>.35?-e/18:e/5)),this.under&&this.breath<.28&&!this.gasp?(this.gasp=!0,this.tell("pool","air")):this.under||(this.gasp=!1);let l=0;if(this.under){let h=this.strike?.aim||this.target();l=n.speed<.5&&!this.strike?9:h?.kind==="fish"?at(At-h.y+.1,.7,2.8):1.9}n.sunkTo=l}feed(e){let i=this.capture(e);this.energy=Math.min(100,this.energy+(i?50:32)),this.full=Math.max(this.full||0,i?9:5),this.python.grow((i?1.7:1)*at(1.2-this.python.grown/60,.12,1)),this.score+=i?20:10,this.tell("score")}step(e,i,n){let s=this.python;if(this.over){s.steer(e,{want:null,speed:0,sway:0}),s.slack=Tt(s.slack,0,5,e),s.dead=Tt(s.dead,1,4,e),s.update(e),this.lurker.update(e,{noise:0},!0),this.hawking(e);return}this.time+=e,this.cool-=e,this.diving(e,i);let a=i.angle!=null,o=a&&i.sprint&&this.energy>4;if(i.strike&&!this.strike&&this.cool<=0&&(this.strike={phase:"load",t:0,aim:this.target()},this.energy-=.5,this.idle=0,this.coiling=0),this.strike)this.striking(e);else if(a){this.idle=0,this.coiling=0,s.liftTo=0,s.lookAt=null,this.want=n+i.angle;let u=1-(i.force!=null?1-at(i.force,.35,1):0);s.steer(e,{want:this.want,speed:(o?8.7:4.7)*u*(1-.12*this.cover),agility:o?4.2:3.7,sway:o?.42:.56,accel:3.4,solid:!0})}else if(this.idle+=e,this.idle>5&&this.coiling<s.length*.82+3){this.coiling+=s.speed*e;let d=at(this.coiling/(s.length*.82)),p=st(1.9+s.length*.045,s.girth*2.1,d),x=s.sunk>.3?k(-4.6,-2.8,Re(s.pos.x,s.pos.z)):0,g=jt(Math.atan2(It.z-s.pos.z,It.x-s.pos.x)-s.travel);s.steer(e,{want:s.travel+st(1,at(g,-1,1),x),speed:2.1*(1-d*.55),agility:s.speed/(s.sunk>.3?st(Math.min(3.1,1.4+s.length*.07),s.girth*2.1,d):p),sway:0,accel:2,solid:!0})}else{s.steer(e,{want:null,speed:0,accel:2.4,sway:.5,solid:!0});let d=this.target();s.lookAt=d,s.liftTo=this.idle>1.2?.55:.12}this.strike||(s.slack=s.slack<.01?0:Tt(s.slack,0,9,e)),s.update(e);let l=s.snout;this.cover=Math.max(this.terrain.coverAt(s.pos.x,s.pos.z),this.submerged);for(let u of[...this.prey])!this.strike&&Math.hypot(u.x-l.x,u.z-l.z)<.62+s.girth*.5&&this.feed(u);if(!this.strike&&s.sunk>.4)for(let u of this.shoal.fish)!u.gone&&Math.hypot(u.x-l.x,u.z-l.z)<.34+s.girth*.4&&Math.abs(u.y-s.y[0])<.6&&this.feed(u);let h={x:s.pos.x,y:s.y[0],z:s.pos.z,noise:(.16+at(s.speed/4.7,0,1)*.5+k(5,8.5,s.speed)*1.15+(this.strike?.phase==="launch"?.4:0))*(1-this.cover*.5)};this.prey.forEach(u=>{let d=u.hop;u.update(e,h,this.open),u.hop&&!d&&this.sound.hop(u.x,u.z)}),this.lurker.update(e,h,!1);let c=this.lurker.croc;this.shoal.update(e,h,this.lurker.state==="away"?null:{x:c.head.x,y:c.head.y,z:c.head.z,noise:this.lurker.biting?1.3:.05});for(let u of[...this.prey])Math.hypot(u.x-s.pos.x,u.z-s.pos.z)>42&&(this.prey.splice(this.prey.indexOf(u),1),u.remove());this.prey.length<11&&this.populate(this.prey.length<6?14:22),this.full=Math.max(0,(this.full||0)-e),this.energy-=e*((this.full?0:.95+Math.min(.6,this.time*.0025))+(o?1.1:0)),this.points=(this.points||0)+e,this.points>=1&&(this.points-=1,this.score+=1,this.tell("score")),this.jolt=Math.max(0,this.jolt-e),this.stream(e),this.pools(),this.hawking(e),this.energy<=0&&(this.energy=0,this.end(this.bitten>0?"crocodile":this.struck>0?"hawk":"hunger")),this.struck=Math.max(0,(this.struck||0)-e),this.bitten=Math.max(0,this.bitten-e)}hawking(e){let i=this.danger,n=this.python.pos,s=ne.uHawk.value;if(i.t-=e,i.age=(i.age||0)+e,i.state==="away"){s.w=Math.max(0,s.w-e*1.5),!this.over&&i.t<=0&&(i.state="circling",i.t=i.total=Math.max(5.4,7.4-this.time*.008),i.a=Math.random()*ut,i.age=0,this.sound.cry(n.x+Math.cos(i.a)*16,n.z+Math.sin(i.a)*16),this.tell("hawk","warn"));return}if(i.state==="circling"){let a=1-i.t/i.total,o=st(13,1.7,k(0,.95,a));i.a+=e*st(.55,1.5,a);let l=n.x+Math.cos(i.a)*o,h=n.z+Math.sin(i.a)*o;i.x=Tt(i.x??l,l,6,e),i.z=Tt(i.z??h,h,6,e),s.set(i.x,i.z,-i.a,Math.min(.86,s.w+e));let c=ne.uSun.value,u=15;this.hawk.group.visible=!0,this.hawk.pose(i.x+c.x/c.y*u,u,i.z+c.z/c.y*u,i.a+Math.PI/2,0,this.time*9,0,.34,k(.1,.5,Gt(this.time*.8,6))),this.exposed=st(this.exposed??1,1-this.cover,1-Math.exp(-4*e)),i.t<=0&&(this.cover>.5?(i.state="leaving",i.t=2.4,this.score+=15,this.evaded++,this.tell("score"),this.tell("hawk","safe")):(i.state="diving",i.t=.62,i.fx=this.hawk.group.position.clone(),this.sound.cry(i.x,i.z)))}else if(i.state==="diving"){let a=1-i.t/.62,o=i.fx,l=Math.atan2(n.z-o.z,n.x-o.x);this.hawk.pose(st(o.x,n.x,a),st(o.y,1.1,a*a*.4+a*.6),st(o.z,n.z,a),l,-.9*(1-a),1.2,1-a*.4),s.set(st(i.x,n.x,a),st(i.z,n.z,a),Math.PI/2-l,.9),i.t<=0&&(this.cover>.5?(this.tell("hawk","safe"),this.score+=15,this.evaded++):this.over||(this.energy-=50,this.struck=.5,this.jolt=.5,this.sound.thud(),this.tell("hawk","hit")),i.state="leaving",i.t=2.4,i.a=l-Math.PI/2,i.x=n.x,i.z=n.z,i.low=!0)}else{let a=1-i.t/2.4,o=a*a*26+a*5,l=i.a+Math.PI/2,h=i.low?1.1+a*17:15;i.ox??(i.ox=i.x),i.oz??(i.oz=i.z);let c=i.ox+Math.cos(l)*o,u=i.oz+Math.sin(l)*o;this.hawk.pose(c,h,u,l,i.low?.5:0,this.hawk.t=(this.hawk.t||0)+e*12),s.set(c,u,-i.a,Math.max(0,.85*(1-a))),i.t<=0&&(this.hawk.group.visible=!1,this.danger={state:"away",t:Math.max(15,30-this.time*.05)*(.8+Math.random()*.4)},this.tell("hawk","clear"))}}refuge(){let e=this.danger;if(!(!this.over&&(e.state==="circling"||e.state==="diving")))return this.world.shelter=this.haven=null,null;let n=this.nearestCover();(!this.haven||n.d<Math.hypot(this.haven.x-this.python.pos.x,this.haven.z-this.python.pos.z)-this.haven.r-1.5)&&(this.haven=n);let s=this.cover>.5;return this.world.shelter={x:this.haven.x,z:this.haven.z,r:this.haven.r,level:s?.3:1},{x:this.haven.x,z:this.haven.z,pool:!!this.haven.pool,safe:s,left:e.state==="circling"?at(e.t/e.total):0}}nearestCover(){let e=this.python.pos,i=null,n=1e9;for(let a of this.terrain.cover){let o=Math.hypot(a.x-e.x,a.z-e.z)-a.r;o<n&&(n=o,i=a)}let s=Re(e.x,e.z)+1.6;return s<n&&this.lurker.asleep?{x:It.x,z:It.z,r:It.r,d:s,pool:!0}:{x:i.x,z:i.z,r:i.r,d:n}}get submerged(){let e=this.python;return e.under?k(.25,.6,Math.min(e.sunk,e.sink[e.rings>>1])):0}},Hl=class extends ca{constructor(...t){super(...t,"attract"),this.world.ring.visible=!1,this.python.reset(-4,3,.1,13),this.spawn("frog",2.6,-3.2)}step(t){let e=this.python,i=e.pos;this.time+=t;let n=Math.max(0,Math.hypot((i.x+5)/1.3,i.z)-5),s=Math.atan2(-i.z,-5-i.x),a=n>0?e.travel+at(jt(s-e.travel),-.5,.5):e.travel+.25*Math.sin(this.time*.3);(this.look=(this.look||0)-t)<=0&&(this.look=.12,this.veer=jt(e.around(a,7)-a)),e.steer(t,{want:a+this.veer,solid:!0,speed:1.35+.5*Math.sin(this.time*.5),sway:.55,agility:.9,accel:1}),e.update(t),this.prey.forEach(o=>o.update(t,null,(l,h)=>gi(l,h)<-2&&rn(l,h)>.5&&Math.hypot(l-i.x,h-i.z)>4,!0)),this.stream(t),this.pools()}};var ys=r=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,_s={sound:ys('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),camera:ys('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'),pause:ys('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),dive:ys('<path d="M3 7c2 0 2-1.6 4.5-1.6S10 7 12 7s2-1.6 4.5-1.6S19 7 21 7M12 11v8.5m-4-4 4 4 4-4"/>'),strike:ys('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'),sprint:ys('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'),arrow:ys('<path d="M5 12h14m-6-6 6 6-6 6"/>')},Vl=class{constructor(t,e){this.root=t,this.act=e,t.innerHTML=`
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
        <div class="wild-alert" role="status"><span class="wild-point">${_s.arrow}</span><span data-alert></span><i class="wild-clock" hidden></i></div>
      </div>
      <div class="wild-tools"><button type="button" data-act="camera" aria-label="Change camera">${_s.camera}</button><button type="button" data-act="sound" aria-label="Sound" aria-pressed="true">${_s.sound}</button><button type="button" data-act="pause" aria-label="Pause">${_s.pause}</button></div>
      <div class="wild-touch" dir="ltr" hidden><div class="wild-stick"><i></i></div><div class="wild-actions"><button type="button" data-hold="dive" aria-label="Dive" aria-pressed="false">${_s.dive}</button><button type="button" data-hold="sprint" aria-label="Sprint">${_s.sprint}</button><button type="button" data-hold="strike" aria-label="Strike">${_s.strike}</button></div></div>
      <section class="wild-panel" aria-live="polite" hidden><h4 data-head></h4><p class="wild-result"><span>Score</span> <b data-final>0</b></p><p class="wild-record" hidden>New best</p>
        <div><button type="button" class="is-main" data-act="resume">Resume</button><button type="button" class="is-main" data-act="retry">Play again</button><button type="button" data-act="menu">Change mode</button></div></section>`,this.q=i=>t.querySelector(i),this.canvas=this.q("canvas"),this.alert=this.q(".wild-alert"),this.bar=this.q(".wild-hunger i"),this.point=this.q(".wild-point"),t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&e(n.dataset.act)}),t.addEventListener("touchend",i=>{let n=i.target.closest("[data-act]"),s=i.changedTouches[0];!n||!i.cancelable||!n.contains(document.elementFromPoint(s.clientX,s.clientY))||(i.preventDefault(),e(n.dataset.act))},{passive:!1})}progress(t){this.q(".wild-load b").style.transform=`scaleX(${t})`}fail(){this.q(".wild-load").classList.add("is-failed"),this.q(".wild-load p").textContent="The jungle could not load. Close the game and try again."}state(t,e,i){this.root.dataset.state=t,this.root.dataset.mode=e||"",this.q(".wild-load").hidden=t!=="loading",this.q(".wild-menu").hidden=t!=="menu",this.q(".wild-hud").hidden=!e,this.q(".wild-panel").hidden=t!=="paused"&&t!=="over",this.q(".wild-touch").hidden=!(i&&t==="playing"),this.q('[data-act="pause"]').hidden=t!=="playing",this.q('[data-act="camera"]').hidden=t!=="playing",this.q(".wild-tools").hidden=t==="loading"}best(t){for(let e of["classic","survival"])this.q(`[data-best="${e}"]`).textContent=t[e]}score(t,e){this.q("[data-score]").textContent=t,this.q("[data-top]").textContent=Math.max(t,e)}energy(t){t=Math.round(t),t!==this.shown&&(this.shown=t,this.bar.style.transform=`scaleX(${t/100})`,this.bar.parentNode.setAttribute("aria-valuenow",t),this.bar.parentNode.classList.toggle("is-low",t<26))}pool(t,e){let i=Math.round(e*100);if(this.where!==t&&(this.where=t,this.root.dataset.pool=t,this.q('[data-hold="dive"]').setAttribute("aria-pressed",t==="under")),this.breathed!==i){this.breathed=i;let n=this.q(".wild-breath");n.firstElementChild.style.transform=`scaleX(${e})`,n.setAttribute("aria-valuenow",i),n.classList.toggle("is-low",i<28),n.classList.toggle("is-on",i<100)}}say(t,e="",i=0){clearTimeout(this.timer),t&&this.said!==t&&(this.said=t,this.q("[data-alert]").textContent=t),this.alert.dataset.tone=e,this.alert.classList.toggle("is-on",!!t),i&&(this.timer=setTimeout(()=>this.say(""),i*1e3))}clock(t){let e=this.q(".wild-clock");e.hidden=t==null,t!=null&&(e.style.transform=`scaleX(${t})`)}aim(t){this.point.hidden=t==null,t!=null&&(this.point.style.transform=`rotate(${t}rad)`)}panel(t,{score:e,record:i,over:n}){this.q("[data-head]").textContent=t,this.q("[data-final]").textContent=e,this.q(".wild-record").hidden=!i,this.q('[data-act="resume"]').hidden=n,this.q('[data-act="retry"]').textContent=n?"Play again":"Restart",this.q('[data-act="retry"]').classList.toggle("is-main",n)}sound(t){this.q('[data-act="sound"]').setAttribute("aria-pressed",t)}},Gl=class{constructor(t,e,i){this.keys=new Set,this.tapped=new Set,this.stick=null,this.held={sprint:!1},this.strike=this.dive=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.hud=t;let n={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};window.addEventListener("keydown",u=>{let d=e();if(!d||u.metaKey||u.ctrlKey||u.altKey)return;let p=n[u.code],x=d==="playing";if(x&&(p||u.code==="Space"||u.code==="KeyE"||u.key==="Shift")){u.preventDefault(),u.stopPropagation(),p?(this.keys.add(p),this.tapped.add(p)):u.key==="Shift"?this.held.shift=!0:u.repeat||(this[u.code==="KeyE"?"dive":"strike"]=!0);return}if(p&&u.code.startsWith("Arrow")){u.preventDefault(),u.stopPropagation(),x||this.browse(p);return}if(!u.repeat){if(u.code==="KeyC"&&x)i("camera");else if(u.code==="KeyP")i(x?"pause":"resume");else if(u.code==="KeyR"&&d!=="menu")i("retry");else if(u.code==="KeyM")i("sound");else return;u.preventDefault(),u.stopPropagation()}},!0),window.addEventListener("keyup",u=>{n[u.code]&&this.keys.delete(n[u.code]),u.key==="Shift"&&(this.held.shift=!1),u.code==="Space"&&e()==="playing"&&u.preventDefault()},!0),window.addEventListener("blur",()=>this.clear());let s=t.q(".wild-stick"),a=t.q(".wild-stick i"),o=t.canvas,l=u=>{let d=u.clientX-this.stick.x,p=u.clientY-this.stick.y,x=Math.hypot(d,p),g=Math.min(x,46);a.style.transform=`translate(${d/(x||1)*g}px, ${p/(x||1)*g}px)`,this.stick.angle=x>9?Math.atan2(p,d):this.stick.angle,this.stick.force=x>9?g/46:0},h=u=>{if(u.pointerType==="mouse"||e()!=="playing"||(u.preventDefault(),this.touch||(this.touch=!0,i("touch")),this.stick))return;let d=t.root.getBoundingClientRect();u.clientX-d.left>d.width*.62||(this.stick={id:u.pointerId,x:u.clientX,y:u.clientY,angle:null,force:0},s.classList.add("is-on"),s.style.left=`${u.clientX-d.left}px`,s.style.top=`${u.clientY-d.top}px`,o.setPointerCapture?.(u.pointerId))},c=u=>{this.stick?.id===u.pointerId&&(this.stick=null,this.drop())};this.drop=()=>{s.classList.remove("is-on"),s.style.left=s.style.top="",a.style.transform=""},o.addEventListener("pointerdown",h),o.addEventListener("pointermove",u=>{this.stick?.id===u.pointerId&&l(u)}),o.addEventListener("pointerup",c),o.addEventListener("pointercancel",c),t.root.addEventListener("touchend",u=>{u.cancelable&&(u.target===o||u.target.closest("[data-hold]"))&&u.preventDefault()},{passive:!1});for(let u of["gesturestart","dblclick"])t.root.addEventListener(u,d=>d.preventDefault(),{passive:!1});t.root.querySelectorAll("[data-hold]").forEach(u=>{let d=u.dataset.hold,p=x=>g=>{g.preventDefault(),u.classList.toggle("is-on",x),d!=="sprint"?x&&(this[d]=!0):this.held.sprint=x};u.addEventListener("pointerdown",p(!0));for(let x of["pointerup","pointercancel","pointerleave"])u.addEventListener(x,p(!1));u.addEventListener("contextmenu",x=>x.preventDefault())})}browse(t){let e=[...this.hud.root.querySelectorAll(".wild-menu button, .wild-panel button")].filter(a=>a.offsetParent&&!a.hidden),i=e.indexOf(document.activeElement);if(!e.length)return;let n=document.documentElement.dir==="rtl",s=t==="down"||t===(n?"left":"right")?1:-1;e[(i+(i<0?1:s)+e.length)%e.length].focus()}clear(){this.keys.clear(),this.tapped.clear(),this.held={sprint:!1},this.strike=this.dive=!1,this.stick&&(this.stick=null,this.drop())}read(){let t=l=>this.keys.has(l)||this.tapped.has(l)?1:0,e=t("right")-t("left"),i=t("down")-t("up");this.tapped.clear();let n=e||i?Math.atan2(i,e):null,s=1;n==null&&this.stick?.force&&(n=this.stick.angle,s=this.stick.force);let{strike:a,dive:o}=this;return this.strike=this.dive=!1,{angle:n,force:s,strike:a,dive:o,sprint:!!(this.held.sprint||this.held.shift)}}};var Wl=class r{constructor(t){this.base=t,this.on=!0,this.ready=!1,this.buffers={}}async start(){if(this.context){this.context.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.context=new t;this.master=e.createGain(),this.master.gain.value=this.on?.85:0;let i=e.createDynamicsCompressor();this.ear=e.createBiquadFilter(),this.ear.type="lowpass",this.ear.frequency.value=2e4,this.ear.Q.value=.4,this.master.connect(this.ear).connect(i),i.connect(e.destination);let n=e.sampleRate,s=this.noise=e.createBuffer(1,n,n),a=s.getChannelData(0);for(let l=0;l<n;l++)a[l]=Math.random()*2-1;this.slither=this.loop(this.noise,0),this.slitherFilter=e.createBiquadFilter(),this.slitherFilter.type="bandpass",this.slitherFilter.frequency.value=2100,this.slitherFilter.Q.value=.7,this.slither.gain.disconnect(),this.slither.gain.connect(this.slitherFilter).connect(this.master),this.rain=this.loop(this.shower(),0).gain.gain,this.crickets=this.loop(this.chirps(),0).gain.gain;let o=l=>fetch(`${this.base}audio/${l}.mp3`).then(h=>h.arrayBuffer()).then(h=>e.decodeAudioData(h));try{let[l,h,c]=await Promise.all(["jungle","stream","frogs"].map(o));this.beds=[];for(let p=0;p<4;p++){let x=this.loop(l,.34,p*l.duration/4.3,.97+p*.02),g=this.panner(9);x.gain.disconnect(),x.gain.connect(g).connect(this.master),this.beds.push({p:g,gain:x.gain.gain,dx:Math.cos(p*1.571+.6)*14,dz:Math.sin(p*1.571+.6)*14,y:9})}let u=this.loop(h,.75);this.stream=this.panner(4),u.gain.disconnect(),u.gain.connect(this.stream).connect(this.master);let d=this.loop(c,.4);this.frogs=this.panner(5),d.gain.disconnect(),d.gain.connect(this.frogs).connect(this.master),this.frogLevel=d.gain.gain,this.ready=!0}catch{}}shower(){let t=this.context,e=t.sampleRate,i=e*5,n=t.createBuffer(2,i,e);for(let s=0;s<2;s++){let a=n.getChannelData(s),o=0,l=0;for(let h=0;h<i;h++){let c=Math.random()*2-1;o+=(c-o)*.45,l+=(o-l)*.06,a[h]=(o-l)*.16}for(let h=0;h<1500;h++){let c=Math.random()*i|0,u=(900+Math.random()**2*5200)*6.283/e,d=.04+Math.random()**4*.5,p=e*(.003+Math.random()*.01)|0;for(let x=0;x<p*4;x++)a[(c+x)%i]+=Math.sin(x*u)*d*Math.exp(-x/p)}}return n}chirps(){let t=this.context,e=t.sampleRate,i=e*6,n=t.createBuffer(2,i,e);for(let[s,a,o,l]of[[0,4350,1,0],[1,4720,1.2,.35],[0,5100,.75,.5],[1,3980,1.5,.8]]){let h=n.getChannelData(s);for(let c=0;c<i;c++){let u=c/e,d=(u+l)%o/o,p=d<.45?Math.sin(d/.45*Math.PI):0;p&&(h[c]+=Math.sin(u*a*6.283)*p*Math.max(0,Math.sin(u*26*6.283))**2*.22)}}return n}loop(t,e,i=0,n=1){let s=this.context,a=s.createBufferSource(),o=s.createGain();return a.buffer=t,a.loop=!0,a.playbackRate.value=n,o.gain.value=e,a.connect(o).connect(this.master),a.start(0,i),{s:a,gain:o}}panner(t=4){let e=this.context.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1.1,e}static put(t,e,i,n){t.positionX?(t.positionX.value=e,t.positionY.value=i,t.positionZ.value=n):t.setPosition(e,i,n)}set(t){this.on=t,this.master&&this.master.gain.setTargetAtTime(t?.85:0,this.context.currentTime,.06)}suspend(){this.context?.suspend?.()}resume(){this.context?.resume?.()}update(t,{head:e,yaw:i,speed:n,stream:s,pond:a,sky:o,under:l}){if(!this.context)return;let h=this.context.listener,c=Math.cos(i),u=Math.sin(i);if(h.positionX?(h.positionX.value=e.x,h.positionY.value=2.4,h.positionZ.value=e.z,h.forwardX.value=c,h.forwardY.value=0,h.forwardZ.value=u,h.upX.value=0,h.upY.value=1,h.upZ.value=0):(h.setPosition(e.x,2.4,e.z),h.setOrientation(c,0,u,0,1,0)),this.level=Tt(this.level||0,at(n/9)*.085,6,t),this.slither.gain.gain.value=this.level*(.75+.25*Math.sin(performance.now()*.006)),this.slitherFilter.frequency.value=1500+n*150,this.rain.value=o.rain*.55,this.crickets.value=o.dusk*.1,this.sunken!==l&&(this.sunken=l,this.ear.frequency.cancelScheduledValues(this.context.currentTime),this.ear.frequency.setTargetAtTime(l?420:2e4,this.context.currentTime,l?.09:.16),this.burst({freq:l?380:1100,sweep:l?140:2600,time:.5,volume:.5,q:.6})),l&&(this.tick=(this.tick||0)-t)<0){this.tick=Math.random()<.7?.06+Math.random()*.1:.5+Math.random()*1.2;let p=240+Math.random()*380;this.tone({from:p,to:p*1.9,time:.07,volume:.22})}if(!this.ready)return;let d=.34*(1-.6*o.rain)*(1-.55*o.dusk);this.frogLevel.value=.4*(1+o.rain*.5+o.dusk*.7);for(let p of this.beds)p.gain.value=d;for(let p of this.beds)r.put(p.p,e.x+p.dx,p.y,e.z+p.dz);r.put(this.stream,s.x,0,s.z),r.put(this.frogs,a.x,.3,a.z)}at(t,e,i=.4,n=5){let s=this.panner(n);return r.put(s,t,i,e),s.connect(this.master),s}burst({freq:t=900,q:e=1,time:i=.12,volume:n=.3,type:s="bandpass",sweep:a=0,to:o=this.master,delay:l=0}){if(!this.context)return;let h=this.context,c=h.currentTime+l,u=h.createBufferSource(),d=h.createBiquadFilter(),p=h.createGain();u.buffer=this.noise,d.type=s,d.Q.value=e,d.frequency.setValueAtTime(t,c),a&&d.frequency.exponentialRampToValueAtTime(a,c+i),p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(n,c+i*.15),p.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(p).connect(o),u.start(c,Math.random()*.6,i+.05)}tone({from:t,to:e,time:i,volume:n=.2,type:s="sine",out:a=this.master,delay:o=0,wobble:l=0}){if(!this.context)return;let h=this.context,c=h.currentTime+o,u=h.createOscillator(),d=h.createGain();if(u.type=s,u.frequency.setValueAtTime(t,c),u.frequency.exponentialRampToValueAtTime(e,c+i),l){let p=h.createOscillator(),x=h.createGain();p.frequency.value=27,x.gain.value=l,p.connect(x).connect(u.frequency),p.start(c),p.stop(c+i)}d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(n,c+Math.min(.05,i*.2)),d.gain.exponentialRampToValueAtTime(8e-4,c+i),u.connect(d).connect(a),u.start(c),u.stop(c+i+.02)}strike(){this.burst({freq:700,sweep:3600,time:.2,volume:.34,q:.8})}gulp(t,e){if(!this.context)return;let i=this.at(t,e);this.burst({freq:420,time:.09,volume:.7,q:1.4,to:i}),this.tone({from:190,to:70,time:.17,volume:.5,out:i,delay:.07}),this.tone({from:120,to:55,time:.2,volume:.35,out:i,delay:.22})}growl(t,e){if(!this.context)return;let i=this.at(t,e,0,9);this.tone({from:62,to:44,time:1.5,volume:.8,type:"sawtooth",out:i,wobble:9}),this.tone({from:38,to:31,time:1.7,volume:.9,out:i,wobble:5}),this.burst({freq:170,time:1.4,volume:.5,q:.8,to:i})}hiss(t,e){this.context&&this.burst({freq:2600,sweep:1500,time:1.3,volume:.32,q:.7,to:this.at(t,e,.5,6)})}snap(t,e,i){if(!this.context)return;let n=this.at(t,e,.2,7);this.burst({freq:900,time:.07,volume:.9*i,q:.7,to:n}),this.tone({from:150,to:55,time:.14,volume:.7*i,out:n})}lunge(t,e){if(!this.context)return;let i=this.at(t,e,.2,8);this.burst({freq:520,sweep:1700,time:.75,volume:.7,q:.5,to:i}),this.burst({freq:180,time:.5,volume:.7,type:"lowpass",to:i})}hop(t,e){this.context&&this.burst({freq:1300,time:.07,volume:.22,to:this.at(t,e)})}splash(t,e){this.context&&this.burst({freq:900,sweep:2400,time:.22,volume:.12,q:.6,to:this.at(t,e)})}thud(){this.burst({freq:130,time:.3,volume:.9,type:"lowpass"}),this.burst({freq:1800,time:.25,volume:.14})}cry(t,e){if(!this.context)return;let i=this.at(t,e,12,12);this.tone({from:3050,to:1750,time:1.15,volume:.19,type:"sawtooth",out:i,wobble:120}),this.tone({from:3110,to:1800,time:1.1,volume:.16,out:i,wobble:80}),this.burst({freq:2700,sweep:1900,time:1,volume:.09,q:3,to:i})}};var Uv={edge:"You left the clearing",tail:"You ran into your own tail",hunger:"You went hungry",hawk:"The hawk caught you",crocodile:"The crocodile caught you"},si={get:(r,t)=>{try{return localStorage.getItem(`snake-wild-${r}`)??t}catch{return t}},set:(r,t)=>{try{localStorage.setItem(`snake-wild-${r}`,t)}catch{}}},ql=class{constructor(t,{base:e,visible:i,onScore:n=()=>{},debug:s=!1}){this.visible=i,this.onScore=n,this.debug=s,this.state="loading",this.base=e,this.look={classic:0,survival:0},this.scores={classic:+si.get("best-classic",0),survival:+si.get("best-survival",0)},this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.sky=+si.get("sky",0)||0,this.hud=new Vl(t,h=>this.act(h)),this.hud.state("loading"),this.sound=new Wl(e),this.sound.on=si.get("sound","1")==="1",this.hud.sound(this.sound.on),this.controls=new Gl(this.hud,()=>this.visible()?this.state:"",h=>this.act(h));let a=matchMedia("(pointer: coarse)").matches,o=new URLSearchParams(location.search).get("snaketier"),l=o??si.get("tier",a||(navigator.deviceMemory||8)<=4?1:2);this.world=new Pl(this.hud.canvas,at(+l||0,0,2)),this.fixed=o!=null,this.eye=new H(0,4,8),this.aim=new H,this.yaw=0,this.frames=[],document.addEventListener("visibilitychange",()=>{document.hidden&&this.hold()}),window.addEventListener("games:pause",()=>this.hold()),this.hud.canvas.addEventListener("webglcontextlost",h=>{h.preventDefault(),this.hold(),this.lost=!0}),this.hud.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),new ResizeObserver(()=>this.fit()).observe(t),this.root=t,this.load()}async load(){try{await this.world.load(this.base,t=>this.hud.progress(t*.9)),this.fit(),this.world.weather.calm=this.still,this.world.weather.open(this.sky),this.start("attract"),this.film(1,!0),this.world.update(.016,this.focus,16),await this.world.renderer.compileAsync(this.world.scene,this.world.camera),this.hud.progress(1),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.last=performance.now(),this.debug||requestAnimationFrame(t=>this.frame(t)),this.ready=!0}catch(t){console.error(t),this.hud.fail()}}fit(){let t=this.root.getBoundingClientRect();t.width&&this.world.air&&(this.world.resize(t.width,t.height),this.frameArena())}frameArena(){let t=this.world.camera.clone(),e=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([i,n])=>new H(i*(ge.x+1),.4,n*(ge.z+.9)));t.fov=36,t.updateProjectionMatrix();for(let i=26;i<100;i+=.5)if(t.position.set(0,i*.972,i*.235),t.lookAt(0,0,0),t.updateMatrixWorld(),e.every(n=>{let s=n.clone().project(t);return Math.abs(s.x)<.97&&s.y<.93&&s.y>-.97})){this.arenaDistance=i;return}this.arenaDistance=100}start(t){this.mode?.dispose(),this.hud.say(""),this.hud.aim(null),this.hud.clock(null),this.controls.clear();let e={classic:kl,survival:Ol,attract:Hl}[t];if(this.mode=new e(this.world,this.sound,(i,n)=>this.hear(i,n)),this.yaw=this.world.python.heading,this.cut=!0,this.fell=0,t!=="attract"){let i=this.world.weather;this.opened&&i.open(i.i+1),this.opened=!0,si.set("sky",(i.i+1)%4),this.state="playing",this.hud.shown=null,this.hud.energy(100),this.hud.pool("",1),this.way=0,this.hud.score(0,this.scores[t]),this.onScore(0),this.hud.state("playing",t,this.controls.touch),this.hud.canvas.focus({preventScroll:!0})}t==="survival"&&!+si.get("hid",0)&&this.hud.say("When a hawk circles, hide in tall ferns","",6)}act(t){if(!this.ready)return;let e=this.mode?.name;t==="classic"||t==="survival"?(this.sound.start(),this.start(t)):t==="retry"?e!=="attract"&&(this.sound.start(),this.start(e)):t==="pause"?this.hold():t==="resume"?this.state==="paused"&&(this.state="playing",this.hud.state("playing",e,this.controls.touch),this.last=performance.now(),this.sound.start(),this.hud.canvas.focus({preventScroll:!0})):t==="menu"?(this.start("attract"),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.hud.q(".wild-menu button").focus({preventScroll:!0})):t==="camera"?this.look[e]=(this.look[e]+1)%(e==="survival"?3:2):t==="touch"?this.hud.state(this.state,e,!0):t==="sound"&&(this.sound.set(!this.sound.on),si.set("sound",this.sound.on?"1":"0"),this.hud.sound(this.sound.on),this.sound.on&&this.sound.start())}hold(){this.controls.clear(),this.sound.suspend(),this.state==="playing"&&(this.state="paused",this.hud.panel("Paused",{score:this.mode.score}),this.hud.state("paused",this.mode.name),this.visible()&&this.hud.q('[data-act="resume"]').focus({preventScroll:!0}))}hear(t,e){let i=this.mode.name,n=this.hud;if(t==="pool")e==="near"?+si.get("dived",0)<3&&n.say(this.controls.touch?"Tap the wave button to dive":"Press E to dive","",5):e==="down"?(si.set("dived",+si.get("dived",0)+1),n.say("")):e==="air"?n.say("Come up for air","warn",4):n.say("");else if(t==="score")n.score(this.mode.score,this.scores[i]),this.onScore(this.mode.score);else if(t==="hawk")e==="warn"?n.say("Hawk! Hide in the lit ferns","warn"):e==="safe"?(n.say("The hawk lost you","safe",2.4),si.set("hid",1)):e==="hit"&&n.say("Caught in the open. Hide in ferns next time","warn",3.2),e!=="warn"&&(n.aim(null),n.clock(null));else if(t==="croc")e==="seen"?+si.get("croc",0)<4&&(si.set("croc",+si.get("croc",0)+1),n.say("A crocodile lives here. Watch for ripples","warn",5)):e==="hiss"?n.say("Keep clear of its jaws","warn",3):e==="bite"?n.say("Bitten! Swim away","warn",3):(e==="missed"||e==="lost")&&n.say("You got away","safe",2.4),e!=="seen"&&e!=="hiss"&&e!=="warn"&&n.aim(null);else if(t==="over"){let s=this.mode.score,a=s>this.scores[i];a&&(this.scores[i]=s,si.set(`best-${i}`,s)),this.fell=.85,this.record=a,n.say(""),n.aim(null),n.clock(null),this.controls.clear()}}tick(t,e){let i=this.mode;if(this.state!=="paused"){if(i.name==="survival"){i.step(t,e.angle==null?e:{...e,angle:e.angle+Math.PI/2},this.yaw),this.hud.energy(i.energy),this.hud.pool(i.under?"under":i.near?"near":"",i.breath);let n=i.refuge(),s=this.world.python.pos;if(i.lurker.angry&&!i.over){let a=Math.atan2(s.z-It.z,s.x-It.x);this.hud.say("Crocodile! Get out of the water","warn"),this.hud.clock(null),this.hud.aim(a-this.yaw-Math.PI/2)}else if(n)this.hud.clock(n.left),n.safe?(this.hud.say("Hidden. Wait for the hawk to leave","safe"),this.hud.aim(null)):(this.hud.say(n.pool?"Hawk! Dive into the pool":"Hawk! Hide in the lit ferns","warn"),this.hud.aim(Math.atan2(n.z-s.z,n.x-s.x)-this.yaw-Math.PI/2));else if(!i.dived&&!i.over&&i.time>9&&this.way<8){let a=Math.hypot(It.x-s.x,It.z-s.z)>16;!this.way&&a&&this.hud.say("A clear pool is this way"),this.way=a?this.way+t:99,this.hud.aim(this.way<8?Math.atan2(It.z-s.z,It.x-s.x)-this.yaw-Math.PI/2:null),this.way>=8&&this.hud.say("")}}else i.step(t,e);this.state==="playing"&&i.over&&(this.fell-=t)<=0&&(this.state="over",this.hud.panel(Uv[i.over],{score:i.score,record:this.record,over:!0}),this.hud.state("over",i.name),this.hud.q('[data-act="retry"]').focus({preventScroll:!0}))}}film(t,e=this.cut){let i=this.world,n=i.python,s=n.pos,a=this.mode,o=i.camera,l=o.aspect<1.12,h=new H(s.x,n.y[0]||.4,s.z),c=new H,u=new H,d=46,p=5,x=1,g=17,m=.019;if(a.name==="classic"){d=36;let b=l!==!!this.look.classic,E=b?l?27/Math.max(.46,o.aspect)*.62:21:this.arenaDistance;if(x=0,m=.0035,p=3.2,g=b?17:21.5,b){let A=Math.tan(d*Math.PI/360)*E,R=Math.max(0,ge.x+2.4-A*o.aspect),w=Math.max(0,ge.z+2.6-A);u.set(at(s.x+Math.cos(n.travel)*1.6,-R,R),0,at(s.z+Math.sin(n.travel)*1.6,-w,w))}a.over&&u.lerp(h,.35),c.set(u.x,E*.972,u.z+E*.235)}else if(a.name==="survival"){let b=this.look.survival,E=n.girth-.37;this.yaw=e?n.travel:this.yaw+jt(n.travel-this.yaw)*(1-Math.exp(-(a.strike||a.coiling?.25:at(n.speed/4.7)*1.55)*t));let[A,R,w]=[[8.2,7.4,2.4],[6.5,15.5,1.6],[5.6,2.5,3]][b].map((C,F)=>C*(1+E*(F<2?1.1:.3))*(l&&F<2?1.28:1));d=b===2?50:46,b===1&&(g=20),m=b===1?.012:.019;let S=Math.cos(this.yaw),M=Math.sin(this.yaw);if(u.set(s.x+S*w,.3,s.z+M*w),c.set(s.x-S*A,R,s.z-M*A),c.y=Math.max(c.y,i.terrain.groundHeight(c.x,c.z)+1.4),p=4.6,this.under=n.sunk>(this.under?.3:.55),this.under){let C=b===2?.8:b===1?1.3:1,F=(4.7+E*4)*C,N=l?1.9+E:1.1+E;d=l?74:56,m=.002,p=3.6,c.set(s.x-S*F-M*N,n.y[0]+(1.05+E)*C,s.z-M*F+S*N),u.set(s.x+S*1.4,n.y[0]-.12,s.z+M*1.4),this.inside(c)}a.jolt>0&&!this.still&&(c.x+=(Math.random()-.5)*a.jolt*.7,c.y+=(Math.random()-.5)*a.jolt*.7)}else{let b=n.travel+1.15+Math.sin(i.time*.07)*.5,E=l?8.8:6.6;d=36,p=.9,x=.6,m=.024,c.set(s.x+Math.cos(b)*E,1.55+.35*Math.sin(i.time*.11),s.z+Math.sin(b)*E),c.y+=Math.max(At,i.terrain.groundHeight(c.x,c.z))*.8,u.copy(h),u.y+=.1;let A=new H(Math.sin(b),0,-Math.cos(b));l?u.y-=.95:u.addScaledVector(A,document.documentElement.dir==="rtl"?1.05:-1.05);let R=l?1.15:.5;u.x+=Math.cos(n.travel)*R,u.z+=Math.sin(n.travel)*R,this.still&&(p=3)}let f=e?1:1-Math.exp(-p*t);this.eye.lerp(c,f),this.aim.lerp(u,e?1:1-Math.exp(-(p+1.2)*t)),this.cut=!1,a.name==="survival"?(Math.abs(this.eye.y-At)<.24&&(this.eye.y=At+(this.under?-.24:.24)),this.eye.y<At?(this.inside(this.eye),this.aside(this.eye),this.inside(this.eye)):this.eye.y=Math.max(this.eye.y,i.terrain.groundHeight(this.eye.x,this.eye.z)+.5)):this.under=!1;let v=this.eye.y<At;if(!this.still&&a.name==="survival"&&(this.rush=Tt(this.rush||0,k(5.4,8.2,n.speed),3,t),d+=5*this.rush),this.fov!==d&&(this.fov=d,o.fov=d,o.updateProjectionMatrix()),o.position.copy(this.eye),o.lookAt(this.aim),!this.still&&a.name==="survival"){let b=i.time;this.lean=Tt(this.lean||0,at(n.spin*-.011,-.03,.03),3,t),o.rotateX(Math.sin(b*.53)*.0022+Math.sin(b*1.31)*.0012),o.rotateY(Math.sin(b*.41+1)*.0026),o.rotateZ(this.lean)}ne.uCut.value=x;let _=i.weather.now;m*=_.fog,i.scene.fog.density=e||v?m:Tt(i.scene.fog.density,m,3,t);let y=o.position.y>11;i.flora.crown.mesh.visible=!y,i.air.shafts.visible=!y&&!v,i.weather.sunken=v,i.renderer.toneMappingExposure=Tt(i.renderer.toneMappingExposure,(a.name==="classic"?1.62:1.22)*_.expose,4,t),i.butterflies.mesh.visible=a.name!=="classic",ne.uDapple.value=Tt(ne.uDapple.value,(a.name==="classic"?.66:1)*_.dapple,4,t),this.focus=a.name==="classic"&&g>20?new H(0,0,0):h,this.span=g,i.center=a.name==="classic"?null:h}inside(t){let e=Re(t.x,t.z)+1.5,i=It.x-t.x,n=It.z-t.z,s=Math.hypot(i,n)||1;e>0&&(t.x+=i/s*e,t.z+=n/s*e),t.y=at(t.y,this.world.terrain.groundHeight(t.x,t.z)+.45,At-.24)}aside(t){let e=this.world.python,i=e.c;for(let s=0;s<=e.rings;s+=3){let a=t.x-i[s*3],o=t.y-i[s*3+1],l=t.z-i[s*3+2],h=Math.hypot(a,o,l)||1,c=e.r[s]+.75-h;c>0&&(t.x+=a/h*c,t.y+=o/h*c,t.z+=l/h*c)}let n=this.world.guest;if(n?.group.visible)for(let s=0;s<n.p.length;s++){let a=n.p[s],o=t.x-a.x,l=t.y-a.y,h=t.z-a.z,c=Math.hypot(o,l,h)||1,u=n.r[s]+.8-c;u>0&&(t.x+=o/c*u,t.y+=l/c*u,t.z+=h/c*u)}}advance(t,e){let i=Math.ceil(t/.0168);for(let s=0;s<i;s++)this.tick(t/i,s?{...e,strike:!1,dive:!1}:e);this.state==="menu"&&this.world.warm(5),this.state!=="paused"&&(this.film(t),this.world.update(t,this.focus,this.span));let n=this.world.python;this.sound.update(t,{under:!!this.under,sky:this.world.weather.now,head:n.pos,yaw:this.mode.name==="survival"?this.yaw:-Math.PI/2,speed:n.speed,stream:{x:ui(n.pos.z),z:n.pos.z},pond:{x:ui(-14)-4,z:-14}})}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Math.min(.05,(t-this.last)/1e3),i=t-this.last;if(this.last=t,!this.visible()||document.hidden||this.lost){this.state==="playing"&&this.hold(),this.frames.length=0;return}this.state==="paused"&&this.drawn||(this.drawn=this.state==="paused",this.advance(e,this.controls.read()),this.world.render(),this.pace(i))}pace(t){if(this.fixed||t>400||(this.frames.push(t),this.frames.length<70))return;let e=this.frames.sort((i,n)=>i-n)[35];if(this.frames=[],e<23){this.slow=0;return}++this.slow<2&&e<40||(this.slow=0,this.world.tier>0?(this.world.setTier(this.world.tier-1),si.set("tier",this.world.tier)):this.thin||(this.thin=!0,this.world.quality={...this.world.quality,dpr:.6,grass:.2},this.world.resize()))}};(()=>{let r=document.currentScript,t=document.querySelector('[data-game-panel="snake"]'),e=document.querySelector("[data-game-stage]");if(!t||window.Snake3D)return;try{let o=document.createElement("canvas").getContext("webgl2");if(!o)return;o.getExtension("WEBGL_lose_context")?.loseContext()}catch{return}window.dispatchEvent(new CustomEvent("games:pause")),window.Snake3D={step(){},crash(){}};let i=document.createElement("div");i.className="wild",t.append(i),t.classList.add("is-wild");let n=t.querySelector("[data-snake-score]"),s=new URLSearchParams(location.search).has("snakedebug"),a=new ql(i,{base:new URL("snake-wild/assets/",r?.src||new URL("/games/",location.href)).href,debug:s,visible:()=>!t.hidden&&(!e||e.classList.contains("is-open")),onScore:o=>{n&&(n.textContent=o)}});s&&(window.SnakeWild=a)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
