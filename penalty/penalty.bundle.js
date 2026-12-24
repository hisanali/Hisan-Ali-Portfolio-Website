var lu=0,yc=1,cu=2;var _c=1,lo=2,Jn=3,fi=0,Ze=1,Ne=2,gi=0,ji=1,Zr=2,vc=3,Mc=4,hu=5,Pi=100,uu=101,fu=102,du=103,pu=104,mu=200,gu=201,xu=202,yu=203,Va=204,Ha=205,_u=206,vu=207,Mu=208,bu=209,Su=210,wu=211,Tu=212,Au=213,Eu=214,co=0,ho=1,uo=2,ts=3,fo=4,po=5,mo=6,go=7,xo=0,Cu=1,Ru=2,xi=0,Iu=1,Pu=2,Lu=3,yo=4,Du=5,Uu=6,Fu=7,lc="attached",Nu="detached",bc=300,cs=301,hs=302,_o=303,vo=304,$r=306,Fs=1e3,Ii=1001,Ga=1002,ln=1003,zu=1004;var Jr=1005;var kn=1006,Mo=1007;var Kn=1008;var Hn=1009,Sc=1010,wc=1011,$s=1012,bo=1013,Oi=1014,In=1015,Js=1016,So=1017,wo=1018,Ks=1020,Tc=35902,Ac=35899,Ec=1021,Cc=1022,Mn=1023,Ns=1026,Qs=1027,To=1028,Ao=1029,Rc=1030,Eo=1031;var Co=1033,Kr=33776,Qr=33777,jr=33778,ta=33779,Ro=35840,Io=35841,Po=35842,Lo=35843,Do=36196,Uo=37492,Fo=37496,No=37808,zo=37809,ko=37810,Oo=37811,Bo=37812,Vo=37813,Ho=37814,Go=37815,Wo=37816,qo=37817,Xo=37818,Yo=37819,Zo=37820,$o=37821,Jo=36492,Ko=36494,Qo=36495,jo=36283,tl=36284,el=36285,nl=36286;var Cr=2300,Wa=2301,Ba=2302,cc=2400,hc=2401,uc=2402;var ku=3200,Ou=3201;var il=0,Bu=1,Pn="",rn="srgb",es="srgb-linear",Rr="linear",ge="srgb";var Qi=7680;var fc=519,Vu=512,Hu=513,Gu=514,Ic=515,Wu=516,qu=517,Xu=518,Yu=519,dc=35044,Pc=35048;var Lc="300 es",zn=2e3,Ir=2001;var di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,Ar=Math.PI/180,zs=180/Math.PI;function us(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Dc(s,t){return(s%t+t)%t}function wd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Td(s,t,e){return s!==t?(e-s)/(t-s):0}function Er(s,t,e){return(1-e)*s+e*t}function Ad(s,t,e,n){return Er(s,t,1-Math.exp(-e*n))}function Ed(s,t=1){return t-Math.abs(Dc(s,t*2)-t)}function Cd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Rd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Id(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Pd(s,t){return s+Math.random()*(t-s)}function Ld(s){return s*(.5-Math.random())}function Dd(s){s!==void 0&&(Lh=s);let t=Lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ud(s){return s*Ar}function Fd(s){return s*zs}function Nd(s){return(s&s-1)===0&&s!==0}function zd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Od(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ds(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var sl={DEG2RAD:Ar,RAD2DEG:zs,generateUUID:us,clamp:te,euclideanModulo:Dc,mapLinear:wd,inverseLerp:Td,lerp:Er,damp:Ad,pingpong:Ed,smoothstep:Cd,smootherstep:Rd,randInt:Id,randFloat:Pd,randFloatSpread:Ld,seededRandom:Dd,degToRad:Ud,radToDeg:Fd,isPowerOfTwo:Nd,ceilPowerOfTwo:zd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Od,normalize:sn,denormalize:Ds},Jt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-o,p=l*u+c*d+h*g+f*x,v=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let T=Math.sqrt(w),b=Math.atan2(T,p*v);m=Math.sin(m*b)/T,o=Math.sin(o*b)/T}let M=o*v;if(l=l*m+u*M,c=c*m+d*M,h=h*m+g*M,f=f*m+x*M,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-o*d,t[e+2]=c*g+h*d+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kl.copy(this).projectOnVector(t),this.sub(kl)}reflect(t){return this.sub(kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new C,Dh=new It,qt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],w=i[4],M=i[7],T=i[2],b=i[5],I=i[8];return r[0]=a*x+o*v+l*T,r[3]=a*m+o*w+l*b,r[6]=a*p+o*M+l*I,r[1]=c*x+h*v+f*T,r[4]=c*m+h*w+f*b,r[7]=c*p+h*M+f*I,r[2]=u*x+d*v+g*T,r[5]=u*m+d*w+g*b,r[8]=u*p+d*M+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=e*f+n*u+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new qt;function Uc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zu(){let s=Pr("canvas");return s.style.display="block",s}var Uh={};function ks(s){s in Uh||(Uh[s]=!0,console.warn(s))}function $u(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){let s={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?Rr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[es]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Fh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var oe=Bd();function ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var vs,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Pr("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vd=0,Os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Bl(i[a].image)):r.push(Bl(i[a]))}else r=Bl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hd=0,Vl=new C,$e=class s extends di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ii,i=Ii,r=kn,a=Kn,o=Mn,l=Hn,c=s.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=us(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=bc;$e.DEFAULT_ANISOTROPY=1;var pe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(d+1)/2,T=(p+1)/2,b=(h+u)/4,I=(f+x)/4,D=(g+m)/4;return w>M&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=I/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=D/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=I/r,i=D/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new $e(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Os(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),_a.subVectors(this.max,vr),Ms.subVectors(t.a,vr),bs.subVectors(t.b,vr),Ss.subVectors(t.c,vr),Si.subVectors(bs,Ms),wi.subVectors(Ss,bs),Zi.subVectors(Ms,Ss);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Zi.z,Zi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Zi.z,0,-Zi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Zi.y,Zi.x,0];return!Hl(e,Ms,bs,Ss,_a)||(e=[1,0,0,0,1,0,0,0,1],!Hl(e,Ms,bs,Ss,_a))?!1:(va.crossVectors(Si,wi),e=[va.x,va.y,va.z],Hl(e,Ms,bs,Ss,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new C,new C,new C,new C,new C,new C,new C,new C],Un=new C,ya=new On,Ms=new C,bs=new C,Ss=new C,Si=new C,wi=new C,Zi=new C,vr=new C,_a=new C,va=new C,$i=new C;function Hl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){$i.fromArray(s,r);let o=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gd=new On,Mr=new C,Gl=new C,Bn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Gl)),this.expandByPoint(Mr.copy(t.center).sub(Gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oi=new C,Wl=new C,Ma=new C,Ti=new C,ql=new C,ba=new C,Xl=new C,Bs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wl.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Ti.dot(this.direction),l=-Ti.dot(Ma),c=Ti.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Wl).addScaledVector(Ma,u),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,i,r){ql.subVectors(e,t),ba.subVectors(n,t),Xl.crossVectors(ql,ba);let a=this.direction.dot(Xl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);let l=o*this.direction.dot(ba.crossVectors(Ti,ba));if(l<0)return null;let c=o*this.direction.dot(ql.cross(Ti));if(c<0||l+c>a)return null;let h=-o*Ti.dot(Xl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class s{constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,g,x,m)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,g=o*h,x=o*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,qd)}lookAt(t,e,n){let i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ai.crossVectors(n,xn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ai.crossVectors(n,xn)),Ai.normalize(),Sa.crossVectors(xn,Ai),i[0]=Ai.x,i[4]=Sa.x,i[8]=xn.x,i[1]=Ai.y,i[5]=Sa.y,i[9]=xn.y,i[2]=Ai.z,i[6]=Sa.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],w=n[7],M=n[11],T=n[15],b=i[0],I=i[4],D=i[8],_=i[12],y=i[1],E=i[5],P=i[9],F=i[13],k=i[2],N=i[6],U=i[10],G=i[14],O=i[3],Q=i[7],it=i[11],tt=i[15];return r[0]=a*b+o*y+l*k+c*O,r[4]=a*I+o*E+l*N+c*Q,r[8]=a*D+o*P+l*U+c*it,r[12]=a*_+o*F+l*G+c*tt,r[1]=h*b+f*y+u*k+d*O,r[5]=h*I+f*E+u*N+d*Q,r[9]=h*D+f*P+u*U+d*it,r[13]=h*_+f*F+u*G+d*tt,r[2]=g*b+x*y+m*k+p*O,r[6]=g*I+x*E+m*N+p*Q,r[10]=g*D+x*P+m*U+p*it,r[14]=g*_+x*F+m*G+p*tt,r[3]=v*b+w*y+M*k+T*O,r[7]=v*I+w*E+M*N+T*Q,r[11]=v*D+w*P+M*U+T*it,r[15]=v*_+w*F+M*G+T*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-i*c*f-r*o*u+n*c*u+i*o*d-n*l*d)+x*(+e*l*d-e*c*u+r*a*u-i*a*d+i*c*h-r*l*h)+m*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*f+e*o*u+i*a*f-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*c-x*u*c+x*l*d-o*m*d-f*l*p+o*u*p,w=g*u*c-h*m*c-g*l*d+a*m*d+h*l*p-a*u*p,M=h*x*c-g*f*c+g*o*d-a*x*d-h*o*p+a*f*p,T=g*f*l-h*x*l-g*o*u+a*x*u+h*o*m-a*f*m,b=e*v+n*w+i*M+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return t[0]=v*I,t[1]=(x*u*r-f*m*r-x*i*d+n*m*d+f*i*p-n*u*p)*I,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*I,t[3]=(f*l*r-o*u*r-f*i*c+n*u*c+o*i*d-n*l*d)*I,t[4]=w*I,t[5]=(h*m*r-g*u*r+g*i*d-e*m*d-h*i*p+e*u*p)*I,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*I,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*d+e*l*d)*I,t[8]=M*I,t[9]=(g*f*r-h*x*r-g*n*d+e*x*d+h*n*p-e*f*p)*I,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*I,t[12]=T*I,t[13]=(h*x*i-g*f*i+g*n*u-e*x*u-h*n*m+e*f*m)*I,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*I,t[15]=(a*f*i-h*o*i+h*n*l-e*f*l-a*n*u+e*o*u)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,x=a*h,m=a*f,p=o*f,v=l*c,w=l*h,M=l*f,T=n.x,b=n.y,I=n.z;return i[0]=(1-(x+p))*T,i[1]=(d+M)*T,i[2]=(g-w)*T,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(u+p))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(g+w)*I,i[9]=(m-v)*I,i[10]=(1-(u+x))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ws.set(i[0],i[1],i[2]).length(),a=ws.set(i[4],i[5],i[6]).length(),o=ws.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Fn.copy(this);let c=1/r,h=1/a,f=1/o;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,e.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===zn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ir)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===zn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ir)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new C,Fn=new Wt,Wd=new C(0,0,0),qd=new C(1,1,1),Ai=new C,Sa=new C,xn=new C,zh=new Wt,kh=new It,cn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kh.setFromEuler(this),this.setFromQuaternion(kh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xd=0,Oh=new C,Ts=new It,li=new Wt,wa=new C,br=new C,Yd=new C,Zd=new It,Bh=new C(1,0,0),Vh=new C(0,1,0),Hh=new C(0,0,1),Gh={type:"added"},$d={type:"removed"},As={type:"childadded",child:null},Yl={type:"childremoved",child:null},ke=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new cn,n=new It,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new qt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Hh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(br,wa,this.up):li.lookAt(wa,br,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(li),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($d),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,Yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ke.DEFAULT_UP=new C(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new C,ci=new C,Zl=new C,hi=new C,Es=new C,Cs=new C,Wh=new C,$l=new C,Jl=new C,Kl=new C,Ql=new pe,jl=new pe,tc=new pe,Ri=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Nn.subVectors(i,e),ci.subVectors(n,e),Zl.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(ci),l=Nn.dot(Zl),c=ci.dot(ci),h=ci.dot(Zl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ql.setScalar(0),jl.setScalar(0),tc.setScalar(0),Ql.fromBufferAttribute(t,e),jl.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ql,r.x),a.addScaledVector(jl,r.y),a.addScaledVector(tc,r.z),a}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),ci.subVectors(t,e),Nn.cross(ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Nn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Es.subVectors(i,n),Cs.subVectors(r,n),$l.subVectors(t,n);let l=Es.dot($l),c=Cs.dot($l);if(l<=0&&c<=0)return e.copy(n);Jl.subVectors(t,i);let h=Es.dot(Jl),f=Cs.dot(Jl);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);Kl.subVectors(t,r);let d=Es.dot(Kl),g=Cs.dot(Kl);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Cs,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Wh.subVectors(r,i),o=(f-h)/(f-h+(d-g)),e.copy(i).addScaledVector(Wh,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(Es,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function ec(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Dc(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ec(a,r,t+1/3),this.g=ec(a,r,t),this.b=ec(a,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return oe.workingToColorSpace(Qe.copy(this),t),Math.round(te(Qe.r*255,0,255))*65536+Math.round(te(Qe.g*255,0,255))*256+Math.round(te(Qe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,i=Qe.g,r=Qe.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=rn){oe.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,i=Qe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Ta);let n=Er(Ei.h,Ta.h,e),i=Er(Ei.s,Ta.s,e),r=Er(Ei.l,Ta.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Nt;Nt.NAMES=Ju;var Jd=0,$n=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=us(),this.name="",this.type="Material",this.blending=ji,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ha,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Li=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new C,Aa=new Jt,Kd=0,ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dc&&(t.usage=this.usage),t}};var Ur=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qd=0,Cn=new Wt,nc=new ke,Rs=new C,yn=new On,Sr=new On,Ye=new C,we=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uc(t)?Fr:Ur)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(yn.min,Sr.min),yn.expandByPoint(Ye),Ye.addVectors(yn.max,Sr.max),yn.expandByPoint(Ye)):(yn.expandByPoint(Sr.min),yn.expandByPoint(Sr.max))}yn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ye.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),Ye.add(Rs)),i=Math.max(i,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new C,l[D]=new C;let c=new C,h=new C,f=new C,u=new Jt,d=new Jt,g=new Jt,x=new C,m=new C;function p(D,_,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),o[D].add(x),o[_].add(x),o[y].add(x),l[D].add(m),l[_].add(m),l[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,_=v.length;D<_;++D){let y=v[D],E=y.start,P=y.count;for(let F=E,k=E+P;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let w=new C,M=new C,T=new C,b=new C;function I(D){T.fromBufferAttribute(i,D),b.copy(T);let _=o[D];w.copy(_),w.sub(T.multiplyScalar(T.dot(_))).normalize(),M.crossVectors(b,_);let E=M.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,E)}for(let D=0,_=v.length;D<_;++D){let y=v[D],E=y.start,P=y.count;for(let F=E,k=E+P;F<k;F+=3)I(t.getX(F+0)),I(t.getX(F+1)),I(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,f=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new ve(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=new Wt,Ji=new Bs,Ea=new Bn,Xh=new C,Ca=new C,Ra=new C,Ia=new C,ic=new C,Pa=new C,Yh=new C,La=new C,le=class extends ke{constructor(t=new we,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(ic.fromBufferAttribute(f,t),a?Pa.addScaledVector(ic,h):Pa.addScaledVector(ic.sub(e),h))}e.add(Pa)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Ea.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Ea,Xh)===null||Ji.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&(qh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(qh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=w;M<T;M+=3){let b=o.getX(M),I=o.getX(M+1),D=o.getX(M+2);i=Da(this,p,t,n,c,h,f,b,I,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);i=Da(this,a,t,n,c,h,f,v,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,T=w;M<T;M+=3){let b=M,I=M+1,D=M+2;i=Da(this,p,t,n,c,h,f,b,I,D),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,w=m+1,M=m+2;i=Da(this,a,t,n,c,h,f,v,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function jd(s,t,e,n,i,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===fi,o),l===null)return null;La.copy(o),La.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:s}}function Da(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Ca),s.getVertexPosition(l,Ra),s.getVertexPosition(c,Ia);let h=jd(s,t,e,n,Ca,Ra,Ia,Yh);if(h){let f=new C;Ri.getBarycoord(Yh,Ca,Ra,Ia,f),i&&(h.uv=Ri.getInterpolatedAttribute(i,o,l,c,f,new Jt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,l,c,f,new Jt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};Ri.getNormal(Ca,Ra,Ia,u.normal),h.face=u,h.barycoord=f}return h}var Di=class s extends we{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function g(x,m,p,v,w,M,T,b,I,D,_){let y=M/I,E=T/D,P=M/2,F=T/2,k=b/2,N=I+1,U=D+1,G=0,O=0,Q=new C;for(let it=0;it<U;it++){let tt=it*E-F;for(let ct=0;ct<N;ct++){let Ft=ct*y-P;Q[x]=Ft*v,Q[m]=tt*w,Q[p]=k,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[p]=b>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(ct/I),f.push(1-it/D),G+=1}}for(let it=0;it<D;it++)for(let tt=0;tt<I;tt++){let ct=u+tt+N*it,Ft=u+tt+N*(it+1),Ct=u+(tt+1)+N*(it+1),Lt=u+(tt+1)+N*it;l.push(ct,Ft,Lt),l.push(Ft,Ct,Lt),O+=6}o.addGroup(d,O,_),d+=O,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function en(s){let t={};for(let e=0;e<s.length;e++){let n=fs(s[e]);for(let i in n)t[i]=n[i]}return t}function tp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Ku={clone:fs,merge:en},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Nr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new C,Zh=new Jt,$h=new Jt,je=class extends Nr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,$h),e.subVectors($h,Zh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ps=1,Za=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new je(Is,Ps,t,e);i.layers=this.layers,this.add(i);let r=new je(Is,Ps,t,e);r.layers=this.layers,this.add(r);let a=new je(Is,Ps,t,e);a.layers=this.layers,this.add(a);let o=new je(Is,Ps,t,e);o.layers=this.layers,this.add(o);let l=new je(Is,Ps,t,e);l.layers=this.layers,this.add(l);let c=new je(Is,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zr=class extends $e{constructor(t=[],e=cs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Di(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:gi});r.uniforms.tEquirect.value=e;let a=new le(i,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=kn),new Za(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},_n=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var kr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jh=new C,Kh=new pe,Qh=new pe,sp=new C,jh=new Wt,Ua=new C,sc=new Bn,tu=new Wt,rc=new Bs,Or=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lc,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(i),t.ray.intersectsSphere(sc)!==!1&&(tu.copy(i).invert(),rc.copy(t.ray).applyMatrix4(tu),!(this.boundingBox!==null&&rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,rc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new pe,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Kh.fromBufferAttribute(i.attributes.skinIndex,t),Qh.fromBufferAttribute(i.attributes.skinWeight,t),Jh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Qh.getComponent(r);if(a!==0){let o=Kh.getComponent(r);jh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(sp.copy(Jh).applyMatrix4(jh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Hs=class extends ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},is=class extends $e{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ln,h=ln,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eu=new Wt,rp=new Wt,Br=class s{constructor(t=[],e=[]){this.uuid=us(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:rp;eu.multiplyMatrices(o,e[r]),eu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new is(e,t,t,Mn,In);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Hs),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},pi=class extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Wt,nu=new Wt,Fa=[],iu=new On,ap=new Wt,wr=new le,Tr=new Bn,ss=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),iu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Tr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),nu.multiplyMatrices(n,Ls),wr.matrixWorld=nu,wr.raycast(t,Fa);for(let a=0,o=Fa.length;a<o;a++){let l=Fa[a];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(i*this.count),i,this.count,To,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ac=new C,op=new C,lp=new qt,Zn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ac.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||lp.getNormalMatrix(t),i=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Bn,cp=new Jt(.5,.5),Na=new C,Gs=class{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,r=new Zn,a=new Zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],w=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,p-g,T-v).normalize(),i[1].setComponents(c+a,d+h,p+g,T+v).normalize(),i[2].setComponents(c+o,d+f,p+x,T+w).normalize(),i[3].setComponents(c-o,d-f,p-x,T-w).normalize(),n)i[4].setComponents(l,u,m,M).normalize(),i[5].setComponents(c-l,d-u,p-m,T-M).normalize();else if(i[4].setComponents(c-l,d-u,p-m,T-M).normalize(),e===zn)i[5].setComponents(c+l,d+u,p+m,T+M).normalize();else if(e===Ir)i[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=cp.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Na.x=i.normal.x>0?t.max.x:t.min.x,Na.y=i.normal.y>0?t.max.y:t.min.y,Na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ui=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},su=new Wt,pc=new Bs,za=new Bn,ka=new C,rs=class extends ke{constructor(t=new we,e=new Ui){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(i),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;su.copy(i).invert(),pc.copy(t.ray).applyMatrix4(su);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,x=d;g<x;g++){let m=c.getX(g);ka.fromBufferAttribute(f,m),ru(ka,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,x=d;g<x;g++)ka.fromBufferAttribute(f,g),ru(ka,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ru(s,t,e,n,i,r,a){let o=pc.distanceSqToPoint(s);if(o<e){let l=new C;pc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fi=class extends $e{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vr=class extends $e{constructor(t,e,n=Oi,i,r,a,o=ln,l=ln,c,h=Ns,f=1){if(h!==Ns&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hr=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gr=class s extends we{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,g=n*2+r,x=i+1,m=new C,p=new C;for(let v=0;v<=g;v++){let w=0,M=0,T=0,b=0;if(v<=n){let _=v/n,y=_*Math.PI/2;M=-h-t*Math.cos(y),T=t*Math.sin(y),b=-t*Math.cos(y),w=_*f}else if(v<=n+r){let _=(v-n)/r;M=-h+_*e,T=t,b=0,w=f+_*u}else{let _=(v-n-r)/n,y=_*Math.PI/2;M=h+t*Math.sin(y),T=t*Math.cos(y),b=t*Math.sin(y),w=f+u+_*f}let I=Math.max(0,Math.min(1,w/d)),D=0;v===0?D=.5/i:v===g&&(D=-.5/i);for(let _=0;_<=i;_++){let y=_/i,E=y*Math.PI*2,P=Math.sin(E),F=Math.cos(E);p.x=-T*F,p.y=M,p.z=T*P,o.push(p.x,p.y,p.z),m.set(-T*F,b,T*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+D,I)}if(v>0){let _=(v-1)*x;for(let y=0;y<i;y++){let E=_+y,P=_+y+1,F=v*x+y,k=v*x+y+1;a.push(E,P,F),a.push(P,k,F)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Wr=class s extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new Jt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},as=class s extends we{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function v(){let M=new C,T=new C,b=0,I=(e-t)/n;for(let D=0;D<=r;D++){let _=[],y=D/r,E=y*(e-t)+t;for(let P=0;P<=i;P++){let F=P/i,k=F*l+o,N=Math.sin(k),U=Math.cos(k);T.x=E*N,T.y=-y*n+m,T.z=E*U,f.push(T.x,T.y,T.z),M.set(N,I,U).normalize(),u.push(M.x,M.y,M.z),d.push(F,1-y),_.push(g++)}x.push(_)}for(let D=0;D<i;D++)for(let _=0;_<r;_++){let y=x[_][D],E=x[_+1][D],P=x[_+1][D+1],F=x[_][D+1];(t>0||_!==0)&&(h.push(y,E,F),b+=3),(e>0||_!==r-1)&&(h.push(E,P,F),b+=3)}c.addGroup(p,b,0),p+=b}function w(M){let T=g,b=new Jt,I=new C,D=0,_=M===!0?t:e,y=M===!0?1:-1;for(let P=1;P<=i;P++)f.push(0,m*y,0),u.push(0,y,0),d.push(.5,.5),g++;let E=g;for(let P=0;P<=i;P++){let k=P/i*l+o,N=Math.cos(k),U=Math.sin(k);I.x=_*U,I.y=m*y,I.z=_*N,f.push(I.x,I.y,I.z),u.push(0,y,0),b.x=N*.5+.5,b.y=U*.5*y+.5,d.push(b.x,b.y),g++}for(let P=0;P<i;P++){let F=T+P,k=E+P;M===!0?h.push(k,k+1,F):h.push(k+1,k,F),D+=3}c.addGroup(p,D,M===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mi=class s extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-a;for(let w=0;w<c;w++){let M=w*f-r;g.push(M,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let w=v+c*p,M=v+c*(p+1),T=v+1+c*(p+1),b=v+1+c*p;d.push(w,M,b),d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ni=class s extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new C,u=new C,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],w=p/n,M=0;p===0&&a===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let b=T/e;f.x=-t*Math.cos(i+b*r)*Math.sin(a+w*o),f.y=t*Math.cos(a+w*o),f.z=t*Math.sin(i+b*r)*Math.sin(a+w*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(b+M,1-w),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let w=h[p][v+1],M=h[p][v],T=h[p+1][v],b=h[p+1][v+1];(p!==0||a>0)&&d.push(w,M,b),(p!==n-1||l<Math.PI)&&d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qr=class s extends we{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new C,f=new C,u=new C;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,v=(i+1)*d+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vn=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ws=class extends Vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var qs=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ja=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oa(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function hp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var os=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends os{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=t,o=2*e-n;break;case uc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=t,l=2*n-e;break;case uc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+v*a[c+T]+w*a[l+T]+M*a[f+T];return r}},ja=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},to=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oa(e,this.TimeBufferType),this.values=Oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oa(t.times,Array),values:Oa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&hp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Wa;var zi=class extends vn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Cr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};eo.prototype.ValueTypeName="color";var no=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="number";var io=class extends os{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)It.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xr=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends vn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Cr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends vn{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="vector";var ro=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qu=new ro,ao=class{constructor(t){this.manager=t!==void 0?t:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xs=class extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oc=new Wt,au=new C,ou=new C,mc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ls=class extends Nr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gc=class extends mc{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zs=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var oo=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nc="\\[\\]\\.:\\/",up=new RegExp("["+Nc+"]","g"),zc="[^"+Nc+"]",fp="[^"+Nc.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",zc),pp=/(WCOD+)?/.source.replace("WCOD",fp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),xp=new RegExp("^"+dp+pp+mp+gp+"$"),yp=["material","materials","bones","map"],xc=class{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=xc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oy=new Float32Array(1);function kc(s,t,e,n){let i=_p(n);switch(e){case Ec:return s*t;case To:return s*t/i.components*i.byteLength;case Ao:return s*t/i.components*i.byteLength;case Rc:return s*t*2/i.components*i.byteLength;case Eo:return s*t*2/i.components*i.byteLength;case Cc:return s*t*3/i.components*i.byteLength;case Mn:return s*t*4/i.components*i.byteLength;case Co:return s*t*4/i.components*i.byteLength;case Kr:case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jr:case ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:case Lo:return Math.max(s,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(s,8)*Math.max(t,8)/2;case Do:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Ko:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case jo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case el:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(s){switch(s){case Hn:case Sc:return{byteLength:1,components:1};case $s:case wc:case Js:return{byteLength:2,components:1};case So:case wo:return{byteLength:2,components:4};case Oi:case bo:case In:return{byteLength:4,components:1};case Tc:case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sf(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ip=`#ifdef USE_BATCHING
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
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,Mm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Q0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:bp,alphahash_pars_fragment:Sp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Ep,aomap_fragment:Cp,aomap_pars_fragment:Rp,batching_pars_vertex:Ip,batching_vertex:Pp,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Np,clipping_planes_fragment:zp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:Vp,color_pars_fragment:Hp,color_pars_vertex:Gp,color_vertex:Wp,common:qp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:$p,emissivemap_fragment:Jp,emissivemap_pars_fragment:Kp,colorspace_fragment:Qp,colorspace_pars_fragment:jp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:xm,lights_phong_pars_fragment:ym,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:Mm,lights_fragment_maps:bm,lights_fragment_end:Sm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Em,map_fragment:Cm,map_pars_fragment:Rm,map_particle_fragment:Im,map_particle_pars_fragment:Pm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Nm,morphtarget_pars_vertex:zm,morphtarget_vertex:km,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:Vm,normal_pars_vertex:Hm,normal_vertex:Gm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:$m,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:Qm,dithering_fragment:jm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:y0,uv_vertex:_0,worldpos_vertex:v0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:A0,depth_vert:E0,depth_frag:C0,distanceRGBA_vert:R0,distanceRGBA_frag:I0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:N0,meshlambert_vert:z0,meshlambert_frag:k0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:V0,meshnormal_frag:H0,meshphong_vert:G0,meshphong_frag:W0,meshphysical_vert:q0,meshphysical_frag:X0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:$0,points_frag:J0,shadow_vert:K0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:tg},ut={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Qn={basic:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:en([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:en([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:en([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:en([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:en([ut.points,ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:en([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:en([ut.common,ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:en([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:en([ut.sprite,ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:en([ut.common,ut.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:en([ut.lights,ut.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Qn.physical={uniforms:en([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var rl={r:0,b:0,g:0},ds=new cn,eg=new Wt;function ng(s,t,e,n,i,r,a){let o=new Nt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function x(w){let M=!1,T=g(w);T===null?p(o,l):T&&T.isColor&&(p(T,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,M){let T=g(M);T&&(T.isCubeTexture||T.mapping===$r)?(h===void 0&&(h=new le(new Di(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:fs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ds.copy(M.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(ds)),h.material.toneMapped=oe.getTransfer(T.colorSpace)!==ge,(f!==T||u!==T.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new le(new mi(2,2),new tn({name:"BackgroundMaterial",uniforms:fs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(T.colorSpace)!==ge,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,M){w.getRGB(rl,Fc(s)),n.buffers.color.setClear(rl.r,rl.g,rl.b,M,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:x,addToRenderList:m,dispose:v}}function ig(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(y,E,P,F,k){let N=!1,U=f(F,P,E);r!==U&&(r=U,c(r.object)),N=d(y,F,P,k),N&&g(y,F,P,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,M(y,E,P,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function f(y,E,P){let F=P.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let N=k[E.id];N===void 0&&(N={},k[E.id]=N);let U=N[F];return U===void 0&&(U=u(l()),N[F]=U),U}function u(y){let E=[],P=[],F=[];for(let k=0;k<e;k++)E[k]=0,P[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,E,P,F){let k=r.attributes,N=E.attributes,U=0,G=P.getAttributes();for(let O in G)if(G[O].location>=0){let it=k[O],tt=N[O];if(tt===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),it===void 0||it.attribute!==tt||tt&&it.data!==tt.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(y,E,P,F){let k={},N=E.attributes,U=0,G=P.getAttributes();for(let O in G)if(G[O].location>=0){let it=N[O];it===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(it=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(it=y.instanceColor));let tt={};tt.attribute=it,it&&it.data&&(tt.data=it.data),k[O]=tt,U++}r.attributes=k,r.attributesNum=U,r.index=F}function x(){let y=r.newAttributes;for(let E=0,P=y.length;E<P;E++)y[E]=0}function m(y){p(y,0)}function p(y,E){let P=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;P[y]=1,F[y]===0&&(s.enableVertexAttribArray(y),F[y]=1),k[y]!==E&&(s.vertexAttribDivisor(y,E),k[y]=E)}function v(){let y=r.newAttributes,E=r.enabledAttributes;for(let P=0,F=E.length;P<F;P++)E[P]!==y[P]&&(s.disableVertexAttribArray(P),E[P]=0)}function w(y,E,P,F,k,N,U){U===!0?s.vertexAttribIPointer(y,E,P,k,N):s.vertexAttribPointer(y,E,P,F,k,N)}function M(y,E,P,F){x();let k=F.attributes,N=P.getAttributes(),U=E.defaultAttributeValues;for(let G in N){let O=N[G];if(O.location>=0){let Q=k[G];if(Q===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){let it=Q.normalized,tt=Q.itemSize,ct=t.get(Q);if(ct===void 0)continue;let Ft=ct.buffer,Ct=ct.type,Lt=ct.bytesPerElement,X=Ct===s.INT||Ct===s.UNSIGNED_INT||Q.gpuType===bo;if(Q.isInterleavedBufferAttribute){let $=Q.data,ot=$.stride,J=Q.offset;if($.isInstancedInterleavedBuffer){for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht,$.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ht=0;ht<O.locationSize;ht++)m(O.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let ht=0;ht<O.locationSize;ht++)w(O.location+ht,tt/O.locationSize,Ct,it,ot*Lt,(J+tt/O.locationSize*ht)*Lt,X)}else{if(Q.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)p(O.location+$,Q.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let $=0;$<O.locationSize;$++)m(O.location+$);s.bindBuffer(s.ARRAY_BUFFER,Ft);for(let $=0;$<O.locationSize;$++)w(O.location+$,tt/O.locationSize,Ct,it,tt*Lt,tt/O.locationSize*$*Lt,X)}}else if(U!==void 0){let it=U[G];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(O.location,it);break;case 3:s.vertexAttrib3fv(O.location,it);break;case 4:s.vertexAttrib4fv(O.location,it);break;default:s.vertexAttrib1fv(O.location,it)}}}}v()}function T(){D();for(let y in n){let E=n[y];for(let P in E){let F=E[P];for(let k in F)h(F[k].object),delete F[k];delete E[P]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let P in E){let F=E[P];for(let k in F)h(F[k].object),delete F[k];delete E[P]}delete n[y.id]}function I(y){for(let E in n){let P=n[E];if(P[y.id]===void 0)continue;let F=P[y.id];for(let k in F)h(F[k].object),delete F[k];delete P[y.id]}}function D(){_(),a=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function sg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(I){return!(I!==Mn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let D=I===Js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Hn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==In&&!D)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:T,maxSamples:b}}function ag(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Zn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,M=p.clippingState||null;l.value=M,M=h(g,u,w,d);for(let T=0;T!==w;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=d;w!==x;++w,M+=4)a.copy(f[w]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function og(s){let t=new WeakMap;function e(a,o){return o===_o?a.mapping=cs:o===vo&&(a.mapping=hs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===_o||o===vo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $a(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var tr=4,ju=[.125,.215,.35,.446,.526,.582],gs=20,Oc=new ls,tf=new Nt,Bc=null,Vc=0,Hc=0,Gc=!1,ms=(1+Math.sqrt(5))/2,js=1/ms,ef=[new C(-ms,js,0),new C(ms,js,0),new C(-js,0,ms),new C(js,0,ms),new C(0,ms,-js),new C(0,ms,js),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],lg=new C,nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=lg}=r;Bc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bc,Vc,Hc),this._renderer.xr.enabled=Gc,t.scissorTest=!1,al(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Hc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Js,format:Mn,colorSpace:es,depthBuffer:!1},i=nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(r)),this._blurMaterial=hg(r,t,e)}return i}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Oc)}_sceneToCubeUV(t,e,n,i,r){let l=new je(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(tf),f.toneMapping=xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null));let x=new Li({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new le(new Di,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(tf),p=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let T=this._cubeSize;al(i,M*T,w>2?T:0,T,T),f.setRenderTarget(i),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===cs||t.mapping===hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;al(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Oc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ef[(i-r-1)%ef.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new le(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],v=0;for(let I=0;I<gs;++I){let D=I/x,_=Math.exp(-D*D/2);p.push(_),I===0?v+=_:I<m&&(v+=2*_)}for(let I=0;I<p.length;I++)p[I]=p[I]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-n;let M=this._sizeLods[i],T=3*M*(i>w-tr?i-w+tr:0),b=4*(this._cubeSize-M);al(e,T,b,3*M,2*M),l.setRenderTarget(e),l.render(f,Oc)}};function cg(s){let t=[],e=[],n=[],i=s,r=s-tr+1+ju.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-tr?l=ju[a-s+tr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),w=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let b=0;b<d;b++){let I=b%3*2/3-1,D=b>2?0:-1,_=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];v.set(_,x*g*b),w.set(u,m*g*b);let y=[b,b,b,b,b,b];M.set(y,p*g*b)}let T=new we;T.setAttribute("position",new ve(v,x)),T.setAttribute("uv",new ve(w,m)),T.setAttribute("faceIndex",new ve(M,p)),t.push(T),i>tr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nf(s,t,e){let n=new Rn(s,t,e);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function al(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function hg(s,t,e){let n=new Float32Array(gs),i=new C(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function sf(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function rf(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function ug(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===_o||l===vo,h=l===cs||l===hs;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new nr(s)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new nr(s)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function fg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function dg(s,t,e,n){let i={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],s.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let w=0,M=v.length;w<M;w+=3){let T=v[w+0],b=v[w+1],I=v[w+2];u.push(T,b,b,I,I,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let w=0,M=v.length/3-1;w<M;w+=3){let T=w+0,b=w+1,I=w+2;u.push(T,b,b,I,I,T)}}else return;let m=new(Uc(u)?Fr:Ur)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function pg(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,u*a,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function mg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gg(s,t,e){let n=new WeakMap,i=new pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let _=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*T*4*f),I=new Lr(b,M,T,f);I.type=In,I.needsUpdate=!0;let D=w*4;for(let y=0;y<f;y++){let E=m[y],P=p[y],F=v[y],k=M*T*4*y;for(let N=0;N<E.count;N++){let U=N*D;d===!0&&(i.fromBufferAttribute(E,N),b[k+U+0]=i.x,b[k+U+1]=i.y,b[k+U+2]=i.z,b[k+U+3]=0),g===!0&&(i.fromBufferAttribute(P,N),b[k+U+4]=i.x,b[k+U+5]=i.y,b[k+U+6]=i.z,b[k+U+7]=0),x===!0&&(i.fromBufferAttribute(F,N),b[k+U+8]=i.x,b[k+U+9]=i.y,b[k+U+10]=i.z,b[k+U+11]=F.itemSize===4?i.w:1)}}u={count:f,texture:I,size:new Jt(M,T)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function xg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var wf=new $e,af=new Vr(1,1),Tf=new Lr,Af=new Ya,Ef=new zr,of=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function ir(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=of[i];if(r===void 0&&(r=new Float32Array(i),of[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function cl(s,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;uf.set(n),s.uniformMatrix2fv(this.addr,!1,uf),He(e,n)}}function Sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;hf.set(n),s.uniformMatrix3fv(this.addr,!1,hf),He(e,n)}}function wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;cf.set(n),s.uniformMatrix4fv(this.addr,!1,cf),He(e,n)}}function Tg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function Rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function Dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(af.compareFunction=Ic,r=af):r=wf,e.setTexture2D(t||r,i)}function Ug(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Af,i)}function Fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ef,i)}function Ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Tf,i)}function zg(s){switch(s){case 5126:return yg;case 35664:return _g;case 35665:return vg;case 35666:return Mg;case 35674:return bg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Eg;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ng}}function kg(s,t){s.uniform1fv(this.addr,t)}function Og(s,t){let e=ir(t,this.size,2);s.uniform2fv(this.addr,e)}function Bg(s,t){let e=ir(t,this.size,3);s.uniform3fv(this.addr,e)}function Vg(s,t){let e=ir(t,this.size,4);s.uniform4fv(this.addr,e)}function Hg(s,t){let e=ir(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Gg(s,t){let e=ir(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Wg(s,t){let e=ir(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qg(s,t){s.uniform1iv(this.addr,t)}function Xg(s,t){s.uniform2iv(this.addr,t)}function Yg(s,t){s.uniform3iv(this.addr,t)}function Zg(s,t){s.uniform4iv(this.addr,t)}function $g(s,t){s.uniform1uiv(this.addr,t)}function Jg(s,t){s.uniform2uiv(this.addr,t)}function Kg(s,t){s.uniform3uiv(this.addr,t)}function Qg(s,t){s.uniform4uiv(this.addr,t)}function jg(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||wf,r[a])}function tx(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Af,r[a])}function ex(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Ef,r[a])}function nx(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);Ve(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Tf,r[a])}function ix(s){switch(s){case 5126:return kg;case 35664:return Og;case 35665:return Bg;case 35666:return Vg;case 35674:return Hg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return qg;case 35667:case 35671:return Xg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return $g;case 36294:return Jg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zg(e.type)}},Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ix(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function ff(s,t){s.seq.push(t),s.map[t.id]=t}function sx(s,t,e){let n=s.name,i=n.length;for(Wc.lastIndex=0;;){let r=Wc.exec(n),a=Wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ff(e,c===void 0?new qc(o,s,t):new Xc(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Yc(o),ff(e,f)),e=f}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);sx(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function df(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var rx=37297,ax=0;function ox(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pf=new qt;function lx(s){oe._getMatrix(pf,oe.workingColorSpace,s);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Rr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function mf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ox(s.getShaderSource(t),o)}else return r}function cx(s,t){let e=lx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hx(s,t){let e;switch(t){case Iu:e="Linear";break;case Pu:e="Reinhard";break;case Lu:e="Cineon";break;case yo:e="ACESFilmic";break;case Uu:e="AgX";break;case Fu:e="Neutral";break;case Du:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ol=new C;function ux(){oe.getLuminanceCoefficients(ol);let s=ol.x.toFixed(4),t=ol.y.toFixed(4),e=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function dx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function px(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ea(s){return s!==""}function gf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(s){return s.replace(mx,xx)}var gx=new Map;function xx(s,t){let e=$t[t];if(e===void 0){let n=gx.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zc(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(s){return s.replace(yx,_x)}function _x(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _f(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function vx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===lo?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case cs:case hs:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bx(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===hs&&(t="ENVMAP_MODE_REFRACTION"),t}function Sx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xo:t="ENVMAP_BLENDING_MULTIPLY";break;case Cu:t="ENVMAP_BLENDING_MIX";break;case Ru:t="ENVMAP_BLENDING_ADD";break}return t}function wx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vx(e),c=Mx(e),h=bx(e),f=Sx(e),u=wx(e),d=fx(e),g=dx(r),x=i.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(m=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?$t.tonemapping_pars_fragment:"",e.toneMapping!==xi?hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),a=Zc(a),a=gf(a,e),a=xf(a,e),o=Zc(o),o=gf(o,e),o=xf(o,e),a=yf(a),o=yf(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=v+m+a,M=v+p+o,T=df(i,i.VERTEX_SHADER,w),b=df(i,i.FRAGMENT_SHADER,M);i.attachShader(x,T),i.attachShader(x,b),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(E){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",F=i.getShaderInfoLog(T)||"",k=i.getShaderInfoLog(b)||"",N=P.trim(),U=F.trim(),G=k.trim(),O=!0,Q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,b);else{let it=mf(i,T,"vertex"),tt=mf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+it+`
`+tt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(Q=!1);Q&&(E.diagnostics={runnable:O,programLog:N,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(T),i.deleteShader(b),D=new er(i,x),_=px(i,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,rx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=b,this}var Ax=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jc(t),e.set(t,n)),n}},Jc=class{constructor(t){this.id=Ax++,this.code=t,this.usedTimes=0}};function Ex(s,t,e,n,i,r,a){let o=new Dr,l=new $c,c=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,E,P,F){let k=P.fog,N=F.geometry,U=_.isMeshStandardMaterial?P.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||U),O=G&&G.mapping===$r?G.image.height:null,Q=g[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let it=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,tt=it!==void 0?it.length:0,ct=0;N.morphAttributes.position!==void 0&&(ct=1),N.morphAttributes.normal!==void 0&&(ct=2),N.morphAttributes.color!==void 0&&(ct=3);let Ft,Ct,Lt,X;if(Q){let de=Qn[Q];Ft=de.vertexShader,Ct=de.fragmentShader}else Ft=_.vertexShader,Ct=_.fragmentShader,l.update(_),Lt=l.getVertexShaderID(_),X=l.getFragmentShaderID(_);let $=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),J=F.isInstancedMesh===!0,ht=F.isBatchedMesh===!0,Tt=!!_.map,Re=!!_.matcap,L=!!G,fe=!!_.aoMap,zt=!!_.lightMap,gt=!!_.bumpMap,mt=!!_.normalMap,re=!!_.displacementMap,_t=!!_.emissiveMap,Gt=!!_.metalnessMap,Xe=!!_.roughnessMap,Fe=_.anisotropy>0,R=_.clearcoat>0,S=_.dispersion>0,H=_.iridescence>0,Z=_.sheen>0,j=_.transmission>0,Y=Fe&&!!_.anisotropyMap,At=R&&!!_.clearcoatMap,at=R&&!!_.clearcoatNormalMap,bt=R&&!!_.clearcoatRoughnessMap,St=H&&!!_.iridescenceMap,st=H&&!!_.iridescenceThicknessMap,pt=Z&&!!_.sheenColorMap,Ot=Z&&!!_.sheenRoughnessMap,wt=!!_.specularMap,ft=!!_.specularColorMap,Xt=!!_.specularIntensityMap,z=j&&!!_.transmissionMap,rt=j&&!!_.thicknessMap,lt=!!_.gradientMap,yt=!!_.alphaMap,et=_.alphaTest>0,K=!!_.alphaHash,Mt=!!_.extensions,Ht=xi;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ht=s.toneMapping);let Se={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:Ct,defines:_.defines,customVertexShaderID:Lt,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ht,batchingColor:ht&&F._colorsTexture!==null,instancing:J,instancingColor:J&&F.instanceColor!==null,instancingMorph:J&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:es,alphaToCoverage:!!_.alphaToCoverage,map:Tt,matcap:Re,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:O,aoMap:fe,lightMap:zt,bumpMap:gt,normalMap:mt,displacementMap:u&&re,emissiveMap:_t,normalMapObjectSpace:mt&&_.normalMapType===Bu,normalMapTangentSpace:mt&&_.normalMapType===il,metalnessMap:Gt,roughnessMap:Xe,anisotropy:Fe,anisotropyMap:Y,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:at,clearcoatRoughnessMap:bt,dispersion:S,iridescence:H,iridescenceMap:St,iridescenceThicknessMap:st,sheen:Z,sheenColorMap:pt,sheenRoughnessMap:Ot,specularMap:wt,specularColorMap:ft,specularIntensityMap:Xt,transmission:j,transmissionMap:z,thicknessMap:rt,gradientMap:lt,opaque:_.transparent===!1&&_.blending===ji&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:et,alphaHash:K,combine:_.combine,mapUv:Tt&&x(_.map.channel),aoMapUv:fe&&x(_.aoMap.channel),lightMapUv:zt&&x(_.lightMap.channel),bumpMapUv:gt&&x(_.bumpMap.channel),normalMapUv:mt&&x(_.normalMap.channel),displacementMapUv:re&&x(_.displacementMap.channel),emissiveMapUv:_t&&x(_.emissiveMap.channel),metalnessMapUv:Gt&&x(_.metalnessMap.channel),roughnessMapUv:Xe&&x(_.roughnessMap.channel),anisotropyMapUv:Y&&x(_.anisotropyMap.channel),clearcoatMapUv:At&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(_.sheenRoughnessMap.channel),specularMapUv:wt&&x(_.specularMap.channel),specularColorMapUv:ft&&x(_.specularColorMap.channel),specularIntensityMapUv:Xt&&x(_.specularIntensityMap.channel),transmissionMapUv:z&&x(_.transmissionMap.channel),thicknessMapUv:rt&&x(_.thicknessMap.channel),alphaMapUv:yt&&x(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(mt||Fe),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Tt||yt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:F.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ct,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Tt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:_t&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Mt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&_.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(v(y,_),w(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function v(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function w(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function M(_){let y=g[_.type],E;if(y){let P=Qn[y];E=Ku.clone(P.uniforms)}else E=_.uniforms;return E}function T(_,y){let E;for(let P=0,F=h.length;P<F;P++){let k=h[P];if(k.cacheKey===y){E=k,++E.usedTimes;break}}return E===void 0&&(E=new Tx(s,y,_,r),h.push(E)),E}function b(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function I(_){l.remove(_)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:I,programs:h,dispose:D}}function Cx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Rx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function vf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,g,x,m){let p=s[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},s[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function o(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(f,u,d,g,x,m){let p=a(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Rx),n.length>1&&n.sort(u||vf),i.length>1&&i.sort(u||vf)}function h(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Ix(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Mf,s.set(n,[a])):i>=r.length?(a=new Mf,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Px(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Nt};break;case"SpotLight":e={position:new C,direction:new C,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Lx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Dx=0;function Ux(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Fx(s){let t=new Px,e=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let i=new C,r=new Wt,a=new Wt;function o(c){let h=0,f=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,w=0,M=0,T=0,b=0,I=0;c.sort(Ux);for(let _=0,y=c.length;_<y;_++){let E=c[_],P=E.color,F=E.intensity,k=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=P.r*F,f+=P.g*F,u+=P.b*F;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],F);I++}else if(E.isDirectionalLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,O=e.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=E.shadow.matrix,v++}n.directional[d]=U,d++}else if(E.isSpotLight){let U=t.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(P).multiplyScalar(F),U.distance=k,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[x]=U;let G=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,G.updateMatrices(E),E.castShadow&&b++),n.spotLightMatrix[x]=G.matrix,E.castShadow){let O=e.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=N,M++}x++}else if(E.isRectAreaLight){let U=t.get(E);U.color.copy(P).multiplyScalar(F),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=U,m++}else if(E.isPointLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let G=E.shadow,O=e.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=E.shadow.matrix,w++}n.point[g]=U,g++}else if(E.isHemisphereLight){let U=t.get(E);U.skyColor.copy(E.color).multiplyScalar(F),U.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[p]=U,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==w||D.numSpotShadows!==M||D.numSpotMaps!==T||D.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=I,D.directionalLength=d,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=w,D.numSpotShadows=M,D.numSpotMaps=T,D.numLightProbes=I,n.version=Dx++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let w=c[p];if(w.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(w.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function bf(s){let t=new Fx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Nx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new bf(s),t.set(i,[o])):r>=a.length?(o=new bf(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`;function Ox(s,t,e){let n=new Gs,i=new Jt,r=new Jt,a=new pe,o=new Ja({depthPacking:Ou}),l=new Ka,c={},h=e.maxTextureSize,f={[fi]:Ze,[Ze]:fi,[Ne]:Ne},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:zx,fragmentShader:kx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(b,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let _=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),P=s.state;P.setBlending(gi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==Jn&&this.type===Jn,k=p===Jn&&this.type!==Jn;for(let N=0,U=b.length;N<U;N++){let G=b[N],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Q=O.getFrameExtents();if(i.multiply(Q),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||F===!0||k===!0){let tt=this.type!==Jn?{minFilter:ln,magFilter:ln}:{};O.map!==null&&O.map.dispose(),O.map=new Rn(i.x,i.y,tt),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let it=O.getViewportCount();for(let tt=0;tt<it;tt++){let ct=O.getViewport(tt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),P.viewport(a),O.updateMatrices(G,tt),n=O.getFrustum(),M(I,D,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===Jn&&v(O,D),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,y,E)};function v(b,I){let D=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Rn(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(I,null,D,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(I,null,D,d,x,null)}function w(b,I,D,_){let y=null,E=D.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(E!==void 0)y=E;else if(y=D.isPointLight===!0?l:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let P=y.uuid,F=I.uuid,k=c[P];k===void 0&&(k={},c[P]=k);let N=k[F];N===void 0&&(N=y.clone(),k[F]=N,I.addEventListener("dispose",T)),y=N}if(y.visible=I.visible,y.wireframe=I.wireframe,_===Jn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:f[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=s.properties.get(y);P.light=D}return y}function M(b,I,D,_,y){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,b.matrixWorld);let F=t.update(b),k=b.material;if(Array.isArray(k)){let N=F.groups;for(let U=0,G=N.length;U<G;U++){let O=N[U],Q=k[O.materialIndex];if(Q&&Q.visible){let it=w(b,Q,_,y);b.onBeforeShadow(s,b,I,D,F,it,O),s.renderBufferDirect(D,null,F,it,b,O),b.onAfterShadow(s,b,I,D,F,it,O)}}}else if(k.visible){let N=w(b,k,_,y);b.onBeforeShadow(s,b,I,D,F,N,null),s.renderBufferDirect(D,null,F,N,b,null),b.onAfterShadow(s,b,I,D,F,N,null)}}let P=b.children;for(let F=0,k=P.length;F<k;F++)M(P[F],I,D,_,y)}function T(b){b.target.removeEventListener("dispose",T);for(let D in c){let _=c[D],y=b.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Bx={[co]:ho,[uo]:mo,[fo]:go,[ts]:po,[ho]:co,[mo]:uo,[go]:fo,[po]:ts};function Vx(s,t){function e(){let z=!1,rt=new pe,lt=null,yt=new pe(0,0,0,0);return{setMask:function(et){lt!==et&&!z&&(s.colorMask(et,et,et,et),lt=et)},setLocked:function(et){z=et},setClear:function(et,K,Mt,Ht,Se){Se===!0&&(et*=Ht,K*=Ht,Mt*=Ht),rt.set(et,K,Mt,Ht),yt.equals(rt)===!1&&(s.clearColor(et,K,Mt,Ht),yt.copy(rt))},reset:function(){z=!1,lt=null,yt.set(-1,0,0,0)}}}function n(){let z=!1,rt=!1,lt=null,yt=null,et=null;return{setReversed:function(K){if(rt!==K){let Mt=t.get("EXT_clip_control");K?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),rt=K;let Ht=et;et=null,this.setClear(Ht)}},getReversed:function(){return rt},setTest:function(K){K?$(s.DEPTH_TEST):ot(s.DEPTH_TEST)},setMask:function(K){lt!==K&&!z&&(s.depthMask(K),lt=K)},setFunc:function(K){if(rt&&(K=Bx[K]),yt!==K){switch(K){case co:s.depthFunc(s.NEVER);break;case ho:s.depthFunc(s.ALWAYS);break;case uo:s.depthFunc(s.LESS);break;case ts:s.depthFunc(s.LEQUAL);break;case fo:s.depthFunc(s.EQUAL);break;case po:s.depthFunc(s.GEQUAL);break;case mo:s.depthFunc(s.GREATER);break;case go:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=K}},setLocked:function(K){z=K},setClear:function(K){et!==K&&(rt&&(K=1-K),s.clearDepth(K),et=K)},reset:function(){z=!1,lt=null,yt=null,et=null,rt=!1}}}function i(){let z=!1,rt=null,lt=null,yt=null,et=null,K=null,Mt=null,Ht=null,Se=null;return{setTest:function(de){z||(de?$(s.STENCIL_TEST):ot(s.STENCIL_TEST))},setMask:function(de){rt!==de&&!z&&(s.stencilMask(de),rt=de)},setFunc:function(de,ri,Yn){(lt!==de||yt!==ri||et!==Yn)&&(s.stencilFunc(de,ri,Yn),lt=de,yt=ri,et=Yn)},setOp:function(de,ri,Yn){(K!==de||Mt!==ri||Ht!==Yn)&&(s.stencilOp(de,ri,Yn),K=de,Mt=ri,Ht=Yn)},setLocked:function(de){z=de},setClear:function(de){Se!==de&&(s.clearStencil(de),Se=de)},reset:function(){z=!1,rt=null,lt=null,yt=null,et=null,K=null,Mt=null,Ht=null,Se=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,w=null,M=null,T=null,b=null,I=new Nt(0,0,0),D=0,_=!1,y=null,E=null,P=null,F=null,k=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=G>=2);let Q=null,it={},tt=s.getParameter(s.SCISSOR_BOX),ct=s.getParameter(s.VIEWPORT),Ft=new pe().fromArray(tt),Ct=new pe().fromArray(ct);function Lt(z,rt,lt,yt){let et=new Uint8Array(4),K=s.createTexture();s.bindTexture(z,K),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Mt=0;Mt<lt;Mt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,et):s.texImage2D(rt+Mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,et);return K}let X={};X[s.TEXTURE_2D]=Lt(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=Lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=Lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=Lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(s.DEPTH_TEST),a.setFunc(ts),gt(!1),mt(yc),$(s.CULL_FACE),fe(gi);function $(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function ot(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function J(z,rt){return f[z]!==rt?(s.bindFramebuffer(z,rt),f[z]=rt,z===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=rt),z===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function ht(z,rt){let lt=d,yt=!1;if(z){lt=u.get(rt),lt===void 0&&(lt=[],u.set(rt,lt));let et=z.textures;if(lt.length!==et.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let K=0,Mt=et.length;K<Mt;K++)lt[K]=s.COLOR_ATTACHMENT0+K;lt.length=et.length,yt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,yt=!0);yt&&s.drawBuffers(lt)}function Tt(z){return g!==z?(s.useProgram(z),g=z,!0):!1}let Re={[Pi]:s.FUNC_ADD,[uu]:s.FUNC_SUBTRACT,[fu]:s.FUNC_REVERSE_SUBTRACT};Re[du]=s.MIN,Re[pu]=s.MAX;let L={[mu]:s.ZERO,[gu]:s.ONE,[xu]:s.SRC_COLOR,[Va]:s.SRC_ALPHA,[Su]:s.SRC_ALPHA_SATURATE,[Mu]:s.DST_COLOR,[_u]:s.DST_ALPHA,[yu]:s.ONE_MINUS_SRC_COLOR,[Ha]:s.ONE_MINUS_SRC_ALPHA,[bu]:s.ONE_MINUS_DST_COLOR,[vu]:s.ONE_MINUS_DST_ALPHA,[wu]:s.CONSTANT_COLOR,[Tu]:s.ONE_MINUS_CONSTANT_COLOR,[Au]:s.CONSTANT_ALPHA,[Eu]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(z,rt,lt,yt,et,K,Mt,Ht,Se,de){if(z===gi){x===!0&&(ot(s.BLEND),x=!1);return}if(x===!1&&($(s.BLEND),x=!0),z!==hu){if(z!==m||de!==_){if((p!==Pi||M!==Pi)&&(s.blendEquation(s.FUNC_ADD),p=Pi,M=Pi),de)switch(z){case ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zr:s.blendFunc(s.ONE,s.ONE);break;case vc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,w=null,T=null,b=null,I.set(0,0,0),D=0,m=z,_=de}return}et=et||rt,K=K||lt,Mt=Mt||yt,(rt!==p||et!==M)&&(s.blendEquationSeparate(Re[rt],Re[et]),p=rt,M=et),(lt!==v||yt!==w||K!==T||Mt!==b)&&(s.blendFuncSeparate(L[lt],L[yt],L[K],L[Mt]),v=lt,w=yt,T=K,b=Mt),(Ht.equals(I)===!1||Se!==D)&&(s.blendColor(Ht.r,Ht.g,Ht.b,Se),I.copy(Ht),D=Se),m=z,_=!1}function zt(z,rt){z.side===Ne?ot(s.CULL_FACE):$(s.CULL_FACE);let lt=z.side===Ze;rt&&(lt=!lt),gt(lt),z.blending===ji&&z.transparent===!1?fe(gi):fe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let yt=z.stencilWrite;o.setTest(yt),yt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),_t(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){y!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),y=z)}function mt(z){z!==lu?($(s.CULL_FACE),z!==E&&(z===yc?s.cullFace(s.BACK):z===cu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ot(s.CULL_FACE),E=z}function re(z){z!==P&&(U&&s.lineWidth(z),P=z)}function _t(z,rt,lt){z?($(s.POLYGON_OFFSET_FILL),(F!==rt||k!==lt)&&(s.polygonOffset(rt,lt),F=rt,k=lt)):ot(s.POLYGON_OFFSET_FILL)}function Gt(z){z?$(s.SCISSOR_TEST):ot(s.SCISSOR_TEST)}function Xe(z){z===void 0&&(z=s.TEXTURE0+N-1),Q!==z&&(s.activeTexture(z),Q=z)}function Fe(z,rt,lt){lt===void 0&&(Q===null?lt=s.TEXTURE0+N-1:lt=Q);let yt=it[lt];yt===void 0&&(yt={type:void 0,texture:void 0},it[lt]=yt),(yt.type!==z||yt.texture!==rt)&&(Q!==lt&&(s.activeTexture(lt),Q=lt),s.bindTexture(z,rt||X[z]),yt.type=z,yt.texture=rt)}function R(){let z=it[Q];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(z){Ft.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Ft.copy(z))}function Ot(z){Ct.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Ct.copy(z))}function wt(z,rt){let lt=c.get(rt);lt===void 0&&(lt=new WeakMap,c.set(rt,lt));let yt=lt.get(z);yt===void 0&&(yt=s.getUniformBlockIndex(rt,z.name),lt.set(z,yt))}function ft(z,rt){let yt=c.get(rt).get(z);l.get(rt)!==yt&&(s.uniformBlockBinding(rt,yt,z.__bindingPointIndex),l.set(rt,yt))}function Xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,it={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,w=null,M=null,T=null,b=null,I=new Nt(0,0,0),D=0,_=!1,y=null,E=null,P=null,F=null,k=null,Ft.set(0,0,s.canvas.width,s.canvas.height),Ct.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ot,bindFramebuffer:J,drawBuffers:ht,useProgram:Tt,setBlending:fe,setMaterial:zt,setFlipSided:gt,setCullFace:mt,setLineWidth:re,setPolygonOffset:_t,setScissorTest:Gt,activeTexture:Xe,bindTexture:Fe,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:St,texImage3D:st,updateUBOMapping:wt,uniformBlockBinding:ft,texStorage2D:at,texStorage3D:bt,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:At,scissor:pt,viewport:Ot,reset:Xt}}function Hx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):Pr("canvas")}function x(R,S,H){let Z=1,j=Fe(R);if((j.width>H||j.height>H)&&(Z=H/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(Z*j.width),At=Math.floor(Z*j.height);f===void 0&&(f=g(Y,At));let at=S?g(Y,At):f;return at.width=Y,at.height=At,at.getContext("2d").drawImage(R,0,0,Y,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+At+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,S,H,Z,j=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=S;if(S===s.RED&&(H===s.FLOAT&&(Y=s.R32F),H===s.HALF_FLOAT&&(Y=s.R16F),H===s.UNSIGNED_BYTE&&(Y=s.R8)),S===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.R8UI),H===s.UNSIGNED_SHORT&&(Y=s.R16UI),H===s.UNSIGNED_INT&&(Y=s.R32UI),H===s.BYTE&&(Y=s.R8I),H===s.SHORT&&(Y=s.R16I),H===s.INT&&(Y=s.R32I)),S===s.RG&&(H===s.FLOAT&&(Y=s.RG32F),H===s.HALF_FLOAT&&(Y=s.RG16F),H===s.UNSIGNED_BYTE&&(Y=s.RG8)),S===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RG8UI),H===s.UNSIGNED_SHORT&&(Y=s.RG16UI),H===s.UNSIGNED_INT&&(Y=s.RG32UI),H===s.BYTE&&(Y=s.RG8I),H===s.SHORT&&(Y=s.RG16I),H===s.INT&&(Y=s.RG32I)),S===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),H===s.UNSIGNED_INT&&(Y=s.RGB32UI),H===s.BYTE&&(Y=s.RGB8I),H===s.SHORT&&(Y=s.RGB16I),H===s.INT&&(Y=s.RGB32I)),S===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),H===s.UNSIGNED_INT&&(Y=s.RGBA32UI),H===s.BYTE&&(Y=s.RGBA8I),H===s.SHORT&&(Y=s.RGBA16I),H===s.INT&&(Y=s.RGBA32I)),S===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),S===s.RGBA){let At=j?Rr:oe.getTransfer(Z);H===s.FLOAT&&(Y=s.RGBA32F),H===s.HALF_FLOAT&&(Y=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Y=At===ge?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(R,S){let H;return R?S===null||S===Oi||S===Ks?H=s.DEPTH24_STENCIL8:S===In?H=s.DEPTH32F_STENCIL8:S===$s&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Oi||S===Ks?H=s.DEPTH_COMPONENT24:S===In?H=s.DEPTH_COMPONENT32F:S===$s&&(H=s.DEPTH_COMPONENT16),H}function T(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function b(R){let S=R.target;S.removeEventListener("dispose",b),D(S),S.isVideoTexture&&h.delete(S)}function I(R){let S=R.target;S.removeEventListener("dispose",I),y(S)}function D(R){let S=n.get(R);if(S.__webglInit===void 0)return;let H=R.source,Z=u.get(H);if(Z){let j=Z[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(R),Object.keys(Z).length===0&&u.delete(H)}n.remove(R)}function _(R){let S=n.get(R);s.deleteTexture(S.__webglTexture);let H=R.source,Z=u.get(H);delete Z[S.__cacheKey],a.memory.textures--}function y(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let j=0;j<S.__webglFramebuffer[Z].length;j++)s.deleteFramebuffer(S.__webglFramebuffer[Z][j]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=R.textures;for(let Z=0,j=H.length;Z<j;Z++){let Y=n.get(H[Z]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(R)}let E=0;function P(){E=0}function F(){let R=E;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),E+=1,R}function k(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function N(R,S){let H=n.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,R,S);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+S)}function U(R,S){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){X(H,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+S)}function G(R,S){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){X(H,R,S);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+S)}function O(R,S){let H=n.get(R);if(R.version>0&&H.__version!==R.version){$(H,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+S)}let Q={[Fs]:s.REPEAT,[Ii]:s.CLAMP_TO_EDGE,[Ga]:s.MIRRORED_REPEAT},it={[ln]:s.NEAREST,[zu]:s.NEAREST_MIPMAP_NEAREST,[Jr]:s.NEAREST_MIPMAP_LINEAR,[kn]:s.LINEAR,[Mo]:s.LINEAR_MIPMAP_NEAREST,[Kn]:s.LINEAR_MIPMAP_LINEAR},tt={[Vu]:s.NEVER,[Yu]:s.ALWAYS,[Hu]:s.LESS,[Ic]:s.LEQUAL,[Gu]:s.EQUAL,[Xu]:s.GEQUAL,[Wu]:s.GREATER,[qu]:s.NOTEQUAL};function ct(R,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===Mo||S.magFilter===Jr||S.magFilter===Kn||S.minFilter===kn||S.minFilter===Mo||S.minFilter===Jr||S.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Q[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Q[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Q[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,it[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==Jr&&S.minFilter!==Kn||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ft(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",b));let Z=S.source,j=u.get(Z);j===void 0&&(j={},u.set(Z,j));let Y=k(S);if(Y!==R.__cacheKey){j[Y]===void 0&&(j[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[Y].usedTimes++;let At=j[R.__cacheKey];At!==void 0&&(j[R.__cacheKey].usedTimes--,At.usedTimes===0&&_(S)),R.__cacheKey=Y,R.__webglTexture=j[Y].texture}return H}function Ct(R,S,H){return Math.floor(Math.floor(R/H)/S)}function Lt(R,S,H,Z){let Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,H,Z,S.data);else{Y.sort((st,pt)=>st.start-pt.start);let At=0;for(let st=1;st<Y.length;st++){let pt=Y[At],Ot=Y[st],wt=pt.start+pt.count,ft=Ct(Ot.start,S.width,4),Xt=Ct(pt.start,S.width,4);Ot.start<=wt+1&&ft===Xt&&Ct(Ot.start+Ot.count-1,S.width,4)===ft?pt.count=Math.max(pt.count,Ot.start+Ot.count-pt.start):(++At,Y[At]=Ot)}Y.length=At+1;let at=s.getParameter(s.UNPACK_ROW_LENGTH),bt=s.getParameter(s.UNPACK_SKIP_PIXELS),St=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let st=0,pt=Y.length;st<pt;st++){let Ot=Y[st],wt=Math.floor(Ot.start/4),ft=Math.ceil(Ot.count/4),Xt=wt%S.width,z=Math.floor(wt/S.width),rt=ft,lt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Xt),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),e.texSubImage2D(s.TEXTURE_2D,0,Xt,z,rt,lt,H,Z,S.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,at),s.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),s.pixelStorei(s.UNPACK_SKIP_ROWS,St)}}function X(R,S,H){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let j=Ft(R,S),Y=S.source;e.bindTexture(Z,R.__webglTexture,s.TEXTURE0+H);let At=n.get(Y);if(Y.version!==At.__version||j===!0){e.activeTexture(s.TEXTURE0+H);let at=oe.getPrimaries(oe.workingColorSpace),bt=S.colorSpace===Pn?null:oe.getPrimaries(S.colorSpace),St=S.colorSpace===Pn||at===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let st=x(S.image,!1,i.maxTextureSize);st=Xe(S,st);let pt=r.convert(S.format,S.colorSpace),Ot=r.convert(S.type),wt=w(S.internalFormat,pt,Ot,S.colorSpace,S.isVideoTexture);ct(Z,S);let ft,Xt=S.mipmaps,z=S.isVideoTexture!==!0,rt=At.__version===void 0||j===!0,lt=Y.dataReady,yt=T(S,st);if(S.isDepthTexture)wt=M(S.format===Qs,S.type),rt&&(z?e.texStorage2D(s.TEXTURE_2D,1,wt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,wt,st.width,st.height,0,pt,Ot,null));else if(S.isDataTexture)if(Xt.length>0){z&&rt&&e.texStorage2D(s.TEXTURE_2D,yt,wt,Xt[0].width,Xt[0].height);for(let et=0,K=Xt.length;et<K;et++)ft=Xt[et],z?lt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,Ot,ft.data):e.texImage2D(s.TEXTURE_2D,et,wt,ft.width,ft.height,0,pt,Ot,ft.data);S.generateMipmaps=!1}else z?(rt&&e.texStorage2D(s.TEXTURE_2D,yt,wt,st.width,st.height),lt&&Lt(S,st,pt,Ot)):e.texImage2D(s.TEXTURE_2D,0,wt,st.width,st.height,0,pt,Ot,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,wt,Xt[0].width,Xt[0].height,st.depth);for(let et=0,K=Xt.length;et<K;et++)if(ft=Xt[et],S.format!==Mn)if(pt!==null)if(z){if(lt)if(S.layerUpdates.size>0){let Mt=kc(ft.width,ft.height,S.format,S.type);for(let Ht of S.layerUpdates){let Se=ft.data.subarray(Ht*Mt/ft.data.BYTES_PER_ELEMENT,(Ht+1)*Mt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,Ht,ft.width,ft.height,1,pt,Se)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,st.depth,pt,ft.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,wt,ft.width,ft.height,st.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,ft.width,ft.height,st.depth,pt,Ot,ft.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,wt,ft.width,ft.height,st.depth,0,pt,Ot,ft.data)}else{z&&rt&&e.texStorage2D(s.TEXTURE_2D,yt,wt,Xt[0].width,Xt[0].height);for(let et=0,K=Xt.length;et<K;et++)ft=Xt[et],S.format!==Mn?pt!==null?z?lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,ft.data):e.compressedTexImage2D(s.TEXTURE_2D,et,wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?lt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,ft.width,ft.height,pt,Ot,ft.data):e.texImage2D(s.TEXTURE_2D,et,wt,ft.width,ft.height,0,pt,Ot,ft.data)}else if(S.isDataArrayTexture)if(z){if(rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,wt,st.width,st.height,st.depth),lt)if(S.layerUpdates.size>0){let et=kc(st.width,st.height,S.format,S.type);for(let K of S.layerUpdates){let Mt=st.data.subarray(K*et/st.data.BYTES_PER_ELEMENT,(K+1)*et/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,pt,Ot,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,Ot,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,st.width,st.height,st.depth,0,pt,Ot,st.data);else if(S.isData3DTexture)z?(rt&&e.texStorage3D(s.TEXTURE_3D,yt,wt,st.width,st.height,st.depth),lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,Ot,st.data)):e.texImage3D(s.TEXTURE_3D,0,wt,st.width,st.height,st.depth,0,pt,Ot,st.data);else if(S.isFramebufferTexture){if(rt)if(z)e.texStorage2D(s.TEXTURE_2D,yt,wt,st.width,st.height);else{let et=st.width,K=st.height;for(let Mt=0;Mt<yt;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,wt,et,K,0,pt,Ot,null),et>>=1,K>>=1}}else if(Xt.length>0){if(z&&rt){let et=Fe(Xt[0]);e.texStorage2D(s.TEXTURE_2D,yt,wt,et.width,et.height)}for(let et=0,K=Xt.length;et<K;et++)ft=Xt[et],z?lt&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,pt,Ot,ft):e.texImage2D(s.TEXTURE_2D,et,wt,pt,Ot,ft);S.generateMipmaps=!1}else if(z){if(rt){let et=Fe(st);e.texStorage2D(s.TEXTURE_2D,yt,wt,et.width,et.height)}lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,Ot,st)}else e.texImage2D(s.TEXTURE_2D,0,wt,pt,Ot,st);m(S)&&p(Z),At.__version=Y.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function $(R,S,H){if(S.image.length!==6)return;let Z=Ft(R,S),j=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let Y=n.get(j);if(j.version!==Y.__version||Z===!0){e.activeTexture(s.TEXTURE0+H);let At=oe.getPrimaries(oe.workingColorSpace),at=S.colorSpace===Pn?null:oe.getPrimaries(S.colorSpace),bt=S.colorSpace===Pn||At===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let K=0;K<6;K++)!St&&!st?pt[K]=x(S.image[K],!0,i.maxCubemapSize):pt[K]=st?S.image[K].image:S.image[K],pt[K]=Xe(S,pt[K]);let Ot=pt[0],wt=r.convert(S.format,S.colorSpace),ft=r.convert(S.type),Xt=w(S.internalFormat,wt,ft,S.colorSpace),z=S.isVideoTexture!==!0,rt=Y.__version===void 0||Z===!0,lt=j.dataReady,yt=T(S,Ot);ct(s.TEXTURE_CUBE_MAP,S);let et;if(St){z&&rt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Xt,Ot.width,Ot.height);for(let K=0;K<6;K++){et=pt[K].mipmaps;for(let Mt=0;Mt<et.length;Mt++){let Ht=et[Mt];S.format!==Mn?wt!==null?z?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,Ht.width,Ht.height,wt,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,Xt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,Ht.width,Ht.height,wt,ft,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,Xt,Ht.width,Ht.height,0,wt,ft,Ht.data)}}}else{if(et=S.mipmaps,z&&rt){et.length>0&&yt++;let K=Fe(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(st){z?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pt[K].width,pt[K].height,wt,ft,pt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,pt[K].width,pt[K].height,0,wt,ft,pt[K].data);for(let Mt=0;Mt<et.length;Mt++){let Se=et[Mt].image[K].image;z?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,Se.width,Se.height,wt,ft,Se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,Xt,Se.width,Se.height,0,wt,ft,Se.data)}}else{z?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,ft,pt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,wt,ft,pt[K]);for(let Mt=0;Mt<et.length;Mt++){let Ht=et[Mt];z?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,wt,ft,Ht.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,Xt,wt,ft,Ht.image[K])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),Y.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ot(R,S,H,Z,j,Y){let At=r.convert(H.format,H.colorSpace),at=r.convert(H.type),bt=w(H.internalFormat,At,at,H.colorSpace),St=n.get(S),st=n.get(H);if(st.__renderTarget=S,!St.__hasExternalTextures){let pt=Math.max(1,S.width>>Y),Ot=Math.max(1,S.height>>Y);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,bt,pt,Ot,S.depth,0,At,at,null):e.texImage2D(j,Y,bt,pt,Ot,0,At,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),_t(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,j,st.__webglTexture,0,re(S)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,j,st.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function J(R,S,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){let Z=S.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,Y=M(S.stencilBuffer,j),At=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=re(S);_t(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,Y,S.width,S.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,Y,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Y,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,R)}else{let Z=S.textures;for(let j=0;j<Z.length;j++){let Y=Z[j],At=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),bt=w(Y.internalFormat,At,at,Y.colorSpace),St=re(S);H&&_t(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,St,bt,S.width,S.height):_t(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,St,bt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,bt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let j=Z.__webglTexture,Y=re(S);if(S.depthTexture.format===Ns)_t(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(S.depthTexture.format===Qs)_t(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Tt(R){let S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Z}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?ht(S.__webglFramebuffer[0],R):ht(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=s.createRenderbuffer(),J(S.__webglDepthbuffer[Z],R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Y)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),J(S.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(R,S,H){let Z=n.get(R);S!==void 0&&ot(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Tt(R)}function L(R){let S=R.texture,H=n.get(R),Z=n.get(S);R.addEventListener("dispose",I);let j=R.textures,Y=R.isWebGLCubeRenderTarget===!0,At=j.length>1;if(At||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,a.memory.textures++),Y){H.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[at]=[];for(let bt=0;bt<S.mipmaps.length;bt++)H.__webglFramebuffer[at][bt]=s.createFramebuffer()}else H.__webglFramebuffer[at]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)H.__webglFramebuffer[at]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(At)for(let at=0,bt=j.length;at<bt;at++){let St=n.get(j[at]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&_t(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let at=0;at<j.length;at++){let bt=j[at];H.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[at]);let St=r.convert(bt.format,bt.colorSpace),st=r.convert(bt.type),pt=w(bt.internalFormat,St,st,bt.colorSpace,R.isXRRenderTarget===!0),Ot=re(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,pt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,H.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),J(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),ct(s.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)ot(H.__webglFramebuffer[at][bt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,bt);else ot(H.__webglFramebuffer[at],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let at=0,bt=j.length;at<bt;at++){let St=j[at],st=n.get(St),pt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(pt,st.__webglTexture),ct(pt,St),ot(H.__webglFramebuffer,R,St,s.COLOR_ATTACHMENT0+at,pt,0),m(St)&&p(pt)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),ct(at,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)ot(H.__webglFramebuffer[bt],R,S,s.COLOR_ATTACHMENT0,at,bt);else ot(H.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,at,0);m(S)&&p(at),e.unbindTexture()}R.depthBuffer&&Tt(R)}function fe(R){let S=R.textures;for(let H=0,Z=S.length;H<Z;H++){let j=S[H];if(m(j)){let Y=v(R),At=n.get(j).__webglTexture;e.bindTexture(Y,At),p(Y),e.unbindTexture()}}}let zt=[],gt=[];function mt(R){if(R.samples>0){if(_t(R)===!1){let S=R.textures,H=R.width,Z=R.height,j=s.COLOR_BUFFER_BIT,Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(R),at=S.length>1;if(at)for(let St=0;St<S.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let bt=R.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<S.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let st=n.get(S[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,H,Z,0,0,H,Z,j,s.NEAREST),l===!0&&(zt.length=0,gt.length=0,zt.push(s.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(zt.push(Y),gt.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,gt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let St=0;St<S.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let st=n.get(S[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,st,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function re(R){return Math.min(i.maxSamples,R.samples)}function _t(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Xe(R,S){let H=R.colorSpace,Z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==es&&H!==Pn&&(oe.getTransfer(H)===ge?(Z!==Mn||j!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Re,this.setupRenderTarget=L,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=_t}function Gx(s,t){function e(n,i=Pn){let r,a=oe.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===So)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return s.BYTE;if(n===wc)return s.SHORT;if(n===$s)return s.UNSIGNED_SHORT;if(n===bo)return s.INT;if(n===Oi)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===Js)return s.HALF_FLOAT;if(n===Ec)return s.ALPHA;if(n===Cc)return s.RGB;if(n===Mn)return s.RGBA;if(n===Ns)return s.DEPTH_COMPONENT;if(n===Qs)return s.DEPTH_STENCIL;if(n===To)return s.RED;if(n===Ao)return s.RED_INTEGER;if(n===Rc)return s.RG;if(n===Eo)return s.RG_INTEGER;if(n===Co)return s.RGBA_INTEGER;if(n===Kr||n===Qr||n===jr||n===ta)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Io||n===Po||n===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===Uo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===zo||n===ko||n===Oo||n===Bo||n===Vo||n===Ho||n===Go||n===Wo||n===qo||n===Xo||n===Yo||n===Zo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Ko||n===Qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===tl||n===el||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:Wx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends di{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Kc,p={},v=e.getContextAttributes(),w=null,M=null,T=[],b=[],I=new Jt,D=null,_=new je;_.viewport=new pe;let y=new je;y.viewport=new pe;let E=[_,y],P=new oo,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let $=T[X];return $===void 0&&($=new Vs,T[X]=$),$.getTargetRaySpace()},this.getControllerGrip=function(X){let $=T[X];return $===void 0&&($=new Vs,T[X]=$),$.getGripSpace()},this.getHand=function(X){let $=T[X];return $===void 0&&($=new Vs,T[X]=$),$.getHandSpace()};function N(X){let $=b.indexOf(X.inputSource);if($===-1)return;let ot=T[$];ot!==void 0&&(ot.update(X.inputSource,X.frame,c||a),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",G);for(let X=0;X<T.length;X++){let $=b[X];$!==null&&(b[X]=null,T[X].disconnect($))}F=null,k=null,m.reset();for(let X in p)delete p[X];t.setRenderTarget(w),d=null,u=null,f=null,i=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",U),i.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,J=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?Qs:Ns,J=v.stencil?Ks:Oi);let Tt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Tt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Rn(u.textureWidth,u.textureHeight,{format:Mn,type:Hn,depthTexture:new Vr(u.textureWidth,u.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Rn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Lt.setContext(i),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(X){for(let $=0;$<X.removed.length;$++){let ot=X.removed[$],J=b.indexOf(ot);J>=0&&(b[J]=null,T[J].disconnect(ot))}for(let $=0;$<X.added.length;$++){let ot=X.added[$],J=b.indexOf(ot);if(J===-1){for(let Tt=0;Tt<T.length;Tt++)if(Tt>=b.length){b.push(ot),J=Tt;break}else if(b[Tt]===null){b[Tt]=ot,J=Tt;break}if(J===-1)break}let ht=T[J];ht&&ht.connect(ot)}}let O=new C,Q=new C;function it(X,$,ot){O.setFromMatrixPosition($.matrixWorld),Q.setFromMatrixPosition(ot.matrixWorld);let J=O.distanceTo(Q),ht=$.projectionMatrix.elements,Tt=ot.projectionMatrix.elements,Re=ht[14]/(ht[10]-1),L=ht[14]/(ht[10]+1),fe=(ht[9]+1)/ht[5],zt=(ht[9]-1)/ht[5],gt=(ht[8]-1)/ht[0],mt=(Tt[8]+1)/Tt[0],re=Re*gt,_t=Re*mt,Gt=J/(-gt+mt),Xe=Gt*-gt;if($.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Xe),X.translateZ(Gt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ht[10]===-1)X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Fe=Re+Gt,R=L+Gt,S=re-Xe,H=_t+(J-Xe),Z=fe*L/R*Fe,j=zt*L/R*Fe;X.projectionMatrix.makePerspective(S,H,Z,j,Fe,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function tt(X,$){$===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices($.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let $=X.near,ot=X.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),P.near=y.near=_.near=$,P.far=y.far=_.far=ot,(F!==P.near||k!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,k=P.far),P.layers.mask=X.layers.mask|6,_.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;let J=X.parent,ht=P.cameras;tt(P,J);for(let Tt=0;Tt<ht.length;Tt++)tt(ht[Tt],J);ht.length===2?it(P,_,y):P.projectionMatrix.copy(_.projectionMatrix),ct(X,P,J)};function ct(X,$,ot){ot===null?X.matrix.copy($.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply($.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy($.projectionMatrix),X.projectionMatrixInverse.copy($.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(X){return p[X]};let Ft=null;function Ct(X,$){if(h=$.getViewerPose(c||a),g=$,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let J=!1;ot.length!==P.cameras.length&&(P.cameras.length=0,J=!0);for(let L=0;L<ot.length;L++){let fe=ot[L],zt=null;if(d!==null)zt=d.getViewport(fe);else{let mt=f.getViewSubImage(u,fe);zt=mt.viewport,L===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let gt=E[L];gt===void 0&&(gt=new je,gt.layers.enable(L),gt.viewport=new pe,E[L]=gt),gt.matrix.fromArray(fe.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(fe.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(zt.x,zt.y,zt.width,zt.height),L===0&&(P.matrix.copy(gt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),J===!0&&P.cameras.push(gt)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let L=f.getDepthInformation(ot[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let L=0;L<ot.length;L++){let fe=ot[L].camera;if(fe){let zt=p[fe];zt||(zt=new Hr,p[fe]=zt);let gt=f.getCameraImage(fe);zt.sourceTexture=gt}}}}for(let ot=0;ot<T.length;ot++){let J=b[ot],ht=T[ot];J!==null&&ht!==void 0&&ht.update(J,$,c||a)}Ft&&Ft(X,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Lt=new Sf;Lt.setAnimationLoop(Ct),this.setAnimationLoop=function(X){Ft=X},this.dispose=function(){}}},ps=new cn,Xx=new Wt;function Yx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,ps.copy(M),ps.x*=-1,ps.y*=-1,ps.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(ps)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zx(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let M=w.program;n.uniformBlockBinding(v,M)}function c(v,w){let M=i[v.id];M===void 0&&(g(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(v,T);let b=t.render.frame;r[v.id]!==b&&(u(v),r[v.id]=b)}function h(v){let w=f();v.__bindingPointIndex=w;let M=s.createBuffer(),T=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,M),M}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let w=i[v.id],M=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,I=M.length;b<I;b++){let D=Array.isArray(M[b])?M[b]:[M[b]];for(let _=0,y=D.length;_<y;_++){let E=D[_];if(d(E,b,_,T)===!0){let P=E.__offset,F=Array.isArray(E.value)?E.value:[E.value],k=0;for(let N=0;N<F.length;N++){let U=F[N],G=x(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,P+k,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,k),k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,w,M,T){let b=v.value,I=w+"_"+M;if(T[I]===void 0)return typeof b=="number"||typeof b=="boolean"?T[I]=b:T[I]=b.clone(),!0;{let D=T[I];if(typeof b=="number"||typeof b=="boolean"){if(D!==b)return T[I]=b,!0}else if(D.equals(b)===!1)return D.copy(b),!0}return!1}function g(v){let w=v.uniforms,M=0,T=16;for(let I=0,D=w.length;I<D;I++){let _=Array.isArray(w[I])?w[I]:[w[I]];for(let y=0,E=_.length;y<E;y++){let P=_[y],F=Array.isArray(P.value)?P.value:[P.value];for(let k=0,N=F.length;k<N;k++){let U=F[k],G=x(U),O=M%T,Q=O%G.boundary,it=O+Q;M+=Q,it!==0&&T-it<G.storage&&(M+=T-it),P.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=G.storage}}}let b=M%T;return b>0&&(M+=T-b),v.__size=M,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),w}function m(v){let w=v.target;w.removeEventListener("dispose",m);let M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var ll=class{constructor(t={}){let{canvas:e=Zu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=rn;let b=0,I=0,D=null,_=-1,y=null,E=new pe,P=new pe,F=null,k=new Nt(0),N=0,U=e.width,G=e.height,O=1,Q=null,it=null,tt=new pe(0,0,U,G),ct=new pe(0,0,U,G),Ft=!1,Ct=new Gs,Lt=!1,X=!1,$=new Wt,ot=new C,J=new pe,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Re(){return D===null?O:1}let L=n;function fe(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",et,!1),L===null){let B="webgl2";if(L=fe(B,A),L===null)throw fe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let zt,gt,mt,re,_t,Gt,Xe,Fe,R,S,H,Z,j,Y,At,at,bt,St,st,pt,Ot,wt,ft,Xt;function z(){zt=new fg(L),zt.init(),wt=new Gx(L,zt),gt=new rg(L,zt,t,wt),mt=new Vx(L,zt),gt.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),re=new mg(L),_t=new Cx,Gt=new Hx(L,zt,mt,_t,gt,wt,re),Xe=new og(M),Fe=new ug(M),R=new Mp(L),ft=new ig(L,R),S=new dg(L,R,re,ft),H=new xg(L,S,R,re),st=new gg(L,gt,Gt),at=new ag(_t),Z=new Ex(M,Xe,Fe,zt,gt,ft,at),j=new Yx(M,_t),Y=new Ix,At=new Nx(zt),St=new ng(M,Xe,Fe,mt,H,d,l),bt=new Ox(M,H,gt),Xt=new Zx(L,re,gt,mt),pt=new sg(L,zt,re),Ot=new pg(L,zt,re),re.programs=Z.programs,M.capabilities=gt,M.extensions=zt,M.properties=_t,M.renderLists=Y,M.shadowMap=bt,M.state=mt,M.info=re}z();let rt=new Qc(M,L);this.xr=rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(U,G,!1))},this.getSize=function(A){return A.set(U,G)},this.setSize=function(A,B,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,G=B,e.width=Math.floor(A*O),e.height=Math.floor(B*O),W===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(U*O,G*O).floor()},this.setDrawingBufferSize=function(A,B,W){U=A,G=B,O=W,e.width=Math.floor(A*W),e.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(tt)},this.setViewport=function(A,B,W,q){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,B,W,q),mt.viewport(E.copy(tt).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,B,W,q){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,B,W,q),mt.scissor(P.copy(ct).multiplyScalar(O).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(A){mt.setScissorTest(Ft=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,W=!0){let q=0;if(A){let V=!1;if(D!==null){let nt=D.texture.format;V=nt===Co||nt===Eo||nt===Ao}if(V){let nt=D.texture.type,dt=nt===Hn||nt===Oi||nt===$s||nt===Ks||nt===So||nt===wo,vt=St.getClearColor(),xt=St.getClearAlpha(),kt=vt.r,Bt=vt.g,Rt=vt.b;dt?(g[0]=kt,g[1]=Bt,g[2]=Rt,g[3]=xt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=kt,x[1]=Bt,x[2]=Rt,x[3]=xt,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}B&&(q|=L.DEPTH_BUFFER_BIT),W&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),St.dispose(),Y.dispose(),At.dispose(),_t.dispose(),Xe.dispose(),Fe.dispose(),H.dispose(),ft.dispose(),Xt.dispose(),Z.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Yn),rt.removeEventListener("sessionend",Ah),Xi.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=re.autoReset,B=bt.enabled,W=bt.autoUpdate,q=bt.needsUpdate,V=bt.type;z(),re.autoReset=A,bt.enabled=B,bt.autoUpdate=W,bt.needsUpdate=q,bt.type=V}function et(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function K(A){let B=A.target;B.removeEventListener("dispose",K),Mt(B)}function Mt(A){Ht(A),_t.remove(A)}function Ht(A){let B=_t.get(A).programs;B!==void 0&&(B.forEach(function(W){Z.releaseProgram(W)}),A.isShaderMaterial&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,q,V,nt){B===null&&(B=ht);let dt=V.isMesh&&V.matrixWorld.determinant()<0,vt=yd(A,B,W,q,V);mt.setMaterial(q,dt);let xt=W.index,kt=1;if(q.wireframe===!0){if(xt=S.getWireframeAttribute(W),xt===void 0)return;kt=2}let Bt=W.drawRange,Rt=W.attributes.position,ne=Bt.start*kt,ye=(Bt.start+Bt.count)*kt;nt!==null&&(ne=Math.max(ne,nt.start*kt),ye=Math.min(ye,(nt.start+nt.count)*kt)),xt!==null?(ne=Math.max(ne,0),ye=Math.min(ye,xt.count)):Rt!=null&&(ne=Math.max(ne,0),ye=Math.min(ye,Rt.count));let Le=ye-ne;if(Le<0||Le===1/0)return;ft.setup(V,q,vt,W,xt);let Ae,_e=pt;if(xt!==null&&(Ae=R.get(xt),_e=Ot,_e.setIndex(Ae)),V.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*Re()),_e.setMode(L.LINES)):_e.setMode(L.TRIANGLES);else if(V.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),mt.setLineWidth(Dt*Re()),V.isLineSegments?_e.setMode(L.LINES):V.isLineLoop?_e.setMode(L.LINE_LOOP):_e.setMode(L.LINE_STRIP)}else V.isPoints?_e.setMode(L.POINTS):V.isSprite&&_e.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))_e.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Dt=V._multiDrawStarts,Ie=V._multiDrawCounts,he=V._multiDrawCount,mn=xt?R.get(xt).bytesPerElement:1,_s=_t.get(q).currentProgram.getUniforms();for(let gn=0;gn<he;gn++)_s.setValue(L,"_gl_DrawID",gn),_e.render(Dt[gn]/mn,Ie[gn])}else if(V.isInstancedMesh)_e.renderInstances(ne,Le,V.count);else if(W.isInstancedBufferGeometry){let Dt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,Dt);_e.renderInstances(ne,Le,Ie)}else _e.render(ne,Le)};function Se(A,B,W){A.transparent===!0&&A.side===Ne&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,xa(A,B,W),A.side=fi,A.needsUpdate=!0,xa(A,B,W),A.side=Ne):xa(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),p=At.get(W),p.init(B),w.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),A!==W&&A.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let q=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let nt=V.material;if(nt)if(Array.isArray(nt))for(let dt=0;dt<nt.length;dt++){let vt=nt[dt];Se(vt,W,V),q.add(vt)}else Se(nt,W,V),q.add(nt)}),p=w.pop(),q},this.compileAsync=function(A,B,W=null){let q=this.compile(A,B,W);return new Promise(V=>{function nt(){if(q.forEach(function(dt){_t.get(dt).currentProgram.isReady()&&q.delete(dt)}),q.size===0){V(A);return}setTimeout(nt,10)}zt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let de=null;function ri(A){de&&de(A)}function Yn(){Xi.stop()}function Ah(){Xi.start()}let Xi=new Sf;Xi.setAnimationLoop(ri),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(A){de=A,rt.setAnimationLoop(A),A===null?Xi.stop():Xi.start()},rt.addEventListener("sessionstart",Yn),rt.addEventListener("sessionend",Ah),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,B,D),p=At.get(A,w.length),p.init(B),w.push(p),$.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ct.setFromProjectionMatrix($,zn,B.reversedDepth),X=this.localClippingEnabled,Lt=at.init(this.clippingPlanes,X),m=Y.get(A,v.length),m.init(),v.push(m),rt.enabled===!0&&rt.isPresenting===!0){let nt=M.xr.getDepthSensingMesh();nt!==null&&Nl(nt,B,-1/0,M.sortObjects)}Nl(A,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Q,it),Tt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Tt&&St.addToRenderList(m,A),this.info.render.frame++,Lt===!0&&at.beginShadows();let W=p.state.shadowsArray;bt.render(W,A,B),Lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(p.setupLights(),B.isArrayCamera){let nt=B.cameras;if(V.length>0)for(let dt=0,vt=nt.length;dt<vt;dt++){let xt=nt[dt];Ch(q,V,A,xt)}Tt&&St.render(A);for(let dt=0,vt=nt.length;dt<vt;dt++){let xt=nt[dt];Eh(m,A,xt,xt.viewport)}}else V.length>0&&Ch(q,V,A,B),Tt&&St.render(A),Eh(m,A,B);D!==null&&I===0&&(Gt.updateMultisampleRenderTarget(D),Gt.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(M,A,B),ft.resetDefaultState(),_=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],Lt===!0&&at.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Nl(A,B,W,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ct.intersectsSprite(A)){q&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);let dt=H.update(A),vt=A.material;vt.visible&&m.push(A,dt,vt,W,J.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ct.intersectsObject(A))){let dt=H.update(A),vt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),J.copy(dt.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(vt)){let xt=dt.groups;for(let kt=0,Bt=xt.length;kt<Bt;kt++){let Rt=xt[kt],ne=vt[Rt.materialIndex];ne&&ne.visible&&m.push(A,dt,ne,W,J.z,Rt)}}else vt.visible&&m.push(A,dt,vt,W,J.z,null)}}let nt=A.children;for(let dt=0,vt=nt.length;dt<vt;dt++)Nl(nt[dt],B,W,q)}function Eh(A,B,W,q){let V=A.opaque,nt=A.transmissive,dt=A.transparent;p.setupLightsView(W),Lt===!0&&at.setGlobalState(M.clippingPlanes,W),q&&mt.viewport(E.copy(q)),V.length>0&&ga(V,B,W),nt.length>0&&ga(nt,B,W),dt.length>0&&ga(dt,B,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ch(A,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Rn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Js:Hn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let nt=p.state.transmissionRenderTarget[q.id],dt=q.viewport||E;nt.setSize(dt.z*M.transmissionResolutionScale,dt.w*M.transmissionResolutionScale);let vt=M.getRenderTarget(),xt=M.getActiveCubeFace(),kt=M.getActiveMipmapLevel();M.setRenderTarget(nt),M.getClearColor(k),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),Tt&&St.render(W);let Bt=M.toneMapping;M.toneMapping=xi;let Rt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Lt===!0&&at.setGlobalState(M.clippingPlanes,q),ga(A,W,q),Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let ye=0,Le=B.length;ye<Le;ye++){let Ae=B[ye],_e=Ae.object,Dt=Ae.geometry,Ie=Ae.material,he=Ae.group;if(Ie.side===Ne&&_e.layers.test(q.layers)){let mn=Ie.side;Ie.side=Ze,Ie.needsUpdate=!0,Rh(_e,W,q,Dt,Ie,he),Ie.side=mn,Ie.needsUpdate=!0,ne=!0}}ne===!0&&(Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt))}M.setRenderTarget(vt,xt,kt),M.setClearColor(k,N),Rt!==void 0&&(q.viewport=Rt),M.toneMapping=Bt}function ga(A,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let V=0,nt=A.length;V<nt;V++){let dt=A[V],vt=dt.object,xt=dt.geometry,kt=dt.group,Bt=dt.material;Bt.allowOverride===!0&&q!==null&&(Bt=q),vt.layers.test(W.layers)&&Rh(vt,B,W,xt,Bt,kt)}}function Rh(A,B,W,q,V,nt){A.onBeforeRender(M,B,W,q,V,nt),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(M,B,W,q,A,nt),V.transparent===!0&&V.side===Ne&&V.forceSinglePass===!1?(V.side=Ze,V.needsUpdate=!0,M.renderBufferDirect(W,B,q,V,A,nt),V.side=fi,V.needsUpdate=!0,M.renderBufferDirect(W,B,q,V,A,nt),V.side=Ne):M.renderBufferDirect(W,B,q,V,A,nt),A.onAfterRender(M,B,W,q,V,nt)}function xa(A,B,W){B.isScene!==!0&&(B=ht);let q=_t.get(A),V=p.state.lights,nt=p.state.shadowsArray,dt=V.state.version,vt=Z.getParameters(A,V.state,nt,B,W),xt=Z.getProgramCacheKey(vt),kt=q.programs;q.environment=A.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(A.isMeshStandardMaterial?Fe:Xe).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",K),kt=new Map,q.programs=kt);let Bt=kt.get(xt);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===dt)return Ph(A,vt),Bt}else vt.uniforms=Z.getUniforms(A),A.onBeforeCompile(vt,M),Bt=Z.acquireProgram(vt,xt),kt.set(xt,Bt),q.uniforms=vt.uniforms;let Rt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=at.uniform),Ph(A,vt),q.needsLights=vd(A),q.lightsStateVersion=dt,q.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function Ih(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=er.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Ph(A,B){let W=_t.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function yd(A,B,W,q,V){B.isScene!==!0&&(B=ht),Gt.resetTextureUnits();let nt=B.fog,dt=q.isMeshStandardMaterial?B.environment:null,vt=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:es,xt=(q.isMeshStandardMaterial?Fe:Xe).get(q.envMap||dt),kt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Rt=!!W.morphAttributes.position,ne=!!W.morphAttributes.normal,ye=!!W.morphAttributes.color,Le=xi;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Le=M.toneMapping);let Ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=Ae!==void 0?Ae.length:0,Dt=_t.get(q),Ie=p.state.lights;if(Lt===!0&&(X===!0||A!==y)){let nn=A===y&&q.id===_;at.setState(q,A,nn)}let he=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ie.state.version||Dt.outputColorSpace!==vt||V.isBatchedMesh&&Dt.batching===!1||!V.isBatchedMesh&&Dt.batching===!0||V.isBatchedMesh&&Dt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Dt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Dt.instancing===!1||!V.isInstancedMesh&&Dt.instancing===!0||V.isSkinnedMesh&&Dt.skinning===!1||!V.isSkinnedMesh&&Dt.skinning===!0||V.isInstancedMesh&&Dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Dt.instancingMorph===!1&&V.morphTexture!==null||Dt.envMap!==xt||q.fog===!0&&Dt.fog!==nt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==at.numPlanes||Dt.numIntersection!==at.numIntersection)||Dt.vertexAlphas!==kt||Dt.vertexTangents!==Bt||Dt.morphTargets!==Rt||Dt.morphNormals!==ne||Dt.morphColors!==ye||Dt.toneMapping!==Le||Dt.morphTargetsCount!==_e)&&(he=!0):(he=!0,Dt.__version=q.version);let mn=Dt.currentProgram;he===!0&&(mn=xa(q,B,V));let _s=!1,gn=!1,_r=!1,Pe=mn.getUniforms(),An=Dt.uniforms;if(mt.useProgram(mn.program)&&(_s=!0,gn=!0,_r=!0),q.id!==_&&(_=q.id,gn=!0),_s||y!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pe.setValue(L,"projectionMatrix",A.projectionMatrix),Pe.setValue(L,"viewMatrix",A.matrixWorldInverse);let on=Pe.map.cameraPosition;on!==void 0&&on.setValue(L,ot.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&Pe.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Pe.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,gn=!0,_r=!0)}if(V.isSkinnedMesh){Pe.setOptional(L,V,"bindMatrix"),Pe.setOptional(L,V,"bindMatrixInverse");let nn=V.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Pe.setValue(L,"boneTexture",nn.boneTexture,Gt))}V.isBatchedMesh&&(Pe.setOptional(L,V,"batchingTexture"),Pe.setValue(L,"batchingTexture",V._matricesTexture,Gt),Pe.setOptional(L,V,"batchingIdTexture"),Pe.setValue(L,"batchingIdTexture",V._indirectTexture,Gt),Pe.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Pe.setValue(L,"batchingColorTexture",V._colorsTexture,Gt));let En=W.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&st.update(V,W,mn),(gn||Dt.receiveShadow!==V.receiveShadow)&&(Dt.receiveShadow=V.receiveShadow,Pe.setValue(L,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(An.envMap.value=xt,An.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),gn&&(Pe.setValue(L,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&_d(An,_r),nt&&q.fog===!0&&j.refreshFogUniforms(An,nt),j.refreshMaterialUniforms(An,q,O,G,p.state.transmissionRenderTarget[A.id]),er.upload(L,Ih(Dt),An,Gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(er.upload(L,Ih(Dt),An,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Pe.setValue(L,"center",V.center),Pe.setValue(L,"modelViewMatrix",V.modelViewMatrix),Pe.setValue(L,"normalMatrix",V.normalMatrix),Pe.setValue(L,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let nn=q.uniformsGroups;for(let on=0,zl=nn.length;on<zl;on++){let Yi=nn[on];Xt.update(Yi,mn),Xt.bind(Yi,mn)}}return mn}function _d(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function vd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,B,W){let q=_t.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_t.get(A.texture).__webglTexture=B,_t.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let W=_t.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let Md=L.createFramebuffer();this.setRenderTarget=function(A,B=0,W=0){D=A,b=B,I=W;let q=!0,V=null,nt=!1,dt=!1;if(A){let xt=_t.get(A);if(xt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(xt.__webglFramebuffer===void 0)Gt.setupRenderTarget(A);else if(xt.__hasExternalTextures)Gt.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Rt=A.depthTexture;if(xt.__boundDepthTexture!==Rt){if(Rt!==null&&_t.has(Rt)&&(A.width!==Rt.image.width||A.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(dt=!0);let Bt=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?V=Bt[B][W]:V=Bt[B],nt=!0):A.samples>0&&Gt.useMultisampledRTT(A)===!1?V=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[W]:V=Bt,E.copy(A.viewport),P.copy(A.scissor),F=A.scissorTest}else E.copy(tt).multiplyScalar(O).floor(),P.copy(ct).multiplyScalar(O).floor(),F=Ft;if(W!==0&&(V=Md),mt.bindFramebuffer(L.FRAMEBUFFER,V)&&q&&mt.drawBuffers(A,V),mt.viewport(E),mt.scissor(P),mt.setScissorTest(F),nt){let xt=_t.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,xt.__webglTexture,W)}else if(dt){let xt=B;for(let kt=0;kt<A.textures.length;kt++){let Bt=_t.get(A.textures[kt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+kt,Bt.__webglTexture,W,xt)}}else if(A!==null&&W!==0){let xt=_t.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(A,B,W,q,V,nt,dt,vt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){mt.bindFramebuffer(L.FRAMEBUFFER,xt);try{let kt=A.textures[vt],Bt=kt.format,Rt=kt.type;if(!gt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&W>=0&&W<=A.height-V&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(B,W,q,V,wt.convert(Bt),wt.convert(Rt),nt))}finally{let kt=D!==null?_t.get(D).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,q,V,nt,dt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt)if(B>=0&&B<=A.width-q&&W>=0&&W<=A.height-V){mt.bindFramebuffer(L.FRAMEBUFFER,xt);let kt=A.textures[vt],Bt=kt.format,Rt=kt.type;if(!gt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.bufferData(L.PIXEL_PACK_BUFFER,nt.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(B,W,q,V,wt.convert(Bt),wt.convert(Rt),0);let ye=D!==null?_t.get(D).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,ye);let Le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $u(L,Le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,nt),L.deleteBuffer(ne),L.deleteSync(Le),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,W=0){let q=Math.pow(2,-W),V=Math.floor(A.image.width*q),nt=Math.floor(A.image.height*q),dt=B!==null?B.x:0,vt=B!==null?B.y:0;Gt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,dt,vt,V,nt),mt.unbindTexture()};let bd=L.createFramebuffer(),Sd=L.createFramebuffer();this.copyTextureToTexture=function(A,B,W=null,q=null,V=0,nt=null){nt===null&&(V!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=V,V=0):nt=0);let dt,vt,xt,kt,Bt,Rt,ne,ye,Le,Ae=A.isCompressedTexture?A.mipmaps[nt]:A.image;if(W!==null)dt=W.max.x-W.min.x,vt=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,kt=W.min.x,Bt=W.min.y,Rt=W.isBox3?W.min.z:0;else{let En=Math.pow(2,-V);dt=Math.floor(Ae.width*En),vt=Math.floor(Ae.height*En),A.isDataArrayTexture?xt=Ae.depth:A.isData3DTexture?xt=Math.floor(Ae.depth*En):xt=1,kt=0,Bt=0,Rt=0}q!==null?(ne=q.x,ye=q.y,Le=q.z):(ne=0,ye=0,Le=0);let _e=wt.convert(B.format),Dt=wt.convert(B.type),Ie;B.isData3DTexture?(Gt.setTexture3D(B,0),Ie=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Gt.setTexture2DArray(B,0),Ie=L.TEXTURE_2D_ARRAY):(Gt.setTexture2D(B,0),Ie=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let he=L.getParameter(L.UNPACK_ROW_LENGTH),mn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_s=L.getParameter(L.UNPACK_SKIP_PIXELS),gn=L.getParameter(L.UNPACK_SKIP_ROWS),_r=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ae.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,kt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rt);let Pe=A.isDataArrayTexture||A.isData3DTexture,An=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let En=_t.get(A),nn=_t.get(B),on=_t.get(En.__renderTarget),zl=_t.get(nn.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,on.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,zl.__webglFramebuffer);for(let Yi=0;Yi<xt;Yi++)Pe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,V,Rt+Yi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,nt,Le+Yi)),L.blitFramebuffer(kt,Bt,dt,vt,ne,ye,dt,vt,L.DEPTH_BUFFER_BIT,L.NEAREST);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||_t.has(A)){let En=_t.get(A),nn=_t.get(B);mt.bindFramebuffer(L.READ_FRAMEBUFFER,bd),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Sd);for(let on=0;on<xt;on++)Pe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,En.__webglTexture,V,Rt+on):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,En.__webglTexture,V),An?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,nt,Le+on):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,nt),V!==0?L.blitFramebuffer(kt,Bt,dt,vt,ne,ye,dt,vt,L.COLOR_BUFFER_BIT,L.NEAREST):An?L.copyTexSubImage3D(Ie,nt,ne,ye,Le+on,kt,Bt,dt,vt):L.copyTexSubImage2D(Ie,nt,ne,ye,kt,Bt,dt,vt);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else An?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ie,nt,ne,ye,Le,dt,vt,xt,_e,Dt,Ae.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Ie,nt,ne,ye,Le,dt,vt,xt,_e,Ae.data):L.texSubImage3D(Ie,nt,ne,ye,Le,dt,vt,xt,_e,Dt,Ae):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,nt,ne,ye,dt,vt,_e,Dt,Ae.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,nt,ne,ye,Ae.width,Ae.height,_e,Ae.data):L.texSubImage2D(L.TEXTURE_2D,nt,ne,ye,dt,vt,_e,Dt,Ae);L.pixelStorei(L.UNPACK_ROW_LENGTH,he),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_s),L.pixelStorei(L.UNPACK_SKIP_ROWS,gn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_r),nt===0&&B.generateMipmaps&&L.generateMipmap(Ie),mt.unbindTexture()},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&Gt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Gt.setTextureCube(A,0):A.isData3DTexture?Gt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Gt.setTexture2DArray(A,0):Gt.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){b=0,I=0,D=null,mt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Cf=s=>{let t=typeof atob=="function"?Uint8Array.from(atob(s),e=>e.charCodeAt(0)):Buffer.from(s,"base64");return new Int16Array(t.buffer,t.byteOffset,t.byteLength>>1)},ul=class{constructor(t){this.bones=t.bones,this.ball=t.ball,this.ankle=t.ankle,this.skeleton=t.skeleton,this.clips={};let e=this.bones.map(n=>this.bones.indexOf(n.endsWith("_l")?n.slice(0,-1)+"r":n.endsWith("_r")?n.slice(0,-1)+"l":n));for(let[n,i]of Object.entries(t.clips))this.clips[n]={...i,q:Float32Array.from(Cf(i.q),r=>r/32767),r:Float32Array.from(Cf(i.r),r=>r/8e3)};for(let n of["shot","pass"]){let i=this.clips[n],r=this.bones.length,a=new Float32Array(i.q.length),o=Float32Array.from(i.r,(l,c)=>c%3?l:-l);for(let l=0;l<i.n;l++)for(let c=0;c<r;c++){let h=(l*r+c)*4,f=(l*r+e[c])*4;a[h]=i.q[f],a[h+1]=-i.q[f+1],a[h+2]=-i.q[f+2],a[h+3]=i.q[f+3]}this.clips[n+"_l"]={...i,q:a,r:o,contact:{l:i.contact.r,r:i.contact.l},foot:[-i.foot[0],i.foot[1],i.foot[2]]}}for(let n of Object.values(this.clips))if(n.speed){let i=n.contact.l[0];n.shift=i;let r=a=>(a%1+1)%1;n.win={l:[0,n.contact.l[1]-i],r:[r(n.contact.r[0]-i),r(n.contact.r[0]-i)+n.contact.r[1]-n.contact.r[0]]}}}pose(){return{q:this.bones.map(()=>new It),r:new C}}sample(t,e,n,i){let r=this.clips[t],a=this.bones.length,o=r.n,l,c;n?(e=(e%o+o)%o,l=Math.floor(e)%o,c=(l+1)%o):(e=Math.max(0,Math.min(o-1.001,e)),l=Math.floor(e),c=l+1);let h=e-Math.floor(e);for(let f=0;f<a;f++){let u=(l*a+f)*4,d=(c*a+f)*4,g=r.q,x=g[u]*g[d]+g[u+1]*g[d+1]+g[u+2]*g[d+2]+g[u+3]*g[d+3]<0?-h:h,m=1-h;i.q[f].set(g[u]*m+g[d]*x,g[u+1]*m+g[d+1]*x,g[u+2]*m+g[d+2]*x,g[u+3]*m+g[d+3]*x).normalize()}return i.r.set(r.r[l*3]*(1-h)+r.r[c*3]*h,r.r[l*3+1]*(1-h)+r.r[c*3+1]*h,r.r[l*3+2]*(1-h)+r.r[c*3+2]*h),i}phase(t,e,n){let i=this.clips[t];return this.sample(t,(e+i.shift)*i.n,!0,n)}mix(t,e,n){for(let i=0;i<t.q.length;i++)t.q[i].slerp(e.q[i],n);return t.r.lerp(e.r,n),t}};async function If(s){let t=new Uint8Array(s);return t[0]!==31||t[1]!==139?t:new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}function Pf(s){let t=new DataView(s.buffer,s.byteOffset).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(s.subarray(4,4+t))),n=4+t;return{H:e,ints:a=>{let[o,l,c,h]=e.A[a],f=new Int32Array(l*c),u=32-h*8,d=n+o;for(let g=0;g<c;g++){let x=d,m=d+l;d+=l*h;let p=0;for(let v=0;v<l;v++){let w=h===2?s[x+v]|s[m+v]<<8:s[x+v];p+=w&1?-(w+1)/2:w/2,f[v*c+g]=p<<u>>u}}return f},index:a=>{let[o,l]=e.A[a],c=new Uint16Array(l),h=n+o,f=h+l,u=0;for(let d=0;d<l;d++){let g=s[h+d]|s[f+d]<<8,x=u-(g&1?-(g+1)/2:g/2);c[d]=x,x===u&&u++}return c}}}var Rf=s=>{let t=new Uint8Array(s.buffer),e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)};function Lf({H:s,ints:t}){let e=s.motion,n={};for(let[i,r]of Object.entries(e.clips))n[i]={...r,q:Rf(Int16Array.from(t(i+"_q"))),r:Rf(Int16Array.from(t(i+"_r")))};return new ul({...e,clips:n})}var Yt=.11,na=9.81,hn=11,Et={half:3.66,h:2.44,post:.06,z:10.94,top:1.5,depth:2.05},Uf=.0135,Ff=.0046,fl=.5,$x=.75,Nf=.6,dl=(s,t,e)=>s<t?t:s>e?e:s,De=new C,Ce=new C,th=new C,t1=new C,Df=new It,Bi=class{constructor(){this.p=new C(0,Yt,0),this.v=new C,this.w=new C,this.q=new It,this.events=[],this.reset()}reset(){this.p.set(0,Yt,0),this.v.set(0,0,0),this.w.set(0,0,0),this.goal=!1,this.inside=!1,this.under=!1,this.wide=!1,this.held=!1,this.events.length=0}strike(t,e){this.v.copy(t),this.w.copy(e)}get rolling(){return this.p.y<=Yt+.004&&Math.abs(this.v.y)<.35}hit(t,e,n,i,r,a){Ce.set(t,e,n),a&&this.v.sub(a);let o=this.v.dot(Ce);if(o>=0)return a&&this.v.add(a),0;th.copy(Ce).multiplyScalar(-Yt),De.copy(this.w).cross(th).add(this.v),De.addScaledVector(Ce,-De.dot(Ce));let l=De.length(),c=-(1+i)*o;if(this.v.addScaledVector(Ce,c),l>1e-5){let h=Math.min(r*c,l*.4);De.multiplyScalar(-h/l),this.v.add(De),this.w.add(th.cross(De).multiplyScalar(1.5/(Yt*Yt)))}return a&&this.v.add(a),-o}capsule(t,e,n,i,r,a,o,l,c,h){let f=this.p;De.set(i-t,r-e,a-n);let u=dl(((f.x-t)*De.x+(f.y-e)*De.y+(f.z-n)*De.z)/(De.lengthSq()||1),0,1),d=f.x-t-De.x*u,g=f.y-e-De.y*u,x=f.z-n-De.z*u,m=Math.hypot(d,g,x);return m>=Yt+o||m<1e-6?0:(f.x+=d/m*(Yt+o-m),f.y+=g/m*(Yt+o-m),f.z+=x/m*(Yt+o-m),this.hit(d/m,g/m,x/m,l,c,h))}step(t,e,n){if(this.held)return;let i=Math.max(1,Math.ceil(this.v.length()*t/.045));for(let r=0;r<i;r++)if(this.sub(t/i),n&&n((r+1)/i),this.held)return;e&&e.catch(this,t)}sub(t){let{p:e,v:n,w:i}=this,r=n.length(),a=this.rolling;if(n.addScaledVector(n,-Uf*r*t),De.copy(i).cross(n).multiplyScalar(Ff*t),a&&(De.y=0),n.add(De),a){e.y=Yt,n.y=0;let u=n.x+i.z*Yt,d=n.z-i.x*Yt,g=Math.hypot(u,d);if(g>.02){let p=Math.min(fl*na*t,g*.4),v=-u/g*p,w=-d/g*p;n.x+=v,n.z+=w,i.z+=v*1.5/Yt,i.x-=w*1.5/Yt}let x=Math.hypot(n.x,n.z),m=x>0?Math.max(0,x-$x*t)/x:0;n.x*=m,n.z*=m,g<=.05&&(i.x=n.z/Yt,i.z=-n.x/Yt),i.y*=Math.exp(-2.5*t)}else n.y-=na*t,i.multiplyScalar(Math.exp(-.12*t));let o=e.z,l=e.x,c=e.y;if(e.addScaledVector(n,t),e.y<Yt){e.y=Yt;let u=this.hit(0,1,0,Nf,fl);u>.9&&this.events.push({type:"bounce",e:u}),n.y<.35&&(n.y=0)}Math.abs(e.z-Et.z)<.35&&Math.abs(e.x)<4.1&&e.y<2.9&&this.frame(),o<=Et.z&&e.z>Et.z?this.under=Math.abs(e.x)<Et.half+Et.post&&e.y<Et.h+Et.post:o>Et.z&&e.z<=Et.z&&(this.under=!1);let h=hn+Yt;if(o<=h&&e.z>h){let u=(h-o)/(e.z-o||1),d=l+(e.x-l)*u,g=c+(e.y-c)*u;Math.abs(d)<Et.half&&g<Et.h?(this.inside=!0,this.goal||(this.goal=!0,this.events.push({type:"goal",x:d,y:g,v:n.length()}))):this.wide||(this.wide=!0,this.events.push({type:"wide",x:d,y:g}))}o>hn&&e.z<=hn&&(this.inside=!1);for(let[u,d,g]of[["x",13,1],["x",13,-1],["z",17.2,1],["z",12,-1]])e[u]*g>d-Yt&&(u==="x"||e.y<1.2)&&(e[u]=g*(d-Yt),n[u]*g>0&&(n[u]*=-.4,this.events.push({type:"board",e:Math.abs(n[u])})));let f=i.length();f>1e-4&&(Df.setFromAxisAngle(De.copy(i).multiplyScalar(1/f),f*t),this.q.premultiply(Df).normalize())}frame(){let t=Et.half+Et.post,e=Et.h+Et.post,n=Et.z,i=Et.post,r=Math.max(this.capsule(-t,0,n,-t,e,n,i,.74,.25),this.capsule(t,0,n,t,e,n,i,.74,.25),this.capsule(-t,e,n,t,e,n,i,.74,.25));r>.6&&this.events.push({type:"post",e:r,x:this.p.x,y:this.p.y,bar:this.p.y>Et.h-.1})}},pl=class{constructor(){this.x=[],this.pin=[],this.sheets=[];let t=Et.half+Et.post,e=Et.h+Et.post,n=Et.z,i=[[n,e],[n+Et.top,e-.02],[n+Et.depth,.02]],r=28,a=6,o=10,l=[];for(let c=0;c<=a;c++)l.push([n+Et.top*c/a,e-.02*c/a]);for(let c=1;c<=o;c++){let h=c/o;l.push([i[1][0]+(i[2][0]-i[1][0])*h,i[1][1]+(i[2][1]-i[1][1])*h])}this.sheet(r,l.length-1,(c,h)=>[-t+2*t*c/r,l[h][1],l[h][0]],(c,h)=>h===0||h===l.length-1||h===a&&(c===0||c===r)||c===0||c===r?1:0,1.035);for(let c of[-1,1])this.sheet(8,10,(h,f)=>{let u=e-(e-.02)*f/10,d=n+Et.top+(Et.depth-Et.top)*f/10;return[c*t,u,n+(d-n)*h/8]},(h,f)=>h===0||f===10||f===0||h===8?1:0,1.03,c);this.n=this.x.length/3,this.p=Float32Array.from(this.x),this.o=Float32Array.from(this.x),this.home=Float32Array.from(this.x),this.L=Float32Array.from(this.links.map(c=>c[2])),this.I=Uint16Array.from(this.links.flatMap(c=>[c[0],c[1]])),this.awake=0;for(let c=0;c<240;c++)this.relax(1/120,3,.96);this.rest=this.p.slice(),this.o.set(this.p)}sheet(t,e,n,i,r,a=0){let o=this.x.length/3,l=(u,d)=>o+d*(t+1)+u,c=this.links||(this.links=[]);for(let u=0;u<=e;u++)for(let d=0;d<=t;d++)this.x.push(...n(d,u)),this.pin.push(i(d,u));let h=(u,d)=>Math.hypot(this.x[u*3]-this.x[d*3],this.x[u*3+1]-this.x[d*3+1],this.x[u*3+2]-this.x[d*3+2])*r;for(let u=0;u<=e;u++)for(let d=0;d<=t;d++)d<t&&c.push([l(d,u),l(d+1,u),h(l(d,u),l(d+1,u))]),u<e&&c.push([l(d,u),l(d,u+1),h(l(d,u),l(d,u+1))]);let f=[];for(let u=0;u<e;u++)for(let d=0;d<t;d++)f.push(l(d,u),l(d+1,u),l(d,u+1),l(d+1,u),l(d+1,u+1),l(d,u+1));this.sheets.push({base:o,nu:t,nv:e,tri:f,side:a})}reset(){this.p.set(this.rest),this.o.set(this.rest),this.awake=0}relax(t,e,n){let{p:i,o:r,pin:a,I:o,L:l}=this,c=na*t*t;for(let h=0;h<this.n;h++){if(a[h])continue;let f=h*3;for(let u=0;u<3;u++){let d=i[f+u],g=(d-r[f+u])*n;r[f+u]=d,i[f+u]=d+g-(u===1?c:0)}i[f+1]<.015&&(i[f+1]=.015)}for(let h=0;h<e;h++)for(let f=0;f<l.length;f++){let u=o[f*2]*3,d=o[f*2+1]*3,g=i[d]-i[u],x=i[d+1]-i[u+1],m=i[d+2]-i[u+2],p=g*g+x*x+m*m;if(p<=l[f]*l[f])continue;let v=Math.sqrt(p),w=a[u/3]?0:1,M=a[d/3]?0:1;if(!w&&!M)continue;let T=(v-l[f])/v/(w+M);i[u]+=g*T*w,i[u+1]+=x*T*w,i[u+2]+=m*T*w,i[d]-=g*T*M,i[d+1]-=x*T*M,i[d+2]-=m*T*M}}step(t){this.awake<=0||(this.awake-=t,this.relax(t,5,.988))}catch(t,e){let{p:n,v:i}=t,r=Et.half;if(!(n.z>Et.z-.2&&n.z<Et.z+Et.depth+1&&Math.abs(n.x)<r+.9&&n.y<Et.h+.7))return;let o=t.under?1:-1,l=!1,c=this.p;for(let h=0;h<2;h++)for(let f of this.sheets)for(let u=0;u<f.tri.length;u+=3){let d=f.tri[u]*3,g=f.tri[u+1]*3,x=f.tri[u+2]*3;if(Math.abs(c[d]-n.x)>.62||Math.abs(c[d+1]-n.y)>.62||Math.abs(c[d+2]-n.z)>.62)continue;let m=c[g]-c[d],p=c[g+1]-c[d+1],v=c[g+2]-c[d+2],w=c[x]-c[d],M=c[x+1]-c[d+1],T=c[x+2]-c[d+2];Ce.set(p*T-v*M,v*w-m*T,m*M-p*w);let b=Ce.length();if(b<1e-6)continue;Ce.multiplyScalar(1/b),(f.side?Ce.x*f.side<0:Ce.z+Ce.y<0)&&Ce.negate();let I=n.x-c[d],D=n.y-c[d+1],_=n.z-c[d+2],y=I*Ce.x+D*Ce.y+_*Ce.z,E=Yt+.008+y*o;if(E<=0||E>(o>0?.42:.17))continue;let P=m*m+p*p+v*v,F=m*w+p*M+v*T,k=w*w+M*M+T*T,N=I*m+D*p+_*v,U=I*w+D*M+_*T,G=P*k-F*F||1,O=(k*N-F*U)/G,Q=(P*U-F*N)/G,it=1-O-Q;if(it<-.02||O<-.02||Q<-.02)continue;let tt=[Math.max(0,it),Math.max(0,O),Math.max(0,Q)],ct=[d,g,x],Ft=[0,0,0],Ct=2.3;ct.forEach((ot,J)=>{Ft[J]=this.pin[ot/3]?0:16,Ct+=Ft[J]*tt[J]*tt[J]});let Lt=E/Ct;ct.forEach((ot,J)=>{let ht=Lt*Ft[J]*tt[J]*o;c[ot]+=Ce.x*ht,c[ot+1]+=Ce.y*ht,c[ot+2]+=Ce.z*ht});let X=Lt*2.3*o;n.x-=Ce.x*X,n.y-=Ce.y*X,n.z-=Ce.z*X;let $=i.dot(Ce)*o;$>-.7&&i.addScaledVector(Ce,-o*Math.min(X*o/e*.9,$+.7)),l=!0}if(l){let h=i.length();this.awake<1.5&&h>1.5&&t.events.push({type:"net",e:h}),this.awake=2.6;let f=Math.exp(-7*e);i.x*=f,i.z*=f,t.w.multiplyScalar(f),n.y<Yt&&(n.y=Yt)}if(t.under){let h=Et.z+Et.top+(Et.depth-Et.top)*(1-dl(n.y/Et.h,0,1))+.42;n.z>h&&(n.z=h,i.z>0&&(i.z*=-.05)),Math.abs(n.x)>r+.3&&(n.x=Math.sign(n.x)*(r+.3),i.x*n.x>0&&(i.x*=-.05)),n.y>Et.h+.22&&(n.y=Et.h+.22,i.y>0&&(i.y*=-.05))}}},an=new Bi,eh=new C,nh=new C;function ml(s,t,e,n=0,i=!1){let r=hn,a=i?.62:Math.atan2(t-Yt,r)+4.9*r/(e*e),o=Math.atan2(s,r),l=e,c=()=>{eh.set(Math.sin(o)*Math.cos(a)*l,Math.sin(a)*l,Math.cos(o)*Math.cos(a)*l),nh.set(i?-16:-6,n*62,0)},h=0;for(let f=0;f<14;f++){for(c(),an.reset(),an.strike(eh,nh),h=0;an.p.z<r&&h<3;)an.goal=!0,an.wide=!0,zf(an,1/240),h+=1/240;let u=an.p.y-t,d=an.p.x-s;i?l=dl(l-u*.9,8.5,17):a=dl(a-u/r*.85,.002,.7),o-=d/r*.9}return c(),{v:eh.clone(),w:nh.clone(),t:h}}function zf(s,t){let{p:e,v:n,w:i}=s,r=n.length(),a=s.rolling;if(n.addScaledVector(n,-Uf*r*t),De.copy(i).cross(n).multiplyScalar(Ff*t),a&&(De.y=0),n.add(De),a){let o=n.x+i.z*Yt,l=n.z-i.x*Yt,c=Math.hypot(o,l);if(c>.02){let h=Math.min(fl*na*t,c*.4),f=-o/c*h,u=-l/c*h;n.x+=f,n.z+=u,i.z+=f*1.5/Yt,i.x-=u*1.5/Yt}}else n.y-=na*t,i.multiplyScalar(Math.exp(-.12*t));e.addScaledVector(n,t),e.y<Yt&&(e.y=Yt,s.hit(0,1,0,Nf,fl),n.y<.35&&(n.y=0))}function kf(s,t,e){an.reset(),an.p.copy(s.p),an.v.copy(s.v),an.w.copy(s.w);let n=0;if(s.v.z<=.5)return null;for(;an.p.z<t&&n<2.5;)zf(an,1/120),n+=1/120;return n>=2.5?null:(e.copy(an.p),n)}var Ut=.11,Of=9.81;var Jx=.0135,Kx=.0046,Bf=.5,xs=.75,Qx=.6,jx={x:0,z:26,w:7.32,h:2.44,post:.06,depth:2},ty={x:24,back:-20,front:32},Ge=new C,sr=new C,ih=new C,Vf=new It,ia=class{constructor(){this.p=new C(0,Ut,.45),this.v=new C,this.w=new C,this.q=new It,this.events=[],this.goal=!1,this.goals=[jx],this.field=ty}place(t,e){this.caged=!1,this.p.set(t,Ut,e),this.v.set(0,0,0),this.w.set(0,0,0),this.goal=!1}strike(t,e){this.v.copy(t),this.w.copy(e)}get rolling(){return this.p.y<=Ut+.004&&Math.abs(this.v.y)<.35}hit(t,e,n,i,r){sr.set(t,e,n);let a=this.v.dot(sr);if(a>=0)return 0;ih.copy(sr).multiplyScalar(-Ut),Ge.copy(this.w).cross(ih).add(this.v),Ge.addScaledVector(sr,-Ge.dot(sr));let o=Ge.length(),l=-(1+i)*a;if(this.v.addScaledVector(sr,l),o>1e-5){let c=Math.min(r*l,o*.4);Ge.multiplyScalar(-c/o),this.v.add(Ge),this.w.add(ih.cross(Ge).multiplyScalar(1.5/(Ut*Ut)))}return-a}step(t){let e=Math.max(1,Math.ceil(t/.004166666666666667*(this.v.length()>12?2:1)));t/=e;for(let n=0;n<e;n++)this.sub(t)}sub(t){let{p:e,v:n,w:i}=this,r=n.length(),a=this.rolling;if(n.addScaledVector(n,-Jx*r*t),Ge.copy(i).cross(n).multiplyScalar(Kx*t),a&&(Ge.y=0),n.add(Ge),a){e.y=Ut,n.y=0;let u=n.x+i.z*Ut,d=n.z-i.x*Ut,g=Math.hypot(u,d);if(g>.02){let p=Math.min(Bf*Of*t,g*.4),v=-u/g*p,w=-d/g*p;n.x+=v,n.z+=w,i.z+=v*1.5/Ut,i.x-=w*1.5/Ut}let x=Math.hypot(n.x,n.z),m=x>0?Math.max(0,x-xs*t)/x:0;n.x*=m,n.z*=m,g<=.05&&(i.x=n.z/Ut,i.z=-n.x/Ut),i.y*=Math.exp(-2.5*t)}else n.y-=Of*t,i.multiplyScalar(Math.exp(-.12*t));let o=e.x,l=e.y,c=e.z;if(e.addScaledVector(n,t),e.y<Ut){e.y=Ut;let u=this.hit(0,1,0,Qx,Bf);u>.9&&this.events.push({type:"bounce",e:u}),n.y<.35&&(n.y=0)}for(let u of this.goals)Math.abs(e.z-u.z)<4&&(u.z>0?this.goalFrame(o,l,c,u):(this.mirror(),this.goalFrame(o,l,-c,u,-u.z),this.mirror()));let h=this.field;for(let[u,d,g]of[["x",h.x,1],["x",h.x,-1],["z",h.front,1],["z",-h.back,-1]])e[u]*g>d-Ut&&(e[u]=g*(d-Ut),n[u]*g>0&&(n[u]*=-.35,n.x*=.7,n.z*=.7));let f=i.length();f>1e-4&&(Vf.setFromAxisAngle(Ge.copy(i).multiplyScalar(1/f),f*t),this.q.premultiply(Vf).normalize())}capsule(t,e,n,i,r,a,o){let l=this.p;Ge.set(i-t,r-e,a-n);let c=Math.max(0,Math.min(1,((l.x-t)*Ge.x+(l.y-e)*Ge.y+(l.z-n)*Ge.z)/Ge.lengthSq())),h=l.x-t-Ge.x*c,f=l.y-e-Ge.y*c,u=l.z-n-Ge.z*c,d=Math.hypot(h,f,u);if(d<Ut+o&&d>1e-6){l.x+=h/d*(Ut+o-d),l.y+=f/d*(Ut+o-d),l.z+=u/d*(Ut+o-d);let g=this.hit(h/d,f/d,u/d,.72,.25);g>.8&&this.events.push({type:"post",e:g})}}mirror(){this.p.z*=-1,this.v.z*=-1,this.w.x*=-1,this.w.y*=-1}goalFrame(t,e,n,i,r=i.z){let{p:a,v:o}=this,l={...i,z:r},c=l.w/2+l.post;Math.abs(a.z-l.z)<.4&&(this.capsule(-c,0,l.z,-c,l.h+l.post,l.z,l.post),this.capsule(c,0,l.z,c,l.h+l.post,l.z,l.post),this.capsule(-c,l.h+l.post,l.z,c,l.h+l.post,l.z,l.post));let h=Math.abs(a.x)<c&&a.y<l.h;n<l.z+Ut&&a.z>=l.z+Ut&&h&&(this.caged=i,this.goal||(this.goal=!0,this.events.push({type:"goal",end:Math.sign(i.z),x:a.x,y:a.y,v:o.length()}))),a.z<l.z&&this.caged===i&&(this.caged=!1);let f=l.z+l.depth-.35*Math.max(0,a.y/l.h)*l.depth*.6;a.z>l.z&&a.z<l.z+l.depth+.5&&Math.abs(a.x)<c+.4&&a.y<l.h+.5&&(this.caged===i||n<=f&&Math.abs(t)<=c&&e<=l.h+l.post&&n>=l.z-.1?(this.net=Math.max(0,a.z+Ut-f),a.z>f-Ut&&(o.z>-.8&&(o.z=Math.max(-.8,o.z*.86-(a.z-f+Ut)*9)),o.multiplyScalar(.94),a.z>f+.3&&(a.z=f+.3,o.z>0&&(o.z=0))),Math.abs(a.x)>c-Ut&&(a.x=Math.sign(a.x)*(c-Ut),o.x*=-.12),a.y>l.h-Ut&&(a.y=l.h-Ut,o.y*=-.1)):(a.z>f&&o.z<0&&a.z<f+.3&&(a.z=f+.3,o.z*=-.1),Math.abs(a.x)>c&&o.x*a.x<0&&(a.x=Math.sign(a.x)*(c+Ut),o.x*=-.1),a.y>l.h&&o.y<0&&(a.y=l.h+l.post+Ut,o.y*=-.15,o.z+=.6*Math.sign(a.z-l.z-.9))))}ahead(t,e){let n=Math.hypot(this.v.x,this.v.z);if(n<1e-4)return e.copy(this.p);let i=Math.min(t,n/xs),r=n*i-xs*i*i/2;return e.set(this.p.x+this.v.x/n*r,Ut,this.p.z+this.v.z/n*r)}static pace(t,e){return t/e+xs*e/2}static settle(t){return Math.sqrt(2*xs*Math.max(0,t))}};var rr=new C(0,1,0),jt=(s,t,e)=>s<t?t:s>e?e:s,me=(s,t,e)=>s+(t-s)*e,ce=(s,t,e)=>(e=jt((e-s)/(t-s),0,1),e*e*(3-2*e)),ue=s=>Math.atan2(Math.sin(s),Math.cos(s)),ar=s=>s-Math.floor(s),un=(s,t)=>1-Math.exp(-s*t),sa={walk:1.45,jog:3.5,sprint:6.7,dribbleSprint:6},jn=.072,Hf=.9,or=[["walk",1.19],["jog",2.98],["run",4.33],["sprint",6]],ey=[[0,.62],[.6,.95],[1.19,1.4],[2.98,2.42],[4.33,3.05],[6,3.6],[7,3.9]],ny=(s,t)=>{for(let e=1;e<s.length;e++)if(t<=s[e][0])return me(s[e-1][1],s[e][1],(t-s[e-1][0])/(s[e][0]-s[e-1][0]));return s[s.length-1][1]},Pt=new C,Qt=new C,We=new C,ti=new C,Gn=new It,fn=new It,sh=new It,se={swing:.2,rate:2,into:.65,out:.2,push:20,lead:.5,wait:.05,need:17,fast:1.5,stop:7,turn:10,reach:.95,foot:.75,brake:13,rest:.2,err:.35,err2:.45,min:.65,back:2.1,sm:2.6,kill:.3,lim:18,vmin:1.8,near:.5,slow:.4},gl=class{constructor(t,e){this.m=t,this.ball=e;let n=t.skeleton,i=Object.fromEntries(n.names.map((r,a)=>[r,a]));this.names=t.bones,this.B=Object.fromEntries(this.names.map((r,a)=>[r,a])),this.parent=this.names.map(r=>this.names.indexOf(n.names[n.parents[i[r]]])),this.off=this.names.map(r=>new C(...n.offsets[i[r]])),this.pose=t.pose(),this.tmp=t.pose(),this.kp=t.pose(),this.from=t.pose(),this.gq=this.names.map(()=>new It),this.gp=this.names.map(()=>new C),this.L1=this.off[this.B.calf_l].length(),this.L2=this.off[this.B.foot_l].length(),this.legs=this.L1+this.L2,this.events=[],this.stats={reach:0},this.box={x:22.5,back:-18.5,front:25.2},this.pace=1,this.may=!0,this.strafe=!1,this.reset()}reset(t=0,e=0,n=0){this.p=new C(t,0,e),this.v=new C,this.acc=new C,this.h=n,this.hv=0,this.phase=0,this.rate=0,this.t=0,this.mode="stand",this.lean=new C,this.crouch=0,this.drop=0,this.blend=0,this.blendT=1,this.kick=null,this.pend=null,this.plan=null,this.cut=null,this.hard=0,this.own=!0,this.meet=0,this.touches=[],this.headYaw=0,this.headPitch=0,this.stopping=!1,this.dir=new C(Math.sin(n),0,Math.cos(n)),this.kv=1,this.dirAng=0,this.air=0,this.free=0,this.shield=0,this.rev=!1,this.lastTouch=null,this.lastAt=0,this.want=0,this.fromLocal=!1,this.idleT=0,this.foot={};for(let i of"lr")this.foot[i]={s:i,lock:!1,pos:new C,yaw:n,off:new C,offYaw:0,step:null,out:new C,prev:new C,aim:0,aimOff:new C,last:new C,planted:!1,tip:new C,heel:new C,tipV:new C};this.idle(this.pose),this.fk(this.pose,this.p,this.h);for(let i of"lr"){let r=this.foot[i];r.pos.copy(this.gp[this.B["ball_"+i]]),r.pos.y=this.m.ball,r.yaw=this.footYaw(i),r.lock=!0,r.out.copy(r.pos),r.last.copy(r.pos)}this.solve(.001)}footYaw(t){return Pt.set(0,0,1).applyQuaternion(this.gq[this.B["foot_"+t]]),Math.atan2(Pt.x,Pt.z)}fk(t,e,n){Gn.setFromAxisAngle(rr,n),Pt.copy(t.r).applyQuaternion(Gn);for(let i=0;i<this.names.length;i++){let r=this.parent[i];r<0?(this.gq[i].copy(Gn).multiply(t.q[i]),this.gp[i].set(e.x+Pt.x,Pt.y,e.z+Pt.z)):(this.gq[i].copy(this.gq[r]).multiply(t.q[i]),this.gp[i].copy(this.off[i]).applyQuaternion(this.gq[r]).add(this.gp[r]))}}sub(t){for(let e=t+1;e<this.names.length;e++){let n=this.parent[e];for(;n>t;)n=this.parent[n];if(n===t){let i=this.parent[e];this.gq[e].copy(this.gq[i]).multiply(this.pose.q[e]),this.gp[e].copy(this.off[e]).applyQuaternion(this.gq[i]).add(this.gp[i])}}}get speed(){return Math.hypot(this.v.x,this.v.z)}gaitAt(t){let e=0;for(;e<or.length-2&&t>or[e+1][1];)e++;return[or[e][0],or[e+1][0],ce(or[e][1],or[e+1][1],t)]}window(t){let[e,n,i]=this.gaitAt(this.speed),r=this.m.clips[e].win[t],a=this.m.clips[n].win[t];return[me(r[0],a[0],i),me(r[1],a[1],i)-ce(4.5,6.7,this.speed)*.04]}touchPhase(t){return t==="l"?Hf:Hf-.5}reach(t=this.speed){return me(.34,.5,ce(.6,5,t))+0}update(t,e){this.t+=t,this.events.length=0;let n=this.ball,i=n.p.x-this.p.x,r=n.p.z-this.p.z,a=Math.hypot(i,r),o=Math.min(1,Math.hypot(e.x,e.z)),l=0;o>.12&&(Pt.set(e.x,0,e.z).normalize(),this.dir.copy(Pt),l=e.walk?sa.walk:e.sprint?this.own?sa.dribbleSprint:sa.sprint:e.analog?me(1,sa.jog+.2,ce(.15,.9,o)):sa.jog,l*=this.pace),this.want=l;let c=Math.hypot(n.v.x-this.v.x,n.v.z-this.v.z),h=this.own;this.own=this.kick||!this.may?!1:n.p.y<.45&&(h?a<(this.t<this.hard?2.4:1.9)&&c<(this.t<this.hard?9:7):a<1.25&&c<9&&this.t>(this.free||0)),this.pend&&(this.pend.t-=t,this.pend.t<0?this.pend=null:!this.kick&&(this.own||a<2.2)&&n.p.y<.5&&this.startKick(this.pend)),this.kick?this.runKick(t):this.locomote(t,l),this.animate(t),this.solve(t),this.contacts(t)}arrive(t,e,n,i,r,a){r=Math.max(r,.07),Pt.set(6*(t-this.p.x)/(r*r)-(4*this.v.x+2*n)/r,0,6*(e-this.p.z)/(r*r)-(4*this.v.z+2*i)/r);let o=Pt.length();return o>a&&Pt.multiplyScalar(a/o),Pt}turn(t,e,n){let i=ue(t-this.h),r=this.speed,a=n||me(8.5,3.4,ce(1,6,r)),o=jt(i*9,-a,a);return this.hv+=(o-this.hv)*un(16,e),this.h=ue(this.h+this.hv*e),i}move(t,e){this.acc.lerp(t,un(18,e));let n=this.v.x,i=this.v.z;this.v.x+=t.x*e,this.v.z+=t.z*e,this.p.x+=(n+this.v.x)/2*e,this.p.z+=(i+this.v.z)/2*e,this.p.x=jt(this.p.x,-this.box.x,this.box.x),this.p.z=jt(this.p.z,this.box.back,this.box.front)}startCut(t){if(this.cut||!t||this.mode!=="gait"||this.t<this.lastAt+se.rest||this.t<(this.cutAt||0))return;let e=this.ball,n=this.speed,i=Math.hypot(e.v.x,e.v.z),r=Math.atan2(this.dir.x,this.dir.z),a=Math.abs(ue(r-(i>1?Math.atan2(e.v.x,e.v.z):this.h)));if(!(this.hard>0&&this.t<this.hard+1&&n<1.2&&i<.9)&&(a<se.min||n<1.4&&i<1.4)||e.p.y>.3||Math.hypot(e.p.x-this.p.x,e.p.z-this.p.z)>se.reach)return;let l=null,c=9;for(let h of"lr"){let f=this.foot[h];if(f.lock||f.step)continue;let u=Math.hypot(e.p.x-f.tip.x,e.p.z-f.tip.z);u<c&&(c=u,l=h)}l&&c<se.foot&&(this.cut={foot:l,t:0,T:jt(c/5.5,.08,.18),a:r,over:a>2.1})}locomote(t,e){let n=this.ball,i=this.speed;if(!this.own||!e?this.cut=null:this.startCut(e),this.cut){let m=this.cut;m.t+=t,m.a=Math.atan2(this.dir.x,this.dir.z),this.plan=null,this.stopping=this.rev=!1;let p=Math.hypot(n.v.x,n.v.z),v=p>.8?n.v.x/p:Math.sin(this.h),w=p>.8?n.v.z/p:Math.cos(this.h);Pt.set(n.v.x+(n.p.x-v*se.near-this.p.x)*5-this.v.x,0,n.v.z+(n.p.z-w*se.near-this.p.z)*5-this.v.z).multiplyScalar(12),Pt.length()>se.brake&&Pt.setLength(se.brake),this.move(Pt,t),this.turn(this.h+jt(ue(m.a-this.h),-.9,.9),t,se.turn*.7);return}if(this.own){let m=this.plan=this.choose(e);if(m&&this.t<this.hard&&m.T>se.slow&&e){n.ahead(.4,Qt);let p=.4,v=this.dir.x,w=this.dir.z;Pt.set(((Qt.x-v*se.near-this.p.x)/p-this.v.x)*8,0,((Qt.z-w*se.near-this.p.z)/p-this.v.z)*8),Pt.length()>se.lim&&Pt.setLength(se.lim),this.move(Pt,t),this.turn(Math.atan2(v,w),t,se.turn);return}if(m){let p=this.t<this.hard?se.lim:me(9,13,ce(1,5,i));this.move(this.arrive(m.x,m.z,m.vx,m.vz,m.T,p),t),this.turn(Math.atan2(m.dx,m.dz),t,me(se.turn,se.turn-3,ce(2,6,i)));let v=(e&&!this.rev||this.stopping?Math.max(e*1.12,2.2):Math.min(6.4,Math.hypot(n.v.x,n.v.z)+1.4))+.2,w=this.speed;w>v&&this.v.multiplyScalar(me(1,v/w,un(10,t)));return}}else this.plan=null;let r=this.dir.x,a=this.dir.z,o=e,l=ue(Math.atan2(r,a)-this.h);if(e>0){let m=ce(.9,1.7,Math.abs(l))*ce(1.6,3,i);if(o=e*(1-.9*m),!this.own){n.ahead(.35,Qt);let v=Qt.x-this.p.x-this.v.x*.35,w=Qt.z-this.p.z-this.v.z*.35,M=Math.hypot(v,w);M<1.6&&M>.3&&n.p.y<.5&&(v*r+w*a)/M>.5&&this.t>(this.free||0)&&(r=me(r,v/M,.6),a=me(a,w/M,.6))}this.turn(Math.atan2(r,a),t)}else this.hv*=Math.exp(-12*t),this.h=ue(this.h+this.hv*t);let c=We.set(Math.sin(this.h),0,Math.cos(this.h)),h=this.v.x*c.x+this.v.z*c.z,f=this.v.x*c.z-this.v.z*c.x,u=me(5.2,1.7,ce(1,6.5,h)),d=7.5,g=jt((o-h)*9,-d,u),x=jt(-f*12,-11,11);this.move(Pt.set(c.x*g+c.z*x,0,c.z*g-c.x*x),t),this.stopping=e===0}choose(t){let e=this.ball,n=this.speed,i=t>0&&Math.abs(ue(Math.atan2(this.dir.x,this.dir.z)-this.h));this.rev=i>1.9&&this.t>this.hard&&n>(this.rev?1.5:2.6)&&e.v.x*this.dir.x+e.v.z*this.dir.z<.3;let r=t>0&&!this.rev,a=this.dir.x,o=this.dir.z;if(r)this.stopping=!1;else{let T=Math.hypot(e.v.x,e.v.z),b=e.ahead(9,Qt),I=Math.sin(this.h),D=Math.cos(this.h);if(this.stopping||n<1.1&&T<1.1){this.stopping=!0;let _=b.x-I*.4,y=b.z-D*.4,E=Math.hypot(_-this.p.x,y-this.p.z);return T>2.4&&E>1.6?null:E<.14&&n<.3?(this.v.multiplyScalar(.8),{x:this.p.x,z:this.p.z,vx:0,vz:0,T:.4,dx:I,dz:D}):{x:_,z:y,vx:0,vz:0,T:jt(2*E/Math.max(n,.9),.32,1.2),dx:I,dz:D}}a=I,o=D}if(this.mode==="stand"&&!r)return null;let l=Math.max(this.rate,.8),c=this.reach(),h=r?this.meet-this.t-.22/l:(this.lastAt||0)+.28-this.t,f=Math.hypot(e.v.x,e.v.z),u=null,d=null,g=Math.atan2(a,o),x=r&&Math.abs(ue(g-this.h))>.45,m=ce(3.8,5.2,n)*(x?0:1),p=se.swing*(1-m),v=se.rate*(1-m),w=x&&f>1.2&&n>1.5?Math.atan2(e.v.x,e.v.z):null,M=x?se.need:13;x&&(h=Math.min(h,se.wait));for(let T=0;T<5;T++)for(let b of"lr"){let I=ar(this.touchPhase(b)-this.phase)/l+T/l;if(I<.012&&this.lastTouch===b||I<h)continue;e.ahead(I,Qt);let D=w===null?this.h+jt(ue(g-this.h),-(p+I*v),p+I*v):w+jt(ue(g-w),-se.lead,se.lead),_=ue(w===null?D-this.h:g-w),y=Math.sin(D),E=Math.cos(D),P=b==="l"?1:-1,F=Qt.x-y*c-E*P*.1,k=Qt.z-E*c+y*P*.1,N=r?jt(t,n-4.5*I,n+4.2*I)*(1-se.into*ce(.5,1.8,Math.abs(_))):Math.max(1,Math.min(n,f+.4)),U=Math.max(I,.05),G=Math.hypot(6*(F-this.p.x)/(U*U)-(4*this.v.x+2*y*N)/U,6*(k-this.p.z)/(U*U)-(4*this.v.z+2*E*N)/U),O={foot:b,T:I,x:F,z:k,vx:y*N,vz:E*N,dx:y,dz:E,need:G,sp:N};G<M||I<.16?(!u||I<u.T)&&(u=O):(!d||G+I*6<d.need+d.T*6)&&(d=O)}return u||d}requestKick(t,e,n){this.pend={type:t,power:e,aim:n,t:1.4}}startKick(t){let e=this.ball,n=29/60,i=null,r=Math.atan2(t.aim.x-e.p.x,t.aim.z-e.p.z);for(let c of"rl"){let h=this.m.clips[t.type+(c==="l"?"_l":"")];if(this.mode==="stand"||this.foot[c].lock)for(let u=.38;u<=.8;u+=.03){e.ahead(u,Qt);let d=Math.atan2(t.aim.x-Qt.x,t.aim.z-Qt.z),g=We.set(h.foot[0],0,h.foot[2]),x=Math.sin(d),m=Math.cos(d),p=Qt.x-x*(Ut+jn)-(g.x*m+g.z*x),v=Qt.z-m*(Ut+jn)-(-g.x*x+g.z*m),w=jt(this.speed*.62,1.6,4),M=Math.hypot(6*(p-this.p.x)/(u*u)-(4*this.v.x+2*x*w)/u,6*(v-this.p.z)/(u*u)-(4*this.v.z+2*m*w)/u),T=Math.abs(ue(d-this.h)),b=M*.12+Math.abs(u-n)*5+T*.15+(T/u>5.5?3:0);M<24&&(!i||b<i.cost)&&(i={cost:b,s:c,T:u,vm:w})}}if(!i||i.cost>2.6&&t.t>.35)return;let a=t.type+(i.s==="l"?"_l":""),o=this.m.clips[a],l=o.contactFrame-29.5;this.kick={...t,name:a,clip:o,foot:i.s,T:i.T,f:l,play:29.5/60/i.T,hit:!1,vm:i.vm,age:0,carry:new C,ang:r},this.pend=null,this.plan=null,this.startBlend(.17),this.mode="kick",this.events.push({type:"windup"})}startBlend(t){this.from.r.copy(this.pose.r),this.from.q.forEach((e,n)=>e.copy(this.pose.q[n])),this.fromLocal=!0,this.blend=0,this.blendT=t}clipRoot(t,e,n){let i=jt(Math.floor(e),0,t.n-2),r=jt(e-i,0,1);return n.set(me(t.r[i*3],t.r[i*3+3],r),0,me(t.r[i*3+2],t.r[i*3+5],r))}clipYaw(t,e){let n=jt(Math.round(e),0,t.n-1)*this.names.length*4,i=t.q;return fn.set(i[n],i[n+1],i[n+2],i[n+3]),Pt.set(0,0,1).applyQuaternion(fn),Math.atan2(Pt.x,Pt.z)}runKick(t){let e=this.kick,n=e.clip,i=this.ball;if(e.age+=t,this.clipRoot(n,e.f,ti),e.hit){let r=e.f+t*60;this.clipRoot(n,r,We),We.sub(ti);let a=Math.sin(this.h),o=Math.cos(this.h),l=We.x*o+We.z*a,c=-We.x*a+We.z*o;e.c0||(e.c0=!0,e.carry.set(this.v.x-l/t,0,this.v.z-c/t)),e.carry.multiplyScalar(Math.exp(-5*t));let h=l/t+e.carry.x,f=c/t+e.carry.z;Pt.set((h-this.v.x)/t,0,(f-this.v.z)/t),Pt.length()>30&&Pt.setLength(30),this.acc.lerp(Pt,un(6,t)),this.v.set(h,0,f),this.p.x+=h*t,this.p.z+=f*t,this.p.x=jt(this.p.x,-this.box.x,this.box.x),this.p.z=jt(this.p.z,this.box.back,this.box.front),e.f=r;let u=this.clipYaw(n,e.f);if(e.yw0===void 0&&(e.yw0=this.clipYaw(n,n.contactFrame+9)),e.f>n.contactFrame+9){let m=ue(u-e.yw0);this.h=ue(this.h-(m-(e.ywd||0))*.85),e.ywd=m}let d=e.f-n.contactFrame,g=e.type==="shot"?this.want?34:50:this.want?18:38,x=this.foot[e.foot==="l"?"r":"l"];(d>g||e.f>n.n-3)&&this.endKick(e.foot)}else{let r=e.T-e.age;i.ahead(Math.max(0,r),Qt);let a=Math.atan2(e.aim.x-Qt.x,e.aim.z-Qt.z),o=Math.sin(a),l=Math.cos(a);e.ang=a;let c=n.foot[0],h=n.foot[2],f=Qt.x-o*(Ut+jn)-(c*l+h*o),u=Qt.z-l*(Ut+jn)-(-c*o+h*l);this.move(this.arrive(f,u,o*e.vm,l*e.vm,r,26),t),this.speed>7.5&&this.v.multiplyScalar(7.5/this.speed);let d=ue(a-this.h);this.h=ue(this.h+d*Math.min(1,t/Math.max(r*.62,t))),this.hv=0,e.f+=t*60*e.play,e.left=r,e.point=(e.point||new C).copy(Qt),r-t<=0&&(e.f=n.contactFrame,e.ready=!0)}}endKick(t){this.kick=null,this.startBlend(.22),this.mode=this.want>0||this.speed>.7?"gait":"stand";let e=this.window(t);if(this.phase=this.foot[t].lock?ar(e[0]+.04):ar(this.window(t)[0]-.12),this.dirAng=0,this.mode==="stand")for(let n of"lr")this.foot[n].lock||this.beginStep(n)}animate(t){let e=this.speed,n=this.m;if(this.mode==="stand"&&(this.want>0||e>.55)&&!this.kick&&this.startGait(),this.mode==="gait"&&e<.32&&!this.want){this.mode="stand",this.startBlend(.3);for(let i of"lr")this.foot[i].lock||this.beginStep(i)}if(this.kick)n.sample(this.kick.name,this.kick.f,!1,this.pose);else if(this.mode==="stand")this.idle(this.pose),this.rate=0;else{let[i,r,a]=this.gaitAt(e),o=n.clips[i],l=n.clips[r],c=me(o.stride,l.stride,a),h=ny(ey,e)*(this.strafe?.7:1);this.rate=Math.max(e/h,.82),this.phase=ar(this.phase+this.rate*t),this.kv=e/this.rate/c,n.phase(i,this.phase,this.pose),n.mix(this.pose,n.phase(r,this.phase,this.tmp),a);let f=1-ce(.15,.9,e);f>0&&n.mix(this.pose,this.idle(this.tmp),f*.8);let u=e>.3?ue(Math.atan2(this.v.x,this.v.z)-this.h):0;this.dirAng=this.strafe?ue(this.dirAng+ue(u-this.dirAng)*un(12,t)):this.dirAng+(jt(u,-1.7,1.7)-this.dirAng)*un(12,t)}if(this.blend<1&&this.fromLocal){this.blend=Math.min(1,this.blend+t/this.blendT);let i=1-ce(0,1,this.blend);for(let r=0;r<this.pose.q.length;r++)this.pose.q[r].slerp(this.from.q[r],i);this.pose.r.lerp(this.from.r,i)}}idle(t){let e=this.m.clips.idle,n=-.085;return this.m.sample("idle",this.t/e.dur*e.n,!0,t),fn.setFromAxisAngle(We.set(1,0,0),n),t.q[0].premultiply(fn),t.r.applyQuaternion(fn),t}startGait(){this.mode="gait",this.startBlend(.2);let t=this.foot.l.last,e=this.foot.r.last,n=this.dir,i=(t.x-e.x)*n.x+(t.z-e.z)*n.z,r=i<0?"l":"r";this.phase=ar(this.window(r)[1]+.01);for(let a of"lr")this.foot[a].step=null}beginStep(t){let e=this.foot[t];e.lock=!1,e.step={t:0,d:.3,from:e.last.clone(),yaw:e.curYaw??e.yaw},e.off.set(0,0,0),e.offYaw=0}contactNow(t){if(this.kick){let r=this.kick.clip.contact[t],a=jt(Math.round(this.kick.f),0,r.length-1);return!!r[a]&&this.blend>.4||this.foot[t].lock&&this.blend<.4&&!!r[a]}let[e,n]=this.window(t);return ar(this.phase-e)<n-e}solve(t){let e=this.B,n=this.m,i=this.speed;this.fk(this.pose,this.p,this.h);let r=this.gp[0].clone(),a={};for(let T of"lr"){let b=this.foot[T],I=e["ball_"+T],D=e["foot_"+T],_=Pt.copy(this.gp[I]).clone(),y=this.footYaw(T),E=this.gq[D].clone();if(this.mode==="gait"){let F=Math.sin(this.h),k=Math.cos(this.h),N=_.x-r.x,U=_.z-r.z,G=N*F+U*k,O=N*k-U*F;G*=me(1,this.kv,.96);let Q=Math.cos(this.dirAng),it=Math.sin(this.dirAng),tt=G*Q,ct=O+G*it;_.x=r.x+F*tt+k*ct,_.z=r.z+k*tt-F*ct}_.y=Math.max(_.y,n.ball),a[T]={P:_,yaw:y,F:E};let P=this.mode==="stand"?!b.step:this.contactNow(T);if(P||(b.held=!1),this.mode==="stand"){!b.step&&!b.lock&&(b.lock=!0,b.pos.copy(b.last),b.pos.y=n.ball,b.yaw=b.curYaw??y);let F=this.foot[T==="l"?"r":"l"],k=Math.hypot(_.x-b.pos.x,_.z-b.pos.z),N=Math.abs(ue(y-b.yaw));b.lock&&!F.step&&(k>.13||N>.42)&&k*2+N>(F.need||0)&&this.beginStep(T),b.need=b.lock?k*2+N:0}else P&&!b.lock&&!b.held?(b.lock=!0,b.pos.copy(b.last),b.yaw=b.curYaw??y,b.age=0,b.y0=b.last.y,b.cutAim&&(b.cutAim=!1,b.aimW=0),this.events.push({type:"step",foot:T,x:b.pos.x,z:b.pos.z,s:i})):b.lock&&(!P||(b.over||0)>.018)&&(b.held=P,b.lock=!1,b.off.copy(b.last).sub(_),b.offYaw=ue((b.curYaw??b.yaw)-y))}for(let T of"lr"){let b=this.foot[T],I=a[T],D;if(b.step){let E=b.step;E.t+=t;let P=ce(0,1,E.t/E.d);Pt.copy(E.from).lerp(I.P,P),Pt.y=me(E.from.y,n.ball,P)+Math.sin(Math.PI*jt(E.t/E.d,0,1))*.06,b.out.copy(Pt),D=E.yaw+ue(I.yaw-E.yaw)*P,E.t>=E.d&&(b.step=null,b.lock=!0,b.pos.copy(b.out),b.pos.y=n.ball,b.yaw=D,b.age=1)}else if(b.lock){b.age=(b.age||0)+t;let E=un(28,t);b.y0=me(b.y0??n.ball,Math.max(n.ball,(this.mode==="stand",n.ball)),E),b.out.set(b.pos.x,b.y0,b.pos.z),D=b.yaw}else{let E=Math.exp(-(this.kick?13:11)*t);b.off.multiplyScalar(E),b.offYaw*=E,b.out.copy(I.P).add(b.off),b.held&&(b.out.y+=.035),D=I.yaw+b.offYaw,b.y0=void 0}this.aimFoot(T,b,t),b.out.y=Math.max(b.out.y,n.ball),b.F=fn.setFromAxisAngle(rr,ue(D-I.yaw)).multiply(I.F).clone(),b.curYaw=D,b.planted=b.lock,Qt.copy(this.off[e["ball_"+T]]).applyQuaternion(b.F);let _=n.ball-Qt.y,y=this.mode==="stand"&&!b.step?1:b.lock?ce(.15,.108,_):0;b.flat=(b.flat||0)+(y-(b.flat||0))*un(22,t),b.flat>.01&&b.F.slerp(fn.setFromAxisAngle(rr,D),b.flat)}let o=this.kick?.25:1,l=Math.sin(this.h),c=Math.cos(this.h),h=this.acc.x*l+this.acc.z*c,f=this.acc.x*c-this.acc.z*l,u=(jt(h*.055,-.27,.24)+.1*ce(3,6.2,i))*o,d=jt(f*.062,-.42,.42)*o*ce(.4,2,i);Qt.set(l*u+c*d,0,c*u-l*d),this.lean.lerp(Qt,un(9,t));let g=this.lean.length(),x=ce(1.5,6.5,-h)*ce(.5,2,i)*o,m=ce(4,11,Math.abs(f))*ce(1,3,i)*o;if(this.crouch+=(.075*x+.06*m-this.crouch)*un(8,t),this.fk(this.pose,this.p,this.h),g>1e-4){sh.setFromAxisAngle(We.set(this.lean.z/g,0,-this.lean.x/g),g);let T=this.gp[0];Pt.set(T.x-this.p.x,T.y,T.z-this.p.z).applyQuaternion(sh),T.x=me(T.x,this.p.x+Pt.x,.72),T.z=me(T.z,this.p.z+Pt.z,.72),T.y=me(T.y,Pt.y,.8),this.gq[0].premultiply(sh)}this.gp[0].y-=this.crouch,this.sub(0);let p=this.legs*.992,v=0;for(let T of"lr"){let b=this.foot[T];b.ank=(b.ank||new C).copy(this.off[e["ball_"+T]]).applyQuaternion(b.F).negate().add(b.out),b.ank.y<n.ankle-.004&&(b.ank.y=n.ankle-.004);let I=this.gp[e["thigh_"+T]],D=I.x-b.ank.x,_=I.z-b.ank.z,y=D*D+_*_,E=Math.sqrt(Math.max(.05,p*p-y));(b.lock||b.step)&&(v=Math.max(v,I.y-b.ank.y-E))}v=jt(v,0,.2),this.drop=v>this.drop?me(this.drop,v,un(45,t)):me(this.drop,v,un(9,t)),this.drop<v-.02&&(this.drop=v-.02),this.gp[0].y-=this.drop,this.sub(0),this.arms(o);let w=jt(this.hv*.045,-.22,.22)*o,M=e.spine_02;this.pose.q[M].premultiply(fn.setFromAxisAngle(rr,w)),this.look(t),this.sub(e.spine_01);for(let T of"lr")this.leg(T,t)}arms(t){let e=this.B,n=this.mode==="gait"?ce(1.8,6,this.speed)*t:0;this.armW=(this.armW||0)+(n-(this.armW||0))*.12;let i=this.armW;if(i<.01)return;let r=Math.cos((this.phase-.03)*2*Math.PI);for(let[a,o]of[["l",-1],["r",1]]){let l=r*o;this.pose.q[e["upperarm_"+a]].premultiply(fn.setFromAxisAngle(We.set(1,0,0),(.34-.4*l)*i)),this.pose.q[e["lowerarm_"+a]].premultiply(fn.setFromAxisAngle(We.set(1,0,0),(-.22-.16*l)*i))}}look(t){let e=this.B,n=this.ball,i=this.gp[e.head],r=n.p.x-i.x,a=n.p.z-i.z,o=Math.hypot(r,a),l=jt(ue(Math.atan2(r,a)-this.h),-1,1)*.55,c=jt(Math.atan2(i.y-n.p.y,o)-.12,-.2,.62)*.6;if(!this.kick&&this.speed<.6&&!this.want){let f=ce(-.2,.7,Math.sin(this.t*.55));c=me(-.22,c*.45,f),l*=f}if(this.kick)c=this.kick.hit?-.38:-.16,l*=this.kick.hit?.3:.5;else if(this.own&&this.speed>1.2){let f=.5+.5*Math.sin(this.t*1.7);c*=.45+.4*f,this.want&&(l=me(l,jt(ue(Math.atan2(this.dir.x,this.dir.z)-this.h),-.9,.9)*.7,.7))}this.headYaw+=(l-this.headYaw)*un(7,t),this.headPitch+=(c-this.headPitch)*un(6,t);let h=jt((this.lean.x*Math.cos(this.h)-this.lean.z*Math.sin(this.h))*.6,-.25,.25);for(let[f,u]of[["neck_01",.4],["head",.6]])this.pose.q[e[f]].premultiply(fn.setFromAxisAngle(We.set(0,0,1),h*u)).premultiply(fn.setFromAxisAngle(We.set(1,0,0),this.headPitch*u)).premultiply(fn.setFromAxisAngle(rr,this.headYaw*u))}aimFoot(t,e,n){let i=this.kick,r=this.plan,a=this.ball,o=0;if(i&&i.foot===t){let l=i.hit?0:i.left??i.T;if(!i.hit)o=ce(.13,.01,l),o>0&&(Qt.copy(i.point),We.set(i.aim.x-Qt.x,0,i.aim.z-Qt.z).normalize(),ti.set(Qt.x-We.x*(Ut+jn),Math.max(this.m.ball,i.type==="shot"?.07:.08),Qt.z-We.z*(Ut+jn)),e.aimOff.copy(ti).sub(e.out));else{e.aimOff.multiplyScalar(Math.exp(-11*n)),e.out.add(e.aimOff);return}}else if(this.cut&&this.cut.foot===t){let l=this.cut,c=l.over?.02:Ut+jn-.02;o=ce(0,l.T,l.t+n),e.lock=!1,e.held=e.cutAim=!0,ti.set(a.p.x-Math.sin(l.a)*c,l.over?Ut*2+.03:.075,a.p.z-Math.cos(l.a)*c),e.aimOff.copy(ti).sub(e.out);let h=e.aimOff.length();h>.55&&e.aimOff.multiplyScalar(.55/h)}else if(r&&r.foot===t&&!e.lock&&!e.step&&r.T<.17){o=ce(.17,.012,r.T),a.ahead(r.T,Qt);let l=this.strikeDir(We);ti.set(Qt.x-l.x*(Ut+jn),.068,Qt.z-l.z*(Ut+jn)),e.aimOff.copy(ti).sub(e.out);let c=e.aimOff.length();c>.34&&e.aimOff.multiplyScalar(.34/c)}else if(e.aimW>.001){let l=e.aimW;e.aimW*=Math.exp(-13*n),e.aimOff.multiplyScalar(e.aimW/l),e.out.add(e.aimOff),e.lock&&(e.pos.x=e.out.x,e.pos.z=e.out.z,e.aimW=0);return}o>0&&(e.aimOff.multiplyScalar(o),e.out.add(e.aimOff),e.aimW=1)}strikeDir(t){let e=jt(ue(Math.atan2(this.dir.x,this.dir.z)-this.h),-.7,.7)*(this.want?.6:0),n=this.h+e;return t.set(Math.sin(n),0,Math.cos(n))}leg(t,e){let n=this.B,i=this.foot[t],r=n["thigh_"+t],a=n["calf_"+t],o=n["foot_"+t],l=n["ball_"+t],c=this.gp[r],h=this.gp[a],f=this.gp[o],u=i.ank,d=c.distanceTo(u),g=jt(d,.25,this.legs*.9985);i.over=d-this.legs*.9985,i.lock&&d>g&&(this.stats.reach=Math.max(this.stats.reach,d-g)),d>g&&u.sub(c).multiplyScalar(g/d).add(c);let x=Pt.copy(c).sub(h),m=Qt.copy(f).sub(h),p=Math.acos(jt(x.dot(m)/(this.L1*this.L2),-1,1)),v=Math.acos(jt((this.L1**2+this.L2**2-g*g)/(2*this.L1*this.L2),-1,1)),w=We.copy(x).cross(m),M=ti.set(1,0,0).applyQuaternion(this.gq[r]);(w.lengthSq()<1e-6||p>3.02)&&(w.copy(M).multiplyScalar(-1),ti.copy(x).cross(m).dot(w)<0&&p<3.02&&w.negate()),w.normalize(),Gn.setFromAxisAngle(w,v-p),this.gq[a].premultiply(Gn),f.copy(h).add(m.applyQuaternion(Gn)),Gn.setFromUnitVectors(Pt.copy(f).sub(c).normalize(),Qt.copy(u).sub(c).normalize()),this.gq[r].premultiply(Gn),this.gq[a].premultiply(Gn),h.sub(c).applyQuaternion(Gn).add(c),f.copy(this.off[o]).applyQuaternion(this.gq[a]).add(h),this.gq[o].copy(i.F);let T=this.gp[l].copy(this.off[l]).applyQuaternion(i.F).add(f);this.gq[l].copy(i.F).multiply(this.pose.q[l]);let b=ce(.075,.04,T.y);b>0&&this.gq[l].slerp(fn.setFromAxisAngle(rr,i.curYaw),b),i.last.copy(T);let I=i.tip.x,D=i.tip.y,_=i.tip.z;i.tip.set(0,.012,jn-.05).applyQuaternion(this.gq[l]).add(T),i.heel.set(0,-.045,-.02).applyQuaternion(i.F).add(f),e>0&&i.tipV.set((i.tip.x-I)/e,(i.tip.y-D)/e,(i.tip.z-_)/e);for(let y of[r,a,o,l])this.pose.q[y].copy(Gn.copy(this.gq[this.parent[y]]).invert()).multiply(this.gq[y])}clear(t,e){let n=this.ball,i=n.p.x-t.tip.x,r=n.p.z-t.tip.z,a=Math.hypot(i,r)||1;n.p.x-=i/a*e,n.p.z-=r/a*e}gap(t){return Math.hypot(this.ball.p.x-t.tip.x,this.ball.p.y-t.tip.y,this.ball.p.z-t.tip.z)-Ut-.05}contacts(t){let e=this.ball,n=this.kick,i=this.plan;if(n&&!n.hit&&!n.ready&&n.left<.07&&this.gap(this.foot[n.foot])<.004&&(n.ready=!0,n.f=n.clip.contactFrame-1),n&&n.ready&&!n.hit){let r=this.foot[n.foot],a=this.gap(r);n.hit=!0,n.gap=a,a<0&&this.clear(r,a);let o=e.p,l=n.aim,c=Math.hypot(l.x-o.x,l.z-o.z),h=n.ang;if(a<.2&&o.y<.6){if(n.launch)n.launch(e,h,n);else if(n.type==="shot"){let f=me(17,30,n.power),u=me(.1,.23,n.power)+(n.lift||0),d=n.curl||0;e.strike(Pt.set(Math.sin(h-d*.12)*Math.cos(u)*f,Math.sin(u)*f,Math.cos(h-d*.12)*Math.cos(u)*f),Qt.set(-Math.cos(h)*9,d*-46,Math.sin(h)*9))}else{let f=jt(Math.sqrt(16+2*xs*c)*(1+c*.012),6,17);e.strike(Pt.set(Math.sin(h)*f,.35,Math.cos(h)*f),Qt.set(Math.cos(h)*f*5,0,-Math.sin(h)*f*5))}this.events.push({type:n.type,foot:n.foot,gap:a,v:e.v.length(),footV:r.tipV.length()}),this.free=this.t+.55,this.own=!1}else this.events.push({type:"miss",gap:a});return}if(this.cut&&this.own){let r=this.cut,a=this.foot[r.foot],o=this.gap(a);r.t>=r.T*.7&&o<.03||r.t>=r.T&&o<.12?(this.cut=null,a.held=!1,o<0&&!r.over&&this.clear(a,o),this.touch(a,null,o,r)):r.t>r.T+.08&&(this.cut=null,this.cutAt=this.t+.08);return}if(i&&i.foot&&this.own&&i.T<.1){let r=this.foot[i.foot],a=this.gap(r);if(a<0&&this.clear(r,a),a<.006||i.T-t<=.004&&a<.075){this.touch(r,i,a);return}}if(!(this.t<(this.shield||0)))for(let r of"lr"){if(n&&r===n.foot&&!n.hit)continue;let a=this.foot[r];for(let o of[a.tip,a.heel]){let l=e.p.x-o.x,c=e.p.y-o.y,h=e.p.z-o.z,f=Math.hypot(l,c,h),u=Ut+.05;if(f>=u||f<1e-5)continue;let d=l/f,g=h/f,x=a.lock||this.stopping&&this.own?Pt.set(0,0,0):Pt.copy(a.tipV);this.stopping&&this.own&&(e.v.x*=.8,e.v.z*=.8);let m=this.own?this.speed+.2:7;x.length()>m&&x.setLength(m);let p=(e.v.x-x.x)*d+(e.v.z-x.z)*g;e.p.x+=d*(u-f),e.p.z+=g*(u-f),p<0&&(e.v.x-=p*1.12*d,e.v.z-=p*1.12*g,p<(this.speed<1.8?-1.2:0)&&(e.v.x*=.75,e.v.z*=.75),p<-2&&this.events.push({type:"trap",foot:r,e:-p}))}}}touch(t,e,n,i){let r=this.ball,a=this.speed,o=Math.max(this.rate,.8),l=!i&&this.t>this.hard&&this.want>0&&a>2.2&&Math.abs(ue(Math.atan2(this.dir.x,this.dir.z)-this.h))>1.9,c=this.want>0&&!l,h,f;if(c){let d=i?3.2:me(2.6,se.fast,ce(1.5,6.5,a));f=this.h+jt(ue(Math.atan2(this.dir.x,this.dir.z)-this.h),-d,d);let g=Math.abs(ue(f-this.h)),x=a>5&&g<.3?3:1,m=jt(this.want,a-4*.5/o,a+3.4*x*.5/o)*(1-se.out*ce(.4,1.8,g));g>.35&&(x=Math.max(1,Math.min(3,Math.round(Math.hypot(Math.sin(f)*m-this.v.x,Math.cos(f)*m-this.v.z)/se.push*o*2+.2))));let p=x*.5/o,v=x%2?t.s==="l"?-1:1:t.s==="l"?1:-1,w=this.reach(m),M=Math.sin(f),T=Math.cos(f),b=this.p.x+(this.v.x+M*m)/2*p,I=this.p.z+(this.v.z+T*m)/2*p,D=b+M*w+T*v*.1-r.p.x,_=I+T*w-M*v*.1-r.p.z,y=Math.hypot(D,_);if(h=ia.pace(y,p),Pt.set(D/y*h,a>4.8?.45:.12,_/y*h),i){let E=Math.atan2(this.v.x,this.v.z),P=Math.abs(ue(f-E)),F=me(se.err,se.err2,ce(3,6,a));if(P>se.back&&a>3.6)h=a*se.kill,Pt.set(Math.sin(E)*h,0,Math.cos(E)*h),i.kill=!0;else{let k=f+jt(ue(Math.atan2(Pt.x,Pt.z)-f),-F,F);h=jt(h,1.4,me(4.2,se.vmin,ce(.7,se.sm,P)*ce(2.2,5.5,a))),Pt.set(Math.sin(k)*h,.12,Math.cos(k)*h)}this.hard=this.t+.7}this.meet=this.t+p}else{f=this.h;let d=a<1.2?.02:a*a/(2*(l?se.stop:4.2))+(l?-.1:-.2),g=!l&&a>3;h=g?a*.65:ia.settle(d),Pt.set(Math.sin(f)*h,0,Math.cos(f)*h),this.stopping=!g,this.meet=0}r.strike(Pt,Qt.set(Pt.z/Ut*.9,0,-Pt.x/Ut*.9)),this.lastTouch=t.s,this.lastAt=this.t,this.shield=this.t+(i?.over&&!i.kill?.4:c?.14:.26);let u={type:"touch",cut:!!i,foot:t.s,gap:n,t:this.t,s:a,v:h};this.touches.push(u),this.touches.length>60&&this.touches.shift(),this.events.push(u),this.plan=null}};var bn=(s,t,e)=>s<t?t:s>e?e:s,rh=(s,t,e)=>s+(t-s)*e,ra=(s,t,e)=>(e=bn((e-s)/(t-s),0,1),e*e*(3-2*e));var xl=new C(0,1,0),ei=new C,lr=new C,iy=new C,sy=new C,yl=new C,Ln=new It,_l=new It,Gf=new It,Vi=Math.PI/180,ry={dive:{spine:[-8,0,6],head:[-6,0,0],armL:[[.12,1,.12],[.05,1,.18]],armR:[[-.12,1,.12],[-.05,1,.18]],legL:[[.16,-.75,.62],[.1,-.8,-.5]],legR:[[-.12,-1,-.1],[-.05,-.95,-.3]]},tuck:{spine:[14,0,0],head:[8,0,0],armL:[[.3,-.35,.85],[-.5,.25,.8]],armR:[[-.3,-.35,.85],[.5,.25,.8]],legL:[[.14,-.55,.8],[.05,-.75,-.65]],legR:[[-.14,-.7,.65],[-.05,-.7,-.7]]},kneel:{spine:[16,0,0],head:[-14,0,0],armL:[[.35,-.9,.3],[.2,-.85,.5]],armR:[[-.35,-.9,.3],[-.2,-.85,.5]],legL:[[.12,-.35,.93],[.02,-1,-.12]],legR:[[-.12,-.92,.3],[-.05,-.35,-.95]]},scoop:{spine:[52,0,0],head:[-26,0,0],armL:[[.2,-.85,.5],[0,-.8,.6]],armR:[[-.2,-.85,.5],[0,-.8,.6]],legL:[[.2,-.45,.88],[.06,-.9,-.42]],legR:[[-.18,-.85,.5],[-.05,-.55,-.82]]},slide:{spine:[24,0,0],head:[22,0,0],armL:[[.8,-.55,-.35],[.45,-.85,-.3]],armR:[[-.85,-.2,.3],[-.6,.35,.6]],legL:[[.45,-.6,.72],[-.55,-.72,-.35]],legR:[[-.06,-.72,.7],[-.02,-.85,.5]]},fall:{spine:[6,0,0],head:[-24,0,0],armL:[[.55,.35,.8],[.2,.75,.65]],armR:[[-.55,.35,.8],[-.2,.75,.65]],legL:[[.12,-1,-.02],[.04,-.85,-.45]],legR:[[-.14,-.96,.25],[-.04,-.75,-.65]]},jump:{spine:[-13,0,0],head:[-16,0,0],armL:[[.75,.1,.55],[.35,.65,.6]],armR:[[-.75,.1,.55],[-.35,.65,.6]],legL:[[.1,-1,.02],[.02,-.7,-.7]],legR:[[-.1,-.95,.3],[-.02,-.72,-.68]]},nod:{spine:[24,0,0],head:[26,0,0],armL:[[.65,-.35,-.3],[.5,-.1,.6]],armR:[[-.65,-.35,-.3],[-.5,-.1,.6]],legL:[[.1,-.95,.3],[.02,-.9,-.3]],legR:[[-.1,-.92,.35],[-.02,-.9,-.35]]},crouch:{spine:[20,0,0],head:[-12,0,0],armL:[[.45,-.85,-.25],[.3,-.6,.7]],armR:[[-.45,-.85,-.25],[-.3,-.6,.7]],legL:[[.2,-.75,.62],[.06,-.88,-.45]],legR:[[-.2,-.75,.62],[-.06,-.88,-.45]]}},ay={ready:{spine:[15,0,0],armL:[[.6,-.75,.3],[.1,-.25,.95]],armR:[[-.6,-.75,.3],[-.1,-.25,.95]]},over:{spine:[-15,0,0],armL:[[.32,.9,.05],[-.28,.55,-.75]],armR:[[-.32,.9,.05],[.28,.55,-.75]]},release:{spine:[16,0,0],armL:[[.25,.55,.8],[-.08,.35,.95]],armR:[[-.25,.55,.8],[.08,.35,.95]]},joy:{spine:[-8,0,0],armL:[[.8,.62,.1],[.45,.92,.1]],armR:[[-.8,.62,.1],[-.45,.92,.1]]},wings:{spine:[6,0,0],armL:[[1,.12,-.05],[1,.08,-.1]],armR:[[-1,.12,-.05],[-1,.08,-.1]]},gutted:{spine:[14,0,0],armL:[[.7,.5,.45],[-.65,.7,-.05]],armR:[[-.7,.5,.45],[.65,.7,-.05]]},hug:{spine:[8,0,0],armL:[[.3,-.85,.35],[-.35,.1,.9]],armR:[[-.3,-.85,.35],[.35,.1,.9]]},sling:{spine:[-6,-24,0],armL:[[.5,.1,.85],[.2,.2,.95]],armR:[[-.75,.35,-.55],[-.35,.85,-.35]]},slung:{spine:[16,22,0],armL:[[.6,-.7,-.2],[.4,-.75,.4]],armR:[[-.2,.45,.85],[.05,.1,1]]}},vl=class extends gl{constructor(t,e,n){super(t,e),Object.assign(this,n);let i=this.B;this.rest={};for(let r of"lr")this.rest[r]={up:this.off[i["lowerarm_"+r]].clone().normalize(),fore:this.off[i["hand_"+r]].clone().normalize(),thigh:this.off[i["calf_"+r]].clone().normalize(),calf:this.off[i["foot_"+r]].clone().normalize()};this.A1=this.off[i.lowerarm_l].length(),this.A2=this.off[i.hand_l].length(),this.lib={};for(let[r,a]of Object.entries(ry))this.lib[r]=this.build(a);for(let[r,a]of Object.entries(ay))this.lib[r]=this.build(a);this.armNames=["spine_01","spine_02","spine_03","upperarm_l","lowerarm_l","upperarm_r","lowerarm_r"].map(r=>i[r]),this.over=null,this.overW=0}reset(t,e,n){this.act=null,this.over=null,this.overW=0,this.grab=null,this.grabW=0,this.face=null,this.strafe=!1,super.reset(t,e,n),this.trapF=null,this.joy=null}build(t){let e=this.names.map(()=>new It),n=this.B,i=o=>new It().setFromAxisAngle(xl,o[1]*Vi).multiply(new It().setFromAxisAngle(new C(1,0,0),o[0]*Vi)).multiply(new It().setFromAxisAngle(new C(0,0,1),o[2]*Vi)),r=t.spine||[0,0,0];for(let o of["spine_01","spine_02","spine_03"])e[n[o]].copy(i(r.map(l=>l/3)));if(t.head)for(let o of["neck_01","head"])e[n[o]].copy(i(t.head.map(l=>l/2)));let a=(o,l,c,h,f,u)=>{if(!l)return;let d=new It().setFromUnitVectors(f,new C(...l[0]).normalize()),g=new It().setFromUnitVectors(u,new C(...l[1]).normalize());e[n[c+o]].copy(d),e[n[h+o]].copy(d.clone().invert().multiply(g))};return a("_l",t.armL,"upperarm","lowerarm",this.rest.l.up,this.rest.l.fore),a("_r",t.armR,"upperarm","lowerarm",this.rest.r.up,this.rest.r.fore),a("_l",t.legL,"thigh","calf",this.rest.l.thigh,this.rest.l.calf),a("_r",t.legR,"thigh","calf",this.rest.r.thigh,this.rest.r.calf),e}get busy(){return!!this.act}get down(){return!!this.act&&this.act.type!=="jump"}update(t,e){if(this.act){this.t+=t,this.events.length=0,this.own=!1,this.pend=null,this.want=0,this.runAct(t);return}this.face=e.face??null,this.strafe=this.face!==null&&!this.own&&!this.kick,super.update(t,e)}locomote(t,e){if(!this.strafe)return super.locomote(t,e);this.plan=null,this.stopping=e===0;let n=Math.cos(Math.atan2(this.dir.x,this.dir.z)-this.h),i=rh(2.9,3.7,(n+1)/2)*this.pace,r=Math.min(e,i);this.turn(this.face,t,6.5),ei.set((this.dir.x*r-this.v.x)*8,0,(this.dir.z*r-this.v.z)*8),ei.length()>8&&ei.setLength(8),this.move(ei,t)}arms(t){super.arms(this.over?t*.2:t);let e=this.over;this.overW=bn(this.overW+(e?1:-1)*.075*(e?.rate||1),0,1),e&&(this.lastOver=e);let n=this.lastOver;if(!n||this.overW<=0)return;let i=ra(0,1,this.overW),r=this.lib[n.a],a=n.b?this.lib[n.b]:null,o=n.mix||0;for(let l of this.armNames)Ln.copy(r[l]),a&&o&&Ln.slerp(a[l],o),this.pose.q[l].slerp(Ln,i)}hold(t,e=null,n=0,i=1){this.over=t?{a:t,b:e,mix:n,rate:i}:null}solve(t){super.solve(t),this.hands(t)}hands(t){let e=this.grab;if(this.grabW=bn(this.grabW+(e?9:-7)*t,0,1),e&&(this.grabP=(this.grabP||new C).copy(e)),this.grabW<=0||!this.grabP)return;let n=ra(0,1,this.grabW),i=this.B;for(let[r,a]of[["l",1],["r",-1]]){if(this.oneHand&&r==="l")continue;let o=i["upperarm_"+r],l=i["lowerarm_"+r],c=i["hand_"+r],h=this.gp[o],f=ei.set(a*.1,0,0).applyQuaternion(this.gq[i.spine_03]).add(this.grabP),u=this.gp[c];lr.copy(u).lerp(f,n);let d=lr.sub(h),g=bn(d.length(),.18,(this.A1+this.A2)*.995);d.normalize();let x=bn((this.A1**2+g*g-this.A2**2)/(2*this.A1*g),-1,1),m=iy.set(a*.7,-.75,-.25).applyQuaternion(this.gq[i.spine_03]);m.addScaledVector(d,-m.dot(d)).normalize();let p=sy.copy(d).multiplyScalar(x*this.A1).addScaledVector(m,Math.sqrt(1-x*x)*this.A1),v=this.gq[this.parent[o]];Ln.setFromUnitVectors(yl.copy(this.rest[r].up).applyQuaternion(v),m.copy(p).normalize()),this.gq[o].copy(Ln).multiply(v),this.gp[l].copy(h).add(p);let w=d.multiplyScalar(g).sub(p).normalize();Ln.setFromUnitVectors(yl.copy(this.rest[r].fore).applyQuaternion(this.gq[o]),w),this.gq[l].copy(Ln).multiply(this.gq[o]),this.gp[c].copy(this.gp[l]).addScaledVector(w,this.A2),this.gq[c].copy(this.gq[l]),this.pose.q[o].copy(_l.copy(v).invert()).multiply(this.gq[o]),this.pose.q[l].copy(_l.copy(this.gq[o]).invert()).multiply(this.gq[l]),this.pose.q[c].identity()}}palms(t){return t.copy(this.gp[this.B.hand_l]).add(this.gp[this.B.hand_r]).multiplyScalar(.5)}start(t,e={}){this.kick=null,this.plan=null,this.pend=null,this.over=null,this.overW=0,t!=="dive"&&t!=="scoop"&&(this.grab=null);let n={q:this.pose.q.map(i=>i.clone()),r:this.pose.r.clone()};n.r.y=this.gp[0].y,n.q[0].copy(Ln.setFromAxisAngle(xl,-this.h)).multiply(this.gq[0]),n.r.x=n.r.z=0,this.p.x=this.gp[0].x,this.p.z=this.gp[0].z,this.act={type:t,t:0,from:n,x:this.p.x,z:this.p.z,vx:this.v.x,vz:this.v.z,h:this.h,hit:!1,...e},this.mode="act",this.events.push({type:"act",act:t})}key(t,e){let n=this.pose,i=this.act,r=0;for(;r<t.length&&e>t[r][0];)r++;let a=t[Math.min(r,t.length-1)],o=r>0?t[r-1]:null,l=ra(o?o[0]:0,a[0],e),c=(f,u)=>(_l.setFromAxisAngle(yl.set(0,0,1),f[2]*Vi),Gf.setFromAxisAngle(yl.set(1,0,0),f[0]*Vi),u.setFromAxisAngle(xl,f[1]*Vi).multiply(_l).multiply(Gf)),h=this.lib[a[1]];for(let f=1;f<n.q.length;f++)n.q[f].copy(o?this.lib[o[1]][f]:i.from.q[f]).slerp(h[f],l);c(a[3],Ln),o?c(o[3],n.q[0]):n.q[0].copy(i.from.q[0]),n.q[0].slerp(Ln.clone(),l),n.r.set(0,rh(o?o[2]:i.from.r.y,a[2],l),0)}runAct(t){let e=this.act;e.t+=t;let n=e.t,i=this.p.x,r=this.p.z,a=1;if(e.type==="dive"){let c=Math.sign(e.L)||1,h=e.T,f=rh(86,34,bn(e.y/2.3,0,1)),u=bn(e.y-1.12*Math.cos(f*Vi),.2,1.4),d=Math.sin(f*Vi)*1.12,g=Math.max(0,Math.abs(e.L)-d),x=bn(h*.72,.2,.5),m=h-x,p=Math.max(.12,Math.sqrt(2*Math.max(.02,u-.17)/9.8)),v=h+p;a=v+1.15;let w=n<h?g*Math.pow(bn(n/h,0,1),1.5):g+g/h*.5*(1-Math.exp(-(n-h)*3)),M=Math.cos(e.h)*c,T=-Math.sin(e.h)*c;this.p.x=e.x+M*w+Math.sin(e.h)*.25*ra(0,h,n),this.p.z=e.z+T*w+Math.cos(e.h)*.25*ra(0,h,n),this.key([[Math.max(.05,m*.8),"crouch",.72,[6,0,-10*c]],[h,"dive",u,[0,0,-f*c]],[v,"dive",.17,[0,0,-88*c]],[v+.35,"tuck",.2,[6,0,-84*c]],[v+.75,"kneel",.5,[10,0,-8*c]],[a,"crouch",.78,[6,0,0]]],n)}else if(e.type==="slide"){a=1.35;let c=e.v0*Math.exp(-2.5*n)*(n<.8?1:0);this.p.x+=Math.sin(e.h)*c*t,this.p.z+=Math.cos(e.h)*c*t,this.key([[.2,"slide",.42,[-38,0,10]],[.32,"slide",.17,[-52,0,14]],[.72,"slide",.16,[-50,0,14]],[1.06,"kneel",.5,[6,0,0]],[a,"crouch",.8,[8,0,0]]],n)}else if(e.type==="fall"){let c=e.long?1.8:e.brief?.5:.75;a=c+.95;let h=Math.exp(-2.4*n);this.p.x+=e.vx*h*t,this.p.z+=e.vz*h*t,this.key([[.22,"fall",.62,[42,0,6]],[.42,"fall",.17,[80,0,10]],[c,"fall",.16,[82,0,12]],[c+.5,"kneel",.5,[14,0,0]],[a,"crouch",.8,[8,0,0]]],n)}else if(e.type==="scoop"){a=1.15;let c=Math.exp(-6*n);this.p.x+=e.vx*c*t,this.p.z+=e.vz*c*t,this.key([[.2,"scoop",.52,[16,0,0]],[.62,"scoop",.5,[16,0,0]],[a,"crouch",.84,[4,0,0]]],n)}else if(e.type==="jump"){let c=e.T,h=Math.sqrt(2*e.rise/9.8),f=Math.max(.03,c-h);a=c+h+.12;let u=bn(n-f,0,h*2),d=.93+9.8*h*u-4.9*u*u,g=n<c?1:.5;this.p.x+=e.ux*g*t,this.p.z+=e.uz*g*t,this.key([[f,"crouch",.8,[6,0,0]],[Math.max(f+.05,c-.08),e.keeper?"dive":"jump",d,[e.keeper?0:-8,0,0]],[c+.04,e.keeper?"dive":"nod",d,[e.keeper?0:12,0,0]],[a,"crouch",.84,[8,0,0]]],n),n>f&&n<f+h*2&&(this.pose.r.y=Math.max(this.pose.r.y*0+d,.8))}let o=this.box;this.p.x=bn(this.p.x,-o.x,o.x),this.p.z=bn(this.p.z,o.back,o.front),this.v.set((this.p.x-i)/t,0,(this.p.z-r)/t),this.fk(this.pose,this.p,this.h);let l=9;for(let c of"lr")for(let h of["foot_","ball_","calf_","hand_","lowerarm_"])l=Math.min(l,this.gp[this.B[h+c]].y-(h==="ball_"?this.m.ball:h==="foot_"?.06:.05));if(l=Math.min(l,this.gp[0].y-.13,this.gp[this.B.head].y-.08),l<0){for(let c of this.gp)c.y-=l;this.pose.r.y-=l}this.grab&&this.hands(t),this.feet(t),n>=a&&this.rise()}feet(t){let e=this.m;for(let n of"lr"){let i=this.foot[n],r=this.gp[this.B["ball_"+n]],a=i.tip.x,o=i.tip.y,l=i.tip.z;i.last.copy(r),i.tip.set(0,.012,.022).applyQuaternion(this.gq[this.B["ball_"+n]]).add(r),i.heel.set(0,-.045,-.02).applyQuaternion(this.gq[this.B["foot_"+n]]).add(this.gp[this.B["foot_"+n]]),t>0&&i.tipV.set((i.tip.x-a)/t,(i.tip.y-o)/t,(i.tip.z-l)/t),i.lock=!1,i.step=null,i.curYaw=this.footYaw(n),i.planted=!1}}rise(){let t=this.act;this.act=null,Ln.setFromAxisAngle(xl,-this.h).multiply(this.gq[0]),this.pose.q[0].copy(Ln),this.startBlend(.28),this.mode="stand",this.crouch=0,this.drop=0,this.lean.set(0,0,0),this.hv=0,this.v.multiplyScalar(.2),this.acc.set(0,0,0),this.phase=0,this.dirAng=0,this.air=0;for(let e of"lr"){let n=this.foot[e];n.pos.copy(n.last),n.out.copy(n.last),n.off.set(0,0,0),n.offYaw=0,n.aimW=0,n.y0=void 0,n.held=!1,this.beginStep(e),n.step.d=e==="l"?.22:.3}this.free=this.t+.15,this.events.push({type:"up",act:t.type})}aimFoot(t,e,n){let i=this.trapF;if(i&&i.s===t&&!this.kick){let r=this.ball;ei.set(r.p.x-this.p.x,0,r.p.z-this.p.z);let a=ei.length()||1;ei.multiplyScalar(1/a),lr.set(r.p.x-ei.x*(Ut+.075),bn(r.p.y-.04,.068,.45),r.p.z-ei.z*(Ut+.075)).sub(e.out);let o=lr.length(),l=i.r||.42;o>l&&lr.multiplyScalar(l/o),e.aimOff.copy(lr).multiplyScalar(i.w),e.out.add(e.aimOff),e.aimW=1,e.lock&&(e.lock=!1);return}super.aimFoot(t,e,n)}};var Oe=(s,t,e)=>s<t?t:s>e?e:s,Dn=(s,t,e)=>s+(t-s)*e,Kt=(s,t,e)=>(e=Oe((e-s)/(t-s),0,1),e*e*(3-2*e)),bl=Math.PI/180,cr=new C(1,0,0),Ml=new C(0,1,0),Hi=new C,dn=new C,Sn=new C,Wn=new C,ni=new C,Ue=new It,ah=new It,hr=class extends vl{constructor(t,e){super(t,e,{});let n=i=>this.names.indexOf(i.endsWith("_l")?i.slice(0,-1)+"r":i.endsWith("_r")?i.slice(0,-1)+"l":i);this.flip=this.names.map(n),this.raw=t.pose(),this.cap=t.pose(),this.trk={},this.legU=this.off[this.B.calf_l].length(),this.legL=this.off[this.B.foot_l].length(),this.ankle={};for(let i of"lr")this.ankle[i]=this.m.ball-this.off[this.B["ball_"+i]].y;for(let i of["guard","dive","leap","cheer","stand"]){let r=this.m.clips[i].n,a=this.trk[i]={n:r,l:[],r:[],L:[],R:[],root:[]};for(let o=0;o<r;o++){this.m.sample(i,o,!0,this.cap),this.fk(this.cap,{x:0,z:0},0);for(let[l,c]of[["l","foot_l"],["r","foot_r"],["L","hand_l"],["R","hand_r"],["root","pelvis"]])a[l].push(this.gp[this.B[c]].clone())}}}clip(t,e,n,i,r){if(!i)return this.m.sample(t,e,n,r);this.m.sample(t,e,n,this.raw);let a=this.raw.q;for(let o=0;o<a.length;o++){let l=a[this.flip[o]];r.q[o].set(l.x,-l.y,-l.z,l.w)}return r.r.set(-this.raw.r.x,this.raw.r.y,this.raw.r.z),r}track(t,e,n,i,r){let a=this.trk[t],o=i?{l:"r",r:"l",L:"R",R:"L",root:"root"}[e]:e;n=Oe(n,0,a.n-1.001);let l=Math.floor(n);return r.copy(a[o][l]).lerp(a[o][l+1],n-l),i&&(r.x=-r.x),r}to(t,e,n=null){let i=this.pose;for(let r=0;r<i.q.length;r++)n&&i.q[r].copy(n.q[r]),i.q[r].slerp(t.q[r],e);n&&i.r.copy(n.r),i.r.lerp(t.r,e)}reach(t,e,n,i,r=!0){let a=this.off[e].length(),o=this.off[n].length(),l=this.gp,c=this.gq;Hi.copy(l[t]),dn.copy(i).sub(Hi);let h=Oe(dn.length(),.16,(a+o)*.997);dn.normalize(),Sn.copy(l[e]).sub(Hi),Wn.copy(Sn).addScaledVector(dn,-Sn.dot(dn)),Wn.lengthSq()<1e-5&&Wn.set(0,0,1).applyQuaternion(c[t]),Wn.normalize();let f=Oe((a*a+h*h-o*o)/(2*a*h),-1,1);ni.copy(dn).multiplyScalar(f*a).addScaledVector(Wn,Math.sqrt(1-f*f)*a),Ue.setFromUnitVectors(Sn.normalize(),Wn.copy(ni).normalize());let u=ah.copy(c[n]);c[t].premultiply(Ue),c[e].premultiply(Ue),c[n].premultiply(Ue),Sn.copy(l[n]).sub(l[e]).applyQuaternion(Ue).normalize(),l[e].copy(Hi).add(ni),Wn.copy(dn).multiplyScalar(h).sub(ni).normalize(),Ue.setFromUnitVectors(Sn,Wn),c[e].premultiply(Ue),c[n].premultiply(Ue),l[n].copy(l[e]).addScaledVector(Wn,o),r||c[n].copy(u),this.local(t),this.local(e),this.local(n)}local(t){this.pose.q[t].copy(this.gq[this.parent[t]]).invert().multiply(this.gq[t])}stand(t,e,n){if(n<=0)return;let i=this.B,r=i["foot_"+t],a=i["ball_"+t];this.reach(i["thigh_"+t],i["calf_"+t],r,Wn.copy(this.gp[r]).lerp(e,n).clone(),!1),this.gq[a].copy(this.gq[r]).multiply(this.pose.q[a]),this.gp[a].copy(this.off[a]).applyQuaternion(this.gq[r]).add(this.gp[r])}ground(){let t=this.B,e=this.gp,n=0;for(let[i,r]of[["pelvis",.135],["spine_02",.125],["spine_03",.12],["neck_01",.09],["head",.1],["thigh_l",.09],["thigh_r",.09],["calf_l",.058],["calf_r",.058],["upperarm_l",.062],["upperarm_r",.062],["lowerarm_l",.045],["lowerarm_r",.045]])n=Math.min(n,e[t[i]].y-r);if(this.sink=n<(this.sink||0)?n:Dn(this.sink||0,n,.2),this.sink<-5e-4)for(let i of e)i.y-=this.sink;for(let i of"lr"){let r=e[t["hand_"+i]];r.y<.05&&this.reach(t["upperarm_"+i],t["lowerarm_"+i],t["hand_"+i],ni.copy(r).setY(.05).clone());let a=e[t["ball_"+i]],o=e[t["foot_"+i]],l=Math.max(this.m.ball-.003-a.y,.055-o.y);l>0&&this.stand(i,ni.copy(o).setY(o.y+l).clone(),1)}}clear(){let t=this.B;for(let e of"lr"){let n=this.gp[t["hand_"+e]],i=this.gp[t.pelvis],r=this.gp[t.spine_03];dn.copy(r).sub(i);let a=dn.length();dn.multiplyScalar(1/a),Sn.copy(n).sub(i);let o=Sn.dot(dn);if(o<-.22||o>a+.12)continue;Sn.addScaledVector(dn,-o),Hi.set(1,0,0).applyQuaternion(this.gq[o>a*.5?t.spine_03:t.pelvis]);let l=Sn.dot(Hi),c=Wn.copy(Sn).addScaledVector(Hi,-l).length(),h=Math.hypot(l/.235,c/.205);h>=1||h<.05||this.reach(t["upperarm_"+e],t["lowerarm_"+e],t["hand_"+e],ni.copy(n).addScaledVector(Sn,1/h-1).clone())}}ease(t){var i,r,a;let e=this.B,n=this.soft||(this.soft={off:{},a:{},b:{},n:0,at:-1});n.at!==this.act&&(n.at=this.act,n.n=n.n?1:0);for(let o of"lr")for(let l of["upperarm_","lowerarm_","hand_"]){let c=e[l+o],h=this.pose.q[c],f=(i=n.off)[c]||(i[c]=new It),u=(r=n.a)[c]||(r[c]=new It),d=(a=n.b)[c]||(a[c]=new It);if(!n.n){u.copy(h),d.copy(h),f.identity();continue}Ue.copy(d).invert().multiply(u).premultiply(u),Ue.angleTo(h)>.035&&f.multiply(Ue.multiply(ah.copy(h).invert())).normalize(),d.copy(u),u.copy(h),f.slerp(ah.identity(),1-Math.exp(-15*t)),h.premultiply(f);let g=this.parent[c];this.gq[c].copy(this.gq[g]).multiply(h),this.gp[c].copy(this.off[c]).applyQuaternion(this.gq[g]).add(this.gp[g])}n.n=1}feel(t){this.start(t==="joy"?"cheer":"slump");let e=this.act;e.feet={l:this.gp[this.B.foot_l].clone(),r:this.gp[this.B.foot_r].clone()},e.lead=e.feet.l.y>e.feet.r.y?"l":"r",e.p0={q:this.pose.q.map(n=>n.clone()),r:new C(0,this.gp[0].y,0)},e.p0.q[0].copy(Ue.setFromAxisAngle(Ml,-this.h)).multiply(this.gq[0])}runMood(t){let e=this.act,n=e.type==="cheer",i=n?"cheer":"stand",r=e.t+=t,a=Math.exp(-5*r),o=this.cap;e.go=(e.go||0)+t*a;let l=n?9+r*30*(r<.9?1.12:.9):10+r*30,c=this.trk[i].n;this.clip(i,n?Math.min(l,c-2):l,!n,!1,o);let h=this.track(i,"root",n?9:10,!1,Hi).clone();o.r.x-=h.x,o.r.z-=h.z;let f=n?Kt(1.45,2,r):0,u=this.B,d=n?.5-.5*Math.cos(r*10.5):0;if(n){let x=Kt(.38,.8,r)*(1-f),m=x*Kt(.7,.9,r);o.r.y-=d*m*.05,o.q[u.spine_02].multiply(Ue.setFromAxisAngle(cr,d*m*.1)),o.q[u.head].multiply(Ue.setFromAxisAngle(cr,x*(.1*d-.1)));for(let[p,v]of[["l",1],["r",-1]])o.q[u["upperarm_"+p]].premultiply(Ue.setFromAxisAngle(ni.set(0,0,1),-v*x*(.34+.16*d*m+(v>0?.1:0)))),o.q[u["lowerarm_"+p]].multiply(Ue.setFromAxisAngle(cr,-x*.2-m*d*.55));if(f>0){let p=this.cap2||(this.cap2={q:o.q.map(w=>w.clone()),r:new C});this.clip("stand",10+r*30,!0,!1,p);for(let w=1;w<o.q.length;w++)o.q[w].slerp(p.q[w],f);let v=Kt(1.6,2,r)*(1-Kt(3,3.8,r));o.q[u.spine_02].multiply(Ue.setFromAxisAngle(cr,.16*v)),o.q[u.spine_03].multiply(Ue.setFromAxisAngle(cr,.12*v)),o.r.y-=.035*v}}else{let x=Kt(.1,.9,r),m=Math.sin(r*2.6)*.1*Kt(.7,1.3,r);for(let[p,v]of[["spine_02",.1],["spine_03",.12],["neck_01",.26],["head",.3]])o.q[u[p]].multiply(Ue.setFromAxisAngle(cr,v*x));o.q[u.head].multiply(Ue.setFromAxisAngle(Ml,m));for(let[p,v]of[["l",1],["r",-1]])o.q[u["clavicle_"+p]].premultiply(Ue.setFromAxisAngle(ni.set(0,0,1),-v*.1*x))}let g=Kt(0,n?.34:.5,r);this.to(o,g,e.p0),this.p.x=e.x+e.vx*e.go,this.p.z=e.z+e.vz*e.go,this.v.set(e.vx*a,0,e.vz*a),this.fk(this.pose,this.p,this.h);for(let x of"lr"){let m=this.track(i,x,n?Math.min(l,c-2):10,!1,ni).clone();m.x-=h.x,m.z-=h.z,m.applyAxisAngle(Ml,this.h),m.x+=this.p.x,m.z+=this.p.z;let p=x===e.lead?Kt(0,.26,r):Kt(.2,.48,r),v=e.feet[x].clone();v.y=Math.max(v.y,this.ankle[x]-.01),v.lerp(m,p),v.y+=Math.sin(Math.PI*p)*.05,this.stand(x,v,1)}if(f>0){let x=f*(1-Kt(3.1,3.9,r)),m=.5-.5*Math.cos((r-1.9)*9.5),p=Kt(1.85,2,r)*(1-Kt(3,3.3,r))*m,v=this.B.hand_r;x>0&&(dn.set(-.17,.2-.17*p,.3+.04*p).applyQuaternion(Ue.setFromAxisAngle(Ml,this.h)).add(this.gp[this.B.spine_03]),this.reach(this.B.upperarm_r,this.B.lowerarm_r,v,Sn.copy(this.gp[v]).lerp(dn,x).clone()),this.gq[v].slerp(this.gq[this.B.lowerarm_r],x),this.local(v))}this.clear(),this.ease(t),this.ground(),this.feet(t)}};var aa=(s,t,e)=>s<t?t:s>e?e:s;var Wf=.072,qf=new C,ur={x:1.78,z:-3.35},oy={open:{spine:[-7,-15,4],armL:[[.96,.18,.12],[.86,.3,.42]],armR:[[-.5,-.8,-.35],[-.35,-.75,.55]]},close:{spine:[15,13,-4],armL:[[.74,-.22,.64],[.12,.05,1]],armR:[[-.62,-.62,-.5],[-.62,-.6,-.42]]}},fr=class extends hr{constructor(t,e){super(t,e),this.may=!1,this.box={x:12,back:-11,front:9.5};for(let[n,i]of Object.entries(oy))this.lib[n]=this.build(i)}stage(){this.reset(ur.x,ur.z,Math.atan2(-ur.x,-ur.z)*0+Math.atan2(-ur.x*.8,-ur.z)),this.run=null,this.done=!1,this.over=null,this.drift=0}go(t){this.run={...t,t:0},qf.set(aa(t.x*.92,-2.85,3.6),0,11),this.aim=qf.clone(),this.done=!1}tick(t){let e={x:0,z:0},n=this.run;if(n&&!this.kick&&!this.done){n.t+=t;let i=.3,r=-.62,a=i-this.p.x,o=r-this.p.z,l=Math.hypot(a,o)||1;e.x=a/l,e.z=o/l,e.analog=!0;let c=aa(.42+n.t*.75,.42,1);e.x*=c,e.z*=c,c>=1&&(e.analog=!1),this.pend={type:"shot",power:n.power,aim:this.aim,t:9,launch:n.launch}}else this.done&&this.drift>0&&(this.drift-=t,e.x=Math.sin(this.h)*.3,e.z=Math.cos(this.h)*.3,e.analog=e.walk=!0);this.done&&!this.act&&!this.kick&&this.mood&&this.drift<.6&&(this.drift<=0||this.foot.r.last.y<.045)&&this.feel(this.mood),this.update(t,e),this.kick?.hit&&!this.done&&(this.done=!0,this.drift=.9)}runAct(t){return this.act.type==="cheer"||this.act.type==="slump"?this.runMood(t):super.runAct(t)}runKick(t){let e=this.kick,n=.42;if(e.hit)e.rate=1+(e.rate-1)*Math.exp(-9*t),e.f+=t*60*(e.rate-1);else{let r=aa((e.age+t)/e.T,0,1),a=29.5*(r*(1-n)+n*r*r*r)+e.f0;e.play=Math.max(0,a-e.f)/(t*60),e.rate=29.5/60/e.T*(1+2*n)}super.runKick(t);let i=this.kick?this.kick.f-this.kick.clip.contactFrame:99;i>-20&&i<26?this.hold("open","close",aa((i+7)/20,0,1),.75):this.hold(null)}startKick(t){let e=this.m.clips.shot,n=this.ball;if(!(this.mode==="stand"||this.foot.r.lock))return;let i=null,r=Math.atan2(t.aim.x-n.p.x,t.aim.z-n.p.z),a=Math.sin(r),o=Math.cos(r),l=n.p.x-a*(Yt+Wf)-(e.foot[0]*o+e.foot[2]*a),c=n.p.z-o*(Yt+Wf)-(-e.foot[0]*a+e.foot[2]*o),h=aa(this.speed*.62,1.6,2.7);for(let u=.42;u<=.62;u+=.02){let d=6*(l-this.p.x)/(u*u)-(4*this.v.x+2*a*h)/u,g=6*(c-this.p.z)/(u*u)-(4*this.v.z+2*o*h)/u,x=Math.hypot(d,g),m=x*.12+Math.abs(u-.49)*6;(!i||m<i.cost)&&(i={cost:m,T:u,need:x})}let f=Math.hypot(l-this.p.x,c-this.p.z);i.need>9&&f>.8||(this.kick={...t,name:"shot",clip:e,foot:"r",T:i.T,f:e.contactFrame-29.5,f0:e.contactFrame-29.5,play:29.5/60/i.T,hit:!1,vm:h,age:0,carry:new C,ang:r,need:i.need,from:f},this.pend=null,this.plan=null,this.startBlend(.17),this.mode="kick",this.events.push({type:"windup",T:i.T}))}};var Xf=Yt,oh=9.81,ly=new C(0,0,1),Me=new C,Je=new C,wn=new C,yi=new C,Sl=new C,cy=new It,Yf=new It,Zf=new It,wl=new Wt,dr=10.72,lh=3.35,$f=.56,Jf=7,oa=25,la=43,ch=s=>.33+.145*Math.abs(s),Tl=class extends hr{constructor(t,e){super(t,e),this.box={x:6,back:4,front:11.6};let n=this.B;this.solid=[["hand_l","hand_l",.09,1],["hand_r","hand_r",.09,1],["lowerarm_l","hand_l",.05,2],["lowerarm_r","hand_r",.05,2],["upperarm_l","lowerarm_l",.06,0],["upperarm_r","lowerarm_r",.06,0],["pelvis","spine_03",.155,0],["spine_03","neck_01",.15,0],["head","head",.125,0],["thigh_l","calf_l",.085,0],["thigh_r","calf_r",.085,0],["calf_l","foot_l",.06,0],["calf_r","foot_r",.06,0],["foot_l","ball_l",.055,0],["foot_r","ball_r",.055,0]].map(([i,r,a,o])=>({a:n[i]??0,b:n[r]??0,r:a,k:o})),this.was=this.names.map(()=>new C),this.hit=0,this.hope=new C,this.seen=new C,this.pin={l:new C,r:new C}}stage(t=0){this.reset(t,dr,Math.PI),this.update(1/120,{x:0,z:0}),this.grab=null,this.start("wait"),this.act.seed=this.t%7;for(let e of"lr"){let n=this.track("guard",e,0,!1,Me);this.pin[e].set(t-n.x,n.y,dr-n.z+.18)}for(let e=0;e<40;e++)this.update(1/120,{});this.stash(),this.assist=.42}stash(){for(let t=0;t<this.gp.length;t++)this.was[t].copy(this.gp[t])}dive(t,e){if(this.act?.type!=="wait")return!1;let n=Oe(t-this.p.x,-lh,lh);e=Oe(e,.12,2.42);let i=Math.abs(n)>(e<1?.86:.72);this.hope.set(this.p.x+n,e,dr-(i?$f:.4)),this.start(i?"fly":"block",{});let r=this.act;return r.dx=n,r.y=e,r.s=-Math.sign(n)||1,r.T=i?ch(n):.3+Math.max(0,e-1.7)*.12,r.p0={q:this.pose.q.map(a=>a.clone()),r:this.pose.r.clone()},r.foot={l:this.pin.l.clone(),r:this.pin.r.clone()},this.aimed=null,this.sink=0,i&&this.plan3(r),this.events.push({type:"dive",x:this.p.x+n,y:e}),!0}plan3(t){let e=Math.abs(t.dx),n=Oe((t.y-.2)/1.1,0,1),i=t.s>0;t.L=e,t.low=1-n,t.fc=Dn(34,28,n);let r=this.track("dive","root",t.fc,i,Me).clone(),a=this.track("dive","L",t.fc,i,Je).add(this.track("dive","R",t.fc,i,wn)).multiplyScalar(.5).sub(r),o=a.x*t.s,l=Math.hypot(o,a.y),c=Math.atan2(o,a.y)/bl,h=Dn(88,36,Oe((t.y-.2)/2.05,0,1))*Kt(.2,1.35,e);t.tilt=Oe(h-c,-60,14);let f=(c+t.tilt)*bl;t.px=Math.max(.08,e-Math.sin(f)*l),t.cy=Oe(t.y-Math.cos(f)*l,.26,1.42),t.k=t.px/Math.abs(r.x),t.dy=t.cy-r.y,t.t0=t.T*.6,t.y0=null,t.go=1.12*t.px/t.T}runAct(t){let e=this.act;if(e.type==="cheer"||e.type==="slump")return this.runMood(t);if(!["wait","fly","block"].includes(e.type))return super.runAct(t);e.t+=t;let n=e.t,i=this.p.x,r=this.p.z,a=this.pose,o=this.cap,l=this.pin,c={l:1,r:1},h=1e9;if(e.type==="wait"){let f=n*4.4+e.seed,u=Kt(0,.5,e.set=(e.set||0)+(this.set?t:0));this.clip("guard",n*30+e.seed*9,!0,!1,o),u&&(this.clip("dive",7.5,!1,!1,this.raw2||(this.raw2=this.m.pose())),this.m.mix(o,this.raw2,u*.75)),o.r.x=o.r.z=0,o.r.y+=Math.sin(f*2)*.007-.015,this.to(o,Kt(0,.3,n),n<.3?e.from:null),this.p.x=e.x+Math.sin(f)*.035}else if(e.type==="fly"){let{s:f,T:u,t0:d,fc:g,k:x}=e,m=f>0,p=f>0?"l":"r",v=f>0?"r":"l",w=this.trk.dive,M,T;if(n<u){M=n<d?Dn(Jf,oa,Math.pow(n/d,.92)):Dn(oa,g,(n-d)/(u-d)),this.clip("dive",M,!1,m,o),T=o.r.y+e.dy*Kt(d*.35,u,n)-e.low*.2*Kt(12,25,M)*(1-Kt(25,g,M)),e.ly!==void 0&&(e.vy=(T-e.ly)/t),e.ly=T;let E=n/u;e.side=e.px*E*E*(1.88-.88*E)}else{if(e.y0===null){e.y0=e.ly??e.cy;let P=Oe(e.vy||0,-2.4,1.1),F=e.y0-.2;e.vy=P,e.dn=u+Math.max(.07,(P+Math.sqrt(Math.max(0,P*P+2*oh*F)))/oh),e.f=g}let E=n-u;e.f+=t*(e.f<la?Oe((la-g)/(e.dn-u),30,62):this.ball.held&&e.f>44&&!this.up?Dn(20,15,Kt(48,54,e.f))*Oe((61-e.f)/5,0,1):33.6),M=e.f,this.clip("dive",M,!1,m,o),T=n<e.dn?Math.max(.17,e.y0+e.vy*E-.5*oh*E*E):M<la?.17:Dn(.17,o.r.y,Kt(la,la+4,M)),n>=e.dn&&(e.slid||(e.slid=!0,e.go*=.62),e.go=Math.max(0,e.go-6.5*t)),e.side+=e.go*t}let b=M>52?Math.abs(o.r.x)-Math.abs(w.root[52].x):0;this.p.x=e.x-f*(e.side+b),this.p.z=e.z-.22*o.r.z;let I=.22;o.r.set(0,T,0);let D=e.tilt*Kt(d*.6,u,n)*(1-Kt(u,(e.dn||u+.4)+.02,n));o.q[0].premultiply(cy.setFromAxisAngle(ly,-f*D*bl)),this.to(o,Kt(0,Math.min(.13,d*.7),n),n<.2?e.p0:null),n>=.2&&this.to(o,1);let _=Math.min(M,oa),y=Oe(x*1.15,.22,1);for(let E of[p,v]){let P=this.track("dive",E,Jf,m,Me).clone(),F=this.track("dive",E,_,m,Je).sub(P);l[E].copy(e.foot[E]),l[E].x-=F.x*y,l[E].z-=F.z*I*1.4,l[E].y+=F.y}c[p]=1-Kt(oa-1,oa+3,M),c[v]=1-Kt(14,19,M),e.dn&&n>e.dn&&!e.down&&(e.down=!0,this.events.push({type:"land",v:2+x*2})),h=M>=w.n-2&&!this.ball.held?n:1e9}else{let{s:f,T:u}=e,d=e.y<.95,g=f>0,x=e.y>1.85,m,p;if(h=u+1.2,d){let M=Oe((e.y-.1)/.85,0,1);this.clip("dive",Dn(13,9,M),!1,g,o),p=Dn(.52,.8,M)}else{if(e.fc===void 0){let M=this.trk.leap,T=13;for(;T<23&&(M.L[T].y+M.R[T].y)/2<e.y+.02;)T++;e.fc=T}if(m=n<u?Dn(9,e.fc,n/u):x?e.fc+(n-u)*30:e.fc,this.clip("leap",m,!1,g,o),p=o.r.y,x)for(let M of"lr")c[M]=1-Kt(16.2,17.4,m)+Kt(34,36,m)}let v=Kt(u+(x?.62:.4),h,n);this.clip("guard",0,!0,!1,this.raw2||(this.raw2=this.m.pose())),this.m.mix(o,this.raw2,v),o.r.set(0,Dn(p,.9,v),0),this.to(o,Kt(0,Math.max(.12,u*.6),n),n<u?e.p0:null),n>=u&&this.to(o,1);let w=e.dx*(d?.8:.72);this.p.x=e.x+w*Kt(0,u,n),this.p.z=e.z-.08*Kt(0,u,n);for(let M of"lr"){l[M].copy(e.foot[M]);let T=M==="l"==f>0,b=T?Kt(0,u*.6,n):Kt(u*.35,u,n);l[M].x+=w*b,l[M].z-=.08*b,l[M].y+=Math.sin(Math.PI*b)*.06*Math.min(1,Math.abs(e.dx)*4),d&&!T&&(l[M].y+=.03*Kt(0,u,n)*(1-v))}}this.p.z=Math.min(this.p.z,11.2),this.v.set((this.p.x-i)/t,0,(this.p.z-r)/t),this.fk(a,this.p,this.h),this.track3(t);for(let f of"lr")this.stand(f,l[f],Oe(c[f],0,1));this.hands(t),this.clear(),this.ease(t),this.clasp(t),this.ground(),this.feet(t),n>=h&&(this.ball.held?e.t=h:(this.grab=null,this.rise()))}hands(t){if(!this.act)return super.hands(t);let e=this.grab;if(this.grabW=Oe(this.grabW+(e?9:-6)*t,0,1),e&&(this.grabP=(this.grabP||new C).copy(e)),this.grabW<=0||!this.grabP)return;let n=Kt(0,1,this.grabW),i=this.B;for(let[r,a]of[["l",1],["r",-1]]){let o=this.gp[i["hand_"+r]];yi.set(a*.105,0,0).applyQuaternion(this.gq[i.spine_03]).add(this.grabP),this.reach(i["upperarm_"+r],i["lowerarm_"+r],i["hand_"+r],Sl.copy(o).lerp(yi,n).clone())}}clasp(t){if(this.held=this.ball.held?Math.min(1,(this.held||0)+t*8):0,!this.held){this.push?.set(0,0,0);return}let e=Kt(0,1,this.held),n=this.B,i=this.gp,r=i[n.hand_l],a=i[n.hand_r],o=this.mid||(this.mid=new C),l=this.side||(this.side=new C),c=this.fwd||(this.fwd=new C);o.copy(r).add(a).multiplyScalar(.5),l.copy(r).sub(a).multiplyScalar(2).add(Me.set(.25,0,0).applyQuaternion(this.gq[n.spine_03])).normalize(),c.copy(o).multiplyScalar(2).sub(i[n.lowerarm_l]).sub(i[n.lowerarm_r]).add(Me.set(0,0,.12).applyQuaternion(this.gq[n.spine_03])),c.addScaledVector(l,-c.dot(l)).normalize();let h=Sl.copy(o).addScaledVector(c,.1),f=yi.copy(h);for(let u=0;u<2;u++)for(let[d,g,x]of[["thigh_l","calf_l",.1],["thigh_r","calf_r",.1],["calf_l","foot_l",.075],["calf_r","foot_r",.075]]){let m=i[n[d]];Me.copy(i[n[g]]).sub(m),Je.copy(h).sub(m),Je.addScaledVector(Me,-Oe(Je.dot(Me)/Me.lengthSq(),0,1));let p=Je.length(),v=x+Xf;p<v&&p>1e-4&&h.addScaledVector(Je,v/p-1)}h.y=Math.max(h.y,Xf),this.push=(this.push||new C).lerp(Me.copy(h).sub(f),1-Math.exp(-22*t)),o.add(this.push);for(let[u,d]of[["l",1],["r",-1]]){let g=n["hand_"+u];this.reach(n["upperarm_"+u],n["lowerarm_"+u],g,Sl.copy(i[g]).lerp(yi.copy(o).addScaledVector(l,d*.118),e).clone());let x=Me.copy(this.off[g]).normalize(),m=Je.set(0,0,1).cross(x).normalize();m.x*d>0&&m.negate(),wl.makeBasis(x,m,wn.copy(x).cross(m)),Yf.setFromRotationMatrix(wl).invert(),Me.copy(c).addScaledVector(l,d*.12).normalize(),Je.copy(l).multiplyScalar(-d).addScaledVector(Me,Me.dot(l)*d).normalize(),wl.makeBasis(Me,Je,wn.copy(Me).cross(Je)),Zf.setFromRotationMatrix(wl).multiply(Yf),this.gq[g].slerp(Zf,e*.9),this.local(g)}}track3(t){let e=this.act,n=this.ball;if(e.type==="wait"){this.grab=null;return}let i=this.aimed||(this.aimed=this.hope.clone()),r=e.t;if(n.held){Me.set(0,.06,.34).applyQuaternion(this.gq[this.B.spine_03]).add(this.gp[this.B.spine_03]),Je.copy(this.hope);let h=Kt(e.type==="fly"?e.dn??99:e.T,(e.type==="fly"?e.dn??99:e.T)+.4,r);this.grab=i.add(Me.sub(i).multiplyScalar(h>0?1-Math.exp(-14*h*t*2):0).clampLength(0,4*t)),h===0&&e.type==="fly"&&(i.x+=this.v.x*t*.6);return}if(n.v.z>1&&n.p.z<10.9){let h=this.seen;if(kf(n,dr-(e.type==="fly"?$f:.42),h)!==null){let u=this.assist*(e.type==="fly"?1:1.25);Me.copy(h).sub(this.hope),Me.z=0;let d=Me.length();Me.multiplyScalar(d>u?u/d:1).add(this.hope),Me.z=h.z+.1,i.lerp(Me,1-Math.exp(-13*t))}}let o=e.T,l=e.type==="fly"?r>o*.5&&r<o+.1&&!(n.v.z<0&&r>o-.1):r>.06&&r<o+.35&&!(this.hit&&n.v.z<0),c=this.gp[this.B.spine_03];e.type==="fly"&&r>o&&i.add(Je.copy(c).sub(e.chest)),(e.chest||(e.chest=new C)).copy(c),this.grab=l?i:null}touch(t,e,n){if(t.held||Math.abs(t.p.x-this.p.x)>2.6||Math.abs(t.p.z-this.p.z)>2.4)return;let i=this.palms(Sl),r=i.distanceTo(t.p);for(let a of this.solid){let o=this.gp[a.a],l=this.gp[a.b],c=this.was[a.a],h=this.was[a.b];wn.copy(c).lerp(o,e),yi.copy(h).lerp(l,e);let f=Je.copy(o).sub(c).add(l).sub(h).multiplyScalar(.5/n).clampLength(0,9);a.k===1&&(Me.copy(l).sub(this.gp[a.b===this.B.hand_l?this.B.lowerarm_l:this.B.lowerarm_r]).setLength(.13),yi.add(Me),wn.addScaledVector(Me,.35));let u=t.v.length(),d=t.capsule(wn.x,wn.y,wn.z,yi.x,yi.y,yi.z,a.r,a.k?.3:.42,.45,f);if(!(d<=0)){if(a.k&&this.act){let g=Math.max(this.gp[this.B.hand_l].distanceTo(t.p),this.gp[this.B.hand_r].distanceTo(t.p))<.36,x=this.act.type==="fly"?Oe(Math.abs(this.act.dx)/lh,.3,1):.05;if(g&&u<21.5-9.5*x){t.held=!0,t.v.set(0,0,0),t.w.set(0,0,0),this.events.push({type:"catch",e:u}),this.keep=t.p.clone().sub(this.palms(new C));return}}this.t-this.hit>.09&&d>.8&&(this.hit=this.t,this.events.push({type:"save",part:a.k?"glove":"body",e:d,near:r}))}}this.act&&this.act.A!==0&&r<.3&&t.v.length()<4&&this.act.t>(this.act.T||9)&&(t.held=!0,this.events.push({type:"catch",e:1}),this.keep=t.p.clone().sub(this.palms(new C)))}stood(t,e){this.up=!0;for(let n=0;n<480;n++)this.tick(e),this.carry(t,e);this.up=!1}carry(t,e){t.held&&(this.fwd&&this.held?Je.copy(this.fwd).multiplyScalar(.1):Je.set(0,0,.1).applyQuaternion(this.gq[this.B.spine_03]),this.keep.lerp(Je,1-Math.exp(-12*e)),this.palms(wn).add(this.keep),wn.y=Math.max(Yt,wn.y),e>0&&t.v.copy(wn).sub(t.p).multiplyScalar(1/e),t.p.copy(wn),t.v.set(0,0,0),t.w.set(0,0,0))}tick(t){this.stash(),this.update(t,{x:0,z:0,face:Math.PI}),!this.act&&this.mood&&!this.ball.held&&this.feel(this.mood)}};var Al=class s{constructor(t=0){this.first=t,this.kicks=[[],[]]}get turn(){let[t,e]=this.kicks,n=this.first;return this.kicks[n].length===this.kicks[1-n].length?n:1-n}goals(t){return this.kicks[t].filter(Boolean).length}get score(){return[this.goals(0),this.goals(1)]}get sudden(){return this.kicks[0].length>=5&&this.kicks[1].length>=5}left(t){return Math.max(0,5-this.kicks[t].length)}get winner(){let[t,e]=this.score,[n,i]=this.kicks.map(r=>r.length);return n<=5&&i<=5?t>e+this.left(1)?0:e>t+this.left(0)?1:null:n===i&&t!==e?t>e?0:1:null}get stakes(){if(this.winner!==null)return null;let t=this.turn,e=n=>{let i=new s(this.first);return i.kicks=this.kicks.map(r=>r.slice()),i.kicks[t].push(n),i.winner};return{win:e(!0)===t,lose:e(!1)===1-t}}record(t){if(this.winner!==null)throw new Error("The shootout is over");return this.kicks[this.turn].push(!!t),this.winner}};var qn=(s,t,e)=>s<t?t:s>e?e:s,hh=(s,t,e)=>s+(t-s)*e,Gi=1/120,fh={easy:{read:.27,off:.62,late:.12,assist:.62,slow:.74,speed:[16.5,20],wide:2.6,err:.1,dummy:.1},regular:{read:.4,off:.46,late:.07,assist:.46,slow:.86,speed:[19.5,24],wide:3.05,err:.17,dummy:.5},pro:{read:.54,off:.33,late:.035,assist:.34,slow:1,speed:[22.5,27.5],wide:3.3,err:.2,dummy:.85}};function pr(s,t){for(let e=0;e<s.gp.length;e++){let n=s.gp[e],i=s.gq[e],r=e*7;t[r]=n.x,t[r+1]=n.y,t[r+2]=n.z,t[r+3]=i.x,t[r+4]=i.y,t[r+5]=i.z,t[r+6]=i.w}return t}function Cl(s){let t=s>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var El=class{constructor(t,{seed:e=Date.now(),level:n="regular"}={}){this.rand=Cl(e),this.level=n,this.ball=new Bi,this.ball.ahead=(i,r)=>r.copy(this.ball.p),this.net=new pl,this.kicker=new fr(t,this.ball),this.keeper=new Tl(t,this.ball),this.events=[],this.tape=new uh(this),this.pose=[0,1].map(()=>[new Float32Array(154),new Float32Array(154)]),this.b0=this.ball.p.clone(),this.q0=this.ball.q.clone(),this.habit=[0,0,0],this.first=0,this.start(0)}get L(){return fh[this.level]}gauss(){return Math.sqrt(-2*Math.log(1-this.rand()*.9999))*Math.cos(this.rand()*Math.PI*2)}say(t,e={}){this.events.push({type:t,...e})}start(t=0){this.first=t,this.match=new Al(t),this.habit=[0,0,0],this.stage()}rematch(){this.start(1-this.first)}get mine(){return this.side===0}stage(){this.side=this.match.turn,this.ball.reset(),this.net.reset(),this.kicker.stage(),this.kicker.mood=null,this.keeper.set=0,this.keeper.stage(0),this.keeper.hit=-9,this.keeper.mood=null,this.keeper.assist=this.mine?.24:this.L.assist;for(let t=0;t<40;t++)this.kicker.tick(Gi);this.phase="ready",this.t=0,this.clock=0,this.shot=null,this.result=null,this.plan=null,this.touched=!1,this.post=!1,this.contact=null,this.tape.clear(),this.wait=this.mine?1/0:1.5+this.rand()*.9;for(let t of this.pose)pr(t===this.pose[0]?this.kicker:this.keeper,t[1]),t[0].set(t[1]);this.b0.copy(this.ball.p),this.q0.copy(this.ball.q),this.say("stage",{side:this.side,stakes:this.match.stakes})}shoot({x:t,y:e,power:n,curl:i=0,chip:r=!1}){if(this.phase!=="ready"||!this.mine)return!1;n=qn(n,0,1),i=qn(i,-1,1),t=qn(t,-5,5),e=qn(e,.11,3.6);let a=Math.max(0,n-.9)/.1,o=r?.09:.03+.1*n*n+Math.abs(i)*.06,l=t+this.gauss()*o+this.gauss()*a*.32,c=r?qn(e,1.15,2.3)+this.gauss()*.06:Math.max(.11,e+this.gauss()*o*.7+a*(.12+.55*this.rand()));return this.run({x:l,y:c,speed:hh(13.5,29,n),power:n,curl:i,chip:r,meant:t}),this.habit[t<-.9?0:t>.9?2:1]++,!0}dive(t,e){if(this.mine||this.phase!=="run"&&this.phase!=="live"||this.contact!==null&&this.clock-this.contact>1.2)return!1;let n=this.keeper.dive(t,e);return n&&(this.say("dive",{x:t,y:e}),this.dived=this.clock),n}run(t){this.shot=t,this.phase="run",this.dived=null,this.clock=0,this.tape.clear(),this.keeper.set=1,this.kicker.go({x:t.x,power:qn(t.power,.3,1),launch:()=>this.launch()}),this.say("run")}rival(){let t=this.L,e=this.rand(),n=this.rand()<.5?-1:1,i=e<.06,a=!i&&e<.14||i?this.gauss()*.3:n*hh(1.3,t.wide,Math.sqrt(this.rand())),o=i?1.7+this.rand()*.4:this.rand()<.62?.16+this.rand()*.55:.8+this.rand()*1.25,l=hh(...t.speed,this.rand());return{x:a+this.gauss()*t.err,y:Math.max(.11,o+this.gauss()*t.err),speed:l,power:(l-13.5)/15.5,curl:this.rand()<.3?-n*this.rand()*.6:0,chip:i,meant:a}}think(){let t=this.L,e=this.shot,n=e.meant<-.75?0:e.meant>.75?2:1,i=this.habit[0]+this.habit[1]+this.habit[2],r,a=i>2?(this.habit[n]/i-.36)*.45:0;if(this.rand()<t.read+a-(n===1?.25:0)-Math.max(0,e.speed-24)*.02)r=n;else{let f=[0,2,0,2,0,2,1].filter(u=>u!==n);r=f[Math.floor(this.rand()*f.length)]}let o,l;r===n?(o=e.x+this.gauss()*t.off,l=qn((e.chip?1.1:e.y)+this.gauss()*t.off*.7,.15,2.4)):(o=r===1?this.gauss()*.2:(r-1)*(1.5+this.rand()*1.4),l=.25+this.rand()*1.3),o=qn(o,-3.35,3.35),r===1&&(o=qn(o,-.7,.7));let c=Math.abs(o)>.72?ch(o):.32,h=e.chip?.5:10.05/e.speed+.02;this.plan={x:o,y:l,at:Math.max(-.3,h-c+this.gauss()*t.late)}}launch(){let t=this.shot;if(!this.mine&&this.dived!==null&&this.clock-this.dived>.4&&this.rand()<this.L.dummy){let n=Math.sign(this.keeper.act?.dx||this.keeper.p.x)||1;t=this.shot={...t,x:-n*(1.4+this.rand()*1.1),y:.3+this.rand()*.5,chip:!1,curl:0,switched:!0}}let e=ml(t.x,t.y,t.speed,t.curl,t.chip);this.ball.strike(e.v,e.w),this.phase="live",this.contact=this.clock,this.say("kick",{power:t.power,chip:t.chip,x:t.x,y:t.y,speed:e.v.length()})}decide(t){if(this.result)return;let e=t==="goal",n=this.match.stakes;this.result={kind:t,scored:e,side:this.side,touched:this.touched,post:this.post,at:this.clock,x:this.ball.p.x,y:this.ball.p.y,sudden:this.match.sudden},this.match.record(e),this.result.winner=this.match.winner,this.result.stakes=n,this.phase="after",this.t=0,this.kicker.mood=e?"joy":"gutted",this.keeper.mood=e?"gutted":"joy",this.say("result",this.result)}next(){return this.phase!=="done"?!1:this.match.winner!==null?(this.phase="over",this.ball.held&&(this.keeper.stood(this.ball,Gi),pr(this.keeper,this.pose[1][1]),this.pose[1][0].set(this.pose[1][1]),this.b0.copy(this.ball.p)),this.say("over",{winner:this.match.winner,score:this.match.score}),!0):(this.stage(),!0)}step(){let t=Gi,{ball:e,net:n,kicker:i,keeper:r}=this;for(let o of this.pose)o[0].set(o[1]);this.b0.copy(e.p),this.q0.copy(e.q),this.t+=t,this.clock+=t,this.phase==="ready"&&!this.mine&&this.t>this.wait&&this.run(this.rival()),this.phase==="run"&&this.mine&&i.kick&&!this.plan&&this.think(),this.plan&&!this.plan.done&&this.mine&&(i.kick&&!i.kick.hit?i.kick.age-i.kick.T:this.contact!==null?this.clock-this.contact:-9)>=this.plan.at&&(this.plan.done=!0,r.dive(this.plan.x,this.plan.y)),i.tick(t);for(let o of i.events)o.type==="step"?this.say("step",{s:o.s,x:o.x,z:o.z}):o.type==="shot"&&this.say("boot",{gap:o.gap,foot:i.foot[o.foot||"r"].last.clone()});r.tick(t),this.pass(r.events);let a=r.events.length;e.step(t,n,o=>r.touch(e,o,t)),this.pass(r.events.slice(a)),r.carry(e,t),n.step(t);for(let o of e.events)o.type==="post"&&(this.post=!0),o.type==="goal"&&this.decide("goal"),this.say(o.type==="goal"?"crossed":o.type,o.type==="goal"?{v:o.v}:{e:o.e,bar:o.bar});if(e.events.length=0,this.phase==="live"){let o=this.clock-this.contact,l=e.v;e.held?e.p.z>hn+.11&&Math.abs(e.p.x)<Et.half?this.decide("goal"):this.decide("save"):e.wide?this.decide(this.touched?"save":this.post?"post":"wide"):o>.25&&(l.z<-.4&&e.p.z<9.6||l.length()<.3||o>5||l.z<.4&&e.p.z<10&&Math.abs(e.p.x)>6)&&!e.inside&&this.decide(this.touched?"save":this.post?"post":"wide")}this.phase==="after"&&this.t>(this.result.kind==="goal"?2.1:1.7)&&(this.phase="done",this.t=0,this.say("done")),pr(i,this.pose[0][1]),pr(r,this.pose[1][1]),this.phase!=="ready"&&this.phase!=="over"&&this.tape.record()}pass(t){for(let e of t)(e.type==="save"||e.type==="catch")&&(this.touched=!0),["save","catch","land","dive"].includes(e.type)&&this.say(e.type==="dive"?"leap":e.type,{part:e.part,e:e.e,x:this.ball.p.x,y:this.ball.p.y,z:this.ball.p.z})}},uh=class{constructor(t){this.g=t,this.f=[],this.n=0}clear(){this.f.length=0,this.n=0}record(){if(this.n++%2||this.f.length>780)return;let t=this.g,e=t.ball;this.f.push({t:t.clock,k:t.pose[0][1].slice(),g:t.pose[1][1].slice(),b:[e.p.x,e.p.y,e.p.z,e.q.x,e.q.y,e.q.z,e.q.w],n:t.net.awake>0?t.net.p.slice():null})}get start(){return this.f[0]?.t??0}get end(){return this.f[this.f.length-1]?.t??0}at(t){let e=this.f;if(!e.length)return null;let n=qn(Math.floor((t-e[0].t)*60),0,e.length-1);for(;n>0&&e[n].t>t;)n--;for(;n<e.length-2&&e[n+1].t<=t;)n++;let i=Math.min(n+1,e.length-1);return{a:e[n],b:e[i],u:i>n?qn((t-e[n].t)/(e[i].t-e[n].t),0,1):0}}};var hy=s=>new Nt(s);var uy=[[1.12,1.16,1.2],[1,1,1],[.86,.76,.68],[.64,.52,.44],[.42,.33,.28],[.27,.205,.18]],fy={crop:"h0",side:"h2",curl:"h3"},dy="attribute vec2 inf;varying vec3 vb;varying float vz;flat varying float vp;uniform float keeper;uniform float girth;",py=`varying vec3 vb;varying float vz;flat varying float vp;uniform sampler2D aux;uniform sampler2D dig;uniform vec3 cShirt,cSecond,cTrim,cShorts,cSocks,cNum,cBoot,cBoot2,cSkin,cHair,cEye,cGlove;uniform float patt,num,keeper,scalp,beard;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
float glyph(float n,vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;float r=floor(n/5.),c=n-5.*r;return texture2D(dig,vec2((c+.5+q.x)/5.,1.-(r+.5-q.y)*.4)).r;}
float number(vec2 q,float h){q/=h;q.x*=1.86;if(num<10.)return glyph(num,q);float a=floor(num/10.),b=num-10.*a;return max(glyph(a,q+vec2(.47,0.)),glyph(b,q-vec2(.47,0.)));}
float label(vec2 q){if(abs(q.x)>.5||abs(q.y)>.5)return 0.;return texture2D(dig,vec2(.5+q.x,1.-(.9-q.y*.2))).r;}`,my=`vec4 tx=texture2D(map,vMapUv);vec3 ax=texture2D(aux,vMapUv).rgb;vec3 k=vec3(.5);float rg=.8;int part=int(vp+.5);bool back=vb.z<.05;
if(part==0){ if(keeper>.5&&vz>.02){ if(vz>.70){float cuff=smoothstep(.03,.0,abs(vz-.725));k=mix(cGlove,cTrim,cuff*.9);float palm=smoothstep(.80,.84,vz)*(1.-smoothstep(.0,.03,abs(fract(vb.y*3.1)-.5)-.44));k=mix(k,k*.9,palm);k*=.72+.28*smoothstep(.2,.5,ax.r);rg=.55;} else {k=vec3(.017,.021,.028);rg=.8;} }
 else {k=lin(tx.rgb)*cSkin;k=mix(k,cHair*.22+cSkin*.012,clamp(ax.g*scalp,0.,1.)*.92);k=mix(k,cHair*.30+cSkin*.05,clamp(ax.b*beard,0.,1.));rg=.6;} }
else if(part==1){ float sh=tx.r*1.275,slv=smoothstep(.0,.03,vz);k=cShirt;float s=0.;
 if(patt>.5&&patt<1.5)s=smoothstep(-.06,.06,cos(vb.x*5.2))*(1.-slv);else if(patt>1.5&&patt<2.5)s=smoothstep(-.06,.06,sin(vb.y*5.6))*(1.-slv);else s=.3*smoothstep(.4,.65,sin((vb.y+abs(vb.x)*.55)*7.2)*.5+.5);
 if(back&&patt>.5&&patt<2.5)s*=1.-smoothstep(1.2,1.15,abs(vb.x))*smoothstep(1.55,1.6,vb.y);
 k=mix(k,cSecond,s);k=mix(k,cTrim,smoothstep(.25,.6,tx.g)*step(.6,vb.y));
 float n=back?max(number(vec2(-vb.x,vb.y-2.85),2.4),label(vec2(-vb.x/3.1,(vb.y-4.52)/.56))):number(vec2(vb.x+.02,vb.y-3.25),.95);n*=gl_FrontFacing?1.-slv:0.;k=mix(k,cNum,n);
 vec2 e=vec2(vb.x-.78,vb.y-4.55);if(!back){float cr=smoothstep(.215,.2,length(e*vec2(1.,.86)));k=mix(k,cNum,cr);k=mix(k,mix(cTrim,cSecond,step(e.y,.03*sin(e.x*22.))),smoothstep(.16,.15,length(e*vec2(1.,.86))));}
 k*=sh;rg=.92; }
else if(part==2){k=mix(cShorts,cTrim,max(tx.b,tx.g*.9)*step(.06,distance(cShorts,cTrim)));if(!back)k=mix(k,mix(cTrim,cShirt,step(distance(cShorts,cTrim),.12)),number(vec2(vb.x-1.45,vb.y+.75),.62));k*=tx.r*1.275;rg=.9;}
else if(part==3){k=mix(cSocks,cTrim,tx.g)*tx.r*1.275;rg=.9;}
else if(part==4){k=mix(cBoot*(.55+tx.r*4.),vec3(.78),smoothstep(.32,.7,tx.r));k=mix(k,cBoot2,max(tx.g,tx.b*.95));rg=.34;}
else if(part==5){k=vec3(.52);rg=.4;}
else if(part==6){k=lin(tx.rgb);k=mix(k,cEye*(.4+tx.r*1.6),smoothstep(.2,.7,ax.g)*step(.12,tx.r));rg=.09;}
else {k=lin(tx.rgb);rg=.3;}
if(!gl_FrontFacing&&part>0&&part<4)k*=part==2?.5:part==1?mix(.34,.8,smoothstep(.9,1.8,vb.y)):.8;diffuseColor.rgb=k;`;function Kf({H:s,ints:t,index:e},n,i){let r=Math.min(8,i.capabilities.getMaxAnisotropy());for(let N of Object.values(n))N.flipY=!1,N.anisotropy=r,N.colorSpace=Pn;let a=s.names.length,o=Object.fromEntries(s.names.map((N,U)=>[N,U])),l=N=>new C().fromArray(s.bones,N*3),c={},h={},f=(N,U,G)=>{var O;return h[O=N+U+G]||(h[O]=(()=>{var ct,Ft;let Q=c[N]||(c[N]={pos:t(N+"_pos"),a:{normal:new ve(Int8Array.from(t(N+"_nor")),3,!0),uv:new ve(Uint16Array.from(t(N+"_uv")),2,!0),skinIndex:new ve(Uint8Array.from(t(N+"_ji")),4),skinWeight:new ve(Uint8Array.from(t(N+"_jw")),4,!0),...N==="b"&&{inf:new ve(Uint8Array.from(t("b_inf")),2)}},i:{},p:{}}),it=(ct=Q.p)[U]||(ct[U]=new ve((()=>{let Ct=U&&t(`${N}_f${U}`);return Float32Array.from(Q.pos,(Lt,X)=>(Lt+(Ct?Ct[X]:0))/2e4)})(),3)),tt=new we;tt.setAttribute("position",it);for(let[Ct,Lt]of Object.entries(Q.a))tt.setAttribute(Ct,Lt);return tt.setIndex((Ft=Q.i)[G]||(Ft[G]=new ve(e(`${N}_l${G}`),1))),tt})())},u=new Wt;class d extends Br{constructor(){super(Array.from({length:a},()=>new Hs),Array.from({length:a},()=>u))}update(){this.boneTexture&&(this.boneTexture.needsUpdate=!0)}}let g=N=>{let U=[];for(let G of"lr"){let O=o["hand_"+G],Q=Ct=>l(o[Ct+"_"+G]).sub(l(s.parent[o[Ct+"_"+G]])),it=new C().subVectors(Q("pinky_01"),Q("index_01")),tt=Q("middle_01"),ct=new C().crossVectors(it,tt).normalize();ct.x*(G==="l"?1:-1)>0&&ct.negate();let Ft={[O]:{q:new It,p:new C}};for(let Ct=0;Ct<a;Ct++){let Lt=s.names[Ct];if(!Lt.endsWith("_"+G)||!/^(index|middle|ring|pinky|thumb)_/.test(Lt))continue;let[X,$]=Lt.split("_"),ot=Ft[s.parent[Ct]],J=new It,ht={index:.62,middle:.74,ring:.8,pinky:.84}[X];if(ht){let Re=o[`${X}_0${+$+1}_${G}`],L=(Re?l(Re).sub(l(Ct)):l(Ct).sub(l(s.parent[Ct]))).normalize(),fe=new C().crossVectors(L,ct).normalize();J.setFromAxisAngle(fe,N*ht*(+$==1?.7+.25*Math.max(0,Math.min(1,N-1)):1))}X==="thumb"&&N>1&&J.setFromAxisAngle(new C().crossVectors(ct,it).normalize(),Math.min(1,N-1)*[.7,.95,.8][$-1]);let Tt={q:ot.q.clone().multiply(J),p:l(Ct).sub(l(s.parent[Ct])).applyQuaternion(ot.q).add(ot.p)};Ft[Ct]=Tt,U.push({i:Ct,hand:O,q:Tt.q,t:Tt.p.clone().sub(l(Ct).applyQuaternion(Tt.q))})}}return U},x=Array.from({length:25},(N,U)=>g(U/10)),m=9,p=3,v=7,w=23,M=s.names.map((N,U)=>l(U)),T=new C,b=new It,I=new It,D=new C,_=new C(1,1,1),y=new Wt,E=new C,P=new cn;function F(N,U,G){if(N==="b"){let tt=new Vn({map:n.skin,side:Ne,envMapIntensity:1,...G&&{bumpMap:n.cloth,bumpScale:1.1}});return tt.onBeforeCompile=ct=>{Object.assign(ct.uniforms,U),ct.vertexShader=ct.vertexShader.replace("#include <common>",`#include <common>
`+dy).replace("#include <begin_vertex>",`#include <begin_vertex>
vb=position/${s.SC.toFixed(4)};vp=inf.x;vz=inf.y/255.;if(inf.x>.5&&inf.x<2.5)transformed+=objectNormal*girth*smoothstep(5.1,4.4,vb.y);if(keeper>.5){if(inf.x<.5&&vz>.02)transformed+=objectNormal*(vz>.70?.006:.0035);}`).replace("#include <project_vertex>",`#include <project_vertex>
float under=inf.x>1.5&&inf.x<2.5?.05*smoothstep(-.35,.1,vb.y):inf.x<.5?.03*smoothstep(-3.72,-3.86,vb.y):0.;if(under>0.){vec4 far=projectionMatrix*vec4(mvPosition.xyz+normalize(mvPosition.xyz)*under,1.);gl_Position.z=far.z/far.w*gl_Position.w;} // what is worn underneath always loses to what is worn over it: shorts to the shirt, the leg to the sock`),ct.fragmentShader=ct.fragmentShader.replace("#include <common>",`#include <common>
`+py).replace("#include <map_fragment>",my).replace("#include <roughnessmap_fragment>","float roughnessFactor=rg;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 toEye=normalize(vViewPosition);float nv=dot(normal,toEye);if(nv<0.){if(!gl_FrontFacing)normal=-normal;else normal=normalize(normal-toEye*(nv-.02));}} // a fold that turns inside out is lit as cloth, not as a mirror`)},tt.customProgramCacheKey=()=>"pbody"+G,tt}let O=N.endsWith("soft"),Q=N[0]==="t",it=new Vn({map:n.hair,side:Ne,roughness:.55,envMapIntensity:.9,alphaTest:O?.04:.62,alphaToCoverage:!O,transparent:O,depthWrite:!O,shadowSide:Ne});return it.onBeforeCompile=tt=>{tt.uniforms.cHair=U.cHair,tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cHair;`).replace("#include <map_fragment>",`vec2 hu=vMapUv*vec2(1.,.5);float hl=texture2D(map,hu).r,ha=texture2D(map,hu+vec2(0.,.5)).r;diffuseColor=vec4(cHair*${Q?".45":"(.25+hl*1.6)"},ha);`)},it.customProgramCacheKey=()=>"phair"+Q,it}function k(N,U){let G={},O=(J,ht)=>{(G[J]||(G[J]={value:null})).value=ht},Q=new d,it=new _n,tt={x:0,y:0},ct={},Ft={b:F("b",G,U),h:F("h",G),hs:F("hsoft",G),t:F("t",G),ts:F("tsoft",G)},Ct=(J,ht)=>{let Tt=new Or(new we,ht);return Tt.bind(Q,u),Tt.frustumCulled=!1,Tt.castShadow=Tt.receiveShadow=J==="b"||J==="h",J!=="b"&&J!=="h"&&(Tt.renderOrder=2),it.add(Tt),ct[J]=Tt};for(let J of["b","h","hs","t","ts"])Ct(J,Ft[J]);let Lt=m,X=m,$=N,ot=J=>{$=J;let ht=J.kit;for(let[Re,L]of[["cShirt",ht.shirt],["cSecond",ht.second],["cTrim",ht.trim],["cShorts",ht.shorts],["cSocks",ht.socks],["cNum",ht.num],["cBoot",J.boots[0]],["cBoot2",J.boots[1]],["cHair",J.hairColor],["cEye",J.eye||"#4a3020"],["cGlove",J.glove||"#e9efe9"]])O(Re,hy(L));O("cSkin",new C(...uy[J.skin])),O("patt",ht.pattern),O("num",J.number),O("keeper",J.keeper?1:0),O("scalp",J.scalp),O("beard",J.beard),O("girth",J.girth||0),O("aux",n.cloth),O("dig",J.dig),Lt=J.keeper?p:m;let Tt=fy[J.hair];ct.b.geometry=f("b",J.face,U?0:1),ct.t.geometry=ct.ts.geometry=f("t",J.face,0),ct.h.visible=ct.hs.visible=!!Tt,Tt&&(ct.h.geometry=ct.hs.geometry=f(Tt,J.face,0))};return ot(N),{g:it,dress:ot,get look(){return $},grip(J){Lt=J?v:$.keeper?p:m},fist(){Lt=$.keeper?19:w},dispose(){for(let J of Object.values(Ft))J.dispose();Q.dispose()},pose(J,ht,Tt){X+=(Lt-X)*.18;let Re=Q.boneMatrices,L=x[Math.round(X)],fe=(zt,gt,mt)=>{y.compose(mt,gt,_),y.toArray(Re,zt*16)};for(let zt=0;zt<22;zt++){let gt=zt*7,mt=ht[zt];if(b.set(J[gt+3],J[gt+4],J[gt+5],J[gt+6]),D.copy(M[mt]).applyQuaternion(b),T.set(J[gt]-D.x,J[gt+1]-D.y,J[gt+2]-D.z),fe(mt,b,T),mt===o.hand_l||mt===o.hand_r)for(let re of L)re.hand===mt&&(I.copy(b).multiply(re.q),T.copy(re.t).applyQuaternion(b),T.x+=J[gt],T.y+=J[gt+1],T.z+=J[gt+2],fe(re.i,I,T));if(mt===o.head)for(let re of[o.eye_l,o.eye_r]){if(Tt){E.copy(M[re]).sub(M[mt]).applyQuaternion(b),E.set(Tt.x-J[gt]-E.x,Tt.y-J[gt+1]-E.y,Tt.z-J[gt+2]-E.z).applyQuaternion(I.copy(b).invert());let _t=sl.clamp(Math.atan2(E.x,Math.max(.01,E.z)),-.42,.42),Gt=sl.clamp(-Math.atan2(E.y,Math.hypot(E.x,E.z)),-.25,.3);tt.x+=(Gt-tt.x)*.25,tt.y+=(_t-tt.y)*.25,I.setFromEuler(P.set(tt.x,tt.y,0,"YXZ")).premultiply(b)}else I.copy(b);T.copy(M[re]).sub(M[mt]).applyQuaternion(b),D.copy(M[re]).applyQuaternion(I),T.sub(D),T.x+=J[gt],T.y+=J[gt+1],T.z+=J[gt+2],fe(re,I,T)}}}}}return{make:k,mapFor:N=>N.map(U=>o[U])}}function Qf(s){let t=document.createElement("canvas");t.width=512,t.height=512;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,512,512),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="alphabetic";let n=(r,a,o,l,c)=>{e.save(),e.font='800 200px Terrace, "Arial Narrow", Arial, sans-serif';let h=e.measureText(r),f=h.width,u=h.actualBoundingBoxAscent;e.translate(a,o);let d=c/u;e.scale(Math.min(d*1.15,l/f),d),e.fillText(r,0,u/2),e.restore()};for(let r=0;r<10;r++)n(String(r),(r%5+.5)*102.4,(Math.floor(r/5)+.5)*204.8,92,190);n(s.toUpperCase(),256,.9*512,480,78);let i=new Fi(t);return i.colorSpace=Pn,i.anisotropy=8,i}var Be=(s,t,e)=>new C(s,t,e),vi=hn-52.5,Xn={feet:{value:[0,1,2,3].map(()=>new pe(0,9,0,0))},ballS:{value:new pe(0,9,0,0)},bodyS:{value:new pe(0,9,0,0)},time:{value:0},focus:{value:new Jt}},ha="float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float mow(vec2 p){float s=sin((p.y-11.)*3.14159/5.5);return smoothstep(-.05,.05,s);}",jf=`uniform vec4 feet[4];uniform vec4 ballS;uniform vec4 bodyS;float contactAO(vec3 p){float o=1.;for(int i=0;i<4;i++){float d=length(p.xz-feet[i].xz),h=max(0.,feet[i].y-.05),r=.085+h*.6;o*=1.-.6*exp(-d*d/(r*r))*exp(-h*6.);}float d=length(p.xz-ballS.xz),h=max(0.,ballS.y-${Yt}),r=.085+h*.5;o*=1.-.72*exp(-d*d/(r*r))*exp(-h*4.5);d=length(p.xz-bodyS.xz);o*=1.-.38*exp(-d*d/.24)*exp(-max(0.,bodyS.y-.17)*3.2);return o;}`,pn=s=>s.toFixed(3),td=`float seg(float v,float c){float w=.06,a=max(fwidth(v),.004);return smoothstep(w+a,w-a*.2,abs(v-c))*min(1.,.12/a);}float box(float v,float a,float b){return step(a-.06,v)*step(v,b+.06);}
float marks(vec2 p){float x=p.x,z=p.y,ax=abs(x),m=0.,G=${pn(hn-.06)};m=max(m,seg(z,G)*step(ax,34.06));m=max(m,seg(ax,34.)*box(z,G-104.9,G));m=max(m,seg(z,G-104.9)*step(ax,34.));m=max(m,seg(z,${pn(vi)})*step(ax,34.));m=max(m,seg(z,G-5.5)*step(ax,9.22));m=max(m,seg(ax,9.16)*box(z,G-5.5,G));m=max(m,seg(z,G-16.5)*step(ax,20.22));m=max(m,seg(ax,20.16)*box(z,G-16.5,G));
float r=length(p);m=max(m,smoothstep(.115,.095,r));m=max(m,seg(r,9.15)*step(z,G-16.5));m=max(m,seg(length(p-vec2(0.,${pn(vi)})),9.15));return m;}`;function gy(s,t,e){let n=new ns,i=(h,f)=>new Li({color:new Nt(h).multiplyScalar(f),side:Ne});n.add(new le(new Ni(40,24,12),new tn({side:Ze,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.05,.075,.12),vec3(.012,.018,.035),smoothstep(.1,.8,y));c=mix(c,vec3(.10,.155,.075),smoothstep(.02,-.12,y));c+=vec3(.10,.11,.13)*exp(-pow((y-.18)*7.,2.));gl_FragColor=vec4(c,1.);}"})));for(let[h,f]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let u=new le(new mi(9,3.4),i("#f2f7ff",26));u.position.set(h*22,19,f*24),u.lookAt(0,0,0),n.add(u)}let r=new nr(t),a=r.fromScene(n,.02).texture;r.dispose(),s.environment=a,s.environmentIntensity=.62;let o=[],l=(h,f,u,d,g,x)=>{let m=new Ys(d,g);if(m.position.set(h,f,u),x){m.castShadow=!0;let p=e?1024:2048;m.shadow.mapSize.set(p,p),m.shadow.radius=2.6,m.shadow.normalBias=.014,m.shadow.bias=-25e-5,Object.assign(m.shadow.camera,{near:5,far:90})}return m.off=Be(h,f,u),s.add(m,m.target),o.push(m),m};return l(-30,21,-28,"#eef4ff",1.7,!0),l(33,20,-22,"#f6f4ff",1.35,!e),l(-27,21,34,"#e8f1ff",1,!1),l(29,21,32,"#eef2ff",.85,!1),s.add(new Xs("#9db4d8","#8fa07a",.95)),{frame:(h,f,u)=>{for(let d of o){if(!d.castShadow){d.target.position.set(h,0,f),d.position.copy(d.off).add(d.target.position);continue}let g=d.shadow.camera,x=u*2/d.shadow.mapSize.x,m=Math.round(h/x)*x,p=Math.round(f/x)*x;d.target.position.set(m,.6,p),d.position.copy(d.off).add(d.target.position),g.right!==u&&(Object.assign(g,{left:-u,right:u,top:u,bottom:-u}),g.updateProjectionMatrix())}},env:a}}function xy(s,t){let e=new Vn({color:"#ffffff",roughness:1,metalness:0,envMapIntensity:.22}),n="exp(-dot((g-vec2(0.,10.5))*vec2(.4,.9),(g-vec2(0.,10.5))*vec2(.4,.9)))*.8+exp(-dot(g,g)*3.)*.7";e.onBeforeCompile=d=>{Object.assign(d.uniforms,Xn),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wp;${ha}${td}${jf}`).replace("#include <map_fragment>",`vec2 g=wp.xz;float dist=length(cameraPosition-wp),far=smoothstep(7.,34.,dist),pitch=step(abs(g.x),36.5)*step(${pn(vi-55)},g.y)*step(g.y,13.6);
      vec3 a=mix(vec3(.026,.074,.012),vec3(.047,.116,.019),mow(g));a=mix(a*vec3(.66,.68,.72),a,pitch);float p=vn(g*.32)*.5+vn(g*1.6)*.3+vn(g*6.5)*.2;a*=.78+.44*p;float f=vn(g*vec2(95.,40.))*.55+vn(g*vec2(38.,120.)+7.)*.45;a*=mix(.52+.96*f,1.,far);a=mix(a,vec3(.095,.078,.038),(${n})*.5*(.45+.75*vn(g*7.)));
      float mk=marks(g)*(.78+.22*vn(g*42.))*pitch;a=mix(a,vec3(.78,.80,.77),mk*.92);diffuseColor.rgb=a*contactAO(wp);`).replace("#include <normal_fragment_maps>","{vec2 e=vec2(.012,0.);vec2 q=wp.xz*vec2(62.,62.);float n0=vn(q),nx=vn(q+vec2(.6,0.)),nz=vn(q+vec2(0.,.6));vec3 b=vec3((n0-nx),0.,(n0-nz))*(1.-far)*.75;normal=normalize(normal+mat3(viewMatrix)*b);}")};let i=new le(new mi(190,230).rotateX(-Math.PI/2).translate(0,0,vi),e);i.receiveShadow=!0,s.add(i);let r=t?22e3:7e4,a=t?4.6:7,o=Cl(7),l=[-1,0,0,1,0,0,-.62,.55,0,.62,.55,0,0,1,0],c=new Zs;c.setIndex([0,1,2,2,1,3,2,3,4]),c.setAttribute("position",new ee(l,3)),c.setAttribute("normal",new ee([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));let h=new Float32Array(r*4);for(let d=0;d<r;d++)h.set([o()*a,o()*a,o(),o()],d*4);c.setAttribute("ofs",new pi(h,4)),c.instanceCount=r;let f=new Vn({side:Ne,roughness:.85,envMapIntensity:.25});f.onBeforeCompile=d=>{Object.assign(d.uniforms,Xn),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ofs;uniform vec2 focus;uniform float time;uniform vec4 feet[4];uniform vec4 ballS;varying vec3 wp;varying float ht;varying float tint;varying float edge;${ha}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(sin(ofs.z*40.)*.35,1.,cos(ofs.z*40.)*.35));").replace("#include <begin_vertex>",`
      vec2 at=mod(ofs.xy-focus,${pn(a)})-${pn(a/2)}+focus;float e=1.-smoothstep(${pn(a*.14)},${pn(a*.5)},length(at-focus));float hgt=(.012+.013+.015*ofs.w)*e,an=ofs.z*6.283;vec2 side=vec2(cos(an),sin(an)),lean=vec2(sin(an*3.1),cos(an*2.3))*.55+vec2(0.,mow(at)*.9-.45);
      float press=1.;for(int i=0;i<4;i++){vec2 d=at-feet[i].xz;float k=exp(-dot(d,d)/.0046)*exp(-max(0.,feet[i].y-.05)*28.);press-=k*.5;lean+=d*k*14.;}vec2 bd=at-ballS.xz;float bk=exp(-dot(bd,bd)/.0024)*step(ballS.y,.16);press-=bk*.8;lean+=bd*bk*16.;press=max(press,.1);press*=1.-.5*exp(-pow(dot(at,at)/.0225,4.));
      ht=position.y;tint=ofs.w;edge=e;float wd=.0020+.0011*ofs.z;vec3 transformed=vec3(at.x+side.x*position.x*wd+lean.x*hgt*ht*ht,hgt*ht*press,at.y+side.y*position.x*wd+lean.y*hgt*ht*ht);wp=transformed;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wp;varying float ht;varying float tint;varying float edge;${ha}${td}${jf}`).replace("#include <map_fragment>","vec3 a=mix(vec3(.034,.096,.015),vec3(.062,.150,.024),mow(wp.xz));a*=(.45+.85*ht)*(.72+.6*tint)*mix(.7,.96,edge);a=mix(a,vec3(.74,.76,.72)*(.6+.5*ht),marks(wp.xz)*.88);diffuseColor.rgb=a*contactAO(wp);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")};let u=new le(c,f);return u.frustumCulled=!1,u.receiveShadow=!0,s.add(u),{blades:u}}function yy(s,t){let e=new _n,n=Et.half+Et.post,i=Et.h+Et.post,r=Et.z,a=Et.post,o=_=>new Vn(_),l=new Ws({color:"#eceeec",roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),c=o({color:"#20262b",roughness:.55,metalness:.5}),h=o({color:"#d9dedd",roughness:.9}),f=o({color:"#f1f3f2",roughness:.6}),u=o({color:"#3a3f3d",roughness:.9});l.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;${ha}`).replace("#include <map_fragment>",`float so=smoothstep(.30,.0,wq.y)*(.35+.65*vn(vec2(atan(wq.z-${pn(r)},abs(wq.x)-${pn(n)})*4.,wq.y*26.)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.20,.12),so*.5);diffuseColor.rgb*=.965+.035*vn(wq.xy*vec2(9.,3.));float mt=abs((${pn(i)}-wq.y)-(${pn(n)}-abs(wq.x)));diffuseColor.rgb*=1.-.22*smoothstep(.0045,.0015,mt)*step(${pn(i-.075)},wq.y)*step(${pn(n-.075)},abs(wq.x));`)};{let y=[],E=[],P=[],F=[[-n,-.05,0],[-n,i,1],[n,i,2],[n,-.05,0]],k=[[0,1],[1,2],[2,3]],N=0;for(let[O,Q]of k){let it=O===1,tt=O===2;for(let ct of[O,Q])for(let Ft=0;Ft<=36;Ft++){let Ct=Ft/36*Math.PI*2,Lt=Math.cos(Ct),X=Math.sin(Ct),$=Lt*a,ot,J;it?(J=i+$,ot=F[ct][0]+(ct===1?-$:$),y.push(ot,J,r+X*a),E.push(0,Lt,X)):(ot=(tt?n:-n)+(tt?$:-$),J=F[ct][2]?i+$:-.05,y.push(ot,J,r+X*a),E.push(tt?Lt:-Lt,0,X))}for(let ct=0;ct<36;ct++){let Ft=N+ct;P.push(Ft,Ft+1,Ft+36+1,Ft+1,Ft+36+2,Ft+36+1)}N+=74}let U=new we;U.setAttribute("position",new ee(y,3)),U.setAttribute("normal",new ee(E,3)),U.setIndex(P),l.side=Ne;let G=new le(U,l);G.castShadow=G.receiveShadow=!0,e.add(G)}let d=(_,y,E,P,F=!0)=>{let k=y.clone().sub(_),N=new le(new as(E,E,k.length(),E>.015?18:6),P);return N.position.copy(_).addScaledVector(k,.5),N.quaternion.setFromUnitVectors(Be(0,1,0),k.normalize()),N.castShadow=F,N.receiveShadow=!0,e.add(N),N},g=Et.z+Et.top,x=Et.z+Et.depth,m=x+.75;for(let _ of[-1,1]){let y=_*n,E=_*(n+.28),P=new le(new qr(a+.006,.012,8,28).rotateX(Math.PI/2),u);P.position.set(y,.006,r),P.receiveShadow=!0,e.add(P),d(Be(E,0,m),Be(E,2.62,m),.028,c);let F=new le(new Ni(.031,14,8),c);F.position.set(E,2.62,m),e.add(F);let k=new le(new as(.075,.085,.03,20),c);k.position.set(E,.015,m),k.receiveShadow=!0,e.add(k),d(Be(E,2.58,m),Be(y,i-.02,g),.005,h,!1),d(Be(y,i-.02,g),Be(y,.02,x),.007,h,!1),d(Be(y,i,r+a),Be(y,i-.02,g),.007,h,!1),d(Be(y,.018,r+a),Be(y,.018,x),.008,h,!1)}d(Be(-n,.018,x),Be(n,.018,x),.008,h,!1);{let _=[];for(let U=-n+.22;U<n-.1;U+=.29)_.push([U,i,r+a,0]);for(let U of[-1,1])for(let G=.2;G<i-.1;G+=.29)_.push([U*n,G,r+a,1]);let y=new ss(new Gr(.0085,.024,3,8),f,_.length),E=new Wt,P=new It,F=Be(1,1,1);_.forEach(([U,G,O,Q],it)=>y.setMatrixAt(it,E.compose(Be(U,G,O),P.setFromAxisAngle(Be(0,0,1),Q?0:Math.PI/2),F))),e.add(y);let k=[];for(let U=-n;U<=n+.01;U+=n/5)k.push([U,x]);for(let U of[-1,1])for(let G of[.7,1.4])k.push([U*n,r+G]);let N=new ss(new as(.007,.007,.09,6),c,k.length);k.forEach(([U,G],O)=>N.setMatrixAt(O,E.compose(Be(U,.03,G+.012),P.setFromAxisAngle(Be(1,0,0),.35),F))),e.add(N)}s.add(e);let p=new we,v=new ve(t.p.slice(),3),w=new Float32Array(t.n*2),M=[];v.setUsage(Pc);for(let _ of t.sheets){for(let y=0;y<=_.nv;y++)for(let E=0;E<=_.nu;E++){let P=_.base+y*(_.nu+1)+E;w[P*2]=_.side?t.rest[P*3+2]-r:t.rest[P*3],w[P*2+1]=_.side?t.rest[P*3+1]:y*.25}M.push(..._.tri)}p.setAttribute("position",v),p.setAttribute("uv",new ve(w,2)),p.setIndex(M),p.computeVertexNormals();let T={value:1},b=o({color:"#f2f5f5",roughness:.85,side:Ne,transparent:!0,depthWrite:!1});b.defines={USE_UV:""},b.onBeforeCompile=_=>{_.uniforms.fade=T,_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform float fade;float cordS;${ha}
float cord(vec2 u){u+=(vec2(vn(u*3.1),vn(u*3.1+9.))-.5)*.05;vec2 q=u/vec2(.104,.112);float r=1.732;vec2 a=mod(q,vec2(1.,r))-vec2(.5,r*.5),b=mod(q-vec2(.5,r*.5),vec2(1.,r))-vec2(.5,r*.5);vec2 c=dot(a,a)<dot(b,b)?a:b;c=abs(c);float d1=.5-dot(c,normalize(vec2(1.,r))),d2=.5-c.x,e=min(d1,d2),kn=smoothstep(.075,.02,max(d1,d2)),w=.0225+.012*kn,f=max(length(fwidth(q))*.72,.0008);cordS=mix(.62+.38*sqrt(max(0.,1.-e*e/(w*w)))-.08*sin((c.x+c.y)*150.)*step(f,.012),.86,smoothstep(.01,.05,f));return smoothstep(w+f,w-f*.4,e)*min(1.,(w*2.1)/f+.13);}`).replace("#include <map_fragment>","float ca=cord(vUv);diffuseColor.a=ca*fade;diffuseColor.rgb*=cordS;if(diffuseColor.a<.01)discard;")};let I=new le(p,b);I.frustumCulled=!1,I.renderOrder=3,s.add(I);let D=!1;return{fade:T,group:e,sync(_,y){!y&&D||(D=!y,v.array.set(_),v.needsUpdate=!0,y&&p.computeVertexNormals())},still(){D=!1}}}var _y=43,vy=61,ua=15,fa=(()=>{let s=_y-ua,t=vy-ua,e=Math.PI/2*ua,n=[2*s,e,2*t,e,2*s,e,2*t,e];return{a:s,b:t,parts:n,len:n.reduce((i,r)=>i+r)}})();function ca(s,t,e){let{a:n,b:i,parts:r,len:a}=fa;s=(s%a+a)%a;let o=0;for(;s>r[o];)s-=r[o++];let l=ua+t,c=o>>1,h,f,u;if(o%2===0){let d=r[o];c===0?(h=-n+s,f=i+l,u=Math.PI/2):c===1?(h=n+l,f=i-s,u=0):c===2?(h=n-s,f=-i-l,u=-Math.PI/2):(h=-n-l,f=-i+s,u=Math.PI)}else{let d=s/ua,g=[[n,i,Math.PI/2],[n,-i,0],[-n,-i,-Math.PI/2],[-n,i,Math.PI]][c];u=g[2]-d,h=g[0]+Math.cos(u)*l,f=g[1]+Math.sin(u)*l}return e.x=h,e.z=f+vi,e.n=u,e}var Wi=[];{let s=1.25,t=0;for(let e=0;e<19;e++)Wi.push({d:t,y:s,tier:0}),s+=.4,t+=.82;s+=2.7,t+=.6;for(let e=0;e<17;e++)Wi.push({d:t,y:s,tier:1}),s+=.56,t+=.82}function My(s,t,e){let n={},i=t?72:120,r=[],a=[],o=[],l=[],c=(y,E,P,F,k,N,U)=>{let G=r.length/3,O=new Nt(U);for(let Q=0;Q<=i;Q++){let it=Q/i*fa.len;for(let[tt,ct]of[[y,E],[P,F]])ca(it,tt,n),r.push(n.x,ct,n.z),a.push(-Math.cos(n.n)*k,N,-Math.sin(n.n)*k),o.push(O.r,O.g,O.b);if(Q){let tt=G+(Q-1)*2;l.push(tt,tt+2,tt+1,tt+1,tt+2,tt+3)}}};c(-.6,0,-.6,1.5,1,0,"#24303d"),c(-.6,1.5,0,1.5,0,1,"#1a222d"),Wi.forEach((y,E)=>{c(y.d,y.y-.4,y.d,y.y,1,0,"#0d2f36"),c(y.d,y.y,y.d+.82,y.y,0,1,"#0b1a21");let P=Wi[E+1];P&&P.tier!==y.tier&&(c(y.d+.82,y.y,y.d+.82,P.y-.5,1,0,"#2a3745"),c(y.d+.82,P.y-.5,P.d,P.y-.4,0,1,"#18222e"))});let h=Wi[Wi.length-1];c(h.d+.82,h.y,h.d+.82,h.y+6.5,1,0,"#0b111a"),c(h.d+1.4,h.y+6.6,12,h.y+4.4,.2,-1,"#161e29"),c(12,h.y+4.4,12,h.y+5.6,1,0,"#2a3542");let f=new we;f.setAttribute("position",new ee(r,3)),f.setAttribute("normal",new ee(a,3)),f.setAttribute("color",new ee(o,3)),f.setIndex(l);let u=new le(f,new qs({vertexColors:!0,side:Ne}));s.add(u);{let y=Wi.find(U=>U.tier),E=[],P=[],F=[];for(let U=0;U<=i;U++){let G=U/i*fa.len;if(ca(G,y.d-.62,n),E.push(n.x,y.y-1.35,n.z,n.x,y.y-.5,n.z),P.push(-G/27,0,-G/27,1),U){let O=(U-1)*2;F.push(O,O+2,O+1,O+1,O+2,O+3)}}let k=new we;k.setAttribute("position",new ee(E,3)),k.setAttribute("uv",new ee(P,2)),k.setIndex(F);let N=new le(k,e);N.frustumCulled=!1,s.add(N)}let d=h.y+4.15,g=new ss(new Wr(.42,14),new Li({color:new Nt("#f6faff").multiplyScalar(7),fog:!1}),400),x=new Wt,m=new It,p=new ke,v=0,w=[];for(let y=0;y<18;y++){let E=(y+.5)/18*fa.len;for(let P=0;P<9;P++)for(let F=0;F<2;F++)ca(E+(P-4)*1.02,11.6,n),p.position.set(n.x,d-F*.95,n.z),p.lookAt(0,0,vi*.6-4),p.updateMatrix(),g.setMatrixAt(v++,p.matrix);ca(E,9.6,n),w.push(n.x,d-.45,n.z)}g.count=v,g.frustumCulled=!1,s.add(g);let M=document.createElement("canvas");M.width=M.height=128;let T=M.getContext("2d"),b=T.createRadialGradient(64,64,0,64,64,64);for(let[y,E]of[[0,1],[.08,.6],[.22,.2],[.5,.05],[1,0]])b.addColorStop(y,`rgba(214,230,255,${E})`);T.fillStyle=b,T.fillRect(0,0,128,128);let I=new Fi(M),D=new we;D.setAttribute("position",new ee(w,3));let _=new rs(D,new Ui({map:I,size:30,transparent:!0,blending:Zr,depthWrite:!1,fog:!1,opacity:.75,color:"#dfeaff"}));return _.frustumCulled=!1,_.renderOrder=5,s.add(_),{m:u}}var dh=[["#0a767d",0],["#0b4c57",1],["#f05c46",0],["#3a4a60",1],["#d9dcd8",0],["#a3182b",1],["#c4283a",0],["#6b6259",1]];function ed(s,t,e,n,i){let o=new Rn(64*dh.length,384,{samples:4,generateMipmaps:!0,minFilter:Kn}),l=new ns,c=new ls(-.5,.5,1.98,-.02,.1,10);c.position.set(0,0,5),l.add(new Xs("#dfe9ff","#4a5560",1.9));let h=new Ys("#fff",2.1);h.position.set(-2,4,3),l.add(h);let f=t.getRenderTarget(),u=t.getClearColor(new Nt),d=t.getClearAlpha(),g=t.shadowMap.enabled;t.setClearColor(0,0),t.setRenderTarget(o),t.clear(),t.shadowMap.enabled=!1;let x=[null,"ready","joy"].map(y=>{n.reset(0,0,0),n.done=!1,n.mood=null;for(let E=0;E<90;E++)y&&n.hold(y),n.update(1/60,{x:0,z:0});return pr(n,new Float32Array(154))}),m=e.mapFor(n.names),p=new is(new Uint8Array(4),1,1);p.needsUpdate=!0,t.autoClear=!1,dh.forEach(([y,E],P)=>{let F=e.make({face:P%4,hair:["crop","side","curl","none"][P%4],skin:[1,3,0,4,2,5,1,2][P],hairColor:["#241812","#120d0a","#4a3220","#0f0b09"][P%4],scalp:.8,beard:P%3?.4:0,boots:["#22252b","#22252b"],girth:.012,eye:"#3a2618",number:0,dig:p,keeper:!0,glove:"#8a5f48",kit:{pattern:0,shirt:y,second:y,trim:E?"#15181d":"#e9ebe8",shorts:"#1b2430",socks:"#1b2430",num:y}},!1);l.add(F.g),x.forEach((k,N)=>{F.pose(k,m),t.setViewport(P*64,N*128,64,128),o.viewport.set(P*64,N*128,64,128),t.setRenderTarget(o),t.render(l,c)}),l.remove(F.g),F.dispose()}),o.viewport.set(0,0,o.width,o.height),t.autoClear=!0,t.shadowMap.enabled=g,t.setRenderTarget(f),t.setClearColor(u,d);let v=Cl(21),w={},M=[],T=[],b=i?.86:.62;for(let y of Wi){let E=fa.len;for(let P=v()*b;P<E;P+=b*(.86+v()*.28)){if(P%17.5<1.3)continue;ca(P,y.d+.45,w);let F=w.z-11,k=w.z>14&&Math.abs(w.x)<44;if(v()>(k?.95:i?.7:.88))continue;let N=w.z<vi-34&&w.x>-8&&y.tier===0,U=v(),G=N?U<.75?5+Math.floor(v()*2):7:U<.56?v()<.6?0:1:U<.63?2:[3,4,7][Math.floor(v()*3)];(k?M:T).push(w.x+(v()-.5)*.16,y.y-(v()<.12?.02:.2)-v()*.12,w.z,G,v(),N?1:0,.62+v()*.5)}}let I={map:{value:o.texture},time:Xn.time,mood:{value:new Jt(.1,.1)}},D=new tn({uniforms:I,vertexShader:`attribute vec3 at;attribute vec4 who;uniform float time;uniform vec2 mood;varying vec2 u;varying float k;varying float torch;varying vec2 c;void main(){float m=who.z>.5?mood.y:mood.x,pose=m>.25+who.y*.6?2.:m>.12+who.y*.7||fract(who.y*31.)>.8?1.:0.;vec3 d=cameraPosition-at;vec2 s=normalize(vec2(d.z,-d.x));float up=pose>1.5?abs(sin(time*(5.+who.y*2.)+who.y*40.))*.22:sin(time*1.3+who.y*50.)*.012;vec3 p=at+vec3(s.x,0.,s.y)*position.x*1.02+vec3(0.,position.y*2.+up,0.);c=position.xy;u=vec2((who.x+position.x+.5)/${dh.length}.,(pose+clamp(position.y,.01,.99))/3.);k=who.w;torch=step(.988,fract(who.y*97.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform sampler2D map;varying vec2 u;varying float k;varying float torch;varying vec2 c;void main(){vec4 t=texture2D(map,u);if(t.a<.42)discard;vec3 q=t.rgb/max(t.a,.5)*k*.56;q+=vec3(1.5,1.6,1.7)*torch*smoothstep(.05,.0,length((c-vec2(.05,.6))*vec2(1.,2.)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),_=y=>{let E=new Zs,P=y.length/7,F=new Float32Array(P*3),k=new Float32Array(P*4);for(let U=0;U<P;U++)F.set(y.slice(U*7,U*7+3),U*3),k.set(y.slice(U*7+3,U*7+7),U*4);E.setIndex([0,1,2,2,1,3]),E.setAttribute("position",new ee([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],3)),E.setAttribute("at",new pi(F,3)),E.setAttribute("who",new pi(k,4)),E.instanceCount=P;let N=new le(E,D);return N.frustumCulled=!1,s.add(N),N};return{end:_(M),rest:_(T),mood:I.mood.value,count:(M.length+T.length)/7}}function by(s){let n=document.createElement("canvas");n.width=2048,n.height=64;let i=n.getContext("2d"),r=0;for(let[d,g,x,m]of[[512,"#05262b","#6ff0e2","THE FINAL KICK"],[400,"#0b0f18","#ffffff","HARBOUR TOWN"],[300,"#f05c46","#1a0705","NORTHLIGHT"],[436,"#0b0f18","#ffd36b","LANTERN QUARTER"],[400,"#e9eeee","#0b2a2e","HISANALI.COM"]])i.fillStyle=g,i.fillRect(r,0,d,64),i.fillStyle=x,i.font="800 50px Terrace, sans-serif",i.textAlign="center",i.textBaseline="middle",i.letterSpacing="3px",i.fillText(m,r+d/2,64/2+3),r+=d;let a=new Fi(n);a.wrapS=Fs,a.colorSpace=rn,a.anisotropy=8;let o=new tn({uniforms:{map:{value:a},time:Xn.time},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map;uniform float time;varying vec2 u;void main(){vec3 c=texture2D(map,vec2(u.x-time*.012,u.y)).rgb;gl_FragColor=vec4(c*1.15+.004,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),l=new qs({color:"#141a22"}),c=new _n,h=(d,g,x,m)=>{let p=new mi(d,.92),v=p.attributes.uv;for(let b=0;b<v.count;b++)v.setX(b,v.getX(b)*d/29.4);let w=new le(p,o),M=new le(new Di(d,.96,.16),l);w.position.set(0,.5,.085),M.position.y=.48;let T=new _n;return T.add(w,M),T.position.set(g,0,x),T.rotation.y=m,c.add(T),T},f=h(76,0,17.6,Math.PI);h(76,0,hn-105-5,0),h(108,38.6,vi,-Math.PI/2),h(108,-38.6,vi,Math.PI/2),s.add(c);let u=o.clone();return u.side=Ne,u.uniforms.map={value:a},u.uniforms.time=Xn.time,{end:f,ribbon:u}}function nd(s,t,e){let n=new ns;n.background=new Nt("#05080f"),n.fog=new kr("#0a1220",60,260);let i=new le(new Ni(230,24,12),new tn({side:Ze,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.030,.048,.082),vec3(.004,.007,.016),smoothstep(.05,.62,y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));i.renderOrder=-1,n.add(i);let r=gy(n,s,e),a=xy(n,e),o=yy(n,t.net),l=by(n),c=My(n,e,l.ribbon);return{S:n,frame:r.frame,blades:a.blades,net:o,bowl:c,boards:l}}function id(){let s=new Ni(Yt,48,32),t=new Ws({color:"#ffffff",roughness:.38,clearcoat:.35,clearcoatRoughness:.4}),e=(1+Math.sqrt(5))/2,n=[];for(let a of[-1,1])for(let o of[-e,e])n.push([0,a,o],[a,o,0],[o,0,a]);let i=n.map(a=>Be(...a).normalize());t.onBeforeCompile=a=>{a.uniforms.D={value:i},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 lp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
lp=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 lp;uniform vec3 D[12];float seam;`).replace("#include <map_fragment>","vec3 n0=normalize(lp);float a=-2.,b=-2.;vec3 A,B;for(int i=0;i<12;i++){float d=dot(n0,D[i]);if(d>a){b=a;B=A;a=d;A=D[i];}else if(d>b){b=d;B=D[i];}}float e=a-b,w=fwidth(e);seam=1.-smoothstep(.010,.018+w,e);vec3 t=normalize(cross(A,B)),v=normalize(n0-A*a);float ang=atan(dot(v,normalize(cross(A,vec3(.31,.87,.22)))),dot(v,normalize(cross(A,cross(A,vec3(.31,.87,.22)))))),r=acos(clamp(a,-1.,1.));float arm=abs(sin(ang*2.5+r*3.2)),blade=smoothstep(.34+w*3.,.30,arm+r*.15)*smoothstep(.10,.13,r)*smoothstep(.50,.47,r);vec3 c=vec3(.93,.94,.94);c=mix(c,vec3(.015,.20,.22),blade);c=mix(c,vec3(.90,.20,.12),smoothstep(.115+w,.105,r));c*=1.-.55*seam;diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness+seam*.3;")};let r=new le(s,t);return r.castShadow=!0,r.receiveShadow=!0,r}var Mi=(s,t,e)=>s<t?t:s>e?e:s,ii=(s,t,e)=>s+(t-s)*e,ys=(s,t,e)=>(e=Mi((e-s)/(t-s),0,1),e*e*(3-2*e)),mr=(s,t,e)=>new C(s,t,e),Sy={pattern:0,shirt:"#06686f",second:"#045057",trim:"#f05c46",shorts:"#eceeec",socks:"#06686f",num:"#f4f6f2"},wy={pattern:1,shirt:"#a3182b",second:"#f1efe9",trim:"#1d1d22",shorts:"#1d1d22",socks:"#a3182b",num:"#16161a"},sd={taker:[{name:"Marsh",number:10,face:1,hair:"crop",skin:1,hairColor:"#2a1b13",scalp:.85,beard:.5,boots:["#f0f3f2","#f05c46"],girth:.004,eye:"#4a3020",kit:Sy},{name:"Okoro",number:9,face:3,hair:"curl",skin:4,hairColor:"#0f0b09",scalp:.9,beard:.25,boots:["#1a1c22","#e7e9e6"],girth:.005,eye:"#2c1a10",kit:wy}],keeper:[{name:"Voss",number:1,face:2,hair:"side",skin:0,hairColor:"#5a3c22",scalp:.7,beard:.35,boots:["#16181d","#e8743b"],girth:.004,eye:"#4d6470",glove:"#f4f5f2",keeper:!0,kit:{pattern:0,shirt:"#e8743b",second:"#c95c28",trim:"#1c2127",shorts:"#1c2127",socks:"#e8743b",num:"#1c2127"}},{name:"Lindqvist",number:13,face:0,hair:"side",skin:2,hairColor:"#1a120d",scalp:.8,beard:.1,boots:["#f0f3f2","#1c2127"],girth:.003,eye:"#3a2618",glove:"#f1f3ef",keeper:!0,kit:{pattern:0,shirt:"#c9dc2f",second:"#a8bc1e",trim:"#1c2127",shorts:"#1c2127",socks:"#c9dc2f",num:"#1c2127"}}]},Rl=class{constructor(t,e){this.low=e;let n=this.r=new ll({canvas:t,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=lo,n.toneMapping=yo,n.toneMappingExposure=1.12,this.cam=new je(36,1,.08,420),this.eye=mr(0,0,0),this.aim=mr(0,0,0),this.want={p:mr(0,1.7,-7),a:mr(0,1,11),hf:30,vf:34},this.shake=0,this.ratio=Math.min(devicePixelRatio||1,e?1.6:2),this.mode="menu",this.t=0,this.cut=!0,this.calm=!1}async build(t,e,n,i=()=>0){let r=this.st=nd(this.r,t,this.low);this.game=t,this.S=r.S,await i(),this.F=Kf(e,n,this.r);let a=l=>{let c=this.F.make({...l,dig:Qf(l.name)},!this.low);return this.S.add(c.g),c.g.visible=!1,c};this.taker=sd.taker.map(a),await i(),this.keeper=sd.keeper.map(a),this.map=this.F.mapFor(t.kicker.names),this.ball=id(),this.S.add(this.ball),await i(),this.crowd=ed(this.S,this.r,this.F,new fr(t.kicker.m,new Bi),this.low),await i();let o=new we;o.setAttribute("position",new ve(new Float32Array(120),3)),this.guide=new rs(o,new Ui({color:"#ffffff",size:5,sizeAttenuation:!1,transparent:!0,opacity:.75,depthWrite:!1,fog:!1})),this.guide.frustumCulled=!1,this.guide.visible=!1,this.guide.renderOrder=6,this.S.add(this.guide),this.k=new Float32Array(154),this.g=new Float32Array(154),this.mix(t.pose[0][0],t.pose[0][1],1,this.k),this.mix(t.pose[1][0],t.pose[1][1],1,this.g),this.dress(),this.size(),this.r.compileAsync&&await this.r.compileAsync(this.S,this.cam)}dress(){this.taker.forEach((t,e)=>{t.g.visible=e===this.game.side}),this.keeper.forEach((t,e)=>{t.g.visible=e!==this.game.side})}size(){let t=innerWidth,e=innerHeight;this.r.setPixelRatio(this.ratio),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cut=!0}mix(t,e,n,i){for(let r=0;r<154;r+=7){for(let l=0;l<3;l++)i[r+l]=t[r+l]+(e[r+l]-t[r+l])*n;let a=t[r+3]*e[r+3]+t[r+4]*e[r+4]+t[r+5]*e[r+5]+t[r+6]*e[r+6]<0?-1:1,o=0;for(let l=3;l<7;l++)i[r+l]=t[r+l]+(e[r+l]*a-t[r+l])*n,o+=i[r+l]*i[r+l];o=1/Math.sqrt(o);for(let l=3;l<7;l++)i[r+l]*=o}}project(t,e,n=hn){let i=this.pv||(this.pv=mr(0,0,0));return i.set(t,e,n).project(this.cam),{x:(i.x+1)/2*innerWidth,y:(1-i.y)/2*innerHeight}}pick(t,e,n=hn){let i=this.pv||(this.pv=mr(0,0,0));i.set(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(this.cam).sub(this.cam.position);let r=(n-this.cam.position.z)/i.z;return{x:this.cam.position.x+i.x*r,y:this.cam.position.y+i.y*r,ok:r>0}}line(t){if(this.guide.visible=!!t,!t)return;let e=ml(t.x,Math.max(.11,t.y),13.5+15.5*t.power,t.curl,t.chip),n=this.gb||(this.gb=new Bi),i=this.guide.geometry.attributes.position;n.reset(),n.strike(e.v,e.w),n.goal=n.wide=!0;let r=0,a=e.t*.72/26;for(let o=0;o<26;o++){let l=Math.ceil(a*120);for(let c=0;c<l;c++)n.sub(a/l);if(n.p.z>hn-.6)break;i.setXYZ(r++,n.p.x,n.p.y,n.p.z)}i.needsUpdate=!0,this.guide.geometry.setDrawRange(0,r)}shot(t,e){let n=this.want,i=this.cam.aspect>1,r=(a,o,l,c,h,f,u,d)=>{n.p.set(a,o,l),n.a.set(c,h,f),n.vf=u,n.hf=d};if(t==="menu"){let a=this.t*.05;r(2.75+Math.sin(a)*.5,1.1,-6.9+Math.cos(a)*.3,i?3:.95,i?1.22:1,4,36,30)}else t==="shoot"?i?r(-.55,1.72,-9.3,.1,1.12,11,25,30):r(.42,2,-13.2,.16,.6,11,34,23):t==="keep"?i?r(0,4.15,17.3,0,.95,6.4,40,62):r(0,5.1,18.7,0,-.35,7.4,50,47):t==="joy"?r(e.kx-1.5,1.35,e.kz+4.3,e.kx,1.2,e.kz,34,24):t==="hero"&&r(e.gx+1.3,1.3,e.gz-4.4,e.gx,1.1,e.gz,34,24);return n}place(t,e=5){let n=this.want,i=this.cam,r=this.cut?1:1-Math.exp(-e*t);this.eye.lerp(n.p,r),this.aim.lerp(n.a,r);let a=2*Math.atan(Math.tan(n.hf*Math.PI/360)/i.aspect)*180/Math.PI,o=Math.max(n.vf,a);this.f=this.cut||!this.f?o:ii(this.f,o,r),i.position.copy(this.eye),this.shake>.001&&!this.calm&&(this.shake*=Math.exp(-7*t),i.position.x+=Math.sin(this.t*71)*this.shake*.03,i.position.y+=Math.sin(this.t*53)*this.shake*.03),i.fov=Mi(this.f,8,88),i.updateProjectionMatrix(),i.lookAt(this.aim),i.updateMatrixWorld(),this.cut=!1}to(t){this.mode!==t&&(this.mode=t,this.cut=!0)}replay(){let t=this.game,e=t.result,n=t.contact,i=Math.min(t.tape.end,e.at+(e.kind==="goal"?.75:.65)),r=e.at-n,a=e.kind==="goal",o=Math.sign(e.x)||1,l={from:Math.max(t.tape.start,n-.62),to:n+Math.min(.16,r*.4),kind:"boot"},c={from:Math.max(n-.05,e.at-.8),to:i,kind:a&&Math.abs(e.x)<3?"net":"side",sx:o};return this.re={cuts:[l,c],i:0,t:l.from,done:!1},this.cut=!0,this.re}replayStep(t){let e=this.re,n=this.game;if(!e||e.done)return!1;let i=e.cuts[e.i],r=e.i===0?Math.abs(e.t-n.contact):Math.abs(e.t-(n.result.kind==="goal"?n.result.at:n.result.at-.12)),a=e.i===0?ii(.12,.42,ys(.03,.26,r)):ii(.2,.5,ys(.08,.4,r));if(e.t+=t*a,e.t>=i.to){if(e.i++,e.i>=e.cuts.length)return e.done=!0,!1;e.t=e.cuts[e.i].from,this.cut=!0}let o=e.cuts[e.i],l=n.tape.at(e.t),c=l.u,h=l.a.b,f=l.b.b,u=this.want;this.mix(l.a.k,l.b.k,c,this.k),this.mix(l.a.g,l.b.g,c,this.g),this.ball.position.set(ii(h[0],f[0],c),ii(h[1],f[1],c),ii(h[2],f[2],c)),this.ball.quaternion.set(h[3],h[4],h[5],h[6]).slerp(this.tq||(this.tq=new It),0).slerp(this.tq.set(f[3],f[4],f[5],f[6]),c);let d=l.a.n;this.st.net.sync(d||n.net.rest,!!d),d||this.st.net.still();let g=this.ball.position,x=(e.t-o.from)/(o.to-o.from),m=this.cam.aspect<1;if(o.kind==="boot")u.p.set(-2.95+x*.3,.46,-.3-x*.2),u.a.set(ii(.32,.12,ys(.1,.7,x)),ii(.84,.62,ys(.1,.75,x)),ii(-.75,.05,ys(.1,.8,x))),u.vf=38,u.hf=m?46:42,m&&(u.p.x-=.7);else if(o.kind==="net")u.p.set(Mi(g.x*.2,-1,1),1.3,17),u.a.set(Mi(g.x,-3.4,3.4)*.45,Mi(g.y,.4,2.1)*.35+.65,9.5),u.vf=36,u.hf=m?44:56;else{u.p.set(o.sx*6.6,1.5,7.1);let p=this.g[0];u.a.set(ii(p,Mi(g.x,-5,5),.4),.95,10.4),u.vf=34,u.hf=m?34:44}return this.place(t,7),!0}draw(t,e){let n=this.game;this.t+=t,Xn.time.value=this.t;let i=this.mode==="replay"&&this.replayStep(t);if(!i){this.mix(n.pose[0][0],n.pose[0][1],e,this.k),this.mix(n.pose[1][0],n.pose[1][1],e,this.g),this.ball.position.copy(n.b0).lerp(n.ball.p,e),this.ball.quaternion.copy(n.q0).slerp(n.ball.q,e),this.st.net.sync(n.net.p,n.net.awake>0);let p=this.mode,v=this.shot(p==="replay"?"shoot":p,{kx:this.k[0],kz:this.k[2],gx:this.g[0],gz:this.g[2]});if(p==="shoot"&&n.phase!=="ready"){let w=ys(.1,1.2,n.contact!==null?9:n.clock);v.p.x-=w*(this.cam.aspect>1?1.15:2.3),v.p.y+=w*.35}if(p==="shoot"&&n.contact!==null){let w=ys(0,.6,n.clock-n.contact);v.a.x+=Mi(this.ball.position.x,-5,5)*.16*w,v.p.z+=w*.7}p==="keep"&&n.contact!==null&&(v.a.x+=Mi(this.ball.position.x,-4,4)*.1),this.place(t,p==="menu"?9:4)}let r=this.ball.position,a=this.taker[n.side],o=this.keeper[1-n.side];a.pose(this.k,this.map),o.pose(this.g,this.map);for(let[p,v,w]of[[a,n.kicker,!1],[o,n.keeper,n.ball.held]])!i&&v.act?.type==="cheer"&&v.act.t>.25?p.fist():p.grip(w&&!i);let l=Xn.feet.value,c=this.ix||(this.ix=["ball_l","ball_r"].map(p=>n.kicker.names.indexOf(p)*7)),h=this.k,f=this.g;c.forEach((p,v)=>{l[v].set(h[p],h[p+1],h[p+2]-.02,0),l[v+2].set(f[p],f[p+1],f[p+2],0)}),Xn.ballS.value.set(r.x,r.y,r.z,0);let u=f[1]<.55;Xn.bodyS.value.set(f[0],u?f[1]:9,f[2],0);let d=this.cam.position.z>13;this.crowd.end.visible=!(d&&this.mode!=="shoot"),this.st.boards.end.visible=this.cam.position.z<17.4,this.st.net.fade.value=d?.26:1,Xn.focus.value.set(this.mode==="keep"?0:Mi(this.aim.x*.3,-1,1),this.cam.position.z>5?i?9.8:9.4:-.6);let g=this.mode==="keep"||i&&this.re.i>0,x=g?0:.6,m=g?9.6:this.mode==="shoot"?3.6:-.8;this.st.frame(x,m,this.mode==="shoot"&&!i?9:g?5.6:4.6),this.r.render(this.S,this.cam)}};var si=(s,t,e)=>s<t?t:s>e?e:s,Ty=s=>s<1?s:1,Ay=1.05,Il=class{constructor({canvas:t,view:e,game:n,can:i,on:r}){Object.assign(this,{canvas:t,view:e,game:n,can:i,on:r}),this.keys=new Set,this.reset();let a=(o,l,c,h)=>o.addEventListener(l,c,h);a(t,"pointerdown",o=>this.down(o)),a(t,"pointermove",o=>this.move(o)),a(t,"pointerup",o=>this.up(o)),a(t,"pointercancel",o=>this.cancel(o)),a(t,"contextmenu",o=>o.preventDefault()),a(window,"keydown",o=>this.key(o,!0)),a(window,"keyup",o=>this.key(o,!1)),a(window,"blur",()=>{this.keys.clear(),this.drop()})}reset(){this.x=0,this.y=1.05,this.curl=0,this.power=0,this.charge=null,this.chip=!1,this.drag=null,this.swipe=null,this.dir=null}drop(){this.charge=null,this.power=0,this.drag=null,this.swipe=null}get shooting(){return this.can()&&this.game.mine&&this.game.phase==="ready"}get keeping(){return this.can()&&!this.game.mine}aim(t,e){this.x=si(t,-4.5,4.5),this.y=si(e,.13,3.1)}begin(t,e=0,n=!1){return!this.shooting||this.charge?!1:(this.charge={by:t,t:0,sx:e,chip:n},this.power=0,!0)}bend(t){this.curl=si(t/Math.max(90,Math.min(innerWidth,innerHeight)*.22),-1,1),Math.abs(this.curl)<.12&&(this.curl=0)}release(t){let e=this.charge;!e||e.by!==t||(this.charge=null,this.shooting&&(this.on.shoot({x:this.x,y:this.y,power:this.power,curl:this.curl,chip:this.chip||e.chip||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")}),this.power=0))}down(t){if(this.on.wake(),this.on.tap())return;try{this.canvas.setPointerCapture(t.pointerId)}catch{}let e=t.pointerType==="mouse";if(this.shooting)if(e){if(t.button>2||t.button===1)return;let n=this.view.pick(t.clientX,t.clientY);this.charge||this.aim(n.x,n.y),this.begin("mouse",t.clientX,t.button===2)}else this.drag||(this.drag={id:t.pointerId,x:t.clientX,y:t.clientY,ax:this.x,ay:this.y,far:0});else this.keeping&&!this.swipe&&(this.swipe={id:t.pointerId,x:t.clientX,y:t.clientY,t:performance.now(),mouse:e})}move(t){if(this.shooting){if(t.pointerType==="mouse"){if(this.charge?.by==="mouse")this.bend(t.clientX-this.charge.sx);else if(!this.charge){let e=this.view.pick(t.clientX,t.clientY);e.ok&&this.aim(e.x,e.y)}}else if(this.drag?.id===t.pointerId){let e=this.drag,n=this.view.pick(e.x,e.y),i=this.view.pick(t.clientX,t.clientY);e.far=Math.max(e.far,Math.hypot(t.clientX-e.x,t.clientY-e.y)),e.far>6&&this.aim(e.ax+(i.x-n.x)*1.15,e.ay+(i.y-n.y)*1.15)}}else if(this.swipe?.id===t.pointerId){let e=this.swipe,n=t.clientX-e.x,i=t.clientY-e.y,r=Math.hypot(n,i);(r>this.span*.5||r>26&&performance.now()-e.t>110)&&this.flick(n,i,Math.max(.05,(performance.now()-e.t)/1e3))}}up(t){if(t.pointerType==="mouse"&&this.release("mouse"),this.drag?.id===t.pointerId){let e=this.drag;if(this.drag=null,e.far<=6&&this.shooting){let n=this.view.pick(t.clientX,t.clientY);n.ok&&this.aim(n.x,n.y)}}if(this.swipe?.id===t.pointerId){let e=this.swipe,n=t.clientX-e.x,i=t.clientY-e.y;if(Math.hypot(n,i)>14)this.flick(n,i,Math.max(.05,(performance.now()-e.t)/1e3));else{this.swipe=null;let r=this.view.pick(t.clientX,t.clientY,dr);this.dive(r.x,r.y)}}}cancel(t){this.charge?.by==="mouse"&&t.pointerType==="mouse"&&(this.charge=null,this.power=0),this.drag?.id===t.pointerId&&(this.drag=null),this.swipe?.id===t.pointerId&&(this.swipe=null)}get span(){return si(Math.min(innerWidth,innerHeight)*.3,90,230)}flick(t,e,n){this.swipe=null;let i=Math.hypot(t,e)||1,r=Math.max(si(i/this.span,0,1),si(i/n/900,0,1)),a=t/i,o=-e/i;if(Math.abs(a)<.3)return this.dive(a*1.2,o>0?1.2+r*1.1:.2);this.dive(Math.sign(a)*(1.2+2.1*r)*Math.min(1,Math.abs(a)*1.25),si(.5+o*2.1,.18,2.3))}dive(t,e){this.keeping&&this.on.dive(si(t,-3.35,3.35),si(e,.15,2.35))}key(t,e){let n=t.code;if(t.ctrlKey||t.metaKey||t.altKey)return;let i=/^(BUTTON|A|INPUT|SELECT|LABEL)$/.test(document.activeElement?.tagName)&&document.activeElement!==this.canvas;if(e&&t.repeat){this.can()&&/^(Arrow|Space)/.test(n)&&t.preventDefault();return}if(e&&(n==="Escape"||n==="KeyP")){this.on.pause();return}if(e&&n==="KeyM"){this.on.mute();return}if(!this.on.live()){e&&this.on.over?.()&&n==="KeyR"&&this.on.again();return}if(!(e&&i&&/^(Enter|Tab)$/.test(n))){if(/^(Arrow|Space)/.test(n)&&t.preventDefault(),e){if(this.on.wake(),/^(Space|Enter|Arrow|Key)/.test(n)&&this.on.tap())return;this.keys.add(n)}else this.keys.delete(n);(n==="Space"||n==="Enter")&&(e?this.shooting?this.begin("key"):this.keeping&&this.dive(0,1):this.release("key")),e&&n==="KeyC"&&this.shooting&&(this.chip=!this.chip,this.on.chip(this.chip)),e&&this.keeping&&/^(Arrow(Left|Right|Up|Down)|Key[ADWS])$/.test(n)&&!this.dir&&(this.dir={t:0})}}held(...t){return t.some(e=>this.keys.has(e))}frame(t){if(this.charge&&(this.shooting?(this.charge.t+=t,this.power=Ty(this.charge.t/Ay)):this.drop()),this.shooting){let e=this.held("ArrowRight","KeyD")-this.held("ArrowLeft","KeyA"),n=this.held("ArrowUp","KeyW")-this.held("ArrowDown","KeyS");this.kx=e?Math.min(1,(this.kx||.25)+t*2.2):0,this.ky=n?Math.min(1,(this.ky||.25)+t*2.2):0,(e||n)&&this.aim(this.x-e*t*4.2*this.kx,this.y+n*t*2.6*this.ky);let i=this.held("KeyE")-this.held("KeyQ");i&&(this.curl=si(this.curl+i*t*1.8,-1,1))}if(this.dir&&this.keeping)if(this.dir.t+=t,this.dir.t>.045){let e=this.held("ArrowRight","KeyD")-this.held("ArrowLeft","KeyA")||this.dir.h||0,n=this.held("ArrowUp","KeyW")-this.held("ArrowDown","KeyS");this.dir=null,this.dive(e*2.6,n>0?1.85:n<0?.2:.85)}else{let e=this.held("ArrowRight","KeyD")-this.held("ArrowLeft","KeyA");e&&(this.dir.h=e)}else this.dir=null}};var Pl=class{constructor(){this.on=!0,this.ctx=null,this.mood=.1}wake(){if(this.ctx){this.ctx.state==="suspended"&&!this.idle&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.on?.8:0;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=4,this.out.connect(n).connect(e.destination);let i=e.createBuffer(1,e.sampleRate*2,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;this.noise=i,setTimeout(()=>this.crowd(),30)}set(t){this.on=t,this.ctx&&this.out.gain.setTargetAtTime(t?.8:0,this.ctx.currentTime,.05)}hush(t){this.idle=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}voices(t,e,n,i,r,a,o){let c=Math.floor(t*22050),h=this.ctx.createBuffer(2,c,22050),f=[new Float32Array(c),new Float32Array(c)];for(let d=0;d<e;d++){let g=n*Math.pow(i/n,Math.random()),x=Math.random()*6.28,m=(o?1.4:.35)+Math.random()*(o?2.6:.5),p=Math.random(),v=Math.sqrt(1-p)/e*3.2,w=Math.sqrt(p)/e*3.2,M=Math.random(),T=r.map(()=>[0,0]),b=r.map(([_,y,E])=>{let P=_*(.88+Math.random()*.24),F=Math.exp(-Math.PI*y/22050);return[2*F*Math.cos(6.2832*P/22050),-F*F,E*(1-F)]}),I=Math.round(m*t)||1,D=Math.round(t*(.3+Math.random()))||1;for(let _=0;_<c;_++){let y=_/c*6.2832,E=g*(1+.05*Math.sin(y*D+x)+.012*Math.sin(y*I*5));M+=E/22050,M-=Math.floor(M);let P=Math.max(0,o?Math.sin(y*I+x):.75+.25*Math.sin(y*I+x)),F=((M<.12?1-M*16:-.02)+(Math.random()-.5)*a)*P,k=0;for(let N=0;N<r.length;N++){let U=b[N],G=T[N],O=U[0]*G[0]+U[1]*G[1]+F;G[1]=G[0],G[0]=O,k+=O*U[2]}f[0][_]+=k*v,f[1][_]+=k*w}}let u=Math.floor(22050*.25);for(let d=0;d<2;d++){let g=f[d];for(let p=0;p<u;p++){let v=p/u;g[c-u+p]=g[c-u+p]*(1-v)+g[p]*v}let x=0;for(let p of g)x=Math.max(x,Math.abs(p));let m=h.getChannelData(d);for(let p=0;p<c;p++)m[p]=g[p]/(x||1)*.9}return h.loopFrom=.25,h}loop(t,e){let n=this.ctx,i=n.createBufferSource(),r=n.createGain();return i.buffer=t,i.loop=!0,i.loopStart=t.loopFrom||0,i.loopEnd=t.duration,r.gain.value=e,i.connect(r).connect(this.out),i.start(),{s:i,v:r}}crowd(){let t=[[720,110,1],[1150,130,.6],[2600,240,.18]],e=[[430,90,1],[1500,160,.35],[2400,240,.16]],n=[[380,80,1],[760,110,.7],[2400,260,.08]];this.murmur=this.loop(this.voices(6,34,95,260,e,.6,!0),.1),setTimeout(()=>{this.ohB=this.voices(2.4,26,140,330,n,.5,!1),this.roar=this.loop(this.voices(4,36,190,460,t,1.1,!1),0)},40);let i=this.ctx.createBiquadFilter();i.type="bandpass",i.frequency.value=620,i.Q.value=.5;let r=this.ctx.createBufferSource(),a=this.ctx.createGain();r.buffer=this.noise,r.loop=!0,a.gain.value=.02,r.connect(i).connect(a).connect(this.out),r.start(),this.air=a}frame(t){if(!this.murmur)return;let e=this.ctx.currentTime,n=Math.max(...t);this.murmur.v.gain.setTargetAtTime(.09+n*.12,e,.5),this.air.gain.setTargetAtTime(.015+n*.05,e,.4),this.roar?.v.gain.setTargetAtTime(Math.pow(Math.max(0,n-.12),1.4)*.6,e,n>(this.m0||0)?.12:.9),this.m0=n,n>.3&&e>(this.clap||0)&&(this.clap=e+.03+Math.random()*.06,this.hiss(.012,1300+Math.random()*900,1.2,.05*n))}env(t,e,n,i){let r=this.ctx.currentTime;return t.gain.setValueAtTime(1e-4,r),t.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),r+e),t.gain.exponentialRampToValueAtTime(1e-4,r+e+i),r+e+i}hiss(t,e,n,i,r="bandpass",a){let o=this.ctx,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain();l.buffer=this.noise,c.type=r,c.frequency.value=e,a&&c.frequency.exponentialRampToValueAtTime(a,o.currentTime+t),c.Q.value=n;let f=this.env(h,.002,i,t);l.connect(c).connect(h).connect(this.out),l.start(0,Math.random()*1.5),l.stop(f+.02)}tone(t,e,n,i,r="sine",a=.002){let o=this.ctx,l=o.createOscillator(),c=o.createGain();l.type=r,l.frequency.setValueAtTime(t,o.currentTime),l.frequency.exponentialRampToValueAtTime(e,o.currentTime+n);let h=this.env(c,a,i,n);l.connect(c).connect(this.out),l.start(),l.stop(h+.02)}whistle(t=1,e=!1){let n=this.ctx,i=e?.75:.32;for(let r=0;r<t;r++){let a=n.currentTime+r*(i+.14),o=e&&r===t-1?i*1.5:i,l=n.createGain(),c=n.createGain(),h=n.createOscillator(),f=n.createGain();h.type="triangle",h.frequency.value=38,f.gain.value=.45,c.gain.value=.6,h.connect(f).connect(c.gain);for(let u of[2870,3110]){let d=n.createOscillator();d.type="sine",d.frequency.setValueAtTime(u*.94,a),d.frequency.linearRampToValueAtTime(u,a+.03),d.connect(c),d.start(a),d.stop(a+o+.05)}l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(.085,a+.015),l.gain.setValueAtTime(.085,a+o-.04),l.gain.linearRampToValueAtTime(0,a+o),c.connect(l).connect(this.out),h.start(a),h.stop(a+o+.05)}}ooh(t=.5){if(!this.ohB)return;let e=this.ctx,n=e.createBufferSource(),i=e.createGain();n.buffer=this.ohB,n.playbackRate.setValueAtTime(1.12,e.currentTime),n.playbackRate.linearRampToValueAtTime(.84,e.currentTime+1.5);let r=this.env(i,.12,t,1.6);n.connect(i).connect(this.out),n.start(),n.stop(r)}play(t,e){if(!this.ctx||!this.on||this.ctx.state!=="running")return;let n=e;switch(t.type){case"kick":{let i=Math.min(1,(t.v||12)/28);this.tone(150+i*60,52,.1,(.25+i*.5)*n,"sine"),this.hiss(.03,1100+i*1300,.8,(.08+i*.22)*n);break}case"touch":case"trap":this.tone(170,80,.05,.12*n),this.hiss(.02,900,1,.05*n);break;case"head":this.tone(260,130,.06,.25*n);break;case"step":n>.6&&this.hiss(.035,420,.7,.018*n,"lowpass");break;case"bounce":this.tone(120,60,.07,Math.min(.3,Math.abs(t.e?.v||3)*.04)*n);break;case"post":for(let[i,r]of[[640,.3],[1430,.18],[2380,.1]])this.tone(i,i*.98,.7,r*n);this.ooh(.5);break;case"net":this.hiss(.4,3400,.5,.2,"bandpass",900);break;case"save":this.hiss(.05,700,.8,.25*n),this.ooh(.45);break;case"tackle":case"body":case"thud":this.tone(110,48,.1,.22*n),this.hiss(.09,500,.6,.08*n);break;case"wide":this.ooh(.55);break;case"whistle":if(t.why==="throw")break;this.whistle(t.why==="full"?3:t.why==="half"?2:1,t.long||t.why==="pen");break;case"penalty":t.ok||this.ooh(.6);break}}};var be=s=>document.querySelector(s),Ey=new URL("assets/",document.baseURI),Cy="?v=1",_h=["Harbour Town","Cedar Park"],Ry=["HAR","CED"],yr=matchMedia("(pointer: coarse)").matches,Iy=matchMedia("(prefers-reduced-motion: reduce)").matches,ld="penalty-final-kick",da=(()=>{try{return JSON.parse(localStorage.getItem(ld))||{}}catch{return{}}})(),qe={level:fh[da.level]?da.level:"regular",sound:da.sound!==!1,replay:da.replay!==!1,seen:da.seen||0},Ul=()=>{try{localStorage.setItem(ld,JSON.stringify(qe))}catch{}},cd=document.body,Tn=(s,t)=>{cd.dataset[s]=t},Vt={board:be("#board"),call:be("#call"),hint:be("#hint"),aim:be("#aim"),ring:be("#aim .fill"),bend:be("#aim .bend"),chip:be("#chip"),kick:be("#kick"),start:be("#start"),load:be("#load"),bar:be("#load i"),say:be("#say"),sound:be("#sound"),end:be("#end")},ph=be("#pitch"),Py=yr||(navigator.hardwareConcurrency||8)<=4,Zt,ie,xe,Te=new Pl,ae="load",bi=!1,gr=0,vh=0,pa=[.1,.1],qi=[.1,.1],hd=0;var mh=0,Ll=0,gh=0;Te.on=qe.sound;Tn("state",ae);Tn("touch",yr);var rd=0,ma=s=>{rd+=s,Vt.bar.style.transform=`scaleX(${Math.min(1,rd)})`},xh=()=>new Promise(s=>{let t=new MessageChannel;t.port1.onmessage=s,t.port2.postMessage(0)});async function Dl(s,t,e){let n;for(let r=0;;r++)try{if(n=await fetch(new URL(s+Cy,Ey)),!n.ok)throw new Error(s+" "+n.status);break}catch(a){if(r>1)throw a;await new Promise(o=>setTimeout(o,400*(r+1)))}let i=await e(n);return ma(t),i}var yh=s=>s.blob().then(t=>createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(t=>{let e=new $e(t);return e.flipY=!1,e.needsUpdate=!0,e});async function Ly(){try{let s=document.fonts.load("800 40px Terrace","AZ09").catch(()=>{}),[t,e,n,i]=await Promise.all([Dl("players.bin",.3,a=>a.arrayBuffer()),Dl("skin.webp",.12,yh),Dl("cloth.webp",.08,yh),Dl("hair.webp",.12,yh),s]),r=Pf(await If(t));ma(.08),await xh(),Zt=new El(Lf(r),{level:qe.level}),ma(.05),await xh(),ie=new Rl(ph,Py),ie.calm=Iy,await ie.build(Zt,r,{skin:e,cloth:n,hair:i},()=>(ma(.05),xh())),Zt.events.length=0,xe=new Il({canvas:ph,view:ie,game:Zt,can:()=>ae==="play"&&!bi,on:{wake:()=>Te.wake(),tap:gd,shoot:Dy,dive:Uy,pause:()=>Fl(),mute:md,live:()=>ae==="play"||ae==="replay",over:()=>ae==="over",again:dd,chip:wh}}),ph.addEventListener("webglcontextlost",a=>{a.preventDefault(),ad("The picture was interrupted.")}),ie.draw(0,1),ma(1),ae="menu",Tn("state",ae),Vt.start.disabled=!1,Vt.start.textContent="Kick off",Vt.load.hidden=!0,yr||Vt.start.focus({preventScroll:!0}),requestAnimationFrame(xd),globalThis.penalty={game:Zt,view:ie,input:xe,opt:qe,sound:Te,ready:Math.round(performance.now()),get state(){return ae}}}catch(s){console.error(s),ad(s.name==="Error"&&/WebGL/.test(s.message)?"This browser cannot draw 3D pictures.":"The ground did not load.")}}function ad(s){ae="fail",Tn("state",ae),Vt.load.hidden=!1,be("#load span").textContent=s,Vt.start.disabled=!1,Vt.start.textContent="Try again",Vt.start.onclick=()=>location.reload()}var ud=s=>{Vt.say.textContent=s},Mh=0;function od(s,t="",e="",n=1.9){Vt.call.className="",Vt.call.offsetWidth,Vt.call.innerHTML="";let i=document.createElement("b"),r=document.createElement("span");i.textContent=s,r.textContent=t,Vt.call.append(i,r),Vt.call.className="on "+e,Mh=n,ud(`${s}. ${t}`)}var xr=s=>{Vt.hint.textContent!==s&&(Vt.hint.textContent=s)};function bh(){let s=Zt.match,t=ae!=="menu"&&s.winner===null;[0,1].forEach(e=>{let n=Vt.board.children[e],i=s.kicks[e],r=Math.max(0,Math.max(s.kicks[0].length,s.kicks[1].length+(s.turn===1&&s.kicks[0].length>s.kicks[1].length?1:0),5)-5);n.classList.toggle("turn",t&&s.turn===e),n.querySelector("strong").textContent=s.score[e],n.querySelector("i").innerHTML=[0,1,2,3,4].map(a=>{let o=i[r+a];return`<u class="${o===void 0?t&&s.turn===e&&r+a===i.length?"now":"":o?"in":"out"}"></u>`}).join(""),n.setAttribute("aria-label",`${_h[e]} ${s.score[e]}, ${i.length} taken`)})}var wh=s=>{Vt.chip.setAttribute("aria-pressed",s)};function fd(s){Te.wake(),Zt.level=qe.level,Zt.events.length=0,Zt.start(s),ae="play",Tn("state",ae),bi=!1,document.activeElement?.blur&&document.activeElement.blur(),Vt.end.hidden=!0,qi=[.12,.12]}function dd(){ae==="over"&&(Zt.level=qe.level,fd(1-Zt.first))}function pd(){ae="menu",bi=!1,Tn("paused",!1),Tn("state",ae),Vt.end.hidden=!0,Zt.start(0),Zt.events.length=0,ie.dress(),ie.to("menu"),ie.cut=!0,Vt.aim.hidden=!0,ie.line(null),qi=[.1,.1]}function Fl(s=!bi){ae!=="play"&&ae!=="replay"&&!bi||(bi=s,Tn("paused",s),xe.drop(),Te.hush(s),s?be("#resume").focus({preventScroll:!0}):document.activeElement?.blur?.())}function md(){qe.sound=!qe.sound,Te.set(qe.sound),Vt.sound.setAttribute("aria-pressed",qe.sound),Ul()}function gd(){return ae==="replay"?(performance.now()>hd&&Th(),!0):ae!=="play"||bi}function Dy(s){Zt.shoot(s)&&(Vt.aim.hidden=!0,ie.line(null),xr(""))}function Uy(s,t){if(Zt.phase==="ready"){xr("Wait for the run-up");return}Zt.dive(s,t)&&xr("")}function Th(){if(ae="play",Tn("state",ae),Zt.next(),Zt.phase!=="over")return;let s=Zt.match.winner,t=Zt.result,[e,n]=Zt.match.score;ae="over",Tn("state",ae),ie.to(t.scored?"joy":"hero"),ie.cut=!0,qe.seen++,Ul(),be("#end small").textContent=Zt.match.sudden&&Zt.match.kicks[0].length>5?"Sudden death":"Full time",be("#end h2").textContent=s===0?"You win":"You lose",be("#end p").textContent=`${_h[0]} ${e} \u2013 ${n} ${_h[1]}`,Vt.end.hidden=!1,bh(),ud(`${s===0?"You win":"You lose"}, ${e} to ${n}`),Te.ctx&&Te.on&&Te.whistle(3),yr||be("#again").focus({preventScroll:!0})}var Fy=()=>Zt.mine?yr?"Drag to aim. Hold Shoot for power, slide it sideways to curve.":"Aim with the mouse. Hold for power, pull sideways to curve, let go.":yr?"Swipe the way you want to dive as the boot meets the ball.":"Click a spot to dive, or use the arrow keys, as the boot meets the ball.";function Ny(){for(let s of Zt.events){let e={...s};if(s.type==="stage"){ie.dress(),ie.to(Zt.mine?"shoot":"keep"),ie.cut=!0,xe.reset(),wh(!1),bh();let n=Zt.match,i=n.stakes,r=n.kicks[Zt.side].length;xr(r<1||!qe.seen&&r<2?Fy():""),Tn("turn",Zt.mine?"shoot":"keep");let a=i.win?Zt.mine?"Score to win":"Save it or they win":i.lose?Zt.mine?"Miss and it is over":"Save it to win":n.sudden?"Sudden death":`Kick ${r+1} of 5`;od(Zt.mine?"Your kick":"In goal",a,"soft",1.5),qi=i.win||i.lose?[.2,.2]:[.11,.11],Te.ctx&&Te.on&&Te.whistle(1)}else if(s.type==="kick")Te.play({type:"kick",v:s.speed},1),ie.shake=s.power*.5;else if(s.type==="step")Te.play({type:"step"},.9);else if(s.type==="bounce")Te.play({type:"bounce",e:{v:s.e}},.9);else if(s.type==="post")Te.play({type:"post"},1),ie.shake=1;else if(s.type==="net")Te.play({type:"net"},1);else if(s.type==="save"||s.type==="catch")Te.play({type:"save"},1),ie.shake=.7;else if(s.type==="land")Te.play({type:"body"},.8);else if(s.type==="result"){xr("");let n=s.scored===(s.side===0),i={goal:"Goal",save:"Saved",post:"Off the woodwork",wide:s.y>2.4?"Over the bar":"Wide"}[s.kind],r=ie[s.kind==="save"?"keeper":"taker"][s.kind==="save"?1-s.side:s.side].look;od(i,`${r.name}, ${Ry[s.kind==="save"?1-s.side:s.side]}`,n?"good":"bad",2.2),bh(),qi=s.scored===(s.side===0)?[.95,.05]:[.04,.8],s.kind==="wide"&&Te.play({type:"wide"},1)}else s.type==="done"&&(qe.replay?(ae="replay",Tn("state",ae),ie.mode="replay",ie.replay(),hd=performance.now()+180,xr(""),Vt.call.className=""):Th())}Zt.events.length=0}function xd(s){requestAnimationFrame(xd);let t=Math.min(.25,(s-vh)/1e3||0),e=Math.min(t,.1);if(vh=s,document.hidden)return;if(bi){ie.draw(0,1);return}if(ae==="replay")ie.re.done&&Th();else{let i=ae==="play"&&!Zt.mine&&(Zt.phase==="run"||Zt.phase==="live")?Zt.L.slow:1;xe&&xe.frame(e),ae==="menu"&&Zt.phase!=="ready"&&pd(),gr+=e*i;let r=0;for(;gr>=Gi&&r++<16&&((ae!=="menu"||Zt.t<1e3)&&Zt.step(),gr-=Gi,Ny(),ae!=="replay"););gr>Gi&&(gr=0)}pa=pa.map((i,r)=>i+(qi[r]-i)*Math.min(1,e*(qi[r]>i?5:.8))),Zt.phase==="run"&&(qi=qi.map(i=>Math.max(i,.22))),ie.crowd.mood.set(pa[0],pa[1]),Te.frame?.(pa),Mh>0&&(Mh-=e)<=0&&(Vt.call.className=""),ie.draw(e,gr/Gi);let n=xe.shooting;if(Vt.aim.hidden=!n,cd.dataset.aim!==String(n)&&Tn("aim",n),n){let i=ie.project(xe.x,xe.y);Vt.aim.style.transform=`translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px)`,Vt.ring.style.strokeDashoffset=100-xe.power*100,Vt.aim.classList.toggle("hot",xe.power>.9),Vt.aim.classList.toggle("chip",xe.chip),Vt.bend.style.transform=`scaleX(${xe.curl.toFixed(2)})`,Vt.aim.classList.toggle("charging",!!xe.charge),ie.line({x:xe.x,y:xe.y,power:xe.charge?xe.power:.6,curl:xe.curl,chip:xe.chip})}else ie.line(null);zy(t)}function zy(s){if(s>.2||(Ll++,gh+=s,Ll<50))return;let t=gh/Ll*1e3;Ll=0,gh=0,t>21&&ie.ratio>.75?++mh>1&&(ie.ratio=Math.max(.75,ie.ratio*.84),ie.r.setPixelRatio(ie.ratio),ie.size(),mh=0):mh=0}document.querySelectorAll("input[name=level]").forEach(s=>{s.checked=s.value===qe.level,s.onchange=()=>{qe.level=s.value,Ul(),document.querySelectorAll("input[name=level]").forEach(t=>{t.checked=t.value===qe.level})}});Vt.start.onclick=()=>ae==="menu"&&fd(0);be("#again").onclick=dd;be("#leave").onclick=be("#quit").onclick=()=>{Te.hush(!1),pd()};be("#pause").onclick=()=>Fl(!0);be("#resume").onclick=()=>Fl(!1);Vt.sound.onclick=()=>{Te.wake(),md()};Vt.sound.setAttribute("aria-pressed",qe.sound);var Sh=be("#replays");Sh.checked=qe.replay;Sh.onchange=()=>{qe.replay=Sh.checked,Ul()};Vt.chip.onclick=()=>{xe.chip=!xe.chip,wh(xe.chip)};Vt.kick.addEventListener("pointerdown",s=>{if(s.preventDefault(),Te.wake(),!gd()){try{Vt.kick.setPointerCapture(s.pointerId)}catch{}xe.begin("button",s.clientX)&&Vt.kick.classList.add("held")}});Vt.kick.addEventListener("pointermove",s=>{xe?.charge?.by==="button"&&xe.bend(s.clientX-xe.charge.sx)});var ky=()=>{Vt.kick.classList.remove("held"),xe?.release("button")};Vt.kick.addEventListener("pointerup",ky);Vt.kick.addEventListener("pointercancel",()=>{Vt.kick.classList.remove("held"),xe?.drop()});Vt.kick.addEventListener("contextmenu",s=>s.preventDefault());addEventListener("resize",()=>ie?.size());document.addEventListener("visibilitychange",()=>{document.hidden&&(ae==="play"||ae==="replay")?Fl(!0):document.hidden||(vh=performance.now()),document.hidden?Te.hush(!0):bi||Te.hush(!1)});Ly();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
