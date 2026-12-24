var $h=0,ac=1,Jh=2;var oc=1,Qa=2,Wn=3,ri=0,Ge=1,Fe=2,ci=0,Xi=1,kr=2,lc=3,cc=4,Kh=5,Ti=100,Qh=101,jh=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,Pa=204,La=205,au=206,ou=207,lu=208,cu=209,hu=210,uu=211,fu=212,du=213,pu=214,ja=0,to=1,eo=2,Yi=3,no=4,io=5,so=6,ro=7,ao=0,mu=1,gu=2,hi=0,xu=1,_u=2,yu=3,oo=4,vu=5,Mu=6,bu=7,Jl="attached",Su="detached",hc=300,ts=301,es=302,lo=303,co=304,Br=306,Es=1e3,wi=1001,Da=1002,rn=1003,wu=1004;var Vr=1005;var Un=1006,ho=1007;var qn=1008;var zn=1009,uc=1010,fc=1011,Vs=1012,uo=1013,Di=1014,En=1015,Hs=1016,fo=1017,po=1018,Gs=1020,dc=35902,pc=35899,mc=1021,gc=1022,gn=1023,Cs=1026,Ws=1027,mo=1028,go=1029,xc=1030,xo=1031;var _o=1033,Hr=33776,Gr=33777,Wr=33778,qr=33779,yo=35840,vo=35841,Mo=35842,bo=35843,So=36196,wo=37492,To=37496,Ao=37808,Eo=37809,Co=37810,Ro=37811,Io=37812,Po=37813,Lo=37814,Do=37815,Uo=37816,Fo=37817,No=37818,zo=37819,Oo=37820,ko=37821,Bo=36492,Vo=36494,Ho=36495,Go=36283,Wo=36284,qo=36285,Xo=36286;var yr=2300,Ua=2301,Ia=2302,Kl=2400,Ql=2401,jl=2402;var Tu=3200,Au=3201;var Yo=0,Eu=1,Cn="",tn="srgb",Zi="srgb-linear",vr="linear",pe="srgb";var qi=7680;var tc=519,Cu=512,Ru=513,Iu=514,_c=515,Pu=516,Lu=517,Du=518,Uu=519,ec=35044,yc=35048;var vc="300 es",Dn=2e3,Mr=2001;var ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,xr=Math.PI/180,Rs=180/Math.PI;function ns(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function Mc(s,t){return(s%t+t)%t}function hd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ud(s,t,e){return s!==t?(e-s)/(t-s):0}function _r(s,t,e){return(1-e)*s+e*t}function fd(s,t,e,n){return _r(s,t,1-Math.exp(-e*n))}function dd(s,t=1){return t-Math.abs(Mc(s,t*2)-t)}function pd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function md(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function xd(s,t){return s+Math.random()*(t-s)}function _d(s){return s*(.5-Math.random())}function yd(s){s!==void 0&&(yh=s);let t=yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vd(s){return s*xr}function Md(s){return s*Rs}function bd(s){return(s&s-1)===0&&s!==0}function Sd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Td(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ts(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function je(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Zo={DEG2RAD:xr,RAD2DEG:Rs,generateUUID:ns,clamp:jt,euclideanModulo:Mc,mapLinear:hd,inverseLerp:ud,lerp:_r,damp:fd,pingpong:dd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:xd,randFloatSpread:_d,seededRandom:yd,degToRad:vd,radToDeg:Md,isPowerOfTwo:bd,ceilPowerOfTwo:Sd,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Td,normalize:je,denormalize:Ts},Zt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let A=Math.sqrt(w),v=Math.atan2(A,p*y);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A}let b=o*y;if(l=l*m+f*b,c=c*m+d*b,h=h*m+g*b,u=u*m+x*b,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new I,vh=new zt,Vt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],w=i[4],b=i[7],A=i[2],v=i[5],R=i[8];return r[0]=a*x+o*y+l*A,r[3]=a*m+o*w+l*v,r[6]=a*p+o*b+l*R,r[1]=c*x+h*y+u*A,r[4]=c*m+h*w+u*v,r[7]=c*p+h*b+u*R,r[2]=f*x+d*y+g*A,r[5]=f*m+d*w+g*v,r[8]=f*p+d*b+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(El.makeScale(t,e)),this}rotate(t){return this.premultiply(El.makeRotation(-t)),this}translate(t,e){return this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},El=new Vt;function bc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fu(){let s=br("canvas");return s.style.display="block",s}var Mh={};function Is(s){s in Mh||(Mh[s]=!0,console.warn(s))}function Nu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bh=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sh=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let s={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?vr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zi]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:bh,fromXYZ:Sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),s}var ae=Ad();function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fs,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fs===void 0&&(fs=br("canvas")),fs.width=t.width,fs.height=t.height;let i=fs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,Ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Cl(i[a].image)):r.push(Cl(i[a]))}else r=Cl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cd=0,Rl=new I,qe=class s extends ai{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=wi,i=wi,r=Un,a=qn,o=gn,l=zn,c=s.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ns(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=hc;qe.DEFAULT_ANISOTROPY=1;var ue=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(d+1)/2,A=(p+1)/2,v=(h+f)/4,R=(u+x)/4,L=(g+m)/4;return w>b&&w>A?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=v/n,r=R/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=v/i,r=L/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=R/r,i=L/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new qe(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sr=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),la.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(t.matrixWorld),this.union(la)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ca.subVectors(this.max,ur),ds.subVectors(t.a,ur),ps.subVectors(t.b,ur),ms.subVectors(t.c,ur),xi.subVectors(ps,ds),_i.subVectors(ms,ps),Vi.subVectors(ds,ms);let e=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Vi.z,Vi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Vi.z,0,-Vi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Vi.y,Vi.x,0];return!Il(e,ds,ps,ms,ca)||(e=[1,0,0,0,1,0,0,0,1],!Il(e,ds,ps,ms,ca))?!1:(ha.crossVectors(xi,_i),e=[ha.x,ha.y,ha.z],Il(e,ds,ps,ms,ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new I,new I,new I,new I,new I,new I,new I,new I],In=new I,la=new Fn,ds=new I,ps=new I,ms=new I,xi=new I,_i=new I,Vi=new I,ur=new I,ca=new I,ha=new I,Hi=new I;function Il(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Hi.fromArray(s,r);let o=i.x*Math.abs(Hi.x)+i.y*Math.abs(Hi.y)+i.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rd=new Fn,fr=new I,Pl=new I,Nn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(Pl)),this.expandByPoint(fr.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ti=new I,Ll=new I,ua=new I,yi=new I,Dl=new I,fa=new I,Ul=new I,Ls=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ll.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ua),o=yi.dot(this.direction),l=-yi.dot(ua),c=yi.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ll).addScaledVector(ua,f),d}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,r){Dl.subVectors(e,t),fa.subVectors(n,t),Ul.crossVectors(Dl,fa);let a=this.direction.dot(Ul),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,t);let l=o*this.direction.dot(fa.crossVectors(yi,fa));if(l<0)return null;let c=o*this.direction.dot(Dl.cross(yi));if(c<0||l+c>a)return null;let h=-o*yi.dot(Ul);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Id,t,Pd)}lookAt(t,e,n){let i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),vi.crossVectors(n,fn),vi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),vi.crossVectors(n,fn)),vi.normalize(),da.crossVectors(fn,vi),i[0]=vi.x,i[4]=da.x,i[8]=fn.x,i[1]=vi.y,i[5]=da.y,i[9]=fn.y,i[2]=vi.z,i[6]=da.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],w=n[7],b=n[11],A=n[15],v=i[0],R=i[4],L=i[8],S=i[12],_=i[1],E=i[5],D=i[9],U=i[13],z=i[2],O=i[6],N=i[10],X=i[14],H=i[3],J=i[7],j=i[11],at=i[15];return r[0]=a*v+o*_+l*z+c*H,r[4]=a*R+o*E+l*O+c*J,r[8]=a*L+o*D+l*N+c*j,r[12]=a*S+o*U+l*X+c*at,r[1]=h*v+u*_+f*z+d*H,r[5]=h*R+u*E+f*O+d*J,r[9]=h*L+u*D+f*N+d*j,r[13]=h*S+u*U+f*X+d*at,r[2]=g*v+x*_+m*z+p*H,r[6]=g*R+x*E+m*O+p*J,r[10]=g*L+x*D+m*N+p*j,r[14]=g*S+x*U+m*X+p*at,r[3]=y*v+w*_+b*z+A*H,r[7]=y*R+w*E+b*O+A*J,r[11]=y*L+w*D+b*N+A*j,r[15]=y*S+w*U+b*X+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,w=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,b=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,A=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,v=e*y+n*w+i*b+r*A;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/v;return t[0]=y*R,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*R,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*R,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*R,t[4]=w*R,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*R,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*R,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*R,t[8]=b*R,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*R,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*R,t[12]=A*R,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*R,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,w=l*h,b=l*u,A=n.x,v=n.y,R=n.z;return i[0]=(1-(x+p))*A,i[1]=(d+b)*A,i[2]=(g-w)*A,i[3]=0,i[4]=(d-b)*v,i[5]=(1-(f+p))*v,i[6]=(m+y)*v,i[7]=0,i[8]=(g+w)*R,i[9]=(m-y)*R,i[10]=(1-(f+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=gs.set(i[0],i[1],i[2]).length(),a=gs.set(i[4],i[5],i[6]).length(),o=gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Pn.copy(this);let c=1/r,h=1/a,u=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Dn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Dn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Dn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gs=new I,Pn=new $t,Id=new I(0,0,0),Pd=new I(1,1,1),vi=new I,da=new I,fn=new I,wh=new $t,Th=new zt,an=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ld=0,Ah=new I,xs=new zt,ei=new $t,pa=new I,dr=new I,Dd=new I,Ud=new zt,Eh=new I(1,0,0),Ch=new I(0,1,0),Rh=new I(0,0,1),Ih={type:"added"},Fd={type:"removed"},_s={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ue=class s extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new an,n=new zt,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Vt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pa.copy(t):pa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(dr,pa,this.up):ei.lookAt(pa,dr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(ei),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new I(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new I,ni=new I,Nl=new I,ii=new I,ys=new I,vs=new I,Ph=new I,zl=new I,Ol=new I,kl=new I,Bl=new ue,Vl=new ue,Hl=new ue,Si=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ln.subVectors(t,e),i.cross(Ln);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ln.subVectors(i,e),ni.subVectors(n,e),Nl.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ni),l=Ln.dot(Nl),c=ni.dot(ni),h=ni.dot(Nl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Bl.setScalar(0),Vl.setScalar(0),Hl.setScalar(0),Bl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Hl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Bl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Hl,r.z),a}static isFrontFacing(t,e,n,i){return Ln.subVectors(n,e),ni.subVectors(t,e),Ln.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ys.subVectors(i,n),vs.subVectors(r,n),zl.subVectors(t,n);let l=ys.dot(zl),c=vs.dot(zl);if(l<=0&&c<=0)return e.copy(n);Ol.subVectors(t,i);let h=ys.dot(Ol),u=vs.dot(Ol);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ys,a);kl.subVectors(t,r);let d=ys.dot(kl),g=vs.dot(kl);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(vs,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ph.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Ph,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(ys,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function Gl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Mc(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gl(a,r,t+1/3),this.g=Gl(a,r,t),this.b=Gl(a,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return ae.workingToColorSpace(Ye.copy(this),t),Math.round(jt(Ye.r*255,0,255))*65536+Math.round(jt(Ye.g*255,0,255))*256+Math.round(jt(Ye.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,i=Ye.g,r=Ye.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=tn){ae.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,i=Ye.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(ma);let n=_r(Mi.h,ma.h,e),i=_r(Mi.s,ma.s,e),r=_r(Mi.l,ma.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new It;It.NAMES=zu;var Nd=0,Gn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Xi,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ai=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new I,ga=new Zt,zd=0,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ga.fromBufferAttribute(this,e),ga.applyMatrix3(t),this.setXY(e,ga.x,ga.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}};var Tr=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Od=0,wn=new $t,Wl=new Ue,Ms=new I,dn=new Fn,pr=new Fn,He=new I,Re=class s extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bc(t)?Ar:Tr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(dn.min,pr.min),dn.expandByPoint(He),He.addVectors(dn.max,pr.max),dn.expandByPoint(He)):(dn.expandByPoint(pr.min),dn.expandByPoint(pr.max))}dn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),He.add(Ms)),i=Math.max(i,n.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let c=new I,h=new I,u=new I,f=new Zt,d=new Zt,g=new Zt,x=new I,m=new I;function p(L,S,_){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),o[L].add(x),o[S].add(x),o[_].add(x),l[L].add(m),l[S].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,S=y.length;L<S;++L){let _=y[L],E=_.start,D=_.count;for(let U=E,z=E+D;U<z;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let w=new I,b=new I,A=new I,v=new I;function R(L){A.fromBufferAttribute(i,L),v.copy(A);let S=o[L];w.copy(S),w.sub(A.multiplyScalar(A.dot(S))).normalize(),b.crossVectors(v,S);let E=b.dot(l[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,E)}for(let L=0,S=y.length;L<S;++L){let _=y[L],E=_.start,D=_.count;for(let U=E,z=E+D;U<z;U+=3)R(t.getX(U+0)),R(t.getX(U+1)),R(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new $t,Gi=new Ls,xa=new Nn,Dh=new I,_a=new I,ya=new I,va=new I,ql=new I,Ma=new I,Uh=new I,ba=new I,fe=class extends Ue{constructor(t=new Re,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ql.fromBufferAttribute(u,t),a?Ma.addScaledVector(ql,h):Ma.addScaledVector(ql.sub(e),h))}e.add(Ma)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(xa.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(xa,Dh)===null||Gi.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=w;b<A;b+=3){let v=o.getX(b),R=o.getX(b+1),L=o.getX(b+2);i=Sa(this,p,t,n,c,h,u,v,R,L),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);i=Sa(this,a,t,n,c,h,u,y,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,A=w;b<A;b+=3){let v=b,R=b+1,L=b+2;i=Sa(this,p,t,n,c,h,u,v,R,L),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,w=m+1,b=m+2;i=Sa(this,a,t,n,c,h,u,y,w,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function kd(s,t,e,n,i,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ri,o),l===null)return null;ba.copy(o),ba.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:s}}function Sa(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,_a),s.getVertexPosition(l,ya),s.getVertexPosition(c,va);let h=kd(s,t,e,n,_a,ya,va,Uh);if(h){let u=new I;Si.getBarycoord(Uh,_a,ya,va,u),i&&(h.uv=Si.getInterpolatedAttribute(i,o,l,c,u,new Zt)),r&&(h.uv1=Si.getInterpolatedAttribute(r,o,l,c,u,new Zt)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Si.getNormal(_a,ya,va,f.normal),h.face=f,h.barycoord=u}return h}var Ei=class s extends Re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(x,m,p,y,w,b,A,v,R,L,S){let _=b/R,E=A/L,D=b/2,U=A/2,z=v/2,O=R+1,N=L+1,X=0,H=0,J=new I;for(let j=0;j<N;j++){let at=j*E-U;for(let ft=0;ft<O;ft++){let Bt=ft*_-D;J[x]=Bt*y,J[m]=at*w,J[p]=z,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[p]=v>0?1:-1,h.push(J.x,J.y,J.z),u.push(ft/R),u.push(1-j/L),X+=1}}for(let j=0;j<L;j++)for(let at=0;at<R;at++){let ft=f+at+O*j,Bt=f+at+O*(j+1),te=f+(at+1)+O*(j+1),Yt=f+(at+1)+O*j;l.push(ft,Bt,Yt),l.push(Bt,te,Yt),H+=6}o.addGroup(d,H,S),d+=H,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let n=is(s[e]);for(let i in n)t[i]=n[i]}return t}function Bd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Ou={clone:is,merge:Je},Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Er=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new I,Fh=new Zt,Nh=new Zt,Ze=class extends Er{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Nh),e.subVectors(Nh,Fh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bs=-90,Ss=1,Oa=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(bs,Ss,t,e);i.layers=this.layers,this.add(i);let r=new Ze(bs,Ss,t,e);r.layers=this.layers,this.add(r);let a=new Ze(bs,Ss,t,e);a.layers=this.layers,this.add(a);let o=new Ze(bs,Ss,t,e);o.layers=this.layers,this.add(o);let l=new Ze(bs,Ss,t,e);l.layers=this.layers,this.add(l);let c=new Ze(bs,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cr=class extends qe{constructor(t=[],e=ts,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ka=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ei(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:ci});r.uniforms.tEquirect.value=e;let a=new fe(i,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=Un),new Oa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},pn=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Rr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$i=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zh=new I,Oh=new ue,kh=new ue,Wd=new I,Bh=new $t,wa=new I,Xl=new Nn,Vh=new $t,Yl=new Ls,Ir=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(i),t.ray.intersectsSphere(Xl)!==!1&&(Vh.copy(i).invert(),Yl.copy(t.ray).applyMatrix4(Vh),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Su?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Oh.fromBufferAttribute(i.attributes.skinIndex,t),kh.fromBufferAttribute(i.attributes.skinWeight,t),zh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=kh.getComponent(r);if(a!==0){let o=Oh.getComponent(r);Bh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Wd.copy(zh).applyMatrix4(Bh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Us=class extends Ue{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends qe{constructor(t=null,e=1,n=1,i,r,a,o,l,c=rn,h=rn,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hh=new $t,qd=new $t,Pr=class s{constructor(t=[],e=[]){this.uuid=ns(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new $t;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:qd;Hh.multiplyMatrices(o,e[r]),Hh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ji(e,t,t,gn,En);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Us),this.bones.push(a),this.boneInverses.push(new $t().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},oi=class extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new $t,Gh=new $t,Ta=[],Wh=new Fn,Xd=new $t,mr=new fe,gr=new Nn,Lr=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Wh.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),gr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ws),Gh.multiplyMatrices(n,ws),mr.matrixWorld=Gh,mr.raycast(t,Ta);for(let a=0,o=Ta.length;a<o;a++){let l=Ta[a];l.instanceId=r,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(i*this.count),i,this.count,mo,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zl=new I,Yd=new I,Zd=new Vt,Hn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Zl.subVectors(n,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zd.getNormalMatrix(t),i=this.coplanarPoint(Zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Nn,$d=new Zt(.5,.5),Aa=new I,Fs=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],w=r[13],b=r[14],A=r[15];if(i[0].setComponents(c-a,d-h,p-g,A-y).normalize(),i[1].setComponents(c+a,d+h,p+g,A+y).normalize(),i[2].setComponents(c+o,d+u,p+x,A+w).normalize(),i[3].setComponents(c-o,d-u,p-x,A-w).normalize(),n)i[4].setComponents(l,f,m,b).normalize(),i[5].setComponents(c-l,d-f,p-m,A-b).normalize();else if(i[4].setComponents(c-l,d-f,p-m,A-b).normalize(),e===Dn)i[5].setComponents(c+l,d+f,p+m,A+b).normalize();else if(e===Mr)i[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=$d.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Aa.x=i.normal.x>0?t.max.x:t.min.x,Aa.y=i.normal.y>0?t.max.y:t.min.y,Aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ci=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qh=new $t,nc=new Ls,Ea=new Nn,Ca=new I,Ki=class extends Ue{constructor(t=new Re,e=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;qh.copy(i).invert(),nc.copy(t.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Ca.fromBufferAttribute(u,m),Xh(Ca,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)Ca.fromBufferAttribute(u,g),Xh(Ca,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xh(s,t,e,n,i,r,a){let o=nc.distanceSqToPoint(s);if(o<e){let l=new I;nc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ri=class extends qe{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends qe{constructor(t,e,n=Di,i,r,a,o=rn,l=rn,c,h=Cs,u=1){if(h!==Cs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ur=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Fr=class s extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nr=class s extends Re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function y(){let b=new I,A=new I,v=0,R=(e-t)/n;for(let L=0;L<=r;L++){let S=[],_=L/r,E=_*(e-t)+t;for(let D=0;D<=i;D++){let U=D/i,z=U*l+o,O=Math.sin(z),N=Math.cos(z);A.x=E*O,A.y=-_*n+m,A.z=E*N,u.push(A.x,A.y,A.z),b.set(O,R,N).normalize(),f.push(b.x,b.y,b.z),d.push(U,1-_),S.push(g++)}x.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){let _=x[S][L],E=x[S+1][L],D=x[S+1][L+1],U=x[S][L+1];(t>0||S!==0)&&(h.push(_,E,U),v+=3),(e>0||S!==r-1)&&(h.push(E,D,U),v+=3)}c.addGroup(p,v,0),p+=v}function w(b){let A=g,v=new Zt,R=new I,L=0,S=b===!0?t:e,_=b===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let E=g;for(let D=0;D<=i;D++){let z=D/i*l+o,O=Math.cos(z),N=Math.sin(z);R.x=S*N,R.y=m*_,R.z=S*O,u.push(R.x,R.y,R.z),f.push(0,_,0),v.x=O*.5+.5,v.y=N*.5*_+.5,d.push(v.x,v.y),g++}for(let D=0;D<i;D++){let U=A+D,z=E+D;b===!0?h.push(z,z+1,U):h.push(z+1,z,U),L+=3}c.addGroup(p,L,b===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var li=class s extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let w=0;w<c;w++){let b=w*u-r;g.push(b,-y,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let w=y+c*p,b=y+c*(p+1),A=y+1+c*(p+1),v=y+1+c*p;d.push(w,b,v),d.push(b,A,v)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ii=class s extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],w=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){let v=A/e;u.x=-t*Math.cos(i+v*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(i+v*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(v+b,1-w),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let w=h[p][y+1],b=h[p][y],A=h[p+1][y],v=h[p+1][y+1];(p!==0||a>0)&&d.push(w,b,v),(p!==n-1||l<Math.PI)&&d.push(b,A,v)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var An=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ns=class extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var zs=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ba=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ra(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Jd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ha=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ql:r=t,o=2*e-n;break;case jl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ql:a=t,l=2*n-e;break;case jl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,b=d*m-d*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+w*a[l+A]+b*a[u+A];return r}},Ga=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Wa=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ra(e,this.TimeBufferType),this.values=Ra(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ra(t.times,Array),values:Ra(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ha(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yr:e=this.InterpolantFactoryMethodDiscrete;break;case Ua:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Jd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ia,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ua;var Pi=class extends mn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=yr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends mn{constructor(t,e,n,i){super(t,e,n,i)}};qa.prototype.ValueTypeName="color";var Xa=class extends mn{constructor(t,e,n,i){super(t,e,n,i)}};Xa.prototype.ValueTypeName="number";var Ya=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)zt.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends mn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends mn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=yr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends mn{constructor(t,e,n,i){super(t,e,n,i)}};Za.prototype.ValueTypeName="vector";var $a=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ku=new $a,Ja=class{constructor(t){this.manager=t!==void 0?t:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Os=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$l=new $t,Yh=new I,Zh=new I,ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),$l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ji=class extends Er{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sc=class extends ic{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bs=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ka=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wc="\\[\\]\\.:\\/",Kd=new RegExp("["+wc+"]","g"),Tc="[^"+wc+"]",Qd="[^"+wc.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",Tc),tp=/(WCOD+)?/.source.replace("WCOD",Qd),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),np=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),ip=new RegExp("^"+jd+tp+ep+np+"$"),sp=["material","materials","bones","map"],rc=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(t){let e=ip.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=rc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);function Ac(s,t,e,n){let i=rp(n);switch(e){case mc:return s*t;case mo:return s*t/i.components*i.byteLength;case go:return s*t/i.components*i.byteLength;case xc:return s*t*2/i.components*i.byteLength;case xo:return s*t*2/i.components*i.byteLength;case gc:return s*t*3/i.components*i.byteLength;case gn:return s*t*4/i.components*i.byteLength;case _o:return s*t*4/i.components*i.byteLength;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vo:case bo:return Math.max(s,16)*Math.max(t,8)/4;case yo:case Mo:return Math.max(s,8)*Math.max(t,8)/2;case So:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bo:case Vo:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Go:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case qo:case Xo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rp(s){switch(s){case zn:case uc:return{byteLength:1,components:1};case Vs:case fc:case Hs:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Di:case uo:case En:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hf(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function op(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,bp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,Jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,am=`struct PhysicalMaterial {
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
}`,om=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,b0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,A0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,C0=`#define NORMAL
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
}`,R0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,U0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,N0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,O0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:fp,alphatest_pars_fragment:dp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:xp,begin_vertex:_p,beginnormal_vertex:yp,bsdfs:vp,iridescence_fragment:Mp,bumpmap_pars_fragment:bp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Tp,clipping_planes_vertex:Ap,color_fragment:Ep,color_pars_fragment:Cp,color_pars_vertex:Rp,color_vertex:Ip,common:Pp,cube_uv_reflection_fragment:Lp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Up,displacementmap_vertex:Fp,emissivemap_fragment:Np,emissivemap_pars_fragment:zp,colorspace_fragment:Op,colorspace_pars_fragment:kp,envmap_fragment:Bp,envmap_common_pars_fragment:Vp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:tm,envmap_vertex:Wp,fog_vertex:qp,fog_pars_vertex:Xp,fog_fragment:Yp,fog_pars_fragment:Zp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Jp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Qp,lights_pars_begin:jp,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:dm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:xm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:ym,morphinstance_vertex:vm,morphcolor_vertex:Mm,morphnormal_vertex:bm,morphtarget_pars_vertex:Sm,morphtarget_vertex:wm,normal_fragment_begin:Tm,normal_fragment_maps:Am,normal_pars_fragment:Em,normal_pars_vertex:Cm,normal_vertex:Rm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Um,opaque_fragment:Fm,packing:Nm,premultiplied_alpha_fragment:zm,project_vertex:Om,dithering_fragment:km,dithering_pars_fragment:Bm,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Wm,shadowmap_vertex:qm,shadowmask_pars_fragment:Xm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:$m,skinnormal_vertex:Jm,specularmap_fragment:Km,specularmap_pars_fragment:Qm,tonemapping_fragment:jm,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:a0,background_vert:o0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:f0,depth_vert:d0,depth_frag:p0,distanceRGBA_vert:m0,distanceRGBA_frag:g0,equirect_vert:x0,equirect_frag:_0,linedashed_vert:y0,linedashed_frag:v0,meshbasic_vert:M0,meshbasic_frag:b0,meshlambert_vert:S0,meshlambert_frag:w0,meshmatcap_vert:T0,meshmatcap_frag:A0,meshnormal_vert:E0,meshnormal_frag:C0,meshphong_vert:R0,meshphong_frag:I0,meshphysical_vert:P0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:U0,points_vert:F0,points_frag:N0,shadow_vert:z0,shadow_frag:O0,sprite_vert:k0,sprite_frag:B0},lt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Xn={basic:{uniforms:Je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Je([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Je([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Je([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Je([lt.points,lt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Je([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Je([lt.common,lt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Je([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Je([lt.sprite,lt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Je([lt.common,lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Je([lt.lights,lt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Xn.physical={uniforms:Je([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var $o={r:0,b:0,g:0},ss=new an,V0=new $t;function H0(s,t,e,n,i,r,a){let o=new It(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function x(w){let b=!1,A=g(w);A===null?p(o,l):A&&A.isColor&&(p(A,1),b=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,b){let A=g(b);A&&(A.isCubeTexture||A.mapping===Br)?(h===void 0&&(h=new fe(new Ei(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:is(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ss.copy(b.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V0.makeRotationFromEuler(ss)),h.material.toneMapped=ae.getTransfer(A.colorSpace)!==pe,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new fe(new li(2,2),new $e({name:"BackgroundMaterial",uniforms:is(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ae.getTransfer(A.colorSpace)!==pe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,b){w.getRGB($o,Sc(s)),n.buffers.color.setClear($o.r,$o.g,$o.b,b,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:x,addToRenderList:m,dispose:y}}function G0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(_,E,D,U,z){let O=!1,N=u(U,D,E);r!==N&&(r=N,c(r.object)),O=d(_,U,D,z),O&&g(_,U,D,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(_,E,D,U),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,E,D){let U=D.wireframe===!0,z=n[_.id];z===void 0&&(z={},n[_.id]=z);let O=z[E.id];O===void 0&&(O={},z[E.id]=O);let N=O[U];return N===void 0&&(N=f(l()),O[U]=N),N}function f(_){let E=[],D=[],U=[];for(let z=0;z<e;z++)E[z]=0,D[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:U,object:_,attributes:{},index:null}}function d(_,E,D,U){let z=r.attributes,O=E.attributes,N=0,X=D.getAttributes();for(let H in X)if(X[H].location>=0){let j=z[H],at=O[H];if(at===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),j===void 0||j.attribute!==at||at&&j.data!==at.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function g(_,E,D,U){let z={},O=E.attributes,N=0,X=D.getAttributes();for(let H in X)if(X[H].location>=0){let j=O[H];j===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(j=_.instanceColor));let at={};at.attribute=j,j&&j.data&&(at.data=j.data),z[H]=at,N++}r.attributes=z,r.attributesNum=N,r.index=U}function x(){let _=r.newAttributes;for(let E=0,D=_.length;E<D;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){let D=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;D[_]=1,U[_]===0&&(s.enableVertexAttribArray(_),U[_]=1),z[_]!==E&&(s.vertexAttribDivisor(_,E),z[_]=E)}function y(){let _=r.newAttributes,E=r.enabledAttributes;for(let D=0,U=E.length;D<U;D++)E[D]!==_[D]&&(s.disableVertexAttribArray(D),E[D]=0)}function w(_,E,D,U,z,O,N){N===!0?s.vertexAttribIPointer(_,E,D,z,O):s.vertexAttribPointer(_,E,D,U,z,O)}function b(_,E,D,U){x();let z=U.attributes,O=D.getAttributes(),N=E.defaultAttributeValues;for(let X in O){let H=O[X];if(H.location>=0){let J=z[X];if(J===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(J=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(J=_.instanceColor)),J!==void 0){let j=J.normalized,at=J.itemSize,ft=t.get(J);if(ft===void 0)continue;let Bt=ft.buffer,te=ft.type,Yt=ft.bytesPerElement,k=te===s.INT||te===s.UNSIGNED_INT||J.gpuType===uo;if(J.isInterleavedBufferAttribute){let $=J.data,st=$.stride,gt=J.offset;if($.isInstancedInterleavedBuffer){for(let dt=0;dt<H.locationSize;dt++)p(H.location+dt,$.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let dt=0;dt<H.locationSize;dt++)m(H.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let dt=0;dt<H.locationSize;dt++)w(H.location+dt,at/H.locationSize,te,j,st*Yt,(gt+at/H.locationSize*dt)*Yt,k)}else{if(J.isInstancedBufferAttribute){for(let $=0;$<H.locationSize;$++)p(H.location+$,J.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let $=0;$<H.locationSize;$++)m(H.location+$);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let $=0;$<H.locationSize;$++)w(H.location+$,at/H.locationSize,te,j,at*Yt,at/H.locationSize*$*Yt,k)}}else if(N!==void 0){let j=N[X];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(H.location,j);break;case 3:s.vertexAttrib3fv(H.location,j);break;case 4:s.vertexAttrib4fv(H.location,j);break;default:s.vertexAttrib1fv(H.location,j)}}}}y()}function A(){L();for(let _ in n){let E=n[_];for(let D in E){let U=E[D];for(let z in U)h(U[z].object),delete U[z];delete E[D]}delete n[_]}}function v(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let D in E){let U=E[D];for(let z in U)h(U[z].object),delete U[z];delete E[D]}delete n[_.id]}function R(_){for(let E in n){let D=n[E];if(D[_.id]===void 0)continue;let U=D[_.id];for(let z in U)h(U[z].object),delete U[z];delete D[_.id]}}function L(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function W0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function q0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==gn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let L=R===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==zn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!L)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,v=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:A,maxSamples:v}}function X0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Hn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,w=y*4,b=p.clippingState||null;l.value=b,b=h(g,f,w,d);for(let A=0;A!==w;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=d;w!==x;++w,b+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Y0(s){let t=new WeakMap;function e(a,o){return o===lo?a.mapping=ts:o===co&&(a.mapping=es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===lo||o===co)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ka(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Xs=4,Bu=[.125,.215,.35,.446,.526,.582],os=20,Ec=new ji,Vu=new It,Cc=null,Rc=0,Ic=0,Pc=!1,as=(1+Math.sqrt(5))/2,qs=1/as,Hu=[new I(-as,qs,0),new I(as,qs,0),new I(-qs,0,as),new I(qs,0,as),new I(0,as,-qs),new I(0,as,qs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Z0=new I,Zs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Z0}=r;Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Rc,Ic),this._renderer.xr.enabled=Pc,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Hs,format:gn,colorSpace:Zi,depthBuffer:!1},i=Gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$0(r)),this._blurMaterial=J0(r,t,e)}return i}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Ec)}_sceneToCubeUV(t,e,n,i,r){let l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Vu),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ai({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new fe(new Ei,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Vu),p=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let A=this._cubeSize;Jo(i,b*A,w>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ts||t.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Jo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ec)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hu[(i-r-1)%Hu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],y=0;for(let R=0;R<os;++R){let L=R/x,S=Math.exp(-L*L/2);p.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let b=this._sizeLods[i],A=3*b*(i>w-Xs?i-w+Xs:0),v=4*(this._cubeSize-b);Jo(e,A,v,3*b,2*b),l.setRenderTarget(e),l.render(u,Ec)}};function $0(s){let t=[],e=[],n=[],i=s,r=s-Xs+1+Bu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Xs?l=Bu[a-s+Xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),w=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let v=0;v<d;v++){let R=v%3*2/3-1,L=v>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(S,x*g*v),w.set(f,m*g*v);let _=[v,v,v,v,v,v];b.set(_,p*g*v)}let A=new Re;A.setAttribute("position",new ye(y,x)),A.setAttribute("uv",new ye(w,m)),A.setAttribute("faceIndex",new ye(b,p)),t.push(A),i>Xs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gu(s,t,e){let n=new Tn(s,t,e);return n.texture.mapping=Br,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function J0(s,t,e){let n=new Float32Array(os),i=new I(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Wu(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function qu(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function K0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===lo||l===co,h=l===ts||l===es;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Zs(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Zs(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Q0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function j0(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let w=0,b=y.length;w<b;w+=3){let A=y[w+0],v=y[w+1],R=y[w+2];f.push(A,v,v,R,R,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let w=0,b=y.length/3-1;w<b;w+=3){let A=w+0,v=w+1,R=w+2;f.push(A,v,v,R,R,A)}}else return;let m=new(bc(f)?Ar:Tr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function tg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function eg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ng(s,t,e){let n=new WeakMap,i=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let b=o.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let v=new Float32Array(b*A*4*u),R=new Sr(v,b,A,u);R.type=En,R.needsUpdate=!0;let L=w*4;for(let _=0;_<u;_++){let E=m[_],D=p[_],U=y[_],z=b*A*4*_;for(let O=0;O<E.count;O++){let N=O*L;d===!0&&(i.fromBufferAttribute(E,O),v[z+N+0]=i.x,v[z+N+1]=i.y,v[z+N+2]=i.z,v[z+N+3]=0),g===!0&&(i.fromBufferAttribute(D,O),v[z+N+4]=i.x,v[z+N+5]=i.y,v[z+N+6]=i.z,v[z+N+7]=0),x===!0&&(i.fromBufferAttribute(U,O),v[z+N+8]=i.x,v[z+N+9]=i.y,v[z+N+10]=i.z,v[z+N+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new Zt(b,A)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ig(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var uf=new qe,Xu=new Dr(1,1),ff=new Sr,df=new za,pf=new Cr,Yu=[],Zu=[],$u=new Float32Array(16),Ju=new Float32Array(9),Ku=new Float32Array(4);function $s(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Yu[i];if(r===void 0&&(r=new Float32Array(i),Yu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function jo(s,t){let e=Zu[t];e===void 0&&(e=new Int32Array(t),Zu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Ne(e,n))return;Ku.set(n),s.uniformMatrix2fv(this.addr,!1,Ku),ze(e,n)}}function cg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Ne(e,n))return;Ju.set(n),s.uniformMatrix3fv(this.addr,!1,Ju),ze(e,n)}}function hg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Ne(e,n))return;$u.set(n),s.uniformMatrix4fv(this.addr,!1,$u),ze(e,n)}}function ug(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function mg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Xu.compareFunction=_c,r=Xu):r=uf,e.setTexture2D(t||r,i)}function vg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||df,i)}function Mg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pf,i)}function bg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ff,i)}function Sg(s){switch(s){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}function wg(s,t){s.uniform1fv(this.addr,t)}function Tg(s,t){let e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function Ag(s,t){let e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function Eg(s,t){let e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function Cg(s,t){let e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rg(s,t){let e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ig(s,t){let e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pg(s,t){s.uniform1iv(this.addr,t)}function Lg(s,t){s.uniform2iv(this.addr,t)}function Dg(s,t){s.uniform3iv(this.addr,t)}function Ug(s,t){s.uniform4iv(this.addr,t)}function Fg(s,t){s.uniform1uiv(this.addr,t)}function Ng(s,t){s.uniform2uiv(this.addr,t)}function zg(s,t){s.uniform3uiv(this.addr,t)}function Og(s,t){s.uniform4uiv(this.addr,t)}function kg(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||uf,r[a])}function Bg(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||df,r[a])}function Vg(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||pf,r[a])}function Hg(s,t,e){let n=this.cache,i=t.length,r=jo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ff,r[a])}function Gg(s){switch(s){case 5126:return wg;case 35664:return Tg;case 35665:return Ag;case 35666:return Eg;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Ng;case 36295:return zg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}var Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}},Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Qu(s,t){s.seq.push(t),s.map[t.id]=t}function Wg(s,t,e){let n=s.name,i=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),a=Lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Qu(e,c===void 0?new Dc(o,s,t):new Uc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Fc(o),Qu(e,u)),e=u}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Wg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ju(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var qg=37297,Xg=0;function Yg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var tf=new Vt;function Zg(s){ae._getMatrix(tf,ae.workingColorSpace,s);let t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case vr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ef(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Yg(s.getShaderSource(t),o)}else return r}function $g(s,t){let e=Zg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jg(s,t){let e;switch(t){case xu:e="Linear";break;case _u:e="Reinhard";break;case yu:e="Cineon";break;case oo:e="ACESFilmic";break;case Mu:e="AgX";break;case bu:e="Neutral";break;case vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ko=new I;function Kg(){ae.getLuminanceCoefficients(Ko);let s=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function jg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Xr(s){return s!==""}function nf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(s){return s.replace(ex,ix)}var nx=new Map;function ix(s,t){let e=qt[t];if(e===void 0){let n=nx.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nc(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(s){return s.replace(sx,rx)}function rx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function af(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ax(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Qa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function ox(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case Br:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===es&&(t="ENVMAP_MODE_REFRACTION"),t}function cx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ao:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function hx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ux(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ax(e),c=ox(e),h=lx(e),u=cx(e),f=hx(e),d=Qg(e),g=jg(r),x=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?qt.tonemapping_pars_fragment:"",e.toneMapping!==hi?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Nc(a),a=nf(a,e),a=sf(a,e),o=Nc(o),o=nf(o,e),o=sf(o,e),a=rf(a),o=rf(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=y+m+a,b=y+p+o,A=ju(i,i.VERTEX_SHADER,w),v=ju(i,i.FRAGMENT_SHADER,b);i.attachShader(x,A),i.attachShader(x,v),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(E){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",U=i.getShaderInfoLog(A)||"",z=i.getShaderInfoLog(v)||"",O=D.trim(),N=U.trim(),X=z.trim(),H=!0,J=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,v);else{let j=ef(i,A,"vertex"),at=ef(i,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+j+`
`+at)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||X==="")&&(J=!1);J&&(E.diagnostics={runnable:H,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(A),i.deleteShader(v),L=new Ys(i,x),S=tx(i,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,qg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=v,this}var fx=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oc(t),e.set(t,n)),n}},Oc=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function dx(s,t,e,n,i,r,a){let o=new wr,l=new zc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,E,D,U){let z=D.fog,O=U.geometry,N=S.isMeshStandardMaterial?D.environment:null,X=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),H=X&&X.mapping===Br?X.image.height:null,J=g[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=j!==void 0?j.length:0,ft=0;O.morphAttributes.position!==void 0&&(ft=1),O.morphAttributes.normal!==void 0&&(ft=2),O.morphAttributes.color!==void 0&&(ft=3);let Bt,te,Yt,k;if(J){let he=Xn[J];Bt=he.vertexShader,te=he.fragmentShader}else Bt=S.vertexShader,te=S.fragmentShader,l.update(S),Yt=l.getVertexShaderID(S),k=l.getFragmentShaderID(S);let $=s.getRenderTarget(),st=s.state.buffers.depth.getReversed(),gt=U.isInstancedMesh===!0,dt=U.isBatchedMesh===!0,Ot=!!S.map,Qt=!!S.matcap,P=!!X,se=!!S.aoMap,Nt=!!S.lightMap,Pt=!!S.bumpMap,yt=!!S.normalMap,Te=!!S.displacementMap,vt=!!S.emissiveMap,Wt=!!S.metalnessMap,Ve=!!S.roughnessMap,Le=S.anisotropy>0,C=S.clearcoat>0,M=S.dispersion>0,G=S.iridescence>0,Z=S.sheen>0,Q=S.transmission>0,Y=Le&&!!S.anisotropyMap,Tt=C&&!!S.clearcoatMap,rt=C&&!!S.clearcoatNormalMap,Mt=C&&!!S.clearcoatRoughnessMap,St=G&&!!S.iridescenceMap,nt=G&&!!S.iridescenceThicknessMap,ut=Z&&!!S.sheenColorMap,Dt=Z&&!!S.sheenRoughnessMap,wt=!!S.specularMap,ct=!!S.specularColorMap,Ht=!!S.specularIntensityMap,F=Q&&!!S.transmissionMap,it=Q&&!!S.thicknessMap,ot=!!S.gradientMap,mt=!!S.alphaMap,tt=S.alphaTest>0,K=!!S.alphaHash,_t=!!S.extensions,kt=hi;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(kt=s.toneMapping);let Me={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:te,defines:S.defines,customVertexShaderID:Yt,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:dt,batchingColor:dt&&U._colorsTexture!==null,instancing:gt,instancingColor:gt&&U.instanceColor!==null,instancingMorph:gt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Zi,alphaToCoverage:!!S.alphaToCoverage,map:Ot,matcap:Qt,envMap:P,envMapMode:P&&X.mapping,envMapCubeUVHeight:H,aoMap:se,lightMap:Nt,bumpMap:Pt,normalMap:yt,displacementMap:f&&Te,emissiveMap:vt,normalMapObjectSpace:yt&&S.normalMapType===Eu,normalMapTangentSpace:yt&&S.normalMapType===Yo,metalnessMap:Wt,roughnessMap:Ve,anisotropy:Le,anisotropyMap:Y,clearcoat:C,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:M,iridescence:G,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:Z,sheenColorMap:ut,sheenRoughnessMap:Dt,specularMap:wt,specularColorMap:ct,specularIntensityMap:Ht,transmission:Q,transmissionMap:F,thicknessMap:it,gradientMap:ot,opaque:S.transparent===!1&&S.blending===Xi&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:tt,alphaHash:K,combine:S.combine,mapUv:Ot&&x(S.map.channel),aoMapUv:se&&x(S.aoMap.channel),lightMapUv:Nt&&x(S.lightMap.channel),bumpMapUv:Pt&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:Te&&x(S.displacementMap.channel),emissiveMapUv:vt&&x(S.emissiveMap.channel),metalnessMapUv:Wt&&x(S.metalnessMap.channel),roughnessMapUv:Ve&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Tt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(S.sheenRoughnessMap.channel),specularMapUv:wt&&x(S.specularMap.channel),specularColorMapUv:ct&&x(S.specularColorMap.channel),specularIntensityMapUv:Ht&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:it&&x(S.thicknessMap.channel),alphaMapUv:mt&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||Le),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Ot||mt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ft,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:kt,decodeVideoTexture:Ot&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:vt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fe,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&S.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)_.push(E),_.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(y(_,S),w(_,S),_.push(s.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function w(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function b(S){let _=g[S.type],E;if(_){let D=Xn[_];E=Ou.clone(D.uniforms)}else E=S.uniforms;return E}function A(S,_){let E;for(let D=0,U=h.length;D<U;D++){let z=h[D];if(z.cacheKey===_){E=z,++E.usedTimes;break}}return E===void 0&&(E=new ux(s,_,S,r),h.push(E)),E}function v(S){if(--S.usedTimes===0){let _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:v,releaseShaderCache:R,programs:h,dispose:L}}function px(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function mx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function of(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||mx),n.length>1&&n.sort(f||of),i.length>1&&i.sort(f||of)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function gx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new lf,s.set(n,[a])):i>=r.length?(a=new lf,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function xx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new It};break;case"SpotLight":e={position:new I,direction:new I,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function _x(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var yx=0;function vx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Mx(s){let t=new xx,e=_x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new $t,a=new $t;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,w=0,b=0,A=0,v=0,R=0;c.sort(vx);for(let S=0,_=c.length;S<_;S++){let E=c[S],D=E.color,U=E.intensity,z=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=D.r*U,u+=D.g*U,f+=D.b*U;else if(E.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(E.sh.coefficients[N],U);R++}else if(E.isDirectionalLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let X=E.shadow,H=e.get(E);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=E.shadow.matrix,y++}n.directional[d]=N,d++}else if(E.isSpotLight){let N=t.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(D).multiplyScalar(U),N.distance=z,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,n.spot[x]=N;let X=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,X.updateMatrices(E),E.castShadow&&v++),n.spotLightMatrix[x]=X.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=O,b++}x++}else if(E.isRectAreaLight){let N=t.get(E);N.color.copy(D).multiplyScalar(U),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=N,m++}else if(E.isPointLight){let N=t.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let X=E.shadow,H=e.get(E);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=E.shadow.matrix,w++}n.point[g]=N,g++}else if(E.isHemisphereLight){let N=t.get(E);N.skyColor.copy(E.color).multiplyScalar(U),N.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=N,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==w||L.numSpotShadows!==b||L.numSpotMaps!==A||L.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+A-v,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=R,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=w,L.numSpotShadows=b,L.numSpotMaps=A,L.numLightProbes=R,n.version=yx++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let w=c[p];if(w.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(w.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function cf(s){let t=new Mx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function bx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new cf(s),t.set(i,[o])):r>=a.length?(o=new cf(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`;function Tx(s,t,e){let n=new Fs,i=new Zt,r=new Zt,a=new ue,o=new Ba({depthPacking:Au}),l=new Va,c={},h=e.maxTextureSize,u={[ri]:Ge,[Ge]:ri,[Fe]:Fe},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Sx,fragmentShader:wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let p=this.type;this.render=function(v,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let S=s.getRenderTarget(),_=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==Wn&&this.type===Wn,z=p===Wn&&this.type!==Wn;for(let O=0,N=v.length;O<N;O++){let X=v[O],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let J=H.getFrameExtents();if(i.multiply(J),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,H.mapSize.y=r.y)),H.map===null||U===!0||z===!0){let at=this.type!==Wn?{minFilter:rn,magFilter:rn}:{};H.map!==null&&H.map.dispose(),H.map=new Tn(i.x,i.y,at),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let j=H.getViewportCount();for(let at=0;at<j;at++){let ft=H.getViewport(at);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),D.viewport(a),H.updateMatrices(X,at),n=H.getFrustum(),b(R,L,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===Wn&&y(H,L),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,_,E)};function y(v,R){let L=t.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Tn(i.x,i.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(R,null,L,f,x,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(R,null,L,d,x,null)}function w(v,R,L,S){let _=null,E=L.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(E!==void 0)_=E;else if(_=L.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=_.uuid,U=R.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let O=z[U];O===void 0&&(O=_.clone(),z[U]=O,R.addEventListener("dispose",A)),_=O}if(_.visible=R.visible,_.wireframe=R.wireframe,S===Wn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=s.properties.get(_);D.light=L}return _}function b(v,R,L,S,_){if(v.visible===!1)return;if(v.layers.test(R.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&_===Wn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,v.matrixWorld);let U=t.update(v),z=v.material;if(Array.isArray(z)){let O=U.groups;for(let N=0,X=O.length;N<X;N++){let H=O[N],J=z[H.materialIndex];if(J&&J.visible){let j=w(v,J,S,_);v.onBeforeShadow(s,v,R,L,U,j,H),s.renderBufferDirect(L,null,U,j,v,H),v.onAfterShadow(s,v,R,L,U,j,H)}}}else if(z.visible){let O=w(v,z,S,_);v.onBeforeShadow(s,v,R,L,U,O,null),s.renderBufferDirect(L,null,U,O,v,null),v.onAfterShadow(s,v,R,L,U,O,null)}}let D=v.children;for(let U=0,z=D.length;U<z;U++)b(D[U],R,L,S,_)}function A(v){v.target.removeEventListener("dispose",A);for(let L in c){let S=c[L],_=v.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var Ax={[ja]:to,[eo]:so,[no]:ro,[Yi]:io,[to]:ja,[so]:eo,[ro]:no,[io]:Yi};function Ex(s,t){function e(){let F=!1,it=new ue,ot=null,mt=new ue(0,0,0,0);return{setMask:function(tt){ot!==tt&&!F&&(s.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){F=tt},setClear:function(tt,K,_t,kt,Me){Me===!0&&(tt*=kt,K*=kt,_t*=kt),it.set(tt,K,_t,kt),mt.equals(it)===!1&&(s.clearColor(tt,K,_t,kt),mt.copy(it))},reset:function(){F=!1,ot=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,ot=null,mt=null,tt=null;return{setReversed:function(K){if(it!==K){let _t=t.get("EXT_clip_control");K?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),it=K;let kt=tt;tt=null,this.setClear(kt)}},getReversed:function(){return it},setTest:function(K){K?$(s.DEPTH_TEST):st(s.DEPTH_TEST)},setMask:function(K){ot!==K&&!F&&(s.depthMask(K),ot=K)},setFunc:function(K){if(it&&(K=Ax[K]),mt!==K){switch(K){case ja:s.depthFunc(s.NEVER);break;case to:s.depthFunc(s.ALWAYS);break;case eo:s.depthFunc(s.LESS);break;case Yi:s.depthFunc(s.LEQUAL);break;case no:s.depthFunc(s.EQUAL);break;case io:s.depthFunc(s.GEQUAL);break;case so:s.depthFunc(s.GREATER);break;case ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}mt=K}},setLocked:function(K){F=K},setClear:function(K){tt!==K&&(it&&(K=1-K),s.clearDepth(K),tt=K)},reset:function(){F=!1,ot=null,mt=null,tt=null,it=!1}}}function i(){let F=!1,it=null,ot=null,mt=null,tt=null,K=null,_t=null,kt=null,Me=null;return{setTest:function(he){F||(he?$(s.STENCIL_TEST):st(s.STENCIL_TEST))},setMask:function(he){it!==he&&!F&&(s.stencilMask(he),it=he)},setFunc:function(he,Qn,Vn){(ot!==he||mt!==Qn||tt!==Vn)&&(s.stencilFunc(he,Qn,Vn),ot=he,mt=Qn,tt=Vn)},setOp:function(he,Qn,Vn){(K!==he||_t!==Qn||kt!==Vn)&&(s.stencilOp(he,Qn,Vn),K=he,_t=Qn,kt=Vn)},setLocked:function(he){F=he},setClear:function(he){Me!==he&&(s.clearStencil(he),Me=he)},reset:function(){F=!1,it=null,ot=null,mt=null,tt=null,K=null,_t=null,kt=null,Me=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,w=null,b=null,A=null,v=null,R=new It(0,0,0),L=0,S=!1,_=null,E=null,D=null,U=null,z=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=X>=2);let J=null,j={},at=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),Bt=new ue().fromArray(at),te=new ue().fromArray(ft);function Yt(F,it,ot,mt){let tt=new Uint8Array(4),K=s.createTexture();s.bindTexture(F,K),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _t=0;_t<ot;_t++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,mt,0,s.RGBA,s.UNSIGNED_BYTE,tt):s.texImage2D(it+_t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,tt);return K}let k={};k[s.TEXTURE_2D]=Yt(s.TEXTURE_2D,s.TEXTURE_2D,1),k[s.TEXTURE_CUBE_MAP]=Yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[s.TEXTURE_2D_ARRAY]=Yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),k[s.TEXTURE_3D]=Yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(s.DEPTH_TEST),a.setFunc(Yi),Pt(!1),yt(ac),$(s.CULL_FACE),se(ci);function $(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function st(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function gt(F,it){return u[F]!==it?(s.bindFramebuffer(F,it),u[F]=it,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=it),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=it),!0):!1}function dt(F,it){let ot=d,mt=!1;if(F){ot=f.get(it),ot===void 0&&(ot=[],f.set(it,ot));let tt=F.textures;if(ot.length!==tt.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let K=0,_t=tt.length;K<_t;K++)ot[K]=s.COLOR_ATTACHMENT0+K;ot.length=tt.length,mt=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,mt=!0);mt&&s.drawBuffers(ot)}function Ot(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let Qt={[Ti]:s.FUNC_ADD,[Qh]:s.FUNC_SUBTRACT,[jh]:s.FUNC_REVERSE_SUBTRACT};Qt[tu]=s.MIN,Qt[eu]=s.MAX;let P={[nu]:s.ZERO,[iu]:s.ONE,[su]:s.SRC_COLOR,[Pa]:s.SRC_ALPHA,[hu]:s.SRC_ALPHA_SATURATE,[lu]:s.DST_COLOR,[au]:s.DST_ALPHA,[ru]:s.ONE_MINUS_SRC_COLOR,[La]:s.ONE_MINUS_SRC_ALPHA,[cu]:s.ONE_MINUS_DST_COLOR,[ou]:s.ONE_MINUS_DST_ALPHA,[uu]:s.CONSTANT_COLOR,[fu]:s.ONE_MINUS_CONSTANT_COLOR,[du]:s.CONSTANT_ALPHA,[pu]:s.ONE_MINUS_CONSTANT_ALPHA};function se(F,it,ot,mt,tt,K,_t,kt,Me,he){if(F===ci){x===!0&&(st(s.BLEND),x=!1);return}if(x===!1&&($(s.BLEND),x=!0),F!==Kh){if(F!==m||he!==S){if((p!==Ti||b!==Ti)&&(s.blendEquation(s.FUNC_ADD),p=Ti,b=Ti),he)switch(F){case Xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFunc(s.ONE,s.ONE);break;case lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,w=null,A=null,v=null,R.set(0,0,0),L=0,m=F,S=he}return}tt=tt||it,K=K||ot,_t=_t||mt,(it!==p||tt!==b)&&(s.blendEquationSeparate(Qt[it],Qt[tt]),p=it,b=tt),(ot!==y||mt!==w||K!==A||_t!==v)&&(s.blendFuncSeparate(P[ot],P[mt],P[K],P[_t]),y=ot,w=mt,A=K,v=_t),(kt.equals(R)===!1||Me!==L)&&(s.blendColor(kt.r,kt.g,kt.b,Me),R.copy(kt),L=Me),m=F,S=!1}function Nt(F,it){F.side===Fe?st(s.CULL_FACE):$(s.CULL_FACE);let ot=F.side===Ge;it&&(ot=!ot),Pt(ot),F.blending===Xi&&F.transparent===!1?se(ci):se(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;o.setTest(mt),mt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):st(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(F){_!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),_=F)}function yt(F){F!==$h?($(s.CULL_FACE),F!==E&&(F===ac?s.cullFace(s.BACK):F===Jh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):st(s.CULL_FACE),E=F}function Te(F){F!==D&&(N&&s.lineWidth(F),D=F)}function vt(F,it,ot){F?($(s.POLYGON_OFFSET_FILL),(U!==it||z!==ot)&&(s.polygonOffset(it,ot),U=it,z=ot)):st(s.POLYGON_OFFSET_FILL)}function Wt(F){F?$(s.SCISSOR_TEST):st(s.SCISSOR_TEST)}function Ve(F){F===void 0&&(F=s.TEXTURE0+O-1),J!==F&&(s.activeTexture(F),J=F)}function Le(F,it,ot){ot===void 0&&(J===null?ot=s.TEXTURE0+O-1:ot=J);let mt=j[ot];mt===void 0&&(mt={type:void 0,texture:void 0},j[ot]=mt),(mt.type!==F||mt.texture!==it)&&(J!==ot&&(s.activeTexture(ot),J=ot),s.bindTexture(F,it||k[F]),mt.type=F,mt.texture=it)}function C(){let F=j[J];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(F){Bt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Bt.copy(F))}function Dt(F){te.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),te.copy(F))}function wt(F,it){let ot=c.get(it);ot===void 0&&(ot=new WeakMap,c.set(it,ot));let mt=ot.get(F);mt===void 0&&(mt=s.getUniformBlockIndex(it,F.name),ot.set(F,mt))}function ct(F,it){let mt=c.get(it).get(F);l.get(it)!==mt&&(s.uniformBlockBinding(it,mt,F.__bindingPointIndex),l.set(it,mt))}function Ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,j={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,w=null,b=null,A=null,v=null,R=new It(0,0,0),L=0,S=!1,_=null,E=null,D=null,U=null,z=null,Bt.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:st,bindFramebuffer:gt,drawBuffers:dt,useProgram:Ot,setBlending:se,setMaterial:Nt,setFlipSided:Pt,setCullFace:yt,setLineWidth:Te,setPolygonOffset:vt,setScissorTest:Wt,activeTexture:Ve,bindTexture:Le,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:St,texImage3D:nt,updateUBOMapping:wt,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:Mt,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Tt,scissor:ut,viewport:Dt,reset:Ht}}function Cx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return d?new OffscreenCanvas(C,M):br("canvas")}function x(C,M,G){let Z=1,Q=Le(C);if((Q.width>G||Q.height>G)&&(Z=G/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(Z*Q.width),Tt=Math.floor(Z*Q.height);u===void 0&&(u=g(Y,Tt));let rt=M?g(Y,Tt):u;return rt.width=Y,rt.height=Tt,rt.getContext("2d").drawImage(C,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Tt+")."),rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(C,M,G,Z,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=M;if(M===s.RED&&(G===s.FLOAT&&(Y=s.R32F),G===s.HALF_FLOAT&&(Y=s.R16F),G===s.UNSIGNED_BYTE&&(Y=s.R8)),M===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.R8UI),G===s.UNSIGNED_SHORT&&(Y=s.R16UI),G===s.UNSIGNED_INT&&(Y=s.R32UI),G===s.BYTE&&(Y=s.R8I),G===s.SHORT&&(Y=s.R16I),G===s.INT&&(Y=s.R32I)),M===s.RG&&(G===s.FLOAT&&(Y=s.RG32F),G===s.HALF_FLOAT&&(Y=s.RG16F),G===s.UNSIGNED_BYTE&&(Y=s.RG8)),M===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RG8UI),G===s.UNSIGNED_SHORT&&(Y=s.RG16UI),G===s.UNSIGNED_INT&&(Y=s.RG32UI),G===s.BYTE&&(Y=s.RG8I),G===s.SHORT&&(Y=s.RG16I),G===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),G===s.UNSIGNED_INT&&(Y=s.RGB32UI),G===s.BYTE&&(Y=s.RGB8I),G===s.SHORT&&(Y=s.RGB16I),G===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),G===s.UNSIGNED_INT&&(Y=s.RGBA32UI),G===s.BYTE&&(Y=s.RGBA8I),G===s.SHORT&&(Y=s.RGBA16I),G===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){let Tt=Q?vr:ae.getTransfer(Z);G===s.FLOAT&&(Y=s.RGBA32F),G===s.HALF_FLOAT&&(Y=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Y=Tt===pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(C,M){let G;return C?M===null||M===Di||M===Gs?G=s.DEPTH24_STENCIL8:M===En?G=s.DEPTH32F_STENCIL8:M===Vs&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Di||M===Gs?G=s.DEPTH_COMPONENT24:M===En?G=s.DEPTH_COMPONENT32F:M===Vs&&(G=s.DEPTH_COMPONENT16),G}function A(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==rn&&C.minFilter!==Un?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function v(C){let M=C.target;M.removeEventListener("dispose",v),L(M),M.isVideoTexture&&h.delete(M)}function R(C){let M=C.target;M.removeEventListener("dispose",R),_(M)}function L(C){let M=n.get(C);if(M.__webglInit===void 0)return;let G=C.source,Z=f.get(G);if(Z){let Q=Z[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(C),Object.keys(Z).length===0&&f.delete(G)}n.remove(C)}function S(C){let M=n.get(C);s.deleteTexture(M.__webglTexture);let G=C.source,Z=f.get(G);delete Z[M.__cacheKey],a.memory.textures--}function _(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let Q=0;Q<M.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)s.deleteFramebuffer(M.__webglFramebuffer[Z]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=C.textures;for(let Z=0,Q=G.length;Z<Q;Z++){let Y=n.get(G[Z]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(G[Z])}n.remove(C)}let E=0;function D(){E=0}function U(){let C=E;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),E+=1,C}function z(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function O(C,M){let G=n.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(G,C,M);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+M)}function N(C,M){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){k(G,C,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+M)}function X(C,M){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){k(G,C,M);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+M)}function H(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){$(G,C,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+M)}let J={[Es]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[Da]:s.MIRRORED_REPEAT},j={[rn]:s.NEAREST,[wu]:s.NEAREST_MIPMAP_NEAREST,[Vr]:s.NEAREST_MIPMAP_LINEAR,[Un]:s.LINEAR,[ho]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},at={[Cu]:s.NEVER,[Uu]:s.ALWAYS,[Ru]:s.LESS,[_c]:s.LEQUAL,[Iu]:s.EQUAL,[Du]:s.GEQUAL,[Pu]:s.GREATER,[Lu]:s.NOTEQUAL};function ft(C,M){if(M.type===En&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Un||M.magFilter===ho||M.magFilter===Vr||M.magFilter===qn||M.minFilter===Un||M.minFilter===ho||M.minFilter===Vr||M.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,J[M.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,J[M.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,J[M.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,j[M.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,j[M.minFilter]),M.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,at[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===rn||M.minFilter!==Vr&&M.minFilter!==qn||M.type===En&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",v));let Z=M.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let Y=z(M);if(Y!==C.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Y].usedTimes++;let Tt=Q[C.__cacheKey];Tt!==void 0&&(Q[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&S(M)),C.__cacheKey=Y,C.__webglTexture=Q[Y].texture}return G}function te(C,M,G){return Math.floor(Math.floor(C/G)/M)}function Yt(C,M,G,Z){let Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,G,Z,M.data);else{Y.sort((nt,ut)=>nt.start-ut.start);let Tt=0;for(let nt=1;nt<Y.length;nt++){let ut=Y[Tt],Dt=Y[nt],wt=ut.start+ut.count,ct=te(Dt.start,M.width,4),Ht=te(ut.start,M.width,4);Dt.start<=wt+1&&ct===Ht&&te(Dt.start+Dt.count-1,M.width,4)===ct?ut.count=Math.max(ut.count,Dt.start+Dt.count-ut.start):(++Tt,Y[Tt]=Dt)}Y.length=Tt+1;let rt=s.getParameter(s.UNPACK_ROW_LENGTH),Mt=s.getParameter(s.UNPACK_SKIP_PIXELS),St=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let nt=0,ut=Y.length;nt<ut;nt++){let Dt=Y[nt],wt=Math.floor(Dt.start/4),ct=Math.ceil(Dt.count/4),Ht=wt%M.width,F=Math.floor(wt/M.width),it=ct,ot=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ht),s.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,Ht,F,it,ot,G,Z,M.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,rt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),s.pixelStorei(s.UNPACK_SKIP_ROWS,St)}}function k(C,M,G){let Z=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=Bt(C,M),Y=M.source;e.bindTexture(Z,C.__webglTexture,s.TEXTURE0+G);let Tt=n.get(Y);if(Y.version!==Tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+G);let rt=ae.getPrimaries(ae.workingColorSpace),Mt=M.colorSpace===Cn?null:ae.getPrimaries(M.colorSpace),St=M.colorSpace===Cn||rt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=x(M.image,!1,i.maxTextureSize);nt=Ve(M,nt);let ut=r.convert(M.format,M.colorSpace),Dt=r.convert(M.type),wt=w(M.internalFormat,ut,Dt,M.colorSpace,M.isVideoTexture);ft(Z,M);let ct,Ht=M.mipmaps,F=M.isVideoTexture!==!0,it=Tt.__version===void 0||Q===!0,ot=Y.dataReady,mt=A(M,nt);if(M.isDepthTexture)wt=b(M.format===Ws,M.type),it&&(F?e.texStorage2D(s.TEXTURE_2D,1,wt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,wt,nt.width,nt.height,0,ut,Dt,null));else if(M.isDataTexture)if(Ht.length>0){F&&it&&e.texStorage2D(s.TEXTURE_2D,mt,wt,Ht[0].width,Ht[0].height);for(let tt=0,K=Ht.length;tt<K;tt++)ct=Ht[tt],F?ot&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Dt,ct.data):e.texImage2D(s.TEXTURE_2D,tt,wt,ct.width,ct.height,0,ut,Dt,ct.data);M.generateMipmaps=!1}else F?(it&&e.texStorage2D(s.TEXTURE_2D,mt,wt,nt.width,nt.height),ot&&Yt(M,nt,ut,Dt)):e.texImage2D(s.TEXTURE_2D,0,wt,nt.width,nt.height,0,ut,Dt,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){F&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,wt,Ht[0].width,Ht[0].height,nt.depth);for(let tt=0,K=Ht.length;tt<K;tt++)if(ct=Ht[tt],M.format!==gn)if(ut!==null)if(F){if(ot)if(M.layerUpdates.size>0){let _t=Ac(ct.width,ct.height,M.format,M.type);for(let kt of M.layerUpdates){let Me=ct.data.subarray(kt*_t/ct.data.BYTES_PER_ELEMENT,(kt+1)*_t/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,kt,ct.width,ct.height,1,ut,Me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ut,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,wt,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ut,Dt,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,wt,ct.width,ct.height,nt.depth,0,ut,Dt,ct.data)}else{F&&it&&e.texStorage2D(s.TEXTURE_2D,mt,wt,Ht[0].width,Ht[0].height);for(let tt=0,K=Ht.length;tt<K;tt++)ct=Ht[tt],M.format!==gn?ut!==null?F?ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ot&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Dt,ct.data):e.texImage2D(s.TEXTURE_2D,tt,wt,ct.width,ct.height,0,ut,Dt,ct.data)}else if(M.isDataArrayTexture)if(F){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,wt,nt.width,nt.height,nt.depth),ot)if(M.layerUpdates.size>0){let tt=Ac(nt.width,nt.height,M.format,M.type);for(let K of M.layerUpdates){let _t=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,ut,Dt,_t)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ut,Dt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,nt.width,nt.height,nt.depth,0,ut,Dt,nt.data);else if(M.isData3DTexture)F?(it&&e.texStorage3D(s.TEXTURE_3D,mt,wt,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ut,Dt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,wt,nt.width,nt.height,nt.depth,0,ut,Dt,nt.data);else if(M.isFramebufferTexture){if(it)if(F)e.texStorage2D(s.TEXTURE_2D,mt,wt,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(s.TEXTURE_2D,_t,wt,tt,K,0,ut,Dt,null),tt>>=1,K>>=1}}else if(Ht.length>0){if(F&&it){let tt=Le(Ht[0]);e.texStorage2D(s.TEXTURE_2D,mt,wt,tt.width,tt.height)}for(let tt=0,K=Ht.length;tt<K;tt++)ct=Ht[tt],F?ot&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ut,Dt,ct):e.texImage2D(s.TEXTURE_2D,tt,wt,ut,Dt,ct);M.generateMipmaps=!1}else if(F){if(it){let tt=Le(nt);e.texStorage2D(s.TEXTURE_2D,mt,wt,tt.width,tt.height)}ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,Dt,nt)}else e.texImage2D(s.TEXTURE_2D,0,wt,ut,Dt,nt);m(M)&&p(Z),Tt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function $(C,M,G){if(M.image.length!==6)return;let Z=Bt(C,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let Y=n.get(Q);if(Q.version!==Y.__version||Z===!0){e.activeTexture(s.TEXTURE0+G);let Tt=ae.getPrimaries(ae.workingColorSpace),rt=M.colorSpace===Cn?null:ae.getPrimaries(M.colorSpace),Mt=M.colorSpace===Cn||Tt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let St=M.isCompressedTexture||M.image[0].isCompressedTexture,nt=M.image[0]&&M.image[0].isDataTexture,ut=[];for(let K=0;K<6;K++)!St&&!nt?ut[K]=x(M.image[K],!0,i.maxCubemapSize):ut[K]=nt?M.image[K].image:M.image[K],ut[K]=Ve(M,ut[K]);let Dt=ut[0],wt=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),Ht=w(M.internalFormat,wt,ct,M.colorSpace),F=M.isVideoTexture!==!0,it=Y.__version===void 0||Z===!0,ot=Q.dataReady,mt=A(M,Dt);ft(s.TEXTURE_CUBE_MAP,M);let tt;if(St){F&&it&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Ht,Dt.width,Dt.height);for(let K=0;K<6;K++){tt=ut[K].mipmaps;for(let _t=0;_t<tt.length;_t++){let kt=tt[_t];M.format!==gn?wt!==null?F?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,kt.width,kt.height,wt,kt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Ht,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,kt.width,kt.height,wt,ct,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Ht,kt.width,kt.height,0,wt,ct,kt.data)}}}else{if(tt=M.mipmaps,F&&it){tt.length>0&&mt++;let K=Le(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Ht,K.width,K.height)}for(let K=0;K<6;K++)if(nt){F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ut[K].width,ut[K].height,wt,ct,ut[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,ut[K].width,ut[K].height,0,wt,ct,ut[K].data);for(let _t=0;_t<tt.length;_t++){let Me=tt[_t].image[K].image;F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,Me.width,Me.height,wt,ct,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Ht,Me.width,Me.height,0,wt,ct,Me.data)}}else{F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,ct,ut[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,wt,ct,ut[K]);for(let _t=0;_t<tt.length;_t++){let kt=tt[_t];F?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,wt,ct,kt.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Ht,wt,ct,kt.image[K])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),Y.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function st(C,M,G,Z,Q,Y){let Tt=r.convert(G.format,G.colorSpace),rt=r.convert(G.type),Mt=w(G.internalFormat,Tt,rt,G.colorSpace),St=n.get(M),nt=n.get(G);if(nt.__renderTarget=M,!St.__hasExternalTextures){let ut=Math.max(1,M.width>>Y),Dt=Math.max(1,M.height>>Y);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,Mt,ut,Dt,M.depth,0,Tt,rt,null):e.texImage2D(Q,Y,Mt,ut,Dt,0,Tt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),vt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,nt.__webglTexture,0,Te(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,nt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(C,M,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),M.depthBuffer){let Z=M.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,Y=b(M.stencilBuffer,Q),Tt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=Te(M);vt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,Y,M.width,M.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,Y,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Y,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,C)}else{let Z=M.textures;for(let Q=0;Q<Z.length;Q++){let Y=Z[Q],Tt=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),Mt=w(Y.internalFormat,Tt,rt,Y.colorSpace),St=Te(M);G&&vt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,Mt,M.width,M.height):vt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,Mt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);let Q=Z.__webglTexture,Y=Te(M);if(M.depthTexture.format===Cs)vt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(M.depthTexture.format===Ws)vt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ot(C){let M=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=Z}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?dt(M.__webglFramebuffer[0],C):dt(M.__webglFramebuffer,C)}else if(G){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=s.createRenderbuffer(),gt(M.__webglDepthbuffer[Z],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Y)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),gt(M.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qt(C,M,G){let Z=n.get(C);M!==void 0&&st(Z.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ot(C)}function P(C){let M=C.texture,G=n.get(C),Z=n.get(M);C.addEventListener("dispose",R);let Q=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=M.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)G.__webglFramebuffer[rt][Mt]=s.createFramebuffer()}else G.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)G.__webglFramebuffer[rt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let rt=0,Mt=Q.length;rt<Mt;rt++){let St=n.get(Q[rt]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let Mt=Q[rt];G.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[rt]);let St=r.convert(Mt.format,Mt.colorSpace),nt=r.convert(Mt.type),ut=w(Mt.internalFormat,St,nt,Mt.colorSpace,C.isXRRenderTarget===!0),Dt=Te(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,ut,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,G.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),gt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),ft(s.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)st(G.__webglFramebuffer[rt][Mt],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else st(G.__webglFramebuffer[rt],C,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,Mt=Q.length;rt<Mt;rt++){let St=Q[rt],nt=n.get(St),ut=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),ft(ut,St),st(G.__webglFramebuffer,C,St,s.COLOR_ATTACHMENT0+rt,ut,0),m(St)&&p(ut)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),ft(rt,M),M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)st(G.__webglFramebuffer[Mt],C,M,s.COLOR_ATTACHMENT0,rt,Mt);else st(G.__webglFramebuffer,C,M,s.COLOR_ATTACHMENT0,rt,0);m(M)&&p(rt),e.unbindTexture()}C.depthBuffer&&Ot(C)}function se(C){let M=C.textures;for(let G=0,Z=M.length;G<Z;G++){let Q=M[G];if(m(Q)){let Y=y(C),Tt=n.get(Q).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}let Nt=[],Pt=[];function yt(C){if(C.samples>0){if(vt(C)===!1){let M=C.textures,G=C.width,Z=C.height,Q=s.COLOR_BUFFER_BIT,Y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(C),rt=M.length>1;if(rt)for(let St=0;St<M.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let Mt=C.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let St=0;St<M.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let nt=n.get(M[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,G,Z,0,0,G,Z,Q,s.NEAREST),l===!0&&(Nt.length=0,Pt.length=0,Nt.push(s.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Nt.push(Y),Pt.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Pt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<M.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[St]);let nt=n.get(M[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,nt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Te(C){return Math.min(i.maxSamples,C.samples)}function vt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Wt(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ve(C,M){let G=C.colorSpace,Z=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Zi&&G!==Cn&&(ae.getTransfer(G)===pe?(Z!==gn||Q!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=Qt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=st,this.useMultisampledRTT=vt}function Rx(s,t){function e(n,i=Cn){let r,a=ae.getTransfer(i);if(n===zn)return s.UNSIGNED_BYTE;if(n===fo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===po)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return s.BYTE;if(n===fc)return s.SHORT;if(n===Vs)return s.UNSIGNED_SHORT;if(n===uo)return s.INT;if(n===Di)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===Hs)return s.HALF_FLOAT;if(n===mc)return s.ALPHA;if(n===gc)return s.RGB;if(n===gn)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===Ws)return s.DEPTH_STENCIL;if(n===mo)return s.RED;if(n===go)return s.RED_INTEGER;if(n===xc)return s.RG;if(n===xo)return s.RG_INTEGER;if(n===_o)return s.RGBA_INTEGER;if(n===Hr||n===Gr||n===Wr||n===qr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===vo||n===Mo||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===wo||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===wo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ao||n===Eo||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===Fo||n===No||n===zo||n===Oo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===Vo||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Go||n===Wo||n===qo||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends ai{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new kc,p={},y=e.getContextAttributes(),w=null,b=null,A=[],v=[],R=new Zt,L=null,S=new Ze;S.viewport=new ue;let _=new Ze;_.viewport=new ue;let E=[S,_],D=new Ka,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let $=A[k];return $===void 0&&($=new Ds,A[k]=$),$.getTargetRaySpace()},this.getControllerGrip=function(k){let $=A[k];return $===void 0&&($=new Ds,A[k]=$),$.getGripSpace()},this.getHand=function(k){let $=A[k];return $===void 0&&($=new Ds,A[k]=$),$.getHandSpace()};function O(k){let $=v.indexOf(k.inputSource);if($===-1)return;let st=A[$];st!==void 0&&(st.update(k.inputSource,k.frame,c||a),st.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",X);for(let k=0;k<A.length;k++){let $=v[k];$!==null&&(v[k]=null,A[k].disconnect($))}U=null,z=null,m.reset();for(let k in p)delete p[k];t.setRenderTarget(w),d=null,f=null,u=null,i=null,b=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",N),i.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,gt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?Ws:Cs,gt=y.stencil?Gs:Di);let Ot={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Tn(f.textureWidth,f.textureHeight,{format:gn,type:zn,depthTexture:new Dr(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Tn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let $=0;$<k.removed.length;$++){let st=k.removed[$],gt=v.indexOf(st);gt>=0&&(v[gt]=null,A[gt].disconnect(st))}for(let $=0;$<k.added.length;$++){let st=k.added[$],gt=v.indexOf(st);if(gt===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=v.length){v.push(st),gt=Ot;break}else if(v[Ot]===null){v[Ot]=st,gt=Ot;break}if(gt===-1)break}let dt=A[gt];dt&&dt.connect(st)}}let H=new I,J=new I;function j(k,$,st){H.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(st.matrixWorld);let gt=H.distanceTo(J),dt=$.projectionMatrix.elements,Ot=st.projectionMatrix.elements,Qt=dt[14]/(dt[10]-1),P=dt[14]/(dt[10]+1),se=(dt[9]+1)/dt[5],Nt=(dt[9]-1)/dt[5],Pt=(dt[8]-1)/dt[0],yt=(Ot[8]+1)/Ot[0],Te=Qt*Pt,vt=Qt*yt,Wt=gt/(-Pt+yt),Ve=Wt*-Pt;if($.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ve),k.translateZ(Wt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),dt[10]===-1)k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Le=Qt+Wt,C=P+Wt,M=Te-Ve,G=vt+(gt-Ve),Z=se*P/C*Le,Q=Nt*P/C*Le;k.projectionMatrix.makePerspective(M,G,Z,Q,Le,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function at(k,$){$===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices($.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;let $=k.near,st=k.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(st=m.depthFar)),D.near=_.near=S.near=$,D.far=_.far=S.far=st,(U!==D.near||z!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,z=D.far),D.layers.mask=k.layers.mask|6,S.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let gt=k.parent,dt=D.cameras;at(D,gt);for(let Ot=0;Ot<dt.length;Ot++)at(dt[Ot],gt);dt.length===2?j(D,S,_):D.projectionMatrix.copy(S.projectionMatrix),ft(k,D,gt)};function ft(k,$,st){st===null?k.matrix.copy($.matrixWorld):(k.matrix.copy(st.matrixWorld),k.matrix.invert(),k.matrix.multiply($.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Rs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(k){return p[k]};let Bt=null;function te(k,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let st=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let gt=!1;st.length!==D.cameras.length&&(D.cameras.length=0,gt=!0);for(let P=0;P<st.length;P++){let se=st[P],Nt=null;if(d!==null)Nt=d.getViewport(se);else{let yt=u.getViewSubImage(f,se);Nt=yt.viewport,P===0&&(t.setRenderTargetTextures(b,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(b))}let Pt=E[P];Pt===void 0&&(Pt=new Ze,Pt.layers.enable(P),Pt.viewport=new ue,E[P]=Pt),Pt.matrix.fromArray(se.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(se.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),P===0&&(D.matrix.copy(Pt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),gt===!0&&D.cameras.push(Pt)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(st[0]);P&&P.isValid&&P.texture&&m.init(P,i.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<st.length;P++){let se=st[P].camera;if(se){let Nt=p[se];Nt||(Nt=new Ur,p[se]=Nt);let Pt=u.getCameraImage(se);Nt.sourceTexture=Pt}}}}for(let st=0;st<A.length;st++){let gt=v[st],dt=A[st];gt!==null&&dt!==void 0&&dt.update(gt,$,c||a)}Bt&&Bt(k,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Yt=new hf;Yt.setAnimationLoop(te),this.setAnimationLoop=function(k){Bt=k},this.dispose=function(){}}},rs=new an,Lx=new $t;function Dx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,rs.copy(b),rs.x*=-1,rs.y*=-1,rs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(rs)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ux(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let b=w.program;n.uniformBlockBinding(y,b)}function c(y,w){let b=i[y.id];b===void 0&&(g(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(y,A);let v=t.render.frame;r[y.id]!==v&&(f(y),r[y.id]=v)}function h(y){let w=u();y.__bindingPointIndex=w;let b=s.createBuffer(),A=y.__size,v=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let w=i[y.id],b=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let v=0,R=b.length;v<R;v++){let L=Array.isArray(b[v])?b[v]:[b[v]];for(let S=0,_=L.length;S<_;S++){let E=L[S];if(d(E,v,S,A)===!0){let D=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],z=0;for(let O=0;O<U.length;O++){let N=U[O],X=x(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,D+z,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,w,b,A){let v=y.value,R=w+"_"+b;if(A[R]===void 0)return typeof v=="number"||typeof v=="boolean"?A[R]=v:A[R]=v.clone(),!0;{let L=A[R];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return A[R]=v,!0}else if(L.equals(v)===!1)return L.copy(v),!0}return!1}function g(y){let w=y.uniforms,b=0,A=16;for(let R=0,L=w.length;R<L;R++){let S=Array.isArray(w[R])?w[R]:[w[R]];for(let _=0,E=S.length;_<E;_++){let D=S[_],U=Array.isArray(D.value)?D.value:[D.value];for(let z=0,O=U.length;z<O;z++){let N=U[z],X=x(N),H=b%A,J=H%X.boundary,j=H+J;b+=J,j!==0&&A-j<X.storage&&(b+=A-j),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=X.storage}}}let v=b%A;return v>0&&(b+=A-v),y.__size=b,y.__cache={},this}function x(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function m(y){let w=y.target;w.removeEventListener("dispose",m);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Qo=class{constructor(t={}){let{canvas:e=Fu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,A=!1;this._outputColorSpace=tn;let v=0,R=0,L=null,S=-1,_=null,E=new ue,D=new ue,U=null,z=new It(0),O=0,N=e.width,X=e.height,H=1,J=null,j=null,at=new ue(0,0,N,X),ft=new ue(0,0,N,X),Bt=!1,te=new Fs,Yt=!1,k=!1,$=new $t,st=new I,gt=new ue,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function Qt(){return L===null?H:1}let P=n;function se(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),P===null){let B="webgl2";if(P=se(B,T),P===null)throw se(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Nt,Pt,yt,Te,vt,Wt,Ve,Le,C,M,G,Z,Q,Y,Tt,rt,Mt,St,nt,ut,Dt,wt,ct,Ht;function F(){Nt=new Q0(P),Nt.init(),wt=new Rx(P,Nt),Pt=new q0(P,Nt,t,wt),yt=new Ex(P,Nt),Pt.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),Te=new eg(P),vt=new px,Wt=new Cx(P,Nt,yt,vt,Pt,wt,Te),Ve=new Y0(b),Le=new K0(b),C=new op(P),ct=new G0(P,C),M=new j0(P,C,Te,ct),G=new ig(P,M,C,Te),nt=new ng(P,Pt,Wt),rt=new X0(vt),Z=new dx(b,Ve,Le,Nt,Pt,ct,rt),Q=new Dx(b,vt),Y=new gx,Tt=new bx(Nt),St=new H0(b,Ve,Le,yt,G,d,l),Mt=new Tx(b,G,Pt),Ht=new Ux(P,Te,Pt,yt),ut=new W0(P,Nt,Te),Dt=new tg(P,Nt,Te),Te.programs=Z.programs,b.capabilities=Pt,b.extensions=Nt,b.properties=vt,b.renderLists=Y,b.shadowMap=Mt,b.state=yt,b.info=Te}F();let it=new Bc(b,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(N,X,!1))},this.getSize=function(T){return T.set(N,X)},this.setSize=function(T,B,W=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,X=B,e.width=Math.floor(T*H),e.height=Math.floor(B*H),W===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(N*H,X*H).floor()},this.setDrawingBufferSize=function(T,B,W){N=T,X=B,H=W,e.width=Math.floor(T*W),e.height=Math.floor(B*W),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,B,W,q){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,B,W,q),yt.viewport(E.copy(at).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,B,W,q){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,B,W,q),yt.scissor(D.copy(ft).multiplyScalar(H).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(T){yt.setScissorTest(Bt=T)},this.setOpaqueSort=function(T){J=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,W=!0){let q=0;if(T){let V=!1;if(L!==null){let et=L.texture.format;V=et===_o||et===xo||et===go}if(V){let et=L.texture.type,ht=et===zn||et===Di||et===Vs||et===Gs||et===fo||et===po,xt=St.getClearColor(),pt=St.getClearAlpha(),Lt=xt.r,Ut=xt.g,At=xt.b;ht?(g[0]=Lt,g[1]=Ut,g[2]=At,g[3]=pt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Lt,x[1]=Ut,x[2]=At,x[3]=pt,P.clearBufferiv(P.COLOR,0,x))}else q|=P.COLOR_BUFFER_BIT}B&&(q|=P.DEPTH_BUFFER_BIT),W&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),St.dispose(),Y.dispose(),Tt.dispose(),vt.dispose(),Ve.dispose(),Le.dispose(),G.dispose(),ct.dispose(),Ht.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",Vn),it.removeEventListener("sessionend",dh),ki.stop()};function ot(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Te.autoReset,B=Mt.enabled,W=Mt.autoUpdate,q=Mt.needsUpdate,V=Mt.type;F(),Te.autoReset=T,Mt.enabled=B,Mt.autoUpdate=W,Mt.needsUpdate=q,Mt.type=V}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let B=T.target;B.removeEventListener("dispose",K),_t(B)}function _t(T){kt(T),vt.remove(T)}function kt(T){let B=vt.get(T).programs;B!==void 0&&(B.forEach(function(W){Z.releaseProgram(W)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,W,q,V,et){B===null&&(B=dt);let ht=V.isMesh&&V.matrixWorld.determinant()<0,xt=sd(T,B,W,q,V);yt.setMaterial(q,ht);let pt=W.index,Lt=1;if(q.wireframe===!0){if(pt=M.getWireframeAttribute(W),pt===void 0)return;Lt=2}let Ut=W.drawRange,At=W.attributes.position,ee=Ut.start*Lt,xe=(Ut.start+Ut.count)*Lt;et!==null&&(ee=Math.max(ee,et.start*Lt),xe=Math.min(xe,(et.start+et.count)*Lt)),pt!==null?(ee=Math.max(ee,0),xe=Math.min(xe,pt.count)):At!=null&&(ee=Math.max(ee,0),xe=Math.min(xe,At.count));let Ie=xe-ee;if(Ie<0||Ie===1/0)return;ct.setup(V,q,xt,W,pt);let Se,_e=ut;if(pt!==null&&(Se=C.get(pt),_e=Dt,_e.setIndex(Se)),V.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*Qt()),_e.setMode(P.LINES)):_e.setMode(P.TRIANGLES);else if(V.isLine){let Ct=q.linewidth;Ct===void 0&&(Ct=1),yt.setLineWidth(Ct*Qt()),V.isLineSegments?_e.setMode(P.LINES):V.isLineLoop?_e.setMode(P.LINE_LOOP):_e.setMode(P.LINE_STRIP)}else V.isPoints?_e.setMode(P.POINTS):V.isSprite&&_e.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))_e.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ct=V._multiDrawStarts,Ee=V._multiDrawCounts,le=V._multiDrawCount,hn=pt?C.get(pt).bytesPerElement:1,us=vt.get(q).currentProgram.getUniforms();for(let un=0;un<le;un++)us.setValue(P,"_gl_DrawID",un),_e.render(Ct[un]/hn,Ee[un])}else if(V.isInstancedMesh)_e.renderInstances(ee,Ie,V.count);else if(W.isInstancedBufferGeometry){let Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Ct);_e.renderInstances(ee,Ie,Ee)}else _e.render(ee,Ie)};function Me(T,B,W){T.transparent===!0&&T.side===Fe&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,oa(T,B,W),T.side=ri,T.needsUpdate=!0,oa(T,B,W),T.side=Fe):oa(T,B,W)}this.compile=function(T,B,W=null){W===null&&(W=T),p=Tt.get(W),p.init(B),w.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),T!==W&&T.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let q=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let et=V.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){let xt=et[ht];Me(xt,W,V),q.add(xt)}else Me(et,W,V),q.add(et)}),p=w.pop(),q},this.compileAsync=function(T,B,W=null){let q=this.compile(T,B,W);return new Promise(V=>{function et(){if(q.forEach(function(ht){vt.get(ht).currentProgram.isReady()&&q.delete(ht)}),q.size===0){V(T);return}setTimeout(et,10)}Nt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let he=null;function Qn(T){he&&he(T)}function Vn(){ki.stop()}function dh(){ki.start()}let ki=new hf;ki.setAnimationLoop(Qn),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(T){he=T,it.setAnimationLoop(T),T===null?ki.stop():ki.start()},it.addEventListener("sessionstart",Vn),it.addEventListener("sessionend",dh),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(B),B=it.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,B,L),p=Tt.get(T,w.length),p.init(B),w.push(p),$.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),te.setFromProjectionMatrix($,Dn,B.reversedDepth),k=this.localClippingEnabled,Yt=rt.init(this.clippingPlanes,k),m=Y.get(T,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){let et=b.xr.getDepthSensingMesh();et!==null&&wl(et,B,-1/0,b.sortObjects)}wl(T,B,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(J,j),Ot=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ot&&St.addToRenderList(m,T),this.info.render.frame++,Yt===!0&&rt.beginShadows();let W=p.state.shadowsArray;Mt.render(W,T,B),Yt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(p.setupLights(),B.isArrayCamera){let et=B.cameras;if(V.length>0)for(let ht=0,xt=et.length;ht<xt;ht++){let pt=et[ht];mh(q,V,T,pt)}Ot&&St.render(T);for(let ht=0,xt=et.length;ht<xt;ht++){let pt=et[ht];ph(m,T,pt,pt.viewport)}}else V.length>0&&mh(q,V,T,B),Ot&&St.render(T),ph(m,T,B);L!==null&&R===0&&(Wt.updateMultisampleRenderTarget(L),Wt.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(b,T,B),ct.resetDefaultState(),S=-1,_=null,w.pop(),w.length>0?(p=w[w.length-1],Yt===!0&&rt.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function wl(T,B,W,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||te.intersectsSprite(T)){q&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4($);let ht=G.update(T),xt=T.material;xt.visible&&m.push(T,ht,xt,W,gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||te.intersectsObject(T))){let ht=G.update(T),xt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),gt.copy(ht.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4($)),Array.isArray(xt)){let pt=ht.groups;for(let Lt=0,Ut=pt.length;Lt<Ut;Lt++){let At=pt[Lt],ee=xt[At.materialIndex];ee&&ee.visible&&m.push(T,ht,ee,W,gt.z,At)}}else xt.visible&&m.push(T,ht,xt,W,gt.z,null)}}let et=T.children;for(let ht=0,xt=et.length;ht<xt;ht++)wl(et[ht],B,W,q)}function ph(T,B,W,q){let V=T.opaque,et=T.transmissive,ht=T.transparent;p.setupLightsView(W),Yt===!0&&rt.setGlobalState(b.clippingPlanes,W),q&&yt.viewport(E.copy(q)),V.length>0&&aa(V,B,W),et.length>0&&aa(et,B,W),ht.length>0&&aa(ht,B,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function mh(T,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Hs:zn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let et=p.state.transmissionRenderTarget[q.id],ht=q.viewport||E;et.setSize(ht.z*b.transmissionResolutionScale,ht.w*b.transmissionResolutionScale);let xt=b.getRenderTarget(),pt=b.getActiveCubeFace(),Lt=b.getActiveMipmapLevel();b.setRenderTarget(et),b.getClearColor(z),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),Ot&&St.render(W);let Ut=b.toneMapping;b.toneMapping=hi;let At=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Yt===!0&&rt.setGlobalState(b.clippingPlanes,q),aa(T,W,q),Wt.updateMultisampleRenderTarget(et),Wt.updateRenderTargetMipmap(et),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let xe=0,Ie=B.length;xe<Ie;xe++){let Se=B[xe],_e=Se.object,Ct=Se.geometry,Ee=Se.material,le=Se.group;if(Ee.side===Fe&&_e.layers.test(q.layers)){let hn=Ee.side;Ee.side=Ge,Ee.needsUpdate=!0,gh(_e,W,q,Ct,Ee,le),Ee.side=hn,Ee.needsUpdate=!0,ee=!0}}ee===!0&&(Wt.updateMultisampleRenderTarget(et),Wt.updateRenderTargetMipmap(et))}b.setRenderTarget(xt,pt,Lt),b.setClearColor(z,O),At!==void 0&&(q.viewport=At),b.toneMapping=Ut}function aa(T,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let V=0,et=T.length;V<et;V++){let ht=T[V],xt=ht.object,pt=ht.geometry,Lt=ht.group,Ut=ht.material;Ut.allowOverride===!0&&q!==null&&(Ut=q),xt.layers.test(W.layers)&&gh(xt,B,W,pt,Ut,Lt)}}function gh(T,B,W,q,V,et){T.onBeforeRender(b,B,W,q,V,et),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(b,B,W,q,T,et),V.transparent===!0&&V.side===Fe&&V.forceSinglePass===!1?(V.side=Ge,V.needsUpdate=!0,b.renderBufferDirect(W,B,q,V,T,et),V.side=ri,V.needsUpdate=!0,b.renderBufferDirect(W,B,q,V,T,et),V.side=Fe):b.renderBufferDirect(W,B,q,V,T,et),T.onAfterRender(b,B,W,q,V,et)}function oa(T,B,W){B.isScene!==!0&&(B=dt);let q=vt.get(T),V=p.state.lights,et=p.state.shadowsArray,ht=V.state.version,xt=Z.getParameters(T,V.state,et,B,W),pt=Z.getProgramCacheKey(xt),Lt=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?Le:Ve).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Lt===void 0&&(T.addEventListener("dispose",K),Lt=new Map,q.programs=Lt);let Ut=Lt.get(pt);if(Ut!==void 0){if(q.currentProgram===Ut&&q.lightsStateVersion===ht)return _h(T,xt),Ut}else xt.uniforms=Z.getUniforms(T),T.onBeforeCompile(xt,b),Ut=Z.acquireProgram(xt,pt),Lt.set(pt,Ut),q.uniforms=xt.uniforms;let At=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=rt.uniform),_h(T,xt),q.needsLights=ad(T),q.lightsStateVersion=ht,q.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.directionalShadowMap.value=V.state.directionalShadowMap,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotShadowMap.value=V.state.spotShadowMap,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMap.value=V.state.pointShadowMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Ut,q.uniformsList=null,Ut}function xh(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Ys.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function _h(T,B){let W=vt.get(T);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function sd(T,B,W,q,V){B.isScene!==!0&&(B=dt),Wt.resetTextureUnits();let et=B.fog,ht=q.isMeshStandardMaterial?B.environment:null,xt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Zi,pt=(q.isMeshStandardMaterial?Le:Ve).get(q.envMap||ht),Lt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ut=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),At=!!W.morphAttributes.position,ee=!!W.morphAttributes.normal,xe=!!W.morphAttributes.color,Ie=hi;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ie=b.toneMapping);let Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=Se!==void 0?Se.length:0,Ct=vt.get(q),Ee=p.state.lights;if(Yt===!0&&(k===!0||T!==_)){let Qe=T===_&&q.id===S;rt.setState(q,T,Qe)}let le=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ee.state.version||Ct.outputColorSpace!==xt||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==pt||q.fog===!0&&Ct.fog!==et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==Lt||Ct.vertexTangents!==Ut||Ct.morphTargets!==At||Ct.morphNormals!==ee||Ct.morphColors!==xe||Ct.toneMapping!==Ie||Ct.morphTargetsCount!==_e)&&(le=!0):(le=!0,Ct.__version=q.version);let hn=Ct.currentProgram;le===!0&&(hn=oa(q,B,V));let us=!1,un=!1,hr=!1,Ce=hn.getUniforms(),bn=Ct.uniforms;if(yt.useProgram(hn.program)&&(us=!0,un=!0,hr=!0),q.id!==S&&(S=q.id,un=!0),us||_!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ce.setValue(P,"projectionMatrix",T.projectionMatrix),Ce.setValue(P,"viewMatrix",T.matrixWorldInverse);let sn=Ce.map.cameraPosition;sn!==void 0&&sn.setValue(P,st.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&Ce.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,un=!0,hr=!0)}if(V.isSkinnedMesh){Ce.setOptional(P,V,"bindMatrix"),Ce.setOptional(P,V,"bindMatrixInverse");let Qe=V.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ce.setValue(P,"boneTexture",Qe.boneTexture,Wt))}V.isBatchedMesh&&(Ce.setOptional(P,V,"batchingTexture"),Ce.setValue(P,"batchingTexture",V._matricesTexture,Wt),Ce.setOptional(P,V,"batchingIdTexture"),Ce.setValue(P,"batchingIdTexture",V._indirectTexture,Wt),Ce.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Ce.setValue(P,"batchingColorTexture",V._colorsTexture,Wt));let Sn=W.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&nt.update(V,W,hn),(un||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,Ce.setValue(P,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(bn.envMap.value=pt,bn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),un&&(Ce.setValue(P,"toneMappingExposure",b.toneMappingExposure),Ct.needsLights&&rd(bn,hr),et&&q.fog===!0&&Q.refreshFogUniforms(bn,et),Q.refreshMaterialUniforms(bn,q,H,X,p.state.transmissionRenderTarget[T.id]),Ys.upload(P,xh(Ct),bn,Wt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ys.upload(P,xh(Ct),bn,Wt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(P,"center",V.center),Ce.setValue(P,"modelViewMatrix",V.modelViewMatrix),Ce.setValue(P,"normalMatrix",V.normalMatrix),Ce.setValue(P,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Qe=q.uniformsGroups;for(let sn=0,Tl=Qe.length;sn<Tl;sn++){let Bi=Qe[sn];Ht.update(Bi,hn),Ht.bind(Bi,hn)}}return hn}function rd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function ad(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,B,W){let q=vt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),vt.get(T.texture).__webglTexture=B,vt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let W=vt.get(T);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let od=P.createFramebuffer();this.setRenderTarget=function(T,B=0,W=0){L=T,v=B,R=W;let q=!0,V=null,et=!1,ht=!1;if(T){let pt=vt.get(T);if(pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Wt.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let At=T.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&vt.has(At)&&(T.width!==At.image.width||T.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);let Ut=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?V=Ut[B][W]:V=Ut[B],et=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?V=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[W]:V=Ut,E.copy(T.viewport),D.copy(T.scissor),U=T.scissorTest}else E.copy(at).multiplyScalar(H).floor(),D.copy(ft).multiplyScalar(H).floor(),U=Bt;if(W!==0&&(V=od),yt.bindFramebuffer(P.FRAMEBUFFER,V)&&q&&yt.drawBuffers(T,V),yt.viewport(E),yt.scissor(D),yt.setScissorTest(U),et){let pt=vt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,pt.__webglTexture,W)}else if(ht){let pt=B;for(let Lt=0;Lt<T.textures.length;Lt++){let Ut=vt.get(T.textures[Lt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Lt,Ut.__webglTexture,W,pt)}}else if(T!==null&&W!==0){let pt=vt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(T,B,W,q,V,et,ht,xt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(pt=pt[ht]),pt){yt.bindFramebuffer(P.FRAMEBUFFER,pt);try{let Lt=T.textures[xt],Ut=Lt.format,At=Lt.type;if(!Pt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&W>=0&&W<=T.height-V&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(B,W,q,V,wt.convert(Ut),wt.convert(At),et))}finally{let Lt=L!==null?vt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,B,W,q,V,et,ht,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(pt=pt[ht]),pt)if(B>=0&&B<=T.width-q&&W>=0&&W<=T.height-V){yt.bindFramebuffer(P.FRAMEBUFFER,pt);let Lt=T.textures[xt],Ut=Lt.format,At=Lt.type;if(!Pt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.bufferData(P.PIXEL_PACK_BUFFER,et.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xt),P.readPixels(B,W,q,V,wt.convert(Ut),wt.convert(At),0);let xe=L!==null?vt.get(L).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,xe);let Ie=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Nu(P,Ie,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,et),P.deleteBuffer(ee),P.deleteSync(Ie),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,W=0){let q=Math.pow(2,-W),V=Math.floor(T.image.width*q),et=Math.floor(T.image.height*q),ht=B!==null?B.x:0,xt=B!==null?B.y:0;Wt.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,ht,xt,V,et),yt.unbindTexture()};let ld=P.createFramebuffer(),cd=P.createFramebuffer();this.copyTextureToTexture=function(T,B,W=null,q=null,V=0,et=null){et===null&&(V!==0?(Is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=V,V=0):et=0);let ht,xt,pt,Lt,Ut,At,ee,xe,Ie,Se=T.isCompressedTexture?T.mipmaps[et]:T.image;if(W!==null)ht=W.max.x-W.min.x,xt=W.max.y-W.min.y,pt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Ut=W.min.y,At=W.isBox3?W.min.z:0;else{let Sn=Math.pow(2,-V);ht=Math.floor(Se.width*Sn),xt=Math.floor(Se.height*Sn),T.isDataArrayTexture?pt=Se.depth:T.isData3DTexture?pt=Math.floor(Se.depth*Sn):pt=1,Lt=0,Ut=0,At=0}q!==null?(ee=q.x,xe=q.y,Ie=q.z):(ee=0,xe=0,Ie=0);let _e=wt.convert(B.format),Ct=wt.convert(B.type),Ee;B.isData3DTexture?(Wt.setTexture3D(B,0),Ee=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),Ee=P.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),Ee=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let le=P.getParameter(P.UNPACK_ROW_LENGTH),hn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),us=P.getParameter(P.UNPACK_SKIP_PIXELS),un=P.getParameter(P.UNPACK_SKIP_ROWS),hr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Lt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ut),P.pixelStorei(P.UNPACK_SKIP_IMAGES,At);let Ce=T.isDataArrayTexture||T.isData3DTexture,bn=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let Sn=vt.get(T),Qe=vt.get(B),sn=vt.get(Sn.__renderTarget),Tl=vt.get(Qe.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Tl.__webglFramebuffer);for(let Bi=0;Bi<pt;Bi++)Ce&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,V,At+Bi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(B).__webglTexture,et,Ie+Bi)),P.blitFramebuffer(Lt,Ut,ht,xt,ee,xe,ht,xt,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||vt.has(T)){let Sn=vt.get(T),Qe=vt.get(B);yt.bindFramebuffer(P.READ_FRAMEBUFFER,ld),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,cd);for(let sn=0;sn<pt;sn++)Ce?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Sn.__webglTexture,V,At+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Sn.__webglTexture,V),bn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qe.__webglTexture,et,Ie+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qe.__webglTexture,et),V!==0?P.blitFramebuffer(Lt,Ut,ht,xt,ee,xe,ht,xt,P.COLOR_BUFFER_BIT,P.NEAREST):bn?P.copyTexSubImage3D(Ee,et,ee,xe,Ie+sn,Lt,Ut,ht,xt):P.copyTexSubImage2D(Ee,et,ee,xe,Lt,Ut,ht,xt);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Ee,et,ee,xe,Ie,ht,xt,pt,_e,Ct,Se.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ee,et,ee,xe,Ie,ht,xt,pt,_e,Se.data):P.texSubImage3D(Ee,et,ee,xe,Ie,ht,xt,pt,_e,Ct,Se):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,et,ee,xe,ht,xt,_e,Ct,Se.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,et,ee,xe,Se.width,Se.height,_e,Se.data):P.texSubImage2D(P.TEXTURE_2D,et,ee,xe,ht,xt,_e,Ct,Se);P.pixelStorei(P.UNPACK_ROW_LENGTH,le),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,hn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,us),P.pixelStorei(P.UNPACK_SKIP_ROWS,un),P.pixelStorei(P.UNPACK_SKIP_IMAGES,hr),et===0&&B.generateMipmaps&&P.generateMipmap(Ee),yt.unbindTexture()},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){v=0,R=0,L=null,yt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var mf=s=>{let t=typeof atob=="function"?Uint8Array.from(atob(s),e=>e.charCodeAt(0)):Buffer.from(s,"base64");return new Int16Array(t.buffer,t.byteOffset,t.byteLength>>1)},el=class{constructor(t){this.bones=t.bones,this.ball=t.ball,this.ankle=t.ankle,this.skeleton=t.skeleton,this.clips={};let e=this.bones.map(n=>this.bones.indexOf(n.endsWith("_l")?n.slice(0,-1)+"r":n.endsWith("_r")?n.slice(0,-1)+"l":n));for(let[n,i]of Object.entries(t.clips))this.clips[n]={...i,q:Float32Array.from(mf(i.q),r=>r/32767),r:Float32Array.from(mf(i.r),r=>r/8e3)};for(let n of["shot","pass"]){let i=this.clips[n],r=this.bones.length,a=new Float32Array(i.q.length),o=Float32Array.from(i.r,(l,c)=>c%3?l:-l);for(let l=0;l<i.n;l++)for(let c=0;c<r;c++){let h=(l*r+c)*4,u=(l*r+e[c])*4;a[h]=i.q[u],a[h+1]=-i.q[u+1],a[h+2]=-i.q[u+2],a[h+3]=i.q[u+3]}this.clips[n+"_l"]={...i,q:a,r:o,contact:{l:i.contact.r,r:i.contact.l},foot:[-i.foot[0],i.foot[1],i.foot[2]]}}for(let n of Object.values(this.clips))if(n.speed){let i=n.contact.l[0];n.shift=i;let r=a=>(a%1+1)%1;n.win={l:[0,n.contact.l[1]-i],r:[r(n.contact.r[0]-i),r(n.contact.r[0]-i)+n.contact.r[1]-n.contact.r[0]]}}}pose(){return{q:this.bones.map(()=>new zt),r:new I}}sample(t,e,n,i){let r=this.clips[t],a=this.bones.length,o=r.n,l,c;n?(e=(e%o+o)%o,l=Math.floor(e)%o,c=(l+1)%o):(e=Math.max(0,Math.min(o-1.001,e)),l=Math.floor(e),c=l+1);let h=e-Math.floor(e);for(let u=0;u<a;u++){let f=(l*a+u)*4,d=(c*a+u)*4,g=r.q,x=g[f]*g[d]+g[f+1]*g[d+1]+g[f+2]*g[d+2]+g[f+3]*g[d+3]<0?-h:h,m=1-h;i.q[u].set(g[f]*m+g[d]*x,g[f+1]*m+g[d+1]*x,g[f+2]*m+g[d+2]*x,g[f+3]*m+g[d+3]*x).normalize()}return i.r.set(r.r[l*3]*(1-h)+r.r[c*3]*h,r.r[l*3+1]*(1-h)+r.r[c*3+1]*h,r.r[l*3+2]*(1-h)+r.r[c*3+2]*h),i}phase(t,e,n){let i=this.clips[t];return this.sample(t,(e+i.shift)*i.n,!0,n)}mix(t,e,n){for(let i=0;i<t.q.length;i++)t.q[i].slerp(e.q[i],n);return t.r.lerp(e.r,n),t}};async function xf(s){let t=new Uint8Array(s);return t[0]!==31||t[1]!==139?t:new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function _f(s){let t=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(s.subarray(4,4+t))),n=4+t;return{H:e,ints:a=>{let[o,l,c,h]=e.A[a],u=new Int32Array(l*c),f=32-h*8,d=n+o;for(let g=0;g<c;g++){let x=d,m=d+l;d+=l*h;let p=0;for(let y=0;y<l;y++){let w=h===2?s[x+y]|s[m+y]<<8:s[x+y];p+=w&1?-(w+1)/2:w/2,u[y*c+g]=p<<f>>f}}return u},index:a=>{let[o,l]=e.A[a],c=new Uint16Array(l),h=n+o,u=h+l,f=0;for(let d=0;d<l;d++){let g=s[h+d]|s[u+d]<<8,x=f-(g&1?-(g+1)/2:g/2);c[d]=x,x===f&&f++}return c}}}var gf=s=>{let t=new Uint8Array(s.buffer),e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)};function yf({H:s,ints:t}){let e=s.motion,n={};for(let[i,r]of Object.entries(e.clips))n[i]={...r,q:gf(Int16Array.from(t(i+"_q"))),r:gf(Int16Array.from(t(i+"_r")))};return new el({...e,clips:n})}var Xt=.11,Yr=9.81,on=11,bt={half:3.66,h:2.44,post:.06,z:10.94,top:1.5,depth:2.05},Mf=.0135,bf=.0046,nl=.5,Fx=.75,Sf=.6,il=(s,t,e)=>s<t?t:s>e?e:s,Pe=new I,Ae=new I,Hc=new I,HM=new I,vf=new zt,Ui=class{constructor(){this.p=new I(0,Xt,0),this.v=new I,this.w=new I,this.q=new zt,this.events=[],this.reset()}reset(){this.p.set(0,Xt,0),this.v.set(0,0,0),this.w.set(0,0,0),this.goal=!1,this.inside=!1,this.under=!1,this.wide=!1,this.held=!1,this.events.length=0}strike(t,e){this.v.copy(t),this.w.copy(e)}get rolling(){return this.p.y<=Xt+.004&&Math.abs(this.v.y)<.35}hit(t,e,n,i,r,a){Ae.set(t,e,n),a&&this.v.sub(a);let o=this.v.dot(Ae);if(o>=0)return a&&this.v.add(a),0;Hc.copy(Ae).multiplyScalar(-Xt),Pe.copy(this.w).cross(Hc).add(this.v),Pe.addScaledVector(Ae,-Pe.dot(Ae));let l=Pe.length(),c=-(1+i)*o;if(this.v.addScaledVector(Ae,c),l>1e-5){let h=Math.min(r*c,l*.4);Pe.multiplyScalar(-h/l),this.v.add(Pe),this.w.add(Hc.cross(Pe).multiplyScalar(1.5/(Xt*Xt)))}return a&&this.v.add(a),-o}capsule(t,e,n,i,r,a,o,l,c,h){let u=this.p;Pe.set(i-t,r-e,a-n);let f=il(((u.x-t)*Pe.x+(u.y-e)*Pe.y+(u.z-n)*Pe.z)/(Pe.lengthSq()||1),0,1),d=u.x-t-Pe.x*f,g=u.y-e-Pe.y*f,x=u.z-n-Pe.z*f,m=Math.hypot(d,g,x);return m>=Xt+o||m<1e-6?0:(u.x+=d/m*(Xt+o-m),u.y+=g/m*(Xt+o-m),u.z+=x/m*(Xt+o-m),this.hit(d/m,g/m,x/m,l,c,h))}step(t,e,n){if(this.held)return;let i=Math.max(1,Math.ceil(this.v.length()*t/.045));for(let r=0;r<i;r++)if(this.sub(t/i),n&&n((r+1)/i),this.held)return;e&&e.catch(this,t)}sub(t){let{p:e,v:n,w:i}=this,r=n.length(),a=this.rolling;if(n.addScaledVector(n,-Mf*r*t),Pe.copy(i).cross(n).multiplyScalar(bf*t),a&&(Pe.y=0),n.add(Pe),a){e.y=Xt,n.y=0;let f=n.x+i.z*Xt,d=n.z-i.x*Xt,g=Math.hypot(f,d);if(g>.02){let p=Math.min(nl*Yr*t,g*.4),y=-f/g*p,w=-d/g*p;n.x+=y,n.z+=w,i.z+=y*1.5/Xt,i.x-=w*1.5/Xt}let x=Math.hypot(n.x,n.z),m=x>0?Math.max(0,x-Fx*t)/x:0;n.x*=m,n.z*=m,g<=.05&&(i.x=n.z/Xt,i.z=-n.x/Xt),i.y*=Math.exp(-2.5*t)}else n.y-=Yr*t,i.multiplyScalar(Math.exp(-.12*t));let o=e.z,l=e.x,c=e.y;if(e.addScaledVector(n,t),e.y<Xt){e.y=Xt;let f=this.hit(0,1,0,Sf,nl);f>.9&&this.events.push({type:"bounce",e:f}),n.y<.35&&(n.y=0)}Math.abs(e.z-bt.z)<.35&&Math.abs(e.x)<4.1&&e.y<2.9&&this.frame(),o<=bt.z&&e.z>bt.z?this.under=Math.abs(e.x)<bt.half+bt.post&&e.y<bt.h+bt.post:o>bt.z&&e.z<=bt.z&&(this.under=!1);let h=on+Xt;if(o<=h&&e.z>h){let f=(h-o)/(e.z-o||1),d=l+(e.x-l)*f,g=c+(e.y-c)*f;Math.abs(d)<bt.half&&g<bt.h?(this.inside=!0,this.goal||(this.goal=!0,this.events.push({type:"goal",x:d,y:g,v:n.length()}))):this.wide||(this.wide=!0,this.events.push({type:"wide",x:d,y:g}))}o>on&&e.z<=on&&(this.inside=!1);for(let[f,d,g]of[["x",13,1],["x",13,-1],["z",17.2,1],["z",12,-1]])e[f]*g>d-Xt&&(f==="x"||e.y<1.2)&&(e[f]=g*(d-Xt),n[f]*g>0&&(n[f]*=-.4,this.events.push({type:"board",e:Math.abs(n[f])})));let u=i.length();u>1e-4&&(vf.setFromAxisAngle(Pe.copy(i).multiplyScalar(1/u),u*t),this.q.premultiply(vf).normalize())}frame(){let t=bt.half+bt.post,e=bt.h+bt.post,n=bt.z,i=bt.post,r=Math.max(this.capsule(-t,0,n,-t,e,n,i,.74,.25),this.capsule(t,0,n,t,e,n,i,.74,.25),this.capsule(-t,e,n,t,e,n,i,.74,.25));r>.6&&this.events.push({type:"post",e:r,x:this.p.x,y:this.p.y,bar:this.p.y>bt.h-.1})}},sl=class{constructor(){this.x=[],this.pin=[],this.sheets=[];let t=bt.half+bt.post,e=bt.h+bt.post,n=bt.z,i=[[n,e],[n+bt.top,e-.02],[n+bt.depth,.02]],r=28,a=6,o=10,l=[];for(let c=0;c<=a;c++)l.push([n+bt.top*c/a,e-.02*c/a]);for(let c=1;c<=o;c++){let h=c/o;l.push([i[1][0]+(i[2][0]-i[1][0])*h,i[1][1]+(i[2][1]-i[1][1])*h])}this.sheet(r,l.length-1,(c,h)=>[-t+2*t*c/r,l[h][1],l[h][0]],(c,h)=>h===0||h===l.length-1||h===a&&(c===0||c===r)||c===0||c===r?1:0,1.035);for(let c of[-1,1])this.sheet(8,10,(h,u)=>{let f=e-(e-.02)*u/10,d=n+bt.top+(bt.depth-bt.top)*u/10;return[c*t,f,n+(d-n)*h/8]},(h,u)=>h===0||u===10||u===0||h===8?1:0,1.03,c);this.n=this.x.length/3,this.p=Float32Array.from(this.x),this.o=Float32Array.from(this.x),this.home=Float32Array.from(this.x),this.L=Float32Array.from(this.links.map(c=>c[2])),this.I=Uint16Array.from(this.links.flatMap(c=>[c[0],c[1]])),this.awake=0;for(let c=0;c<240;c++)this.relax(1/120,3,.96);this.rest=this.p.slice(),this.o.set(this.p)}sheet(t,e,n,i,r,a=0){let o=this.x.length/3,l=(f,d)=>o+d*(t+1)+f,c=this.links||(this.links=[]);for(let f=0;f<=e;f++)for(let d=0;d<=t;d++)this.x.push(...n(d,f)),this.pin.push(i(d,f));let h=(f,d)=>Math.hypot(this.x[f*3]-this.x[d*3],this.x[f*3+1]-this.x[d*3+1],this.x[f*3+2]-this.x[d*3+2])*r;for(let f=0;f<=e;f++)for(let d=0;d<=t;d++)d<t&&c.push([l(d,f),l(d+1,f),h(l(d,f),l(d+1,f))]),f<e&&c.push([l(d,f),l(d,f+1),h(l(d,f),l(d,f+1))]);let u=[];for(let f=0;f<e;f++)for(let d=0;d<t;d++)u.push(l(d,f),l(d+1,f),l(d,f+1),l(d+1,f),l(d+1,f+1),l(d,f+1));this.sheets.push({base:o,nu:t,nv:e,tri:u,side:a})}reset(){this.p.set(this.rest),this.o.set(this.rest),this.awake=0}relax(t,e,n){let{p:i,o:r,pin:a,I:o,L:l}=this,c=Yr*t*t;for(let h=0;h<this.n;h++){if(a[h])continue;let u=h*3;for(let f=0;f<3;f++){let d=i[u+f],g=(d-r[u+f])*n;r[u+f]=d,i[u+f]=d+g-(f===1?c:0)}i[u+1]<.015&&(i[u+1]=.015)}for(let h=0;h<e;h++)for(let u=0;u<l.length;u++){let f=o[u*2]*3,d=o[u*2+1]*3,g=i[d]-i[f],x=i[d+1]-i[f+1],m=i[d+2]-i[f+2],p=g*g+x*x+m*m;if(p<=l[u]*l[u])continue;let y=Math.sqrt(p),w=a[f/3]?0:1,b=a[d/3]?0:1;if(!w&&!b)continue;let A=(y-l[u])/y/(w+b);i[f]+=g*A*w,i[f+1]+=x*A*w,i[f+2]+=m*A*w,i[d]-=g*A*b,i[d+1]-=x*A*b,i[d+2]-=m*A*b}}step(t){this.awake<=0||(this.awake-=t,this.relax(t,5,.988))}catch(t,e){let{p:n,v:i}=t,r=bt.half;if(!(n.z>bt.z-.2&&n.z<bt.z+bt.depth+1&&Math.abs(n.x)<r+.9&&n.y<bt.h+.7))return;let o=t.under?1:-1,l=!1,c=this.p;for(let h=0;h<2;h++)for(let u of this.sheets)for(let f=0;f<u.tri.length;f+=3){let d=u.tri[f]*3,g=u.tri[f+1]*3,x=u.tri[f+2]*3;if(Math.abs(c[d]-n.x)>.62||Math.abs(c[d+1]-n.y)>.62||Math.abs(c[d+2]-n.z)>.62)continue;let m=c[g]-c[d],p=c[g+1]-c[d+1],y=c[g+2]-c[d+2],w=c[x]-c[d],b=c[x+1]-c[d+1],A=c[x+2]-c[d+2];Ae.set(p*A-y*b,y*w-m*A,m*b-p*w);let v=Ae.length();if(v<1e-6)continue;Ae.multiplyScalar(1/v),(u.side?Ae.x*u.side<0:Ae.z+Ae.y<0)&&Ae.negate();let R=n.x-c[d],L=n.y-c[d+1],S=n.z-c[d+2],_=R*Ae.x+L*Ae.y+S*Ae.z,E=Xt+.008+_*o;if(E<=0||E>(o>0?.42:.17))continue;let D=m*m+p*p+y*y,U=m*w+p*b+y*A,z=w*w+b*b+A*A,O=R*m+L*p+S*y,N=R*w+L*b+S*A,X=D*z-U*U||1,H=(z*O-U*N)/X,J=(D*N-U*O)/X,j=1-H-J;if(j<-.02||H<-.02||J<-.02)continue;let at=[Math.max(0,j),Math.max(0,H),Math.max(0,J)],ft=[d,g,x],Bt=[0,0,0],te=2.3;ft.forEach((st,gt)=>{Bt[gt]=this.pin[st/3]?0:16,te+=Bt[gt]*at[gt]*at[gt]});let Yt=E/te;ft.forEach((st,gt)=>{let dt=Yt*Bt[gt]*at[gt]*o;c[st]+=Ae.x*dt,c[st+1]+=Ae.y*dt,c[st+2]+=Ae.z*dt});let k=Yt*2.3*o;n.x-=Ae.x*k,n.y-=Ae.y*k,n.z-=Ae.z*k;let $=i.dot(Ae)*o;$>-.7&&i.addScaledVector(Ae,-o*Math.min(k*o/e*.9,$+.7)),l=!0}if(l){let h=i.length();this.awake<1.5&&h>1.5&&t.events.push({type:"net",e:h}),this.awake=2.6;let u=Math.exp(-7*e);i.x*=u,i.z*=u,t.w.multiplyScalar(u),n.y<Xt&&(n.y=Xt)}if(t.under){let h=bt.z+bt.top+(bt.depth-bt.top)*(1-il(n.y/bt.h,0,1))+.42;n.z>h&&(n.z=h,i.z>0&&(i.z*=-.05)),Math.abs(n.x)>r+.3&&(n.x=Math.sign(n.x)*(r+.3),i.x*n.x>0&&(i.x*=-.05)),n.y>bt.h+.22&&(n.y=bt.h+.22,i.y>0&&(i.y*=-.05))}}},en=new Ui,Gc=new I,Wc=new I;function rl(s,t,e,n=0,i=!1){let r=on,a=i?.62:Math.atan2(t-Xt,r)+4.9*r/(e*e),o=Math.atan2(s,r),l=e,c=()=>{Gc.set(Math.sin(o)*Math.cos(a)*l,Math.sin(a)*l,Math.cos(o)*Math.cos(a)*l),Wc.set(i?-16:-6,n*62,0)},h=0;for(let u=0;u<14;u++){for(c(),en.reset(),en.strike(Gc,Wc),h=0;en.p.z<r&&h<3;)en.goal=!0,en.wide=!0,wf(en,1/240),h+=1/240;let f=en.p.y-t,d=en.p.x-s;i?l=il(l-f*.9,8.5,17):a=il(a-f/r*.85,.002,.7),o-=d/r*.9}return c(),{v:Gc.clone(),w:Wc.clone(),t:h}}function wf(s,t){let{p:e,v:n,w:i}=s,r=n.length(),a=s.rolling;if(n.addScaledVector(n,-Mf*r*t),Pe.copy(i).cross(n).multiplyScalar(bf*t),a&&(Pe.y=0),n.add(Pe),a){let o=n.x+i.z*Xt,l=n.z-i.x*Xt,c=Math.hypot(o,l);if(c>.02){let h=Math.min(nl*Yr*t,c*.4),u=-o/c*h,f=-l/c*h;n.x+=u,n.z+=f,i.z+=u*1.5/Xt,i.x-=f*1.5/Xt}}else n.y-=Yr*t,i.multiplyScalar(Math.exp(-.12*t));e.addScaledVector(n,t),e.y<Xt&&(e.y=Xt,s.hit(0,1,0,Sf,nl),n.y<.35&&(n.y=0))}function Tf(s,t,e){en.reset(),en.p.copy(s.p),en.v.copy(s.v),en.w.copy(s.w);let n=0;if(s.v.z<=.5)return null;for(;en.p.z<t&&n<2.5;)wf(en,1/120),n+=1/120;return n>=2.5?null:(e.copy(en.p),n)}var Rt=.11,Af=9.81;var Nx=.0135,zx=.0046,Ef=.5,ls=.75,Ox=.6,kx={x:0,z:26,w:7.32,h:2.44,post:.06,depth:2},Bx={x:24,back:-20,front:32},Oe=new I,Js=new I,qc=new I,Cf=new zt,Zr=class{constructor(){this.p=new I(0,Rt,.45),this.v=new I,this.w=new I,this.q=new zt,this.events=[],this.goal=!1,this.goals=[kx],this.field=Bx}place(t,e){this.caged=!1,this.p.set(t,Rt,e),this.v.set(0,0,0),this.w.set(0,0,0),this.goal=!1}strike(t,e){this.v.copy(t),this.w.copy(e)}get rolling(){return this.p.y<=Rt+.004&&Math.abs(this.v.y)<.35}hit(t,e,n,i,r){Js.set(t,e,n);let a=this.v.dot(Js);if(a>=0)return 0;qc.copy(Js).multiplyScalar(-Rt),Oe.copy(this.w).cross(qc).add(this.v),Oe.addScaledVector(Js,-Oe.dot(Js));let o=Oe.length(),l=-(1+i)*a;if(this.v.addScaledVector(Js,l),o>1e-5){let c=Math.min(r*l,o*.4);Oe.multiplyScalar(-c/o),this.v.add(Oe),this.w.add(qc.cross(Oe).multiplyScalar(1.5/(Rt*Rt)))}return-a}step(t){let e=Math.max(1,Math.ceil(t/.004166666666666667*(this.v.length()>12?2:1)));t/=e;for(let n=0;n<e;n++)this.sub(t)}sub(t){let{p:e,v:n,w:i}=this,r=n.length(),a=this.rolling;if(n.addScaledVector(n,-Nx*r*t),Oe.copy(i).cross(n).multiplyScalar(zx*t),a&&(Oe.y=0),n.add(Oe),a){e.y=Rt,n.y=0;let f=n.x+i.z*Rt,d=n.z-i.x*Rt,g=Math.hypot(f,d);if(g>.02){let p=Math.min(Ef*Af*t,g*.4),y=-f/g*p,w=-d/g*p;n.x+=y,n.z+=w,i.z+=y*1.5/Rt,i.x-=w*1.5/Rt}let x=Math.hypot(n.x,n.z),m=x>0?Math.max(0,x-ls*t)/x:0;n.x*=m,n.z*=m,g<=.05&&(i.x=n.z/Rt,i.z=-n.x/Rt),i.y*=Math.exp(-2.5*t)}else n.y-=Af*t,i.multiplyScalar(Math.exp(-.12*t));let o=e.x,l=e.y,c=e.z;if(e.addScaledVector(n,t),e.y<Rt){e.y=Rt;let f=this.hit(0,1,0,Ox,Ef);f>.9&&this.events.push({type:"bounce",e:f}),n.y<.35&&(n.y=0)}for(let f of this.goals)Math.abs(e.z-f.z)<4&&(f.z>0?this.goalFrame(o,l,c,f):(this.mirror(),this.goalFrame(o,l,-c,f,-f.z),this.mirror()));let h=this.field;for(let[f,d,g]of[["x",h.x,1],["x",h.x,-1],["z",h.front,1],["z",-h.back,-1]])e[f]*g>d-Rt&&(e[f]=g*(d-Rt),n[f]*g>0&&(n[f]*=-.35,n.x*=.7,n.z*=.7));let u=i.length();u>1e-4&&(Cf.setFromAxisAngle(Oe.copy(i).multiplyScalar(1/u),u*t),this.q.premultiply(Cf).normalize())}capsule(t,e,n,i,r,a,o){let l=this.p;Oe.set(i-t,r-e,a-n);let c=Math.max(0,Math.min(1,((l.x-t)*Oe.x+(l.y-e)*Oe.y+(l.z-n)*Oe.z)/Oe.lengthSq())),h=l.x-t-Oe.x*c,u=l.y-e-Oe.y*c,f=l.z-n-Oe.z*c,d=Math.hypot(h,u,f);if(d<Rt+o&&d>1e-6){l.x+=h/d*(Rt+o-d),l.y+=u/d*(Rt+o-d),l.z+=f/d*(Rt+o-d);let g=this.hit(h/d,u/d,f/d,.72,.25);g>.8&&this.events.push({type:"post",e:g})}}mirror(){this.p.z*=-1,this.v.z*=-1,this.w.x*=-1,this.w.y*=-1}goalFrame(t,e,n,i,r=i.z){let{p:a,v:o}=this,l={...i,z:r},c=l.w/2+l.post;Math.abs(a.z-l.z)<.4&&(this.capsule(-c,0,l.z,-c,l.h+l.post,l.z,l.post),this.capsule(c,0,l.z,c,l.h+l.post,l.z,l.post),this.capsule(-c,l.h+l.post,l.z,c,l.h+l.post,l.z,l.post));let h=Math.abs(a.x)<c&&a.y<l.h;n<l.z+Rt&&a.z>=l.z+Rt&&h&&(this.caged=i,this.goal||(this.goal=!0,this.events.push({type:"goal",end:Math.sign(i.z),x:a.x,y:a.y,v:o.length()}))),a.z<l.z&&this.caged===i&&(this.caged=!1);let u=l.z+l.depth-.35*Math.max(0,a.y/l.h)*l.depth*.6;a.z>l.z&&a.z<l.z+l.depth+.5&&Math.abs(a.x)<c+.4&&a.y<l.h+.5&&(this.caged===i||n<=u&&Math.abs(t)<=c&&e<=l.h+l.post&&n>=l.z-.1?(this.net=Math.max(0,a.z+Rt-u),a.z>u-Rt&&(o.z>-.8&&(o.z=Math.max(-.8,o.z*.86-(a.z-u+Rt)*9)),o.multiplyScalar(.94),a.z>u+.3&&(a.z=u+.3,o.z>0&&(o.z=0))),Math.abs(a.x)>c-Rt&&(a.x=Math.sign(a.x)*(c-Rt),o.x*=-.12),a.y>l.h-Rt&&(a.y=l.h-Rt,o.y*=-.1)):(a.z>u&&o.z<0&&a.z<u+.3&&(a.z=u+.3,o.z*=-.1),Math.abs(a.x)>c&&o.x*a.x<0&&(a.x=Math.sign(a.x)*(c+Rt),o.x*=-.1),a.y>l.h&&o.y<0&&(a.y=l.h+l.post+Rt,o.y*=-.15,o.z+=.6*Math.sign(a.z-l.z-.9))))}ahead(t,e){let n=Math.hypot(this.v.x,this.v.z);if(n<1e-4)return e.copy(this.p);let i=Math.min(t,n/ls),r=n*i-ls*i*i/2;return e.set(this.p.x+this.v.x/n*r,Rt,this.p.z+this.v.z/n*r)}static pace(t,e){return t/e+ls*e/2}static settle(t){return Math.sqrt(2*ls*Math.max(0,t))}};var Ks=new I(0,1,0),Kt=(s,t,e)=>s<t?t:s>e?e:s,de=(s,t,e)=>s+(t-s)*e,oe=(s,t,e)=>(e=Kt((e-s)/(t-s),0,1),e*e*(3-2*e)),ce=s=>Math.atan2(Math.sin(s),Math.cos(s)),Qs=s=>s-Math.floor(s),ln=(s,t)=>1-Math.exp(-s*t),$r={walk:1.45,jog:3.5,sprint:6.7,dribbleSprint:6},Yn=.072,Rf=.9,js=[["walk",1.19],["jog",2.98],["run",4.33],["sprint",6]],Vx=[[0,.62],[.6,.95],[1.19,1.4],[2.98,2.42],[4.33,3.05],[6,3.6],[7,3.9]],Hx=(s,t)=>{for(let e=1;e<s.length;e++)if(t<=s[e][0])return de(s[e-1][1],s[e][1],(t-s[e-1][0])/(s[e][0]-s[e-1][0]));return s[s.length-1][1]},Et=new I,Jt=new I,ke=new I,Zn=new I,On=new zt,cn=new zt,Xc=new zt,ie={swing:.2,rate:2,into:.65,out:.2,push:20,lead:.5,wait:.05,need:17,fast:1.5,stop:7,turn:10,reach:.95,foot:.75,brake:13,rest:.2,err:.35,err2:.45,min:.65,back:2.1,sm:2.6,kill:.3,lim:18,vmin:1.8,near:.5,slow:.4},al=class{constructor(t,e){this.m=t,this.ball=e;let n=t.skeleton,i=Object.fromEntries(n.names.map((r,a)=>[r,a]));this.names=t.bones,this.B=Object.fromEntries(this.names.map((r,a)=>[r,a])),this.parent=this.names.map(r=>this.names.indexOf(n.names[n.parents[i[r]]])),this.off=this.names.map(r=>new I(...n.offsets[i[r]])),this.pose=t.pose(),this.tmp=t.pose(),this.kp=t.pose(),this.from=t.pose(),this.gq=this.names.map(()=>new zt),this.gp=this.names.map(()=>new I),this.L1=this.off[this.B.calf_l].length(),this.L2=this.off[this.B.foot_l].length(),this.legs=this.L1+this.L2,this.events=[],this.stats={reach:0},this.box={x:22.5,back:-18.5,front:25.2},this.pace=1,this.may=!0,this.strafe=!1,this.reset()}reset(t=0,e=0,n=0){this.p=new I(t,0,e),this.v=new I,this.acc=new I,this.h=n,this.hv=0,this.phase=0,this.rate=0,this.t=0,this.mode="stand",this.lean=new I,this.crouch=0,this.drop=0,this.blend=0,this.blendT=1,this.kick=null,this.pend=null,this.plan=null,this.cut=null,this.hard=0,this.own=!0,this.meet=0,this.touches=[],this.headYaw=0,this.headPitch=0,this.stopping=!1,this.dir=new I(Math.sin(n),0,Math.cos(n)),this.kv=1,this.dirAng=0,this.air=0,this.free=0,this.shield=0,this.rev=!1,this.lastTouch=null,this.lastAt=0,this.want=0,this.fromLocal=!1,this.idleT=0,this.foot={};for(let i of"lr")this.foot[i]={s:i,lock:!1,pos:new I,yaw:n,off:new I,offYaw:0,step:null,out:new I,prev:new I,aim:0,aimOff:new I,last:new I,planted:!1,tip:new I,heel:new I,tipV:new I};this.idle(this.pose),this.fk(this.pose,this.p,this.h);for(let i of"lr"){let r=this.foot[i];r.pos.copy(this.gp[this.B["ball_"+i]]),r.pos.y=this.m.ball,r.yaw=this.footYaw(i),r.lock=!0,r.out.copy(r.pos),r.last.copy(r.pos)}this.solve(.001)}footYaw(t){return Et.set(0,0,1).applyQuaternion(this.gq[this.B["foot_"+t]]),Math.atan2(Et.x,Et.z)}fk(t,e,n){On.setFromAxisAngle(Ks,n),Et.copy(t.r).applyQuaternion(On);for(let i=0;i<this.names.length;i++){let r=this.parent[i];r<0?(this.gq[i].copy(On).multiply(t.q[i]),this.gp[i].set(e.x+Et.x,Et.y,e.z+Et.z)):(this.gq[i].copy(this.gq[r]).multiply(t.q[i]),this.gp[i].copy(this.off[i]).applyQuaternion(this.gq[r]).add(this.gp[r]))}}sub(t){for(let e=t+1;e<this.names.length;e++){let n=this.parent[e];for(;n>t;)n=this.parent[n];if(n===t){let i=this.parent[e];this.gq[e].copy(this.gq[i]).multiply(this.pose.q[e]),this.gp[e].copy(this.off[e]).applyQuaternion(this.gq[i]).add(this.gp[i])}}}get speed(){return Math.hypot(this.v.x,this.v.z)}gaitAt(t){let e=0;for(;e<js.length-2&&t>js[e+1][1];)e++;return[js[e][0],js[e+1][0],oe(js[e][1],js[e+1][1],t)]}window(t){let[e,n,i]=this.gaitAt(this.speed),r=this.m.clips[e].win[t],a=this.m.clips[n].win[t];return[de(r[0],a[0],i),de(r[1],a[1],i)-oe(4.5,6.7,this.speed)*.04]}touchPhase(t){return t==="l"?Rf:Rf-.5}reach(t=this.speed){return de(.34,.5,oe(.6,5,t))+0}update(t,e){this.t+=t,this.events.length=0;let n=this.ball,i=n.p.x-this.p.x,r=n.p.z-this.p.z,a=Math.hypot(i,r),o=Math.min(1,Math.hypot(e.x,e.z)),l=0;o>.12&&(Et.set(e.x,0,e.z).normalize(),this.dir.copy(Et),l=e.walk?$r.walk:e.sprint?this.own?$r.dribbleSprint:$r.sprint:e.analog?de(1,$r.jog+.2,oe(.15,.9,o)):$r.jog,l*=this.pace),this.want=l;let c=Math.hypot(n.v.x-this.v.x,n.v.z-this.v.z),h=this.own;this.own=this.kick||!this.may?!1:n.p.y<.45&&(h?a<(this.t<this.hard?2.4:1.9)&&c<(this.t<this.hard?9:7):a<1.25&&c<9&&this.t>(this.free||0)),this.pend&&(this.pend.t-=t,this.pend.t<0?this.pend=null:!this.kick&&(this.own||a<2.2)&&n.p.y<.5&&this.startKick(this.pend)),this.kick?this.runKick(t):this.locomote(t,l),this.animate(t),this.solve(t),this.contacts(t)}arrive(t,e,n,i,r,a){r=Math.max(r,.07),Et.set(6*(t-this.p.x)/(r*r)-(4*this.v.x+2*n)/r,0,6*(e-this.p.z)/(r*r)-(4*this.v.z+2*i)/r);let o=Et.length();return o>a&&Et.multiplyScalar(a/o),Et}turn(t,e,n){let i=ce(t-this.h),r=this.speed,a=n||de(8.5,3.4,oe(1,6,r)),o=Kt(i*9,-a,a);return this.hv+=(o-this.hv)*ln(16,e),this.h=ce(this.h+this.hv*e),i}move(t,e){this.acc.lerp(t,ln(18,e));let n=this.v.x,i=this.v.z;this.v.x+=t.x*e,this.v.z+=t.z*e,this.p.x+=(n+this.v.x)/2*e,this.p.z+=(i+this.v.z)/2*e,this.p.x=Kt(this.p.x,-this.box.x,this.box.x),this.p.z=Kt(this.p.z,this.box.back,this.box.front)}startCut(t){if(this.cut||!t||this.mode!=="gait"||this.t<this.lastAt+ie.rest||this.t<(this.cutAt||0))return;let e=this.ball,n=this.speed,i=Math.hypot(e.v.x,e.v.z),r=Math.atan2(this.dir.x,this.dir.z),a=Math.abs(ce(r-(i>1?Math.atan2(e.v.x,e.v.z):this.h)));if(!(this.hard>0&&this.t<this.hard+1&&n<1.2&&i<.9)&&(a<ie.min||n<1.4&&i<1.4)||e.p.y>.3||Math.hypot(e.p.x-this.p.x,e.p.z-this.p.z)>ie.reach)return;let l=null,c=9;for(let h of"lr"){let u=this.foot[h];if(u.lock||u.step)continue;let f=Math.hypot(e.p.x-u.tip.x,e.p.z-u.tip.z);f<c&&(c=f,l=h)}l&&c<ie.foot&&(this.cut={foot:l,t:0,T:Kt(c/5.5,.08,.18),a:r,over:a>2.1})}locomote(t,e){let n=this.ball,i=this.speed;if(!this.own||!e?this.cut=null:this.startCut(e),this.cut){let m=this.cut;m.t+=t,m.a=Math.atan2(this.dir.x,this.dir.z),this.plan=null,this.stopping=this.rev=!1;let p=Math.hypot(n.v.x,n.v.z),y=p>.8?n.v.x/p:Math.sin(this.h),w=p>.8?n.v.z/p:Math.cos(this.h);Et.set(n.v.x+(n.p.x-y*ie.near-this.p.x)*5-this.v.x,0,n.v.z+(n.p.z-w*ie.near-this.p.z)*5-this.v.z).multiplyScalar(12),Et.length()>ie.brake&&Et.setLength(ie.brake),this.move(Et,t),this.turn(this.h+Kt(ce(m.a-this.h),-.9,.9),t,ie.turn*.7);return}if(this.own){let m=this.plan=this.choose(e);if(m&&this.t<this.hard&&m.T>ie.slow&&e){n.ahead(.4,Jt);let p=.4,y=this.dir.x,w=this.dir.z;Et.set(((Jt.x-y*ie.near-this.p.x)/p-this.v.x)*8,0,((Jt.z-w*ie.near-this.p.z)/p-this.v.z)*8),Et.length()>ie.lim&&Et.setLength(ie.lim),this.move(Et,t),this.turn(Math.atan2(y,w),t,ie.turn);return}if(m){let p=this.t<this.hard?ie.lim:de(9,13,oe(1,5,i));this.move(this.arrive(m.x,m.z,m.vx,m.vz,m.T,p),t),this.turn(Math.atan2(m.dx,m.dz),t,de(ie.turn,ie.turn-3,oe(2,6,i)));let y=(e&&!this.rev||this.stopping?Math.max(e*1.12,2.2):Math.min(6.4,Math.hypot(n.v.x,n.v.z)+1.4))+.2,w=this.speed;w>y&&this.v.multiplyScalar(de(1,y/w,ln(10,t)));return}}else this.plan=null;let r=this.dir.x,a=this.dir.z,o=e,l=ce(Math.atan2(r,a)-this.h);if(e>0){let m=oe(.9,1.7,Math.abs(l))*oe(1.6,3,i);if(o=e*(1-.9*m),!this.own){n.ahead(.35,Jt);let y=Jt.x-this.p.x-this.v.x*.35,w=Jt.z-this.p.z-this.v.z*.35,b=Math.hypot(y,w);b<1.6&&b>.3&&n.p.y<.5&&(y*r+w*a)/b>.5&&this.t>(this.free||0)&&(r=de(r,y/b,.6),a=de(a,w/b,.6))}this.turn(Math.atan2(r,a),t)}else this.hv*=Math.exp(-12*t),this.h=ce(this.h+this.hv*t);let c=ke.set(Math.sin(this.h),0,Math.cos(this.h)),h=this.v.x*c.x+this.v.z*c.z,u=this.v.x*c.z-this.v.z*c.x,f=de(5.2,1.7,oe(1,6.5,h)),d=7.5,g=Kt((o-h)*9,-d,f),x=Kt(-u*12,-11,11);this.move(Et.set(c.x*g+c.z*x,0,c.z*g-c.x*x),t),this.stopping=e===0}choose(t){let e=this.ball,n=this.speed,i=t>0&&Math.abs(ce(Math.atan2(this.dir.x,this.dir.z)-this.h));this.rev=i>1.9&&this.t>this.hard&&n>(this.rev?1.5:2.6)&&e.v.x*this.dir.x+e.v.z*this.dir.z<.3;let r=t>0&&!this.rev,a=this.dir.x,o=this.dir.z;if(r)this.stopping=!1;else{let A=Math.hypot(e.v.x,e.v.z),v=e.ahead(9,Jt),R=Math.sin(this.h),L=Math.cos(this.h);if(this.stopping||n<1.1&&A<1.1){this.stopping=!0;let S=v.x-R*.4,_=v.z-L*.4,E=Math.hypot(S-this.p.x,_-this.p.z);return A>2.4&&E>1.6?null:E<.14&&n<.3?(this.v.multiplyScalar(.8),{x:this.p.x,z:this.p.z,vx:0,vz:0,T:.4,dx:R,dz:L}):{x:S,z:_,vx:0,vz:0,T:Kt(2*E/Math.max(n,.9),.32,1.2),dx:R,dz:L}}a=R,o=L}if(this.mode==="stand"&&!r)return null;let l=Math.max(this.rate,.8),c=this.reach(),h=r?this.meet-this.t-.22/l:(this.lastAt||0)+.28-this.t,u=Math.hypot(e.v.x,e.v.z),f=null,d=null,g=Math.atan2(a,o),x=r&&Math.abs(ce(g-this.h))>.45,m=oe(3.8,5.2,n)*(x?0:1),p=ie.swing*(1-m),y=ie.rate*(1-m),w=x&&u>1.2&&n>1.5?Math.atan2(e.v.x,e.v.z):null,b=x?ie.need:13;x&&(h=Math.min(h,ie.wait));for(let A=0;A<5;A++)for(let v of"lr"){let R=Qs(this.touchPhase(v)-this.phase)/l+A/l;if(R<.012&&this.lastTouch===v||R<h)continue;e.ahead(R,Jt);let L=w===null?this.h+Kt(ce(g-this.h),-(p+R*y),p+R*y):w+Kt(ce(g-w),-ie.lead,ie.lead),S=ce(w===null?L-this.h:g-w),_=Math.sin(L),E=Math.cos(L),D=v==="l"?1:-1,U=Jt.x-_*c-E*D*.1,z=Jt.z-E*c+_*D*.1,O=r?Kt(t,n-4.5*R,n+4.2*R)*(1-ie.into*oe(.5,1.8,Math.abs(S))):Math.max(1,Math.min(n,u+.4)),N=Math.max(R,.05),X=Math.hypot(6*(U-this.p.x)/(N*N)-(4*this.v.x+2*_*O)/N,6*(z-this.p.z)/(N*N)-(4*this.v.z+2*E*O)/N),H={foot:v,T:R,x:U,z,vx:_*O,vz:E*O,dx:_,dz:E,need:X,sp:O};X<b||R<.16?(!f||R<f.T)&&(f=H):(!d||X+R*6<d.need+d.T*6)&&(d=H)}return f||d}requestKick(t,e,n){this.pend={type:t,power:e,aim:n,t:1.4}}startKick(t){let e=this.ball,n=29/60,i=null,r=Math.atan2(t.aim.x-e.p.x,t.aim.z-e.p.z);for(let c of"rl"){let h=this.m.clips[t.type+(c==="l"?"_l":"")];if(this.mode==="stand"||this.foot[c].lock)for(let f=.38;f<=.8;f+=.03){e.ahead(f,Jt);let d=Math.atan2(t.aim.x-Jt.x,t.aim.z-Jt.z),g=ke.set(h.foot[0],0,h.foot[2]),x=Math.sin(d),m=Math.cos(d),p=Jt.x-x*(Rt+Yn)-(g.x*m+g.z*x),y=Jt.z-m*(Rt+Yn)-(-g.x*x+g.z*m),w=Kt(this.speed*.62,1.6,4),b=Math.hypot(6*(p-this.p.x)/(f*f)-(4*this.v.x+2*x*w)/f,6*(y-this.p.z)/(f*f)-(4*this.v.z+2*m*w)/f),A=Math.abs(ce(d-this.h)),v=b*.12+Math.abs(f-n)*5+A*.15+(A/f>5.5?3:0);b<24&&(!i||v<i.cost)&&(i={cost:v,s:c,T:f,vm:w})}}if(!i||i.cost>2.6&&t.t>.35)return;let a=t.type+(i.s==="l"?"_l":""),o=this.m.clips[a],l=o.contactFrame-29.5;this.kick={...t,name:a,clip:o,foot:i.s,T:i.T,f:l,play:29.5/60/i.T,hit:!1,vm:i.vm,age:0,carry:new I,ang:r},this.pend=null,this.plan=null,this.startBlend(.17),this.mode="kick",this.events.push({type:"windup"})}startBlend(t){this.from.r.copy(this.pose.r),this.from.q.forEach((e,n)=>e.copy(this.pose.q[n])),this.fromLocal=!0,this.blend=0,this.blendT=t}clipRoot(t,e,n){let i=Kt(Math.floor(e),0,t.n-2),r=Kt(e-i,0,1);return n.set(de(t.r[i*3],t.r[i*3+3],r),0,de(t.r[i*3+2],t.r[i*3+5],r))}clipYaw(t,e){let n=Kt(Math.round(e),0,t.n-1)*this.names.length*4,i=t.q;return cn.set(i[n],i[n+1],i[n+2],i[n+3]),Et.set(0,0,1).applyQuaternion(cn),Math.atan2(Et.x,Et.z)}runKick(t){let e=this.kick,n=e.clip,i=this.ball;if(e.age+=t,this.clipRoot(n,e.f,Zn),e.hit){let r=e.f+t*60;this.clipRoot(n,r,ke),ke.sub(Zn);let a=Math.sin(this.h),o=Math.cos(this.h),l=ke.x*o+ke.z*a,c=-ke.x*a+ke.z*o;e.c0||(e.c0=!0,e.carry.set(this.v.x-l/t,0,this.v.z-c/t)),e.carry.multiplyScalar(Math.exp(-5*t));let h=l/t+e.carry.x,u=c/t+e.carry.z;Et.set((h-this.v.x)/t,0,(u-this.v.z)/t),Et.length()>30&&Et.setLength(30),this.acc.lerp(Et,ln(6,t)),this.v.set(h,0,u),this.p.x+=h*t,this.p.z+=u*t,this.p.x=Kt(this.p.x,-this.box.x,this.box.x),this.p.z=Kt(this.p.z,this.box.back,this.box.front),e.f=r;let f=this.clipYaw(n,e.f);if(e.yw0===void 0&&(e.yw0=this.clipYaw(n,n.contactFrame+9)),e.f>n.contactFrame+9){let m=ce(f-e.yw0);this.h=ce(this.h-(m-(e.ywd||0))*.85),e.ywd=m}let d=e.f-n.contactFrame,g=e.type==="shot"?this.want?34:50:this.want?18:38,x=this.foot[e.foot==="l"?"r":"l"];(d>g||e.f>n.n-3)&&this.endKick(e.foot)}else{let r=e.T-e.age;i.ahead(Math.max(0,r),Jt);let a=Math.atan2(e.aim.x-Jt.x,e.aim.z-Jt.z),o=Math.sin(a),l=Math.cos(a);e.ang=a;let c=n.foot[0],h=n.foot[2],u=Jt.x-o*(Rt+Yn)-(c*l+h*o),f=Jt.z-l*(Rt+Yn)-(-c*o+h*l);this.move(this.arrive(u,f,o*e.vm,l*e.vm,r,26),t),this.speed>7.5&&this.v.multiplyScalar(7.5/this.speed);let d=ce(a-this.h);this.h=ce(this.h+d*Math.min(1,t/Math.max(r*.62,t))),this.hv=0,e.f+=t*60*e.play,e.left=r,e.point=(e.point||new I).copy(Jt),r-t<=0&&(e.f=n.contactFrame,e.ready=!0)}}endKick(t){this.kick=null,this.startBlend(.22),this.mode=this.want>0||this.speed>.7?"gait":"stand";let e=this.window(t);if(this.phase=this.foot[t].lock?Qs(e[0]+.04):Qs(this.window(t)[0]-.12),this.dirAng=0,this.mode==="stand")for(let n of"lr")this.foot[n].lock||this.beginStep(n)}animate(t){let e=this.speed,n=this.m;if(this.mode==="stand"&&(this.want>0||e>.55)&&!this.kick&&this.startGait(),this.mode==="gait"&&e<.32&&!this.want){this.mode="stand",this.startBlend(.3);for(let i of"lr")this.foot[i].lock||this.beginStep(i)}if(this.kick)n.sample(this.kick.name,this.kick.f,!1,this.pose);else if(this.mode==="stand")this.idle(this.pose),this.rate=0;else{let[i,r,a]=this.gaitAt(e),o=n.clips[i],l=n.clips[r],c=de(o.stride,l.stride,a),h=Hx(Vx,e)*(this.strafe?.7:1);this.rate=Math.max(e/h,.82),this.phase=Qs(this.phase+this.rate*t),this.kv=e/this.rate/c,n.phase(i,this.phase,this.pose),n.mix(this.pose,n.phase(r,this.phase,this.tmp),a);let u=1-oe(.15,.9,e);u>0&&n.mix(this.pose,this.idle(this.tmp),u*.8);let f=e>.3?ce(Math.atan2(this.v.x,this.v.z)-this.h):0;this.dirAng=this.strafe?ce(this.dirAng+ce(f-this.dirAng)*ln(12,t)):this.dirAng+(Kt(f,-1.7,1.7)-this.dirAng)*ln(12,t)}if(this.blend<1&&this.fromLocal){this.blend=Math.min(1,this.blend+t/this.blendT);let i=1-oe(0,1,this.blend);for(let r=0;r<this.pose.q.length;r++)this.pose.q[r].slerp(this.from.q[r],i);this.pose.r.lerp(this.from.r,i)}}idle(t){let e=this.m.clips.idle,n=-.085;return this.m.sample("idle",this.t/e.dur*e.n,!0,t),cn.setFromAxisAngle(ke.set(1,0,0),n),t.q[0].premultiply(cn),t.r.applyQuaternion(cn),t}startGait(){this.mode="gait",this.startBlend(.2);let t=this.foot.l.last,e=this.foot.r.last,n=this.dir,i=(t.x-e.x)*n.x+(t.z-e.z)*n.z,r=i<0?"l":"r";this.phase=Qs(this.window(r)[1]+.01);for(let a of"lr")this.foot[a].step=null}beginStep(t){let e=this.foot[t];e.lock=!1,e.step={t:0,d:.3,from:e.last.clone(),yaw:e.curYaw??e.yaw},e.off.set(0,0,0),e.offYaw=0}contactNow(t){if(this.kick){let r=this.kick.clip.contact[t],a=Kt(Math.round(this.kick.f),0,r.length-1);return!!r[a]&&this.blend>.4||this.foot[t].lock&&this.blend<.4&&!!r[a]}let[e,n]=this.window(t);return Qs(this.phase-e)<n-e}solve(t){let e=this.B,n=this.m,i=this.speed;this.fk(this.pose,this.p,this.h);let r=this.gp[0].clone(),a={};for(let A of"lr"){let v=this.foot[A],R=e["ball_"+A],L=e["foot_"+A],S=Et.copy(this.gp[R]).clone(),_=this.footYaw(A),E=this.gq[L].clone();if(this.mode==="gait"){let U=Math.sin(this.h),z=Math.cos(this.h),O=S.x-r.x,N=S.z-r.z,X=O*U+N*z,H=O*z-N*U;X*=de(1,this.kv,.96);let J=Math.cos(this.dirAng),j=Math.sin(this.dirAng),at=X*J,ft=H+X*j;S.x=r.x+U*at+z*ft,S.z=r.z+z*at-U*ft}S.y=Math.max(S.y,n.ball),a[A]={P:S,yaw:_,F:E};let D=this.mode==="stand"?!v.step:this.contactNow(A);if(D||(v.held=!1),this.mode==="stand"){!v.step&&!v.lock&&(v.lock=!0,v.pos.copy(v.last),v.pos.y=n.ball,v.yaw=v.curYaw??_);let U=this.foot[A==="l"?"r":"l"],z=Math.hypot(S.x-v.pos.x,S.z-v.pos.z),O=Math.abs(ce(_-v.yaw));v.lock&&!U.step&&(z>.13||O>.42)&&z*2+O>(U.need||0)&&this.beginStep(A),v.need=v.lock?z*2+O:0}else D&&!v.lock&&!v.held?(v.lock=!0,v.pos.copy(v.last),v.yaw=v.curYaw??_,v.age=0,v.y0=v.last.y,v.cutAim&&(v.cutAim=!1,v.aimW=0),this.events.push({type:"step",foot:A,x:v.pos.x,z:v.pos.z,s:i})):v.lock&&(!D||(v.over||0)>.018)&&(v.held=D,v.lock=!1,v.off.copy(v.last).sub(S),v.offYaw=ce((v.curYaw??v.yaw)-_))}for(let A of"lr"){let v=this.foot[A],R=a[A],L;if(v.step){let E=v.step;E.t+=t;let D=oe(0,1,E.t/E.d);Et.copy(E.from).lerp(R.P,D),Et.y=de(E.from.y,n.ball,D)+Math.sin(Math.PI*Kt(E.t/E.d,0,1))*.06,v.out.copy(Et),L=E.yaw+ce(R.yaw-E.yaw)*D,E.t>=E.d&&(v.step=null,v.lock=!0,v.pos.copy(v.out),v.pos.y=n.ball,v.yaw=L,v.age=1)}else if(v.lock){v.age=(v.age||0)+t;let E=ln(28,t);v.y0=de(v.y0??n.ball,Math.max(n.ball,(this.mode==="stand",n.ball)),E),v.out.set(v.pos.x,v.y0,v.pos.z),L=v.yaw}else{let E=Math.exp(-(this.kick?13:11)*t);v.off.multiplyScalar(E),v.offYaw*=E,v.out.copy(R.P).add(v.off),v.held&&(v.out.y+=.035),L=R.yaw+v.offYaw,v.y0=void 0}this.aimFoot(A,v,t),v.out.y=Math.max(v.out.y,n.ball),v.F=cn.setFromAxisAngle(Ks,ce(L-R.yaw)).multiply(R.F).clone(),v.curYaw=L,v.planted=v.lock,Jt.copy(this.off[e["ball_"+A]]).applyQuaternion(v.F);let S=n.ball-Jt.y,_=this.mode==="stand"&&!v.step?1:v.lock?oe(.15,.108,S):0;v.flat=(v.flat||0)+(_-(v.flat||0))*ln(22,t),v.flat>.01&&v.F.slerp(cn.setFromAxisAngle(Ks,L),v.flat)}let o=this.kick?.25:1,l=Math.sin(this.h),c=Math.cos(this.h),h=this.acc.x*l+this.acc.z*c,u=this.acc.x*c-this.acc.z*l,f=(Kt(h*.055,-.27,.24)+.1*oe(3,6.2,i))*o,d=Kt(u*.062,-.42,.42)*o*oe(.4,2,i);Jt.set(l*f+c*d,0,c*f-l*d),this.lean.lerp(Jt,ln(9,t));let g=this.lean.length(),x=oe(1.5,6.5,-h)*oe(.5,2,i)*o,m=oe(4,11,Math.abs(u))*oe(1,3,i)*o;if(this.crouch+=(.075*x+.06*m-this.crouch)*ln(8,t),this.fk(this.pose,this.p,this.h),g>1e-4){Xc.setFromAxisAngle(ke.set(this.lean.z/g,0,-this.lean.x/g),g);let A=this.gp[0];Et.set(A.x-this.p.x,A.y,A.z-this.p.z).applyQuaternion(Xc),A.x=de(A.x,this.p.x+Et.x,.72),A.z=de(A.z,this.p.z+Et.z,.72),A.y=de(A.y,Et.y,.8),this.gq[0].premultiply(Xc)}this.gp[0].y-=this.crouch,this.sub(0);let p=this.legs*.992,y=0;for(let A of"lr"){let v=this.foot[A];v.ank=(v.ank||new I).copy(this.off[e["ball_"+A]]).applyQuaternion(v.F).negate().add(v.out),v.ank.y<n.ankle-.004&&(v.ank.y=n.ankle-.004);let R=this.gp[e["thigh_"+A]],L=R.x-v.ank.x,S=R.z-v.ank.z,_=L*L+S*S,E=Math.sqrt(Math.max(.05,p*p-_));(v.lock||v.step)&&(y=Math.max(y,R.y-v.ank.y-E))}y=Kt(y,0,.2),this.drop=y>this.drop?de(this.drop,y,ln(45,t)):de(this.drop,y,ln(9,t)),this.drop<y-.02&&(this.drop=y-.02),this.gp[0].y-=this.drop,this.sub(0),this.arms(o);let w=Kt(this.hv*.045,-.22,.22)*o,b=e.spine_02;this.pose.q[b].premultiply(cn.setFromAxisAngle(Ks,w)),this.look(t),this.sub(e.spine_01);for(let A of"lr")this.leg(A,t)}arms(t){let e=this.B,n=this.mode==="gait"?oe(1.8,6,this.speed)*t:0;this.armW=(this.armW||0)+(n-(this.armW||0))*.12;let i=this.armW;if(i<.01)return;let r=Math.cos((this.phase-.03)*2*Math.PI);for(let[a,o]of[["l",-1],["r",1]]){let l=r*o;this.pose.q[e["upperarm_"+a]].premultiply(cn.setFromAxisAngle(ke.set(1,0,0),(.34-.4*l)*i)),this.pose.q[e["lowerarm_"+a]].premultiply(cn.setFromAxisAngle(ke.set(1,0,0),(-.22-.16*l)*i))}}look(t){let e=this.B,n=this.ball,i=this.gp[e.head],r=n.p.x-i.x,a=n.p.z-i.z,o=Math.hypot(r,a),l=Kt(ce(Math.atan2(r,a)-this.h),-1,1)*.55,c=Kt(Math.atan2(i.y-n.p.y,o)-.12,-.2,.62)*.6;if(!this.kick&&this.speed<.6&&!this.want){let u=oe(-.2,.7,Math.sin(this.t*.55));c=de(-.22,c*.45,u),l*=u}if(this.kick)c=this.kick.hit?-.38:-.16,l*=this.kick.hit?.3:.5;else if(this.own&&this.speed>1.2){let u=.5+.5*Math.sin(this.t*1.7);c*=.45+.4*u,this.want&&(l=de(l,Kt(ce(Math.atan2(this.dir.x,this.dir.z)-this.h),-.9,.9)*.7,.7))}this.headYaw+=(l-this.headYaw)*ln(7,t),this.headPitch+=(c-this.headPitch)*ln(6,t);let h=Kt((this.lean.x*Math.cos(this.h)-this.lean.z*Math.sin(this.h))*.6,-.25,.25);for(let[u,f]of[["neck_01",.4],["head",.6]])this.pose.q[e[u]].premultiply(cn.setFromAxisAngle(ke.set(0,0,1),h*f)).premultiply(cn.setFromAxisAngle(ke.set(1,0,0),this.headPitch*f)).premultiply(cn.setFromAxisAngle(Ks,this.headYaw*f))}aimFoot(t,e,n){let i=this.kick,r=this.plan,a=this.ball,o=0;if(i&&i.foot===t){let l=i.hit?0:i.left??i.T;if(!i.hit)o=oe(.13,.01,l),o>0&&(Jt.copy(i.point),ke.set(i.aim.x-Jt.x,0,i.aim.z-Jt.z).normalize(),Zn.set(Jt.x-ke.x*(Rt+Yn),Math.max(this.m.ball,i.type==="shot"?.07:.08),Jt.z-ke.z*(Rt+Yn)),e.aimOff.copy(Zn).sub(e.out));else{e.aimOff.multiplyScalar(Math.exp(-11*n)),e.out.add(e.aimOff);return}}else if(this.cut&&this.cut.foot===t){let l=this.cut,c=l.over?.02:Rt+Yn-.02;o=oe(0,l.T,l.t+n),e.lock=!1,e.held=e.cutAim=!0,Zn.set(a.p.x-Math.sin(l.a)*c,l.over?Rt*2+.03:.075,a.p.z-Math.cos(l.a)*c),e.aimOff.copy(Zn).sub(e.out);let h=e.aimOff.length();h>.55&&e.aimOff.multiplyScalar(.55/h)}else if(r&&r.foot===t&&!e.lock&&!e.step&&r.T<.17){o=oe(.17,.012,r.T),a.ahead(r.T,Jt);let l=this.strikeDir(ke);Zn.set(Jt.x-l.x*(Rt+Yn),.068,Jt.z-l.z*(Rt+Yn)),e.aimOff.copy(Zn).sub(e.out);let c=e.aimOff.length();c>.34&&e.aimOff.multiplyScalar(.34/c)}else if(e.aimW>.001){let l=e.aimW;e.aimW*=Math.exp(-13*n),e.aimOff.multiplyScalar(e.aimW/l),e.out.add(e.aimOff),e.lock&&(e.pos.x=e.out.x,e.pos.z=e.out.z,e.aimW=0);return}o>0&&(e.aimOff.multiplyScalar(o),e.out.add(e.aimOff),e.aimW=1)}strikeDir(t){let e=Kt(ce(Math.atan2(this.dir.x,this.dir.z)-this.h),-.7,.7)*(this.want?.6:0),n=this.h+e;return t.set(Math.sin(n),0,Math.cos(n))}leg(t,e){let n=this.B,i=this.foot[t],r=n["thigh_"+t],a=n["calf_"+t],o=n["foot_"+t],l=n["ball_"+t],c=this.gp[r],h=this.gp[a],u=this.gp[o],f=i.ank,d=c.distanceTo(f),g=Kt(d,.25,this.legs*.9985);i.over=d-this.legs*.9985,i.lock&&d>g&&(this.stats.reach=Math.max(this.stats.reach,d-g)),d>g&&f.sub(c).multiplyScalar(g/d).add(c);let x=Et.copy(c).sub(h),m=Jt.copy(u).sub(h),p=Math.acos(Kt(x.dot(m)/(this.L1*this.L2),-1,1)),y=Math.acos(Kt((this.L1**2+this.L2**2-g*g)/(2*this.L1*this.L2),-1,1)),w=ke.copy(x).cross(m),b=Zn.set(1,0,0).applyQuaternion(this.gq[r]);(w.lengthSq()<1e-6||p>3.02)&&(w.copy(b).multiplyScalar(-1),Zn.copy(x).cross(m).dot(w)<0&&p<3.02&&w.negate()),w.normalize(),On.setFromAxisAngle(w,y-p),this.gq[a].premultiply(On),u.copy(h).add(m.applyQuaternion(On)),On.setFromUnitVectors(Et.copy(u).sub(c).normalize(),Jt.copy(f).sub(c).normalize()),this.gq[r].premultiply(On),this.gq[a].premultiply(On),h.sub(c).applyQuaternion(On).add(c),u.copy(this.off[o]).applyQuaternion(this.gq[a]).add(h),this.gq[o].copy(i.F);let A=this.gp[l].copy(this.off[l]).applyQuaternion(i.F).add(u);this.gq[l].copy(i.F).multiply(this.pose.q[l]);let v=oe(.075,.04,A.y);v>0&&this.gq[l].slerp(cn.setFromAxisAngle(Ks,i.curYaw),v),i.last.copy(A);let R=i.tip.x,L=i.tip.y,S=i.tip.z;i.tip.set(0,.012,Yn-.05).applyQuaternion(this.gq[l]).add(A),i.heel.set(0,-.045,-.02).applyQuaternion(i.F).add(u),e>0&&i.tipV.set((i.tip.x-R)/e,(i.tip.y-L)/e,(i.tip.z-S)/e);for(let _ of[r,a,o,l])this.pose.q[_].copy(On.copy(this.gq[this.parent[_]]).invert()).multiply(this.gq[_])}clear(t,e){let n=this.ball,i=n.p.x-t.tip.x,r=n.p.z-t.tip.z,a=Math.hypot(i,r)||1;n.p.x-=i/a*e,n.p.z-=r/a*e}gap(t){return Math.hypot(this.ball.p.x-t.tip.x,this.ball.p.y-t.tip.y,this.ball.p.z-t.tip.z)-Rt-.05}contacts(t){let e=this.ball,n=this.kick,i=this.plan;if(n&&!n.hit&&!n.ready&&n.left<.07&&this.gap(this.foot[n.foot])<.004&&(n.ready=!0,n.f=n.clip.contactFrame-1),n&&n.ready&&!n.hit){let r=this.foot[n.foot],a=this.gap(r);n.hit=!0,n.gap=a,a<0&&this.clear(r,a);let o=e.p,l=n.aim,c=Math.hypot(l.x-o.x,l.z-o.z),h=n.ang;if(a<.2&&o.y<.6){if(n.launch)n.launch(e,h,n);else if(n.type==="shot"){let u=de(17,30,n.power),f=de(.1,.23,n.power)+(n.lift||0),d=n.curl||0;e.strike(Et.set(Math.sin(h-d*.12)*Math.cos(f)*u,Math.sin(f)*u,Math.cos(h-d*.12)*Math.cos(f)*u),Jt.set(-Math.cos(h)*9,d*-46,Math.sin(h)*9))}else{let u=Kt(Math.sqrt(16+2*ls*c)*(1+c*.012),6,17);e.strike(Et.set(Math.sin(h)*u,.35,Math.cos(h)*u),Jt.set(Math.cos(h)*u*5,0,-Math.sin(h)*u*5))}this.events.push({type:n.type,foot:n.foot,gap:a,v:e.v.length(),footV:r.tipV.length()}),this.free=this.t+.55,this.own=!1}else this.events.push({type:"miss",gap:a});return}if(this.cut&&this.own){let r=this.cut,a=this.foot[r.foot],o=this.gap(a);r.t>=r.T*.7&&o<.03||r.t>=r.T&&o<.12?(this.cut=null,a.held=!1,o<0&&!r.over&&this.clear(a,o),this.touch(a,null,o,r)):r.t>r.T+.08&&(this.cut=null,this.cutAt=this.t+.08);return}if(i&&i.foot&&this.own&&i.T<.1){let r=this.foot[i.foot],a=this.gap(r);if(a<0&&this.clear(r,a),a<.006||i.T-t<=.004&&a<.075){this.touch(r,i,a);return}}if(!(this.t<(this.shield||0)))for(let r of"lr"){if(n&&r===n.foot&&!n.hit)continue;let a=this.foot[r];for(let o of[a.tip,a.heel]){let l=e.p.x-o.x,c=e.p.y-o.y,h=e.p.z-o.z,u=Math.hypot(l,c,h),f=Rt+.05;if(u>=f||u<1e-5)continue;let d=l/u,g=h/u,x=a.lock||this.stopping&&this.own?Et.set(0,0,0):Et.copy(a.tipV);this.stopping&&this.own&&(e.v.x*=.8,e.v.z*=.8);let m=this.own?this.speed+.2:7;x.length()>m&&x.setLength(m);let p=(e.v.x-x.x)*d+(e.v.z-x.z)*g;e.p.x+=d*(f-u),e.p.z+=g*(f-u),p<0&&(e.v.x-=p*1.12*d,e.v.z-=p*1.12*g,p<(this.speed<1.8?-1.2:0)&&(e.v.x*=.75,e.v.z*=.75),p<-2&&this.events.push({type:"trap",foot:r,e:-p}))}}}touch(t,e,n,i){let r=this.ball,a=this.speed,o=Math.max(this.rate,.8),l=!i&&this.t>this.hard&&this.want>0&&a>2.2&&Math.abs(ce(Math.atan2(this.dir.x,this.dir.z)-this.h))>1.9,c=this.want>0&&!l,h,u;if(c){let d=i?3.2:de(2.6,ie.fast,oe(1.5,6.5,a));u=this.h+Kt(ce(Math.atan2(this.dir.x,this.dir.z)-this.h),-d,d);let g=Math.abs(ce(u-this.h)),x=a>5&&g<.3?3:1,m=Kt(this.want,a-4*.5/o,a+3.4*x*.5/o)*(1-ie.out*oe(.4,1.8,g));g>.35&&(x=Math.max(1,Math.min(3,Math.round(Math.hypot(Math.sin(u)*m-this.v.x,Math.cos(u)*m-this.v.z)/ie.push*o*2+.2))));let p=x*.5/o,y=x%2?t.s==="l"?-1:1:t.s==="l"?1:-1,w=this.reach(m),b=Math.sin(u),A=Math.cos(u),v=this.p.x+(this.v.x+b*m)/2*p,R=this.p.z+(this.v.z+A*m)/2*p,L=v+b*w+A*y*.1-r.p.x,S=R+A*w-b*y*.1-r.p.z,_=Math.hypot(L,S);if(h=Zr.pace(_,p),Et.set(L/_*h,a>4.8?.45:.12,S/_*h),i){let E=Math.atan2(this.v.x,this.v.z),D=Math.abs(ce(u-E)),U=de(ie.err,ie.err2,oe(3,6,a));if(D>ie.back&&a>3.6)h=a*ie.kill,Et.set(Math.sin(E)*h,0,Math.cos(E)*h),i.kill=!0;else{let z=u+Kt(ce(Math.atan2(Et.x,Et.z)-u),-U,U);h=Kt(h,1.4,de(4.2,ie.vmin,oe(.7,ie.sm,D)*oe(2.2,5.5,a))),Et.set(Math.sin(z)*h,.12,Math.cos(z)*h)}this.hard=this.t+.7}this.meet=this.t+p}else{u=this.h;let d=a<1.2?.02:a*a/(2*(l?ie.stop:4.2))+(l?-.1:-.2),g=!l&&a>3;h=g?a*.65:Zr.settle(d),Et.set(Math.sin(u)*h,0,Math.cos(u)*h),this.stopping=!g,this.meet=0}r.strike(Et,Jt.set(Et.z/Rt*.9,0,-Et.x/Rt*.9)),this.lastTouch=t.s,this.lastAt=this.t,this.shield=this.t+(i?.over&&!i.kill?.4:c?.14:.26);let f={type:"touch",cut:!!i,foot:t.s,gap:n,t:this.t,s:a,v:h};this.touches.push(f),this.touches.length>60&&this.touches.shift(),this.events.push(f),this.plan=null}};var xn=(s,t,e)=>s<t?t:s>e?e:s,Yc=(s,t,e)=>s+(t-s)*e,Jr=(s,t,e)=>(e=xn((e-s)/(t-s),0,1),e*e*(3-2*e));var ol=new I(0,1,0),$n=new I,tr=new I,Gx=new I,Wx=new I,ll=new I,Rn=new zt,cl=new zt,If=new zt,Fi=Math.PI/180,qx={dive:{spine:[-8,0,6],head:[-6,0,0],armL:[[.12,1,.12],[.05,1,.18]],armR:[[-.12,1,.12],[-.05,1,.18]],legL:[[.16,-.75,.62],[.1,-.8,-.5]],legR:[[-.12,-1,-.1],[-.05,-.95,-.3]]},tuck:{spine:[14,0,0],head:[8,0,0],armL:[[.3,-.35,.85],[-.5,.25,.8]],armR:[[-.3,-.35,.85],[.5,.25,.8]],legL:[[.14,-.55,.8],[.05,-.75,-.65]],legR:[[-.14,-.7,.65],[-.05,-.7,-.7]]},kneel:{spine:[16,0,0],head:[-14,0,0],armL:[[.35,-.9,.3],[.2,-.85,.5]],armR:[[-.35,-.9,.3],[-.2,-.85,.5]],legL:[[.12,-.35,.93],[.02,-1,-.12]],legR:[[-.12,-.92,.3],[-.05,-.35,-.95]]},scoop:{spine:[52,0,0],head:[-26,0,0],armL:[[.2,-.85,.5],[0,-.8,.6]],armR:[[-.2,-.85,.5],[0,-.8,.6]],legL:[[.2,-.45,.88],[.06,-.9,-.42]],legR:[[-.18,-.85,.5],[-.05,-.55,-.82]]},slide:{spine:[24,0,0],head:[22,0,0],armL:[[.8,-.55,-.35],[.45,-.85,-.3]],armR:[[-.85,-.2,.3],[-.6,.35,.6]],legL:[[.45,-.6,.72],[-.55,-.72,-.35]],legR:[[-.06,-.72,.7],[-.02,-.85,.5]]},fall:{spine:[6,0,0],head:[-24,0,0],armL:[[.55,.35,.8],[.2,.75,.65]],armR:[[-.55,.35,.8],[-.2,.75,.65]],legL:[[.12,-1,-.02],[.04,-.85,-.45]],legR:[[-.14,-.96,.25],[-.04,-.75,-.65]]},jump:{spine:[-13,0,0],head:[-16,0,0],armL:[[.75,.1,.55],[.35,.65,.6]],armR:[[-.75,.1,.55],[-.35,.65,.6]],legL:[[.1,-1,.02],[.02,-.7,-.7]],legR:[[-.1,-.95,.3],[-.02,-.72,-.68]]},nod:{spine:[24,0,0],head:[26,0,0],armL:[[.65,-.35,-.3],[.5,-.1,.6]],armR:[[-.65,-.35,-.3],[-.5,-.1,.6]],legL:[[.1,-.95,.3],[.02,-.9,-.3]],legR:[[-.1,-.92,.35],[-.02,-.9,-.35]]},crouch:{spine:[20,0,0],head:[-12,0,0],armL:[[.45,-.85,-.25],[.3,-.6,.7]],armR:[[-.45,-.85,-.25],[-.3,-.6,.7]],legL:[[.2,-.75,.62],[.06,-.88,-.45]],legR:[[-.2,-.75,.62],[-.06,-.88,-.45]]}},Xx={ready:{spine:[15,0,0],armL:[[.6,-.75,.3],[.1,-.25,.95]],armR:[[-.6,-.75,.3],[-.1,-.25,.95]]},over:{spine:[-15,0,0],armL:[[.32,.9,.05],[-.28,.55,-.75]],armR:[[-.32,.9,.05],[.28,.55,-.75]]},release:{spine:[16,0,0],armL:[[.25,.55,.8],[-.08,.35,.95]],armR:[[-.25,.55,.8],[.08,.35,.95]]},joy:{spine:[-8,0,0],armL:[[.8,.62,.1],[.45,.92,.1]],armR:[[-.8,.62,.1],[-.45,.92,.1]]},wings:{spine:[6,0,0],armL:[[1,.12,-.05],[1,.08,-.1]],armR:[[-1,.12,-.05],[-1,.08,-.1]]},gutted:{spine:[14,0,0],armL:[[.7,.5,.45],[-.65,.7,-.05]],armR:[[-.7,.5,.45],[.65,.7,-.05]]},hug:{spine:[8,0,0],armL:[[.3,-.85,.35],[-.35,.1,.9]],armR:[[-.3,-.85,.35],[.35,.1,.9]]},sling:{spine:[-6,-24,0],armL:[[.5,.1,.85],[.2,.2,.95]],armR:[[-.75,.35,-.55],[-.35,.85,-.35]]},slung:{spine:[16,22,0],armL:[[.6,-.7,-.2],[.4,-.75,.4]],armR:[[-.2,.45,.85],[.05,.1,1]]}},er=class extends al{constructor(t,e,n){super(t,e),Object.assign(this,n);let i=this.B;this.rest={};for(let r of"lr")this.rest[r]={up:this.off[i["lowerarm_"+r]].clone().normalize(),fore:this.off[i["hand_"+r]].clone().normalize(),thigh:this.off[i["calf_"+r]].clone().normalize(),calf:this.off[i["foot_"+r]].clone().normalize()};this.A1=this.off[i.lowerarm_l].length(),this.A2=this.off[i.hand_l].length(),this.lib={};for(let[r,a]of Object.entries(qx))this.lib[r]=this.build(a);for(let[r,a]of Object.entries(Xx))this.lib[r]=this.build(a);this.armNames=["spine_01","spine_02","spine_03","upperarm_l","lowerarm_l","upperarm_r","lowerarm_r"].map(r=>i[r]),this.over=null,this.overW=0}reset(t,e,n){this.act=null,this.over=null,this.overW=0,this.grab=null,this.grabW=0,this.face=null,this.strafe=!1,super.reset(t,e,n),this.trapF=null,this.joy=null}build(t){let e=this.names.map(()=>new zt),n=this.B,i=o=>new zt().setFromAxisAngle(ol,o[1]*Fi).multiply(new zt().setFromAxisAngle(new I(1,0,0),o[0]*Fi)).multiply(new zt().setFromAxisAngle(new I(0,0,1),o[2]*Fi)),r=t.spine||[0,0,0];for(let o of["spine_01","spine_02","spine_03"])e[n[o]].copy(i(r.map(l=>l/3)));if(t.head)for(let o of["neck_01","head"])e[n[o]].copy(i(t.head.map(l=>l/2)));let a=(o,l,c,h,u,f)=>{if(!l)return;let d=new zt().setFromUnitVectors(u,new I(...l[0]).normalize()),g=new zt().setFromUnitVectors(f,new I(...l[1]).normalize());e[n[c+o]].copy(d),e[n[h+o]].copy(d.clone().invert().multiply(g))};return a("_l",t.armL,"upperarm","lowerarm",this.rest.l.up,this.rest.l.fore),a("_r",t.armR,"upperarm","lowerarm",this.rest.r.up,this.rest.r.fore),a("_l",t.legL,"thigh","calf",this.rest.l.thigh,this.rest.l.calf),a("_r",t.legR,"thigh","calf",this.rest.r.thigh,this.rest.r.calf),e}get busy(){return!!this.act}get down(){return!!this.act&&this.act.type!=="jump"}update(t,e){if(this.act){this.t+=t,this.events.length=0,this.own=!1,this.pend=null,this.want=0,this.runAct(t);return}this.face=e.face??null,this.strafe=this.face!==null&&!this.own&&!this.kick,super.update(t,e)}locomote(t,e){if(!this.strafe)return super.locomote(t,e);this.plan=null,this.stopping=e===0;let n=Math.cos(Math.atan2(this.dir.x,this.dir.z)-this.h),i=Yc(2.9,3.7,(n+1)/2)*this.pace,r=Math.min(e,i);this.turn(this.face,t,6.5),$n.set((this.dir.x*r-this.v.x)*8,0,(this.dir.z*r-this.v.z)*8),$n.length()>8&&$n.setLength(8),this.move($n,t)}arms(t){super.arms(this.over?t*.2:t);let e=this.over;this.overW=xn(this.overW+(e?1:-1)*.075*(e?.rate||1),0,1),e&&(this.lastOver=e);let n=this.lastOver;if(!n||this.overW<=0)return;let i=Jr(0,1,this.overW),r=this.lib[n.a],a=n.b?this.lib[n.b]:null,o=n.mix||0;for(let l of this.armNames)Rn.copy(r[l]),a&&o&&Rn.slerp(a[l],o),this.pose.q[l].slerp(Rn,i)}hold(t,e=null,n=0,i=1){this.over=t?{a:t,b:e,mix:n,rate:i}:null}solve(t){super.solve(t),this.hands(t)}hands(t){let e=this.grab;if(this.grabW=xn(this.grabW+(e?9:-7)*t,0,1),e&&(this.grabP=(this.grabP||new I).copy(e)),this.grabW<=0||!this.grabP)return;let n=Jr(0,1,this.grabW),i=this.B;for(let[r,a]of[["l",1],["r",-1]]){if(this.oneHand&&r==="l")continue;let o=i["upperarm_"+r],l=i["lowerarm_"+r],c=i["hand_"+r],h=this.gp[o],u=$n.set(a*.1,0,0).applyQuaternion(this.gq[i.spine_03]).add(this.grabP),f=this.gp[c];tr.copy(f).lerp(u,n);let d=tr.sub(h),g=xn(d.length(),.18,(this.A1+this.A2)*.995);d.normalize();let x=xn((this.A1**2+g*g-this.A2**2)/(2*this.A1*g),-1,1),m=Gx.set(a*.7,-.75,-.25).applyQuaternion(this.gq[i.spine_03]);m.addScaledVector(d,-m.dot(d)).normalize();let p=Wx.copy(d).multiplyScalar(x*this.A1).addScaledVector(m,Math.sqrt(1-x*x)*this.A1),y=this.gq[this.parent[o]];Rn.setFromUnitVectors(ll.copy(this.rest[r].up).applyQuaternion(y),m.copy(p).normalize()),this.gq[o].copy(Rn).multiply(y),this.gp[l].copy(h).add(p);let w=d.multiplyScalar(g).sub(p).normalize();Rn.setFromUnitVectors(ll.copy(this.rest[r].fore).applyQuaternion(this.gq[o]),w),this.gq[l].copy(Rn).multiply(this.gq[o]),this.gp[c].copy(this.gp[l]).addScaledVector(w,this.A2),this.gq[c].copy(this.gq[l]),this.pose.q[o].copy(cl.copy(y).invert()).multiply(this.gq[o]),this.pose.q[l].copy(cl.copy(this.gq[o]).invert()).multiply(this.gq[l]),this.pose.q[c].identity()}}palms(t){return t.copy(this.gp[this.B.hand_l]).add(this.gp[this.B.hand_r]).multiplyScalar(.5)}start(t,e={}){this.kick=null,this.plan=null,this.pend=null,this.over=null,this.overW=0,t!=="dive"&&t!=="scoop"&&(this.grab=null);let n={q:this.pose.q.map(i=>i.clone()),r:this.pose.r.clone()};n.r.y=this.gp[0].y,n.q[0].copy(Rn.setFromAxisAngle(ol,-this.h)).multiply(this.gq[0]),n.r.x=n.r.z=0,this.p.x=this.gp[0].x,this.p.z=this.gp[0].z,this.act={type:t,t:0,from:n,x:this.p.x,z:this.p.z,vx:this.v.x,vz:this.v.z,h:this.h,hit:!1,...e},this.mode="act",this.events.push({type:"act",act:t})}key(t,e){let n=this.pose,i=this.act,r=0;for(;r<t.length&&e>t[r][0];)r++;let a=t[Math.min(r,t.length-1)],o=r>0?t[r-1]:null,l=Jr(o?o[0]:0,a[0],e),c=(u,f)=>(cl.setFromAxisAngle(ll.set(0,0,1),u[2]*Fi),If.setFromAxisAngle(ll.set(1,0,0),u[0]*Fi),f.setFromAxisAngle(ol,u[1]*Fi).multiply(cl).multiply(If)),h=this.lib[a[1]];for(let u=1;u<n.q.length;u++)n.q[u].copy(o?this.lib[o[1]][u]:i.from.q[u]).slerp(h[u],l);c(a[3],Rn),o?c(o[3],n.q[0]):n.q[0].copy(i.from.q[0]),n.q[0].slerp(Rn.clone(),l),n.r.set(0,Yc(o?o[2]:i.from.r.y,a[2],l),0)}runAct(t){let e=this.act;e.t+=t;let n=e.t,i=this.p.x,r=this.p.z,a=1;if(e.type==="dive"){let c=Math.sign(e.L)||1,h=e.T,u=Yc(86,34,xn(e.y/2.3,0,1)),f=xn(e.y-1.12*Math.cos(u*Fi),.2,1.4),d=Math.sin(u*Fi)*1.12,g=Math.max(0,Math.abs(e.L)-d),x=xn(h*.72,.2,.5),m=h-x,p=Math.max(.12,Math.sqrt(2*Math.max(.02,f-.17)/9.8)),y=h+p;a=y+1.15;let w=n<h?g*Math.pow(xn(n/h,0,1),1.5):g+g/h*.5*(1-Math.exp(-(n-h)*3)),b=Math.cos(e.h)*c,A=-Math.sin(e.h)*c;this.p.x=e.x+b*w+Math.sin(e.h)*.25*Jr(0,h,n),this.p.z=e.z+A*w+Math.cos(e.h)*.25*Jr(0,h,n),this.key([[Math.max(.05,m*.8),"crouch",.72,[6,0,-10*c]],[h,"dive",f,[0,0,-u*c]],[y,"dive",.17,[0,0,-88*c]],[y+.35,"tuck",.2,[6,0,-84*c]],[y+.75,"kneel",.5,[10,0,-8*c]],[a,"crouch",.78,[6,0,0]]],n)}else if(e.type==="slide"){a=1.35;let c=e.v0*Math.exp(-2.5*n)*(n<.8?1:0);this.p.x+=Math.sin(e.h)*c*t,this.p.z+=Math.cos(e.h)*c*t,this.key([[.2,"slide",.42,[-38,0,10]],[.32,"slide",.17,[-52,0,14]],[.72,"slide",.16,[-50,0,14]],[1.06,"kneel",.5,[6,0,0]],[a,"crouch",.8,[8,0,0]]],n)}else if(e.type==="fall"){let c=e.long?1.8:e.brief?.5:.75;a=c+.95;let h=Math.exp(-2.4*n);this.p.x+=e.vx*h*t,this.p.z+=e.vz*h*t,this.key([[.22,"fall",.62,[42,0,6]],[.42,"fall",.17,[80,0,10]],[c,"fall",.16,[82,0,12]],[c+.5,"kneel",.5,[14,0,0]],[a,"crouch",.8,[8,0,0]]],n)}else if(e.type==="scoop"){a=1.15;let c=Math.exp(-6*n);this.p.x+=e.vx*c*t,this.p.z+=e.vz*c*t,this.key([[.2,"scoop",.52,[16,0,0]],[.62,"scoop",.5,[16,0,0]],[a,"crouch",.84,[4,0,0]]],n)}else if(e.type==="jump"){let c=e.T,h=Math.sqrt(2*e.rise/9.8),u=Math.max(.03,c-h);a=c+h+.12;let f=xn(n-u,0,h*2),d=.93+9.8*h*f-4.9*f*f,g=n<c?1:.5;this.p.x+=e.ux*g*t,this.p.z+=e.uz*g*t,this.key([[u,"crouch",.8,[6,0,0]],[Math.max(u+.05,c-.08),e.keeper?"dive":"jump",d,[e.keeper?0:-8,0,0]],[c+.04,e.keeper?"dive":"nod",d,[e.keeper?0:12,0,0]],[a,"crouch",.84,[8,0,0]]],n),n>u&&n<u+h*2&&(this.pose.r.y=Math.max(this.pose.r.y*0+d,.8))}let o=this.box;this.p.x=xn(this.p.x,-o.x,o.x),this.p.z=xn(this.p.z,o.back,o.front),this.v.set((this.p.x-i)/t,0,(this.p.z-r)/t),this.fk(this.pose,this.p,this.h);let l=9;for(let c of"lr")for(let h of["foot_","ball_","calf_","hand_","lowerarm_"])l=Math.min(l,this.gp[this.B[h+c]].y-(h==="ball_"?this.m.ball:h==="foot_"?.06:.05));if(l=Math.min(l,this.gp[0].y-.13,this.gp[this.B.head].y-.08),l<0){for(let c of this.gp)c.y-=l;this.pose.r.y-=l}this.grab&&this.hands(t),this.feet(t),n>=a&&this.rise()}feet(t){let e=this.m;for(let n of"lr"){let i=this.foot[n],r=this.gp[this.B["ball_"+n]],a=i.tip.x,o=i.tip.y,l=i.tip.z;i.last.copy(r),i.tip.set(0,.012,.022).applyQuaternion(this.gq[this.B["ball_"+n]]).add(r),i.heel.set(0,-.045,-.02).applyQuaternion(this.gq[this.B["foot_"+n]]).add(this.gp[this.B["foot_"+n]]),t>0&&i.tipV.set((i.tip.x-a)/t,(i.tip.y-o)/t,(i.tip.z-l)/t),i.lock=!1,i.step=null,i.curYaw=this.footYaw(n),i.planted=!1}}rise(){let t=this.act;this.act=null,Rn.setFromAxisAngle(ol,-this.h).multiply(this.gq[0]),this.pose.q[0].copy(Rn),this.startBlend(.28),this.mode="stand",this.crouch=0,this.drop=0,this.lean.set(0,0,0),this.hv=0,this.v.multiplyScalar(.2),this.acc.set(0,0,0),this.phase=0,this.dirAng=0,this.air=0;for(let e of"lr"){let n=this.foot[e];n.pos.copy(n.last),n.out.copy(n.last),n.off.set(0,0,0),n.offYaw=0,n.aimW=0,n.y0=void 0,n.held=!1,this.beginStep(e),n.step.d=e==="l"?.22:.3}this.free=this.t+.15,this.events.push({type:"up",act:t.type})}aimFoot(t,e,n){let i=this.trapF;if(i&&i.s===t&&!this.kick){let r=this.ball;$n.set(r.p.x-this.p.x,0,r.p.z-this.p.z);let a=$n.length()||1;$n.multiplyScalar(1/a),tr.set(r.p.x-$n.x*(Rt+.075),xn(r.p.y-.04,.068,.45),r.p.z-$n.z*(Rt+.075)).sub(e.out);let o=tr.length(),l=i.r||.42;o>l&&tr.multiplyScalar(l/o),e.aimOff.copy(tr).multiplyScalar(i.w),e.out.add(e.aimOff),e.aimW=1,e.lock&&(e.lock=!1);return}super.aimFoot(t,e,n)}};var Kr=(s,t,e)=>s<t?t:s>e?e:s;var Pf=.072,Lf=new I,nr={x:1.78,z:-3.35},Yx={open:{spine:[-7,-15,4],armL:[[.96,.18,.12],[.86,.3,.42]],armR:[[-.5,-.8,-.35],[-.35,-.75,.55]]},close:{spine:[15,13,-4],armL:[[.74,-.22,.64],[.12,.05,1]],armR:[[-.62,-.62,-.5],[-.62,-.6,-.42]]}},ir=class extends er{constructor(t,e){super(t,e,{}),this.may=!1,this.box={x:12,back:-11,front:9.5};for(let[n,i]of Object.entries(Yx))this.lib[n]=this.build(i)}stage(){this.reset(nr.x,nr.z,Math.atan2(-nr.x,-nr.z)*0+Math.atan2(-nr.x*.8,-nr.z)),this.run=null,this.done=!1,this.over=null,this.cheer=0,this.drift=0}go(t){this.run={...t,t:0},Lf.set(Kr(t.x*.92,-2.85,3.6),0,11),this.aim=Lf.clone(),this.done=!1}tick(t){let e={x:0,z:0},n=this.run;if(n&&!this.kick&&!this.done){n.t+=t;let i=.3,r=-.62,a=i-this.p.x,o=r-this.p.z,l=Math.hypot(a,o)||1;e.x=a/l,e.z=o/l,e.analog=!0;let c=Kr(.42+n.t*.75,.42,1);e.x*=c,e.z*=c,c>=1&&(e.analog=!1),this.pend={type:"shot",power:n.power,aim:this.aim,t:9,launch:n.launch}}else if(this.done&&this.drift>0)this.drift-=t,e.x=Math.sin(this.h)*.3,e.z=Math.cos(this.h)*.3,e.analog=e.walk=!0;else if(this.done&&this.mood==="joy"){this.cheer=(this.cheer||0)+t;let i=Math.min(.62,.25+this.cheer*.5);e.x=i,e.z=i*.12,e.analog=!0}this.done&&!this.kick&&this.mood&&this.hold(this.mood,null,0,.5),this.update(t,e),this.kick?.hit&&!this.done&&(this.done=!0,this.drift=.9)}runKick(t){let e=this.kick,n=.42;if(e.hit)e.rate=1+(e.rate-1)*Math.exp(-9*t),e.f+=t*60*(e.rate-1);else{let r=Kr((e.age+t)/e.T,0,1),a=29.5*(r*(1-n)+n*r*r*r)+e.f0;e.play=Math.max(0,a-e.f)/(t*60),e.rate=29.5/60/e.T*(1+2*n)}super.runKick(t);let i=this.kick?this.kick.f-this.kick.clip.contactFrame:99;i>-20&&i<26?this.hold("open","close",Kr((i+7)/20,0,1),.75):this.hold(null)}startKick(t){let e=this.m.clips.shot,n=this.ball;if(!(this.mode==="stand"||this.foot.r.lock))return;let i=null,r=Math.atan2(t.aim.x-n.p.x,t.aim.z-n.p.z),a=Math.sin(r),o=Math.cos(r),l=n.p.x-a*(Xt+Pf)-(e.foot[0]*o+e.foot[2]*a),c=n.p.z-o*(Xt+Pf)-(-e.foot[0]*a+e.foot[2]*o),h=Kr(this.speed*.62,1.6,2.7);for(let f=.42;f<=.62;f+=.02){let d=6*(l-this.p.x)/(f*f)-(4*this.v.x+2*a*h)/f,g=6*(c-this.p.z)/(f*f)-(4*this.v.z+2*o*h)/f,x=Math.hypot(d,g),m=x*.12+Math.abs(f-.49)*6;(!i||m<i.cost)&&(i={cost:m,T:f,need:x})}let u=Math.hypot(l-this.p.x,c-this.p.z);i.need>9&&u>.8||(this.kick={...t,name:"shot",clip:e,foot:"r",T:i.T,f:e.contactFrame-29.5,f0:e.contactFrame-29.5,play:29.5/60/i.T,hit:!1,vm:h,age:0,carry:new I,ang:r,need:i.need,from:u},this.pend=null,this.plan=null,this.startBlend(.17),this.mode="kick",this.events.push({type:"windup",T:i.T}))}};var vn=(s,t,e)=>s<t?t:s>e?e:s,Qr=(s,t,e)=>s+(t-s)*e,We=(s,t,e)=>(e=vn((e-s)/(t-s),0,1),e*e*(3-2*e)),Df=Math.PI/180,ui=9.81,Uf=new I(0,1,0),Ke=new I,_n=new I,yn=new I,fi=new I,hl=new I,sr=new zt,ul=new zt,rr=10.72,Zc=3.35,Ff=1.1,Zx={wait:{spine:[26,0,0],head:[-20,0,0],armL:[[.72,-.62,.2],[.35,-.3,.9]],armR:[[-.72,-.62,.2],[-.35,-.3,.9]],legL:[[.3,-.8,.52],[.06,-.92,-.4]],legR:[[-.3,-.8,.52],[-.06,-.92,-.4]]},load:{spine:[30,8,10],head:[-20,0,0],armL:[[.7,-.68,.1],[.45,-.35,.8]],armR:[[-.6,-.75,.05],[-.1,-.5,.85]],legL:[[.42,-.66,.62],[-.05,-.88,-.48]],legR:[[-.45,-.72,.5],[-.3,-.9,-.3]]},push:{spine:[8,6,-4],head:[-8,0,0],armL:[[.45,.45,.75],[.15,.8,.55]],armR:[[-.2,.15,.95],[.1,.7,.7]],legL:[[.05,-.98,.12],[0,-.98,-.18]],legR:[[.05,-.45,.88],[.05,-.88,-.45]]},fly:{spine:[-9,0,-7],head:[-6,0,0],armL:[[.14,1,.16],[.04,1,.2]],armR:[[-.1,1,.2],[.02,1,.24]],legL:[[.05,-1,-.12],[0,-.92,-.42]],legR:[[-.1,-.8,.55],[-.02,-.82,-.56]]},land:{spine:[6,0,-4],head:[-4,0,8],armL:[[.12,.98,.3],[0,.95,.35]],armR:[[-.1,.9,.5],[.05,.85,.5]],legL:[[.05,-.92,.35],[0,-.75,-.66]],legR:[[-.12,-.62,.78],[-.05,-.9,-.38]]},curl:{spine:[30,0,0],head:[10,0,0],armL:[[.3,-.35,.85],[-.5,.25,.8]],armR:[[-.3,-.35,.85],[.5,.25,.8]],legL:[[.12,-.5,.85],[.02,-.7,-.7]],legR:[[-.12,-.35,.93],[-.02,-.75,-.65]]},prop:{spine:[22,14,6],head:[-10,0,0],armL:[[.55,-.8,.2],[.3,-.9,.3]],armR:[[-.35,-.6,.6],[.1,-.5,.85]],legL:[[.1,-.55,.82],[-.05,-.3,-.95]],legR:[[-.2,-.3,.92],[-.05,-1,-.08]]},kneel:{spine:[16,0,0],head:[-10,0,0],armL:[[.4,-.88,.25],[.2,-.7,.65]],armR:[[-.4,-.88,.25],[-.2,-.7,.65]],legL:[[.12,-.92,.3],[.05,-.35,-.95]],legR:[[-.12,-.35,.93],[-.02,-1,-.12]]},block:{spine:[12,0,0],head:[-6,0,0],armL:[[.5,-.5,.65],[0,.2,.98]],armR:[[-.5,-.5,.65],[0,.2,.98]],legL:[[.26,-.85,.42],[.06,-.93,-.34]],legR:[[-.26,-.85,.42],[-.06,-.93,-.34]]},leap:{spine:[-8,0,0],head:[-14,0,0],armL:[[.15,1,.2],[-.04,1,.22]],armR:[[-.15,1,.2],[.04,1,.22]],legL:[[.12,-1,.05],[.03,-.9,-.42]],legR:[[-.1,-.82,.55],[-.02,-.85,-.5]]},stoop:{spine:[56,0,0],head:[-34,0,0],armL:[[.2,-.85,.5],[0,-.85,.5]],armR:[[-.2,-.85,.5],[0,-.85,.5]],legL:[[.22,-.55,.8],[.06,-.9,-.42]],legR:[[-.18,-.9,.4],[-.1,-.45,-.88]]}},fl=s=>[-s[0],s[1],s[2]],Nf=s=>[s[0],-s[1],-s[2]],$x=s=>({spine:Nf(s.spine),head:Nf(s.head),armL:s.armR.map(fl),armR:s.armL.map(fl),legL:s.legR.map(fl),legR:s.legL.map(fl)}),$c=s=>.33+.145*Math.abs(s),dl=class extends er{constructor(t,e){super(t,e,{}),this.box={x:6,back:4,front:11.6};for(let[i,r]of Object.entries(Zx))this.lib["+"+i]=this.build(r),this.lib["-"+i]=this.build($x(r));let n=this.B;this.solid=[["hand_l","hand_l",.09,1],["hand_r","hand_r",.09,1],["lowerarm_l","hand_l",.05,2],["lowerarm_r","hand_r",.05,2],["upperarm_l","lowerarm_l",.06,0],["upperarm_r","lowerarm_r",.06,0],["pelvis","spine_03",.155,0],["spine_03","neck_01",.15,0],["head","head",.125,0],["thigh_l","calf_l",.085,0],["thigh_r","calf_r",.085,0],["calf_l","foot_l",.06,0],["calf_r","foot_r",.06,0],["foot_l","ball_l",.055,0],["foot_r","ball_r",.055,0]].map(([i,r,a,o])=>({a:n[i]??0,b:n[r]??0,r:a,k:o})),this.was=this.names.map(()=>new I),this.hit=0,this.hope=new I,this.seen=new I,this.pin={l:new I,r:new I},this.ankle={};for(let i of"lr")this.ankle[i]=this.m.ball-this.off[n["ball_"+i]].y;this.legU=this.off[n.calf_l].length(),this.legL=this.off[n.foot_l].length()}stage(t=0){this.reset(t,rr,Math.PI),this.update(1/120,{x:0,z:0}),this.grab=null,this.start("wait"),this.act.seed=this.t%7;for(let e of"lr")this.pin[e].set(t+(e==="l"?-.27:.27),this.ankle[e],rr+.03);for(let e=0;e<40;e++)this.update(1/120,{});this.stash(),this.assist=.42}stash(){for(let t=0;t<this.gp.length;t++)this.was[t].copy(this.gp[t])}dive(t,e){if(this.act?.type!=="wait")return!1;let n=vn(t-this.p.x,-Zc,Zc);e=vn(e,.12,2.42);let i=Math.abs(n)>.72;this.hope.set(this.p.x+n,e,rr-.3),this.start(i?"fly":"block",{});let r=this.act;return r.dx=n,r.y=e,r.s=-Math.sign(n)||1,r.T=i?$c(n):.3+Math.max(0,e-1.7)*.12,r.k=r.s>0?"+":"-",r.foot={l:this.pin.l.clone(),r:this.pin.r.clone()},this.aimed=null,this.events.push({type:"dive",x:this.p.x+n,y:e}),!0}limb(t,e,n,i,r,a,o,l,c){let h=this.gp[t];_n.copy(i).sub(h);let u=vn(_n.length(),.2,(l+c)*.996);_n.normalize();let f=vn((l*l+u*u-c*c)/(2*l*u),-1,1);yn.copy(r).addScaledVector(_n,-r.dot(_n)).normalize(),fi.copy(_n).multiplyScalar(f*l).addScaledVector(yn,Math.sqrt(1-f*f)*l);let d=this.gq[this.parent[t]];sr.setFromUnitVectors(hl.copy(a).applyQuaternion(d),yn.copy(fi).normalize()),this.gq[t].copy(sr).multiply(d),this.gp[e].copy(h).add(fi),_n.multiplyScalar(u).sub(fi).normalize(),sr.setFromUnitVectors(hl.copy(o).applyQuaternion(this.gq[t]),_n),this.gq[e].copy(sr).multiply(this.gq[t]),this.gp[n].copy(this.gp[e]).addScaledVector(_n,c),this.pose.q[t].copy(ul.copy(d).invert()).multiply(this.gq[t]),this.pose.q[e].copy(ul.copy(this.gq[t]).invert()).multiply(this.gq[e])}plant(t,e,n,i=0){if(n<=0)return;let r=this.B,a=r["foot_"+t],o=r["ball_"+t],l=t==="l"?1:-1;Ke.copy(e),Ke.y+=Math.sin(i)*.13,Ke.lerp(this.gp[a],1-n);let c=new I(l*.32,.1,1).applyAxisAngle(Uf,this.h);this.limb(r["thigh_"+t],r["calf_"+t],a,Ke,c,this.rest[t].thigh,this.rest[t].calf,this.legU,this.legL),sr.setFromAxisAngle(Uf,this.h+l*.3).multiply(ul.setFromAxisAngle(hl.set(1,0,0),i)),this.gq[a].copy(sr.clone().slerp(this.gq[a].copy(this.gq[r["calf_"+t]]),1-n)),this.pose.q[a].copy(ul.copy(this.gq[r["calf_"+t]]).invert()).multiply(this.gq[a]),this.gp[o].copy(this.off[o]).applyQuaternion(this.gq[a]).add(this.gp[a]),this.gq[o].copy(this.gq[a]),this.pose.q[o].identity()}runAct(t){let e=this.act;if(!["wait","fly","block"].includes(e.type))return super.runAct(t);e.t+=t;let n=e.t,i=this.p.x,r=this.p.z,a=this.pose,o=1e9,l={l:0,r:0},c={l:1,r:1},h=this.pin,u=null;if(e.type==="wait"){let g=n*5.2+e.seed,x=We(0,.4,this.set||0);this.key([[.3,"+wait",.8,[8,0,0]]],n),a.r.y=Qr(.815,.77,x)+Math.sin(g*2)*.011,this.p.x=e.x+Math.sin(g)*.05*(1-x*.6),l.l=Math.max(0,Math.sin(g))*.22,l.r=Math.max(0,-Math.sin(g))*.22}else if(e.type==="fly"){let{s:g,T:x,k:m}=e,p=Math.abs(e.dx),y=x*.44,w=x-y,b=Qr(87,33,vn((e.y-.15)/2.1,0,1))*We(.3,1.5,p+.25),A=vn(e.y-Ff*Math.cos(b*Df),.24,1.42),v=Math.max(.12,p-Math.sin(b*Df)*Ff),R=.74,L=vn((A-R+.5*ui*w*w)/w,-1.6,4.4),S=v/(w+y/2.6),_=(L+Math.sqrt(L*L+2*ui*(R-.19)))/ui,E=y+_,D=j=>S*.8*(1-Math.exp(-6.5*j))/6.5;e.dn=E,o=E+(this.ball.held?2.4:1.75);let U=n<y?S*y/2.6*Math.pow(n/y,2.6):n<E?S*(y/2.6+n-y):S*(y/2.6+_)+D(n-E);this.p.x=e.x-g*U,this.p.z=e.z-.3*We(0,x,n)-.12*We(x,E+.3,n);let z=n-y;u=n<y?null:n<E?R+L*z-.5*ui*z*z:null;let O=b+(89-b)*0;this.key([[y*.55,m+"load",.68,[10,0,-9*g]],[y,m+"push",R,[6,0,-Qr(24,42,vn(1-e.y/2.2,0,1))*g*Math.min(1,p/1.4)]],[Math.max(y+.06,x-.05),m+"fly",A,[0,6*g,-O*g]],[Math.max(x,E-.02),m+"fly",.2,[0,4*g,-86*g]],[Math.max(x,E)+.16,m+"land",.17,[4,0,-89*g]],[E+.55,m+(this.ball.held?"curl":"land"),.18,[6,0,-84*g]],...this.ball.held?[[E+1.2,m+"curl",.18,[8,0,-82*g]]]:[],[o-.75,m+"prop",.36,[16,0,-40*g]],[o-.35,m+"kneel",.52,[6,0,-4*g]],[o,"+wait",.8,[8,0,0]]],n),u!==null&&(a.r.y=Math.max(.17,u));let N=g>0?"l":"r",X=g>0?"r":"l",H=vn(n/(y*.6),0,1),J=e.foot[N];h[N].copy(J),h[N].x-=g*.2*We(0,1,H)*Math.min(1,p/1.6),h[N].z-=.12*We(0,1,H),h[N].y+=Math.sin(Math.PI*H)*.06,l[N]=We(y*.75,y+.05,n)*.95,l[X]=We(0,y*.5,n)*.8,c[N]=1-We(y,y+.12,n),c[X]=1-We(y*.45,y*.9,n),n>E&&!e.down&&(e.down=!0,this.events.push({type:"land",v:S}))}else{let{s:g,T:x,k:m}=e,p=e.y>2.02,y=e.y<.62,w=p?vn(e.y-1.98,.06,.4):0,b=Math.sqrt(2*ui*w),A=Math.max(.12,x-b/ui);o=x+1.25,this.p.x=e.x+e.dx*(y?.8:.75)*We(0,x,n),this.p.z=e.z-.16*We(0,x,n);let v=p?"leap":y?"stoop":"block",R=p?.93:y?Qr(.44,.62,e.y/.62):Qr(.72,.9,vn((e.y-.6)/1.2,0,1));if(this.key([[Math.min(A,x*.45),m+"load",.7,[8,0,0]],[x,m+v,R,[y?14:4,0,0]],[x+.45,m+(p?"block":v),R,[y?14:4,0,0]],[o,"+wait",.8,[8,0,0]]],n),p&&n>A){let L=n-A;L<2*b/ui?(a.r.y=.93+b*L-.5*ui*L*L,c.l=c.r=0):c.l=c.r=We(0,.1,L-2*b/ui)}for(let L of"lr"){h[L].copy(e.foot[L]);let S=L==="l"==g>0,_=S?We(0,x*.6,n):We(x*.35,x,n),E=p?.75:.8;h[L].x+=e.dx*E*_,h[L].z-=.14*_,h[L].y+=Math.sin(Math.PI*_)*.05*Math.min(1,Math.abs(e.dx)*4),y&&L===(g>0?"r":"l")&&(l[L]=We(x*.4,x,n)*(1-We(o-.4,o,n))*.9)}}this.p.z=Math.min(this.p.z,11.2),this.v.set((this.p.x-i)/t,0,(this.p.z-r)/t),this.fk(a,this.p,this.h),this.track(t),this.grab?this.hands(t):this.grabW>0&&this.hands(t);for(let g of"lr")this.plant(g,h[g],c[g],l[g]);let f=0,d=this.B;for(let g of"lr")for(let x of["foot_","ball_","calf_","hand_","lowerarm_","upperarm_","thigh_"])f=Math.min(f,this.gp[d[x+g]].y-(x==="ball_"?this.m.ball-.004:x==="foot_"?.055:x==="upperarm_"?.09:x==="thigh_"?.1:.05));if(f=Math.min(f,this.gp[0].y-.14,this.gp[d.head].y-.09),f<-.001&&e.type!=="wait")for(let g of this.gp)g.y-=f;this.feet(t),n>=o&&(this.ball.held?e.t=o:(this.grab=null,this.rise()))}track(t){let e=this.act,n=this.ball;if(e.type==="wait"){this.grab=null;return}let i=this.aimed||(this.aimed=this.hope.clone()),r=e.t;if(n.held){Ke.set(0,.06,.34).applyQuaternion(this.gq[this.B.spine_03]).add(this.gp[this.B.spine_03]),_n.copy(this.hope);let c=We(e.type==="fly"?e.dn:e.T,(e.type==="fly"?e.dn:e.T)+.4,r);this.grab=i.lerp(Ke,c>0?1-Math.exp(-14*c*t*2):0),c===0&&e.type==="fly"&&(i.x+=this.v.x*t*.6);return}if(n.v.z>1&&n.p.z<10.9){let c=this.seen;if(Tf(n,rr-(e.type==="fly"?.34:.42),c)!==null){let u=this.assist*(e.type==="fly"?1:1.25);Ke.copy(c).sub(this.hope),Ke.z=0;let f=Ke.length();Ke.multiplyScalar(f>u?u/f:1).add(this.hope),Ke.z=c.z+.1,i.lerp(Ke,1-Math.exp(-13*t))}}let o=e.T,l=e.type==="fly"?r>o*.5&&r<o+.1&&!(n.v.z<0&&r>o-.1):r>.06&&r<o+.35&&!(this.hit&&n.v.z<0);e.type==="fly"&&r>o&&(i.x+=this.v.x*t,i.y-=2*t),this.grab=l?i:null}touch(t,e,n){if(t.held||Math.abs(t.p.x-this.p.x)>2.6||Math.abs(t.p.z-this.p.z)>2.4)return;let i=this.palms(hl),r=i.distanceTo(t.p);for(let a of this.solid){let o=this.gp[a.a],l=this.gp[a.b],c=this.was[a.a],h=this.was[a.b];yn.copy(c).lerp(o,e),fi.copy(h).lerp(l,e);let u=_n.copy(o).sub(c).add(l).sub(h).multiplyScalar(.5/n).clampLength(0,9);a.k===1&&(Ke.copy(l).sub(this.gp[a.b===this.B.hand_l?this.B.lowerarm_l:this.B.lowerarm_r]).setLength(.13),fi.add(Ke),yn.addScaledVector(Ke,.35));let f=t.v.length(),d=t.capsule(yn.x,yn.y,yn.z,fi.x,fi.y,fi.z,a.r,a.k?.3:.42,.45,u);if(!(d<=0)){if(a.k&&this.act){let g=Math.max(this.gp[this.B.hand_l].distanceTo(t.p),this.gp[this.B.hand_r].distanceTo(t.p))<.36,x=this.act.type==="fly"?vn(Math.abs(this.act.dx)/Zc,.3,1):.05;if(g&&f<21.5-9.5*x){t.held=!0,t.v.set(0,0,0),t.w.set(0,0,0),this.events.push({type:"catch",e:f}),this.keep=t.p.clone().sub(this.palms(new I));return}}this.t-this.hit>.09&&d>.8&&(this.hit=this.t,this.events.push({type:"save",part:a.k?"glove":"body",e:d,near:r}))}}this.act&&this.act.A!==0&&r<.3&&t.v.length()<4&&this.act.t>(this.act.T||9)&&(t.held=!0,this.events.push({type:"catch",e:1}),this.keep=t.p.clone().sub(this.palms(new I)))}carry(t,e){if(!t.held)return;let n=Ke.set(0,0,1).applyQuaternion(this.gq[this.B.spine_03]);_n.copy(n).multiplyScalar(.1),this.keep.lerp(_n,1-Math.exp(-12*e)),this.palms(yn).add(this.keep),yn.y=Math.max(Xt,yn.y),e>0&&t.v.copy(yn).sub(t.p).multiplyScalar(1/e),t.p.copy(yn),t.v.set(0,0,0),t.w.set(0,0,0)}tick(t){this.stash(),this.update(t,{x:0,z:0,face:Math.PI}),!this.act&&this.mood&&!this.ball.held&&this.hold(this.mood,null,0,.5)}};var pl=class s{constructor(t=0){this.first=t,this.kicks=[[],[]]}get turn(){let[t,e]=this.kicks,n=this.first;return this.kicks[n].length===this.kicks[1-n].length?n:1-n}goals(t){return this.kicks[t].filter(Boolean).length}get score(){return[this.goals(0),this.goals(1)]}get sudden(){return this.kicks[0].length>=5&&this.kicks[1].length>=5}left(t){return Math.max(0,5-this.kicks[t].length)}get winner(){let[t,e]=this.score,[n,i]=this.kicks.map(r=>r.length);return n<=5&&i<=5?t>e+this.left(1)?0:e>t+this.left(0)?1:null:n===i&&t!==e?t>e?0:1:null}get stakes(){if(this.winner!==null)return null;let t=this.turn,e=n=>{let i=new s(this.first);return i.kicks=this.kicks.map(r=>r.slice()),i.kicks[t].push(n),i.winner};return{win:e(!0)===t,lose:e(!1)===1-t}}record(t){if(this.winner!==null)throw new Error("The shootout is over");return this.kicks[this.turn].push(!!t),this.winner}};var kn=(s,t,e)=>s<t?t:s>e?e:s,Jc=(s,t,e)=>s+(t-s)*e,cs=1/120,Qc={easy:{read:.27,off:.62,late:.12,assist:.62,slow:.74,speed:[16.5,20],wide:2.6,err:.1,dummy:.1},regular:{read:.4,off:.46,late:.07,assist:.46,slow:.86,speed:[19.5,24],wide:3.05,err:.17,dummy:.5},pro:{read:.54,off:.33,late:.035,assist:.34,slow:1,speed:[22.5,27.5],wide:3.3,err:.2,dummy:.85}};function jr(s,t){for(let e=0;e<s.gp.length;e++){let n=s.gp[e],i=s.gq[e],r=e*7;t[r]=n.x,t[r+1]=n.y,t[r+2]=n.z,t[r+3]=i.x,t[r+4]=i.y,t[r+5]=i.z,t[r+6]=i.w}return t}function gl(s){let t=s>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ml=class{constructor(t,{seed:e=Date.now(),level:n="regular"}={}){this.rand=gl(e),this.level=n,this.ball=new Ui,this.ball.ahead=(i,r)=>r.copy(this.ball.p),this.net=new sl,this.kicker=new ir(t,this.ball),this.keeper=new dl(t,this.ball),this.events=[],this.tape=new Kc(this),this.pose=[0,1].map(()=>[new Float32Array(154),new Float32Array(154)]),this.b0=this.ball.p.clone(),this.q0=this.ball.q.clone(),this.habit=[0,0,0],this.first=0,this.start(0)}get L(){return Qc[this.level]}gauss(){return Math.sqrt(-2*Math.log(1-this.rand()*.9999))*Math.cos(this.rand()*Math.PI*2)}say(t,e={}){this.events.push({type:t,...e})}start(t=0){this.first=t,this.match=new pl(t),this.habit=[0,0,0],this.stage()}rematch(){this.start(1-this.first)}get mine(){return this.side===0}stage(){this.side=this.match.turn,this.ball.reset(),this.net.reset(),this.kicker.stage(),this.kicker.mood=null,this.keeper.set=0,this.keeper.stage(0),this.keeper.hit=-9,this.keeper.mood=null,this.keeper.assist=this.mine?.24:this.L.assist;for(let t=0;t<40;t++)this.kicker.tick(cs);this.phase="ready",this.t=0,this.clock=0,this.shot=null,this.result=null,this.plan=null,this.touched=!1,this.post=!1,this.contact=null,this.tape.clear(),this.wait=this.mine?1/0:1.5+this.rand()*.9;for(let t of this.pose)jr(t===this.pose[0]?this.kicker:this.keeper,t[1]),t[0].set(t[1]);this.b0.copy(this.ball.p),this.q0.copy(this.ball.q),this.say("stage",{side:this.side,stakes:this.match.stakes})}shoot({x:t,y:e,power:n,curl:i=0,chip:r=!1}){if(this.phase!=="ready"||!this.mine)return!1;n=kn(n,0,1),i=kn(i,-1,1),t=kn(t,-5,5),e=kn(e,.11,3.6);let a=Math.max(0,n-.9)/.1,o=r?.09:.03+.1*n*n+Math.abs(i)*.06,l=t+this.gauss()*o+this.gauss()*a*.32,c=r?kn(e,1.15,2.3)+this.gauss()*.06:Math.max(.11,e+this.gauss()*o*.7+a*(.12+.55*this.rand()));return this.run({x:l,y:c,speed:Jc(13.5,29,n),power:n,curl:i,chip:r,meant:t}),this.habit[t<-.9?0:t>.9?2:1]++,!0}dive(t,e){if(this.mine||this.phase!=="run"&&this.phase!=="live"||this.contact!==null&&this.clock-this.contact>1.2)return!1;let n=this.keeper.dive(t,e);return n&&(this.say("dive",{x:t,y:e}),this.dived=this.clock),n}run(t){this.shot=t,this.phase="run",this.dived=null,this.clock=0,this.tape.clear(),this.keeper.set=1,this.kicker.go({x:t.x,power:kn(t.power,.3,1),launch:()=>this.launch()}),this.say("run")}rival(){let t=this.L,e=this.rand(),n=this.rand()<.5?-1:1,i=e<.06,a=!i&&e<.14||i?this.gauss()*.3:n*Jc(1.3,t.wide,Math.sqrt(this.rand())),o=i?1.7+this.rand()*.4:this.rand()<.62?.16+this.rand()*.55:.8+this.rand()*1.25,l=Jc(...t.speed,this.rand());return{x:a+this.gauss()*t.err,y:Math.max(.11,o+this.gauss()*t.err),speed:l,power:(l-13.5)/15.5,curl:this.rand()<.3?-n*this.rand()*.6:0,chip:i,meant:a}}think(){let t=this.L,e=this.shot,n=e.meant<-.75?0:e.meant>.75?2:1,i=this.habit[0]+this.habit[1]+this.habit[2],r,a=i>2?(this.habit[n]/i-.36)*.45:0;if(this.rand()<t.read+a-(n===1?.25:0)-Math.max(0,e.speed-24)*.02)r=n;else{let u=[0,2,0,2,0,2,1].filter(f=>f!==n);r=u[Math.floor(this.rand()*u.length)]}let o,l;r===n?(o=e.x+this.gauss()*t.off,l=kn((e.chip?1.1:e.y)+this.gauss()*t.off*.7,.15,2.4)):(o=r===1?this.gauss()*.2:(r-1)*(1.5+this.rand()*1.4),l=.25+this.rand()*1.3),o=kn(o,-3.35,3.35),r===1&&(o=kn(o,-.7,.7));let c=Math.abs(o)>.72?$c(o):.32,h=e.chip?.5:10.4/e.speed+.02;this.plan={x:o,y:l,at:Math.max(-.3,h-c+this.gauss()*t.late)}}launch(){let t=this.shot;if(!this.mine&&this.dived!==null&&this.clock-this.dived>.4&&this.rand()<this.L.dummy){let n=Math.sign(this.keeper.act?.dx||this.keeper.p.x)||1;t=this.shot={...t,x:-n*(1.4+this.rand()*1.1),y:.3+this.rand()*.5,chip:!1,curl:0,switched:!0}}let e=rl(t.x,t.y,t.speed,t.curl,t.chip);this.ball.strike(e.v,e.w),this.phase="live",this.contact=this.clock,this.say("kick",{power:t.power,chip:t.chip,x:t.x,y:t.y,speed:e.v.length()})}decide(t){if(this.result)return;let e=t==="goal",n=this.match.stakes;this.result={kind:t,scored:e,side:this.side,touched:this.touched,post:this.post,at:this.clock,x:this.ball.p.x,y:this.ball.p.y,sudden:this.match.sudden},this.match.record(e),this.result.winner=this.match.winner,this.result.stakes=n,this.phase="after",this.t=0,this.kicker.mood=e?"joy":"gutted",this.keeper.mood=e?"gutted":"joy",this.say("result",this.result)}next(){return this.phase!=="done"?!1:this.match.winner!==null?(this.phase="over",this.say("over",{winner:this.match.winner,score:this.match.score}),!0):(this.stage(),!0)}step(){let t=cs,{ball:e,net:n,kicker:i,keeper:r}=this;for(let o of this.pose)o[0].set(o[1]);this.b0.copy(e.p),this.q0.copy(e.q),this.t+=t,this.clock+=t,this.phase==="ready"&&!this.mine&&this.t>this.wait&&this.run(this.rival()),this.phase==="run"&&this.mine&&i.kick&&!this.plan&&this.think(),this.plan&&!this.plan.done&&this.mine&&(i.kick&&!i.kick.hit?i.kick.age-i.kick.T:this.contact!==null?this.clock-this.contact:-9)>=this.plan.at&&(this.plan.done=!0,r.dive(this.plan.x,this.plan.y)),i.tick(t);for(let o of i.events)o.type==="step"?this.say("step",{s:o.s,x:o.x,z:o.z}):o.type==="shot"&&this.say("boot",{gap:o.gap,foot:i.foot[o.foot||"r"].last.clone()});r.tick(t),this.pass(r.events);let a=r.events.length;e.step(t,n,o=>r.touch(e,o,t)),this.pass(r.events.slice(a)),r.carry(e,t),n.step(t);for(let o of e.events)o.type==="post"&&(this.post=!0),o.type==="goal"&&this.decide("goal"),this.say(o.type==="goal"?"crossed":o.type,o.type==="goal"?{v:o.v}:{e:o.e,bar:o.bar});if(e.events.length=0,this.phase==="live"){let o=this.clock-this.contact,l=e.v;e.held?e.p.z>on+.11&&Math.abs(e.p.x)<bt.half?this.decide("goal"):this.decide("save"):e.wide?this.decide(this.touched?"save":this.post?"post":"wide"):o>.25&&(l.z<-.4&&e.p.z<9.6||l.length()<.3||o>5||l.z<.4&&e.p.z<10&&Math.abs(e.p.x)>6)&&!e.inside&&this.decide(this.touched?"save":this.post?"post":"wide")}this.phase==="after"&&this.t>(this.result.kind==="goal"?1.7:1.5)&&(this.phase="done",this.t=0,this.say("done")),jr(i,this.pose[0][1]),jr(r,this.pose[1][1]),this.phase!=="ready"&&this.phase!=="over"&&this.tape.record()}pass(t){for(let e of t)(e.type==="save"||e.type==="catch")&&(this.touched=!0),["save","catch","land","dive"].includes(e.type)&&this.say(e.type==="dive"?"leap":e.type,{part:e.part,e:e.e,x:this.ball.p.x,y:this.ball.p.y,z:this.ball.p.z})}},Kc=class{constructor(t){this.g=t,this.f=[],this.n=0}clear(){this.f.length=0,this.n=0}record(){if(this.n++%2||this.f.length>780)return;let t=this.g,e=t.ball;this.f.push({t:t.clock,k:t.pose[0][1].slice(),g:t.pose[1][1].slice(),b:[e.p.x,e.p.y,e.p.z,e.q.x,e.q.y,e.q.z,e.q.w],n:t.net.awake>0?t.net.p.slice():null})}get start(){return this.f[0]?.t??0}get end(){return this.f[this.f.length-1]?.t??0}at(t){let e=this.f;if(!e.length)return null;let n=kn(Math.floor((t-e[0].t)*60),0,e.length-1);for(;n>0&&e[n].t>t;)n--;for(;n<e.length-2&&e[n+1].t<=t;)n++;let i=Math.min(n+1,e.length-1);return{a:e[n],b:e[i],u:i>n?kn((t-e[n].t)/(e[i].t-e[n].t),0,1):0}}};var Jx=s=>new It(s);var Kx=[[1.12,1.16,1.2],[1,1,1],[.86,.76,.68],[.64,.52,.44],[.42,.33,.28],[.27,.205,.18]],Qx={crop:"h0",side:"h2",curl:"h3"},jx="attribute vec2 inf;varying vec3 vb;varying float vz;flat varying float vp;uniform float keeper;uniform float girth;",t_=`varying vec3 vb;varying float vz;flat varying float vp;uniform sampler2D aux;uniform sampler2D dig;uniform vec3 cShirt,cSecond,cTrim,cShorts,cSocks,cNum,cBoot,cBoot2,cSkin,cHair,cEye,cGlove;uniform float patt,num,keeper,scalp,beard;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float glyph(float n,vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;float r=floor(n/5.),c=n-5.*r;return texture2D(dig,vec2((c+.5+q.x)/5.,1.-(r+.5-q.y)*.4)).r;}
float number(vec2 q,float h){q/=h;q.x*=1.86;if(num<10.)return glyph(num,q);float a=floor(num/10.),b=num-10.*a;return max(glyph(a,q+vec2(.47,0.)),glyph(b,q-vec2(.47,0.)));}
float label(vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;return texture2D(dig,vec2(.5+q.x,1.-(.9-q.y*.2))).r;}`,e_=`vec4 tx=texture2D(map,vMapUv);vec3 ax=texture2D(aux,vMapUv).rgb;vec3 k=vec3(.5);float rg=.8;int part=int(vp+.5);bool back=vb.z<.05;
if(part==0){ if(keeper>.5&&vz>.02){ if(vz>.70){float cuff=smoothstep(.03,.0,abs(vz-.725));k=mix(cGlove,cTrim,cuff*.9);float palm=smoothstep(.80,.84,vz)*(1.-smoothstep(.0,.03,abs(fract(vb.y*3.1)-.5)-.44));k=mix(k,k*.9,palm);k*=.72+.28*smoothstep(.2,.5,ax.r);rg=.55;} else {k=cShirt*(.86+.14*sin(vz*260.));rg=.85;} }
 else {k=lin(tx.rgb)*cSkin;k=mix(k,cHair*.22+cSkin*.012,clamp(ax.g*scalp,0.,1.)*.92);k=mix(k,cHair*.30+cSkin*.05,clamp(ax.b*beard,0.,1.));rg=.5;} }
else if(part==1){ float sh=tx.r*1.275,slv=smoothstep(.0,.03,vz);k=cShirt;float s=0.;
 if(patt>.5&&patt<1.5)s=smoothstep(-.06,.06,cos(vb.x*5.2))*(1.-slv);else if(patt>1.5&&patt<2.5)s=smoothstep(-.06,.06,sin(vb.y*5.6))*(1.-slv);else s=.55*smoothstep(.45,.6,sin((vb.y+abs(vb.x)*.55)*7.2)*.5+.5);
 if(back&&patt>.5&&patt<2.5)s*=1.-smoothstep(1.2,1.15,abs(vb.x))*smoothstep(1.55,1.6,vb.y);
 k=mix(k,cSecond,s);k=mix(k,cTrim,max(tx.g,tx.b*step(patt,.5)*.9*step(.6,vb.y)));
 float n=back?max(number(vec2(-vb.x,vb.y-2.85),2.4),label(vec2(-vb.x/3.1,(vb.y-4.52)/.56))):number(vec2(vb.x+.02,vb.y-3.25),.95);n*=1.-slv;k=mix(k,cNum,n);
 vec2 e=vec2(vb.x-.78,vb.y-4.55);if(!back){float cr=smoothstep(.215,.2,length(e*vec2(1.,.86)));k=mix(k,cNum,cr);k=mix(k,mix(cTrim,cSecond,step(e.y,.03*sin(e.x*22.))),smoothstep(.16,.15,length(e*vec2(1.,.86))));}
 k*=sh;rg=.78; }
else if(part==2){k=mix(cShorts,cTrim,max(tx.b,tx.g*.9)*step(.06,distance(cShorts,cTrim)));if(!back)k=mix(k,mix(cTrim,cShirt,step(distance(cShorts,cTrim),.12)),number(vec2(vb.x-1.45,vb.y+.75),.62));k*=tx.r*1.275;rg=.82;}
else if(part==3){k=mix(cSocks,cTrim,tx.g)*tx.r*1.275;rg=.9;}
else if(part==4){k=mix(cBoot*(.55+tx.r*4.),vec3(.78),smoothstep(.32,.7,tx.r));k=mix(k,cBoot2,max(tx.g,tx.b*.95));rg=.34;}
else if(part==5){k=vec3(.52);rg=.4;}
else if(part==6){k=lin(tx.rgb);k=mix(k,cEye*(.4+tx.r*1.6),smoothstep(.2,.7,ax.g)*step(.12,tx.r));rg=.09;}
else {k=lin(tx.rgb);rg=.3;}
diffuseColor.rgb=k;`;function zf({H:s,ints:t,index:e},n,i){let r=Math.min(8,i.capabilities.getMaxAnisotropy());for(let U of Object.values(n))U.flipY=!1,U.anisotropy=r,U.colorSpace=Cn;let a=s.names.length,o=Object.fromEntries(s.names.map((U,z)=>[U,z])),l=U=>new I().fromArray(s.bones,U*3),c={},h={},u=(U,z,O)=>{var N;return h[N=U+z+O]||(h[N]=(()=>{var j,at;let X=c[U]||(c[U]={pos:t(U+"_pos"),a:{normal:new ye(Int8Array.from(t(U+"_nor")),3,!0),uv:new ye(Uint16Array.from(t(U+"_uv")),2,!0),skinIndex:new ye(Uint8Array.from(t(U+"_ji")),4),skinWeight:new ye(Uint8Array.from(t(U+"_jw")),4,!0),...U==="b"&&{inf:new ye(Uint8Array.from(t("b_inf")),2)}},i:{},p:{}}),H=(j=X.p)[z]||(j[z]=new ye((()=>{let ft=z&&t(`${U}_f${z}`);return Float32Array.from(X.pos,(Bt,te)=>(Bt+(ft?ft[te]:0))/2e4)})(),3)),J=new Re;J.setAttribute("position",H);for(let[ft,Bt]of Object.entries(X.a))J.setAttribute(ft,Bt);return J.setIndex((at=X.i)[O]||(at[O]=new ye(e(`${U}_l${O}`),1))),J})())},f=new $t;class d extends Pr{constructor(){super(Array.from({length:a},()=>new Us),Array.from({length:a},()=>f))}update(){this.boneTexture&&(this.boneTexture.needsUpdate=!0)}}let g=U=>{let z=[];for(let O of"lr"){let N=o["hand_"+O],X=ft=>l(o[ft+"_"+O]).sub(l(s.parent[o[ft+"_"+O]])),H=new I().subVectors(X("pinky_01"),X("index_01")),J=X("middle_01"),j=new I().crossVectors(H,J).normalize();j.x*(O==="l"?1:-1)>0&&j.negate();let at={[N]:{q:new zt,p:new I}};for(let ft=0;ft<a;ft++){let Bt=s.names[ft];if(!Bt.endsWith("_"+O)||!/^(index|middle|ring|pinky|thumb)_/.test(Bt))continue;let[te,Yt]=Bt.split("_"),k=at[s.parent[ft]],$=new zt,st={index:.62,middle:.74,ring:.8,pinky:.84,thumb:0}[te];if(st){let dt=o[`${te}_0${+Yt+1}_${O}`],Ot=(dt?l(dt).sub(l(ft)):l(ft).sub(l(s.parent[ft]))).normalize(),Qt=new I().crossVectors(Ot,j).normalize();$.setFromAxisAngle(Qt,U*st*(+Yt==1?.7:1))}let gt={q:k.q.clone().multiply($),p:l(ft).sub(l(s.parent[ft])).applyQuaternion(k.q).add(k.p)};at[ft]=gt,z.push({i:ft,hand:N,q:gt.q,t:gt.p.clone().sub(l(ft).applyQuaternion(gt.q))})}}return z},x=g(1),m=g(.22),p=g(.62),y=s.names.map((U,z)=>l(z)),w=new I,b=new zt,A=new zt,v=new I,R=new I(1,1,1),L=new $t,S=new I,_=new an;function E(U,z,O){if(U==="b"){let J=new An({map:n.skin,side:Fe,envMapIntensity:1,...O&&{bumpMap:n.cloth,bumpScale:1.1}});return J.onBeforeCompile=j=>{Object.assign(j.uniforms,z),j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
`+jx).replace("#include <begin_vertex>",`#include <begin_vertex>
vb=position/${s.SC.toFixed(4)};vp=inf.x;vz=inf.y/255.;if(inf.x>.5&&inf.x<2.5)transformed+=objectNormal*girth*smoothstep(5.1,4.4,vb.y);if(keeper>.5&&inf.x<.5&&vz>.02)transformed+=objectNormal*(vz>.70?.0085:.0045);`),j.fragmentShader=j.fragmentShader.replace("#include <common>",`#include <common>
`+t_).replace("#include <map_fragment>",e_).replace("#include <roughnessmap_fragment>","float roughnessFactor=rg;")},J.customProgramCacheKey=()=>"pbody"+O,J}let N=U.endsWith("soft"),X=U[0]==="t",H=new An({map:n.hair,side:Fe,roughness:.55,envMapIntensity:.9,alphaTest:N?.04:.62,alphaToCoverage:!N,transparent:N,depthWrite:!N,shadowSide:Fe});return H.onBeforeCompile=J=>{J.uniforms.cHair=z.cHair,J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cHair;`).replace("#include <map_fragment>",`vec2 hu=vMapUv*vec2(1.,.5);float hl=texture2D(map,hu).r,ha=texture2D(map,hu+vec2(0.,.5)).r;diffuseColor=vec4(cHair*${X?".45":"(.25+hl*1.6)"},ha);`)},H.customProgramCacheKey=()=>"phair"+X,H}function D(U,z){let O={},N=(k,$)=>{(O[k]||(O[k]={value:null})).value=$},X=new d,H=new pn,J={x:0,y:0},j={},at={b:E("b",O,z),h:E("h",O),hs:E("hsoft",O),t:E("t",O),ts:E("tsoft",O)},ft=(k,$)=>{let st=new Ir(new Re,$);return st.bind(X,f),st.frustumCulled=!1,st.castShadow=st.receiveShadow=k==="b"||k==="h",k!=="b"&&k!=="h"&&(st.renderOrder=2),H.add(st),j[k]=st};for(let k of["b","h","hs","t","ts"])ft(k,at[k]);let Bt=x,te=U,Yt=k=>{te=k;let $=k.kit;for(let[gt,dt]of[["cShirt",$.shirt],["cSecond",$.second],["cTrim",$.trim],["cShorts",$.shorts],["cSocks",$.socks],["cNum",$.num],["cBoot",k.boots[0]],["cBoot2",k.boots[1]],["cHair",k.hairColor],["cEye",k.eye||"#4a3020"],["cGlove",k.glove||"#e9efe9"]])N(gt,Jx(dt));N("cSkin",new I(...Kx[k.skin])),N("patt",$.pattern),N("num",k.number),N("keeper",k.keeper?1:0),N("scalp",k.scalp),N("beard",k.beard),N("girth",k.girth||0),N("aux",n.cloth),N("dig",k.dig),Bt=k.keeper?m:x;let st=Qx[k.hair];j.b.geometry=u("b",k.face,z?0:1),j.t.geometry=j.ts.geometry=u("t",k.face,0),j.h.visible=j.hs.visible=!!st,st&&(j.h.geometry=j.hs.geometry=u(st,k.face,0))};return Yt(U),{g:H,dress:Yt,get look(){return te},grip(k){Bt=k?p:te.keeper?m:x},dispose(){for(let k of Object.values(at))k.dispose();X.dispose()},pose(k,$,st){let gt=X.boneMatrices,dt=(Ot,Qt,P)=>{L.compose(P,Qt,R),L.toArray(gt,Ot*16)};for(let Ot=0;Ot<22;Ot++){let Qt=Ot*7,P=$[Ot];if(b.set(k[Qt+3],k[Qt+4],k[Qt+5],k[Qt+6]),v.copy(y[P]).applyQuaternion(b),w.set(k[Qt]-v.x,k[Qt+1]-v.y,k[Qt+2]-v.z),dt(P,b,w),P===o.hand_l||P===o.hand_r)for(let se of Bt)se.hand===P&&(A.copy(b).multiply(se.q),w.copy(se.t).applyQuaternion(b),w.x+=k[Qt],w.y+=k[Qt+1],w.z+=k[Qt+2],dt(se.i,A,w));if(P===o.head)for(let se of[o.eye_l,o.eye_r]){if(st){S.copy(y[se]).sub(y[P]).applyQuaternion(b),S.set(st.x-k[Qt]-S.x,st.y-k[Qt+1]-S.y,st.z-k[Qt+2]-S.z).applyQuaternion(A.copy(b).invert());let Nt=Zo.clamp(Math.atan2(S.x,Math.max(.01,S.z)),-.42,.42),Pt=Zo.clamp(-Math.atan2(S.y,Math.hypot(S.x,S.z)),-.25,.3);J.x+=(Pt-J.x)*.25,J.y+=(Nt-J.y)*.25,A.setFromEuler(_.set(J.x,J.y,0,"YXZ")).premultiply(b)}else A.copy(b);w.copy(y[se]).sub(y[P]).applyQuaternion(b),v.copy(y[se]).applyQuaternion(A),w.sub(v),w.x+=k[Qt],w.y+=k[Qt+1],w.z+=k[Qt+2],dt(se,A,w)}}}}}return{make:D,mapFor:U=>U.map(z=>o[z])}}function Of(s){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic";let n=(r,a,o,l,c)=>{e.save(),e.font='800 200px Terrace, "Arial Narrow", Arial, sans-serif';let h=e.measureText(r),u=h.width,f=h.actualBoundingBoxAscent;e.translate(a,o);let d=c/f;e.scale(Math.min(d*1.15,l/u),d),e.fillText(r,0,f/2),e.restore()};for(let r=0;r<10;r++)n(String(r),(r%5+.5)*102.4,(Math.floor(r/5)+.5)*204.8,92,190);n(s.toUpperCase(),256,.9*512,480,78);let i=new Ri(t);return i.colorSpace=Cn,i.anisotropy=8,i}var nn=(s,t,e)=>new I(s,t,e),pi=on-52.5,Bn={feet:{value:[0,1,2,3].map(()=>new ue(0,9,0,0))},ballS:{value:new ue(0,9,0,0)},bodyS:{value:new ue(0,9,0,0)},time:{value:0},focus:{value:new Zt}},jc="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float mow(vec2 p){float s=sin((p.y-11.)*3.14159/5.5);return smoothstep(-.05,.05,s);}",kf=`uniform vec4 feet[4];uniform vec4 ballS;uniform vec4 bodyS;float contactAO(vec3 p){float o=1.;for(int i=0;i<4;i++){float d=length(p.xz-feet[i].xz),h=max(0.,feet[i].y-.05),r=.085+h*.6;o*=1.-.6*exp(-d*d/(r*r))*exp(-h*6.);}float d=length(p.xz-ballS.xz),h=max(0.,ballS.y-${Xt}),r=.085+h*.5;o*=1.-.72*exp(-d*d/(r*r))*exp(-h*4.5);d=length(p.xz-bodyS.xz);o*=1.-.38*exp(-d*d/.24)*exp(-max(0.,bodyS.y-.17)*3.2);return o;}`,Ni=s=>s.toFixed(3),Bf=`float seg(float v,float c){float w=.06,a=max(fwidth(v),.004);return smoothstep(w+a,w-a*.2,abs(v-c))*min(1.,.12/a);}float box(float v,float a,float b){return step(a-.06,v)*step(v,b+.06);}
float marks(vec2 p){float x=p.x,z=p.y,ax=abs(x),m=0.,G=${Ni(on-.06)};m=max(m,seg(z,G)*step(ax,34.06));m=max(m,seg(ax,34.)*box(z,G-104.9,G));m=max(m,seg(z,G-104.9)*step(ax,34.));m=max(m,seg(z,${Ni(pi)})*step(ax,34.));m=max(m,seg(z,G-5.5)*step(ax,9.22));m=max(m,seg(ax,9.16)*box(z,G-5.5,G));m=max(m,seg(z,G-16.5)*step(ax,20.22));m=max(m,seg(ax,20.16)*box(z,G-16.5,G));
float r=length(p);m=max(m,smoothstep(.115,.095,r));m=max(m,seg(r,9.15)*step(z,G-16.5));m=max(m,seg(length(p-vec2(0.,${Ni(pi)})),9.15));return m;}`;function n_(s,t,e){let n=new $i,i=(h,u)=>new Ai({color:new It(h).multiplyScalar(u),side:Fe});n.add(new fe(new Ii(40,24,12),new $e({side:Ge,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.05,.075,.12),vec3(.012,.018,.035),smoothstep(.1,.8,y));c=mix(c,vec3(.10,.155,.075),smoothstep(.02,-.12,y));c+=vec3(.10,.11,.13)*exp(-pow((y-.18)*7.,2.));gl_FragColor=vec4(c,1.);}"})));for(let[h,u]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let f=new fe(new li(9,3.4),i("#f2f7ff",26));f.position.set(h*22,19,u*24),f.lookAt(0,0,0),n.add(f)}let r=new Zs(t),a=r.fromScene(n,.02).texture;r.dispose(),s.environment=a,s.environmentIntensity=.62;let o=[],l=(h,u,f,d,g,x)=>{let m=new ks(d,g);if(m.position.set(h,u,f),x){m.castShadow=!0;let p=e?1024:2048;m.shadow.mapSize.set(p,p),m.shadow.radius=2.6,m.shadow.normalBias=.014,m.shadow.bias=-25e-5,Object.assign(m.shadow.camera,{near:5,far:90})}return m.off=nn(h,u,f),s.add(m,m.target),o.push(m),m};return l(-30,21,-28,"#eef4ff",1.7,!0),l(33,20,-22,"#f6f4ff",1.35,!e),l(-27,21,34,"#e8f1ff",1,!1),l(29,21,32,"#eef2ff",.85,!1),s.add(new Os("#9db4d8","#8fa07a",.95)),{frame:(h,u,f)=>{for(let d of o){if(!d.castShadow){d.target.position.set(h,0,u),d.position.copy(d.off).add(d.target.position);continue}let g=d.shadow.camera,x=f*2/d.shadow.mapSize.x,m=Math.round(h/x)*x,p=Math.round(u/x)*x;d.target.position.set(m,.6,p),d.position.copy(d.off).add(d.target.position),g.right!==f&&(Object.assign(g,{left:-f,right:f,top:f,bottom:-f}),g.updateProjectionMatrix())}},env:a}}function i_(s,t){let e=new An({color:"#ffffff",roughness:1,metalness:0,envMapIntensity:.22}),n="exp(-dot((g-vec2(0.,10.5))*vec2(.4,.9),(g-vec2(0.,10.5))*vec2(.4,.9)))*.8+exp(-dot(g,g)*3.)*.7";e.onBeforeCompile=d=>{Object.assign(d.uniforms,Bn),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wp;${jc}${Bf}${kf}`).replace("#include <map_fragment>",`vec2 g=wp.xz;float dist=length(cameraPosition-wp),far=smoothstep(7.,34.,dist),pitch=step(abs(g.x),36.5)*step(${Ni(pi-55)},g.y)*step(g.y,13.6);
      vec3 a=mix(vec3(.026,.074,.012),vec3(.047,.116,.019),mow(g));a=mix(a*vec3(.66,.68,.72),a,pitch);float p=vn(g*.32)*.5+vn(g*1.6)*.3+vn(g*6.5)*.2;a*=.78+.44*p;float f=vn(g*vec2(95.,40.))*.55+vn(g*vec2(38.,120.)+7.)*.45;a*=mix(.52+.96*f,1.,far);a=mix(a,vec3(.095,.078,.038),(${n})*.5*(.45+.75*vn(g*7.)));
      float mk=marks(g)*(.78+.22*vn(g*42.))*pitch;a=mix(a,vec3(.78,.80,.77),mk*.92);diffuseColor.rgb=a*contactAO(wp);`).replace("#include <normal_fragment_maps>","{vec2 e=vec2(.012,0.);vec2 q=wp.xz*vec2(62.,62.);float n0=vn(q),nx=vn(q+vec2(.6,0.)),nz=vn(q+vec2(0.,.6));vec3 b=vec3((n0-nx),0.,(n0-nz))*(1.-far)*.75;normal=normalize(normal+mat3(viewMatrix)*b);}")};let i=new fe(new li(190,230).rotateX(-Math.PI/2).translate(0,0,pi),e);i.receiveShadow=!0,s.add(i);let r=t?22e3:7e4,a=t?4.6:7,o=gl(7),l=[-1,0,0,1,0,0,-.62,.55,0,.62,.55,0,0,1,0],c=new Bs;c.setIndex([0,1,2,2,1,3,2,3,4]),c.setAttribute("position",new me(l,3)),c.setAttribute("normal",new me([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));let h=new Float32Array(r*4);for(let d=0;d<r;d++)h.set([o()*a,o()*a,o(),o()],d*4);c.setAttribute("ofs",new oi(h,4)),c.instanceCount=r;let u=new An({side:Fe,roughness:.85,envMapIntensity:.25});u.onBeforeCompile=d=>{Object.assign(d.uniforms,Bn),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;uniform vec2 focus;uniform float time;uniform vec4 feet[4];uniform vec4 ballS;varying vec3 wp;varying float ht;varying float tint;varying float edge;${jc}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(sin(ofs.z*40.)*.35,1.,cos(ofs.z*40.)*.35));").replace("#include <begin_vertex>",`
      vec2 at=mod(ofs.xy-focus,${Ni(a)})-${Ni(a/2)}+focus;float e=1.-smoothstep(${Ni(a*.14)},${Ni(a*.5)},length(at-focus));float hgt=(.012+.013+.015*ofs.w)*e,an=ofs.z*6.283;vec2 side=vec2(cos(an),sin(an)),lean=vec2(sin(an*3.1),cos(an*2.3))*.55+vec2(0.,mow(at)*.9-.45);
      float press=1.;for(int i=0;i<4;i++){vec2 d=at-feet[i].xz;float k=exp(-dot(d,d)/.0046)*exp(-max(0.,feet[i].y-.05)*28.);press-=k*.5;lean+=d*k*14.;}vec2 bd=at-ballS.xz;float bk=exp(-dot(bd,bd)/.0024)*step(ballS.y,.16);press-=bk*.8;lean+=bd*bk*16.;press=max(press,.1);press*=1.-.5*exp(-pow(dot(at,at)/.0225,4.));
      ht=position.y;tint=ofs.w;edge=e;float wd=.0020+.0011*ofs.z;vec3 transformed=vec3(at.x+side.x*position.x*wd+lean.x*hgt*ht*ht,hgt*ht*press,at.y+side.y*position.x*wd+lean.y*hgt*ht*ht);wp=transformed;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wp;varying float ht;varying float tint;varying float edge;${jc}${Bf}${kf}`).replace("#include <map_fragment>","vec3 a=mix(vec3(.034,.096,.015),vec3(.062,.150,.024),mow(wp.xz));a*=(.45+.85*ht)*(.72+.6*tint)*mix(.7,.96,edge);a=mix(a,vec3(.74,.76,.72)*(.6+.5*ht),marks(wp.xz)*.88);diffuseColor.rgb=a*contactAO(wp);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")};let f=new fe(c,u);return f.frustumCulled=!1,f.receiveShadow=!0,s.add(f),{blades:f}}function s_(s,t){let e=new pn,n=new Ns({color:"#f3f5f4",roughness:.3,clearcoat:.6,clearcoatRoughness:.25}),i=new An({color:"#aeb6b8",roughness:.42,metalness:.7}),r=bt.half+bt.post,a=bt.h+bt.post,o=bt.z,l=(p,y,w,b)=>{let A=y.clone().sub(p),v=new fe(new Nr(w,w,A.length(),20),b);v.position.copy(p).addScaledVector(A,.5),v.quaternion.setFromUnitVectors(nn(0,1,0),A.normalize()),v.castShadow=v.receiveShadow=!0,e.add(v)};for(let p of[-r,r]){l(nn(p,0,o),nn(p,a,o),bt.post,n);let y=new fe(new Ii(bt.post,18,12),n);y.position.set(p,a,o),e.add(y),l(nn(p,a-.01,o),nn(p,a-.02,o+bt.top),.02,i),l(nn(p,a-.02,o+bt.top),nn(p,.02,o+bt.depth),.02,i),l(nn(p,.025,o),nn(p,.025,o+bt.depth),.025,i)}l(nn(-r,a,o),nn(r,a,o),bt.post,n),l(nn(-r,.025,o+bt.depth),nn(r,.025,o+bt.depth),.025,i),s.add(e);let c=new Re,h=new ye(t.p.slice(),3),u=new Float32Array(t.n*2),f=[];h.setUsage(yc);for(let p of t.sheets){for(let y=0;y<=p.nv;y++)for(let w=0;w<=p.nu;w++){let b=p.base+y*(p.nu+1)+w;u[b*2]=p.side?t.rest[b*3+2]-o:t.rest[b*3],u[b*2+1]=p.side?t.rest[b*3+1]:y*.25}f.push(...p.tri)}c.setAttribute("position",h),c.setAttribute("uv",new ye(u,2)),c.setIndex(f),c.computeVertexNormals();let d={value:1},g=new An({color:"#eef2f3",roughness:.8,side:Fe,transparent:!0,depthWrite:!1});g.defines={USE_UV:""},g.onBeforeCompile=p=>{p.uniforms.fade=d,p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
uniform float fade;float cord(vec2 u){vec2 q=u/.115;float r=1.732;vec2 a=mod(q,vec2(1.,r))-vec2(.5,r*.5),b=mod(q-vec2(.5,r*.5),vec2(1.,r))-vec2(.5,r*.5);vec2 c=dot(a,a)<dot(b,b)?a:b;c=abs(c);float e=.5-max(dot(c,normalize(vec2(1.,r))),c.x),w=.034,f=max(length(fwidth(q))*.75,.001);return smoothstep(w+f,w-f*.4,e)*min(1.,(w*2.2)/f+.16);}`).replace("#include <map_fragment>","diffuseColor.a=cord(vUv)*fade;if(diffuseColor.a<.01)discard;")};let x=new fe(c,g);x.frustumCulled=!1,x.renderOrder=3,s.add(x);let m=!1;return{fade:d,group:e,sync(p,y){!y&&m||(m=!y,h.array.set(p),h.needsUpdate=!0,y&&c.computeVertexNormals())},still(){m=!1}}}var r_=43,a_=61,ea=15,na=(()=>{let s=r_-ea,t=a_-ea,e=Math.PI/2*ea,n=[2*s,e,2*t,e,2*s,e,2*t,e];return{a:s,b:t,parts:n,len:n.reduce((i,r)=>i+r)}})();function ta(s,t,e){let{a:n,b:i,parts:r,len:a}=na;s=(s%a+a)%a;let o=0;for(;s>r[o];)s-=r[o++];let l=ea+t,c=o>>1,h,u,f;if(o%2===0){let d=r[o];c===0?(h=-n+s,u=i+l,f=Math.PI/2):c===1?(h=n+l,u=i-s,f=0):c===2?(h=n-s,u=-i-l,f=-Math.PI/2):(h=-n-l,u=-i+s,f=Math.PI)}else{let d=s/ea,g=[[n,i,Math.PI/2],[n,-i,0],[-n,-i,-Math.PI/2],[-n,i,Math.PI]][c];f=g[2]-d,h=g[0]+Math.cos(f)*l,u=g[1]+Math.sin(f)*l}return e.x=h,e.z=u+pi,e.n=f,e}var zi=[];{let s=1.25,t=0;for(let e=0;e<19;e++)zi.push({d:t,y:s,tier:0}),s+=.4,t+=.82;s+=2.7,t+=.6;for(let e=0;e<17;e++)zi.push({d:t,y:s,tier:1}),s+=.56,t+=.82}function o_(s,t,e){let n={},i=t?72:120,r=[],a=[],o=[],l=[],c=(_,E,D,U,z,O,N)=>{let X=r.length/3,H=new It(N);for(let J=0;J<=i;J++){let j=J/i*na.len;for(let[at,ft]of[[_,E],[D,U]])ta(j,at,n),r.push(n.x,ft,n.z),a.push(-Math.cos(n.n)*z,O,-Math.sin(n.n)*z),o.push(H.r,H.g,H.b);if(J){let at=X+(J-1)*2;l.push(at,at+2,at+1,at+1,at+2,at+3)}}};c(-.6,0,-.6,1.5,1,0,"#24303d"),c(-.6,1.5,0,1.5,0,1,"#1a222d"),zi.forEach((_,E)=>{c(_.d,_.y-.4,_.d,_.y,1,0,"#0d2f36"),c(_.d,_.y,_.d+.82,_.y,0,1,"#0b1a21");let D=zi[E+1];D&&D.tier!==_.tier&&(c(_.d+.82,_.y,_.d+.82,D.y-.5,1,0,"#2a3745"),c(_.d+.82,D.y-.5,D.d,D.y-.4,0,1,"#18222e"))});let h=zi[zi.length-1];c(h.d+.82,h.y,h.d+.82,h.y+6.5,1,0,"#0b111a"),c(h.d+1.4,h.y+6.6,12,h.y+4.4,.2,-1,"#161e29"),c(12,h.y+4.4,12,h.y+5.6,1,0,"#2a3542");let u=new Re;u.setAttribute("position",new me(r,3)),u.setAttribute("normal",new me(a,3)),u.setAttribute("color",new me(o,3)),u.setIndex(l);let f=new fe(u,new zs({vertexColors:!0,side:Fe}));s.add(f);{let _=zi.find(N=>N.tier),E=[],D=[],U=[];for(let N=0;N<=i;N++){let X=N/i*na.len;if(ta(X,_.d-.62,n),E.push(n.x,_.y-1.35,n.z,n.x,_.y-.5,n.z),D.push(-X/27,0,-X/27,1),N){let H=(N-1)*2;U.push(H,H+2,H+1,H+1,H+2,H+3)}}let z=new Re;z.setAttribute("position",new me(E,3)),z.setAttribute("uv",new me(D,2)),z.setIndex(U);let O=new fe(z,e);O.frustumCulled=!1,s.add(O)}let d=h.y+4.15,g=new Lr(new Fr(.42,14),new Ai({color:new It("#f6faff").multiplyScalar(7),fog:!1}),400),x=new $t,m=new zt,p=new Ue,y=0,w=[];for(let _=0;_<18;_++){let E=(_+.5)/18*na.len;for(let D=0;D<9;D++)for(let U=0;U<2;U++)ta(E+(D-4)*1.02,11.6,n),p.position.set(n.x,d-U*.95,n.z),p.lookAt(0,0,pi*.6-4),p.updateMatrix(),g.setMatrixAt(y++,p.matrix);ta(E,11.2,n),w.push(n.x,d-.45,n.z)}g.count=y,g.frustumCulled=!1,s.add(g);let b=document.createElement("canvas");b.width=b.height=128;let A=b.getContext("2d"),v=A.createRadialGradient(64,64,0,64,64,64);for(let[_,E]of[[0,1],[.08,.6],[.22,.2],[.5,.05],[1,0]])v.addColorStop(_,`rgba(214,230,255,${E})`);A.fillStyle=v,A.fillRect(0,0,128,128);let R=new Ri(b),L=new Re;L.setAttribute("position",new me(w,3));let S=new Ki(L,new Ci({map:R,size:30,transparent:!0,blending:kr,depthWrite:!1,fog:!1,opacity:.75,color:"#dfeaff",depthTest:!1}));return S.frustumCulled=!1,S.renderOrder=5,s.add(S),{m:f}}var th=[["#0a767d",0],["#0b4c57",1],["#f05c46",0],["#3a4a60",1],["#d9dcd8",0],["#a3182b",1],["#c4283a",0],["#6b6259",1]];function Vf(s,t,e,n,i){let o=new Tn(64*th.length,384,{samples:4,generateMipmaps:!0,minFilter:qn}),l=new $i,c=new ji(-.5,.5,1.98,-.02,.1,10);c.position.set(0,0,5),l.add(new Os("#dfe9ff","#4a5560",1.9));let h=new ks("#fff",2.1);h.position.set(-2,4,3),l.add(h);let u=t.getRenderTarget(),f=t.getClearColor(new It),d=t.getClearAlpha(),g=t.shadowMap.enabled;t.setClearColor(0,0),t.setRenderTarget(o),t.clear(),t.shadowMap.enabled=!1;let x=[null,"ready","joy"].map(_=>{n.reset(0,0,0),n.done=!1,n.mood=null;for(let E=0;E<90;E++)_&&n.hold(_),n.update(1/60,{x:0,z:0});return jr(n,new Float32Array(154))}),m=e.mapFor(n.names),p=new Ji(new Uint8Array(4),1,1);p.needsUpdate=!0,t.autoClear=!1,th.forEach(([_,E],D)=>{let U=e.make({face:D%4,hair:["crop","side","curl","none"][D%4],skin:[1,3,0,4,2,5,1,2][D],hairColor:["#241812","#120d0a","#4a3220","#0f0b09"][D%4],scalp:.8,beard:D%3?.4:0,boots:["#22252b","#22252b"],girth:.012,eye:"#3a2618",number:0,dig:p,keeper:!0,glove:"#8a5f48",kit:{pattern:0,shirt:_,second:_,trim:E?"#15181d":"#e9ebe8",shorts:"#1b2430",socks:"#1b2430",num:_}},!1);l.add(U.g),x.forEach((z,O)=>{U.pose(z,m),t.setViewport(D*64,O*128,64,128),o.viewport.set(D*64,O*128,64,128),t.setRenderTarget(o),t.render(l,c)}),l.remove(U.g),U.dispose()}),o.viewport.set(0,0,o.width,o.height),t.autoClear=!0,t.shadowMap.enabled=g,t.setRenderTarget(u),t.setClearColor(f,d);let y=gl(21),w={},b=[],A=[],v=i?.86:.62;for(let _ of zi){let E=na.len;for(let D=y()*v;D<E;D+=v*(.86+y()*.28)){if(D%17.5<1.3)continue;ta(D,_.d+.45,w);let U=w.z-11,z=w.z>14&&Math.abs(w.x)<44;if(y()>(z?.95:i?.7:.88))continue;let O=w.z<pi-34&&w.x>-8&&_.tier===0,N=y(),X=O?N<.75?5+Math.floor(y()*2):7:N<.56?y()<.6?0:1:N<.63?2:[3,4,7][Math.floor(y()*3)];(z?b:A).push(w.x+(y()-.5)*.16,_.y-(y()<.12?.02:.2)-y()*.12,w.z,X,y(),O?1:0,.62+y()*.5)}}let R={map:{value:o.texture},time:Bn.time,mood:{value:new Zt(.1,.1)}},L=new $e({uniforms:R,vertexShader:`attribute vec3 at;attribute vec4 who;uniform float time;uniform vec2 mood;varying vec2 u;varying float k;varying float torch;varying vec2 c;void main(){float m=who.z>.5?mood.y:mood.x,pose=m>.25+who.y*.6?2.:m>.12+who.y*.7||fract(who.y*31.)>.8?1.:0.;vec3 d=cameraPosition-at;vec2 s=normalize(vec2(d.z,-d.x));float up=pose>1.5?abs(sin(time*(5.+who.y*2.)+who.y*40.))*.22:sin(time*1.3+who.y*50.)*.012;vec3 p=at+vec3(s.x,0.,s.y)*position.x*1.02+vec3(0.,position.y*2.+up,0.);c=position.xy;u=vec2((who.x+position.x+.5)/${th.length}.,(pose+clamp(position.y,.01,.99))/3.);k=who.w;torch=step(.988,fract(who.y*97.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform sampler2D map;varying vec2 u;varying float k;varying float torch;varying vec2 c;void main(){vec4 t=texture2D(map,u);if(t.a<.42)discard;vec3 q=t.rgb/max(t.a,.5)*k*.56;q+=vec3(1.5,1.6,1.7)*torch*smoothstep(.05,.0,length((c-vec2(.05,.6))*vec2(1.,2.)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),S=_=>{let E=new Bs,D=_.length/7,U=new Float32Array(D*3),z=new Float32Array(D*4);for(let N=0;N<D;N++)U.set(_.slice(N*7,N*7+3),N*3),z.set(_.slice(N*7+3,N*7+7),N*4);E.setIndex([0,1,2,2,1,3]),E.setAttribute("position",new me([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),E.setAttribute("at",new oi(U,3)),E.setAttribute("who",new oi(z,4)),E.instanceCount=D;let O=new fe(E,L);return O.frustumCulled=!1,s.add(O),O};return{end:S(b),rest:S(A),mood:R.mood.value,count:(b.length+A.length)/7}}function l_(s){let n=document.createElement("canvas");n.width=2048,n.height=64;let i=n.getContext("2d"),r=0;for(let[d,g,x,m]of[[512,"#05262b","#6ff0e2","THE FINAL KICK"],[400,"#0b0f18","#ffffff","HARBOUR TOWN"],[300,"#f05c46","#1a0705","NORTHLIGHT"],[436,"#0b0f18","#ffd36b","LANTERN QUARTER"],[400,"#e9eeee","#0b2a2e","HISANALI.COM"]])i.fillStyle=g,i.fillRect(r,0,d,64),i.fillStyle=x,i.font="800 50px Terrace, sans-serif",i.textAlign="center",i.textBaseline="middle",i.letterSpacing="3px",i.fillText(m,r+d/2,64/2+3),r+=d;let a=new Ri(n);a.wrapS=Es,a.colorSpace=tn,a.anisotropy=8;let o=new $e({uniforms:{map:{value:a},time:Bn.time},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map;uniform float time;varying vec2 u;void main(){vec3 c=texture2D(map,vec2(u.x-time*.012,u.y)).rgb;gl_FragColor=vec4(c*1.15+.004,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),l=new zs({color:"#141a22"}),c=new pn,h=(d,g,x,m)=>{let p=new li(d,.92),y=p.attributes.uv;for(let v=0;v<y.count;v++)y.setX(v,y.getX(v)*d/29.4);let w=new fe(p,o),b=new fe(new Ei(d,.96,.16),l);w.position.set(0,.5,.085),b.position.y=.48;let A=new pn;return A.add(w,b),A.position.set(g,0,x),A.rotation.y=m,c.add(A),A},u=h(76,0,17.6,Math.PI);h(76,0,on-105-5,0),h(108,38.6,pi,-Math.PI/2),h(108,-38.6,pi,Math.PI/2),s.add(c);let f=o.clone();return f.side=Fe,f.uniforms.map={value:a},f.uniforms.time=Bn.time,{end:u,ribbon:f}}function Hf(s,t,e){let n=new $i;n.background=new It("#05080f"),n.fog=new Rr("#0a1220",60,260);let i=new fe(new Ii(230,24,12),new $e({side:Ge,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.030,.048,.082),vec3(.004,.007,.016),smoothstep(.05,.62,y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));i.renderOrder=-1,n.add(i);let r=n_(n,s,e),a=i_(n,e),o=s_(n,t.net),l=l_(n),c=o_(n,e,l.ribbon);return{S:n,frame:r.frame,blades:a.blades,net:o,bowl:c,boards:l}}function Gf(){let s=new Ii(Xt,48,32),t=new Ns({color:"#ffffff",roughness:.38,clearcoat:.35,clearcoatRoughness:.4}),e=(1+Math.sqrt(5))/2,n=[];for(let a of[-1,1])for(let o of[-e,e])n.push([0,a,o],[a,o,0],[o,0,a]);let i=n.map(a=>nn(...a).normalize());t.onBeforeCompile=a=>{a.uniforms.D={value:i},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
lp=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lp;uniform vec3 D[12];float seam;`).replace("#include <map_fragment>","vec3 n0=normalize(lp);float a=-2.,b=-2.;vec3 A,B;for(int i=0;i<12;i++){float d=dot(n0,D[i]);if(d>a){b=a;B=A;a=d;A=D[i];}else if(d>b){b=d;B=D[i];}}float e=a-b,w=fwidth(e);seam=1.-smoothstep(.010,.018+w,e);vec3 t=normalize(cross(A,B)),v=normalize(n0-A*a);float ang=atan(dot(v,normalize(cross(A,vec3(.31,.87,.22)))),dot(v,normalize(cross(A,cross(A,vec3(.31,.87,.22)))))),r=acos(clamp(a,-1.,1.));float arm=abs(sin(ang*2.5+r*3.2)),blade=smoothstep(.34+w*3.,.30,arm+r*.15)*smoothstep(.10,.13,r)*smoothstep(.50,.47,r);vec3 c=vec3(.93,.94,.94);c=mix(c,vec3(.015,.20,.22),blade);c=mix(c,vec3(.90,.20,.12),smoothstep(.115+w,.105,r));c*=1.-.55*seam;diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness+seam*.3;")};let r=new fe(s,t);return r.castShadow=!0,r.receiveShadow=!0,r}var mi=(s,t,e)=>s<t?t:s>e?e:s,Jn=(s,t,e)=>s+(t-s)*e,hs=(s,t,e)=>(e=mi((e-s)/(t-s),0,1),e*e*(3-2*e)),ar=(s,t,e)=>new I(s,t,e),c_={pattern:0,shirt:"#06686f",second:"#045057",trim:"#f05c46",shorts:"#eceeec",socks:"#06686f",num:"#f4f6f2"},h_={pattern:1,shirt:"#a3182b",second:"#f1efe9",trim:"#1d1d22",shorts:"#1d1d22",socks:"#a3182b",num:"#16161a"},Wf={taker:[{name:"Marsh",number:10,face:1,hair:"crop",skin:1,hairColor:"#2a1b13",scalp:.85,beard:.5,boots:["#f0f3f2","#f05c46"],girth:.004,eye:"#4a3020",kit:c_},{name:"Okoro",number:9,face:3,hair:"curl",skin:4,hairColor:"#0f0b09",scalp:.9,beard:.25,boots:["#1a1c22","#e7e9e6"],girth:.005,eye:"#2c1a10",kit:h_}],keeper:[{name:"Voss",number:1,face:2,hair:"side",skin:0,hairColor:"#5a3c22",scalp:.7,beard:.35,boots:["#16181d","#e8743b"],girth:.004,eye:"#4d6470",glove:"#f4f5f2",keeper:!0,kit:{pattern:0,shirt:"#e8743b",second:"#c95c28",trim:"#1c2127",shorts:"#1c2127",socks:"#e8743b",num:"#1c2127"}},{name:"Lindqvist",number:13,face:0,hair:"side",skin:2,hairColor:"#1a120d",scalp:.8,beard:.1,boots:["#f0f3f2","#1c2127"],girth:.003,eye:"#3a2618",glove:"#f1f3ef",keeper:!0,kit:{pattern:0,shirt:"#c9dc2f",second:"#a8bc1e",trim:"#1c2127",shorts:"#1c2127",socks:"#c9dc2f",num:"#1c2127"}}]},xl=class{constructor(t,e){this.low=e;let n=this.r=new Qo({canvas:t,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=Qa,n.toneMapping=oo,n.toneMappingExposure=1.12,this.cam=new Ze(36,1,.08,420),this.eye=ar(0,0,0),this.aim=ar(0,0,0),this.want={p:ar(0,1.7,-7),a:ar(0,1,11),hf:30,vf:34},this.shake=0,this.ratio=Math.min(devicePixelRatio||1,e?1.6:2),this.mode="menu",this.t=0,this.cut=!0,this.calm=!1}async build(t,e,n,i=()=>0){let r=this.st=Hf(this.r,t,this.low);this.game=t,this.S=r.S,await i(),this.F=zf(e,n,this.r);let a=l=>{let c=this.F.make({...l,dig:Of(l.name)},!this.low);return this.S.add(c.g),c.g.visible=!1,c};this.taker=Wf.taker.map(a),await i(),this.keeper=Wf.keeper.map(a),this.map=this.F.mapFor(t.kicker.names),this.ball=Gf(),this.S.add(this.ball),await i(),this.crowd=Vf(this.S,this.r,this.F,new ir(t.kicker.m,new Ui),this.low),await i();let o=new Re;o.setAttribute("position",new ye(new Float32Array(120),3)),this.guide=new Ki(o,new Ci({color:"#ffffff",size:5,sizeAttenuation:!1,transparent:!0,opacity:.75,depthWrite:!1,fog:!1})),this.guide.frustumCulled=!1,this.guide.visible=!1,this.guide.renderOrder=6,this.S.add(this.guide),this.k=new Float32Array(154),this.g=new Float32Array(154),this.mix(t.pose[0][0],t.pose[0][1],1,this.k),this.mix(t.pose[1][0],t.pose[1][1],1,this.g),this.dress(),this.size(),this.r.compileAsync&&await this.r.compileAsync(this.S,this.cam)}dress(){this.taker.forEach((t,e)=>{t.g.visible=e===this.game.side}),this.keeper.forEach((t,e)=>{t.g.visible=e!==this.game.side})}size(){let t=innerWidth,e=innerHeight;this.r.setPixelRatio(this.ratio),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cut=!0}mix(t,e,n,i){for(let r=0;r<154;r+=7){for(let l=0;l<3;l++)i[r+l]=t[r+l]+(e[r+l]-t[r+l])*n;let a=t[r+3]*e[r+3]+t[r+4]*e[r+4]+t[r+5]*e[r+5]+t[r+6]*e[r+6]<0?-1:1,o=0;for(let l=3;l<7;l++)i[r+l]=t[r+l]+(e[r+l]*a-t[r+l])*n,o+=i[r+l]*i[r+l];o=1/Math.sqrt(o);for(let l=3;l<7;l++)i[r+l]*=o}}project(t,e,n=on){let i=this.pv||(this.pv=ar(0,0,0));return i.set(t,e,n).project(this.cam),{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}}pick(t,e,n=on){let i=this.pv||(this.pv=ar(0,0,0));i.set(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(this.cam).sub(this.cam.position);let r=(n-this.cam.position.z)/i.z;return{x:this.cam.position.x+i.x*r,y:this.cam.position.y+i.y*r,ok:r>0}}line(t){if(this.guide.visible=!!t,!t)return;let e=rl(t.x,Math.max(.11,t.y),13.5+15.5*t.power,t.curl,t.chip),n=this.gb||(this.gb=new Ui),i=this.guide.geometry.attributes.position;n.reset(),n.strike(e.v,e.w),n.goal=n.wide=!0;let r=0,a=e.t*.72/26;for(let o=0;o<26;o++){let l=Math.ceil(a*120);for(let c=0;c<l;c++)n.sub(a/l);if(n.p.z>on-.6)break;i.setXYZ(r++,n.p.x,n.p.y,n.p.z)}i.needsUpdate=!0,this.guide.geometry.setDrawRange(0,r)}shot(t,e){let n=this.want,i=this.cam.aspect>1,r=(a,o,l,c,h,u,f,d)=>{n.p.set(a,o,l),n.a.set(c,h,u),n.vf=f,n.hf=d};if(t==="menu"){let a=this.t*.05;r(2.75+Math.sin(a)*.5,1.1,-6.9+Math.cos(a)*.3,i?3:.95,i?1.22:1,4,36,30)}else t==="shoot"?i?r(-.55,1.72,-9.3,.1,1.12,11,25,30):r(.42,2,-13.2,.16,.6,11,34,23):t==="keep"?i?r(0,4.15,17.3,0,.95,6.4,40,62):r(0,5.1,18.7,0,-.35,7.4,50,47):t==="joy"?r(e.kx-1.5,1.35,e.kz+4.3,e.kx,1.2,e.kz,34,24):t==="hero"&&r(e.gx+1.3,1.3,e.gz-4.4,e.gx,1.1,e.gz,34,24);return n}place(t,e=5){let n=this.want,i=this.cam,r=this.cut?1:1-Math.exp(-e*t);this.eye.lerp(n.p,r),this.aim.lerp(n.a,r);let a=2*Math.atan(Math.tan(n.hf*Math.PI/360)/i.aspect)*180/Math.PI,o=Math.max(n.vf,a);this.f=this.cut||!this.f?o:Jn(this.f,o,r),i.position.copy(this.eye),this.shake>.001&&!this.calm&&(this.shake*=Math.exp(-7*t),i.position.x+=Math.sin(this.t*71)*this.shake*.03,i.position.y+=Math.sin(this.t*53)*this.shake*.03),i.fov=mi(this.f,8,88),i.updateProjectionMatrix(),i.lookAt(this.aim),i.updateMatrixWorld(),this.cut=!1}to(t){this.mode!==t&&(this.mode=t,this.cut=!0)}replay(){let t=this.game,e=t.result,n=t.contact,i=Math.min(t.tape.end,e.at+(e.kind==="goal"?.75:.65)),r=e.at-n,a=e.kind==="goal",o=Math.sign(e.x)||1,l={from:Math.max(t.tape.start,n-.62),to:n+Math.min(.16,r*.4),kind:"boot"},c={from:Math.max(n-.05,e.at-.8),to:i,kind:a&&Math.abs(e.x)<3?"net":"side",sx:o};return this.re={cuts:[l,c],i:0,t:l.from,done:!1},this.cut=!0,this.re}replayStep(t){let e=this.re,n=this.game;if(!e||e.done)return!1;let i=e.cuts[e.i],r=e.i===0?Math.abs(e.t-n.contact):Math.abs(e.t-(n.result.kind==="goal"?n.result.at:n.result.at-.12)),a=e.i===0?Jn(.12,.42,hs(.03,.26,r)):Jn(.2,.5,hs(.08,.4,r));if(e.t+=t*a,e.t>=i.to){if(e.i++,e.i>=e.cuts.length)return e.done=!0,!1;e.t=e.cuts[e.i].from,this.cut=!0}let o=e.cuts[e.i],l=n.tape.at(e.t),c=l.u,h=l.a.b,u=l.b.b,f=this.want;this.mix(l.a.k,l.b.k,c,this.k),this.mix(l.a.g,l.b.g,c,this.g),this.ball.position.set(Jn(h[0],u[0],c),Jn(h[1],u[1],c),Jn(h[2],u[2],c)),this.ball.quaternion.set(h[3],h[4],h[5],h[6]).slerp(this.tq||(this.tq=new zt),0).slerp(this.tq.set(u[3],u[4],u[5],u[6]),c);let d=l.a.n;this.st.net.sync(d||n.net.rest,!!d),d||this.st.net.still();let g=this.ball.position,x=(e.t-o.from)/(o.to-o.from),m=this.cam.aspect<1;if(o.kind==="boot")f.p.set(-2.95+x*.3,.46,-.3-x*.2),f.a.set(Jn(.32,.12,hs(.1,.7,x)),Jn(.84,.62,hs(.1,.75,x)),Jn(-.75,.05,hs(.1,.8,x))),f.vf=38,f.hf=m?46:42,m&&(f.p.x-=.7);else if(o.kind==="net")f.p.set(mi(g.x*.2,-1,1),1.3,17),f.a.set(mi(g.x,-3.4,3.4)*.45,mi(g.y,.4,2.1)*.35+.65,9.5),f.vf=36,f.hf=m?44:56;else{f.p.set(o.sx*6.6,1.5,7.1);let p=this.g[0];f.a.set(Jn(p,mi(g.x,-5,5),.4),.95,10.4),f.vf=34,f.hf=m?34:44}return this.place(t,7),!0}draw(t,e){let n=this.game;this.t+=t,Bn.time.value=this.t;let i=this.mode==="replay"&&this.replayStep(t);if(!i){this.mix(n.pose[0][0],n.pose[0][1],e,this.k),this.mix(n.pose[1][0],n.pose[1][1],e,this.g),this.ball.position.copy(n.b0).lerp(n.ball.p,e),this.ball.quaternion.copy(n.q0).slerp(n.ball.q,e),this.st.net.sync(n.net.p,n.net.awake>0);let p=this.mode,y=this.shot(p==="replay"?"shoot":p,{kx:this.k[0],kz:this.k[2],gx:this.g[0],gz:this.g[2]});if(p==="shoot"&&n.phase!=="ready"){let w=hs(.1,1.2,n.contact!==null?9:n.clock);y.p.x-=w*(this.cam.aspect>1?1.15:2.3),y.p.y+=w*.35}if(p==="shoot"&&n.contact!==null){let w=hs(0,.6,n.clock-n.contact);y.a.x+=mi(this.ball.position.x,-5,5)*.16*w,y.p.z+=w*.7}p==="keep"&&n.contact!==null&&(y.a.x+=mi(this.ball.position.x,-4,4)*.1),this.place(t,p==="menu"?9:4)}let r=this.ball.position,a=this.taker[n.side],o=this.keeper[1-n.side];a.pose(this.k,this.map),o.pose(this.g,this.map),o.grip?.(n.ball.held&&!i);let l=Bn.feet.value,c=this.ix||(this.ix=["ball_l","ball_r"].map(p=>n.kicker.names.indexOf(p)*7)),h=this.k,u=this.g;c.forEach((p,y)=>{l[y].set(h[p],h[p+1],h[p+2]-.02,0),l[y+2].set(u[p],u[p+1],u[p+2],0)}),Bn.ballS.value.set(r.x,r.y,r.z,0);let f=u[1]<.55;Bn.bodyS.value.set(u[0],f?u[1]:9,u[2],0);let d=this.cam.position.z>13;this.crowd.end.visible=!(d&&this.mode!=="shoot"),this.st.boards.end.visible=this.cam.position.z<17.4,this.st.net.fade.value=d?.26:1,Bn.focus.value.set(this.mode==="keep"?0:mi(this.aim.x*.3,-1,1),this.cam.position.z>5?i?9.8:9.4:-.6);let g=this.mode==="keep"||i&&this.re.i>0,x=g?0:.6,m=g?9.6:this.mode==="shoot"?3.6:-.8;this.st.frame(x,m,this.mode==="shoot"&&!i?9:g?5.6:4.6),this.r.render(this.S,this.cam)}};var Kn=(s,t,e)=>s<t?t:s>e?e:s,u_=s=>s<1?s:1,f_=1.05,_l=class{constructor({canvas:t,view:e,game:n,can:i,on:r}){Object.assign(this,{canvas:t,view:e,game:n,can:i,on:r}),this.keys=new Set,this.reset();let a=(o,l,c,h)=>o.addEventListener(l,c,h);a(t,"pointerdown",o=>this.down(o)),a(t,"pointermove",o=>this.move(o)),a(t,"pointerup",o=>this.up(o)),a(t,"pointercancel",o=>this.cancel(o)),a(t,"contextmenu",o=>o.preventDefault()),a(window,"keydown",o=>this.key(o,!0)),a(window,"keyup",o=>this.key(o,!1)),a(window,"blur",()=>{this.keys.clear(),this.drop()})}reset(){this.x=0,this.y=1.05,this.curl=0,this.power=0,this.charge=null,this.chip=!1,this.drag=null,this.swipe=null,this.dir=null}drop(){this.charge=null,this.power=0,this.drag=null,this.swipe=null}get shooting(){return this.can()&&this.game.mine&&this.game.phase==="ready"}get keeping(){return this.can()&&!this.game.mine}aim(t,e){this.x=Kn(t,-4.5,4.5),this.y=Kn(e,.13,3.1)}begin(t,e=0,n=!1){return!this.shooting||this.charge?!1:(this.charge={by:t,t:0,sx:e,chip:n},this.power=0,!0)}bend(t){this.curl=Kn(t/Math.max(90,Math.min(innerWidth,innerHeight)*.22),-1,1),Math.abs(this.curl)<.12&&(this.curl=0)}release(t){let e=this.charge;!e||e.by!==t||(this.charge=null,this.shooting&&(this.on.shoot({x:this.x,y:this.y,power:this.power,curl:this.curl,chip:this.chip||e.chip||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}),this.power=0))}down(t){if(this.on.wake(),this.on.tap())return;try{this.canvas.setPointerCapture(t.pointerId)}catch{}let e=t.pointerType==="mouse";if(this.shooting)if(e){if(t.button>2||t.button===1)return;let n=this.view.pick(t.clientX,t.clientY);this.charge||this.aim(n.x,n.y),this.begin("mouse",t.clientX,t.button===2)}else this.drag||(this.drag={id:t.pointerId,x:t.clientX,y:t.clientY,ax:this.x,ay:this.y,far:0});else this.keeping&&!this.swipe&&(this.swipe={id:t.pointerId,x:t.clientX,y:t.clientY,t:performance.now(),mouse:e})}move(t){if(this.shooting){if(t.pointerType==="mouse"){if(this.charge?.by==="mouse")this.bend(t.clientX-this.charge.sx);else if(!this.charge){let e=this.view.pick(t.clientX,t.clientY);e.ok&&this.aim(e.x,e.y)}}else if(this.drag?.id===t.pointerId){let e=this.drag,n=this.view.pick(e.x,e.y),i=this.view.pick(t.clientX,t.clientY);e.far=Math.max(e.far,Math.hypot(t.clientX-e.x,t.clientY-e.y)),e.far>6&&this.aim(e.ax+(i.x-n.x)*1.15,e.ay+(i.y-n.y)*1.15)}}else if(this.swipe?.id===t.pointerId){let e=this.swipe,n=t.clientX-e.x,i=t.clientY-e.y,r=Math.hypot(n,i);(r>this.span*.5||r>26&&performance.now()-e.t>110)&&this.flick(n,i,Math.max(.05,(performance.now()-e.t)/1e3))}}up(t){if(t.pointerType==="mouse"&&this.release("mouse"),this.drag?.id===t.pointerId){let e=this.drag;if(this.drag=null,e.far<=6&&this.shooting){let n=this.view.pick(t.clientX,t.clientY);n.ok&&this.aim(n.x,n.y)}}if(this.swipe?.id===t.pointerId){let e=this.swipe,n=t.clientX-e.x,i=t.clientY-e.y;if(Math.hypot(n,i)>14)this.flick(n,i,Math.max(.05,(performance.now()-e.t)/1e3));else{this.swipe=null;let r=this.view.pick(t.clientX,t.clientY,rr);this.dive(r.x,r.y)}}}cancel(t){this.charge?.by==="mouse"&&t.pointerType==="mouse"&&(this.charge=null,this.power=0),this.drag?.id===t.pointerId&&(this.drag=null),this.swipe?.id===t.pointerId&&(this.swipe=null)}get span(){return Kn(Math.min(innerWidth,innerHeight)*.3,90,230)}flick(t,e,n){this.swipe=null;let i=Math.hypot(t,e)||1,r=Math.max(Kn(i/this.span,0,1),Kn(i/n/900,0,1)),a=t/i,o=-e/i;if(Math.abs(a)<.3)return this.dive(a*1.2,o>0?1.2+r*1.1:.2);this.dive(Math.sign(a)*(1.2+2.1*r)*Math.min(1,Math.abs(a)*1.25),Kn(.5+o*2.1,.18,2.3))}dive(t,e){this.keeping&&this.on.dive(Kn(t,-3.35,3.35),Kn(e,.15,2.35))}key(t,e){let n=t.code;if(t.ctrlKey||t.metaKey||t.altKey)return;let i=/^(BUTTON|A|INPUT|SELECT|LABEL)$/.test(document.activeElement?.tagName)&&document.activeElement!==this.canvas;if(e&&t.repeat){this.can()&&/^(Arrow|Space)/.test(n)&&t.preventDefault();return}if(e&&(n==="Escape"||n==="KeyP")){this.on.pause();return}if(e&&n==="KeyM"){this.on.mute();return}if(!this.on.live()){e&&this.on.over?.()&&n==="KeyR"&&this.on.again();return}if(!(e&&i&&/^(Enter|Tab)$/.test(n))){if(/^(Arrow|Space)/.test(n)&&t.preventDefault(),e){if(this.on.wake(),/^(Space|Enter|Arrow|Key)/.test(n)&&this.on.tap())return;this.keys.add(n)}else this.keys.delete(n);(n==="Space"||n==="Enter")&&(e?this.shooting?this.begin("key"):this.keeping&&this.dive(0,1):this.release("key")),e&&n==="KeyC"&&this.shooting&&(this.chip=!this.chip,this.on.chip(this.chip)),e&&this.keeping&&/^(Arrow(Left|Right|Up|Down)|Key[ADWS])$/.test(n)&&!this.dir&&(this.dir={t:0})}}held(...t){return t.some(e=>this.keys.has(e))}frame(t){if(this.charge&&(this.shooting?(this.charge.t+=t,this.power=u_(this.charge.t/f_)):this.drop()),this.shooting){let e=this.held("ArrowRight","KeyD")-this.held("ArrowLeft","KeyA"),n=this.held("ArrowUp","KeyW")-this.held("ArrowDown","KeyS");this.kx=e?Math.min(1,(this.kx||.25)+t*2.2):0,this.ky=n?Math.min(1,(this.ky||.25)+t*2.2):0,(e||n)&&this.aim(this.x-e*t*4.2*this.kx,this.y+n*t*2.6*this.ky);let i=this.held("KeyE")-this.held("KeyQ");i&&(this.curl=Kn(this.curl+i*t*1.8,-1,1))}if(this.dir&&this.keeping)if(this.dir.t+=t,this.dir.t>.045){let e=this.held("ArrowRight","KeyD")-this.held("ArrowLeft","KeyA")||this.dir.h||0,n=this.held("ArrowUp","KeyW")-this.held("ArrowDown","KeyS");this.dir=null,this.dive(e*2.6,n>0?1.85:n<0?.2:.85)}else{let e=this.held("ArrowRight","KeyD")-this.held("ArrowLeft","KeyA");e&&(this.dir.h=e)}else this.dir=null}};var yl=class{constructor(){this.on=!0,this.ctx=null,this.mood=.1}wake(){if(this.ctx){this.ctx.state==="suspended"&&!this.idle&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.on?.8:0;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,this.out.connect(n).connect(e.destination);let i=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;this.noise=i,setTimeout(()=>this.crowd(),30)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?.8:0,this.ctx.currentTime,.05)}hush(t){this.idle=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}voices(t,e,n,i,r,a,o){let c=Math.floor(t*22050),h=this.ctx.createBuffer(2,c,22050),u=[new Float32Array(c),new Float32Array(c)];for(let d=0;d<e;d++){let g=n*Math.pow(i/n,Math.random()),x=Math.random()*6.28,m=(o?1.4:.35)+Math.random()*(o?2.6:.5),p=Math.random(),y=Math.sqrt(1-p)/e*3.2,w=Math.sqrt(p)/e*3.2,b=Math.random(),A=r.map(()=>[0,0]),v=r.map(([S,_,E])=>{let D=S*(.88+Math.random()*.24),U=Math.exp(-Math.PI*_/22050);return[2*U*Math.cos(6.2832*D/22050),-U*U,E*(1-U)]}),R=Math.round(m*t)||1,L=Math.round(t*(.3+Math.random()))||1;for(let S=0;S<c;S++){let _=S/c*6.2832,E=g*(1+.05*Math.sin(_*L+x)+.012*Math.sin(_*R*5));b+=E/22050,b-=Math.floor(b);let D=Math.max(0,o?Math.sin(_*R+x):.75+.25*Math.sin(_*R+x)),U=((b<.12?1-b*16:-.02)+(Math.random()-.5)*a)*D,z=0;for(let O=0;O<r.length;O++){let N=v[O],X=A[O],H=N[0]*X[0]+N[1]*X[1]+U;X[1]=X[0],X[0]=H,z+=H*N[2]}u[0][S]+=z*y,u[1][S]+=z*w}}let f=Math.floor(22050*.25);for(let d=0;d<2;d++){let g=u[d];for(let p=0;p<f;p++){let y=p/f;g[c-f+p]=g[c-f+p]*(1-y)+g[p]*y}let x=0;for(let p of g)x=Math.max(x,Math.abs(p));let m=h.getChannelData(d);for(let p=0;p<c;p++)m[p]=g[p]/(x||1)*.9}return h.loopFrom=.25,h}loop(t,e){let n=this.ctx,i=n.createBufferSource(),r=n.createGain();return i.buffer=t,i.loop=!0,i.loopStart=t.loopFrom||0,i.loopEnd=t.duration,r.gain.value=e,i.connect(r).connect(this.out),i.start(),{s:i,v:r}}crowd(){let t=[[720,110,1],[1150,130,.6],[2600,240,.18]],e=[[430,90,1],[1500,160,.35],[2400,240,.16]],n=[[380,80,1],[760,110,.7],[2400,260,.08]];this.murmur=this.loop(this.voices(6,34,95,260,e,.6,!0),.1),setTimeout(()=>{this.ohB=this.voices(2.4,26,140,330,n,.5,!1),this.roar=this.loop(this.voices(4,36,190,460,t,1.1,!1),0)},40);let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=620,i.Q.value=.5;let r=this.ctx.createBufferSource(),a=this.ctx.createGain();r.buffer=this.noise,r.loop=!0,a.gain.value=.02,r.connect(i).connect(a).connect(this.out),r.start(),this.air=a}frame(t){if(!this.murmur)return;let e=this.ctx.currentTime,n=Math.max(...t);this.murmur.v.gain.setTargetAtTime(.09+n*.12,e,.5),this.air.gain.setTargetAtTime(.015+n*.05,e,.4),this.roar?.v.gain.setTargetAtTime(Math.pow(Math.max(0,n-.12),1.4)*.6,e,n>(this.m0||0)?.12:.9),this.m0=n,n>.3&&e>(this.clap||0)&&(this.clap=e+.03+Math.random()*.06,this.hiss(.012,1300+Math.random()*900,1.2,.05*n))}env(t,e,n,i){let r=this.ctx.currentTime;return t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),r+e),t.gain.exponentialRampToValueAtTime(1e-4,r+e+i),r+e+i}hiss(t,e,n,i,r="bandpass",a){let o=this.ctx,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain();l.buffer=this.noise,c.type=r,c.frequency.value=e,a&&c.frequency.exponentialRampToValueAtTime(a,o.currentTime+t),c.Q.value=n;let u=this.env(h,.002,i,t);l.connect(c).connect(h).connect(this.out),l.start(0,Math.random()*1.5),l.stop(u+.02)}tone(t,e,n,i,r="sine",a=.002){let o=this.ctx,l=o.createOscillator(),c=o.createGain();l.type=r,l.frequency.setValueAtTime(t,o.currentTime),l.frequency.exponentialRampToValueAtTime(e,o.currentTime+n);let h=this.env(c,a,i,n);l.connect(c).connect(this.out),l.start(),l.stop(h+.02)}whistle(t=1,e=!1){let n=this.ctx,i=e?.75:.32;for(let r=0;r<t;r++){let a=n.currentTime+r*(i+.14),o=e&&r===t-1?i*1.5:i,l=n.createGain(),c=n.createGain(),h=n.createOscillator(),u=n.createGain();h.type="triangle",h.frequency.value=38,u.gain.value=.45,c.gain.value=.6,h.connect(u).connect(c.gain);for(let f of[2870,3110]){let d=n.createOscillator();d.type="sine",d.frequency.setValueAtTime(f*.94,a),d.frequency.linearRampToValueAtTime(f,a+.03),d.connect(c),d.start(a),d.stop(a+o+.05)}l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.085,a+.015),l.gain.setValueAtTime(.085,a+o-.04),l.gain.linearRampToValueAtTime(0,a+o),c.connect(l).connect(this.out),h.start(a),h.stop(a+o+.05)}}ooh(t=.5){if(!this.ohB)return;let e=this.ctx,n=e.createBufferSource(),i=e.createGain();n.buffer=this.ohB,n.playbackRate.setValueAtTime(1.12,e.currentTime),n.playbackRate.linearRampToValueAtTime(.84,e.currentTime+1.5);let r=this.env(i,.12,t,1.6);n.connect(i).connect(this.out),n.start(),n.stop(r)}play(t,e){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let n=e;switch(t.type){case"kick":{let i=Math.min(1,(t.v||12)/28);this.tone(150+i*60,52,.1,(.25+i*.5)*n,"sine"),this.hiss(.03,1100+i*1300,.8,(.08+i*.22)*n);break}case"touch":case"trap":this.tone(170,80,.05,.12*n),this.hiss(.02,900,1,.05*n);break;case"head":this.tone(260,130,.06,.25*n);break;case"step":n>.6&&this.hiss(.035,420,.7,.018*n,"lowpass");break;case"bounce":this.tone(120,60,.07,Math.min(.3,Math.abs(t.e?.v||3)*.04)*n);break;case"post":for(let[i,r]of[[640,.3],[1430,.18],[2380,.1]])this.tone(i,i*.98,.7,r*n);this.ooh(.5);break;case"net":this.hiss(.4,3400,.5,.2,"bandpass",900);break;case"save":this.hiss(.05,700,.8,.25*n),this.ooh(.45);break;case"tackle":case"body":case"thud":this.tone(110,48,.1,.22*n),this.hiss(.09,500,.6,.08*n);break;case"wide":this.ooh(.55);break;case"whistle":if(t.why==="throw")break;this.whistle(t.why==="full"?3:t.why==="half"?2:1,t.long||t.why==="pen");break;case"penalty":t.ok||this.ooh(.6);break}}};var ve=s=>document.querySelector(s),d_=new URL("assets/",document.baseURI),p_="?v=1",ah=["Harbour Town","Cedar Park"],m_=["HAR","CED"],cr=matchMedia("(pointer: coarse)").matches,g_=matchMedia("(prefers-reduced-motion: reduce)").matches,Zf="penalty-final-kick",ia=(()=>{try{return JSON.parse(localStorage.getItem(Zf))||{}}catch{return{}}})(),Be={level:Qc[ia.level]?ia.level:"regular",sound:ia.sound!==!1,replay:ia.replay!==!1,seen:ia.seen||0},bl=()=>{try{localStorage.setItem(Zf,JSON.stringify(Be))}catch{}},$f=document.body,Mn=(s,t)=>{$f.dataset[s]=t},Ft={board:ve("#board"),call:ve("#call"),hint:ve("#hint"),aim:ve("#aim"),ring:ve("#aim .fill"),bend:ve("#aim .bend"),chip:ve("#chip"),kick:ve("#kick"),start:ve("#start"),load:ve("#load"),bar:ve("#load i"),say:ve("#say"),sound:ve("#sound"),end:ve("#end")},eh=ve("#pitch"),x_=cr||(navigator.hardwareConcurrency||8)<=4,Gt,ne,ge,be=new yl,re="load",gi=!1,or=0,oh=0,sa=[.1,.1],Oi=[.1,.1],Jf=0;var nh=0,vl=0,ih=0;be.on=Be.sound;Mn("state",re);Mn("touch",cr);var qf=0,ra=s=>{qf+=s,Ft.bar.style.transform=`scaleX(${Math.min(1,qf)})`},sh=()=>new Promise(s=>{let t=new MessageChannel;t.port1.onmessage=s,t.port2.postMessage(0)});async function Ml(s,t,e){let n;for(let r=0;;r++)try{if(n=await fetch(new URL(s+p_,d_)),!n.ok)throw new Error(s+" "+n.status);break}catch(a){if(r>1)throw a;await new Promise(o=>setTimeout(o,400*(r+1)))}let i=await e(n);return ra(t),i}var rh=s=>s.blob().then(t=>createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(t=>{let e=new qe(t);return e.flipY=!1,e.needsUpdate=!0,e});async function __(){try{let s=document.fonts.load("800 40px Terrace","AZ09").catch(()=>{}),[t,e,n,i]=await Promise.all([Ml("players.bin",.3,a=>a.arrayBuffer()),Ml("skin.webp",.12,rh),Ml("cloth.webp",.08,rh),Ml("hair.webp",.12,rh),s]),r=_f(await xf(t));ra(.08),await sh(),Gt=new ml(yf(r),{level:Be.level}),ra(.05),await sh(),ne=new xl(eh,x_),ne.calm=g_,await ne.build(Gt,r,{skin:e,cloth:n,hair:i},()=>(ra(.05),sh())),Gt.events.length=0,ge=new _l({canvas:eh,view:ne,game:Gt,can:()=>re==="play"&&!gi,on:{wake:()=>be.wake(),tap:nd,shoot:y_,dive:v_,pause:()=>Sl(),mute:ed,live:()=>re==="play"||re==="replay",over:()=>re==="over",again:jf,chip:uh}}),eh.addEventListener("webglcontextlost",a=>{a.preventDefault(),Xf("The picture was interrupted.")}),ne.draw(0,1),ra(1),re="menu",Mn("state",re),Ft.start.disabled=!1,Ft.start.textContent="Kick off",Ft.load.hidden=!0,cr||Ft.start.focus({preventScroll:!0}),requestAnimationFrame(id),globalThis.penalty={game:Gt,view:ne,input:ge,opt:Be,sound:be,ready:Math.round(performance.now()),get state(){return re}}}catch(s){console.error(s),Xf(s.name==="Error"&&/WebGL/.test(s.message)?"This browser cannot draw 3D pictures.":"The ground did not load.")}}function Xf(s){re="fail",Mn("state",re),Ft.load.hidden=!1,ve("#load span").textContent=s,Ft.start.disabled=!1,Ft.start.textContent="Try again",Ft.start.onclick=()=>location.reload()}var Kf=s=>{Ft.say.textContent=s},lh=0;function Yf(s,t="",e="",n=1.9){Ft.call.className="",Ft.call.offsetWidth,Ft.call.innerHTML="";let i=document.createElement("b"),r=document.createElement("span");i.textContent=s,r.textContent=t,Ft.call.append(i,r),Ft.call.className="on "+e,lh=n,Kf(`${s}. ${t}`)}var lr=s=>{Ft.hint.textContent!==s&&(Ft.hint.textContent=s)};function ch(){let s=Gt.match,t=re!=="menu"&&s.winner===null;[0,1].forEach(e=>{let n=Ft.board.children[e],i=s.kicks[e],r=Math.max(0,Math.max(s.kicks[0].length,s.kicks[1].length+(s.turn===1&&s.kicks[0].length>s.kicks[1].length?1:0),5)-5);n.classList.toggle("turn",t&&s.turn===e),n.querySelector("strong").textContent=s.score[e],n.querySelector("i").innerHTML=[0,1,2,3,4].map(a=>{let o=i[r+a];return`<u class="${o===void 0?t&&s.turn===e&&r+a===i.length?"now":"":o?"in":"out"}"></u>`}).join(""),n.setAttribute("aria-label",`${ah[e]} ${s.score[e]}, ${i.length} taken`)})}var uh=s=>{Ft.chip.setAttribute("aria-pressed",s)};function Qf(s){be.wake(),Gt.level=Be.level,Gt.events.length=0,Gt.start(s),re="play",Mn("state",re),gi=!1,document.activeElement?.blur&&document.activeElement.blur(),Ft.end.hidden=!0,Oi=[.12,.12]}function jf(){re==="over"&&(Gt.level=Be.level,Qf(1-Gt.first))}function td(){re="menu",gi=!1,Mn("paused",!1),Mn("state",re),Ft.end.hidden=!0,Gt.start(0),Gt.events.length=0,ne.dress(),ne.to("menu"),ne.cut=!0,Ft.aim.hidden=!0,ne.line(null),Oi=[.1,.1]}function Sl(s=!gi){re!=="play"&&re!=="replay"&&!gi||(gi=s,Mn("paused",s),ge.drop(),be.hush(s),s?ve("#resume").focus({preventScroll:!0}):document.activeElement?.blur?.())}function ed(){Be.sound=!Be.sound,be.set(Be.sound),Ft.sound.setAttribute("aria-pressed",Be.sound),bl()}function nd(){return re==="replay"?(performance.now()>Jf&&fh(),!0):re!=="play"||gi}function y_(s){Gt.shoot(s)&&(Ft.aim.hidden=!0,ne.line(null),lr(""))}function v_(s,t){if(Gt.phase==="ready"){lr("Wait for the run-up");return}Gt.dive(s,t)&&lr("")}function fh(){if(re="play",Mn("state",re),Gt.next(),Gt.phase!=="over")return;let s=Gt.match.winner,t=Gt.result,[e,n]=Gt.match.score;re="over",Mn("state",re),ne.to(t.scored?"joy":"hero"),ne.cut=!0,Be.seen++,bl(),ve("#end small").textContent=Gt.match.sudden&&Gt.match.kicks[0].length>5?"Sudden death":"Full time",ve("#end h2").textContent=s===0?"You win":"You lose",ve("#end p").textContent=`${ah[0]} ${e} \u2013 ${n} ${ah[1]}`,Ft.end.hidden=!1,ch(),Kf(`${s===0?"You win":"You lose"}, ${e} to ${n}`),be.ctx&&be.on&&be.whistle(3),cr||ve("#again").focus({preventScroll:!0})}var M_=()=>Gt.mine?cr?"Drag to aim. Hold Shoot for power, slide it sideways to curve.":"Aim with the mouse. Hold for power, pull sideways to curve, let go.":cr?"Swipe the way you want to dive as the boot meets the ball.":"Click a spot to dive, or use the arrow keys, as the boot meets the ball.";function b_(){for(let s of Gt.events){let e={...s};if(s.type==="stage"){ne.dress(),ne.to(Gt.mine?"shoot":"keep"),ne.cut=!0,ge.reset(),uh(!1),ch();let n=Gt.match,i=n.stakes,r=n.kicks[Gt.side].length;lr(r<1||!Be.seen&&r<2?M_():""),Mn("turn",Gt.mine?"shoot":"keep");let a=i.win?Gt.mine?"Score to win":"Save it or they win":i.lose?Gt.mine?"Miss and it is over":"Save it to win":n.sudden?"Sudden death":`Kick ${r+1} of 5`;Yf(Gt.mine?"Your kick":"In goal",a,"soft",1.5),Oi=i.win||i.lose?[.2,.2]:[.11,.11],be.ctx&&be.on&&be.whistle(1)}else if(s.type==="kick")be.play({type:"kick",v:s.speed},1),ne.shake=s.power*.5;else if(s.type==="step")be.play({type:"step"},.9);else if(s.type==="bounce")be.play({type:"bounce",e:{v:s.e}},.9);else if(s.type==="post")be.play({type:"post"},1),ne.shake=1;else if(s.type==="net")be.play({type:"net"},1);else if(s.type==="save"||s.type==="catch")be.play({type:"save"},1),ne.shake=.7;else if(s.type==="land")be.play({type:"body"},.8);else if(s.type==="result"){lr("");let n=s.scored===(s.side===0),i={goal:"Goal",save:"Saved",post:"Off the woodwork",wide:s.y>2.4?"Over the bar":"Wide"}[s.kind],r=ne[s.kind==="save"?"keeper":"taker"][s.kind==="save"?1-s.side:s.side].look;Yf(i,`${r.name}, ${m_[s.kind==="save"?1-s.side:s.side]}`,n?"good":"bad",2.2),ch(),Oi=s.scored===(s.side===0)?[.95,.05]:[.04,.8],s.kind==="wide"&&be.play({type:"wide"},1)}else s.type==="done"&&(Be.replay?(re="replay",Mn("state",re),ne.mode="replay",ne.replay(),Jf=performance.now()+180,lr(""),Ft.call.className=""):fh())}Gt.events.length=0}function id(s){requestAnimationFrame(id);let t=Math.min(.25,(s-oh)/1e3||0),e=Math.min(t,.1);if(oh=s,document.hidden)return;if(gi){ne.draw(0,1);return}if(re==="replay")ne.re.done&&fh();else{let i=re==="play"&&!Gt.mine&&(Gt.phase==="run"||Gt.phase==="live")?Gt.L.slow:1;ge&&ge.frame(e),re==="menu"&&Gt.phase!=="ready"&&td(),or+=e*i;let r=0;for(;or>=cs&&r++<16&&((re!=="menu"||Gt.t<1e3)&&Gt.step(),or-=cs,b_(),re!=="replay"););or>cs&&(or=0)}sa=sa.map((i,r)=>i+(Oi[r]-i)*Math.min(1,e*(Oi[r]>i?5:.8))),Gt.phase==="run"&&(Oi=Oi.map(i=>Math.max(i,.22))),ne.crowd.mood.set(sa[0],sa[1]),be.frame?.(sa),lh>0&&(lh-=e)<=0&&(Ft.call.className=""),ne.draw(e,or/cs);let n=ge.shooting;if(Ft.aim.hidden=!n,$f.dataset.aim!==String(n)&&Mn("aim",n),n){let i=ne.project(ge.x,ge.y);Ft.aim.style.transform=`translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px)`,Ft.ring.style.strokeDashoffset=100-ge.power*100,Ft.aim.classList.toggle("hot",ge.power>.9),Ft.aim.classList.toggle("chip",ge.chip),Ft.bend.style.transform=`scaleX(${ge.curl.toFixed(2)})`,Ft.aim.classList.toggle("charging",!!ge.charge),ne.line({x:ge.x,y:ge.y,power:ge.charge?ge.power:.6,curl:ge.curl,chip:ge.chip})}else ne.line(null);S_(t)}function S_(s){if(s>.2||(vl++,ih+=s,vl<50))return;let t=ih/vl*1e3;vl=0,ih=0,t>21&&ne.ratio>.75?++nh>1&&(ne.ratio=Math.max(.75,ne.ratio*.84),ne.r.setPixelRatio(ne.ratio),ne.size(),nh=0):nh=0}document.querySelectorAll("input[name=level]").forEach(s=>{s.checked=s.value===Be.level,s.onchange=()=>{Be.level=s.value,bl(),document.querySelectorAll("input[name=level]").forEach(t=>{t.checked=t.value===Be.level})}});Ft.start.onclick=()=>re==="menu"&&Qf(0);ve("#again").onclick=jf;ve("#leave").onclick=ve("#quit").onclick=()=>{be.hush(!1),td()};ve("#pause").onclick=()=>Sl(!0);ve("#resume").onclick=()=>Sl(!1);Ft.sound.onclick=()=>{be.wake(),ed()};Ft.sound.setAttribute("aria-pressed",Be.sound);var hh=ve("#replays");hh.checked=Be.replay;hh.onchange=()=>{Be.replay=hh.checked,bl()};Ft.chip.onclick=()=>{ge.chip=!ge.chip,uh(ge.chip)};Ft.kick.addEventListener("pointerdown",s=>{if(s.preventDefault(),be.wake(),!nd()){try{Ft.kick.setPointerCapture(s.pointerId)}catch{}ge.begin("button",s.clientX)&&Ft.kick.classList.add("held")}});Ft.kick.addEventListener("pointermove",s=>{ge?.charge?.by==="button"&&ge.bend(s.clientX-ge.charge.sx)});var w_=()=>{Ft.kick.classList.remove("held"),ge?.release("button")};Ft.kick.addEventListener("pointerup",w_);Ft.kick.addEventListener("pointercancel",()=>{Ft.kick.classList.remove("held"),ge?.drop()});Ft.kick.addEventListener("contextmenu",s=>s.preventDefault());addEventListener("resize",()=>ne?.size());document.addEventListener("visibilitychange",()=>{document.hidden&&(re==="play"||re==="replay")?Sl(!0):document.hidden||(oh=performance.now()),document.hidden?be.hush(!0):gi||be.hush(!1)});__();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
