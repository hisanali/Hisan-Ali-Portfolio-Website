"use strict";(()=>{var Du=Object.defineProperty;var Lu=(r,t,e)=>t in r?Du(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var _c=(r,t,e)=>Lu(r,typeof t!="symbol"?t+"":t,e);var Gc=0,_l=1,Wc=2;var lr=1,Xc=2,Ln=3,Xn=0,Ke=1,pe=2,$n=0,Ri=1,Ui=2,yl=3,Ml=4,pa=5,li=100,qc=101,Yc=102,$c=103,Zc=104,jc=200,ma=201,Jc=202,Kc=203,Yr=204,rs=205,Qc=206,th=207,eh=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,ga=0,xa=1,va=2,Ci=3,_a=4,ya=5,Ma=6,Sa=7,ba=0,lh=1,ch=2,Zn=0,hh=1,uh=2,dh=3,wa=4,fh=5,ph=6,mh=7;var Sl=300,Fi=301,Ni=302,gs=303,Ea=304,cr=306,gn=1e3,oi=1001,$r=1002,nn=1003,gh=1004;var hr=1005;var Ge=1006,Ta=1007;var pi=1008;var En=1009,bl=1010,wl=1011,xs=1012,Aa=1013,mi=1014,Tn=1015,Un=1016,Ra=1017,Ca=1018,vs=1020,El=35902,Tl=35899,Al=1021,Rl=1022,He=1023,as=1026,_s=1027,Ia=1028,Pa=1029,Cl=1030,Da=1031;var La=1033,ur=33776,dr=33777,fr=33778,pr=33779,Ua=35840,Fa=35841,Na=35842,za=35843,Ba=36196,Oa=37492,ka=37496,Ha=37808,Va=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,$a=37815,Za=37816,ja=37817,Ja=37818,Ka=37819,Qa=37820,to=37821,eo=36492,no=36494,io=36495,so=36283,ro=36284,ao=36285,oo=36286;var Bs=2300,Zr=2301,Xr=2302,hl=2400,ul=2401,dl=2402;var xh=3200,lo=3201;var co=0,vh=1,jn="",Le="srgb",Ii="srgb-linear",Os="linear",ce="srgb";var Ai=7680;var fl=519,_h=512,yh=513,Mh=514,Il=515,Sh=516,bh=517,wh=518,Eh=519,pl=35044,gi=35048;var Pl="300 es",bn=2e3,ks=2001;var qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ko=Math.PI/180,jr=180/Math.PI;function mr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[r&255]+Xe[r>>8&255]+Xe[r>>16&255]+Xe[r>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function ne(r,t,e){return Math.max(t,Math.min(e,r))}function Uu(r,t){return(r%t+t)%t}function Ho(r,t,e){return(1-e)*r+e*t}function Ps(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function en(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Xt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],x=s[a+2],g=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let m=1-o,p=l*d+c*f+h*x+u*g,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),R=Math.atan2(E,p*w);m=Math.sin(m*R)/E,o=Math.sin(o*R)/E}let _=o*w;if(l=l*m+d*_,c=c*m+f*_,h=h*m+x*_,u=u*m+g*_,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],x=s[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),x=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vo=new O,yc=new xn,qt=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=i[0],m=i[3],p=i[6],w=i[1],M=i[4],_=i[7],E=i[2],R=i[5],I=i[8];return s[0]=a*g+o*w+l*E,s[3]=a*m+o*M+l*R,s[6]=a*p+o*_+l*I,s[1]=c*g+h*w+u*E,s[4]=c*m+h*M+u*R,s[7]=c*p+h*_+u*I,s[2]=d*g+f*w+x*E,s[5]=d*m+f*M+x*R,s[8]=d*p+f*_+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,x=e*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*a)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-o*e)*g,t[6]=f*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Go.makeScale(t,e)),this}rotate(t){return this.premultiply(Go.makeRotation(-t)),this}translate(t,e){return this.premultiply(Go.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Go=new qt;function Dl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function os(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Th(){let r=os("canvas");return r.style.display="block",r}var Mc={};function ls(r){r in Mc||(Mc[r]=!0,console.warn(r))}function Ah(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Sc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){let r={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ce&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?Os:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ii]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),r}var re=Fu();function Wn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Wi,Jr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wi===void 0&&(Wi=os("canvas")),Wi.width=t.width,Wi.height=t.height;let i=Wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Wi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Wn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Wo(i[a].image)):s.push(Wo(i[a]))}else s=Wo(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Wo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Jr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zu=0,Xo=new O,$e=class r extends qn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=oi,i=oi,s=Ge,a=pi,o=He,l=En,c=r.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=mr(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Sl;$e.DEFAULT_ANISOTROPY=1;var _e=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,E=(p+1)/2,R=(h+d)/4,I=(u+g)/4,U=(x+m)/4;return M>_&&M>E?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=R/n,s=I/n):_>E?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=R/i,s=U/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=I/s,i=U/s),this.set(n,i,s,e),this}let w=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-g)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kr=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new $e(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Kr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hs=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qr=class extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(s,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Er.subVectors(this.max,Ds),Xi.subVectors(t.a,Ds),qi.subVectors(t.b,Ds),Yi.subVectors(t.c,Ds),ti.subVectors(qi,Xi),ei.subVectors(Yi,qi),bi.subVectors(Xi,Yi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-bi.z,bi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,bi.z,0,-bi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-bi.y,bi.x,0];return!qo(e,Xi,qi,Yi,Er)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,Xi,qi,Yi,Er))?!1:(Tr.crossVectors(ti,ei),e=[Tr.x,Tr.y,Tr.z],qo(e,Xi,qi,Yi,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bn=[new O,new O,new O,new O,new O,new O,new O,new O],yn=new O,wr=new vn,Xi=new O,qi=new O,Yi=new O,ti=new O,ei=new O,bi=new O,Ds=new O,Er=new O,Tr=new O,wi=new O;function qo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){wi.fromArray(r,s);let o=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bu=new vn,Ls=new O,Yo=new O,wn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bu.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(Yo)),this.expandByPoint(Ls.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},On=new O,$o=new O,Ar=new O,ni=new O,Zo=new O,Rr=new O,jo=new O,Vs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$o.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),ni.copy(this.origin).sub($o);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ar),o=ni.dot(this.direction),l=-ni.dot(Ar),c=ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=s*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($o).addScaledVector(Ar,d),f}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),i=On.dot(On)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,s){Zo.subVectors(e,t),Rr.subVectors(n,t),jo.crossVectors(Zo,Rr);let a=this.direction.dot(jo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);let l=o*this.direction.dot(Rr.crossVectors(ni,Rr));if(l<0)return null;let c=o*this.direction.dot(Zo.cross(ni));if(c<0||l+c>a)return null;let h=-o*ni.dot(jo);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,x,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,x,g,m)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),s=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;e[0]=d+g*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ou,t,ku)}lookAt(t,e,n){let i=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ii.crossVectors(n,ln),ii.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ii.crossVectors(n,ln)),ii.normalize(),Cr.crossVectors(ln,ii),i[0]=ii.x,i[4]=Cr.x,i[8]=ln.x,i[1]=ii.y,i[5]=Cr.y,i[9]=ln.y,i[2]=ii.z,i[6]=Cr.z,i[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],w=n[3],M=n[7],_=n[11],E=n[15],R=i[0],I=i[4],U=i[8],y=i[12],v=i[1],b=i[5],C=i[9],A=i[13],D=i[2],N=i[6],F=i[10],k=i[14],z=i[3],q=i[7],j=i[11],rt=i[15];return s[0]=a*R+o*v+l*D+c*z,s[4]=a*I+o*b+l*N+c*q,s[8]=a*U+o*C+l*F+c*j,s[12]=a*y+o*A+l*k+c*rt,s[1]=h*R+u*v+d*D+f*z,s[5]=h*I+u*b+d*N+f*q,s[9]=h*U+u*C+d*F+f*j,s[13]=h*y+u*A+d*k+f*rt,s[2]=x*R+g*v+m*D+p*z,s[6]=x*I+g*b+m*N+p*q,s[10]=x*U+g*C+m*F+p*j,s[14]=x*y+g*A+m*k+p*rt,s[3]=w*R+M*v+_*D+E*z,s[7]=w*I+M*b+_*N+E*q,s[11]=w*U+M*C+_*F+E*j,s[15]=w*y+M*A+_*k+E*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+g*(+e*l*f-e*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],g=t[13],m=t[14],p=t[15],w=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,M=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,_=h*g*c-x*u*c+x*o*f-a*g*f-h*o*p+a*u*p,E=x*u*l-h*g*l-x*o*d+a*g*d+h*o*m-a*u*m,R=e*w+n*M+i*_+s*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=w*I,t[1]=(g*d*s-u*m*s-g*i*f+n*m*f+u*i*p-n*d*p)*I,t[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*p+n*l*p)*I,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*I,t[4]=M*I,t[5]=(h*m*s-x*d*s+x*i*f-e*m*f-h*i*p+e*d*p)*I,t[6]=(x*l*s-a*m*s-x*i*c+e*m*c+a*i*p-e*l*p)*I,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*f+e*l*f)*I,t[8]=_*I,t[9]=(x*u*s-h*g*s-x*n*f+e*g*f+h*n*p-e*u*p)*I,t[10]=(a*g*s-x*o*s+x*n*c-e*g*c-a*n*p+e*o*p)*I,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*I,t[12]=E*I,t[13]=(h*g*i-x*u*i+x*n*d-e*g*d-h*n*m+e*u*m)*I,t[14]=(x*o*i-a*g*i-x*n*l+e*g*l+a*n*m-e*o*m)*I,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,x=s*u,g=a*h,m=a*u,p=o*u,w=l*c,M=l*h,_=l*u,E=n.x,R=n.y,I=n.z;return i[0]=(1-(g+p))*E,i[1]=(f+_)*E,i[2]=(x-M)*E,i[3]=0,i[4]=(f-_)*R,i[5]=(1-(d+p))*R,i[6]=(m+w)*R,i[7]=0,i[8]=(x+M)*I,i[9]=(m-w)*I,i[10]=(1-(d+g))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=$i.set(i[0],i[1],i[2]).length(),a=$i.set(i[4],i[5],i[6]).length(),o=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Mn.copy(this);let c=1/s,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=bn,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),x,g;if(l)x=s/(a-s),g=a*s/(a-s);else if(o===bn)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ks)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),x,g;if(l)x=1/(a-s),g=a/(a-s);else if(o===bn)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===ks)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new O,Mn=new he,Ou=new O(0,0,0),ku=new O(1,1,1),ii=new O,Cr=new O,ln=new O,wc=new he,Ec=new xn,_n=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hu=0,Tc=new O,Zi=new xn,kn=new he,Ir=new O,Us=new O,Vu=new O,Gu=new xn,Ac=new O(1,0,0),Rc=new O(0,1,0),Cc=new O(0,0,1),Ic={type:"added"},Wu={type:"removed"},ji={type:"childadded",child:null},Jo={type:"childremoved",child:null},Ue=class r extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new O,e=new _n,n=new xn,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new qt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(Ac,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Tc.copy(t).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ac,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Us,Ir,this.up):kn.lookAt(Ir,Us,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(kn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new O(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new O,Hn=new O,Ko=new O,Vn=new O,Ji=new O,Ki=new O,Pc=new O,Qo=new O,tl=new O,el=new O,nl=new _e,il=new _e,sl=new _e,ai=class r{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Sn.subVectors(i,e),Hn.subVectors(n,e),Ko.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Hn),l=Sn.dot(Ko),c=Hn.dot(Hn),h=Hn.dot(Ko),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return s.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(t,e),il.fromBufferAttribute(t,n),sl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(nl,s.x),a.addScaledVector(il,s.y),a.addScaledVector(sl,s.z),a}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Hn.subVectors(t,e),Sn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;Ji.subVectors(i,n),Ki.subVectors(s,n),Qo.subVectors(t,n);let l=Ji.dot(Qo),c=Ki.dot(Qo);if(l<=0&&c<=0)return e.copy(n);tl.subVectors(t,i);let h=Ji.dot(tl),u=Ki.dot(tl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ji,a);el.subVectors(t,s);let f=Ji.dot(el),x=Ki.dot(el);if(x>=0&&f<=x)return e.copy(s);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ki,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Pc.subVectors(s,i),o=(u-h)/(u-h+(f-x)),e.copy(i).addScaledVector(Pc,o);let p=1/(m+g+d);return a=g*p,o=d*p,e.copy(n).addScaledVector(Ji,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function rl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Uu(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=rl(a,s,t+1/3),this.g=rl(a,s,t),this.b=rl(a,s,t-1/3)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e=Le){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return re.workingToColorSpace(qe.copy(this),t),Math.round(ne(qe.r*255,0,255))*65536+Math.round(ne(qe.g*255,0,255))*256+Math.round(ne(qe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(qe.copy(this),e);let n=qe.r,i=qe.g,s=qe.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Le){re.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,i=qe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Pr);let n=Ho(si.h,Pr.h,e),i=Ho(si.s,Pr.s,e),s=Ho(si.l,Pr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new zt;zt.NAMES=Rh;var Xu=0,In=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Ri,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=rs,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yr&&(n.blendSrc=this.blendSrc),this.blendDst!==rs&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ci=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gn=qu();function qu(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Yu(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=ne(r,-65504,65504),Gn.floatView[0]=r;let t=Gn.uint32View[0],e=t>>23&511;return Gn.baseTable[e]+((t&8388607)>>Gn.shiftTable[e])}function $u(r){let t=r>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[t]+(r&1023)]+Gn.exponentTable[t],Gn.floatView[0]}var Pi=class{static toHalfFloat(t){return Yu(t)}static fromHalfFloat(t){return $u(t)}},De=new O,Dr=new Xt,Zu=0,ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}};var Ws=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},ju=0,mn=new he,al=new Ue,Qi=new O,cn=new vn,Fs=new vn,ke=new O,jt=class r extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(cn.min,Fs.min),cn.expandByPoint(ke),ke.addVectors(cn.max,Fs.max),cn.expandByPoint(ke)):(cn.expandByPoint(Fs.min),cn.expandByPoint(Fs.max))}cn.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)ke.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),ke.add(Qi)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new O,l[U]=new O;let c=new O,h=new O,u=new O,d=new Xt,f=new Xt,x=new Xt,g=new O,m=new O;function p(U,y,v){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(s,U),f.fromBufferAttribute(s,y),x.fromBufferAttribute(s,v),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let b=1/(f.x*x.y-x.x*f.y);isFinite(b)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(b),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(b),o[U].add(g),o[y].add(g),o[v].add(g),l[U].add(m),l[y].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let U=0,y=w.length;U<y;++U){let v=w[U],b=v.start,C=v.count;for(let A=b,D=b+C;A<D;A+=3)p(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new O,_=new O,E=new O,R=new O;function I(U){E.fromBufferAttribute(i,U),R.copy(E);let y=o[U];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(R,y);let b=_.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,b)}for(let U=0,y=w.length;U<y;++U){let v=w[U],b=v.start,C=v.count;for(let A=b,D=b+C;A<D;A+=3)I(t.getX(A+0)),I(t.getX(A+1)),I(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dc=new he,Ei=new Vs,Lr=new wn,Lc=new O,Ur=new O,Fr=new O,Nr=new O,ol=new O,zr=new O,Uc=new O,Br=new O,Qt=class extends Ue{constructor(t=new jt,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){zr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ol.fromBufferAttribute(u,t),a?zr.addScaledVector(ol,h):zr.addScaledVector(ol.sub(e),h))}e.add(zr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Ei.copy(t.ray).recast(t.near),!(Lr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Lr,Lc)===null||Ei.origin.distanceToSquared(Lc)>(t.far-t.near)**2))&&(Dc.copy(s).invert(),Ei.copy(t.ray).applyMatrix4(Dc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,E=M;_<E;_+=3){let R=o.getX(_),I=o.getX(_+1),U=o.getX(_+2);i=Or(this,p,t,n,c,h,u,R,I,U),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let w=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);i=Or(this,a,t,n,c,h,u,w,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=w,E=M;_<E;_+=3){let R=_,I=_+1,U=_+2;i=Or(this,p,t,n,c,h,u,R,I,U),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let w=m,M=m+1,_=m+2;i=Or(this,a,t,n,c,h,u,w,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Ju(r,t,e,n,i,s,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Xn,o),l===null)return null;Br.copy(o),Br.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:r}}function Or(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Ur),r.getVertexPosition(l,Fr),r.getVertexPosition(c,Nr);let h=Ju(r,t,e,n,Ur,Fr,Nr,Uc);if(h){let u=new O;ai.getBarycoord(Uc,Ur,Fr,Nr,u),i&&(h.uv=ai.getInterpolatedAttribute(i,o,l,c,u,new Xt)),s&&(h.uv1=ai.getInterpolatedAttribute(s,o,l,c,u,new Xt)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};ai.getNormal(Ur,Fr,Nr,d.normal),h.face=d,h.barycoord=u}return h}var hs=class r extends jt{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,s,4),x("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function x(g,m,p,w,M,_,E,R,I,U,y){let v=_/I,b=E/U,C=_/2,A=E/2,D=R/2,N=I+1,F=U+1,k=0,z=0,q=new O;for(let j=0;j<F;j++){let rt=j*b-A;for(let ot=0;ot<N;ot++){let Rt=ot*v-C;q[g]=Rt*w,q[m]=rt*M,q[p]=D,c.push(q.x,q.y,q.z),q[g]=0,q[m]=0,q[p]=R>0?1:-1,h.push(q.x,q.y,q.z),u.push(ot/I),u.push(1-j/U),k+=1}}for(let j=0;j<U;j++)for(let rt=0;rt<I;rt++){let ot=d+rt+N*j,Rt=d+rt+N*(j+1),Jt=d+(rt+1)+N*(j+1),Zt=d+(rt+1)+N*j;l.push(ot,Rt,Zt),l.push(Rt,Jt,Zt),z+=6}o.addGroup(f,z,y),f+=z,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zi(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(r){let t={};for(let e=0;e<r.length;e++){let n=zi(r[e]);for(let i in n)t[i]=n[i]}return t}function Ku(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ll(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Ch={clone:zi,merge:Ze},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qs=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new O,Fc=new Xt,Nc=new Xt,Ye=class extends qs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Fc,Nc),e.subVectors(Nc,Fc)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ko*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ts=-90,es=1,ta=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ye(ts,es,t,e);i.layers=this.layers,this.add(i);let s=new Ye(ts,es,t,e);s.layers=this.layers,this.add(s);let a=new Ye(ts,es,t,e);a.layers=this.layers,this.add(a);let o=new Ye(ts,es,t,e);o.layers=this.layers,this.add(o);let l=new Ye(ts,es,t,e);l.layers=this.layers,this.add(l);let c=new Ye(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ys=class extends $e{constructor(t=[],e=Fi,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ea=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ys(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hs(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:$n});s.uniforms.tEquirect.value=e;let a=new Qt(i,s),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Ge),new ta(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},ze=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},ed={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$s=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zs=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Pn=class extends $e{constructor(t=null,e=1,n=1,i,s,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class extends ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new he,zc=new he,kr=[],Bc=new vn,nd=new he,Ns=new Qt,zs=new wn,Yn=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Bc.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Bc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),zs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ns),zc.multiplyMatrices(n,ns),Ns.matrixWorld=zc,Ns.raycast(t,kr);for(let a=0,o=kr.length;a<o;a++){let l=kr[a];l.instanceId=s,l.object=this,e.push(l)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(i*this.count),i,this.count,Ia,Tn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ll=new O,id=new O,sd=new qt,Rn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ll.subVectors(n,e).cross(id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sd.getNormalMatrix(t),i=this.coplanarPoint(ll).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new wn,rd=new Xt(.5,.5),Hr=new O,ds=class{constructor(t=new Rn,e=new Rn,n=new Rn,i=new Rn,s=new Rn,a=new Rn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],x=s[8],g=s[9],m=s[10],p=s[11],w=s[12],M=s[13],_=s[14],E=s[15];if(i[0].setComponents(c-a,f-h,p-x,E-w).normalize(),i[1].setComponents(c+a,f+h,p+x,E+w).normalize(),i[2].setComponents(c+o,f+u,p+g,E+M).normalize(),i[3].setComponents(c-o,f-u,p-g,E-M).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,p-m,E-_).normalize();else if(i[4].setComponents(c-l,f-d,p-m,E-_).normalize(),e===bn)i[5].setComponents(c+l,f+d,p+m,E+_).normalize();else if(e===ks)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){Ti.center.set(0,0,0);let e=rd.distanceTo(t.center);return Ti.radius=.7071067811865476+e,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Hr.x=i.normal.x>0?t.max.x:t.min.x,Hr.y=i.normal.y>0?t.max.y:t.min.y,Hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var na=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Oc=new he,ml=new Vs,Vr=new wn,Gr=new O,Di=class extends Ue{constructor(t=new jt,e=new na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=s,t.ray.intersectsSphere(Vr)===!1)return;Oc.copy(i).invert(),ml.copy(t.ray).applyMatrix4(Oc);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,g=f;x<g;x++){let m=c.getX(x);Gr.fromBufferAttribute(u,m),kc(Gr,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,g=f;x<g;x++)Gr.fromBufferAttribute(u,x),kc(Gr,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function kc(r,t,e,n,i,s,a){let o=ml.distanceSqToPoint(r);if(o<e){let l=new O;ml.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sn=class extends $e{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},js=class extends $e{constructor(t,e,n=mi,i,s,a,o=nn,l=nn,c,h=as,u=1){if(h!==as&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Js=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ks=class r extends jt{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+s,g=i+1,m=new O,p=new O;for(let w=0;w<=x;w++){let M=0,_=0,E=0,R=0;if(w<=n){let y=w/n,v=y*Math.PI/2;_=-h-t*Math.cos(v),E=t*Math.sin(v),R=-t*Math.cos(v),M=y*u}else if(w<=n+s){let y=(w-n)/s;_=-h+y*e,E=t,R=0,M=u+y*d}else{let y=(w-n-s)/n,v=y*Math.PI/2;_=h+t*Math.sin(v),E=t*Math.cos(v),R=t*Math.sin(v),M=u+d+y*u}let I=Math.max(0,Math.min(1,M/f)),U=0;w===0?U=.5/i:w===x&&(U=-.5/i);for(let y=0;y<=i;y++){let v=y/i,b=v*Math.PI*2,C=Math.sin(b),A=Math.cos(b);p.x=-E*A,p.y=_,p.z=E*C,o.push(p.x,p.y,p.z),m.set(-E*A,R,E*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(v+U,I)}if(w>0){let y=(w-1)*g;for(let v=0;v<i;v++){let b=y+v,C=y+v+1,A=w*g+v,D=w*g+v+1;a.push(b,C,A),a.push(C,D,A)}}}this.setIndex(a),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qs=class r extends jt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new O,h=new Xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fs=class r extends jt{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],x=0,g=[],m=n/2,p=0;w(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function w(){let _=new O,E=new O,R=0,I=(e-t)/n;for(let U=0;U<=s;U++){let y=[],v=U/s,b=v*(e-t)+t;for(let C=0;C<=i;C++){let A=C/i,D=A*l+o,N=Math.sin(D),F=Math.cos(D);E.x=b*N,E.y=-v*n+m,E.z=b*F,u.push(E.x,E.y,E.z),_.set(N,I,F).normalize(),d.push(_.x,_.y,_.z),f.push(A,1-v),y.push(x++)}g.push(y)}for(let U=0;U<i;U++)for(let y=0;y<s;y++){let v=g[y][U],b=g[y+1][U],C=g[y+1][U+1],A=g[y][U+1];(t>0||y!==0)&&(h.push(v,b,A),R+=3),(e>0||y!==s-1)&&(h.push(b,C,A),R+=3)}c.addGroup(p,R,0),p+=R}function M(_){let E=x,R=new Xt,I=new O,U=0,y=_===!0?t:e,v=_===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),x++;let b=x;for(let C=0;C<=i;C++){let D=C/i*l+o,N=Math.cos(D),F=Math.sin(D);I.x=y*F,I.y=m*v,I.z=y*N,u.push(I.x,I.y,I.z),d.push(0,v,0),R.x=N*.5+.5,R.y=F*.5*v+.5,f.push(R.x,R.y),x++}for(let C=0;C<i;C++){let A=E+C,D=b+C;_===!0?h.push(D,D+1,A):h.push(D+1,D,A),U+=3}c.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tr=class r extends fs{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rn=class r extends jt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let w=p*d-a;for(let M=0;M<c;M++){let _=M*u-s;x.push(_,-w,0),g.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let M=w+c*p,_=w+c*(p+1),E=w+1+c*(p+1),R=w+1+c*p;f.push(M,_,R),f.push(_,E,R)}this.setIndex(f),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var hi=class r extends jt{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let w=[],M=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let R=E/e;u.x=-t*Math.cos(i+R*s)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(i+R*s)*Math.sin(a+M*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(R+_,1-M),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let M=h[p][w+1],_=h[p][w],E=h[p+1][w],R=h[p+1][w+1];(p!==0||a>0)&&f.push(M,_,R),(p!==n-1||l<Math.PI)&&f.push(_,E,R)}this.setIndex(f),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ue=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ui=class extends In{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ps=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ia=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ad(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Li=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sa=class extends Li{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ul:s=t,o=2*e-n;break;case dl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:a=t,l=2*n-e;break;case dl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,w=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,M=(-1-f)*m+(1.5+f)*g+.5*x,_=f*m-f*g;for(let E=0;E!==o;++E)s[E]=p*a[h+E]+w*a[c+E]+M*a[l+E]+_*a[u+E];return s}},ra=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},aa=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case Zr:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&ad(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xr,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Zr;var di=class extends hn{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=Bs;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};oa.prototype.ValueTypeName="color";var la=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};la.prototype.ValueTypeName="number";var ca=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(s,0,a,c-o,a,c,l);return s}},er=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends hn{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Bs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};ha.prototype.ValueTypeName="vector";var qr={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},ua=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ih=new ua,ms=class{constructor(t){this.manager=t!==void 0?t:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=new WeakMap,da=class extends ms{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=qr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=is.get(a);u===void 0&&(u=[],is.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=os("img");function l(){h(),e&&e(this);let u=is.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}is.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),qr.remove(`image:${t}`);let d=is.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}is.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qr.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var nr=class extends ms{constructor(t){super(t)}load(t,e,n,i){let s=new $e,a=new da(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},ir=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},sr=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cl=new he,Hc=new O,Vc=new O,gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rr=class extends qs{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xl=class extends gl{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var or=class extends jt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var fa=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ul="\\[\\]\\.:\\/",od=new RegExp("["+Ul+"]","g"),Fl="[^"+Ul+"]",ld="[^"+Ul.replace("\\.","")+"]",cd=/((?:WC+[\/:])*)/.source.replace("WC",Fl),hd=/(WCOD+)?/.source.replace("WCOD",ld),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),fd=new RegExp("^"+cd+hd+ud+dd+"$"),pd=["material","materials","bones","map"],vl=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(od,"")}static parseTrackName(t){let e=fd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);pd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=vl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d0=new Float32Array(1);function Nl(r,t,e,n){let i=md(n);switch(e){case Al:return r*t;case Ia:return r*t/i.components*i.byteLength;case Pa:return r*t/i.components*i.byteLength;case Cl:return r*t*2/i.components*i.byteLength;case Da:return r*t*2/i.components*i.byteLength;case Rl:return r*t*3/i.components*i.byteLength;case He:return r*t*4/i.components*i.byteLength;case La:return r*t*4/i.components*i.byteLength;case ur:case dr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fa:case za:return Math.max(r,16)*Math.max(t,8)/4;case Ua:case Na:return Math.max(r,8)*Math.max(t,8)/2;case Ba:case Oa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case eo:case no:case io:return Math.ceil(r/4)*Math.ceil(t/4)*16;case so:case ro:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ao:case oo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function md(r){switch(r){case En:case bl:return{byteLength:1,components:1};case xs:case wl:case Un:return{byteLength:2,components:1};case Ra:case Ca:return{byteLength:2,components:4};case mi:case Aa:case Tn:return{byteLength:4,components:1};case El:case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tu(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Sd(r){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let g=u[f];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qd=`#define PI 3.141592653589793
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
} // validated`,Yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,Sf=`struct PhysicalMaterial {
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
}`,bf=`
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lf=`#if defined( USE_POINTS_UV )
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
#endif`,Uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Hp=`#define MATCAP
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
}`,Vp=`#define MATCAP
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
}`,Gp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,jp=`#define TOON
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
}`,Jp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,tm=`uniform vec3 color;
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
}`,em=`uniform float rotation;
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
}`,nm=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:bd,alphahash_pars_fragment:wd,alphamap_fragment:Ed,alphamap_pars_fragment:Td,alphatest_fragment:Ad,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Id,batching_pars_vertex:Pd,batching_vertex:Dd,begin_vertex:Ld,beginnormal_vertex:Ud,bsdfs:Fd,iridescence_fragment:Nd,bumpmap_pars_fragment:zd,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:kd,clipping_planes_vertex:Hd,color_fragment:Vd,color_pars_fragment:Gd,color_pars_vertex:Wd,color_vertex:Xd,common:qd,cube_uv_reflection_fragment:Yd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Zd,displacementmap_vertex:jd,emissivemap_fragment:Jd,emissivemap_pars_fragment:Kd,colorspace_fragment:Qd,colorspace_pars_fragment:tf,envmap_fragment:ef,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:xf,lights_toon_pars_fragment:vf,lights_phong_fragment:_f,lights_phong_pars_fragment:yf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:bf,lights_fragment_maps:wf,lights_fragment_end:Ef,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Af,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Cf,map_fragment:If,map_pars_fragment:Pf,map_particle_fragment:Df,map_particle_pars_fragment:Lf,metalnessmap_fragment:Uf,metalnessmap_pars_fragment:Ff,morphinstance_vertex:Nf,morphcolor_vertex:zf,morphnormal_vertex:Bf,morphtarget_pars_vertex:Of,morphtarget_vertex:kf,normal_fragment_begin:Hf,normal_fragment_maps:Vf,normal_pars_fragment:Gf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:jf,opaque_fragment:Jf,packing:Kf,premultiplied_alpha_fragment:Qf,project_vertex:tp,dithering_fragment:ep,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:sp,shadowmap_pars_fragment:rp,shadowmap_pars_vertex:ap,shadowmap_vertex:op,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:hp,skinning_vertex:up,skinnormal_vertex:dp,specularmap_fragment:fp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:xp,transmission_pars_fragment:vp,uv_pars_fragment:_p,uv_pars_vertex:yp,uv_vertex:Mp,worldpos_vertex:Sp,background_vert:bp,background_frag:wp,backgroundCube_vert:Ep,backgroundCube_frag:Tp,cube_vert:Ap,cube_frag:Rp,depth_vert:Cp,depth_frag:Ip,distanceRGBA_vert:Pp,distanceRGBA_frag:Dp,equirect_vert:Lp,equirect_frag:Up,linedashed_vert:Fp,linedashed_frag:Np,meshbasic_vert:zp,meshbasic_frag:Bp,meshlambert_vert:Op,meshlambert_frag:kp,meshmatcap_vert:Hp,meshmatcap_frag:Vp,meshnormal_vert:Gp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:qp,meshphysical_vert:Yp,meshphysical_frag:$p,meshtoon_vert:Zp,meshtoon_frag:jp,points_vert:Jp,points_frag:Kp,shadow_vert:Qp,shadow_frag:tm,sprite_vert:em,sprite_frag:nm},lt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Fn={basic:{uniforms:Ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ze([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ze([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ze([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ze([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ze([lt.points,lt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ze([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ze([lt.common,lt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ze([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ze([lt.sprite,lt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ze([lt.common,lt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ze([lt.lights,lt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Fn.physical={uniforms:Ze([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ho={r:0,b:0,g:0},Bi=new _n,im=new he;function sm(r,t,e,n,i,s,a){let o=new zt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function g(M){let _=!1,E=x(M);E===null?p(o,l):E&&E.isColor&&(p(E,1),_=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,_){let E=x(_);E&&(E.isCubeTexture||E.mapping===cr)?(h===void 0&&(h=new Qt(new hs(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:zi(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bi.copy(_.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(Bi)),h.material.toneMapped=re.getTransfer(E.colorSpace)!==ce,(u!==E||d!==E.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Qt(new rn(2,2),new We({name:"BackgroundMaterial",uniforms:zi(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(E.colorSpace)!==ce,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(ho,Ll(r)),n.buffers.color.setClear(ho.r,ho.g,ho.b,_,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:g,addToRenderList:m,dispose:w}}function rm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(v,b,C,A,D){let N=!1,F=u(A,C,b);s!==F&&(s=F,c(s.object)),N=f(v,A,C,D),N&&x(v,A,C,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,_(v,b,C,A),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return r.createVertexArray()}function c(v){return r.bindVertexArray(v)}function h(v){return r.deleteVertexArray(v)}function u(v,b,C){let A=C.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let N=D[b.id];N===void 0&&(N={},D[b.id]=N);let F=N[A];return F===void 0&&(F=d(l()),N[A]=F),F}function d(v){let b=[],C=[],A=[];for(let D=0;D<e;D++)b[D]=0,C[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:C,attributeDivisors:A,object:v,attributes:{},index:null}}function f(v,b,C,A){let D=s.attributes,N=b.attributes,F=0,k=C.getAttributes();for(let z in k)if(k[z].location>=0){let j=D[z],rt=N[z];if(rt===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),j===void 0||j.attribute!==rt||rt&&j.data!==rt.data)return!0;F++}return s.attributesNum!==F||s.index!==A}function x(v,b,C,A){let D={},N=b.attributes,F=0,k=C.getAttributes();for(let z in k)if(k[z].location>=0){let j=N[z];j===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(j=v.instanceColor));let rt={};rt.attribute=j,j&&j.data&&(rt.data=j.data),D[z]=rt,F++}s.attributes=D,s.attributesNum=F,s.index=A}function g(){let v=s.newAttributes;for(let b=0,C=v.length;b<C;b++)v[b]=0}function m(v){p(v,0)}function p(v,b){let C=s.newAttributes,A=s.enabledAttributes,D=s.attributeDivisors;C[v]=1,A[v]===0&&(r.enableVertexAttribArray(v),A[v]=1),D[v]!==b&&(r.vertexAttribDivisor(v,b),D[v]=b)}function w(){let v=s.newAttributes,b=s.enabledAttributes;for(let C=0,A=b.length;C<A;C++)b[C]!==v[C]&&(r.disableVertexAttribArray(C),b[C]=0)}function M(v,b,C,A,D,N,F){F===!0?r.vertexAttribIPointer(v,b,C,D,N):r.vertexAttribPointer(v,b,C,A,D,N)}function _(v,b,C,A){g();let D=A.attributes,N=C.getAttributes(),F=b.defaultAttributeValues;for(let k in N){let z=N[k];if(z.location>=0){let q=D[k];if(q===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(q=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(q=v.instanceColor)),q!==void 0){let j=q.normalized,rt=q.itemSize,ot=t.get(q);if(ot===void 0)continue;let Rt=ot.buffer,Jt=ot.type,Zt=ot.bytesPerElement,Z=Jt===r.INT||Jt===r.UNSIGNED_INT||q.gpuType===Aa;if(q.isInterleavedBufferAttribute){let K=q.data,pt=K.stride,Dt=q.offset;if(K.isInstancedInterleavedBuffer){for(let bt=0;bt<z.locationSize;bt++)p(z.location+bt,K.meshPerAttribute);v.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let bt=0;bt<z.locationSize;bt++)m(z.location+bt);r.bindBuffer(r.ARRAY_BUFFER,Rt);for(let bt=0;bt<z.locationSize;bt++)M(z.location+bt,rt/z.locationSize,Jt,j,pt*Zt,(Dt+rt/z.locationSize*bt)*Zt,Z)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)p(z.location+K,q.meshPerAttribute);v.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);r.bindBuffer(r.ARRAY_BUFFER,Rt);for(let K=0;K<z.locationSize;K++)M(z.location+K,rt/z.locationSize,Jt,j,rt*Zt,rt/z.locationSize*K*Zt,Z)}}else if(F!==void 0){let j=F[k];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(z.location,j);break;case 3:r.vertexAttrib3fv(z.location,j);break;case 4:r.vertexAttrib4fv(z.location,j);break;default:r.vertexAttrib1fv(z.location,j)}}}}w()}function E(){U();for(let v in n){let b=n[v];for(let C in b){let A=b[C];for(let D in A)h(A[D].object),delete A[D];delete b[C]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;let b=n[v.id];for(let C in b){let A=b[C];for(let D in A)h(A[D].object),delete A[D];delete b[C]}delete n[v.id]}function I(v){for(let b in n){let C=n[b];if(C[v.id]===void 0)continue;let A=C[v.id];for(let D in A)h(A[D].object),delete A[D];delete C[v.id]}}function U(){y(),a=!0,s!==i&&(s=i,c(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:m,disableUnusedAttributes:w}}function am(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function om(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(I){return!(I!==He&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let U=I===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==En&&n.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Tn&&!U)}function l(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:R}}function lm(r){let t=this,e=null,n=0,i=!1,s=!1,a=new Rn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||x===null||x.length===0||s&&!m)s?h(null):c();else{let w=s?0:n,M=w*4,_=p.clippingState||null;l.value=_,_=h(x,d,M,f);for(let E=0;E!==M;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==g;++M,_+=4)a.copy(u[M]).applyMatrix4(w,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function cm(r){let t=new WeakMap;function e(a,o){return o===gs?a.mapping=Fi:o===Ea&&(a.mapping=Ni),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===gs||o===Ea)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ea(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Ms=4,Ph=[.125,.215,.35,.446,.526,.582],Hi=20,zl=new rr,Dh=new zt,Bl=null,Ol=0,kl=0,Hl=!1,ki=(1+Math.sqrt(5))/2,ys=1/ki,Lh=[new O(-ki,ys,0),new O(ki,ys,0),new O(-ys,0,ki),new O(ys,0,ki),new O(0,ki,-ys),new O(0,ki,ys),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],hm=new O,bs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=hm}=s;Bl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bl,Ol,kl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fi||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bl=this._renderer.getRenderTarget(),Ol=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Un,format:He,colorSpace:Ii,depthBuffer:!1},i=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(s)),this._blurMaterial=dm(s,t,e)}return i}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,zl)}_sceneToCubeUV(t,e,n,i,s){let l=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Dh),u.toneMapping=Zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new ci({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),m=new Qt(new hs,g),p=!1,w=t.background;w?w.isColor&&(g.color.copy(w),t.background=null,p=!0):(g.color.copy(Dh),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));let E=this._cubeSize;uo(i,_*E,M>2?E:0,E,E),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Fi||t.mapping===Ni;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;uo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Lh[(i-s-1)%Lh.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Qt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):Hi;m>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);let p=[],w=0;for(let I=0;I<Hi;++I){let U=I/g,y=Math.exp(-U*U/2);p.push(y),I===0?w+=y:I<m&&(w+=2*y)}for(let I=0;I<p.length;I++)p[I]=p[I]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-n;let _=this._sizeLods[i],E=3*_*(i>M-Ms?i-M+Ms:0),R=4*(this._cubeSize-_);uo(e,E,R,3*_,2*_),l.setRenderTarget(e),l.render(u,zl)}};function um(r){let t=[],e=[],n=[],i=r,s=r-Ms+1+Ph.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Ms?l=Ph[a-r+Ms-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,w=new Float32Array(g*x*f),M=new Float32Array(m*x*f),_=new Float32Array(p*x*f);for(let R=0;R<f;R++){let I=R%3*2/3-1,U=R>2?0:-1,y=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];w.set(y,g*x*R),M.set(d,m*x*R);let v=[R,R,R,R,R,R];_.set(v,p*x*R)}let E=new jt;E.setAttribute("position",new ie(w,g)),E.setAttribute("uv",new ie(M,m)),E.setAttribute("faceIndex",new ie(_,p)),t.push(E),i>Ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(r,t,e){let n=new Cn(r,t,e);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uo(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function dm(r,t,e){let n=new Float32Array(Hi),i=new O(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Fh(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Nh(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function fm(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===gs||l===Ea,h=l===Fi||l===Ni;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new bs(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new bs(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pm(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mm(r,t,e,n){let i={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let w=f.array;g=f.version;for(let M=0,_=w.length;M<_;M+=3){let E=w[M+0],R=w[M+1],I=w[M+2];d.push(E,R,R,I,I,E)}}else if(x!==void 0){let w=x.array;g=x.version;for(let M=0,_=w.length/3-1;M<_;M+=3){let E=M+0,R=M+1,I=M+2;d.push(E,R,R,I,I,E)}}else return;let m=new(Dl(d)?Xs:Ws)(d,1);m.version=g;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gm(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function c(d,f,x){x!==0&&(r.drawElementsInstanced(n,f,s,d*a,x),e.update(f,n,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,n,1)}function u(d,f,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,x);let p=0;for(let w=0;w<x;w++)p+=f[w]*g[w];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function vm(r,t,e){let n=new WeakMap,i=new _e;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let y=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;f===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*E*4*u),I=new Hs(R,_,E,u);I.type=Tn,I.needsUpdate=!0;let U=M*4;for(let v=0;v<u;v++){let b=m[v],C=p[v],A=w[v],D=_*E*4*v;for(let N=0;N<b.count;N++){let F=N*U;f===!0&&(i.fromBufferAttribute(b,N),R[D+F+0]=i.x,R[D+F+1]=i.y,R[D+F+2]=i.z,R[D+F+3]=0),x===!0&&(i.fromBufferAttribute(C,N),R[D+F+4]=i.x,R[D+F+5]=i.y,R[D+F+6]=i.z,R[D+F+7]=0),g===!0&&(i.fromBufferAttribute(A,N),R[D+F+8]=i.x,R[D+F+9]=i.y,R[D+F+10]=i.z,R[D+F+11]=A.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new Xt(_,E)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function _m(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var eu=new $e,zh=new js(1,1),nu=new Hs,iu=new Qr,su=new Ys,Bh=[],Oh=[],kh=new Float32Array(16),Hh=new Float32Array(9),Vh=new Float32Array(4);function ws(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Bh[i];if(s===void 0&&(s=new Float32Array(i),Bh[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Be(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Oe(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function mo(r,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function ym(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Mm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2fv(this.addr,t),Oe(e,t)}}function Sm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;r.uniform3fv(this.addr,t),Oe(e,t)}}function bm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4fv(this.addr,t),Oe(e,t)}}function wm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;Vh.set(n),r.uniformMatrix2fv(this.addr,!1,Vh),Oe(e,n)}}function Em(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;Hh.set(n),r.uniformMatrix3fv(this.addr,!1,Hh),Oe(e,n)}}function Tm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;kh.set(n),r.uniformMatrix4fv(this.addr,!1,kh),Oe(e,n)}}function Am(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Rm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2iv(this.addr,t),Oe(e,t)}}function Cm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;r.uniform3iv(this.addr,t),Oe(e,t)}}function Im(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4iv(this.addr,t),Oe(e,t)}}function Pm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Dm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;r.uniform2uiv(this.addr,t),Oe(e,t)}}function Lm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;r.uniform3uiv(this.addr,t),Oe(e,t)}}function Um(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;r.uniform4uiv(this.addr,t),Oe(e,t)}}function Fm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(zh.compareFunction=Il,s=zh):s=eu,e.setTexture2D(t||s,i)}function Nm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||iu,i)}function zm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||su,i)}function Bm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||nu,i)}function Om(r){switch(r){case 5126:return ym;case 35664:return Mm;case 35665:return Sm;case 35666:return bm;case 35674:return wm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Dm;case 36295:return Lm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Bm}}function km(r,t){r.uniform1fv(this.addr,t)}function Hm(r,t){let e=ws(t,this.size,2);r.uniform2fv(this.addr,e)}function Vm(r,t){let e=ws(t,this.size,3);r.uniform3fv(this.addr,e)}function Gm(r,t){let e=ws(t,this.size,4);r.uniform4fv(this.addr,e)}function Wm(r,t){let e=ws(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Xm(r,t){let e=ws(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function qm(r,t){let e=ws(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Ym(r,t){r.uniform1iv(this.addr,t)}function $m(r,t){r.uniform2iv(this.addr,t)}function Zm(r,t){r.uniform3iv(this.addr,t)}function jm(r,t){r.uniform4iv(this.addr,t)}function Jm(r,t){r.uniform1uiv(this.addr,t)}function Km(r,t){r.uniform2uiv(this.addr,t)}function Qm(r,t){r.uniform3uiv(this.addr,t)}function tg(r,t){r.uniform4uiv(this.addr,t)}function eg(r,t,e){let n=this.cache,i=t.length,s=mo(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||eu,s[a])}function ng(r,t,e){let n=this.cache,i=t.length,s=mo(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||iu,s[a])}function ig(r,t,e){let n=this.cache,i=t.length,s=mo(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||su,s[a])}function sg(r,t,e){let n=this.cache,i=t.length,s=mo(e,i);Be(n,s)||(r.uniform1iv(this.addr,s),Oe(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||nu,s[a])}function rg(r){switch(r){case 5126:return km;case 35664:return Hm;case 35665:return Vm;case 35666:return Gm;case 35674:return Wm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return $m;case 35668:case 35672:return Zm;case 35669:case 35673:return jm;case 5125:return Jm;case 36294:return Km;case 36295:return Qm;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Om(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},Xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Gh(r,t){r.seq.push(t),r.map[t.id]=t}function ag(r,t,e){let n=r.name,i=n.length;for(Vl.lastIndex=0;;){let s=Vl.exec(n),a=Vl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gh(e,c===void 0?new Gl(o,r,t):new Wl(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Xl(o),Gh(e,u)),e=u}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);ag(s,a,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Wh(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var og=37297,lg=0;function cg(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xh=new qt;function hg(r){re._getMatrix(Xh,re.workingColorSpace,r);let t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(r)){case Os:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function qh(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+cg(r.getShaderSource(t),o)}else return s}function ug(r,t){let e=hg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dg(r,t){let e;switch(t){case hh:e="Linear";break;case uh:e="Reinhard";break;case dh:e="Cineon";break;case wa:e="ACESFilmic";break;case ph:e="AgX";break;case mh:e="Neutral";break;case fh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fo=new O;function fg(){re.getLuminanceCoefficients(fo);let r=fo.x.toFixed(4),t=fo.y.toFixed(4),e=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function mg(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gg(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function gr(r){return r!==""}function Yh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $h(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(r){return r.replace(xg,_g)}var vg=new Map;function _g(r,t){let e=Yt[t];if(e===void 0){let n=vg.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ql(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(r){return r.replace(yg,Mg)}function Mg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jh(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Sg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===lr?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Xc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Fi:case Ni:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wg(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ni&&(t="ENVMAP_MODE_REFRACTION"),t}function Eg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case ba:t="ENVMAP_BLENDING_MULTIPLY";break;case lh:t="ENVMAP_BLENDING_MIX";break;case ch:t="ENVMAP_BLENDING_ADD";break}return t}function Tg(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ag(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sg(e),c=bg(e),h=wg(e),u=Eg(e),d=Tg(e),f=pg(e),x=mg(s),g=i.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),a=ql(a),a=Yh(a,e),a=$h(a,e),o=ql(o),o=Yh(o,e),o=$h(o,e),a=Zh(a),o=Zh(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+m+a,_=w+p+o,E=Wh(i,i.VERTEX_SHADER,M),R=Wh(i,i.FRAGMENT_SHADER,_);i.attachShader(g,E),i.attachShader(g,R),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function I(b){if(r.debug.checkShaderErrors){let C=i.getProgramInfoLog(g)||"",A=i.getShaderInfoLog(E)||"",D=i.getShaderInfoLog(R)||"",N=C.trim(),F=A.trim(),k=D.trim(),z=!0,q=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,E,R);else{let j=qh(i,E,"vertex"),rt=qh(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+j+`
`+rt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||k==="")&&(q=!1);q&&(b.diagnostics={runnable:z,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(E),i.deleteShader(R),U=new Ss(i,g),y=gg(i,g)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,og)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=R,this}var Rg=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $l(t),e.set(t,n)),n}},$l=class{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}};function Cg(r,t,e,n,i,s,a){let o=new Gs,l=new Yl,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,b,C,A){let D=C.fog,N=A.geometry,F=y.isMeshStandardMaterial?C.environment:null,k=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),z=k&&k.mapping===cr?k.image.height:null,q=x[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,rt=j!==void 0?j.length:0,ot=0;N.morphAttributes.position!==void 0&&(ot=1),N.morphAttributes.normal!==void 0&&(ot=2),N.morphAttributes.color!==void 0&&(ot=3);let Rt,Jt,Zt,Z;if(q){let le=Fn[q];Rt=le.vertexShader,Jt=le.fragmentShader}else Rt=y.vertexShader,Jt=y.fragmentShader,l.update(y),Zt=l.getVertexShaderID(y),Z=l.getFragmentShaderID(y);let K=r.getRenderTarget(),pt=r.state.buffers.depth.getReversed(),Dt=A.isInstancedMesh===!0,bt=A.isBatchedMesh===!0,kt=!!y.map,Pe=!!y.matcap,L=!!k,Ht=!!y.aoMap,It=!!y.lightMap,wt=!!y.bumpMap,vt=!!y.normalMap,Kt=!!y.displacementMap,gt=!!y.emissiveMap,Ot=!!y.metalnessMap,be=!!y.roughnessMap,we=y.anisotropy>0,P=y.clearcoat>0,S=y.dispersion>0,G=y.iridescence>0,$=y.sheen>0,Q=y.transmission>0,Y=we&&!!y.anisotropyMap,Ct=P&&!!y.clearcoatMap,st=P&&!!y.clearcoatNormalMap,Et=P&&!!y.clearcoatRoughnessMap,Tt=G&&!!y.iridescenceMap,nt=G&&!!y.iridescenceThicknessMap,dt=$&&!!y.sheenColorMap,Nt=$&&!!y.sheenRoughnessMap,At=!!y.specularMap,ct=!!y.specularColorMap,$t=!!y.specularIntensityMap,B=Q&&!!y.transmissionMap,it=Q&&!!y.thicknessMap,at=!!y.gradientMap,_t=!!y.alphaMap,tt=y.alphaTest>0,J=!!y.alphaHash,Mt=!!y.extensions,Gt=Zn;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Gt=r.toneMapping);let ve={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:Rt,fragmentShader:Jt,defines:y.defines,customVertexShaderID:Zt,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:bt,batchingColor:bt&&A._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&A.instanceColor!==null,instancingMorph:Dt&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ii,alphaToCoverage:!!y.alphaToCoverage,map:kt,matcap:Pe,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:z,aoMap:Ht,lightMap:It,bumpMap:wt,normalMap:vt,displacementMap:d&&Kt,emissiveMap:gt,normalMapObjectSpace:vt&&y.normalMapType===vh,normalMapTangentSpace:vt&&y.normalMapType===co,metalnessMap:Ot,roughnessMap:be,anisotropy:we,anisotropyMap:Y,clearcoat:P,clearcoatMap:Ct,clearcoatNormalMap:st,clearcoatRoughnessMap:Et,dispersion:S,iridescence:G,iridescenceMap:Tt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:dt,sheenRoughnessMap:Nt,specularMap:At,specularColorMap:ct,specularIntensityMap:$t,transmission:Q,transmissionMap:B,thicknessMap:it,gradientMap:at,opaque:y.transparent===!1&&y.blending===Ri&&y.alphaToCoverage===!1,alphaMap:_t,alphaTest:tt,alphaHash:J,combine:y.combine,mapUv:kt&&g(y.map.channel),aoMapUv:Ht&&g(y.aoMap.channel),lightMapUv:It&&g(y.lightMap.channel),bumpMapUv:wt&&g(y.bumpMap.channel),normalMapUv:vt&&g(y.normalMap.channel),displacementMapUv:Kt&&g(y.displacementMap.channel),emissiveMapUv:gt&&g(y.emissiveMap.channel),metalnessMapUv:Ot&&g(y.metalnessMap.channel),roughnessMapUv:be&&g(y.roughnessMap.channel),anisotropyMapUv:Y&&g(y.anisotropyMap.channel),clearcoatMapUv:Ct&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(y.sheenRoughnessMap.channel),specularMapUv:At&&g(y.specularMap.channel),specularColorMapUv:ct&&g(y.specularColorMap.channel),specularIntensityMapUv:$t&&g(y.specularIntensityMap.channel),transmissionMapUv:B&&g(y.transmissionMap.channel),thicknessMapUv:it&&g(y.thicknessMap.channel),alphaMapUv:_t&&g(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(vt||we),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(kt||_t),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:A.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ot,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&b.length>0,shadowMapType:r.shadowMap.type,toneMapping:Gt,decodeVideoTexture:kt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===ce,decodeVideoTextureEmissive:gt&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pe,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Mt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&y.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let b in y.defines)v.push(b),v.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(w(v,y),M(v,y),v.push(r.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function w(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){let v=x[y.type],b;if(v){let C=Fn[v];b=Ch.clone(C.uniforms)}else b=y.uniforms;return b}function E(y,v){let b;for(let C=0,A=h.length;C<A;C++){let D=h[C];if(D.cacheKey===v){b=D,++b.usedTimes;break}}return b===void 0&&(b=new Ag(r,v,y,s),h.push(b)),b}function R(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function I(y){l.remove(y)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:U}}function Ig(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Pg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Jh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Kh(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,x,g,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function o(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Pg),n.length>1&&n.sort(d||Jh),i.length>1&&i.sort(d||Jh)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Dg(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new Kh,r.set(n,[a])):i>=s.length?(a=new Kh,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Lg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new zt};break;case"SpotLight":e={position:new O,direction:new O,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new O,halfWidth:new O,halfHeight:new O};break}return r[t.id]=e,e}}}function Ug(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Fg=0;function Ng(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function zg(r){let t=new Lg,e=Ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,s=new he,a=new he;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,w=0,M=0,_=0,E=0,R=0,I=0;c.sort(Ng);for(let y=0,v=c.length;y<v;y++){let b=c[y],C=b.color,A=b.intensity,D=b.distance,N=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=C.r*A,u+=C.g*A,d+=C.b*A;else if(b.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(b.sh.coefficients[F],A);I++}else if(b.isDirectionalLight){let F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let k=b.shadow,z=e.get(b);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=b.shadow.matrix,w++}n.directional[f]=F,f++}else if(b.isSpotLight){let F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(C).multiplyScalar(A),F.distance=D,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,n.spot[g]=F;let k=b.shadow;if(b.map&&(n.spotLightMap[E]=b.map,E++,k.updateMatrices(b),b.castShadow&&R++),n.spotLightMatrix[g]=k.matrix,b.castShadow){let z=e.get(b);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=N,_++}g++}else if(b.isRectAreaLight){let F=t.get(b);F.color.copy(C).multiplyScalar(A),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=F,m++}else if(b.isPointLight){let F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){let k=b.shadow,z=e.get(b);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[x]=z,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=b.shadow.matrix,M++}n.point[x]=F,x++}else if(b.isHemisphereLight){let F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(A),F.groundColor.copy(b.groundColor).multiplyScalar(A),n.hemi[p]=F,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==x||U.spotLength!==g||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==w||U.numPointShadows!==M||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,U.directionalLength=f,U.pointLength=x,U.spotLength=g,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=w,U.numPointShadows=M,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=I,n.version=Fg++)}function l(c,h){let u=0,d=0,f=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let M=c[p];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Qh(r){let t=new zg(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Bg(r){let t=new WeakMap;function e(i,s=0){let a=t.get(i),o;return a===void 0?(o=new Qh(r),t.set(i,[o])):s>=a.length?(o=new Qh(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Hg(r,t,e){let n=new ds,i=new Xt,s=new Xt,a=new _e,o=new ps({depthPacking:lo}),l=new ia,c={},h=e.maxTextureSize,u={[Xn]:Ke,[Ke]:Xn,[pe]:pe},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Og,fragmentShader:kg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new jt;x.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qt(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let p=this.type;this.render=function(R,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let y=r.getRenderTarget(),v=r.getActiveCubeFace(),b=r.getActiveMipmapLevel(),C=r.state;C.setBlending($n),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let A=p!==Ln&&this.type===Ln,D=p===Ln&&this.type!==Ln;for(let N=0,F=R.length;N<F;N++){let k=R[N],z=k.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let q=z.getFrameExtents();if(i.multiply(q),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/q.x),i.x=s.x*q.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/q.y),i.y=s.y*q.y,z.mapSize.y=s.y)),z.map===null||A===!0||D===!0){let rt=this.type!==Ln?{minFilter:nn,magFilter:nn}:{};z.map!==null&&z.map.dispose(),z.map=new Cn(i.x,i.y,rt),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();let j=z.getViewportCount();for(let rt=0;rt<j;rt++){let ot=z.getViewport(rt);a.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),C.viewport(a),z.updateMatrices(k,rt),n=z.getFrustum(),_(I,U,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===Ln&&w(z,U),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(y,v,b)};function w(R,I){let U=t.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Cn(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(I,null,U,d,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(I,null,U,f,g,null)}function M(R,I,U,y){let v=null,b=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)v=b;else if(v=U.isPointLight===!0?l:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=v.uuid,A=I.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let N=D[A];N===void 0&&(N=v.clone(),D[A]=N,I.addEventListener("dispose",E)),v=N}if(v.visible=I.visible,v.wireframe=I.wireframe,y===Ln?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let C=r.properties.get(v);C.light=U}return v}function _(R,I,U,y,v){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===Ln)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let A=t.update(R),D=R.material;if(Array.isArray(D)){let N=A.groups;for(let F=0,k=N.length;F<k;F++){let z=N[F],q=D[z.materialIndex];if(q&&q.visible){let j=M(R,q,y,v);R.onBeforeShadow(r,R,I,U,A,j,z),r.renderBufferDirect(U,null,A,j,R,z),R.onAfterShadow(r,R,I,U,A,j,z)}}}else if(D.visible){let N=M(R,D,y,v);R.onBeforeShadow(r,R,I,U,A,N,null),r.renderBufferDirect(U,null,A,N,R,null),R.onAfterShadow(r,R,I,U,A,N,null)}}let C=R.children;for(let A=0,D=C.length;A<D;A++)_(C[A],I,U,y,v)}function E(R){R.target.removeEventListener("dispose",E);for(let U in c){let y=c[U],v=R.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var Vg={[ga]:xa,[va]:Ma,[_a]:Sa,[Ci]:ya,[xa]:ga,[Ma]:va,[Sa]:_a,[ya]:Ci};function Gg(r,t){function e(){let B=!1,it=new _e,at=null,_t=new _e(0,0,0,0);return{setMask:function(tt){at!==tt&&!B&&(r.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){B=tt},setClear:function(tt,J,Mt,Gt,ve){ve===!0&&(tt*=Gt,J*=Gt,Mt*=Gt),it.set(tt,J,Mt,Gt),_t.equals(it)===!1&&(r.clearColor(tt,J,Mt,Gt),_t.copy(it))},reset:function(){B=!1,at=null,_t.set(-1,0,0,0)}}}function n(){let B=!1,it=!1,at=null,_t=null,tt=null;return{setReversed:function(J){if(it!==J){let Mt=t.get("EXT_clip_control");J?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),it=J;let Gt=tt;tt=null,this.setClear(Gt)}},getReversed:function(){return it},setTest:function(J){J?K(r.DEPTH_TEST):pt(r.DEPTH_TEST)},setMask:function(J){at!==J&&!B&&(r.depthMask(J),at=J)},setFunc:function(J){if(it&&(J=Vg[J]),_t!==J){switch(J){case ga:r.depthFunc(r.NEVER);break;case xa:r.depthFunc(r.ALWAYS);break;case va:r.depthFunc(r.LESS);break;case Ci:r.depthFunc(r.LEQUAL);break;case _a:r.depthFunc(r.EQUAL);break;case ya:r.depthFunc(r.GEQUAL);break;case Ma:r.depthFunc(r.GREATER);break;case Sa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_t=J}},setLocked:function(J){B=J},setClear:function(J){tt!==J&&(it&&(J=1-J),r.clearDepth(J),tt=J)},reset:function(){B=!1,at=null,_t=null,tt=null,it=!1}}}function i(){let B=!1,it=null,at=null,_t=null,tt=null,J=null,Mt=null,Gt=null,ve=null;return{setTest:function(le){B||(le?K(r.STENCIL_TEST):pt(r.STENCIL_TEST))},setMask:function(le){it!==le&&!B&&(r.stencilMask(le),it=le)},setFunc:function(le,zn,An){(at!==le||_t!==zn||tt!==An)&&(r.stencilFunc(le,zn,An),at=le,_t=zn,tt=An)},setOp:function(le,zn,An){(J!==le||Mt!==zn||Gt!==An)&&(r.stencilOp(le,zn,An),J=le,Mt=zn,Gt=An)},setLocked:function(le){B=le},setClear:function(le){ve!==le&&(r.clearStencil(le),ve=le)},reset:function(){B=!1,it=null,at=null,_t=null,tt=null,J=null,Mt=null,Gt=null,ve=null}}}let s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,w=null,M=null,_=null,E=null,R=null,I=new zt(0,0,0),U=0,y=!1,v=null,b=null,C=null,A=null,D=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=k>=2);let q=null,j={},rt=r.getParameter(r.SCISSOR_BOX),ot=r.getParameter(r.VIEWPORT),Rt=new _e().fromArray(rt),Jt=new _e().fromArray(ot);function Zt(B,it,at,_t){let tt=new Uint8Array(4),J=r.createTexture();r.bindTexture(B,J),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Mt=0;Mt<at;Mt++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,_t,0,r.RGBA,r.UNSIGNED_BYTE,tt):r.texImage2D(it+Mt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,tt);return J}let Z={};Z[r.TEXTURE_2D]=Zt(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=Zt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=Zt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=Zt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(r.DEPTH_TEST),a.setFunc(Ci),wt(!1),vt(_l),K(r.CULL_FACE),Ht($n);function K(B){h[B]!==!0&&(r.enable(B),h[B]=!0)}function pt(B){h[B]!==!1&&(r.disable(B),h[B]=!1)}function Dt(B,it){return u[B]!==it?(r.bindFramebuffer(B,it),u[B]=it,B===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=it),B===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=it),!0):!1}function bt(B,it){let at=f,_t=!1;if(B){at=d.get(it),at===void 0&&(at=[],d.set(it,at));let tt=B.textures;if(at.length!==tt.length||at[0]!==r.COLOR_ATTACHMENT0){for(let J=0,Mt=tt.length;J<Mt;J++)at[J]=r.COLOR_ATTACHMENT0+J;at.length=tt.length,_t=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,_t=!0);_t&&r.drawBuffers(at)}function kt(B){return x!==B?(r.useProgram(B),x=B,!0):!1}let Pe={[li]:r.FUNC_ADD,[qc]:r.FUNC_SUBTRACT,[Yc]:r.FUNC_REVERSE_SUBTRACT};Pe[$c]=r.MIN,Pe[Zc]=r.MAX;let L={[jc]:r.ZERO,[ma]:r.ONE,[Jc]:r.SRC_COLOR,[Yr]:r.SRC_ALPHA,[ih]:r.SRC_ALPHA_SATURATE,[eh]:r.DST_COLOR,[Qc]:r.DST_ALPHA,[Kc]:r.ONE_MINUS_SRC_COLOR,[rs]:r.ONE_MINUS_SRC_ALPHA,[nh]:r.ONE_MINUS_DST_COLOR,[th]:r.ONE_MINUS_DST_ALPHA,[sh]:r.CONSTANT_COLOR,[rh]:r.ONE_MINUS_CONSTANT_COLOR,[ah]:r.CONSTANT_ALPHA,[oh]:r.ONE_MINUS_CONSTANT_ALPHA};function Ht(B,it,at,_t,tt,J,Mt,Gt,ve,le){if(B===$n){g===!0&&(pt(r.BLEND),g=!1);return}if(g===!1&&(K(r.BLEND),g=!0),B!==pa){if(B!==m||le!==y){if((p!==li||_!==li)&&(r.blendEquation(r.FUNC_ADD),p=li,_=li),le)switch(B){case Ri:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ui:r.blendFunc(r.ONE,r.ONE);break;case yl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ml:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ri:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ui:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,M=null,E=null,R=null,I.set(0,0,0),U=0,m=B,y=le}return}tt=tt||it,J=J||at,Mt=Mt||_t,(it!==p||tt!==_)&&(r.blendEquationSeparate(Pe[it],Pe[tt]),p=it,_=tt),(at!==w||_t!==M||J!==E||Mt!==R)&&(r.blendFuncSeparate(L[at],L[_t],L[J],L[Mt]),w=at,M=_t,E=J,R=Mt),(Gt.equals(I)===!1||ve!==U)&&(r.blendColor(Gt.r,Gt.g,Gt.b,ve),I.copy(Gt),U=ve),m=B,y=!1}function It(B,it){B.side===pe?pt(r.CULL_FACE):K(r.CULL_FACE);let at=B.side===Ke;it&&(at=!at),wt(at),B.blending===Ri&&B.transparent===!1?Ht($n):Ht(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),s.setMask(B.colorWrite);let _t=B.stencilWrite;o.setTest(_t),_t&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):pt(r.SAMPLE_ALPHA_TO_COVERAGE)}function wt(B){v!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),v=B)}function vt(B){B!==Gc?(K(r.CULL_FACE),B!==b&&(B===_l?r.cullFace(r.BACK):B===Wc?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):pt(r.CULL_FACE),b=B}function Kt(B){B!==C&&(F&&r.lineWidth(B),C=B)}function gt(B,it,at){B?(K(r.POLYGON_OFFSET_FILL),(A!==it||D!==at)&&(r.polygonOffset(it,at),A=it,D=at)):pt(r.POLYGON_OFFSET_FILL)}function Ot(B){B?K(r.SCISSOR_TEST):pt(r.SCISSOR_TEST)}function be(B){B===void 0&&(B=r.TEXTURE0+N-1),q!==B&&(r.activeTexture(B),q=B)}function we(B,it,at){at===void 0&&(q===null?at=r.TEXTURE0+N-1:at=q);let _t=j[at];_t===void 0&&(_t={type:void 0,texture:void 0},j[at]=_t),(_t.type!==B||_t.texture!==it)&&(q!==at&&(r.activeTexture(at),q=at),r.bindTexture(B,it||Z[B]),_t.type=B,_t.texture=it)}function P(){let B=j[q];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function S(){try{r.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function G(){try{r.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{r.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{r.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{r.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{r.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{r.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{r.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{r.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(B){Rt.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),Rt.copy(B))}function Nt(B){Jt.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),Jt.copy(B))}function At(B,it){let at=c.get(it);at===void 0&&(at=new WeakMap,c.set(it,at));let _t=at.get(B);_t===void 0&&(_t=r.getUniformBlockIndex(it,B.name),at.set(B,_t))}function ct(B,it){let _t=c.get(it).get(B);l.get(it)!==_t&&(r.uniformBlockBinding(it,_t,B.__bindingPointIndex),l.set(it,_t))}function $t(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},q=null,j={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,w=null,M=null,_=null,E=null,R=null,I=new zt(0,0,0),U=0,y=!1,v=null,b=null,C=null,A=null,D=null,Rt.set(0,0,r.canvas.width,r.canvas.height),Jt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:K,disable:pt,bindFramebuffer:Dt,drawBuffers:bt,useProgram:kt,setBlending:Ht,setMaterial:It,setFlipSided:wt,setCullFace:vt,setLineWidth:Kt,setPolygonOffset:gt,setScissorTest:Ot,activeTexture:be,bindTexture:we,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Tt,texImage3D:nt,updateUBOMapping:At,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:Et,texSubImage2D:$,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ct,scissor:dt,viewport:Nt,reset:$t}}function Wg(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return f?new OffscreenCanvas(P,S):os("canvas")}function g(P,S,G){let $=1,Q=we(P);if((Q.width>G||Q.height>G)&&($=G/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor($*Q.width),Ct=Math.floor($*Q.height);u===void 0&&(u=x(Y,Ct));let st=S?x(Y,Ct):u;return st.width=Y,st.height=Ct,st.getContext("2d").drawImage(P,0,0,Y,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Ct+")."),st}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(P,S,G,$,Q=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=S;if(S===r.RED&&(G===r.FLOAT&&(Y=r.R32F),G===r.HALF_FLOAT&&(Y=r.R16F),G===r.UNSIGNED_BYTE&&(Y=r.R8)),S===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.R8UI),G===r.UNSIGNED_SHORT&&(Y=r.R16UI),G===r.UNSIGNED_INT&&(Y=r.R32UI),G===r.BYTE&&(Y=r.R8I),G===r.SHORT&&(Y=r.R16I),G===r.INT&&(Y=r.R32I)),S===r.RG&&(G===r.FLOAT&&(Y=r.RG32F),G===r.HALF_FLOAT&&(Y=r.RG16F),G===r.UNSIGNED_BYTE&&(Y=r.RG8)),S===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RG8UI),G===r.UNSIGNED_SHORT&&(Y=r.RG16UI),G===r.UNSIGNED_INT&&(Y=r.RG32UI),G===r.BYTE&&(Y=r.RG8I),G===r.SHORT&&(Y=r.RG16I),G===r.INT&&(Y=r.RG32I)),S===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),G===r.UNSIGNED_INT&&(Y=r.RGB32UI),G===r.BYTE&&(Y=r.RGB8I),G===r.SHORT&&(Y=r.RGB16I),G===r.INT&&(Y=r.RGB32I)),S===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),G===r.UNSIGNED_INT&&(Y=r.RGBA32UI),G===r.BYTE&&(Y=r.RGBA8I),G===r.SHORT&&(Y=r.RGBA16I),G===r.INT&&(Y=r.RGBA32I)),S===r.RGB&&(G===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),S===r.RGBA){let Ct=Q?Os:re.getTransfer($);G===r.FLOAT&&(Y=r.RGBA32F),G===r.HALF_FLOAT&&(Y=r.RGBA16F),G===r.UNSIGNED_BYTE&&(Y=Ct===ce?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(P,S){let G;return P?S===null||S===mi||S===vs?G=r.DEPTH24_STENCIL8:S===Tn?G=r.DEPTH32F_STENCIL8:S===xs&&(G=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===vs?G=r.DEPTH_COMPONENT24:S===Tn?G=r.DEPTH_COMPONENT32F:S===xs&&(G=r.DEPTH_COMPONENT16),G}function E(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==nn&&P.minFilter!==Ge?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){let S=P.target;S.removeEventListener("dispose",R),U(S),S.isVideoTexture&&h.delete(S)}function I(P){let S=P.target;S.removeEventListener("dispose",I),v(S)}function U(P){let S=n.get(P);if(S.__webglInit===void 0)return;let G=P.source,$=d.get(G);if($){let Q=$[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(P),Object.keys($).length===0&&d.delete(G)}n.remove(P)}function y(P){let S=n.get(P);r.deleteTexture(S.__webglTexture);let G=P.source,$=d.get(G);delete $[S.__cacheKey],a.memory.textures--}function v(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let Q=0;Q<S.__webglFramebuffer[$].length;Q++)r.deleteFramebuffer(S.__webglFramebuffer[$][Q]);else r.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)r.deleteFramebuffer(S.__webglFramebuffer[$]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=P.textures;for(let $=0,Q=G.length;$<Q;$++){let Y=n.get(G[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(P)}let b=0;function C(){b=0}function A(){let P=b;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),b+=1,P}function D(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function N(P,S){let G=n.get(P);if(P.isVideoTexture&&Ot(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,P,S);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+S)}function F(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,S);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+S)}function k(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,S);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+S)}function z(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){K(G,P,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+S)}let q={[gn]:r.REPEAT,[oi]:r.CLAMP_TO_EDGE,[$r]:r.MIRRORED_REPEAT},j={[nn]:r.NEAREST,[gh]:r.NEAREST_MIPMAP_NEAREST,[hr]:r.NEAREST_MIPMAP_LINEAR,[Ge]:r.LINEAR,[Ta]:r.LINEAR_MIPMAP_NEAREST,[pi]:r.LINEAR_MIPMAP_LINEAR},rt={[_h]:r.NEVER,[Eh]:r.ALWAYS,[yh]:r.LESS,[Il]:r.LEQUAL,[Mh]:r.EQUAL,[wh]:r.GEQUAL,[Sh]:r.GREATER,[bh]:r.NOTEQUAL};function ot(P,S){if(S.type===Tn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ge||S.magFilter===Ta||S.magFilter===hr||S.magFilter===pi||S.minFilter===Ge||S.minFilter===Ta||S.minFilter===hr||S.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,q[S.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,q[S.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,q[S.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,j[S.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,j[S.minFilter]),S.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===nn||S.minFilter!==hr&&S.minFilter!==pi||S.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Rt(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",R));let $=S.source,Q=d.get($);Q===void 0&&(Q={},d.set($,Q));let Y=D(S);if(Y!==P.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[Y].usedTimes++;let Ct=Q[P.__cacheKey];Ct!==void 0&&(Q[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&y(S)),P.__cacheKey=Y,P.__webglTexture=Q[Y].texture}return G}function Jt(P,S,G){return Math.floor(Math.floor(P/G)/S)}function Zt(P,S,G,$){let Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,G,$,S.data);else{Y.sort((nt,dt)=>nt.start-dt.start);let Ct=0;for(let nt=1;nt<Y.length;nt++){let dt=Y[Ct],Nt=Y[nt],At=dt.start+dt.count,ct=Jt(Nt.start,S.width,4),$t=Jt(dt.start,S.width,4);Nt.start<=At+1&&ct===$t&&Jt(Nt.start+Nt.count-1,S.width,4)===ct?dt.count=Math.max(dt.count,Nt.start+Nt.count-dt.start):(++Ct,Y[Ct]=Nt)}Y.length=Ct+1;let st=r.getParameter(r.UNPACK_ROW_LENGTH),Et=r.getParameter(r.UNPACK_SKIP_PIXELS),Tt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let nt=0,dt=Y.length;nt<dt;nt++){let Nt=Y[nt],At=Math.floor(Nt.start/4),ct=Math.ceil(Nt.count/4),$t=At%S.width,B=Math.floor(At/S.width),it=ct,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,$t),r.pixelStorei(r.UNPACK_SKIP_ROWS,B),e.texSubImage2D(r.TEXTURE_2D,0,$t,B,it,at,G,$,S.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,st),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Et),r.pixelStorei(r.UNPACK_SKIP_ROWS,Tt)}}function Z(P,S,G){let $=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=r.TEXTURE_3D);let Q=Rt(P,S),Y=S.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+G);let Ct=n.get(Y);if(Y.version!==Ct.__version||Q===!0){e.activeTexture(r.TEXTURE0+G);let st=re.getPrimaries(re.workingColorSpace),Et=S.colorSpace===jn?null:re.getPrimaries(S.colorSpace),Tt=S.colorSpace===jn||st===Et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let nt=g(S.image,!1,i.maxTextureSize);nt=be(S,nt);let dt=s.convert(S.format,S.colorSpace),Nt=s.convert(S.type),At=M(S.internalFormat,dt,Nt,S.colorSpace,S.isVideoTexture);ot($,S);let ct,$t=S.mipmaps,B=S.isVideoTexture!==!0,it=Ct.__version===void 0||Q===!0,at=Y.dataReady,_t=E(S,nt);if(S.isDepthTexture)At=_(S.format===_s,S.type),it&&(B?e.texStorage2D(r.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,At,nt.width,nt.height,0,dt,Nt,null));else if(S.isDataTexture)if($t.length>0){B&&it&&e.texStorage2D(r.TEXTURE_2D,_t,At,$t[0].width,$t[0].height);for(let tt=0,J=$t.length;tt<J;tt++)ct=$t[tt],B?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,dt,Nt,ct.data):e.texImage2D(r.TEXTURE_2D,tt,At,ct.width,ct.height,0,dt,Nt,ct.data);S.generateMipmaps=!1}else B?(it&&e.texStorage2D(r.TEXTURE_2D,_t,At,nt.width,nt.height),at&&Zt(S,nt,dt,Nt)):e.texImage2D(r.TEXTURE_2D,0,At,nt.width,nt.height,0,dt,Nt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){B&&it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,At,$t[0].width,$t[0].height,nt.depth);for(let tt=0,J=$t.length;tt<J;tt++)if(ct=$t[tt],S.format!==He)if(dt!==null)if(B){if(at)if(S.layerUpdates.size>0){let Mt=Nl(ct.width,ct.height,S.format,S.type);for(let Gt of S.layerUpdates){let ve=ct.data.subarray(Gt*Mt/ct.data.BYTES_PER_ELEMENT,(Gt+1)*Mt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Gt,ct.width,ct.height,1,dt,ve)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,dt,ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,At,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,dt,Nt,ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,At,ct.width,ct.height,nt.depth,0,dt,Nt,ct.data)}else{B&&it&&e.texStorage2D(r.TEXTURE_2D,_t,At,$t[0].width,$t[0].height);for(let tt=0,J=$t.length;tt<J;tt++)ct=$t[tt],S.format!==He?dt!==null?B?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,dt,ct.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,At,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,ct.width,ct.height,dt,Nt,ct.data):e.texImage2D(r.TEXTURE_2D,tt,At,ct.width,ct.height,0,dt,Nt,ct.data)}else if(S.isDataArrayTexture)if(B){if(it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,At,nt.width,nt.height,nt.depth),at)if(S.layerUpdates.size>0){let tt=Nl(nt.width,nt.height,S.format,S.type);for(let J of S.layerUpdates){let Mt=nt.data.subarray(J*tt/nt.data.BYTES_PER_ELEMENT,(J+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,nt.width,nt.height,1,dt,Nt,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,dt,Nt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,dt,Nt,nt.data);else if(S.isData3DTexture)B?(it&&e.texStorage3D(r.TEXTURE_3D,_t,At,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,dt,Nt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,dt,Nt,nt.data);else if(S.isFramebufferTexture){if(it)if(B)e.texStorage2D(r.TEXTURE_2D,_t,At,nt.width,nt.height);else{let tt=nt.width,J=nt.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(r.TEXTURE_2D,Mt,At,tt,J,0,dt,Nt,null),tt>>=1,J>>=1}}else if($t.length>0){if(B&&it){let tt=we($t[0]);e.texStorage2D(r.TEXTURE_2D,_t,At,tt.width,tt.height)}for(let tt=0,J=$t.length;tt<J;tt++)ct=$t[tt],B?at&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,dt,Nt,ct):e.texImage2D(r.TEXTURE_2D,tt,At,dt,Nt,ct);S.generateMipmaps=!1}else if(B){if(it){let tt=we(nt);e.texStorage2D(r.TEXTURE_2D,_t,At,tt.width,tt.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,Nt,nt)}else e.texImage2D(r.TEXTURE_2D,0,At,dt,Nt,nt);m(S)&&p($),Ct.__version=Y.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function K(P,S,G){if(S.image.length!==6)return;let $=Rt(P,S),Q=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);let Y=n.get(Q);if(Q.version!==Y.__version||$===!0){e.activeTexture(r.TEXTURE0+G);let Ct=re.getPrimaries(re.workingColorSpace),st=S.colorSpace===jn?null:re.getPrimaries(S.colorSpace),Et=S.colorSpace===jn||Ct===st?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let J=0;J<6;J++)!Tt&&!nt?dt[J]=g(S.image[J],!0,i.maxCubemapSize):dt[J]=nt?S.image[J].image:S.image[J],dt[J]=be(S,dt[J]);let Nt=dt[0],At=s.convert(S.format,S.colorSpace),ct=s.convert(S.type),$t=M(S.internalFormat,At,ct,S.colorSpace),B=S.isVideoTexture!==!0,it=Y.__version===void 0||$===!0,at=Q.dataReady,_t=E(S,Nt);ot(r.TEXTURE_CUBE_MAP,S);let tt;if(Tt){B&&it&&e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,$t,Nt.width,Nt.height);for(let J=0;J<6;J++){tt=dt[J].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){let Gt=tt[Mt];S.format!==He?At!==null?B?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,0,0,Gt.width,Gt.height,At,Gt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,$t,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,0,0,Gt.width,Gt.height,At,ct,Gt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,$t,Gt.width,Gt.height,0,At,ct,Gt.data)}}}else{if(tt=S.mipmaps,B&&it){tt.length>0&&_t++;let J=we(dt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,$t,J.width,J.height)}for(let J=0;J<6;J++)if(nt){B?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,dt[J].width,dt[J].height,At,ct,dt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$t,dt[J].width,dt[J].height,0,At,ct,dt[J].data);for(let Mt=0;Mt<tt.length;Mt++){let ve=tt[Mt].image[J].image;B?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,0,0,ve.width,ve.height,At,ct,ve.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,$t,ve.width,ve.height,0,At,ct,ve.data)}}else{B?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,At,ct,dt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$t,At,ct,dt[J]);for(let Mt=0;Mt<tt.length;Mt++){let Gt=tt[Mt];B?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,0,0,At,ct,Gt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,$t,At,ct,Gt.image[J])}}}m(S)&&p(r.TEXTURE_CUBE_MAP),Y.__version=Q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function pt(P,S,G,$,Q,Y){let Ct=s.convert(G.format,G.colorSpace),st=s.convert(G.type),Et=M(G.internalFormat,Ct,st,G.colorSpace),Tt=n.get(S),nt=n.get(G);if(nt.__renderTarget=S,!Tt.__hasExternalTextures){let dt=Math.max(1,S.width>>Y),Nt=Math.max(1,S.height>>Y);Q===r.TEXTURE_3D||Q===r.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,Et,dt,Nt,S.depth,0,Ct,st,null):e.texImage2D(Q,Y,Et,dt,Nt,0,Ct,st,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),gt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,Q,nt.__webglTexture,0,Kt(S)):(Q===r.TEXTURE_2D||Q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,Q,nt.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Dt(P,S,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),S.depthBuffer){let $=S.depthTexture,Q=$&&$.isDepthTexture?$.type:null,Y=_(S.stencilBuffer,Q),Ct=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=Kt(S);gt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st,Y,S.width,S.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,st,Y,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Y,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ct,r.RENDERBUFFER,P)}else{let $=S.textures;for(let Q=0;Q<$.length;Q++){let Y=$[Q],Ct=s.convert(Y.format,Y.colorSpace),st=s.convert(Y.type),Et=M(Y.internalFormat,Ct,st,Y.colorSpace),Tt=Kt(S);G&&gt(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,Et,S.width,S.height):gt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Tt,Et,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Et,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let Q=$.__webglTexture,Y=Kt(S);if(S.depthTexture.format===as)gt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Q,0);else if(S.depthTexture.format===_s)gt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function kt(P){let S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=$}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?bt(S.__webglFramebuffer[0],P):bt(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=r.createRenderbuffer(),Dt(S.__webglDepthbuffer[$],P,!1);else{let Q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,Y)}}else{let $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Dt(S.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,Y)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pe(P,S,G){let $=n.get(P);S!==void 0&&pt($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&kt(P)}function L(P){let S=P.texture,G=n.get(P),$=n.get(S);P.addEventListener("dispose",I);let Q=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=S.version,a.memory.textures++),Y){G.__webglFramebuffer=[];for(let st=0;st<6;st++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[st]=[];for(let Et=0;Et<S.mipmaps.length;Et++)G.__webglFramebuffer[st][Et]=r.createFramebuffer()}else G.__webglFramebuffer[st]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let st=0;st<S.mipmaps.length;st++)G.__webglFramebuffer[st]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Ct)for(let st=0,Et=Q.length;st<Et;st++){let Tt=n.get(Q[st]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let st=0;st<Q.length;st++){let Et=Q[st];G.__webglColorRenderbuffer[st]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[st]);let Tt=s.convert(Et.format,Et.colorSpace),nt=s.convert(Et.type),dt=M(Et.internalFormat,Tt,nt,Et.colorSpace,P.isXRRenderTarget===!0),Nt=Kt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Nt,dt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,G.__webglColorRenderbuffer[st])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Dt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),ot(r.TEXTURE_CUBE_MAP,S);for(let st=0;st<6;st++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)pt(G.__webglFramebuffer[st][Et],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Et);else pt(G.__webglFramebuffer[st],P,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(S)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let st=0,Et=Q.length;st<Et;st++){let Tt=Q[st],nt=n.get(Tt),dt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,nt.__webglTexture),ot(dt,Tt),pt(G.__webglFramebuffer,P,Tt,r.COLOR_ATTACHMENT0+st,dt,0),m(Tt)&&p(dt)}e.unbindTexture()}else{let st=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(st,$.__webglTexture),ot(st,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)pt(G.__webglFramebuffer[Et],P,S,r.COLOR_ATTACHMENT0,st,Et);else pt(G.__webglFramebuffer,P,S,r.COLOR_ATTACHMENT0,st,0);m(S)&&p(st),e.unbindTexture()}P.depthBuffer&&kt(P)}function Ht(P){let S=P.textures;for(let G=0,$=S.length;G<$;G++){let Q=S[G];if(m(Q)){let Y=w(P),Ct=n.get(Q).__webglTexture;e.bindTexture(Y,Ct),p(Y),e.unbindTexture()}}}let It=[],wt=[];function vt(P){if(P.samples>0){if(gt(P)===!1){let S=P.textures,G=P.width,$=P.height,Q=r.COLOR_BUFFER_BIT,Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ct=n.get(P),st=S.length>1;if(st)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let Et=P.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=r.STENCIL_BUFFER_BIT)),st){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let nt=n.get(S[Tt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,G,$,0,0,G,$,Q,r.NEAREST),l===!0&&(It.length=0,wt.length=0,It.push(r.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(It.push(Y),wt.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,wt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),st)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let nt=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ct.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Kt(P){return Math.min(i.maxSamples,P.samples)}function gt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ot(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function be(P,S){let G=P.colorSpace,$=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ii&&G!==jn&&(re.getTransfer(G)===ce?($!==He||Q!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=Pe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=gt}function Xg(r,t){function e(n,i=jn){let s,a=re.getTransfer(i);if(n===En)return r.UNSIGNED_BYTE;if(n===Ra)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return r.UNSIGNED_SHORT_5_5_5_1;if(n===El)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return r.BYTE;if(n===wl)return r.SHORT;if(n===xs)return r.UNSIGNED_SHORT;if(n===Aa)return r.INT;if(n===mi)return r.UNSIGNED_INT;if(n===Tn)return r.FLOAT;if(n===Un)return r.HALF_FLOAT;if(n===Al)return r.ALPHA;if(n===Rl)return r.RGB;if(n===He)return r.RGBA;if(n===as)return r.DEPTH_COMPONENT;if(n===_s)return r.DEPTH_STENCIL;if(n===Ia)return r.RED;if(n===Pa)return r.RED_INTEGER;if(n===Cl)return r.RG;if(n===Da)return r.RG_INTEGER;if(n===La)return r.RGBA_INTEGER;if(n===ur||n===dr||n===fr||n===pr)if(a===ce)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ur)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ur)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Fa||n===Na||n===za)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ba||n===Oa||n===ka)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ba||n===Oa)return a===ce?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ka)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===ja||n===Ja||n===Ka||n===Qa||n===to)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ha)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===to)return a===ce?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eo||n===no||n===io)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===eo)return a===ce?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===no)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===io)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===so||n===ro||n===ao||n===oo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===so)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ro)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ao)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends qn{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=typeof XRWebGLBinding<"u",m=new Zl,p={},w=e.getContextAttributes(),M=null,_=null,E=[],R=[],I=new Xt,U=null,y=new Ye;y.viewport=new _e;let v=new Ye;v.viewport=new _e;let b=[y,v],C=new fa,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=E[Z];return K===void 0&&(K=new us,E[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=E[Z];return K===void 0&&(K=new us,E[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=E[Z];return K===void 0&&(K=new us,E[Z]=K),K.getHandSpace()};function N(Z){let K=R.indexOf(Z.inputSource);if(K===-1)return;let pt=E[K];pt!==void 0&&(pt.update(Z.inputSource,Z.frame,c||a),pt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",k);for(let Z=0;Z<E.length;Z++){let K=R[Z];K!==null&&(R[Z]=null,E[Z].disconnect(K))}A=null,D=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(M),f=null,d=null,u=null,i=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",F),i.addEventListener("inputsourceschange",k),w.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Dt=null,bt=null;w.depth&&(bt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=w.stencil?_s:as,Dt=w.stencil?vs:mi);let kt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(kt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Cn(d.textureWidth,d.textureHeight,{format:He,type:En,depthTexture:new js(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,pt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Cn(f.framebufferWidth,f.framebufferHeight,{format:He,type:En,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Z){for(let K=0;K<Z.removed.length;K++){let pt=Z.removed[K],Dt=R.indexOf(pt);Dt>=0&&(R[Dt]=null,E[Dt].disconnect(pt))}for(let K=0;K<Z.added.length;K++){let pt=Z.added[K],Dt=R.indexOf(pt);if(Dt===-1){for(let kt=0;kt<E.length;kt++)if(kt>=R.length){R.push(pt),Dt=kt;break}else if(R[kt]===null){R[kt]=pt,Dt=kt;break}if(Dt===-1)break}let bt=E[Dt];bt&&bt.connect(pt)}}let z=new O,q=new O;function j(Z,K,pt){z.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(pt.matrixWorld);let Dt=z.distanceTo(q),bt=K.projectionMatrix.elements,kt=pt.projectionMatrix.elements,Pe=bt[14]/(bt[10]-1),L=bt[14]/(bt[10]+1),Ht=(bt[9]+1)/bt[5],It=(bt[9]-1)/bt[5],wt=(bt[8]-1)/bt[0],vt=(kt[8]+1)/kt[0],Kt=Pe*wt,gt=Pe*vt,Ot=Dt/(-wt+vt),be=Ot*-wt;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(be),Z.translateZ(Ot),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),bt[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let we=Pe+Ot,P=L+Ot,S=Kt-be,G=gt+(Dt-be),$=Ht*L/P*we,Q=It*L/P*we;Z.projectionMatrix.makePerspective(S,G,$,Q,we,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let K=Z.near,pt=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pt=m.depthFar)),C.near=v.near=y.near=K,C.far=v.far=y.far=pt,(A!==C.near||D!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),A=C.near,D=C.far),C.layers.mask=Z.layers.mask|6,y.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;let Dt=Z.parent,bt=C.cameras;rt(C,Dt);for(let kt=0;kt<bt.length;kt++)rt(bt[kt],Dt);bt.length===2?j(C,y,v):C.projectionMatrix.copy(y.projectionMatrix),ot(Z,C,Dt)};function ot(Z,K,pt){pt===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(pt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=jr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Z){return p[Z]};let Rt=null;function Jt(Z,K){if(h=K.getViewerPose(c||a),x=K,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Dt=!1;pt.length!==C.cameras.length&&(C.cameras.length=0,Dt=!0);for(let L=0;L<pt.length;L++){let Ht=pt[L],It=null;if(f!==null)It=f.getViewport(Ht);else{let vt=u.getViewSubImage(d,Ht);It=vt.viewport,L===0&&(t.setRenderTargetTextures(_,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(_))}let wt=b[L];wt===void 0&&(wt=new Ye,wt.layers.enable(L),wt.viewport=new _e,b[L]=wt),wt.matrix.fromArray(Ht.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Ht.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(It.x,It.y,It.width,It.height),L===0&&(C.matrix.copy(wt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Dt===!0&&C.cameras.push(wt)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(pt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(bt&&bt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<pt.length;L++){let Ht=pt[L].camera;if(Ht){let It=p[Ht];It||(It=new Js,p[Ht]=It);let wt=u.getCameraImage(Ht);It.sourceTexture=wt}}}}for(let pt=0;pt<E.length;pt++){let Dt=R[pt],bt=E[pt];Dt!==null&&bt!==void 0&&bt.update(Dt,K,c||a)}Rt&&Rt(Z,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let Zt=new tu;Zt.setAnimationLoop(Jt),this.setAnimationLoop=function(Z){Rt=Z},this.dispose=function(){}}},Oi=new _n,$g=new he;function Zg(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ll(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),M=w.envMap,_=w.envMapRotation;M&&(m.envMap.value=M,Oi.copy(_),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Oi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jg(r,t,e,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let _=M.program;n.uniformBlockBinding(w,_)}function c(w,M){let _=i[w.id];_===void 0&&(x(w),_=h(w),i[w.id]=_,w.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(w,E);let R=t.render.frame;s[w.id]!==R&&(d(w),s[w.id]=R)}function h(w){let M=u();w.__bindingPointIndex=M;let _=r.createBuffer(),E=w.__size,R=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,E,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,_),_}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=i[w.id],_=w.uniforms,E=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let R=0,I=_.length;R<I;R++){let U=Array.isArray(_[R])?_[R]:[_[R]];for(let y=0,v=U.length;y<v;y++){let b=U[y];if(f(b,R,y,E)===!0){let C=b.__offset,A=Array.isArray(b.value)?b.value:[b.value],D=0;for(let N=0;N<A.length;N++){let F=A[N],k=g(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,r.bufferSubData(r.UNIFORM_BUFFER,C+D,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,D),D+=k.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,C,b.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(w,M,_,E){let R=w.value,I=M+"_"+_;if(E[I]===void 0)return typeof R=="number"||typeof R=="boolean"?E[I]=R:E[I]=R.clone(),!0;{let U=E[I];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return E[I]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function x(w){let M=w.uniforms,_=0,E=16;for(let I=0,U=M.length;I<U;I++){let y=Array.isArray(M[I])?M[I]:[M[I]];for(let v=0,b=y.length;v<b;v++){let C=y[v],A=Array.isArray(C.value)?C.value:[C.value];for(let D=0,N=A.length;D<N;D++){let F=A[D],k=g(F),z=_%E,q=z%k.boundary,j=z+q;_+=q,j!==0&&E-j<k.storage&&(_+=E-j),C.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=k.storage}}}let R=_%E;return R>0&&(_+=E-R),w.__size=_,w.__cache={},this}function g(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(let w in i)r.deleteBuffer(i[w]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}var po=class{constructor(t={}){let{canvas:e=Th(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Le;let R=0,I=0,U=null,y=-1,v=null,b=new _e,C=new _e,A=null,D=new zt(0),N=0,F=e.width,k=e.height,z=1,q=null,j=null,rt=new _e(0,0,F,k),ot=new _e(0,0,F,k),Rt=!1,Jt=new ds,Zt=!1,Z=!1,K=new he,pt=new O,Dt=new _e,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Pe(){return U===null?z:1}let L=n;function Ht(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){let H="webgl2";if(L=Ht(H,T),L===null)throw Ht(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let It,wt,vt,Kt,gt,Ot,be,we,P,S,G,$,Q,Y,Ct,st,Et,Tt,nt,dt,Nt,At,ct,$t;function B(){It=new pm(L),It.init(),At=new Xg(L,It),wt=new om(L,It,t,At),vt=new Gg(L,It),wt.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Kt=new xm(L),gt=new Ig,Ot=new Wg(L,It,vt,gt,wt,At,Kt),be=new cm(_),we=new fm(_),P=new Sd(L),ct=new rm(L,P),S=new mm(L,P,Kt,ct),G=new _m(L,S,P,Kt),nt=new vm(L,wt,Ot),st=new lm(gt),$=new Cg(_,be,we,It,wt,ct,st),Q=new Zg(_,gt),Y=new Dg,Ct=new Bg(It),Tt=new sm(_,be,we,vt,G,f,l),Et=new Hg(_,G,wt),$t=new jg(L,Kt,wt,vt),dt=new am(L,It,Kt),Nt=new gm(L,It,Kt),Kt.programs=$.programs,_.capabilities=wt,_.extensions=It,_.properties=gt,_.renderLists=Y,_.shadowMap=Et,_.state=vt,_.info=Kt}B();let it=new jl(_,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=It.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=It.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(F,k,!1))},this.getSize=function(T){return T.set(F,k)},this.setSize=function(T,H,W=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,k=H,e.width=Math.floor(T*z),e.height=Math.floor(H*z),W===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(F*z,k*z).floor()},this.setDrawingBufferSize=function(T,H,W){F=T,k=H,z=W,e.width=Math.floor(T*W),e.height=Math.floor(H*W),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,H,W,X){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,H,W,X),vt.viewport(b.copy(rt).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,H,W,X){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,H,W,X),vt.scissor(C.copy(ot).multiplyScalar(z).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){vt.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,W=!0){let X=0;if(T){let V=!1;if(U!==null){let et=U.texture.format;V=et===La||et===Da||et===Pa}if(V){let et=U.texture.type,ut=et===En||et===mi||et===xs||et===vs||et===Ra||et===Ca,yt=Tt.getClearColor(),xt=Tt.getClearAlpha(),Ft=yt.r,Bt=yt.g,Pt=yt.b;ut?(x[0]=Ft,x[1]=Bt,x[2]=Pt,x[3]=xt,L.clearBufferuiv(L.COLOR,0,x)):(g[0]=Ft,g[1]=Bt,g[2]=Pt,g[3]=xt,L.clearBufferiv(L.COLOR,0,g))}else X|=L.COLOR_BUFFER_BIT}H&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Tt.dispose(),Y.dispose(),Ct.dispose(),gt.dispose(),be.dispose(),we.dispose(),G.dispose(),ct.dispose(),$t.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",An),it.removeEventListener("sessionend",fc),Mi.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Kt.autoReset,H=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,V=Et.type;B(),Kt.autoReset=T,Et.enabled=H,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=V}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){let H=T.target;H.removeEventListener("dispose",J),Mt(H)}function Mt(T){Gt(T),gt.remove(T)}function Gt(T){let H=gt.get(T).programs;H!==void 0&&(H.forEach(function(W){$.releaseProgram(W)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,W,X,V,et){H===null&&(H=bt);let ut=V.isMesh&&V.matrixWorld.determinant()<0,yt=Tu(T,H,W,X,V);vt.setMaterial(X,ut);let xt=W.index,Ft=1;if(X.wireframe===!0){if(xt=S.getWireframeAttribute(W),xt===void 0)return;Ft=2}let Bt=W.drawRange,Pt=W.attributes.position,ee=Bt.start*Ft,fe=(Bt.start+Bt.count)*Ft;et!==null&&(ee=Math.max(ee,et.start*Ft),fe=Math.min(fe,(et.start+et.count)*Ft)),xt!==null?(ee=Math.max(ee,0),fe=Math.min(fe,xt.count)):Pt!=null&&(ee=Math.max(ee,0),fe=Math.min(fe,Pt.count));let Ae=fe-ee;if(Ae<0||Ae===1/0)return;ct.setup(V,X,yt,W,xt);let Me,me=dt;if(xt!==null&&(Me=P.get(xt),me=Nt,me.setIndex(Me)),V.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*Pe()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(V.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),vt.setLineWidth(Lt*Pe()),V.isLineSegments?me.setMode(L.LINES):V.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else V.isPoints?me.setMode(L.POINTS):V.isSprite&&me.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Lt=V._multiDrawStarts,Ee=V._multiDrawCounts,oe=V._multiDrawCount,an=xt?P.get(xt).bytesPerElement:1,Gi=gt.get(X).currentProgram.getUniforms();for(let on=0;on<oe;on++)Gi.setValue(L,"_gl_DrawID",on),me.render(Lt[on]/an,Ee[on])}else if(V.isInstancedMesh)me.renderInstances(ee,Ae,V.count);else if(W.isInstancedBufferGeometry){let Lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Lt);me.renderInstances(ee,Ae,Ee)}else me.render(ee,Ae)};function ve(T,H,W){T.transparent===!0&&T.side===pe&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,br(T,H,W),T.side=Xn,T.needsUpdate=!0,br(T,H,W),T.side=pe):br(T,H,W)}this.compile=function(T,H,W=null){W===null&&(W=T),p=Ct.get(W),p.init(H),M.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),T!==W&&T.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let X=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let et=V.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let yt=et[ut];ve(yt,W,V),X.add(yt)}else ve(et,W,V),X.add(et)}),p=M.pop(),X},this.compileAsync=function(T,H,W=null){let X=this.compile(T,H,W);return new Promise(V=>{function et(){if(X.forEach(function(ut){gt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){V(T);return}setTimeout(et,10)}It.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let le=null;function zn(T){le&&le(T)}function An(){Mi.stop()}function fc(){Mi.start()}let Mi=new tu;Mi.setAnimationLoop(zn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(T){le=T,it.setAnimationLoop(T),T===null?Mi.stop():Mi.start()},it.addEventListener("sessionstart",An),it.addEventListener("sessionend",fc),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(H),H=it.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,H,U),p=Ct.get(T,M.length),p.init(H),M.push(p),K.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Jt.setFromProjectionMatrix(K,bn,H.reversedDepth),Z=this.localClippingEnabled,Zt=st.init(this.clippingPlanes,Z),m=Y.get(T,w.length),m.init(),w.push(m),it.enabled===!0&&it.isPresenting===!0){let et=_.xr.getDepthSensingMesh();et!==null&&Bo(et,H,-1/0,_.sortObjects)}Bo(T,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,j),kt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,kt&&Tt.addToRenderList(m,T),this.info.render.frame++,Zt===!0&&st.beginShadows();let W=p.state.shadowsArray;Et.render(W,T,H),Zt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){let et=H.cameras;if(V.length>0)for(let ut=0,yt=et.length;ut<yt;ut++){let xt=et[ut];mc(X,V,T,xt)}kt&&Tt.render(T);for(let ut=0,yt=et.length;ut<yt;ut++){let xt=et[ut];pc(m,T,xt,xt.viewport)}}else V.length>0&&mc(X,V,T,H),kt&&Tt.render(T),pc(m,T,H);U!==null&&I===0&&(Ot.updateMultisampleRenderTarget(U),Ot.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(_,T,H),ct.resetDefaultState(),y=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],Zt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Bo(T,H,W,X){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Jt.intersectsSprite(T)){X&&Dt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(K);let ut=G.update(T),yt=T.material;yt.visible&&m.push(T,ut,yt,W,Dt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Jt.intersectsObject(T))){let ut=G.update(T),yt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Dt.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Dt.copy(ut.boundingSphere.center)),Dt.applyMatrix4(T.matrixWorld).applyMatrix4(K)),Array.isArray(yt)){let xt=ut.groups;for(let Ft=0,Bt=xt.length;Ft<Bt;Ft++){let Pt=xt[Ft],ee=yt[Pt.materialIndex];ee&&ee.visible&&m.push(T,ut,ee,W,Dt.z,Pt)}}else yt.visible&&m.push(T,ut,yt,W,Dt.z,null)}}let et=T.children;for(let ut=0,yt=et.length;ut<yt;ut++)Bo(et[ut],H,W,X)}function pc(T,H,W,X){let V=T.opaque,et=T.transmissive,ut=T.transparent;p.setupLightsView(W),Zt===!0&&st.setGlobalState(_.clippingPlanes,W),X&&vt.viewport(b.copy(X)),V.length>0&&Sr(V,H,W),et.length>0&&Sr(et,H,W),ut.length>0&&Sr(ut,H,W),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function mc(T,H,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Cn(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?Un:En,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let et=p.state.transmissionRenderTarget[X.id],ut=X.viewport||b;et.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);let yt=_.getRenderTarget(),xt=_.getActiveCubeFace(),Ft=_.getActiveMipmapLevel();_.setRenderTarget(et),_.getClearColor(D),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),kt&&Tt.render(W);let Bt=_.toneMapping;_.toneMapping=Zn;let Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Zt===!0&&st.setGlobalState(_.clippingPlanes,X),Sr(T,W,X),Ot.updateMultisampleRenderTarget(et),Ot.updateRenderTargetMipmap(et),It.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let fe=0,Ae=H.length;fe<Ae;fe++){let Me=H[fe],me=Me.object,Lt=Me.geometry,Ee=Me.material,oe=Me.group;if(Ee.side===pe&&me.layers.test(X.layers)){let an=Ee.side;Ee.side=Ke,Ee.needsUpdate=!0,gc(me,W,X,Lt,Ee,oe),Ee.side=an,Ee.needsUpdate=!0,ee=!0}}ee===!0&&(Ot.updateMultisampleRenderTarget(et),Ot.updateRenderTargetMipmap(et))}_.setRenderTarget(yt,xt,Ft),_.setClearColor(D,N),Pt!==void 0&&(X.viewport=Pt),_.toneMapping=Bt}function Sr(T,H,W){let X=H.isScene===!0?H.overrideMaterial:null;for(let V=0,et=T.length;V<et;V++){let ut=T[V],yt=ut.object,xt=ut.geometry,Ft=ut.group,Bt=ut.material;Bt.allowOverride===!0&&X!==null&&(Bt=X),yt.layers.test(W.layers)&&gc(yt,H,W,xt,Bt,Ft)}}function gc(T,H,W,X,V,et){T.onBeforeRender(_,H,W,X,V,et),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(_,H,W,X,T,et),V.transparent===!0&&V.side===pe&&V.forceSinglePass===!1?(V.side=Ke,V.needsUpdate=!0,_.renderBufferDirect(W,H,X,V,T,et),V.side=Xn,V.needsUpdate=!0,_.renderBufferDirect(W,H,X,V,T,et),V.side=pe):_.renderBufferDirect(W,H,X,V,T,et),T.onAfterRender(_,H,W,X,V,et)}function br(T,H,W){H.isScene!==!0&&(H=bt);let X=gt.get(T),V=p.state.lights,et=p.state.shadowsArray,ut=V.state.version,yt=$.getParameters(T,V.state,et,H,W),xt=$.getProgramCacheKey(yt),Ft=X.programs;X.environment=T.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(T.isMeshStandardMaterial?we:be).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",J),Ft=new Map,X.programs=Ft);let Bt=Ft.get(xt);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===ut)return vc(T,yt),Bt}else yt.uniforms=$.getUniforms(T),T.onBeforeCompile(yt,_),Bt=$.acquireProgram(yt,xt),Ft.set(xt,Bt),X.uniforms=yt.uniforms;let Pt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=st.uniform),vc(T,yt),X.needsLights=Ru(T),X.lightsStateVersion=ut,X.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.lightProbe.value=V.state.probe,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.directionalShadowMap.value=V.state.directionalShadowMap,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotShadowMap.value=V.state.spotShadowMap,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMap.value=V.state.pointShadowMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function xc(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Ss.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function vc(T,H){let W=gt.get(T);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function Tu(T,H,W,X,V){H.isScene!==!0&&(H=bt),Ot.resetTextureUnits();let et=H.fog,ut=X.isMeshStandardMaterial?H.environment:null,yt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ii,xt=(X.isMeshStandardMaterial?we:be).get(X.envMap||ut),Ft=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Bt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!W.morphAttributes.position,ee=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color,Ae=Zn;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let Me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,me=Me!==void 0?Me.length:0,Lt=gt.get(X),Ee=p.state.lights;if(Zt===!0&&(Z===!0||T!==v)){let Je=T===v&&X.id===y;st.setState(X,T,Je)}let oe=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ee.state.version||Lt.outputColorSpace!==yt||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==xt||X.fog===!0&&Lt.fog!==et||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==st.numPlanes||Lt.numIntersection!==st.numIntersection)||Lt.vertexAlphas!==Ft||Lt.vertexTangents!==Bt||Lt.morphTargets!==Pt||Lt.morphNormals!==ee||Lt.morphColors!==fe||Lt.toneMapping!==Ae||Lt.morphTargetsCount!==me)&&(oe=!0):(oe=!0,Lt.__version=X.version);let an=Lt.currentProgram;oe===!0&&(an=br(X,H,V));let Gi=!1,on=!1,Is=!1,Te=an.getUniforms(),fn=Lt.uniforms;if(vt.useProgram(an.program)&&(Gi=!0,on=!0,Is=!0),X.id!==y&&(y=X.id,on=!0),Gi||v!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Te.setValue(L,"projectionMatrix",T.projectionMatrix),Te.setValue(L,"viewMatrix",T.matrixWorldInverse);let tn=Te.map.cameraPosition;tn!==void 0&&tn.setValue(L,pt.setFromMatrixPosition(T.matrixWorld)),wt.logarithmicDepthBuffer&&Te.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,on=!0,Is=!0)}if(V.isSkinnedMesh){Te.setOptional(L,V,"bindMatrix"),Te.setOptional(L,V,"bindMatrixInverse");let Je=V.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Te.setValue(L,"boneTexture",Je.boneTexture,Ot))}V.isBatchedMesh&&(Te.setOptional(L,V,"batchingTexture"),Te.setValue(L,"batchingTexture",V._matricesTexture,Ot),Te.setOptional(L,V,"batchingIdTexture"),Te.setValue(L,"batchingIdTexture",V._indirectTexture,Ot),Te.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&Te.setValue(L,"batchingColorTexture",V._colorsTexture,Ot));let pn=W.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&nt.update(V,W,an),(on||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,Te.setValue(L,"receiveShadow",V.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fn.envMap.value=xt,fn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),on&&(Te.setValue(L,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Au(fn,Is),et&&X.fog===!0&&Q.refreshFogUniforms(fn,et),Q.refreshMaterialUniforms(fn,X,z,k,p.state.transmissionRenderTarget[T.id]),Ss.upload(L,xc(Lt),fn,Ot)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ss.upload(L,xc(Lt),fn,Ot),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(L,"center",V.center),Te.setValue(L,"modelViewMatrix",V.modelViewMatrix),Te.setValue(L,"normalMatrix",V.normalMatrix),Te.setValue(L,"modelMatrix",V.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Je=X.uniformsGroups;for(let tn=0,Oo=Je.length;tn<Oo;tn++){let Si=Je[tn];$t.update(Si,an),$t.bind(Si,an)}}return an}function Au(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Ru(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,H,W){let X=gt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),gt.get(T.texture).__webglTexture=H,gt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let W=gt.get(T);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};let Cu=L.createFramebuffer();this.setRenderTarget=function(T,H=0,W=0){U=T,R=H,I=W;let X=!0,V=null,et=!1,ut=!1;if(T){let xt=gt.get(T);if(xt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(xt.__webglFramebuffer===void 0)Ot.setupRenderTarget(T);else if(xt.__hasExternalTextures)Ot.rebindTextures(T,gt.get(T.texture).__webglTexture,gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Pt=T.depthTexture;if(xt.__boundDepthTexture!==Pt){if(Pt!==null&&gt.has(Pt)&&(T.width!==Pt.image.width||T.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ut=!0);let Bt=gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[H])?V=Bt[H][W]:V=Bt[H],et=!0):T.samples>0&&Ot.useMultisampledRTT(T)===!1?V=gt.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?V=Bt[W]:V=Bt,b.copy(T.viewport),C.copy(T.scissor),A=T.scissorTest}else b.copy(rt).multiplyScalar(z).floor(),C.copy(ot).multiplyScalar(z).floor(),A=Rt;if(W!==0&&(V=Cu),vt.bindFramebuffer(L.FRAMEBUFFER,V)&&X&&vt.drawBuffers(T,V),vt.viewport(b),vt.scissor(C),vt.setScissorTest(A),et){let xt=gt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,xt.__webglTexture,W)}else if(ut){let xt=H;for(let Ft=0;Ft<T.textures.length;Ft++){let Bt=gt.get(T.textures[Ft]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ft,Bt.__webglTexture,W,xt)}}else if(T!==null&&W!==0){let xt=gt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(T,H,W,X,V,et,ut,yt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){vt.bindFramebuffer(L.FRAMEBUFFER,xt);try{let Ft=T.textures[yt],Bt=Ft.format,Pt=Ft.type;if(!wt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-X&&W>=0&&W<=T.height-V&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+yt),L.readPixels(H,W,X,V,At.convert(Bt),At.convert(Pt),et))}finally{let Ft=U!==null?gt.get(U).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,H,W,X,V,et,ut,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt)if(H>=0&&H<=T.width-X&&W>=0&&W<=T.height-V){vt.bindFramebuffer(L.FRAMEBUFFER,xt);let Ft=T.textures[yt],Bt=Ft.format,Pt=Ft.type;if(!wt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+yt),L.readPixels(H,W,X,V,At.convert(Bt),At.convert(Pt),0);let fe=U!==null?gt.get(U).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,fe);let Ae=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ah(L,Ae,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(ee),L.deleteSync(Ae),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,W=0){let X=Math.pow(2,-W),V=Math.floor(T.image.width*X),et=Math.floor(T.image.height*X),ut=H!==null?H.x:0,yt=H!==null?H.y:0;Ot.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,ut,yt,V,et),vt.unbindTexture()};let Iu=L.createFramebuffer(),Pu=L.createFramebuffer();this.copyTextureToTexture=function(T,H,W=null,X=null,V=0,et=null){et===null&&(V!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=V,V=0):et=0);let ut,yt,xt,Ft,Bt,Pt,ee,fe,Ae,Me=T.isCompressedTexture?T.mipmaps[et]:T.image;if(W!==null)ut=W.max.x-W.min.x,yt=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Ft=W.min.x,Bt=W.min.y,Pt=W.isBox3?W.min.z:0;else{let pn=Math.pow(2,-V);ut=Math.floor(Me.width*pn),yt=Math.floor(Me.height*pn),T.isDataArrayTexture?xt=Me.depth:T.isData3DTexture?xt=Math.floor(Me.depth*pn):xt=1,Ft=0,Bt=0,Pt=0}X!==null?(ee=X.x,fe=X.y,Ae=X.z):(ee=0,fe=0,Ae=0);let me=At.convert(H.format),Lt=At.convert(H.type),Ee;H.isData3DTexture?(Ot.setTexture3D(H,0),Ee=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ot.setTexture2DArray(H,0),Ee=L.TEXTURE_2D_ARRAY):(Ot.setTexture2D(H,0),Ee=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let oe=L.getParameter(L.UNPACK_ROW_LENGTH),an=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gi=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),Is=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ft),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pt);let Te=T.isDataArrayTexture||T.isData3DTexture,fn=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let pn=gt.get(T),Je=gt.get(H),tn=gt.get(pn.__renderTarget),Oo=gt.get(Je.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,tn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Oo.__webglFramebuffer);for(let Si=0;Si<xt;Si++)Te&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(T).__webglTexture,V,Pt+Si),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(H).__webglTexture,et,Ae+Si)),L.blitFramebuffer(Ft,Bt,ut,yt,ee,fe,ut,yt,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||gt.has(T)){let pn=gt.get(T),Je=gt.get(H);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Iu),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pu);for(let tn=0;tn<xt;tn++)Te?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,V,Pt+tn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,V),fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,et,Ae+tn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,et),V!==0?L.blitFramebuffer(Ft,Bt,ut,yt,ee,fe,ut,yt,L.COLOR_BUFFER_BIT,L.NEAREST):fn?L.copyTexSubImage3D(Ee,et,ee,fe,Ae+tn,Ft,Bt,ut,yt):L.copyTexSubImage2D(Ee,et,ee,fe,Ft,Bt,ut,yt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ee,et,ee,fe,Ae,ut,yt,xt,me,Lt,Me.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Ee,et,ee,fe,Ae,ut,yt,xt,me,Me.data):L.texSubImage3D(Ee,et,ee,fe,Ae,ut,yt,xt,me,Lt,Me):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,ee,fe,ut,yt,me,Lt,Me.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,ee,fe,Me.width,Me.height,me,Me.data):L.texSubImage2D(L.TEXTURE_2D,et,ee,fe,ut,yt,me,Lt,Me);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gi),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Is),et===0&&H.generateMipmaps&&L.generateMipmap(Ee),vt.unbindTexture()},this.initRenderTarget=function(T){gt.get(T).__webglFramebuffer===void 0&&Ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ot.setTextureCube(T,0):T.isData3DTexture?Ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ot.setTexture2DArray(T,0):Ot.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){R=0,I=0,U=null,vt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var mt=Math.PI*2,St=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),ft=(r,t,e)=>r+(t-r)*e,ht=(r,t,e)=>{let n=St((e-r)/(t-r));return n*n*(3-2*n)},Wt=(r,t,e,n)=>ft(r,t,1-Math.exp(-e*n)),ye=r=>Math.atan2(Math.sin(r),Math.cos(r)),ru=(r,t,e)=>r+St(ye(t-r),-e,e);function Fe(r){let t=r>>>0,e=()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+(i-n)*e(),e.pick=n=>n[Math.floor(e()*n.length)],e}var go=(r,t)=>{let e=Math.imul(r,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function te(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n,a=i*i*(3-2*i),o=s*s*(3-2*s);return ft(ft(go(e,n),go(e+1,n),a),ft(go(e,n+1),go(e+1,n+1),a),o)*2-1}var vi=(r,t,e=3)=>{let n=0,i=.5;for(let s=0;s<e;s++)n+=i*te(r,t),r=r*2.03+17.1,t=t*2.03-9.7,i*=.5;return n};var ge=150,Kl=-.24,Ql=new O(-.42,1,.34).normalize(),xe={uTime:{value:0},uGobo:{value:null},uSun:{value:Ql},uHawk:{value:new _e(0,0,0,0)},uTrail:{value:null},uFocus:{value:new O(0,0,-1)},uCut:{value:0},uHeight:{value:null},uDapple:{value:1},uCover:{value:new _e(0,0,0,0)},uPond:{value:null},uPondAt:{value:new O(1e6,1e6,1)},uPools:{value:Array.from({length:6},()=>new O(0,0,0))}};function au(){let t=document.createElement("canvas"),e=t.getContext("2d"),n=Fe(5);t.width=t.height=512,e.fillStyle="#000",e.fillRect(0,0,512,512),e.globalCompositeOperation="lighter";for(let s=0;s<26;s++){let a=n()*512,o=n()*512,l=n.range(14,58),c=5+n()*22;for(let h=0;h<c;h++){let u=n()*mt,d=Math.sqrt(n())*l,f=n.range(3,15),x=n.range(.25,.8);for(let g of[-512,0,512])for(let m of[-512,0,512]){let p=a+Math.cos(u)*d+g,w=o+Math.sin(u)*d+m;if(p<-20||w<-20||p>532||w>532)continue;let M=e.createRadialGradient(p,w,0,p,w,f);M.addColorStop(0,`rgba(255,255,255,${x})`),M.addColorStop(.55,`rgba(255,255,255,${x*.8})`),M.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=M,e.beginPath(),e.ellipse(p,w,f,f*.8,u,0,mt),e.fill()}}}let i=new sn(t);return i.wrapS=i.wrapT=gn,i.anisotropy=4,i}var ou=`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`,Jg=`
uniform float uTime, uCut, uDapple; uniform vec4 uCover;${ou} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk; uniform vec3 uPools[6];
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
float jDapple(vec3 w) {
  vec2 p = w.xz - uSun.xz / uSun.y * w.y;
  vec2 sway = vec2(sin(uTime * .42 + p.y * .06), cos(uTime * .31 + p.x * .05)) * .32 + jWind * jGust(p) * .55;
  float a = texture2D(uGobo, (p + sway) / 38.).r, b = texture2D(uGobo, (p.yx - sway * 1.7) / 61. + .37).r;
  float d = smoothstep(.10, .62, a * .75 + b * .6);
  // A break in the canopy keeps prey readable without drawing a marker on it.
  for (int i = 0; i < 6; i++) d = max(d, uPools[i].z * smoothstep(1.5, .45, length(w.xz - uPools[i].xy + sway * .3)));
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
float jDither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,Kg=Yt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;");function de(r,t={}){let e=(i,s)=>{Object.assign(i.uniforms,xe,t.uniforms);let a=t.sway?`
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
      vec4 jtr = texture2D(uTrail, jw.xz / ${ge.toFixed(1)} + .5);
      float jb = jtr.b * smoothstep(.05, .5, jh); jb += jb * (1. - jb) * .4 * sin(uTime * 8.5 + jo.x * 3. + jo.z * 2.); // springs back with a quiver
      jp.xz += (jtr.rg * 2. - 1.) * jb * min(jh, 1.6) * .95; jp.y -= jb * min(jh, 1.4) * .5;
      #ifdef USE_INSTANCING
        jp = (transpose(mat3(instanceMatrix)) * jp) / (js * js);
      #endif
      transformed += jp;`:"";if(i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform sampler2D uTrail, uHeight; vec3 jOrigin = vec3(0.);
${ou}
${t.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vertex||""}
${a}`),s)return;t.vertexNormal&&(i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vertexNormal}`));let o=i.fragmentShader.replace("#include <common>",`#include <common>
${t.fragmentHead||""}`).replace("void main() {",`${Jg}
void main() {`).replace("#include <lights_fragment_begin>",`float jSunlight = jDapple(jWorld());
${Kg}`);t.cut&&(o=o.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      { vec3 v = -vViewPosition; float along = dot(v, uFocus) / dot(uFocus, uFocus);
        float keep = smoothstep(1.2, 3.4, length(v));
        if (along < .93) keep = min(keep, mix(1., smoothstep(.9, 2.6, length(v - uFocus * along)), uCut));
        if (keep < .98 && jDither(gl_FragCoord.xy) > keep) discard; }`)),t.color&&(o=o.replace("#include <map_fragment>",`#include <map_fragment>
${t.color}`)),t.normal&&(o=o.replace("#include <normal_fragment_maps>",t.normal)),t.rough&&(o=o.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.rough}`));let l=t.leaf?`
      { float through = max(0., dot(-normal, directLight.direction)); float look = pow(max(0., dot(normalize(-vViewPosition), directLight.direction)), 3.);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.25, .35) * directLight.color * (through * .34 + look * .12) * ${t.leaf.toFixed(2)}; }`:"";t.tag!=="water"&&(o=o.replace("#include <opaque_fragment>",`{ vec3 jw = jWorld(); float jsub = ${Kl} - jw.y;
      if (jsub > 0. && jsub < 3.) { // under the stream: light nets, then green-brown water swallowing what is deep
        vec3 to = cameraPosition - jw; float path = jsub * (1. + length(to) / max(.3, to.y)) * .62; vec3 keep = exp(-vec3(1.75, 1.05, 2.0) * path);
        outgoingLight *= 1. + jCaustic(jw.xz + jSwell(jw.xz) * .02 + jPond(jw.xz).xy * .25 - uSun.xz * jsub) * (.18 + jSunlight * 1.3) * smoothstep(0., .12, jsub) * exp(-jsub * .9);
        outgoingLight = outgoingLight * keep + vec3(.034, .046, .022) * (.45 + .55 * jSunlight) * (1. - keep); }
      else outgoingLight *= mix(${t.tag==="ground"||t.tag==="rock"?".62":"1."}, 1., smoothstep(-.02, .24, -jsub - .02 * sin(uTime * 1.15 + jw.z * .9)));
      outgoingLight *= mix(1., jHawk(jw.xz - uSun.xz / uSun.y * jw.y), .88);
      // While a hawk is about, sun breaks through onto the nearest thicket that hides the python.
      if (uCover.w > 0.) { float d = length(jw.xz - uCover.xy) / uCover.z; outgoingLight += (diffuseColor.rgb * 1.5 + vec3(.012, .02, .004)) * vec3(1., .95, .45) * uCover.w * (1. - smoothstep(.82, 1.1, d)) * (.62 + .38 * sin(uTime * 4.2)); } }
#include <opaque_fragment>`)),o=o.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${l}
${t.end||""}`),i.fragmentShader=o};r.onBeforeCompile=i=>e(i,!1);let n=`jungle-${t.tag||""}-${t.sway||0}-${t.leaf||0}-${t.cut?1:0}`;if(r.customProgramCacheKey=()=>n,t.sway||t.vertex){let i=new ps({depthPacking:lo,map:r.map,alphaTest:r.alphaTest,side:r.side});i.onBeforeCompile=s=>e(s,!0),i.customProgramCacheKey=()=>n+"-depth",r.userData.depth=i}return r}var xo=class{constructor(t=256){this.n=t,this.data=new Uint8Array(t*t*4);for(let e=0;e<t*t;e++)this.data[e*4]=this.data[e*4+1]=128;this.level=new Float32Array(t*t),this.live=new Set,this.texture=new Pn(this.data,t,t,He),this.texture.minFilter=this.texture.magFilter=Ge,this.texture.needsUpdate=!0,xe.uTrail.value=this.texture}press(t,e,n,i){let s=this.n,a=s/ge,o=(t/ge+.5)*s-.5,l=(e/ge+.5)*s-.5,c=n*a;for(let h=Math.max(0,Math.ceil(l-c));h<=Math.min(s-1,l+c);h++)for(let u=Math.max(0,Math.ceil(o-c));u<=Math.min(s-1,o+c);u++){let d=u-o,f=h-l,x=Math.hypot(d,f)/c;if(x>=1)continue;let g=h*s+u,m=i*(1-x*x);if(m<this.level[g])continue;this.level[g]=m,this.live.add(g);let p=Math.hypot(d,f)||1;this.data[g*4]=128+d/p*120,this.data[g*4+1]=128+f/p*120,this.data[g*4+2]=m*255}}update(t){if(!this.live.size)return;let e=Math.exp(-t*.55);for(let n of this.live)(this.level[n]*=e)<.012&&(this.level[n]=0,this.live.delete(n)),this.data[n*4+2]=this.level[n]*255;this.texture.needsUpdate=!0}clear(){this.live.clear(),this.level.fill(0);for(let t=0;t<this.level.length;t++)this.data[t*4+2]=0;this.texture.needsUpdate=!0}};function _i(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new jt,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=lu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let x=lu(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function lu(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ie(a,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let g=h.getComponent(d,x);o.setComponent(d+u,x,g)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var se={x:18,z:12,corner:5},Re=60,ae=Kl,Ne=257,Ce=1024,je=r=>7.5+4.6*Math.sin(r*.062)+1.7*Math.sin(r*.16+1),yo=r=>2.35+.5*Math.sin(r*.13+2);function un(r,t){let e=je(t+.5)-je(t-.5);return Math.abs(r-je(t))/Math.sqrt(1+e*e)-yo(t)}function Qe(r,t){let e=Math.abs(r)-se.x+se.corner,n=Math.abs(t)-se.z+se.corner;return Math.hypot(Math.max(e,0),Math.max(n,0))+Math.min(Math.max(e,n),0)-se.corner}function Qg(r,t){let e=un(r,t),n=Qe(r,t),i=.34+vi(r*.055,t*.055,3)*ft(.45,1.7,ht(0,14,n))+vi(r*.22+40,t*.22,2)*.24;i=Math.max(i,.06+i*.25);let s=Math.hypot(r,t);i+=ht(Re-6,Re+12,s)*3.2;let a=-.62-.55*ht(-.7,-2.1,e)+te(r*.5,t*.5)*.09;return ft(a,i,ht(-1.5,1.1,e+te(r*.35,t*.35)*.35))}var tc=132,cu=768,t0=(r,t,e,n,i)=>{let s=St((n/e+.5)*t-.5,0,t-1.001),a=St((i/e+.5)*t-.5,0,t-1.001),o=s|0,l=a|0,c=s-o,h=a-l,u=l*t+o;return(r[u]*(1-c)+r[u+1]*c)*(1-h)+(r[u+t]*(1-c)+r[u+t+1]*c)*h};function vo(r,t){let e=new Float32Array(t*t),n=new Float32Array(t),i=new Int32Array(t),s=new Float32Array(t+1);for(let o=0;o<t*t;o++)e[o]=r[o]?0:1e9;let a=(o,l)=>{for(let h=0;h<t;h++)n[h]=e[o+h*l];let c=0;i[0]=0,s[0]=-1e18,s[1]=1e18;for(let h=1;h<t;h++){let u;for(;(u=(n[h]+h*h-n[i[c]]-i[c]*i[c])/(2*h-2*i[c]))<=s[c];)c--;c++,i[c]=h,s[c]=u,s[c+1]=1e18}for(let h=0,u=0;h<t;h++){for(;s[u+1]<h;)u++;e[o+h*l]=(h-i[u])**2+n[i[u]]}};for(let o=0;o<t;o++)a(o,t);for(let o=0;o<t;o++)a(o*t,1);for(let o=0;o<t*t;o++)e[o]=Math.sqrt(e[o]);return e}var _o=class r{constructor(){this.ground=new Float32Array(Ne*Ne);for(let t=0;t<Ne;t++)for(let e=0;e<Ne;e++)this.ground[t*Ne+e]=Qg((e/(Ne-1)-.5)*ge,(t/(Ne-1)-.5)*ge);this.top=new Float32Array(Ce*Ce);for(let t=0;t<Ce;t++)for(let e=0;e<Ce;e++)this.top[t*Ce+e]=this.groundHeight((e/(Ce-1)-.5)*ge,(t/(Ce-1)-.5)*ge);this.solids=[],this.layout()}static sample(t,e,n,i){let s=St((n/ge+.5)*(e-1),0,e-1.001),a=St((i/ge+.5)*(e-1),0,e-1.001),o=s|0,l=a|0,c=s-o,h=a-l,u=l*e+o;return(t[u]*(1-c)+t[u+1]*c)*(1-h)+(t[u+e]*(1-c)+t[u+e+1]*c)*h}groundHeight(t,e){return r.sample(this.ground,Ne,t,e)}height(t,e){return r.sample(this.top,Ce,t,e)}stamp(t,e,n,i){let s=(Ce-1)/ge,a=(t/ge+.5)*(Ce-1),o=(n/ge+.5)*(Ce-1),l=i*s;for(let c=Math.max(0,Math.ceil(o-l));c<=Math.min(Ce-1,o+l);c++)for(let h=Math.max(0,Math.ceil(a-l));h<=Math.min(Ce-1,a+l);h++){let u=(h-a)**2+(c-o)**2;if(u<l*l){let d=c*Ce+h;this.top[d]=Math.max(this.top[d],e+Math.sqrt(l*l-u)/s)}}}layout(){let t=Fe(77),e=(s,a,o,l)=>l.every(c=>Math.hypot(c.x-s,c.z-a)>c.r+o);this.trees=[],this.cover=[],this.rocks=[];let n=(s,a,o)=>{Qe(s,a)>o+1.6&&un(s,a)>o+.6&&e(s,a,o+2.6,this.trees)&&this.trees.push({x:s,z:a,r:o,kind:Math.floor(t()*3),turn:t()*mt,tall:t.range(.9,1.2)})};for(let s=0;s<70;s++){let a=t()*mt,o=t.range(3,9);n(Math.cos(a)*(se.x+o),Math.sin(a)*(se.z+o),t.range(.8,1.6))}for(let s=0;s<260;s++){let a=t()*mt,o=Math.sqrt(t())*Re;n(Math.cos(a)*o,Math.sin(a)*o,t.range(.8,2))}for(let s=0;s<90;s++){let a=s/90*mt,o=Re+t.range(1,11);n(Math.cos(a)*o,Math.sin(a)*o,t.range(1,2.2))}for(let s of this.trees)this.solids.push({x:s.x,z:s.z,r:s.r*1.25});for(let s=0;s<900&&this.cover.length<17;s++){let a=t()*mt,o=Math.sqrt(t())*(Re-6),l=Math.cos(a)*o,c=Math.sin(a)*o,h=t.range(3.6,5);Qe(l,c)>h+.8&&un(l,c)>h+.5&&this.cover.every(u=>Math.hypot(u.x-l,u.z-c)>15)&&this.trees.every(u=>Math.hypot(u.x-l,u.z-c)>u.r+2.2)&&this.cover.push({x:l,z:c,r:h})}for(let s=0;s<400&&this.rocks.length<64;s++){let a=t()<.62,o=t.range(-Re,Re),l=t()<.5?-1:1,c=a?je(o)+l*(yo(o)+t.range(-.9,1.6)):t.range(-Re,Re),h=Qe(c,o)<1.5,u=h?t.range(.28,.5):t.range(.6,1.9);Math.hypot(c,o)>Re||h&&!a||!e(c,o,u+.5,this.trees)||!e(c,o,u+1,this.cover)||!e(c,o,u+.8,this.rocks)||(this.rocks.push({x:c,z:o,r:u,kind:Math.floor(t()*5),turn:t()*mt}),this.rocks.at(-1).low=h,h||this.solids.push({x:c,z:o,r:u*.88}))}this.logs=[];for(let s=0;s<300&&this.logs.length<9;s++){let a=t()*mt,o=t.range(24,Re-6),l=Math.cos(a)*o,c=Math.sin(a)*o;if(Qe(l,c)<5||un(l,c)<4||!e(l,c,4.5,this.trees)||!e(l,c,3,this.cover)||!e(l,c,3,this.rocks)||!e(l,c,10,this.logs))continue;let h=t()*mt,u=this.logs.length%3===2,d=t.range(2.1,2.7);if(this.logs.push({x:l,z:c,r:2,turn:h,stump:u,scale:d}),u)this.solids.push({x:l,z:c,r:1.5});else for(let f=-3;f<=3;f++)this.solids.push({x:l+Math.cos(h)*f*.42*d,z:c-Math.sin(h)*f*.42*d,r:.62})}this.roots=[];let i=(s,a,o,l,c,h)=>{let u=[],d=t.range(-.05,.05),f=o;for(let x=0;x<=l;x+=.3){let g=x/l,m=c*Math.pow(1-g,.75)+.035,p=this.groundHeight(s,a);u.push({x:s,y:p-m*(h?.42:.2)+Math.max(0,te(x*.5+s,a))*m*.6-ht(.8,1,g)*m*1.4,z:a,r:m}),f+=d+te(x*.55+o*9,l)*.16,s+=Math.cos(f)*.3,a+=Math.sin(f)*.3}for(let x of u)this.stamp(x.x,x.y,x.z,x.r);this.roots.push(u)};for(let s of this.trees)if(Math.hypot(s.x,s.z)<Re){let a=Qe(s.x,s.z)<9,o=a?5:3;for(let l=0;l<o;l++){let c=s.turn+(l+t.range(-.25,.25))/o*mt;i(s.x+Math.cos(c)*s.r*1.15,s.z+Math.sin(c)*s.r*1.15,c,t.range(3.5,a?11:7),s.r*t.range(.2,.3),!1)}}i(-19,-5,.32,15,.27,!0),i(-5,13,-1.05,11,.25,!0),i(17,8.5,-2.75,9,.24,!0),i(-14,13,-.9,10,.2,!0)}solidify(t){let e=cu,n=tc/e,i=new Uint8Array(e*e),s=p=>Math.floor((p/tc+.5)*e),a=(Ce-1)/ge,o=new O;for(let{geometry:p,matrix:w,low:M}of t){if(Math.hypot(w.elements[12],w.elements[14])>Re+4)continue;let _=p.attributes.position,E=p.index,R=new Float32Array(_.count*3);for(let I=0;I<_.count;I++)o.fromBufferAttribute(_,I).applyMatrix4(w).toArray(R,I*3);for(let I=0;I<E.count;I+=3){let U=E.getX(I)*3,y=E.getX(I+1)*3,v=E.getX(I+2)*3;if(Math.min(R[U+1],R[y+1],R[v+1])>3)continue;let b=Math.max(Math.hypot(R[U]-R[y],R[U+1]-R[y+1],R[U+2]-R[y+2]),Math.hypot(R[v]-R[y],R[v+1]-R[y+1],R[v+2]-R[y+2]),Math.hypot(R[U]-R[v],R[U+1]-R[v+1],R[U+2]-R[v+2])),C=Math.min(40,Math.ceil(b/.11));for(let A=0;A<=C;A++)for(let D=0;D<=C-A;D++){let N=A/C,F=D/C,k=1-N-F,z=R[U]*k+R[y]*N+R[v]*F,q=R[U+1]*k+R[y+1]*N+R[v+1]*F,j=R[U+2]*k+R[y+2]*N+R[v+2]*F,rt=Math.max(this.groundHeight(z,j),ae-.35);if(!(q<rt||q>rt+1.5))if(M||q<rt+.2){let ot=Math.round((z/ge+.5)*(Ce-1)),Rt=Math.round((j/ge+.5)*(Ce-1));ot>=0&&Rt>=0&&ot<Ce&&Rt<Ce&&(this.top[Rt*Ce+ot]=Math.max(this.top[Rt*Ce+ot],q))}else{let ot=s(z),Rt=s(j);ot>=0&&Rt>=0&&ot<e&&Rt<e&&(i[Rt*e+ot]=1)}}}}let l=1.05/n,c=vo(i,e),h=new Uint8Array(e*e),u=[s(-9)+s(5)*e];h[u[0]]=1;for(let p=0;p<u.length;p++){let w=u[p],M=w%e;for(let _ of[M?w-1:-1,M<e-1?w+1:-1,w-e,w+e])_>=0&&_<e*e&&!h[_]&&c[_]>l&&(h[_]=1,u.push(_))}let d=vo(h,e),f=new Uint8Array(e*e),x=new Uint8Array(e*e);for(let p=0;p<e*e;p++)f[p]=d[p]>l-.5?1:0,x[p]=1-f[p];let g=vo(f,e),m=vo(x,e);this.field=new Float32Array(e*e);for(let p=0;p<e*e;p++)this.field[p]=(g[p]>0?g[p]-.5:.5-m[p])*n;this.mesh=c}clearance(t,e){return Math.min(this.field?t0(this.field,cu,tc,t,e):9,Re-Math.hypot(t,e))}away(t,e,n){let s=this.clearance(t+.16,e)-this.clearance(t-.16,e),a=this.clearance(t,e+.16)-this.clearance(t,e-.16),o=Math.hypot(s,a)||1;return n.x=s/o,n.z=a/o,n}resolve(t,e){let n=!1,i=this.push||(this.push={});for(let s=0;s<4;s++){let a=this.clearance(t.x,t.z);if(a>=e-.001)break;this.away(t.x,t.z,i),t.x+=i.x*(e-a),t.z+=i.z*(e-a),n=!0}return n}coverAt(t,e){let n=0;for(let i of this.cover)n=Math.max(n,ht(i.r+.2,i.r-1.2,Math.hypot(i.x-t,i.z-e)));return n}};function xr(r,t,e,n=.12){let i=r.length,s=new Float32Array(i*(t+1)*3),a=new Float32Array(i*(t+1)*2),o=[],l=x=>r[St(x,0,i-1)],c=new O,h=new O,u=new O,d=0;for(let x=0;x<i;x++){let g=l(x-1),m=l(x+1),p=l(x);c.set(m.x-g.x,m.y-g.y,m.z-g.z).normalize(),h.set(0,1,0),Math.abs(c.y)>.9&&h.set(1,0,0),u.crossVectors(c,h).normalize(),h.crossVectors(u,c),x&&(d+=Math.hypot(p.x-l(x-1).x,p.y-l(x-1).y,p.z-l(x-1).z));for(let w=0;w<=t;w++){let M=w/t*mt,_=p.r*(1+n*(te(Math.cos(M)*1.4+d*.5+p.r*90,Math.sin(M)*1.4+d*.3)+.5*te(Math.cos(M)*3+d*1.4,Math.sin(M)*3))),E=x*(t+1)+w,R=Math.cos(M)*_,I=Math.sin(M)*_;if(s[E*3]=p.x+u.x*R+h.x*I,s[E*3+1]=p.y+u.y*R+h.y*I,s[E*3+2]=p.z+u.z*R+h.z*I,a[E*2]=w/t*Math.max(1,Math.round(p.r*mt*e)),a[E*2+1]=d*e,x<i-1&&w<t){let U=E+t+1;o.push(E,E+1,U,E+1,U+1,U)}}}let f=new jt;return f.setAttribute("position",new ie(s,3)),f.setAttribute("uv",new ie(a,2)),f.setIndex(o),f.computeVertexNormals(),f}var Mo="uniform sampler2D uMoss, uMossN; varying vec2 vJ; float jMoss; vec3 jUp;",vr=r=>({uMoss:{value:r.moss_d},uMossN:{value:r.moss_n}}),So=(r,t="1.1")=>`
  { vec3 w = transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); jUp = normalize((vec4(normalize(vNormal), 0.) * viewMatrix).xyz);
    vec4 m = texture2D(uMoss, w.xz / ${t} + w.y * .4);
    float n = texture2D(uMoss, w.xz * .11 + w.y * .07).g;
    jMoss = smoothstep(.15, .75, jUp.y * .9 + n * 1.5 - .55 + ${r}) * smoothstep(.05, .5, m.g + .25);
    diffuseColor.rgb = mix(diffuseColor.rgb, m.rgb * vec3(.95, 1.12, .62), jMoss); }`;function hu(r,t){let e=new rn(ge,ge,Ne-1,Ne-1);e.rotateX(-Math.PI/2);let n=e.attributes.position,i=new Float32Array(Ne*Ne*3),s=new Uint16Array(Ne*Ne*4),a=Pi.toHalfFloat;for(let h=0;h<Ne*Ne;h++){let u=n.getX(h),d=n.getZ(h),f=r.ground[h],x=un(u,d),g=Qe(u,d);n.setY(h,f);let m=ht(-.22,.16,vi(u*.09+7,d*.09,3)+ht(4.5,.5,x)*.16-.02);i[h*3]=m,i[h*3+1]=ht(1.5,-.3,x),i[h*3+2]=.82+.3*vi(u*.3,d*.3,2);let p=ht(-.26,.16,vi(u*.16+90,d*.16,3)+.06)*ht(.1,.9,x);p*=g<0?.4+.3*ht(-3,0,g):ft(.62,1,ht(0,5,g));for(let w of r.trees){let M=Math.hypot(w.x-u,w.z-d);M<w.r+1&&(p*=ht(w.r*.9,w.r+1,M))}s[h*4]=a(f),s[h*4+1]=a(p),s[h*4+2]=a(m),s[h*4+3]=a(1)}e.setAttribute("aMix",new ie(i,3)),e.computeVertexNormals();let o=new Pn(s,Ne,Ne,He,Un);o.minFilter=o.magFilter=Ge,o.needsUpdate=!0,xe.uHeight.value=o;let l=e.attributes.uv;for(let h=0;h<Ne*Ne;h++)l.setXY(h,n.getX(h)/7.5,n.getZ(h)/7.5);let c=new ue({map:t.ground_d,normalMap:t.ground_n,roughness:.96,normalScale:new Xt(1,1)});return de(c,{tag:"ground",uniforms:vr(t),vertexHead:"attribute vec3 aMix; varying vec3 vMix;",vertex:"vMix = aMix;",fragmentHead:"uniform sampler2D uMoss, uMossN; varying vec3 vMix; float jMoss; vec2 jBend;",color:`{
      // Seen through moving water the stream bed shifts and shivers.
      vec3 jw = jWorld(); float under = clamp(${ae} - jw.y, 0., .9); jBend = (jSwell(jw.xz) * .05 + jPond(jw.xz).xy * .55) * under / 7.5; vec2 jUv = vMapUv + jBend; diffuseColor.rgb = texture2D(map, jUv).rgb;
      vec2 q = mat2(.8, -.6, .6, .8) * jUv * .43 + .3;
      vec3 far = texture2D(map, q).rgb; diffuseColor.rgb = mix(diffuseColor.rgb, far, .32);
      vec3 m = texture2D(uMoss, jUv * 2.1).rgb;
      jMoss = smoothstep(.32, .68, vMix.x + (m.g - .3) * .9 - dot(diffuseColor.rgb, vec3(.5)) * .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, m * vec3(1.0, 1.32, .62), jMoss * .92);
      diffuseColor.rgb *= vMix.z * mix(1., .62, vMix.y); }`,rough:"roughnessFactor = mix(roughnessFactor, .42, vMix.y);",normal:"normal = normalize(tbn * (mix(texture2D(normalMap, vNormalMapUv + jBend).xyz, texture2D(uMossN, (vNormalMapUv + jBend) * 2.1).xyz, jMoss) * 2. - 1.));"}),uu(e,c,6,!1)}function _r(r,t=".0",e=!0,n="bark"){return de(new ue({map:r.bark_d,normalMap:r.bark_n,roughness:.92}),{tag:n+t,cut:e,uniforms:vr(r),fragmentHead:Mo.replace("varying vec2 vJ;",""),color:So(t)})}function uu(r,t,e,n){let i=r.attributes.position.array,s=r.index.array,a=Array.from({length:e*e},()=>[]),o=new ze;for(let l=0;l<s.length;l+=3){let c=h=>St(((i[s[l]*3+h]+i[s[l+1]*3+h]+i[s[l+2]*3+h])/3/ge+.5)*e|0,0,e-1);a[c(2)*e+c(0)].push(s[l],s[l+1],s[l+2])}for(let l of a){if(!l.length)continue;let c=new jt,h=new vn,u=new O;for(let f in r.attributes)c.setAttribute(f,r.attributes[f]);c.setIndex(l);for(let f of l)h.expandByPoint(u.fromArray(i,f*3));c.boundingBox=h,c.boundingSphere=h.getBoundingSphere(new wn);let d=new Qt(c,t);d.castShadow=n,d.receiveShadow=!0,o.add(d)}return o}function du(r,t){return uu(_i(r.roots.map(e=>xr(e,7,.45))),_r(t,".12",!1,"root"),6,!0)}function fu(r,t){let e=[],n=Fe(12),i=(a,o)=>{let l=se.x-se.corner,c=se.z-se.corner,h=se.corner,u=h*Math.PI/2,d=4*(l+c)+4*u,f=(a%1+1)%1*d,x=[[2*c,1,0,0,1],[u,1,1,0],[2*l,0,1,-1,0],[u,-1,1,1],[2*c,-1,0,0,-1],[u,-1,-1,2],[2*l,0,-1,1,0],[u,1,-1,3]];for(let g of x){if(f>g[0]){f-=g[0];continue}if(g.length===5)return[g[1]*(se.x+o)+g[3]*(f-l),g[2]*(se.z+o)+g[4]*(f-c)];let m=(g[3]+f/u)*Math.PI/2;return[g[1]*l+Math.cos(m)*(h+o),g[2]*c+Math.sin(m)*(h+o)]}return[se.x,0]};for(let a=0;a<3;a++){let o=[],c=[.5,.3,.24][a];for(let h=0;h<=300;h++){let u=h/300,d=Math.sin(u*mt*(5+a*2)+a*2)*(a?.42:.14),[f,x]=i(u,.75+(a-.6)*.24+d),g=Math.max(r.groundHeight(f,x),ae-.1);o.push({x:f,z:x,y:g+c*.35+(a?.22+.3*Math.sin(u*mt*(7+a*3)+a):0),r:c*(1+.28*Math.sin(u*mt*6+a)*Math.cos(u*mt))})}e.push(xr(o,10,.4,.2))}for(let a=0;a<40;a++){let o=n(),[l,c]=i(o,.8),h=n()*mt,u=n.range(1.2,2.6),d=[],f=Math.max(r.groundHeight(l,c),ae)+.35;for(let x=0;x<=7;x++){let g=x/7-.5;d.push({x:l+Math.cos(h)*g*u,z:c+Math.sin(h)*g*u*.6,y:f-g*g*2.4+.1,r:.13*(1-Math.abs(g))+.03})}e.push(xr(d,6,.6))}let s=new Qt(_i(e),_r(t,".34",!1,"ring"));return s.castShadow=s.receiveShadow=!0,s}var Vt=144,Ie=.13,e0=Vt*Ie,Es=1/60,n0=.42,yr=110;function i0(){let t=document.createElement("canvas"),e=t.getContext("2d"),n=e.createImageData(256,256),i=new Float32Array(256*256),s=Fe(2),a=Array.from({length:34},()=>[Math.round(s.range(-9,9)),Math.round(s.range(-9,9)),s()*mt]);t.width=t.height=256;for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=0;for(let d of a)u+=Math.sin((h*d[0]+c*d[1])/256*mt+d[2])/(2+Math.hypot(d[0],d[1]));i[c*256+h]=u}let o=(c,h)=>i[(h+256)%256*256+(c+256)%256];for(let c=0;c<256;c++)for(let h=0;h<256;h++){let u=(c*256+h)*4,d=(o(h-1,c)-o(h+1,c))*5,f=(o(h,c-1)-o(h,c+1))*5,x=1/Math.hypot(d,f,1);n.data[u]=127+d*x*127,n.data[u+1]=127+f*x*127,n.data[u+2]=127+x*127,n.data[u+3]=255}e.putImageData(n,0,0);let l=new sn(t);return l.wrapS=l.wrapT=gn,l}var ec=class{constructor(){let t=Vt*Vt;this.h=new Float32Array(t),this.v=new Float32Array(t),this.foam=new Float32Array(t),this.body=new Float32Array(t),this.last=new Float32Array(t),this.wet=new Uint8Array(t),this.cells=new Int32Array(0),this.data=new Uint16Array(t*4),this.texture=new Pn(this.data,Vt,Vt,He,Un),this.texture.minFilter=this.texture.magFilter=Ge,this.texture.needsUpdate=!0,this.x=this.z=1e6,this.rem=0,this.energy=0,this.seed=0,xe.uPond.value=this.texture}cell(t,e){let n=Math.round((t-this.x)/Ie+Vt/2-.5),i=Math.round((e-this.z)/Ie+Vt/2-.5);return n<1||i<1||n>Vt-2||i>Vt-2?-1:i*Vt+n}follow(t,e,n){let i=Math.round(t/Ie)*Ie,s=Math.round(e/Ie)*Ie;if(Math.abs(i-this.x)<2&&Math.abs(s-this.z)<2)return;let a=Math.round((i-this.x)/Ie),o=Math.round((s-this.z)/Ie);for(let c of["h","v","foam","last"]){let h=this[c],u=new Float32Array(Vt*Vt);for(let d=Math.max(0,-o);d<Math.min(Vt,Vt-o);d++)for(let f=Math.max(0,-a);f<Math.min(Vt,Vt-a);f++)u[d*Vt+f]=h[(d+o)*Vt+f+a];this[c]=u}this.x=i,this.z=s;let l=[];this.wet.fill(0);for(let c=1;c<Vt-1;c++)for(let h=1;h<Vt-1;h++){let u=c*Vt+h;n.height(i+(h+.5-Vt/2)*Ie,s+(c+.5-Vt/2)*Ie)<ae-.015?(this.wet[u]=1,l.push(u)):this.h[u]=this.v[u]=this.foam[u]=0}this.cells=Int32Array.from(l),xe.uPondAt.value.set(i,s,e0),this.energy=Math.max(this.energy,.001)}poke(t,e,n,i,s=0){let a=this.cell(t,e),o=Math.ceil(n/Ie);if(a<0)return;let l=a%Vt,c=a/Vt|0;for(let h=Math.max(1,c-o);h<=Math.min(Vt-2,c+o);h++)for(let u=Math.max(1,l-o);u<=Math.min(Vt-2,l+o);u++){let d=Math.hypot(u-l,h-c)*Ie/n,f=h*Vt+u;if(d<1&&this.wet[f]){let x=(1-d*d)**2;this.h[f]+=i*x,this.foam[f]=Math.min(1,this.foam[f]+s*x)}}this.energy=1}hold(t){let e=this.body,{c:n,y:i,r:s,s:a}=t,o=t.rings;e.fill(0);let l=!1;if(!n)return;for(let f=0;f<=o;f++){let x=i[f]-ae,g=s[f];if(x>g||x<-g*2.2)continue;let m=this.cell(n[f*3],n[f*3+2]);if(m<0||!this.wet[m])continue;l=!0;let p=Math.sqrt(Math.max(.05,1-Math.min(1,Math.max(0,x)/g)**2))*g+.07,w=Math.ceil(p/Ie),M=m%Vt,_=m/Vt|0,E=n[f*3],R=n[f*3+2];for(let I=Math.max(1,_-w);I<=Math.min(Vt-2,_+w);I++)for(let U=Math.max(1,M-w);U<=Math.min(Vt-2,M+w);U++){let y=this.x+(U+.5-Vt/2)*Ie-E,v=this.z+(I+.5-Vt/2)*Ie-R,b=Math.sqrt(y*y+v*v)/p;if(b<1){let C=(1-b*b)*g,A=I*Vt+U;C>e[A]&&(e[A]=C)}}}l&&(this.energy=1);let{h:c,foam:h,last:u,cells:d}=this;for(let f=0;f<d.length;f++){let x=d[f],g=e[x]-u[x];g&&(c[x]+=g*.42,h[x]=Math.min(1,h[x]+Math.max(0,Math.abs(g)-.004)*4)),u[x]=e[x]}}update(t,e,n){this.follow(e.pos.x,e.pos.z,n);let i=this.cells.length;if(!i)return;if(this.hold(e),(this.seed+=t)>.35){this.seed=0;let f=this.cells[Math.random()*i|0];this.h[f]+=(Math.random()-.5)*.012}if(this.energy<2e-4)return;let{h:s,v:a,foam:o,wet:l,cells:c,data:h}=this,u=Pi.toHalfFloat,d=2.1*2.1/(Ie*Ie)*Es;for(this.rem=Math.min(this.rem+t,Es*3);this.rem>=Es;){this.rem-=Es;let f=0;for(let x=0;x<i;x++){let g=c[x],m=s[g];a[g]=(a[g]+((l[g-1]?s[g-1]:m)+(l[g+1]?s[g+1]:m)+(l[g-Vt]?s[g-Vt]:m)+(l[g+Vt]?s[g+Vt]:m)-4*m)*d)*.984}for(let x=i-1;x>=0;x--){let g=c[x];s[g]=(s[g]+a[g]*Es)*.996;let m=o[g]+(o[g-Vt]-o[g])*n0/Ie*Es;o[g]=m*.9835;let p=Math.abs(s[g])+m*.02;p>f&&(f=p)}this.energy=f}for(let f=0;f<i;f++){let x=c[f],g=s[x],m=x*4,p=(l[x+1]?s[x+1]:g)-(l[x-1]?s[x-1]:g),w=(l[x+Vt]?s[x+Vt]:g)-(l[x-Vt]?s[x-Vt]:g);h[m]=u(St(p/(2*Ie),-1.2,1.2)),h[m+1]=u(St(w/(2*Ie),-1.2,1.2)),h[m+2]=u(g),h[m+3]=u(o[x])}this.texture.needsUpdate=!0}},bo=class{constructor(t){let e=[],n=[],i=[],o=0;for(let h=0;h<=200;h++){let u=(h/200-.5)*ge,d=ge/200;o+=Math.hypot(d,je(u)-je(u-d));for(let f=0;f<=10;f++){let x=(f/10*2-1)*(yo(u)+2.6);e.push(je(u)+x,ae,u),n.push(x,o,je(u+.5)-je(u-.5))}}for(let h=0;h<200;h++)for(let u=0;u<10;u++){let d=h*11+u;i.push(d,d+10+1,d+1,d+1,d+10+1,d+10+2)}let l=new jt;l.setAttribute("position",new Ut(e,3)),l.setAttribute("aFlow",new Ut(n,3)),l.setIndex(i),l.computeVertexNormals(),this.mesh=new Qt(l,de(new ue({color:2898468,transparent:!0,roughness:.06,metalness:0,envMapIntensity:1.25,depthWrite:!1,blending:pa,blendSrc:ma,blendDst:rs}),{tag:"water",uniforms:{uWaves:{value:i0()}},vertexHead:"attribute vec3 aFlow; varying vec3 vW, vFlow;",vertex:"vW = position; vFlow = aFlow;",fragmentHead:"uniform sampler2D uWaves, uHeight; varying vec3 vW, vFlow; float jDepth, jFoam;",color:`{ float h = texture2D(uHeight, (vW.xz / ${ge}. + .5) * (256. / 257.) + .5 / 257.).r; jDepth = vW.y - h + .012 * sin(uTime * 1.15 + vFlow.y * .9);
        if (jDepth < .003) discard;
        vec2 f = vFlow.xy; float n = texture2D(uWaves, f * .23 - vec2(0., uTime * .097)).r, m = texture2D(uWaves, f.yx * .61 - vec2(uTime * .29, 0.)).g;
        float lace = smoothstep(.5, .72, n * .6 + m * .5), pond = jPond(vW.xz).z;
        jFoam = smoothstep(.10, .0, jDepth + (n - .5) * .16) * (.06 + .6 * lace) + pond * (.12 + .75 * lace);
        diffuseColor.rgb = mix(vec3(.050, .070, .036), vec3(.60, .64, .52), clamp(jFoam, 0., 1.));
        diffuseColor.a = clamp(smoothstep(0., .05, jDepth) * mix(.05, .2, smoothstep(.1, .8, jDepth)) + jFoam * .8, 0., .9);
        // Even straight from above, the flank of a wave catches or loses the sky.
        float lit = dot(jPond(vW.xz).xy, vec2(.75, .62)) * 1.5; diffuseColor.rgb = mix(diffuseColor.rgb, lit > 0. ? vec3(.50, .60, .44) : vec3(.01, .02, .012), min(abs(lit), .5) * (1. - jFoam)); diffuseColor.a = max(diffuseColor.a, min(abs(lit), .5) * smoothstep(0., .1, jDepth)); }`,normal:`{ vec2 f = vFlow.xy; vec3 a = texture2D(uWaves, f * .15 - vec2(.008, .063) * uTime).xyz * 2. - 1., b = texture2D(uWaves, f.yx * .33 - vec2(.165, -.02) * uTime).yxz * 2. - 1., c = texture2D(uWaves, f * .83 - vec2(0., .45) * uTime).xyz * 2. - 1.;
        // The current runs quicker and rougher over the shallows, and gusts ruffle the open water.
        float quick = smoothstep(.55, .08, jDepth), gust = jGust(vW.xz);
        vec2 s = a.xy * .15 + b.xy * (.10 + .06 * gust) + c.xy * (.035 + .08 * quick + .05 * gust); s = vec2(s.x, s.y - vFlow.z * s.x); s += jPond(vW.xz).xy * 1.35;
        normal = normalize((viewMatrix * vec4(-s.x, 1., -s.y, 0.)).xyz); }`,end:`{ float a = diffuseColor.a, edge = smoothstep(0., .09, jDepth), fr = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 5.) * .85 * edge;
        reflectedLight.directDiffuse *= a; reflectedLight.indirectDiffuse *= a; reflectedLight.directSpecular *= edge; reflectedLight.indirectSpecular *= edge * jHawk(vW.xz);
        diffuseColor.a = 1. - (1. - a) * (1. - fr);
        #ifdef USE_FOG
          diffuseColor.a = mix(diffuseColor.a, 1., 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth));
        #endif
      }`})),this.mesh.receiveShadow=!0,this.mesh.renderOrder=2,this.pond=new ec,t.add(this.mesh),this.inside=0,this.trail=0;let c=this.drops=new jt;this.p=new Float32Array(yr*3),this.vel=new Float32Array(yr*3),this.size=new Float32Array(yr),this.at=0,c.setAttribute("position",new ie(this.p,3).setUsage(gi)),c.setAttribute("aSize",new ie(this.size,1).setUsage(gi)),this.scale={value:700},this.spray=new Di(c,new We({uniforms:{uScale:this.scale},transparent:!0,depthWrite:!1,vertexShader:"attribute float aSize; uniform float uScale; void main() { vec4 v = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * v; gl_PointSize = aSize <= 0. ? 0. : max(1.5, aSize * uScale / -v.z); }",fragmentShader:"void main() { vec2 q = gl_PointCoord - .5; float d = length(q); if (d > .5) discard; float hi = smoothstep(.22, .0, length(q + vec2(.12, .14))); gl_FragColor = vec4(mix(vec3(.34, .46, .34), vec3(1., 1., .92), hi + .35 * smoothstep(.3, .5, d)), .62 * smoothstep(.5, .4, d)); }"})),this.spray.frustumCulled=!1,this.spray.renderOrder=3,this.spray.visible=!1,t.add(this.spray)}drop(t,e,n,i,s,a,o){let l=this.at=(this.at+1)%yr;this.p.set([t,e,n],l*3),this.vel.set([i,s,a],l*3),this.size[l]=o,this.spray.visible=!0}ripple(t,e,n){this.pond.poke(t,e,.26,-.05*n)}splash(t,e,n,i){this.pond.poke(t,e,.55,-.1*n,.5*n);let s=Math.round(9+n*13);for(let a=0;a<s;a++){let o=i+(Math.random()<.5?-1:1)*(.35+Math.random()*1.2),l=(.7+Math.random()*1.5)*n;this.drop(t+Math.cos(o)*.2,ae+.03,e+Math.sin(o)*.2,Math.cos(o)*l,1.1+Math.random()*2*n,Math.sin(o)*l,.012+Math.random()*.024)}}update(t,e,n){this.pond.update(t,e,n);let i=e.snout,s=n.height(i.x,i.z)<ae-.1&&e.y[0]<ae+.5,a=this.inside;if(this.inside=s?1:0,s!==!!a&&e.speed>.8&&this.splash(i.x,i.z,St(e.speed/7,.3,1.15)*(s?1:.55),e.headYaw),s&&e.speed>4.6&&(this.trail-=t)<0){this.trail=.07;let u=Math.random()<.5?-1:1,d=e.headYaw+u*1.1;this.drop(i.x,ae+.02,i.z,Math.cos(d)*1.1,.8+Math.random()*.8,Math.sin(d)*1.1,.01+Math.random()*.012)}if(!s&&e.wetness>.35&&e.speed>.3&&Math.random()<t*14*e.wetness){let u=Math.min(e.rings-1,2+Math.random()*40|0),d=e.c;d[u*3+1]>ae+.2&&this.drop(d[u*3],d[u*3+1]-e.r[u]*.8,d[u*3+2],0,0,0,.01+Math.random()*.008)}if(!this.spray.visible)return;let o=0,{p:l,vel:c,size:h}=this;for(let u=0;u<yr;u++){if(!h[u])continue;let d=u*3;o++,c[d+1]-=9.2*t;for(let x=0;x<3;x++)l[d+x]+=c[d+x]*t;let f=n.height(l[d],l[d+2]);l[d+1]<Math.max(f,ae)&&(f<ae&&this.pond.poke(l[d],l[d+2],.16,-.012),h[u]=0)}this.drops.attributes.position.needsUpdate=this.drops.attributes.aSize.needsUpdate=!0,this.spray.visible=o>0}};async function mu(r,t=()=>{}){let e={},n=["bark_d","fern_d","ground_d","leaves_d","leafbranch","litter","log_d","moss_d","rock_d","stump_d"],i=["bark_n","fern_n","ground_n","leaves_n","log_n","moss_n","rock_n","stump_n"],s=new nr,a=0,o=n.length+i.length+2,l=x=>(t(++a/o),x),c=[...n,...i].map(x=>s.loadAsync(`${r}${x}.webp`).then(g=>{/^(fern|rock|log|stump)_/.test(x)&&(g.flipY=!1),g.wrapS=g.wrapT=gn,g.anisotropy=4,n.includes(x)&&(g.colorSpace=Le),e[x]=l(g)})),h=(x,g)=>fetch(r+x).then(m=>{if(!m.ok)throw new Error(`${x}: ${m.status}`);return m[g]()}).then(l),[u,d]=await Promise.all([h("props.json","json"),h("props.bin","arrayBuffer"),...c]),f={};for(let[x,g]of Object.entries(u)){let m=new jt,p=new Int16Array(d,g.p,g.n*3),w=new Float32Array(g.n*3);for(let M=0;M<w.length;M++)w[M]=p[M]/32767*g.size;m.setAttribute("position",new ie(w,3)),m.setAttribute("normal",new ie(Float32Array.from(new Int8Array(d,g.q,g.n*3),M=>M/127),3)),m.setAttribute("uv",new ie(new Uint16Array(d,g.u,g.n*2),2,!0)),m.setIndex(new ie(new Uint16Array(d,g.i,g.tris*3),1)),m.userData=g,f[x]=m}return{tex:e,props:f}}var ic=class{constructor(t,e,n,i=!0){this.geometry=t,this.material=e,this.reach=n,this.shadow=i,this.items=[]}add(t,e,n,i,s,a=0,o=0,l=1){let c=new he,h=new xn().setFromAxisAngle(new O(Math.cos(o),0,Math.sin(o)),a);h.multiply(new xn().setFromAxisAngle(new O(0,1,0),s)),c.compose(new O(t,e,n),h,new O(i,i*l,i)),this.items.push({x:t,z:n,m:c})}build(t){if(!this.items.length)return this;let e=this.mesh=new Yn(this.geometry,this.material,this.items.length);return e.frustumCulled=!1,e.castShadow=this.shadow,e.receiveShadow=!0,this.material.userData.depth&&(e.customDepthMaterial=this.material.userData.depth),t.add(e),this}gather(t,e,n,i,s){if(!this.mesh)return;let a=(this.reach*n)**2,o=0,l=this.mesh.instanceMatrix.array;for(let c=0;c<this.items.length;c++){let h=this.items[c];if((h.x-t)**2+(h.z-e)**2>a||i<1&&!this.keep&&c*.618034%1>i)continue;let u=h.x-s.x,d=h.z-s.z,f=3.5+.16*Math.hypot(u,d);u*s.lx+d*s.lz<-f||u*s.rx+d*s.rz<-f||u*s.fx+d*s.fz<-f||h.m.toArray(l,o++*16)}this.mesh.count=o,this.mesh.instanceMatrix.clearUpdateRanges(),this.mesh.instanceMatrix.addUpdateRange(0,o*16),this.mesh.instanceMatrix.needsUpdate=!0}};function wo(r,t,e,{length:n,width:i,rise:s,droop:a,stem:o}){let l=[],c=[],h=[],u=r%2,d=r<2?1:0,f=5;for(let g=0;g<t;g++){let m=g*2.39996+e.range(-.3,.3),p=g/t,w=s*(1.15-p*.55)*e.range(.8,1.15),M=n*e.range(.72,1.1),_=i*M,E=o*(.45+p*.8),R=Math.cos(m),I=Math.sin(m),U=e.range(-.35,.35),y=l.length/3,v=.02,b=0,C=1.35-p*.3;for(let D=0;D<5;D++)v+=Math.cos(C)*E/5,b+=Math.sin(C)*w/4,C-=.1;for(let[D,N]of[[0,.035],[1,.022]])for(let F of[-1,1]){let k=v*D,z=b*D*(1+.25*Math.sin(D*3));l.push(R*k-I*F*N,z,I*k+R*F*N),c.push((u+.5+F*.008)/2,(d+.12+D*.05)/2)}h.push(y,y+1,y+2,y+1,y+3,y+2);let A=l.length/3;C=.5-p*.5;for(let D=0;D<=f;D++){let N=D/f;for(let F=-1;F<=1;F++){let k=F*_/2,z=Math.abs(F)*_*.13+F*U*_*.3+(F?Math.sin(N*9+g)*_*.03:0);l.push(R*v-I*k,b+z,I*v+R*k),c.push((u+.5+F*.49)/2,(d+.008+N*.984)/2)}v+=Math.cos(C)*M/f,b+=Math.sin(C)*M/f,C-=a/f*(1+N)}for(let D=0;D<f;D++)for(let N=0;N<2;N++){let F=A+D*3+N;h.push(F,F+3,F+1,F+1,F+3,F+4)}}let x=new jt;return x.setAttribute("position",new Ut(l,3)),x.setAttribute("uv",new Ut(c,2)),x.setIndex(h),x.computeVertexNormals(),x}function nc(r){let t=Fe(r),e=4+Math.floor(t()*3),n=t()*mt,i=26,s=[-.6,0,.35,.8,1.4,2.2,3.4,5,8,13,20,27],a=[],o=[],l=[];s.forEach((h,u)=>{let d=Math.exp(-Math.max(0,h)/1.5),f=te(h*.12,r)*1.1*ht(1,14,h),x=te(h*.12,r+40)*1.1*ht(1,14,h);for(let g=0;g<=i;g++){let m=g/i*mt,p=Math.pow(.5+.5*Math.cos(m*e+n+Math.sin(m)*.7),3),w=(.62-Math.max(0,h)*.011)*(1+te(Math.cos(m)*1.6+r,Math.sin(m)*1.6+h*.35)*.13)+d*(.12+p*.75);if(a.push(Math.cos(m)*w+f,h,Math.sin(m)*w+x),o.push(g/i*3,h/2.4),u<s.length-1&&g<i){let M=u*(i+1)+g;l.push(M,M+i+1,M+1,M+1,M+i+1,M+i+2)}}});let c=new jt;return c.setAttribute("position",new Ut(a,3)),c.setAttribute("uv",new Ut(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function pu(r,t,e,n){let i=Fe(n),s=[];for(let a=0;a<r;a++){let o=i()*mt,l=new rn(t,t,1,2),c=l.attributes.position;for(let h=0;h<c.count;h++)c.setZ(h,-Math.abs(c.getY(h))*.25);l.translate(0,t*.45,0),l.rotateX(i.range(.9,1.75)),l.rotateY(o+Math.PI/2),l.translate(Math.cos(o)*i()*e*.4,i.range(-e*.6,e*.6),Math.sin(o)*i()*e*.4),s.push(l)}return _i(s)}var Ts=34;function s0(r){let t=Fe(3),e=[],n=[],i=[],s=[];for(let d=0;d<7;d++){let f=d/7*mt+t()*.8,x=t()*.13,g=t.range(.6,1.1),m=t.range(.022,.038),p=t.range(.2,.62),w=Math.cos(f),M=Math.sin(f),_=e.length/3;for(let E=0;E<=3;E++)for(let R of E<3?[-1,1]:[0]){let I=E/3,U=x+p*I*I*g,y=m*(1-I*.55)*R;e.push(w*U-M*y,g*I*(1-p*I*.25),M*U+w*y),n.push(d/7,I),i.push(w*.5,.85,M*.5)}s.push(_,_+2,_+1,_+1,_+2,_+3,_+2,_+4,_+3,_+3,_+4,_+5,_+4,_+6,_+5)}let a=new or;a.setAttribute("position",new Ut(e,3)),a.setAttribute("normal",new Ut(i,3)),a.setAttribute("uv",new Ut(n,2)),a.setIndex(s);let o=7200,l=new Float32Array(o*4);for(let d=0;d<o;d++)l[d*4]=d*.7548776662%1*Ts,l[d*4+1]=d*.569840291%1*Ts,l[d*4+2]=t()*mt,l[d*4+3]=t.range(.55,1.15);a.setAttribute("aSeed",new Dn(l,4)),a.instanceCount=o;let c={value:new Xt},h=de(new ui({side:pe}),{tag:"grass",sway:.1,leaf:.8,cut:!0,uniforms:{uGrass:c},vertexHead:"attribute vec4 aSeed; uniform vec2 uGrass; varying vec3 vBlade;",vertexNormal:"objectNormal = normalize(vec3(cos(aSeed.z) * objectNormal.x - sin(aSeed.z) * objectNormal.z, objectNormal.y, sin(aSeed.z) * objectNormal.x + cos(aSeed.z) * objectNormal.z));",vertex:`
      vec2 gp = uGrass + mod(aSeed.xy - uGrass, ${Ts}.) - ${Ts/2}.;
      vec4 gf = texture2D(uHeight, (gp / ${ge}. + .5) * (256. / 257.) + .5 / 257.);
      float gs = aSeed.w * gf.g * smoothstep(${Ts/2}., ${Ts/2-4}., length(gp - uGrass));
      gs *= step(.1, gs); float gc = cos(aSeed.z), gn = sin(aSeed.z);
      transformed = vec3(gc * transformed.x - gn * transformed.z, transformed.y, gn * transformed.x + gc * transformed.z) * vec3(.45 + gs * .7, gs, .45 + gs * .7) * step(.001, gs);
      jOrigin = vec3(gp.x, gf.r - .03, gp.y); transformed += jOrigin; vBlade = vec3(uv, fract(aSeed.z * 3.7));`,fragmentHead:"varying vec3 vBlade;",color:"diffuseColor.rgb = mix(vec3(.026, .055, .012), mix(vec3(.09, .22, .025), vec3(.22, .30, .05), vBlade.z * vBlade.z), vBlade.y * vBlade.y * .9 + .1) * (.8 + .4 * fract(vBlade.x * 5.3));"}),u=new Qt(a,h);return u.frustumCulled=!1,u.receiveShadow=!0,u.userData={centre:c,max:o},u}var Eo=class{constructor(t,e,{tex:n,props:i}){this.scene=t,this.sets=[],this.terrain=e;let s=Fe(21),a=e,o=(b,C)=>a.groundHeight(b,C),l=(...b)=>{let C=new ic(...b);return this.sets.push(C),C},c=(b,C,A)=>a.trees.every(D=>Math.hypot(D.x-b,D.z-C)>D.r+A)&&a.rocks.every(D=>Math.hypot(D.x-b,D.z-C)>D.r*.8+A*.4),h=de(new ue({map:n.fern_d,normalMap:n.fern_n,side:pe,roughness:.62,alphaTest:.4}),{tag:"fern",sway:.035,leaf:.9,cut:!0,color:"diffuseColor.rgb *= vec3(1.15, 1.3, .8);"}),u=[0,1,2,3].map(b=>l(i[`fern${b}`],h,33)),d=de(new ue({map:n.leaves_d,normalMap:n.leaves_n,side:pe,roughness:.42,alphaTest:.45}),{tag:"leaves",sway:.03,leaf:1,cut:!0}),x=[wo(0,9,s,{length:1.15,width:.92,rise:1.25,droop:1.5,stem:1}),wo(1,12,s,{length:1.9,width:.3,rise:.5,droop:1.7,stem:.4}),wo(2,10,s,{length:1.05,width:.6,rise:.55,droop:1.1,stem:.5}),wo(3,8,s,{length:1.7,width:.95,rise:1.7,droop:1.6,stem:1.3})].map(b=>l(b,d,34));for(let b of a.cover){for(let C=0;C<17;C++){let A=C*2.4,D=Math.sqrt(C/17)*b.r,N=b.x+Math.cos(A)*D,F=b.z+Math.sin(A)*D;u[C%2].add(N,o(N,F)-.05,F,s.range(4,5.6),s()*mt,s()*.12,s()*mt,1.35)}for(let C=0;C<4;C++){let A=s()*mt,D=b.x+Math.cos(A)*b.r*.9,N=b.z+Math.sin(A)*b.r*.9;x[3].add(D,o(D,N)-.04,N,s.range(.9,1.25),s()*mt)}}for(let b=0;b<2600;b++){let C=s()*mt,A=b<620,D=Math.sqrt(s())*(Re+11),N=1.7+Math.pow(s(),1.4)*9,F=Math.cos(C)*D,k=Math.sin(C)*D;if(A){let ot=s()*4|0,Rt=s.range(-1,1);F=ot<2?Rt*(se.x+4):(ot===2?1:-1)*(se.x+N),k=ot<2?(ot?1:-1)*(se.z+N):Rt*(se.z+4)}let z=Qe(F,k),q=vi(F*.1+11,k*.1,2);if(z<1.5||un(F,k)<.35||!c(F,k,.35)||!A&&q<.02&&s()>.1)continue;let j=s(),rt=z<3?.62:1;if(j<.42)u[s()*4|0].add(F,o(F,k)-.04,k,s.range(1.9,4)*rt,s()*mt,s()*.2,s()*mt);else{let ot=j<.62?0:j<.74?1:j<.9?2:3;x[ot].add(F,o(F,k)-.04,k,s.range(.6,1.2)*rt,s()*mt,s()*.15,s()*mt)}}for(let b=0;b<90;b++){let C=s.range(-se.x,se.x),A=s.range(-se.z,se.z);Qe(C,A)>-.8||un(C,A)<.3||(b%3?u[2+b%2].add(C,o(C,A)-.03,A,s.range(.7,1.35),s()*mt,0,0,.8):x[2].add(C,o(C,A)-.02,A,s.range(.22,.4),s()*mt))}let g=de(new ui({map:n.litter,side:pe,alphaTest:.4}),{tag:"litter",sway:0,color:"diffuseColor.rgb *= 1.15;",vertex:`{ vec3 o = instanceMatrix[3].xyz; vec4 t = texture2D(uTrail, o.xz / ${ge.toFixed(1)} + .5); vec2 d = t.rg * 2. - 1.; vec3 r = mat3(instanceMatrix) * transformed; float b = t.b * t.b; vec3 m = vec3(d.x * b * .22, b * max(0., .5 * length(r.xz) - dot(r.xz, d)) * .55, d.y * b * .22); float s = dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz); transformed += transpose(mat3(instanceMatrix)) * m / s; }`});this.litter={material:g,shapes:[]};for(let b=0;b<4;b++){let C=new rn(1,1,3,3),A=C.attributes.position,D=C.attributes.uv;C.rotateX(-Math.PI/2);for(let F=0;F<A.count;F++){let k=A.getX(F),z=A.getZ(F);A.setY(F,(k*k*1.1+z*z*.5)*(b%2?.75:.35)+.02),D.setXY(F,(D.getX(F)+b%2)/2,(D.getY(F)+(b>>1))/2)}C.computeVertexNormals(),this.litter.shapes.push(C);let N=l(C,g,24,!1);for(let F=0;F<1e3;F++){let k=F<200,z=k?s.range(-se.x-2,se.x+2):s.range(-Re,Re),q=k?s.range(-se.z-2,se.z+2):s.range(-Re,Re);un(z,q)<.3||N.add(z,a.height(z,q)+.015,q,s.range(.24,.6),s()*mt,s()*.3,s()*mt)}}let m=de(new ue({map:n.rock_d,normalMap:n.rock_n,roughness:.8}),{tag:"rock",cut:!0,uniforms:vr(n),fragmentHead:Mo.replace("varying vec2 vJ;",""),color:So(".02","1.6")}),p=[0,1,2,3,4].map(b=>l(i[`rock${b}`],m,44));for(let b of a.rocks){let C=i[`rock${b.kind}`].userData,A=b.r/((C.hi[0]-C.lo[0]+C.hi[2]-C.lo[2])/4);p[b.kind].add(b.x,o(b.x,b.z)-C.lo[1]*A*.55-(b.r<.6?b.r*.45:0),b.z,A,b.turn),p[b.kind].items.at(-1).low=b.low}let w=b=>de(new ue({map:n[`${b}_d`],normalMap:n[`${b}_n`],roughness:.9}),{tag:b,cut:!0,uniforms:vr(n),fragmentHead:Mo.replace("varying vec2 vJ;",""),color:So(".1")}),M=l(i.log,w("log"),46),_=l(i.stump,w("stump"),46);for(let b of a.logs){let C=(b.stump?i.stump:i.log).userData,A=b.stump?2.6/Math.max(C.hi[0]-C.lo[0],.1):b.scale;(b.stump?_:M).add(b.x,o(b.x,b.z)-C.lo[1]*A-.12,b.z,A,b.turn)}let E=_r(n),R=[nc(4),nc(9),nc(15)].map(b=>l(b,E,60)),I=de(new ue({map:n.leafbranch,side:pe,alphaTest:.45,roughness:.55}),{tag:"crown",sway:.006,leaf:1,cut:!0,color:"diffuseColor.rgb *= vec3(.4, .6, .26);"}),U=l(pu(34,5.4,9,8),I,60,!1),y=l(pu(5,2.6,1.6,31),I,44);for(let b of a.trees)R[b.kind].add(b.x,o(b.x,b.z),b.z,b.r,b.turn,0,0,b.tall/Math.max(.8,b.r*.8)),R[b.kind].keep=!0,U.add(b.x,17+s()*3,b.z,s.range(.9,1.3),s()*mt),s()<.5&&y.add(b.x+s.range(-.4,.4),s.range(2.5,6),b.z+s.range(-.4,.4),s.range(.7,1.1),s()*mt);a.solidify([M,_,...p,...R].flatMap(b=>b.items.map(C=>({geometry:b.geometry,matrix:C.m,low:C.low})))),this.crown=U,[M,_,U,...p].forEach(b=>{b.keep=!0});let v=[];if(a.trees.forEach((b,C)=>{let A=a.trees[C+1];if(!A||C>46)return;let D=Math.hypot(b.x-A.x,b.z-A.z);if(D>24||D<4)return;let N=[],F=s.range(8,13),k=s.range(8,13),z=s.range(2,4.4);if(!(Qe((b.x+A.x)/2,(b.z+A.z)/2)<0)){for(let q=0;q<=22;q++){let j=q/22;N.push({x:b.x+(A.x-b.x)*j+te(j*5,C)*.5,z:b.z+(A.z-b.z)*j+te(j*5,C+9)*.5,y:F+(k-F)*j-Math.sin(j*Math.PI)*z,r:.1+.05*te(j*6,C)})}v.push(xr(N,5,.8))}}),v.length){let b=new Qt(_i(v),_r(n,".2",!0,"vine"));b.castShadow=!0,t.add(b)}this.grass=s0(n),t.add(this.grass),this.sets.forEach(b=>b.build(t)),this.x=1e9,this.z=0}update(t,e,n,i,s){this.grass.userData.centre.value.set(t,e),this.grass.geometry.instanceCount=this.grass.userData.max*n.grass|0;let a=i.matrixWorld.elements,o=Math.hypot(a[8],a[10]),l=Math.tan(i.fov*Math.PI/360),c=o<.6,h=Math.atan(l*i.aspect*(1+l*1.2)),u=Math.atan2(-a[8],-a[10]);if(!s&&Math.hypot(a[12]-this.cx,a[14]-this.cz)<1.2&&Math.hypot(t-this.x,e-this.z)<1.6&&Math.abs(ye(u-this.yaw))<.1&&c===this.steep)return;this.x=t,this.z=e,this.cx=a[12],this.cz=a[14],this.yaw=u,this.steep=c;let d=_=>[Math.sin(_),Math.cos(_)],[f,x]=c?[0,0]:d(u+Math.PI/2-h),[g,m]=c?[0,0]:d(u-Math.PI/2+h),[p,w]=c?[0,0]:d(u),M={x:a[12],z:a[14],lx:f,lz:x,rx:g,rz:m,fx:p,fz:w};for(let _ of this.sets)_.gather(t,e,n.reach,n.plants,M)}};var sc=(r,t,e,n,i)=>{let s=i*i,a=s*i;return(2*a-3*s+1)*r+(a-2*s+i)*t+(3*s-2*a)*e+(a-s)*n},Jn=.05,dn=2600,As=22,gu=9,xu=1.25,To=[.2,.31,.45,.32,.7,.25,.95,.18],rc=r=>t=>{let e=0;for(;e<r.length-2&&t>r[e+1][0];)e++;let n=c=>r[St(c,0,r.length-1)],i=n(e),s=n(e+1),a=St((t-i[0])/(s[0]-i[0])),o=(s[1]-n(e-1)[1])/Math.max(.001,s[0]-n(e-1)[0])*(s[0]-i[0]),l=(n(e+2)[1]-i[1])/Math.max(.001,n(e+2)[0]-i[0])*(s[0]-i[0]);return(2*a**3-3*a*a+1)*i[1]+(a**3-2*a*a+a)*o+(-2*a**3+3*a*a)*s[1]+(a**3-a*a)*l};function r0(){let n=new Float32Array(262144),i=new Float32Array(512*512),s=Fe(9),a=Array.from({length:128},()=>s());for(let c=0;c<512;c++)for(let h=0;h<512;h++){let u=-9,d=0,f=h/64,x=c/64;for(let g=0;g<2;g++){let m=Math.floor(f-g*.5)+.5+g*.5,p=Math.floor(x-g*.5)+.5+g*.5,w=(f-m)*2,M=(x-p)*2,_=Math.pow(Math.pow(Math.abs(w),1.25)+Math.pow(Math.abs(M),1.25),.8),E=1-Math.pow(St(_/1.03),3.2)+Math.max(0,.05-Math.abs(w)*.3)*1.2-M*.2;E>u&&(u=E,d=((Math.floor(p)+8)%8*8+(Math.floor(m)+8)%8)*2+g)}n[c*512+h]=u,i[c*512+h]=a[d]}let o=c=>{let h=document.createElement("canvas"),u=h.getContext("2d");h.width=h.height=512;let d=u.createImageData(512,512);for(let x=0;x<512;x++)for(let g=0;g<512;g++)c(d.data,(x*512+g)*4,g,x),d.data[(x*512+g)*4+3]=255;u.putImageData(d,0,0);let f=new sn(h);return f.flipY=!1,f.wrapS=f.wrapT=gn,f.anisotropy=8,f},l=(c,h)=>n[(h+512)%512*512+(c+512)%512];return{normal:o((c,h,u,d)=>{let f=(l(u-1,d)-l(u+1,d))*7,x=(l(u,d-1)-l(u,d+1))*7,g=1/Math.hypot(f,x,1);c[h]=127+f*g*127,c[h+1]=127+x*g*127,c[h+2]=127+g*127}),shade:o((c,h,u,d)=>{c[h]=St(l(u,d)*.9+.1)*255,c[h+1]=i[d*512+u]*255,c[h+2]=0})}}var yu={value:1},ac={value:0},Mu=`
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
}`,Vi={w:.212,top:.196,low:.186};function vu(r,t){let e=rc([[0,Vi.w],[.1,.234],[.26,.318],[.4,.328],[.54,.275],[.7,.222],[.84,.196],[1,.172]]),n=rc([[0,Vi.top],[.14,.22],[.32,.252],[.48,.245],[.64,.222],[.76,.168],[.88,.138],[1,.118]]),i=rc([[0,Vi.low],[.2,.176],[.4,.148],[.6,.122],[.8,.098],[1,.078]]),s={value:0},a=56,o=34,l=[],c=[],h=[],u=[],d=[],f=(v,b,C)=>Math.exp(-(((v-b)/C)**2));for(let v=0;v<=a;v++){let b=v/a,C=1-Math.pow(1-b,1.35),A=C>.86?Math.pow(Math.max(0,1-((C-.86)/.14)**2),.5):1,D=-.06+C*1.06;for(let N=0;N<=o;N++){let F=N/o*Math.PI,k=Math.cos(F),z=Math.sin(F),q=Math.abs(N/o-.5)*2,j=e(C)*A,rt=(r?n(C):i(C))*A,ot=0,Rt=1,Jt=0,Zt=0;if(r){ot+=.034*f(C,.2,.11)*f(q,.5,.24)-.03*f(q,0,.16)*ht(.52,.3,C)+.036*f(C,.635,.1)*f(q,.44,.13)-.022*f(C,.8,.07)*f(q,.52,.2)-.012*f(C,.655,.06)*f(q,.72,.13);let L=f(C,.945,.014)*f(q,.5,.055);ot-=L*.022,Zt+=L;for(let Ht of[.79,.84,.885,.925]){let It=f(C,Ht,.011)*f(q,.9,.032);ot-=It*.018,Zt+=It*.85}Jt=ht(.78,.97,q)*ht(.12,.4,C)}else{ot+=.02*f(C,.2,.13)*f(q,.7,.3);for(let L of[.5,.56,.62,.68]){let Ht=f(C,L,.012)*f(q,.9,.04);ot-=Ht*.012,Zt+=Ht*.6}}let Z=ft(1,.79,ht(0,.3,C)),K=Math.sign(k)*Math.pow(Math.abs(k),Z)*(j+ot*Math.abs(k)),pt=(r?1:-1)*Math.pow(Math.abs(z),Z)*(rt+ot*z)+(r?-.006:.002);l.push(K,pt+(C-.5)*.012,D),Rt=1-.8*St(Zt),q>.985&&(Rt*=ft(1,.4,ht(.16,.42,C)));let Dt=new zt(.036,.19,.026).lerp(new zt(.13,.35,.035),ht(.2,.75,q)),bt=new zt(.56,.6,.19),kt=r?Dt.lerp(bt,Jt*.75):new zt(.32,.47,.08).lerp(new zt(.74,.7,.34),ht(.95,.5,q)),Pe=r?ht(.55,.8,te(K*26+40,D*26))*.35*ht(.9,.5,C):0;if(kt.lerp(new zt(.62,.72,.4),Pe),c.push(kt.r,kt.g,kt.b,ht(.1,.55,C)*(r?ft(.3,.85,Jt):.6)),h.push(Rt),u.push((r?F+Math.PI/2:Math.PI/2-F)/mt*5,D),v<a&&N<o){let L=v*(o+1)+N;r?d.push(L,L+1,L+o+1,L+1,L+o+2,L+o+1):d.push(L,L+o+1,L+1,L+1,L+o+1,L+o+2)}}}let x=new jt;x.setAttribute("position",new Ut(l,3)),x.setAttribute("aTint",new Ut(c,4)),x.setAttribute("aDim",new Ut(h,1)),x.setAttribute("uv",new Ut(u,2)),x.setIndex(d),x.computeVertexNormals();let g=(v,b)=>`{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${v} = vec3(${v}.x, c * ${v}.y - s * (${v}.z - ${b}), s * ${v}.y + c * (${v}.z - ${b}) + ${b}); }`,m={uniforms:{uJaw:s,uScale:{value:t.shade},uLen:yu,uWet:ac},vertexNormal:g("objectNormal","0.")},p=de(new ue({normalMap:t.normal,normalScale:new Xt(.72,.72),roughness:.4,side:pe}),{...m,tag:"head",vertexHead:"uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;",vertex:`${g("transformed",".12")} vTint = aTint; vDim = aDim;
#ifdef USE_NORMALMAP
vNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);
#endif`,fragmentHead:`uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;
${Mu}`,color:`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = mix(skin, tint, vTint.a) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet);"}),w=new Qt(x,p);w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,w.customDepthMaterial=p.userData.depth,w.userData.jaw=s;let M=[],_=[];for(let v=0;v<=16;v++){let b=v/16*.955,C=b>.86?Math.sqrt(Math.max(0,1-((b-.86)/.14)**2)):1;for(let A=0;A<=8;A++){let D=A/4-1;if(M.push(D*e(b)*C*.93,(r?1:-1)*((1-D*D)*(r?.1:.05)*C+.004)+(b-.5)*.012,-.06+b*1.06),v<16&&A<8){let N=v*9+A;_.push(N,N+1,N+9,N+1,N+10,N+9)}}}let E=new jt;E.setAttribute("position",new Ut(M,3)),E.setIndex(_),E.computeVertexNormals(),w.add(new Qt(E,de(new ue({color:14191238,roughness:.32,side:pe}),{...m,tag:"mouth",vertexHead:"uniform float uJaw;",vertex:g("transformed",".12")})));let R=[],I=new tr(.0085,.06,5);I.translate(0,.03,0);let U=de(new ue({color:15985362,roughness:.3}),{tag:"tooth"});for(let v=0;v<9;v++)for(let b of[-1,1]){let C=.5+v*.05,A=new Qt(I,U),D=C>.86?Math.sqrt(1-((C-.86)/.14)**2):1;A.position.set(b*e(C)*D*.84,0,-.06+C*1.06),A.rotation.x=r?Math.PI+.5:-.5,A.scale.setScalar(v>5?1.25:1),R.push(A)}let y=new ze;return y.add(...R),w.userData.teeth=y,y.visible=!1,w}function _u(r){let t=de(new ue({roughness:.06,metalness:0,envMapIntensity:1.6}),{tag:"eye",vertexHead:"varying vec3 vEye;",vertex:"vEye = normalize(position);",fragmentHead:"varying vec3 vEye;",color:`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(vec3(.004), iris, slit); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), vec3(.07, .24, .03), lid); }`}),e=new Qt(new hi(.058,24,18),t);return e.position.set(r*.2,.122,.64),e.rotation.set(-.14,r*1.18,0,"YXZ"),e}var Ao=class{constructor(t,e,n){this.scene=t,this.terrain=e,this.trail=n,this.px=new Float32Array(dn),this.pz=new Float32Array(dn),this.at=0,this.rem=0,this.pos={x:0,z:0},this.heading=0,this.travel=0,this.phase=0,this.speed=0,this.odometer=0,this.time=0,this.length=this.grown=9,this.bulges=[],this.slack=0,this.drag=0,this.mouth=0,this.mouthTo=0,this.lift=0,this.liftTo=0,this.tongue=0,this.nextTongue=1,this.headYaw=0,this.pitch=0,this.stretch=1,this.spin=0,this.lookAt=null,this.dead=0,this.overlap=!0,this.textures=r0(),this.build(300)}build(t){this.mesh&&(this.scene.remove(this.mesh,this.shade),this.mesh.geometry.dispose(),this.shade.geometry.dispose());let e=this.rings=t,n=new jt,i=[],s=As+1,a=(c,h)=>{let u=new ie(new Float32Array(c*h),h);return u.setUsage(gi),u};n.setAttribute("position",a((e+1)*s,3)),n.setAttribute("normal",a((e+1)*s,3)),n.setAttribute("uv",a((e+1)*s,2));for(let c=0;c<e;c++)for(let h=0;h<As;h++){let u=c*s+h;i.push(u,u+s,u+1,u+1,u+s,u+s+1)}n.setIndex(i),this.section=Array.from({length:s},(c,h)=>{let u=h/As*mt,d=E=>{let R=-Math.cos(E),I=-Math.sin(E),U=R<0?.74:1,y=1+.055*Math.pow(Math.max(0,R),6);return[I*(1.03+.03*Math.max(0,-R)),Math.sign(R)*Math.pow(Math.abs(R),R<0?.8:1)*U*y]},[f,x]=d(u),g=d(u-.02),m=d(u+.02),p=g[1]-m[1],w=m[0]-g[0],M=Math.hypot(p,w)||1,_=p*f+w*x<0?-1:1;return{x:f,y:x,nx:p/M*_,ny:w/M*_}}),this.material||(this.material=de(new ue({normalMap:this.textures.normal,normalScale:new Xt(.72,.72),roughness:.4}),{tag:"python",uniforms:{uScale:{value:this.textures.shade},uWet:ac},fragmentHead:`uniform float uWet; uniform sampler2D uScale;
${Mu}`,vertex:`{ float d = max(0., ${ae} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10; }`,color:"diffuseColor.rgb = jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);",rough:"roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet);"})),this.mesh=new Qt(n,this.material),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let o=new jt,l=[];o.setAttribute("position",a((e+1)*5,3)),o.setAttribute("color",a((e+1)*5,4));for(let c=0;c<e;c++)for(let h=0;h<4;h++){let u=c*5+h;l.push(u,u+1,u+5,u+1,u+6,u+5)}o.setIndex(l),this.shade=new Qt(o,new ci({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,side:pe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.head||this.buildHead(),this.scene.add(this.mesh,this.shade),this.c=new Float32Array((e+1)*3),this.y=new Float32Array(e+1),this.raw=new Float32Array(e+1),this.tmp=new Float32Array(e+1),this.r=new Float32Array(e+1),this.s=new Float32Array(e+1),this.curve=new Float32Array(e+1)}buildHead(){this.head=new ze,this.upper=new ze,this.lower=new ze;let t=this.upperShell=vu(!0,this.textures),e=this.lowerShell=vu(!1,this.textures),n=(c,...h)=>{let u=new ze;u.position.z=-.12,c.position.z=.12,u.add(...h),c.add(u)};n(this.upper,_u(1),_u(-1),t.userData.teeth),n(this.lower,e.userData.teeth),this.head.add(t,e,this.upper,this.lower);let i=14,s=new jt;s.setAttribute("position",new ie(new Float32Array(i*2*6),3));let a=[];for(let c=0;c<2;c++)for(let h=0;h<i-1;h++){let u=(c*i+h)*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}s.setIndex(a),this.tongueMesh=new Qt(s,new ci({color:1512220,side:pe})),this.tongueMesh.frustumCulled=!1,this.head.add(this.tongueMesh);let o=new Qs(1,24),l=new Float32Array(o.attributes.position.count*4);l[3]=.72,o.rotateX(-Math.PI/2),o.setAttribute("color",new ie(l,4)),this.headShade=new Qt(o,this.shade.material),this.headShade.renderOrder=1,this.scene.add(this.head,this.headShade)}reset(t,e,n,i){this.pos.x=t,this.pos.z=e,this.heading=this.travel=this.headYaw=n,this.length=this.grown=i,this.bulges.length=0,this.was?.fill(0),this.seen=void 0,this.out=this.wary=this.trapped=this.amp=this.side=this.slack=this.speed=this.drag=this.mouth=this.mouthTo=this.lift=this.liftTo=this.dead=this.spin=0,this.phase=0,this.stretch=1,this.rem=0,this.at=0,this.lookAt=null;let s=n,a=t,o=e;for(let l=0;l<dn;l++){let c=(dn-l)%dn;this.px[c]=a,this.pz[c]=o,s=n+Math.sin(-l*Jn*mt/7.4)*.62*ht(0,2,l*Jn),a-=Math.cos(s)*Jn,o-=Math.sin(s)*Jn}this.trail.clear()}get girth(){return .37+.25*(1-Math.exp(-Math.max(0,this.length-8)/26))}get headLength(){return .62+this.girth*1.42}get snout(){let t=this.headLength*.72;return{x:this.pos.x+Math.cos(this.headYaw)*t,z:this.pos.z+Math.sin(this.headYaw)*t}}radius(t){let e=this.girth,n=t/this.length,i=e*ft(.63,1,ht(.2,Math.min(5.5,this.length*.3),t))*Math.pow(St((1-n)/.42),.72);i=Math.max(i,.028+.05*(1-n));for(let s of this.bulges){let a=(t-s.s)/s.w;i+=s.size*Math.exp(-a*a)*ht(0,.15,1-n)}return i}path(t,e){if(t<=this.rem){let l=this.rem>1e-5?t/this.rem:0;return e.x=ft(this.pos.x,this.px[this.at],l),e.z=ft(this.pos.z,this.pz[this.at],l),e}let n=Math.min((t-this.rem)/Jn,dn-2),i=n|0,s=n-i,a=(this.at-i+dn)%dn,o=(a-1+dn)%dn;return e.x=ft(this.px[a],this.px[o],s),e.z=ft(this.pz[a],this.pz[o],s),e}grow(t){this.grown+=t}swallow(t){this.bulges.push({s:.15,size:t*this.girth,w:.62+t,age:0})}get room(){return this.girth*1.04+.05}get tightest(){return this.girth*1.55}headSpace(t,e=this.pos.x,n=this.pos.z){let i=this.headLength,s=Math.cos(t)*i,a=Math.sin(t)*i,o=9;for(let l=0;l<To.length;l+=2)o=Math.min(o,this.terrain.clearance(e+s*To[l],n+a*To[l])-To[l+1]*i);return o}feel(t,e){let n=this.headLength*.7+.5+this.speed*.24+(this.wary>0?2.6:0),i=.2,s=Math.ceil(n/i),a=this.room,o=this.terrain;if(o.clearance(this.pos.x,this.pos.z)>n+this.headLength+a)return this.side=0,{goal:t,clear:1};let l=(d,f)=>{let x=this.pos.x,g=this.pos.z,m=this.heading,p=Math.min(0,o.clearance(x,g)-a+.02),w=Math.min(0,this.headSpace(m));for(let M=1;M<=s;M++){m+=St(ye(d-m),-i/f,i/f),x+=Math.cos(m)*i,g+=Math.sin(m)*i;let _=o.clearance(x,g)-a+.02,E=this.headSpace(m,x,g);if(_<p-.001||E<w-.001)return(M-1)/s;p=Math.min(0,_),w=Math.min(0,E)}return 1},c=-1,h=t,u=0;for(let d of[e,this.tightest]){for(let f=0;f<=20;f++)for(let x of f?[this.side||1,-(this.side||1)]:[0]){let g=t+x*f*.155,m=l(g,d),p=m-f*.004-(x&&x!==this.side?.03:0)+(m<.2?.2*Math.min(0,this.headSpace(g)):0);if(p>c&&(c=p,h=g,u=m,x&&(this.turning=x)),m===1&&(!f||x===this.side||!this.side))return this.side=f?x:0,{goal:g,clear:1,tight:d!==e}}if(u===1)break}return this.side=this.turning,{goal:h,clear:u,tight:!0}}steer(t,{want:e,speed:n,agility:i=3.6,sway:s=.5,accel:a=4,solid:o=!1}){o&&(n*=1-.16*(this.swim||0));let l=Math.max(this.girth*2.15,this.speed/Math.max(i,.05)),c=e??this.travel,h=1;if(o&&this.withdraw(t,c,n))return;if(o&&this.speed>.02||o&&n>0){let m=this.feel(c,l);if((m.goal!==c||m.tight)&&(e=c=m.goal,m.tight&&(l=this.tightest,n=Math.min(n,3.2),i=6)),n*=ht(0,.5,m.clear),this.trapped=m.clear<.2&&this.speed<.5?(this.trapped||0)+t:m.clear>.6?0:this.trapped,m.clear<.6&&this.trapped>.12){let p=t*1.8;this.back(p),this.bend(c,p*1.5),this.travel=this.heading}h=ht(this.room,this.room+1.3,this.terrain.clearance(this.pos.x,this.pos.z))}if(this.speed=Wt(this.speed,n,n>this.speed?a:a*(h<1?3:1.5),t),this.speed<.02){this.speed=0,this.spin=Wt(this.spin,0,8,t);return}i=Math.min(i,Math.max(this.speed,.3)/l);let u=e==null?0:ye(c-this.travel),d=St(u*7,-i,i);this.spin=Wt(this.spin,d,14,t),this.travel=ye(this.travel+this.spin*t);let f=6.2+this.girth*3.4;this.phase+=this.speed*t*mt/f,this.amp=Wt(this.amp??0,s*(1-.75*ht(.25,1.3,Math.abs(u)))*ht(.2,2,this.speed)*h,6,t);let x=this.travel+Math.sin(this.phase)*this.amp,g=this.speed*t;for(;g>1e-6;){let m=Math.min(g,Jn*.8);this.bend(x,m),this.advance(Math.cos(this.heading)*m,Math.sin(this.heading)*m,o),g-=m}Math.abs(ye(this.travel-this.heading))>.9&&(this.travel=ye(this.heading+St(ye(this.travel-this.heading),-.9,.9)))}withdraw(t,e,n){this.wary=Math.max(0,(this.wary||0)-t);let i=this.mark||(this.mark={x:0,z:0,t:0});if(!this.out){if(n<1||Math.hypot(this.pos.x-i.x,this.pos.z-i.z)>.9?(i.x=this.pos.x,i.z=this.pos.z,i.t=0):i.t+=t,i.t<.9||this.terrain.clearance(this.pos.x,this.pos.z)>2.2)return!1;this.out=.001,this.speed=0,i.tries=Math.hypot(this.pos.x-(i.px??99),this.pos.z-(i.pz??99))<5?i.tries+1:0,i.px=this.pos.x,i.pz=this.pos.z}this.speed=Wt(this.speed,3.4,6,t);let s=this.speed*t,a=Math.floor(this.out/.3);this.out+=s,this.back(s,!0),this.wary=4+i.tries*2;let o={};return this.path(.5,o),this.heading=this.travel=this.heading+St(ye(Math.atan2(this.pos.z-o.z,this.pos.x-o.x)-this.heading),-4*t,4*t),this.spin=this.amp=0,Math.floor(this.out/.3)!==a&&this.out>.9+Math.min(4,i.tries)*2.5&&(this.out>9+Math.min(4,i.tries)*2||this.feel(e,this.tightest).clear===1)&&(this.out=0,this.speed=.3,i.t=0,i.x=this.pos.x,i.z=this.pos.z,this.trapped=0),!0}back(t,e){if(e)this.odometer-=t;else{if(this.slack>1.2)return;this.slack+=t,this.speed=Math.min(this.speed,.8)}let n=t;for(;n>0;){let i=this.px[this.at],s=this.pz[this.at],a=Math.hypot(this.pos.x-i,this.pos.z-s);if(a>n){this.pos.x+=(i-this.pos.x)/a*n,this.pos.z+=(s-this.pos.z)/a*n,this.rem=a-n;return}this.pos.x=i,this.pos.z=s,this.rem=0,n-=a,this.at=(this.at-1+dn)%dn}}bend(t,e){this.heading=ye(this.heading+St(ye(t-this.heading),-e/this.tightest,e/this.tightest))}advance(t,e,n){let i=this.pos.x,s=this.pos.z;if(this.pos.x+=t,this.pos.z+=e,n&&(this.blocked=this.terrain.resolve(this.pos,this.room),this.blocked)){let l=this.pos.x-i,c=this.pos.z-s,h=Math.hypot(l,c),u=Math.hypot(t,e);h>u*.2&&this.bend(Math.atan2(c,l),u*1.5),h>u&&(this.pos.x=i+l/h*u,this.pos.z=s+c/h*u)}let a=Math.hypot(this.pos.x-i,this.pos.z-s);this.odometer+=a,this.drag+=a;let o=Math.hypot(this.pos.x-this.px[this.at],this.pos.z-this.pz[this.at]);for(;o>=Jn;){let l=Jn/o,c=ft(this.px[this.at],this.pos.x,l),h=ft(this.pz[this.at],this.pos.z,l);this.at=(this.at+1)%dn,this.px[this.at]=c,this.pz[this.at]=h,o-=Jn}this.rem=o}get gather(){let t=Math.min(gu,this.length*.55),e=t/xu/mt/(this.girth*1.75),n=1,i={},s={};for(let a=0;a<t;a+=.75)this.path(a,i),this.path(a+2.5,s),n=Math.min(n,Math.hypot(i.x-s.x,i.z-s.z)/2.5);return Math.min(2.3,t*e*e/4)*ft(.2,1,ht(.7,.97,n))}touches(t,e,n,i){let s={};for(let a=i;a<this.length-.4;a+=.2)if(this.path(a,s),(s.x-t)**2+(s.z-e)**2<(n+this.radius(a)*.8)**2)return a;return 0}update(t){this.time+=t,this.length=Math.min(this.grown,this.length+t*1.5);let e=this.snout;this.swim=Wt(this.swim||0,ht(-.12,-.42,this.terrain.height(e.x,e.z)-ae),5,t),this.stroke=(this.stroke||0)+(this.speed*1.5+.7)*t,this.rest=Wt(this.rest||0,this.speed<.6?1:0,1.4,t),this.wetness=this.swim>.3?Wt(this.wetness||0,1,4,t):Math.max(0,(this.wetness||0)-t/9),ac.value=this.wetness;for(let i of this.bulges)i.age+=t,i.s+=t*(1.1+this.length*.035),i.size*=Math.exp(-t*.12);this.bulges=this.bulges.filter(i=>i.s<this.length*.55&&i.age<9),this.mouth=Wt(this.mouth,this.mouthTo,this.mouthTo>this.mouth?26:12,t),this.lift=Wt(this.lift,this.liftTo,7,t),this.stretch=Wt(this.stretch,1,4.5,t),this.speed+this.slack>.01&&this.headSpace(this.headYaw)<-.04&&this.back(t*2.2),this.shape(t),this.pose(t),this.skin(),this.flick(t);let n={};for(let i=0;i<this.length;i+=.7)this.path(i,n),this.trail.press(n.x,n.z,this.radius(i)+.75,St(this.radius(i)*2.2))}shape(t=0){let e=this.rings,n=this.length,i=this.c,s=this.y,a=this.r,o=this.s,l=this.slack,c=Math.min(gu,n*.55),h=c/(c+l),u={},d=this.terrain,f=xu,x=(c+l)*h/f,g=x/Math.PI*Math.sqrt(Math.max(0,1/(h*h)-1))*.78*ht(0,.7,l),m=Math.cos(this.headYaw),p=Math.sin(this.headYaw);for(let A=0;A<=e;A++){let D=A/e,N=n*(D*.82+D*D*.18);o[A]=N,a[A]=this.radius(N),this.path((N<c+l?N*h:N-l)*this.stretch,u),i[A*3]=u.x,i[A*3+2]=u.z}if(l>.02){let A=[],D=[];for(let N=0;N<=e&&o[N]<c+l;N++){let F=Math.max(2,Math.round(.7*e/n)),k=Math.max(0,N-F),z=Math.min(e,N+F),q=i[k*3]-i[z*3],j=i[k*3+2]-i[z*3+2],rt=Math.hypot(q,j)||1,ot=o[N]/(c+l),Rt=g*Math.sin(ot*f*mt)*ht(0,.25,ot)*ht(1,.75,ot);Rt=this.fit(N,F,Rt),A.push(-j/rt*Rt),D.push(q/rt*Rt)}A.forEach((N,F)=>{i[F*3]+=N,i[F*3+2]+=D[F]})}{let A=this.deep||(this.deep=new Float32Array(4096)),D=!1;for(let N=0;N<=e;N++)A[N]=ht(-.15,-.5,d.groundHeight(i[N*3],i[N*3+2])-ae),D||(D=A[N]>0);if(this.floating=D,D){let N=[],F=.35+.65*ht(.3,3,this.speed);for(let k=0;k<=e;k++){if(!A[k]){N.push(0,0);continue}let z=Math.max(0,k-1)*3,q=Math.min(e,k+1)*3,j=i[z]-i[q],rt=i[z+2]-i[q+2],ot=Math.hypot(j,rt)||1,Rt=A[k]*F*(.1+.2*o[k]/n)*ht(1,4,o[k])*Math.sin(o[k]*1.25-this.stroke)*(1-this.dead),Jt=this.fit(k,9,Rt);N.push(-rt/ot*Jt,j/ot*Jt)}for(let k=0;k<=e;k++)i[k*3]+=N[k*2],i[k*3+2]+=N[k*2+1]}}let w=Math.min(1.5+this.girth*1.5,n*.34),M=2;for(;M<e-3&&o[M]<w;)M++;this.nk=M;let _=o[M];{let A=i[M*3],D=i[M*3+2],N=i[(M+2)*3]-i[(M-2)*3],F=i[(M+2)*3+2]-i[(M-2)*3+2],k=Math.min(_,Math.hypot(A-this.pos.x,D-this.pos.z)*1.15),z=k/(Math.hypot(N,F)||1);for(let q=0;q<M;q++){let j=o[q]/_;i[q*3]=sc(this.pos.x,-m*k,A,N*z,j),i[q*3+2]=sc(this.pos.z,-p*k,D,F*z,j)}}this.ease(l>.02?12:5),this.part(),this.ease(1),this.part();for(let A=0;A<=e;A++){let D=i[A*3],N=i[A*3+2],F=Math.max(0,A-1)*3,k=Math.min(e,A+1)*3,z=i[F]-i[k],q=i[F+2]-i[k+2],j=Math.hypot(z,q)||1,rt=a[A]*.6/j,ot=Math.max(d.height(D,N),d.height(D-q*rt,N+z*rt)-a[A]*.16,d.height(D+q*rt,N-z*rt)-a[A]*.16);if(s[A]=ot+a[A]*.7,this.floating){let Rt=o[A],Jt=ht(.4,3.4,Rt),Zt=ae+ft(.13*this.headLength,-a[A]*(.5+.22*Rt/n+.22*this.rest),Jt)+(.022+.02*Jt)*Math.sin(this.time*1.7-Rt*.75)-this.dead*.25*Jt;s[A]=Math.max(s[A],Zt)}}let E=this.base||(this.base=new Float32Array(e+1));if(E.set(s),this.overlap)for(let A=e;A>=0;A--){let D=i[A*3],N=i[A*3+2],F=s[A];for(let k=A+4;k<=e;k+=2){if(o[k]-o[A]<a[A]*5+1)continue;let z=i[k*3]-D,q=i[k*3+2]-N,j=(a[A]+a[k])*.93+(o[A]<1.5?this.speed*.07:0),rt=z*z+q*q;if(rt<j*j){let ot=s[k]+Math.sqrt(j*j-rt)*.86;ot>F&&(F=ot)}}s[A]=F,A<e&&(s[A]=Math.max(s[A],s[A+1]-(o[A+1]-o[A])*.62))}for(let A=1;A<=e;A++)s[A]=Math.max(s[A],s[A-1]-(o[A]-o[A-1])*.62);let R=this.lifts||(this.lifts=new Float32Array(e+1)),I=this.was||(this.was=new Float32Array(e+1)),U=this.wasS||(this.wasS=new Float32Array(e+1)),y=this.odometer-(this.seen??this.odometer),v=t?1-Math.exp(-11*t):1;this.seen=this.odometer;for(let A=0,D=0;A<=e;A++){let N=o[A]-y;for(;D<e-1&&U[D+1]<N;)D++;let F=N<=0||!U[e]?0:St((N-U[D])/(U[D+1]-U[D]||1)),k=N<=0?I[0]:ft(I[D],I[D+1],F);R[A]=k+(s[A]-E[A]-k)*v,s[A]=E[A]+R[A]}I.set(R),U.set(o);{let A=this.tmp;A.set(s);for(let D=0;D<=e;D++){let N=.42/a[D];for(let F of[-1,1])for(let k=D+F;k>=0&&k<=e;k+=F){let z=Math.abs(o[k]-o[D]);if(z>1.3)break;let q=A[k]-z*z*N;q>s[D]&&(s[D]=q)}}}this.raw.set(s);let b=this.tmp,C=Math.round(St((.2/(n/e))**2*2,5,24));for(let A=0;A<C;A++){b.set(s);for(let D=1;D<e;D++)s[D]=b[D-1]*.25+b[D]*.5+b[D+1]*.25}for(let A=0;A<=e;A++)s[A]=Math.max(s[A],this.raw[A]-.035),o[A]<3.6&&(s[A]+=this.lift*(1-o[A]/3.6)**2);{let A=s[0],D=s[M],N=(s[M+2]-s[M-2])/(o[M+2]-o[M-2])*_,F=-Math.tan(this.pitch)*_;for(let k=1;k<M;k++)s[k]=Math.max(sc(A,F,D,N,o[k]/_),E[k]-a[k]*.12)}for(let A=0;A<=e;A++)i[A*3+1]=s[A]}fit(t,e,n){let i=this.c,s=this.rings,a=St(t,e,s-e),o=(a-e)*3,l=a*3,c=(a+e)*3,h=i[l]-i[o],u=i[l+2]-i[o+2],d=i[c]-i[l],f=i[c+2]-i[l+2],x=(Math.hypot(h,u)+Math.hypot(d,f))/2||1,g=Math.abs(Math.atan2(h*f-u*d,h*d+u*f))/x,m=Math.min(Math.max(0,this.terrain.clearance(i[t*3],i[t*3+2])-this.r[t]*1.05-.04),.45/Math.max(.05,g));return m*Math.tanh(n/Math.max(m,.001))}ease(t){let e=this.rings,n=this.c,i=this.r,s=Math.max(2,Math.round(.3*e/this.length)),a=this.eased||(this.eased=new Float32Array(4096*3));for(let o=0;o<t;o++){for(let l=1;l<e;l++){let c=Math.min(s,l,e-l),h=(l-c)*3,u=l*3,d=(l+c)*3,f=n[u]-n[h],x=n[u+2]-n[h+2],g=n[d]-n[u],m=n[d+2]-n[u+2],p=Math.hypot(f,x),w=Math.hypot(g,m),M=Math.abs(Math.atan2(f*m-x*g,f*g+x*m))/((p+w)/2||1)*i[l],_=.55*ht(.62,1.1,M);a[l*2]=n[u]+((n[h]+n[d])/2-n[u])*_,a[l*2+1]=n[u+2]+((n[h+2]+n[d+2])/2-n[u+2])*_}for(let l=1;l<e;l++)n[l*3]=a[l*2],n[l*3+2]=a[l*2+1]}}part(){let t=this.rings,e=this.c,n=this.r,i=this.terrain,s={};for(let a=1;a<=t;a++){let o=a*3,l=n[a]*1.03+.03-i.clearance(e[o],e[o+2]);l>0&&(i.away(e[o],e[o+2],s),e[o]+=s.x*l,e[o+2]+=s.z*l)}}skin(){let t=this.rings,e=this.c,n=this.y,i=this.r,s=this.s,a=this.terrain,o=this.headLength,l=this.head.matrix.elements,c=this.head.position,h=1-ht(.2,2,this.speed),u=this.wide||(this.wide=new Float32Array(4096)),d=E=>1-ht(.06*o,.06*o+.95,E);for(let E=0;E<=t&&s[E]<2.2;E++){let R=d(s[E]),I=R*R*R;for(let U=0;U<3;U++)e[E*3+U]=ft(e[E*3+U],c.getComponent(U)-l[8+U]/o*s[E],I)}{let E=Math.max(2,Math.round(.3*t/this.length)),R=this.eased,I=0;for(;I<t-E&&s[I]<3.2;)I++;for(let U=0;U<8;U++){for(let y=2;y<I;y++){let v=Math.min(E,y),b=y*3,C=b-v*3,A=b+v*3,D=0,N=0,F=0;for(let z=0;z<3;z++){let q=e[b+z]-e[C+z],j=e[A+z]-e[b+z];D+=q*j,N+=q*q,F+=j*j}N=Math.sqrt(N),F=Math.sqrt(F);let k=.5*ht(.55,.95,Math.acos(St(D/(N*F||1),-1,1))/((N+F)/2||1)*i[y]);for(let z=0;z<3;z++)R[b+z]=ft(e[b+z],(e[C+z]+e[A+z])/2,k)}for(let y=6;y<I*3;y++)e[y]=R[y]}}for(let E=0;E<=t;E++)u[E]=ft(i[E],Vi.w*o,d(s[E]));let f=this.mesh.geometry,x=f.attributes.position.array,g=f.attributes.normal.array,m=f.attributes.uv.array,p=this.shade.geometry.attributes.position.array,w=this.shade.geometry.attributes.color.array,M=this.section,_=As+1;for(let E=0;E<=t;E++){let R=Math.max(0,E-1)*3,I=Math.min(t,E+1)*3,U=e[R]-e[I],y=e[R+1]-e[I+1],v=e[R+2]-e[I+2],b=Math.hypot(U,y,v)||1;U/=b,y/=b,v/=b;let C=-v,A=0,D=U;b=Math.hypot(C,D)||1,C/=b,D/=b;let N=-y*D,F=v*-C+U*D,k=y*C;F<0&&(N=-N,F=-F,k=-k);let z=d(s[E]);z>0&&(C=ft(C,-l[0]/o,z),A=ft(0,-l[1]/o,z),D=ft(D,-l[2]/o,z),N=ft(N,l[4]/o,z),F=ft(F,l[5]/o,z),k=ft(k,l[6]/o,z));let q=Math.max(0,E-1),j=Math.min(t,E+1),rt=St((u[j]-u[q])/(s[j]-s[q]||1),-.7,.7),ot=o*(s[E]<.05*o?.97:.997),Rt=Math.max(0,E-4)*3,Jt=Math.min(t,E+4)*3,Zt=ye(Math.atan2(e[Rt+2]-e[E*3+2],e[Rt]-e[E*3])-Math.atan2(e[E*3+2]-e[Jt+2],e[E*3]-e[Jt]))||0,Z=E>4&&E<t-4?St(Zt*.16,-.09,.09):0,K=1+(.012+.014*h)*Math.sin(this.time*1.5)*ht(1,3,s[E])*ht(11,5,s[E])+.013*(1-h)*Math.sin(s[E]*2.6+this.odometer*1.4)*ht(1.4,3,s[E]),pt=i[E]*K,Dt=e[E*3],bt=e[E*3+1],kt=e[E*3+2],Pe=s[E]/.62;for(let Ht=0;Ht<_;Ht++){let It=M[Ht],wt=E*_+Ht,vt=1+Z*It.x,Kt=It.x*pt*vt,gt=It.y*pt,Ot=It.nx,be=It.ny;if(z>0){let we=Ht/As*mt,P=-Math.sin(we),S=-Math.cos(we),G=S<0?Vi.low:Vi.top;Kt=ft(Kt,P*Vi.w*ot,z),gt=ft(gt,S*G*ot,z),Ot=ft(Ot,P,z),be=ft(be,S,z)}x[wt*3]=Dt+C*Kt+N*gt,x[wt*3+1]=bt+A*Kt+F*gt,x[wt*3+2]=kt+D*Kt+k*gt,g[wt*3]=C*Ot+N*be+U*rt,g[wt*3+1]=A*Ot+F*be+y*rt,g[wt*3+2]=D*Ot+k*be+v*rt,m[wt*2]=Ht/As*5,m[wt*2+1]=Pe}let L=.62*ht(1.4,.1,n[E]-i[E]-Math.max(a.height(Dt,kt),ae))*ht(-.5,-.12,a.height(Dt,kt))*(E&&E<t?1:0);for(let Ht=0;Ht<5;Ht++){let It=(Ht-2)*.5*(i[E]*1.75+.06),wt=Dt+C*It-.1*i[E],vt=kt+D*It+.1*i[E],Kt=E*5+Ht;p[Kt*3]=wt,p[Kt*3+1]=a.height(wt,vt)+.035,p[Kt*3+2]=vt,w[Kt*4]=w[Kt*4+1]=w[Kt*4+2]=0,w[Kt*4+3]=Ht===0||Ht===4?0:Ht===2?L:L*.72}}for(let E of["position","normal","uv"])f.attributes[E].needsUpdate=!0;this.shade.geometry.attributes.position.needsUpdate=this.shade.geometry.attributes.color.needsUpdate=!0}pose(t){let e=this.speed>.1?this.travel+ye(this.heading-this.travel)*.45+St(this.spin*.07,-.35,.35)+te(this.time*.8,21)*.09:this.travel+te(this.time*.32,3)*.5*(this.dead?0:1);if(this.lookAt&&(e=this.heading+St(ye(Math.atan2(this.lookAt.z-this.pos.z,this.lookAt.x-this.pos.x)-this.heading),-.9,.9)),this.headYaw=this.headYaw+ye(e-this.headYaw)*(1-Math.exp(-(this.dart?34:11)*t)),this.headSpace(this.headYaw)<0){let h=-9,u=this.headYaw;for(let d=0;d<=40;d++)for(let f of[1,-1]){let x=this.headYaw+f*d*.04,g=Math.min(0,this.headSpace(x))-Math.max(0,Math.abs(ye(x-this.travel))-1.1);g>h+1e-4&&(h=g,u=x)}this.headYaw=ru(this.headYaw,u,13*t)}let n=this.headLength,i={x:this.pos.x+Math.cos(this.headYaw)*n*.7,z:this.pos.z+Math.sin(this.headYaw)*n*.7},s=Math.max(this.terrain.height(i.x,i.z),ae-.05),a=this.y[0]+.035*n,o=Math.atan2(s+n*.165-a,n*.7),l=Math.atan2(this.y[0]-this.y[8],this.s[8])*.55,c=Math.max(o,this.dead?-.4:Math.max(-.32,l)-this.lift*.22+te(this.time*.4,9)*.05);this.pitch=Wt(this.pitch,c,12,t),this.head.position.set(this.pos.x,a,this.pos.z),this.head.scale.setScalar(n),yu.value=n,this.head.rotation.set(-this.pitch,Math.PI/2-this.headYaw,this.dead*.5,"YXZ"),this.headShade.position.set(ft(this.pos.x,i.x,.5),s+.05,ft(this.pos.z,i.z,.5)),this.headShade.rotation.y=-this.headYaw,this.headShade.scale.set(n*.72,1,n*.46),this.headShade.visible=a-s<.8&&s>ae-.04,this.lower.rotation.x=this.lowerShell.userData.jaw.value=this.mouth*.72,this.upper.rotation.x=this.upperShell.userData.jaw.value=-this.mouth*.4,this.upperShell.userData.teeth.visible=this.lowerShell.userData.teeth.visible=this.mouth>.08,this.head.updateMatrix(),this.head.updateMatrixWorld()}flick(t){this.nextTongue-=t,this.nextTongue<-.62&&(this.nextTongue=1.1+Math.random()*2.4);let e=this.nextTongue<0&&this.mouth<.15&&!this.dead?Math.sin(St(-this.nextTongue/.62)*Math.PI):0;if(this.tongue=Math.pow(e,.6),this.tongueMesh.visible=e>.01,!this.tongueMesh.visible)return;let n=this.tongueMesh.geometry.attributes.position,i=14,s=.56*this.tongue,a=Math.sin(this.time*34)*.55;for(let o=0;o<2;o++)for(let l=0;l<i;l++){let c=l/(i-1),h=Math.max(0,c-.58)/.42,u=(o?1:-1)*h*h*.1,d=.9+c*s,f=-.012+a*c*c*s*.8,x=ft(.017,.004,c);for(let g=0;g<2;g++)n.setXYZ((o*i+l)*2+g,u+(g?x:-x),f,d)}n.needsUpdate=!0}};var Su=[{name:"low",dpr:.8,shadow:1024,grass:.34,plants:.55,reach:.72,rings:190,motes:60},{name:"medium",dpr:1.15,shadow:1536,grass:.62,plants:.8,reach:.86,rings:240,motes:140},{name:"high",dpr:1.7,shadow:2048,grass:1,plants:1,reach:1,rings:300,motes:240}];function a0(r){let t=document.createElement("canvas"),e=t.getContext("2d"),n=Fe(8);t.width=512,t.height=256;let i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#8fae86"),i.addColorStop(.35,"#4e6b45"),i.addColorStop(.52,"#26361f"),i.addColorStop(1,"#17130b"),e.fillStyle=i,e.fillRect(0,0,512,256);for(let l=0;l<420;l++){let c=Math.pow(n(),1.2)*130,h=n.range(3,15);e.fillStyle=n()<.36?`rgba(240,250,220,${n.range(.3,.95)})`:`rgba(18,38,12,${n.range(.3,.7)})`,e.beginPath(),e.ellipse(n()*512,c,h,h*.6,n()*3,0,mt),e.fill()}let s=new sn(t);s.mapping=gs,s.colorSpace=Le;let a=new bs(r),o=a.fromEquirectangular(s).texture;return s.dispose(),a.dispose(),o}var oc=class{constructor(t,e=12){let n=document.createElement("canvas"),i=n.getContext("2d");n.width=n.height=128;let s=(x,g)=>{i.beginPath(),x(),i.closePath(),i.fillStyle="#0b0c12",i.fill(),i.save(),i.clip();let m=i.createRadialGradient(10,62,4,30,62,g);m.addColorStop(0,"#0d3f9e"),m.addColorStop(.45,"#1f7df2"),m.addColorStop(.72,"#46b4ff"),m.addColorStop(.86,"#0c1c44"),m.addColorStop(1,"#08090d"),i.fillStyle=m,i.fillRect(0,0,128,128),i.strokeStyle="rgba(6,14,40,.5)",i.lineWidth=1.4;for(let p=-4;p<6;p++)i.beginPath(),i.moveTo(4,62),i.lineTo(124,62+p*20),i.stroke();i.restore()};s(()=>{i.moveTo(2,62),i.bezierCurveTo(30,6,96,-4,122,12),i.bezierCurveTo(124,40,84,66,2,68)},108),s(()=>{i.moveTo(2,62),i.bezierCurveTo(60,60,104,66,96,98),i.bezierCurveTo(74,128,26,118,2,70)},88);let a=new sn(n);a.colorSpace=Le;let o=new jt,l=[],c=[],h=[];for(let x of[-1,1]){let g=l.length/3;l.push(0,0,.5,x,0,.5,0,0,-.5,x,0,-.5),c.push(0,1,1,1,0,0,1,0),h.push(g,g+2,g+1,g+1,g+2,g+3)}o.setAttribute("position",new Ut(l,3)),o.setAttribute("uv",new Ut(c,2)),o.setIndex(h),o.computeVertexNormals();let u=new Float32Array(e);o.setAttribute("aFlap",new Dn(u,1).setUsage(gi)),this.phase=u;let d=de(new ue({map:a,side:pe,alphaTest:.5,roughness:.3,emissive:666214,emissiveMap:a,emissiveIntensity:.9}),{tag:"butterfly",vertexHead:"attribute float aFlap;",vertex:"transformed = vec3(cos(aFlap) * transformed.x, sin(aFlap) * abs(transformed.x), transformed.z);"});this.mesh=new Yn(o,d,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.customDepthMaterial=d.userData.depth,t.add(this.mesh);let f=Fe(6);this.list=Array.from({length:e},()=>({a:f()*mt,x:f.range(-22,22),z:f.range(-14,14),y:f.range(1,2.6),t:f()*50,flap:0}))}update(t,e,n){let i=new Ue;i.rotation.order="YXZ",this.list.forEach((s,a)=>{s.t+=t;let o=ht(.2,.7,te(s.t*.6,a));s.flap+=t*ft(19,3,o),this.phase[a]=ft(Math.sin(s.flap)*1.15+.3,.32,o*.8),s.a+=te(s.t*.55,a*7)*t*3.4;let l=Math.hypot(s.x-e.x,s.z-e.z);l>15&&(s.a+=Math.sin(Math.atan2(e.z-s.z,e.x-s.x)-s.a)*t*2.4),l>36&&(s.x=e.x+Math.cos(a*2.4)*24,s.z=e.z+Math.sin(a*2.4)*24),s.x+=Math.cos(s.a)*t*2.1,s.z+=Math.sin(s.a)*t*2.1;let c=Math.max(n.groundHeight(s.x,s.z),ae)+1.5+te(s.t*.4,a*3)*1.2+Math.sin(s.flap)*.05;s.y=Wt(s.y,c,3,t),i.position.set(s.x,s.y,s.z),i.rotation.set(-.2,Math.PI/2-s.a,0),i.scale.setScalar(.28+a%4*.04),i.updateMatrix(),this.mesh.setMatrixAt(a,i.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.geometry.attributes.aFlap.needsUpdate=!0}},lc=class{constructor(t,{material:e,shapes:n}){this.sets=[0,3].map(i=>{let s=new Yn(n[i],de(new ui({map:e.map,side:pe,alphaTest:.4}),{tag:"drift",color:"diffuseColor.rgb *= vec3(1.2, 1.2, .95);"}),11);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,t.add(s),s}),this.list=Array.from({length:22},(i,s)=>({state:"wait",t:s*.8,i:s})),this.o=new Ue,this.o.rotation.order="YXZ"}update(t,e,n,i){let s=this.o;for(let a of this.list){a.t-=t;let o=1;if(a.state==="wait"){if(a.t<=0){let l=Math.random()*mt,c=2+Math.sqrt(Math.random())*13;a.x=e.x+Math.cos(l)*c,a.z=e.z+Math.sin(l)*c,a.y=7+Math.random()*3,a.a=Math.random()*mt,a.p=Math.random()*mt,a.size=.26+Math.random()*.24,a.rate=2.1+Math.random()*.9,a.state="fall",a.born=0}o=0}else if(a.state==="fall"){a.p+=t*a.rate,a.born+=t,o=ht(0,.5,a.born);let l=Math.cos(a.p);a.x+=(Math.cos(a.a)*l*1.25+.28)*t,a.z+=(Math.sin(a.a)*l*1.25+.19)*t,a.y-=(.55+.75*l*l)*t,a.a+=t*.35,a.tip=Math.sin(a.p)*.75;let c=n.height(a.x,a.z),h=c<ae-.03,u=Math.max(c,ae)+.03;a.y<=u&&(a.y=u,a.state=h?"float":"rest",a.t=14+Math.random()*12,h&&i.ripple(a.x,a.z,.22))}else{if(a.tip=Wt(a.tip,0,5,t),o=ht(0,1.5,a.t),a.state==="float"){let l=a.x-je(a.z);a.z+=.42*t,a.x=je(a.z)+l*(1-t*.05)+Math.sin(a.p+=t)*.03*t,a.a+=t*.22,a.y=ae+.025+Math.sin(a.p*1.7)*.008,n.height(a.x,a.z)>ae&&(a.state="rest")}a.t<=0&&(a.state="wait",a.t=Math.random()*5)}o&&(s.position.set(a.x,a.y,a.z),s.rotation.set(a.tip||0,-a.a,(a.tip||0)*.4)),s.scale.setScalar(Math.max(1e-4,o*(a.size||0))),s.updateMatrix(),this.sets[a.i%2].setMatrixAt(a.i>>1,s.matrix)}for(let a of this.sets)a.instanceMatrix.needsUpdate=!0}},cc=class{constructor(t){let e=new fs(.92,1,1,40,1,!0);e.translate(0,.5,0),this.uniforms={uShow:{value:0},uTime:xe.uTime},this.mesh=new Qt(e,new We({uniforms:this.uniforms,transparent:!0,depthWrite:!1,side:pe,blending:Ui,vertexShader:"varying vec2 vUv; varying float vEdge; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vec3 n = normalize(mat3(modelMatrix) * vec3(position.x, 0., position.z)); vEdge = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float uShow, uTime; varying vec2 vUv; varying float vEdge; void main() { float rim = smoothstep(.10, .0, vUv.y) * .5, fall = pow(1. - vUv.y, 1.6); float ray = .75 + .25 * sin(vUv.x * 94. + uTime * .3); gl_FragColor = vec4(vec3(1., .93, .48) * (fall * ray * (.10 + .10 * vEdge) + rim) * uShow, 1.); }"})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1,this.show=0,t.add(this.mesh)}update(t,e,n){let i=xe.uCover.value;e&&(this.mesh.position.set(e.x,n.groundHeight(e.x,e.z)-.1,e.z),this.mesh.scale.set(e.r,11,e.r),i.x=e.x,i.y=e.z,i.z=e.r),this.show=Wt(this.show,e?e.level:0,5,t),this.show<.01&&(this.show=0),i.w=this.show,this.uniforms.uShow.value=this.show*(.8+.2*Math.sin(xe.uTime.value*4.2)),this.mesh.visible=this.show>0}};function o0(r){let e=Fe(14),n=new Float32Array(720);for(let h=0;h<240;h++)n[h*3]=e()*26,n[h*3+1]=e.range(.2,7),n[h*3+2]=e()*26;let i=new jt;i.setAttribute("position",new ie(n,3));let s={uTime:xe.uTime,uGobo:xe.uGobo,uSun:xe.uSun,uAt:{value:new O},uScale:{value:1}},a=new Di(i,new We({uniforms:s,transparent:!0,depthWrite:!1,blending:Ui,vertexShader:`uniform float uTime, uScale; uniform vec3 uAt, uSun; uniform sampler2D uGobo; varying float vA;
      void main() { vec3 q = position + vec3(sin(uTime * .21 + position.z) * .8, sin(uTime * .33 + position.x * 3.) * .5, cos(uTime * .17 + position.x) * .8); q.xz = uAt.xz + mod(q.xz - uAt.xz, 26.) - 13.;
        vec2 s = q.xz - uSun.xz / uSun.y * q.y; vA = smoothstep(.2, .8, textureLod(uGobo, s / 38., 2.).r) * (.4 + .6 * sin(uTime * 1.3 + position.x * 9.) * .5 + .3); vec4 v = viewMatrix * vec4(q, 1.); gl_Position = projectionMatrix * v; gl_PointSize = uScale * (.6 + fract(position.x * 7.)) / -v.z; }`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1., .95, .7) * vA * smoothstep(.5, .05, d) * .55, 1.); }"}));a.frustumCulled=!1,r.add(a);let o=new rn(1,1),l=new Yn(o,new We({uniforms:{...s,uShow:{value:1}},transparent:!0,depthWrite:!1,side:pe,blending:Ui,vertexShader:`uniform vec3 uSun; varying vec2 vUv; varying float vId; uniform sampler2D uGobo; varying float vFar;
      void main() { vec3 o = instanceMatrix[3].xyz; float w = instanceMatrix[0].x; vUv = uv; vId = o.x; vec3 up = normalize(uSun), to = cameraPosition - o; vec3 side = normalize(cross(up, to));
        vec3 q = o + up * uv.y * 24. + side * (uv.x - .5) * w * (1. + uv.y * .5); vec4 v = viewMatrix * vec4(q, 1.); vFar = smoothstep(4., 11., -v.z); gl_Position = projectionMatrix * v; }`,fragmentShader:"uniform float uTime, uShow; varying vec2 vUv; varying float vId, vFar; void main() { float x = abs(vUv.x - .5) * 2., s = .75 + .25 * sin(vUv.x * 17. + vId + uTime * .2); float a = smoothstep(1., .1, x) * s * smoothstep(0., .1, vUv.y) * smoothstep(1., .25, vUv.y) * vFar * (.7 + .3 * sin(uTime * .3 + vId * 3.)); gl_FragColor = vec4(vec3(.95, .92, .62) * a * .085 * uShow, 1.); }"}),40),c=new he;for(let h=0;h<40;h++)c.makeScale(e.range(.8,2.8),1,1),c.setPosition(e.range(-50,50),0,e.range(-50,50)),l.setMatrixAt(h,c);return l.frustumCulled=!1,l.renderOrder=4,r.add(l),{motes:a,shafts:l,at:s.uAt.value,scale:s.uScale}}var Ro=class{constructor(t,e){this.renderer=new po({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.toneMapping=wa,this.renderer.toneMappingExposure=1.22,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=lr,this.scene=new Zs,this.scene.background=new zt(4875334),this.scene.fog=new $s(4875334,.02),this.camera=new Ye(46,1,.3,170),this.focus=new O,this.tier=e,this.quality=Su[e],this.time=0}async load(t,e){let{scene:n,renderer:i}=this;xe.uGobo.value=au(),this.assets=await mu(t,e);let{tex:s}=this.assets;n.environment=a0(i),n.environmentIntensity=.62,this.sun=new ar(16770996,5.4),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,n.add(this.sun,this.sun.target),n.add(new sr(12179124,4867110,2.3)),this.terrain=new _o,this.trail=new xo;let a=hu(this.terrain,s);n.add(a,du(this.terrain,s)),this.ring=fu(this.terrain,s),n.add(this.ring),this.flora=new Eo(n,this.terrain,this.assets),this.water=new bo(n),this.python=new Ao(n,this.terrain,this.trail),this.butterflies=new oc(n),this.air=o0(n),this.drift=new lc(n,this.flora.litter),this.beacon=new cc(n),this.shelter=null,this.setTier(this.tier,!0)}setTier(t,e){if(t=St(t,0,2),t===this.tier&&!e)return;this.tier=t;let n=this.quality=Su[t];this.flora&&(this.flora.x=1e9),this.sun.shadow.mapSize.set(n.shadow,n.shadow),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.python.build(n.rings),this.air.motes.geometry.setDrawRange(0,n.motes),this.flora.x=1e9,this.resize()}resize(t=this.w,e=this.h){!t||!e||(this.w=t,this.h=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.dpr)),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.air.scale.value=this.renderer.domElement.height*.05,this.water.scale.value=this.renderer.domElement.height*1.2)}light(t,e,n){let i=this.sun,s=i.shadow.camera;s.right!==n&&(s.left=s.bottom=-n,s.right=s.top=n,s.near=1,s.far=90,s.updateProjectionMatrix());let a=n*2/this.quality.shadow,o=Ql,l=new O(0,0,1).cross(o).normalize(),c=o.clone().cross(l),h=new O(t,0,e),u=Math.round(h.dot(l)/a)*a,d=Math.round(h.dot(c)/a)*a;i.target.position.copy(l).multiplyScalar(u).addScaledVector(c,d),i.position.copy(i.target.position).addScaledVector(o,48),i.shadow.camera.up.copy(c)}update(t,e,n){this.time+=t,xe.uTime.value=this.time,this.focus.copy(e),this.trail.update(t),this.water.update(t,this.python,this.terrain),this.butterflies.update(t,e,this.terrain),this.drift.update(t,e,this.terrain,this.water),this.beacon.update(t,this.shelter,this.terrain),this.air.at.copy(e),this.light(e.x,e.z,n),this.camera.updateMatrixWorld(),this.flora.update(e.x,e.z,this.quality,this.camera)}render(){this.camera.updateMatrixWorld(),xe.uFocus.value.copy(this.focus).applyMatrix4(this.camera.matrixWorldInverse),this.renderer.render(this.scene,this.camera)}};var Ve=(r,t,e,n=e)=>(i,s,a)=>{let o=t[0]-r[0],l=t[1]-r[1],c=t[2]-r[2],h=St(((i-r[0])*o+(s-r[1])*l+(a-r[2])*c)/(o*o+l*l+c*c));return Math.hypot(i-r[0]-o*h,s-r[1]-l*h,a-r[2]-c*h)-ft(e,n,h)},Nn=(r,t,e=0)=>(n,i,s)=>{i-=r[1],s-=r[2];let a=Math.cos(e),o=Math.sin(e),l=a*i-o*s,c=o*i+a*s;n-=r[0];let h=Math.hypot(n/t[0],l/t[1],c/t[2]),u=Math.hypot(n/t[0]**2,l/t[1]**2,c/t[2]**2);return u>1e-6?h*(h-1)/u:-Math.min(...t)},Kn=(r,t,e)=>{let n=St(.5+.5*(t-r)/e);return ft(t,r,n)-e*n*(1-n)},yi=r=>[r(1),r(-1)];function uc(r,t,e,n,i){let s=e.map((g,m)=>Math.ceil((n[m]-g)/i)+1),a=(g,m,p)=>(p*s[1]+m)*s[0]+g,o=new Float32Array(s[0]*s[1]*s[2]);for(let g=0;g<s[2];g++)for(let m=0;m<s[1];m++)for(let p=0;p<s[0];p++)o[a(p,m,g)]=r(e[0]+p*i,e[1]+m*i,e[2]+g*i);let l=new Int32Array(o.length).fill(-1),c=[],h=[],u=[],d=[];for(let g=0;g<s[2]-1;g++)for(let m=0;m<s[1]-1;m++)for(let p=0;p<s[0]-1;p++){let w=0,M=0,_=0,E=0,R=(C,A)=>{let D=o[a(p+C[0],m+C[1],g+C[2])],N=o[a(p+A[0],m+A[1],g+A[2])];if(D<0==N<0)return;let F=D/(D-N);w+=ft(C[0],A[0],F),M+=ft(C[1],A[1],F),_+=ft(C[2],A[2],F),E++};for(let C=0;C<2;C++)for(let A=0;A<2;A++)R([0,C,A],[1,C,A]),R([C,0,A],[C,1,A]),R([C,A,0],[C,A,1]);if(!E)continue;let I=e[0]+(p+w/E)*i,U=e[1]+(m+M/E)*i,y=e[2]+(g+_/E)*i,v=i*.6;l[a(p,m,g)]=c.length/3,c.push(I,U,y),h.push(...t(I,U,y));let b=new O(r(I+v,U,y)-r(I-v,U,y),r(I,U+v,y)-r(I,U-v,y),r(I,U,y+v)-r(I,U,y-v)).normalize();u.push(b.x,b.y,b.z)}let f=(g,m,p,w,M)=>{g<0||m<0||p<0||w<0||(M?d.push(g,p,m,g,w,p):d.push(g,m,p,g,p,w))};for(let g=1;g<s[2]-1;g++)for(let m=1;m<s[1]-1;m++)for(let p=1;p<s[0]-1;p++){let w=o[a(p,m,g)]<0;w!==o[a(p+1,m,g)]<0&&f(l[a(p,m-1,g-1)],l[a(p,m,g-1)],l[a(p,m,g)],l[a(p,m-1,g)],!w),w!==o[a(p,m+1,g)]<0&&f(l[a(p-1,m,g-1)],l[a(p-1,m,g)],l[a(p,m,g)],l[a(p,m,g-1)],!w),w!==o[a(p,m,g+1)]<0&&f(l[a(p-1,m-1,g)],l[a(p,m-1,g)],l[a(p,m,g)],l[a(p-1,m,g)],!w)}let x=new jt;return x.setAttribute("position",new Ut(c,3)),x.setAttribute("normal",new Ut(u,3)),x.setAttribute("color",new Ut(h,3)),x.setIndex(d),x}function bu(r){let t=r?[Nn([0,.3,-.02],[.17,.145,.32],-.18),Nn([0,.36,.28],[.165,.105,.17],-.1)]:[Nn([0,.235,-.05],[.2,.165,.29],-.42),Nn([0,.33,.2],[.178,.115,.175],-.1)],e=yi(a=>r?[a*.115,.445,.31]:[a*.125,.425,.23]),n=yi(a=>r?[Ve([a*.12,.25,-.2],[a*.2,.24,-.46],.082,.055),Ve([a*.2,.24,-.46],[a*.13,.19,-.78],.05,.03),Ve([a*.13,.19,-.78],[a*.17,.15,-1.02],.028,.02),Ve([a*.14,.24,.14],[a*.2,.13,-.03],.042,.028),Ve([a*.2,.13,-.03],[a*.17,.1,-.13],.026)]:[Ve([a*.13,.17,-.2],[a*.33,.19,.02],.092,.058),Ve([a*.33,.19,.02],[a*.25,.07,-.27],.05,.032),Ve([a*.25,.06,-.27],[a*.37,.03,0],.03,.022),Ve([a*.37,.03,0],[a*.42,.02,.11],.018),Ve([a*.37,.03,0],[a*.34,.02,.13],.018),Ve([a*.15,.22,.1],[a*.25,.13,.15],.048,.034),Ve([a*.25,.13,.15],[a*.23,.03,.25],.03,.022),Ve([a*.23,.025,.25],[a*.29,.02,.33],.017),Ve([a*.23,.025,.25],[a*.19,.02,.35],.017)]).flat();return uc((a,o,l)=>{let c=Kn(t[0](a,o,l),t[1](a,o,l),.09);for(let h of e)c=Kn(c,Math.hypot(a-h[0],o-h[1],l-h[2])-.058,.035);for(let h of n)c=Kn(c,h(a,o,l),.035);return c},(a,o,l)=>{let c=ht(.1,.4,o),h=te(a*13+5,l*13)*.1;return[ft(.42,.6,c)*(1+h),ft(.2,.115,c)*(1+h*1.6),.004]},[-.5,-.03,r?-1.1:-.4],[.5,.53,.5],.0215)}function l0(){let r=[Nn([0,.25,-.14],[.2,.205,.33],.06),Nn([0,.27,.18],[.145,.14,.2]),Ve([0,.25,.28],[0,.205,.5],.095,.028)],t=yi(s=>Nn([s*.125,.42,.14],[.082,.092,.026],-.25)),e=yi(s=>Nn([s*.13,.43,.165],[.058,.066,.022],-.25));return uc((s,a,o)=>{let l=Kn(Kn(r[0](s,a,o),r[1](s,a,o),.1),r[2](s,a,o),.07);for(let c of t)l=Kn(l,c(s,a,o),.025);return l+te(s*46,o*38+a*40)*.0035},(s,a,o)=>{if(Math.hypot(s,a-.212,o-.53)<.028)return[.5,.2,.18];if(e.some(u=>u(s,a,o)<.012))return[.36,.17,.13];let l=ht(.1,.24,a+te(s*20,o*20)*.02),c=1+te(s*40,o*26+a*34)*.22,h=1-.25*ht(.3,.44,a);return[ft(.42,.185*h,l)*c,ft(.34,.098*h,l)*c,ft(.25,.044*h,l)*c]},[-.27,-0,-.54],[.27,.56,.58],.0205)}function wu(r){let t=new Ks(r?.026:.034,r?.12:.13,3,7),e=new hi(1,8,6);return t.translate(0,-.07,0),e.scale(.032,.018,r?.05:.075),e.translate(0,-.15,.035),_i([t,e])}var hc={frog:null,mouse:null};function c0(){if(hc.frog)return hc;let r=de(new ue({vertexColors:!0,roughness:.24,envMapIntensity:1.25}),{tag:"frog"}),t=de(new ue({vertexColors:!0,roughness:.88}),{tag:"mouse",end:"reflectedLight.indirectDiffuse += diffuseColor.rgb * pow(1. - abs(dot(normal, normalize(vViewPosition))), 2.5) * .5;"}),e=de(new ue({color:12944243,roughness:.6}),{tag:"paw"}),n=new hi(1,14,10),i=de(new ue({color:328707,roughness:.05,envMapIntensity:2}),{tag:"bead"});return Object.assign(hc,{frog:{eye:n,black:i,sit:bu(!1),leap:bu(!0),mat:r},mouse:{eye:n,black:i,body:l0(),mat:t,pink:e,front:wu(!0),back:wu(!1)}})}var Co=class{constructor(t,e,n){let i=c0()[n];this.kind=n,this.scene=t,this.terrain=e,this.group=new ze,this.body=new ze,this.group.add(this.body),this.x=this.z=0,this.y=0,this.yaw=Math.random()*mt,this.t=Math.random()*9,this.fear=0,this.wait=1+Math.random()*3,this.hop=null,this.flee=0,this.speed=0,this.gone=!1,this.size=n==="frog"?.92:1;let s=(a,o,l=this.body)=>{let c=new Qt(a,o);return c.castShadow=c.receiveShadow=!0,l.add(c),c};if(n==="frog")this.sit=s(i.sit,i.mat),this.leap=s(i.leap,i.mat),this.leap.visible=!1,this.eyes=yi(a=>{let o=s(i.eye,i.black);return o.scale.setScalar(.053),o}),this.seat(!1);else{s(i.body,i.mat),yi(c=>{let h=s(i.eye,i.black);h.scale.setScalar(.031),h.position.set(c*.108,.292,.318)}),this.legs=[[.1,.17,.16,1],[-.1,.17,.16,1],[.13,.16,-.26,0],[-.13,.16,-.26,0]].map(([c,h,u,d])=>{let f=s(d?i.front:i.back,i.pink);return f.position.set(c,h,u),f});let a=new jt,o=14,l=[];a.setAttribute("position",new ie(new Float32Array(o*5*3),3));for(let c=0;c<o-1;c++)for(let h=0;h<5;h++){let u=c*5+h,d=c*5+(h+1)%5;l.push(u,d,u+5,d,d+5,u+5)}a.setIndex(l),this.tail=s(a,i.pink),this.tail.frustumCulled=!1}this.group.scale.setScalar(this.size),t.add(this.group)}seat(t){this.eyes.forEach((e,n)=>e.position.set((n?-1:1)*(t?.132:.142),t?.452:.434,t?.325:.247))}place(t,e){this.x=t,this.z=e,this.y=this.terrain.height(t,e),this.hop=null,this.fear=this.flee=0,this.gone=!1,this.group.visible=!0,this.group.position.set(t,this.y,e)}remove(){this.scene.remove(this.group),this.gone=!0,this.tail?.geometry.dispose()}jump(t,e,n){this.hop={t:0,time:n,x0:this.x,z0:this.z,x1:this.x+Math.cos(t)*e,z1:this.z+Math.sin(t)*e,y0:this.y,high:e*.32},this.yaw=t;let i={x:this.hop.x1,z:this.hop.z1};this.terrain.resolve(i,.5),this.hop.x1=i.x,this.hop.z1=i.z}update(t,e,n,i){this.t+=t;let s=this.x-(e?.x??1e6),a=this.z-(e?.z??1e6),o=Math.hypot(s,a),l=Math.atan2(a,s);if(e&&!this.flee){let d=Math.cos(ye(this.yaw-(l+Math.PI))),f=(this.kind==="mouse"?8.4:6.6)*e.noise*ft(.72,1.12,d*.5+.5);this.fear=St(this.fear+t*(o<f?1.1+(1-o/f)*2.4:-.5)),o<1.1&&(this.fear=1),this.fear>=1&&(this.flee=this.kind==="mouse"?2.6:2.2,this.wait=0)}this.flee=Math.max(0,this.flee-t),!this.flee&&this.fear>=1&&(this.fear=.35);let c=this.flee>0,h=(d,f)=>!n||n(this.x+Math.cos(d)*f,this.z+Math.sin(d)*f),u=d=>{let f=c?l+(Math.random()-.5)*.9:Math.random()*mt;for(let x=0;x<9;x++){let g=f+(x%2?1:-1)*Math.ceil(x/2)*.5;if(h(g,d))return g}return null};if(this.kind==="frog"){if(this.hop){let g=this.hop;g.t+=t/g.time;let m=St(g.t);this.x=ft(g.x0,g.x1,m),this.z=ft(g.z0,g.z1,m);let p=this.terrain.height(g.x1,g.z1);this.y=Math.max(ft(g.y0,p,m)+Math.sin(m*Math.PI)*g.high,this.terrain.height(this.x,this.z)),this.body.rotation.x=-Math.cos(m*Math.PI)*.5,this.sit.visible=m>.88||m<.06,this.leap.visible=!this.sit.visible,this.seat(this.leap.visible),g.t>=1&&(this.hop=null,this.landed=.22,this.wait=c?.1:i?3+Math.random()*4:1.8+Math.random()*3.4)}else if(this.sit.visible=!0,this.leap.visible=!1,this.seat(!1),this.body.rotation.x=Wt(this.body.rotation.x,-this.fear*.16,12,t),this.wait-=t,this.y=Wt(this.y,this.terrain.height(this.x,this.z),14,t),this.wait<=0){let g=c?2.9:i?1:1.5,m=u(g);m!=null?this.jump(m,g,c?.33:.36):this.wait=.5}this.landed=Math.max(0,(this.landed||0)-t);let d=Math.sin(this.landed/.22*Math.PI)*.2,f=Math.sin(this.t*7)*.012;this.body.scale.set(1+d*.6+f,1-d-f,1+d*.3),!this.hop&&!this.flee?this.body.rotation.y=Wt(this.body.rotation.y,te(this.t*.35,5)>.25?.28:te(this.t*.35,5)<-.25?-.28:0,7,t):this.body.rotation.y=Wt(this.body.rotation.y,0,14,t),this.blink=(this.blink??2)-t,this.blink<-.16&&(this.blink=2+Math.random()*4);let x=this.blink<0?1-.85*Math.sin(-this.blink/.16*Math.PI):1;this.eyes.forEach(g=>{g.scale.y=.053*x,x<1&&(g.position.y-=.02*(1-x))})}else{this.wait-=t;let d=0;c?(d=6.1,this.wait<=0&&(this.goal=u(3)??l+Math.PI,this.wait=.35+Math.random()*.3)):this.wait<=0&&(this.run=this.run?0:1,this.goal=u(2.5)??this.yaw+Math.PI,this.wait=this.run?.5+Math.random()*1.1:1.4+Math.random()*2.8),c||(d=this.run?1.9:0),i&&d&&(d=2.6),d&&!h(this.goal??this.yaw,1.2)&&(this.goal=u(2)??this.yaw+Math.PI),this.speed=Wt(this.speed,d,9,t),d&&(this.yaw+=ye((this.goal??this.yaw)-this.yaw)*(1-Math.exp(-9*t))),this.x+=Math.cos(this.yaw)*this.speed*t,this.z+=Math.sin(this.yaw)*this.speed*t,this.terrain.resolve(this,.35),this.stride=(this.stride||0)+this.speed*t*7.5;let f=ht(.2,2.5,this.speed),x=!f&&Math.sin(this.t*.7)>.55?1:0;this.upright=Wt(this.upright||0,Math.max(x,this.fear*.6)*(1-f),6,t),this.y=Wt(this.y,this.terrain.height(this.x,this.z),18,t);let g=(1-f)*(1-this.fear);this.body.rotation.y=Wt(this.body.rotation.y,te(this.t*.6,8)*.5*g,9,t);let m=Math.sin(this.t*26)*.018*ht(-.1,.3,te(this.t*.9,2))*g,p=this.upright*ht(.05,.3,te(this.t*.5,4))*g;this.body.rotation.x=-this.upright*.45+Math.sin(this.stride)*.09*f+m,this.body.position.y=this.upright*.08+Math.abs(Math.sin(this.stride))*.05*f,this.legs.forEach((M,_)=>{M.rotation.x=Math.sin(this.stride+(_>1?2.2:0)+_%2*.5)*.95*f+this.upright*(_<2?-.5:.45)-(_<2?p*(1.1+.35*Math.sin(this.t*17+_*.6)):0)});let w=this.tail.geometry.attributes.position;for(let M=0;M<14;M++){let _=M/13,E=Math.sin(_*4.2-this.t*3-this.stride*.2)*_*.11,R=.17-ht(0,.4,_)*.13+.02,I=-.42-_*.72,U=ft(.026,.006,_);for(let y=0;y<5;y++)w.setXYZ(M*5+y,E+Math.cos(y/5*mt)*U,R+Math.sin(y/5*mt)*U,I)}w.needsUpdate=!0,this.tail.geometry.computeVertexNormals()}this.group.position.set(this.x,this.y,this.z),this.group.rotation.y=Math.PI/2-this.yaw}};function Eu(r){let t=document.createElement("canvas");t.width=768,t.height=512;let e=t.getContext("2d"),n=Fe(r?9:4),i=(o,l,c,h,u,d,f)=>{e.save(),e.translate(o,l),e.rotate(c);let x=new Path2D(`M${-u*.3} 0 C${-u*.62} ${h*.3} ${-u*.6} ${h*.8} 0 ${h} C${u*.6} ${h*.86} ${u*.56} ${h*.3} ${u*.3} 0Z`),g=e.createLinearGradient(-u/2,0,u/2,0);g.addColorStop(0,`rgb(${d.map(m=>m*.62|0)})`),g.addColorStop(.45,`rgb(${d})`),g.addColorStop(1,`rgb(${d.map(m=>m*.74|0)})`),e.fillStyle=g,e.fill(x),e.save(),e.clip(x),e.fillStyle="rgba(18,10,5,.62)";for(let m=0;m<f;m++)e.fillRect(-u,h*(.34+m/f*.62),u*2,h*.055);e.fillStyle="rgba(14,8,4,.75)",f&&e.fillRect(-u,h*.93,u*2,h*.1),e.restore(),e.strokeStyle="rgba(10,6,3,.55)",e.lineWidth=1.6,e.stroke(x),e.strokeStyle="rgba(190,160,120,.4)",e.beginPath(),e.moveTo(0,0),e.lineTo(0,h*.94),e.stroke(),e.restore()},s=o=>{let l=o*(.86+n()*.28);return[88*l|0,66*l|0,47*l|0]};if(r){for(let o of[0,11,1,10,2,9,3,8,4,7,5,6])i(384,20,(o-5.5)*-.085,470,92,s(1.1),5);for(let o=0;o<8;o++)i(330+o*15,0,(o-3.5)*-.1,170,48,s(.8),0)}else{for(let o=0;o<9;o++)i(530-o*11,140+o*8,-1.42+o*.175,236-Math.abs(o-3)*9,34,s(.9),5);for(let o=0;o<13;o++)i(462-o*36,178-o*2,-.1+o*.012,250-o*4,50,s(1),5);for(let o=0;o<5;o++)for(let l=0;l<24;l++){let c=566-l*24+o*7;i(c,128-o*21+Math.max(0,c-430)*.1+Math.abs(c-300)*.05,-.42*ht(300,560,c),112-o*13,34,s(.74+o*.05),0)}}let a=new sn(t);return a.colorSpace=Le,a.anisotropy=4,a}var Io=class{constructor(t){let e=m=>de(new ue({map:m,alphaTest:.5,side:pe,roughness:.85,color:10984076}),{tag:"feather"}),n=[],i=[],s=[];for(let m of[1,-1]){let p=n.length/3;for(let w=0;w<=20;w++)for(let M=0;M<=8;M++){let _=w/20,E=M/8;if(n.push(m*(.02+_*2.75),.09*Math.sin(Math.min(1,E*1.7)*Math.PI)*(1-_*.6),.62-E*1.75),i.push(_,1-E),w<20&&M<8){let R=p+w*9+M;s.push(R,R+1,R+8+1,R+1,R+8+2,R+8+1)}}}let l=new jt;l.setAttribute("position",new Ut(n,3)),l.setAttribute("uv",new Ut(i,2)),l.setIndex(s),l.computeVertexNormals(),this.rest=Float32Array.from(n),this.wings=new Qt(l,e(Eu(!1)));let c=[Nn([0,0,-.05],[.21,.18,.62]),Nn([0,.07,.6],[.135,.13,.19])],h=Ve([0,.05,.74],[0,-.03,.86],.05,.012),u=yi(m=>Ve([m*.1,-.12,-.05],[m*.15,-.38,.24],.05,.028)),d=yi(m=>Ve([m*.15,-.38,.24],[m*.16,-.44,.4],.035,.008)),f=uc((m,p,w)=>{let M=Kn(Kn(c[0](m,p,w),c[1](m,p,w),.13),h(m,p,w),.03);for(let _ of[...u,...d])M=Kn(M,_(m,p,w),.03);return M},(m,p,w)=>{let M=1+te(m*34,w*40)*.5;return w>.82?[.03,.025,.02]:w>.74?[.26,.18,.03]:p<-.2&&w>0?[.4,.27,.03]:Math.hypot(Math.abs(m)-.112,p-.1,w-.68)<.034?[.01,.006,0]:p<-.02?[.3*M,.235*M,.15*M].map(_=>Math.sin(w*46+m*9)>.55?_*.3:_):[.115*M,.062*M,.028*M]},[-.32,-.5,-.72],[.32,.3,.95],.034);this.group=new ze;let x=new Qt(f,de(new ue({vertexColors:!0,roughness:.85}),{tag:"hawk"})),g=new rn(1.5,1);g.rotateX(-Math.PI/2),g.rotateY(Math.PI),g.translate(0,.02,-.95),g.setAttribute("uv",new Ut([1,0,0,0,1,1,0,1],2)),this.tail=new Qt(g,e(Eu(!0))),this.group.add(x,this.wings,this.tail),this.group.scale.setScalar(1.35),this.group.visible=!1,t.add(this.group)}pose(t,e,n,i,s,a,o=0,l=0,c=1){this.group.position.set(t,e,n),this.group.rotation.set(-s,Math.PI/2-i,l,"YXZ");let h=this.wings.geometry.attributes.position,u=this.rest;for(let d=0;d<h.count;d++){let f=Math.abs(u[d*3]);h.setXYZ(d,u[d*3]*(1-o*.35),u[d*3+1]+Math.sin(a-f*.5)*f*f*.16*c+f*f*.035*(1-c)+f*.06,u[d*3+2]-o*f*.28)}h.needsUpdate=!0,this.wings.geometry.computeVertexNormals()}};var Mr=class{constructor(t,e,n,i){this.name=i,this.world=t,this.python=t.python,this.terrain=t.terrain,this.sound=e,this.tell=n,this.prey=[],this.time=0,this.score=0,this.eaten=0,this.over=null,this.wet=0}spawn(t,e,n){let i=new Co(this.world.scene,this.terrain,t);return this.name==="classic"&&i.group.scale.multiplyScalar(1.7),i.place(e,n),this.prey.push(i),i}dispose(){this.prey.forEach(t=>t.remove()),this.prey=[],xe.uPools.value.forEach(t=>{t.z=0}),xe.uHawk.value.w=0}pools(){let t=this.python.pos,e=this.prey.map(n=>[Math.hypot(n.x-t.x,n.z-t.z),n]).sort((n,i)=>n[0]-i[0]);xe.uPools.value.forEach((n,i)=>{let s=e[i]?.[1];s?n.set(s.x,s.z,this.name==="classic"?1.35:.5):n.z=0})}capture(t){this.prey.splice(this.prey.indexOf(t),1),t.remove(),this.eaten++;let e=t.kind==="mouse";return this.python.swallow(e?.5:.36),this.sound.gulp(t.x,t.z),e}end(t){this.over||(this.over=t,this.python.liftTo=0,this.python.mouthTo=0,this.sound.thud(),this.tell("over",t))}stream(t){let e=this.python,n=e.snout,i=this.terrain.height(n.x,n.z)<ae-.1;this.wet-=t,e.speed>.4&&i&&(this.wet<=0||!this.inside)&&(this.wet=.5+Math.random()*.35,this.sound.splash(n.x,n.z)),this.inside=i}},Po=class extends Mr{constructor(...t){super(...t,"classic"),this.python.overlap=!0,this.python.reset(-11,.5,0,8.4),this.want=0,this.world.ring.visible=!0,this.food(3,0)}open(t,e){return Qe(t,e)<-1.9&&un(t,e)>.5}food(t,e){let n=t,i=e;for(let s=0;s<200&&(t==null||s);s++){n=(Math.random()*2-1)*se.x,i=(Math.random()*2-1)*se.z;let a=this.python.pos;if(this.open(n,i)&&Math.hypot(n-a.x,i-a.z)>6&&!this.python.touches(n,i,1.1,0))break}t!=null&&!this.open(t,e)&&(n=-1,i=0),this.spawn("frog",n,i)}step(t,e){let n=this.python;if(this.over){n.steer(t,{want:null,speed:0,sway:0}),n.dead=Wt(n.dead,1,5,t),n.update(t);return}this.time+=t,e.angle!=null&&(this.want=e.angle);let i=5.1+Math.min(3,this.eaten*.085),s=n.snout,a=this.prey.reduce((l,c)=>Math.min(l,Math.hypot(c.x-s.x,c.z-s.z)),99);n.steer(t,{want:this.want,speed:i*(e.sprint?1.5:1),agility:4.1+i*.16,sway:.4,accel:5}),n.mouthTo=a<1.9?.55:0,n.update(t);for(let l of[...this.prey]){l.update(t,null,(h,u)=>this.open(h,u)&&!n.touches(h,u,.6,0),!0),l.hop&&!l.heard&&(l.heard=!0,this.sound.hop(l.x,l.z)),l.hop||(l.heard=!1);let c=n.snout;if(Math.hypot(l.x-c.x,l.z-c.z)<.62+n.girth){let h=this.capture(l);if(this.score+=h?3:1,n.grow(h?3.4:2.2),this.tell("score"),!h&&(this.food(),this.eaten%5===0)){this.food();let u=this.prey.pop(),d=this.spawn("mouse",u.x,u.z);u.remove(),d.leaves=11}}else l.leaves&&(l.leaves-=t)<=0&&(this.prey.splice(this.prey.indexOf(l),1),l.remove())}this.stream(t),this.pools();let o=n.snout;if(Qe(o.x,o.z)>-.1)return this.end("edge");n.touches(o.x,o.z,n.girth*.3,n.girth*7+2.6)&&this.end("tail")}},dc=4.6,Do=class extends Mr{constructor(...e){super(...e,"survival");_c(this,"open",(e,n)=>Math.hypot(e,n)<Re-3&&un(e,n)>.3&&this.terrain.clearance(e,n)>.75);this.python.reset(-9,5,-.3,8.6),this.world.ring.visible=!1,this.energy=100,this.want=-.3,this.idle=0,this.strike=null,this.cool=0,this.cover=0,this.evaded=0,this.coiling=0,this.hawk=new Io(this.world.scene),this.danger={state:"away",t:26},this.jolt=0,this.spawn("frog",-1,2.5),this.spawn("mouse",1.5,-5);for(let n=0;n<9;n++)this.populate(12)}dispose(){super.dispose(),this.world.shelter=null,this.world.scene.remove(this.hawk.group)}populate(e=20){let n=this.python.pos;for(let i=0;i<60;i++){let s=Math.random()*mt,a=e+Math.random()*17,o=n.x+Math.cos(s)*a,l=n.z+Math.sin(s)*a;if(this.open(o,l)&&this.prey.every(c=>Math.hypot(c.x-o,c.z-l)>6)){let c=this.prey.filter(h=>h.kind==="frog").length;this.spawn(c<7&&(this.prey.length-c>=4||Math.random()<.64)?"frog":"mouse",o,l);return}}}target(){let e=this.python,n=e.snout,i=null,s=1e9;for(let a of this.prey){let o=Math.hypot(a.x-n.x,a.z-n.z),l=Math.abs(ye(Math.atan2(a.z-e.pos.z,a.x-e.pos.x)-e.headYaw));o>dc+1.4||l>.75||o+l*4<s&&(s=o+l*4,i=a)}return i}striking(e){let n=this.strike,i=this.python;if(n.t+=e,i.dart=n.phase==="launch",n.phase==="load")n.aim&&(i.lookAt=n.aim),i.speed=Wt(i.speed,0,9,e),n.coil=i.gather,i.slack=Math.min(n.coil,i.slack+e*10),i.liftTo=.5,i.mouthTo=n.t>.1?.7:0,i.speed>.2&&i.steer(e,{want:null,speed:0,sway:0,solid:!0}),n.t>.19&&(n.phase="launch",n.t=0,n.moved=0,n.from=i.length-i.slack,n.reach=n.aim&&!n.aim.gone?St(Math.hypot(n.aim.x-i.pos.x,n.aim.z-i.pos.z)-i.headLength*.35,1.4,dc+.8):dc,this.sound.strike());else if(n.phase==="launch"){let s=ft(38,22,St(n.moved/n.reach)),a=Math.min(s*e,n.reach-n.moved),o=i.odometer,l=n.aim&&!n.aim.gone&&n.reach-n.moved>.6?n.aim:null,c=!1;for(let u=0;u<a&&!c;u+=.04){let d=Math.min(.04,a-u);l&&i.bend(Math.atan2(l.z-i.pos.z,l.x-i.pos.x),d),c=i.headSpace(i.heading,i.pos.x+Math.cos(i.heading)*.06,i.pos.z+Math.sin(i.heading)*.06)<0,c||i.advance(Math.cos(i.heading)*d,Math.sin(i.heading)*d,!0)}i.travel=i.heading,i.phase=0,i.lookAt=null,n.met=c,n.moved+=a,i.slack=Math.max(0,n.coil*(1-n.moved/n.reach*1.1)),i.stretch=St((n.from+n.moved)/(i.length-i.slack),1,1.13),i.mouthTo=1,i.liftTo=.28;let h=i.snout;for(let u of[...this.prey])if(Math.hypot(u.x-h.x,u.z-h.z)<1.05){this.feed(u),n.hit=!0,n.moved=n.reach;break}(c||n.moved>=n.reach-.01||a>.1&&i.odometer-o<a*.3)&&(n.phase="recover",n.t=0,i.speed=0)}else i.mouthTo=n.hit&&n.t<.5?.35*(1+Math.sin(n.t*26))*.5:0,i.liftTo=0,i.lookAt=null,n.met&&n.t<.2?i.back(e*2.6):i.slack=Wt(i.slack,0,7,e),n.t>(n.hit?.42:.3)&&(this.strike=null,this.cool=.22,i.mouthTo=0)}feed(e){let n=this.capture(e);this.energy=Math.min(100,this.energy+(n?50:32)),this.full=Math.max(this.full||0,n?9:5),this.python.grow((n?1.7:1)*St(1.2-this.python.grown/60,.12,1)),this.score+=n?20:10,this.tell("score")}step(e,n,i){let s=this.python;if(this.over){s.steer(e,{want:null,speed:0,sway:0}),s.slack=Wt(s.slack,0,5,e),s.dead=Wt(s.dead,1,4,e),s.update(e),this.hawking(e);return}this.time+=e,this.cool-=e;let a=n.angle!=null,o=a&&n.sprint&&this.energy>4;if(n.strike&&!this.strike&&this.cool<=0&&(this.strike={phase:"load",t:0,aim:this.target()},this.energy-=.5,this.idle=0,this.coiling=0),this.strike)this.striking(e);else if(a){this.idle=0,this.coiling=0,s.liftTo=0,s.lookAt=null,this.want=i+n.angle;let h=1-(n.force!=null?1-St(n.force,.35,1):0);s.steer(e,{want:this.want,speed:(o?8.7:4.7)*h*(1-.12*this.cover),agility:o?4.2:3.7,sway:o?.42:.56,accel:3.4,solid:!0})}else if(this.idle+=e,this.idle>5&&this.coiling<s.length*.82+3){this.coiling+=s.speed*e;let u=St(this.coiling/(s.length*.82)),d=ft(1.9+s.length*.045,s.girth*2.1,u);s.steer(e,{want:s.travel+1,speed:2.1*(1-u*.55),agility:s.speed/d,sway:0,accel:2,solid:!0})}else{s.steer(e,{want:null,speed:0,accel:2.4,sway:.5,solid:!0});let u=this.target();s.lookAt=u,s.liftTo=this.idle>1.2?.55:.12}this.strike||(s.slack=s.slack<.01?0:Wt(s.slack,0,9,e)),s.update(e);let l=s.snout;this.cover=this.terrain.coverAt(s.pos.x,s.pos.z);for(let h of[...this.prey])!this.strike&&Math.hypot(h.x-l.x,h.z-l.z)<.62+s.girth*.5&&this.feed(h);let c={x:s.pos.x,z:s.pos.z,noise:(.16+St(s.speed/4.7,0,1)*.5+ht(5,8.5,s.speed)*1.15+(this.strike?.phase==="launch"?.4:0))*(1-this.cover*.5)};this.prey.forEach(h=>{let u=h.hop;h.update(e,c,this.open),h.hop&&!u&&this.sound.hop(h.x,h.z)});for(let h of[...this.prey])Math.hypot(h.x-s.pos.x,h.z-s.pos.z)>42&&(this.prey.splice(this.prey.indexOf(h),1),h.remove());this.prey.length<11&&this.populate(this.prey.length<6?14:22),this.full=Math.max(0,(this.full||0)-e),this.energy-=e*((this.full?0:.95+Math.min(.6,this.time*.0025))+(o?1.1:0)),this.points=(this.points||0)+e,this.points>=1&&(this.points-=1,this.score+=1,this.tell("score")),this.jolt=Math.max(0,this.jolt-e),this.stream(e),this.pools(),this.hawking(e),this.energy<=0&&(this.energy=0,this.end(this.struck>0?"hawk":"hunger")),this.struck=Math.max(0,(this.struck||0)-e)}hawking(e){let n=this.danger,i=this.python.pos,s=xe.uHawk.value;if(n.t-=e,n.age=(n.age||0)+e,n.state==="away"){s.w=Math.max(0,s.w-e*1.5),!this.over&&n.t<=0&&(n.state="circling",n.t=n.total=Math.max(5.4,7.4-this.time*.008),n.a=Math.random()*mt,n.age=0,this.sound.cry(i.x+Math.cos(n.a)*16,i.z+Math.sin(n.a)*16),this.tell("hawk","warn"));return}if(n.state==="circling"){let a=1-n.t/n.total,o=ft(13,1.7,ht(0,.95,a));n.a+=e*ft(.55,1.5,a);let l=i.x+Math.cos(n.a)*o,c=i.z+Math.sin(n.a)*o;n.x=Wt(n.x??l,l,6,e),n.z=Wt(n.z??c,c,6,e),s.set(n.x,n.z,-n.a,Math.min(.86,s.w+e));let h=xe.uSun.value,u=15;this.hawk.group.visible=!0,this.hawk.pose(n.x+h.x/h.y*u,u,n.z+h.z/h.y*u,n.a+Math.PI/2,0,this.time*9,0,.34,ht(.1,.5,te(this.time*.8,6))),this.exposed=ft(this.exposed??1,1-this.cover,1-Math.exp(-4*e)),n.t<=0&&(this.cover>.5?(n.state="leaving",n.t=2.4,this.score+=15,this.evaded++,this.tell("score"),this.tell("hawk","safe")):(n.state="diving",n.t=.62,n.fx=this.hawk.group.position.clone(),this.sound.cry(n.x,n.z)))}else if(n.state==="diving"){let a=1-n.t/.62,o=n.fx,l=Math.atan2(i.z-o.z,i.x-o.x);this.hawk.pose(ft(o.x,i.x,a),ft(o.y,1.1,a*a*.4+a*.6),ft(o.z,i.z,a),l,-.9*(1-a),1.2,1-a*.4),s.set(ft(n.x,i.x,a),ft(n.z,i.z,a),Math.PI/2-l,.9),n.t<=0&&(this.cover>.5?(this.tell("hawk","safe"),this.score+=15,this.evaded++):this.over||(this.energy-=50,this.struck=.5,this.jolt=.5,this.sound.thud(),this.tell("hawk","hit")),n.state="leaving",n.t=2.4,n.a=l-Math.PI/2,n.x=i.x,n.z=i.z,n.low=!0)}else{let a=1-n.t/2.4,o=a*a*26+a*5,l=n.a+Math.PI/2,c=n.low?1.1+a*17:15;n.ox??(n.ox=n.x),n.oz??(n.oz=n.z);let h=n.ox+Math.cos(l)*o,u=n.oz+Math.sin(l)*o;this.hawk.pose(h,c,u,l,n.low?.5:0,this.hawk.t=(this.hawk.t||0)+e*12),s.set(h,u,-n.a,Math.max(0,.85*(1-a))),n.t<=0&&(this.hawk.group.visible=!1,this.danger={state:"away",t:Math.max(15,30-this.time*.05)*(.8+Math.random()*.4)},this.tell("hawk","clear"))}}refuge(){let e=this.danger;if(!(!this.over&&(e.state==="circling"||e.state==="diving")))return this.world.shelter=this.haven=null,null;let i=this.nearestCover();(!this.haven||i.d<Math.hypot(this.haven.x-this.python.pos.x,this.haven.z-this.python.pos.z)-this.haven.r-1.5)&&(this.haven=i);let s=this.cover>.5;return this.world.shelter={x:this.haven.x,z:this.haven.z,r:this.haven.r,level:s?.3:1},{x:this.haven.x,z:this.haven.z,safe:s,left:e.state==="circling"?St(e.t/e.total):0}}nearestCover(){let e=this.python.pos,n=null,i=1e9;for(let s of this.terrain.cover){let a=Math.hypot(s.x-e.x,s.z-e.z)-s.r;a<i&&(i=a,n=s)}return{x:n.x,z:n.z,r:n.r,d:i}}},Lo=class extends Mr{constructor(...t){super(...t,"attract"),this.world.ring.visible=!1,this.python.reset(-4,3,.1,13),this.spawn("frog",2.6,-3.2)}step(t){let e=this.python,n=e.pos;this.time+=t;let i=Math.max(0,Math.hypot((n.x+5)/1.3,n.z)-5),s=Math.atan2(-n.z,-5-n.x),a=i>0?e.travel+St(ye(s-e.travel),-.5,.5):e.travel+.25*Math.sin(this.time*.3);e.steer(t,{want:a,speed:1.35+.5*Math.sin(this.time*.5),sway:.55,agility:.9,accel:1}),e.update(t),this.prey.forEach(o=>o.update(t,null,(l,c)=>Qe(l,c)<-2&&un(l,c)>.5&&Math.hypot(l-n.x,c-n.z)>4,!0)),this.stream(t),this.pools()}};var Rs=r=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,Cs={sound:Rs('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/><path class="off" d="m16 9.5 5 5m0-5-5 5"/>'),camera:Rs('<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/>'),pause:Rs('<path d="M8.5 5.5v13M15.5 5.5v13"/>'),strike:Rs('<path d="M4 20c5-1 4-6 8-8s3-6 8-8c-.5 5-4 5-5 9s-6 6-11 7z"/>'),sprint:Rs('<path d="m5 6 6 6-6 6M13 6l6 6-6 6"/>'),arrow:Rs('<path d="M5 12h14m-6-6 6 6-6 6"/>')},Uo=class{constructor(t,e){this.root=t,this.act=e,t.innerHTML=`
      <canvas class="wild-view" tabindex="-1" aria-label="Snake game view" role="img"></canvas>
      <div class="wild-load"><p>Loading the jungle</p><i><b></b></i></div>
      <section class="wild-menu" aria-label="Choose a mode" hidden>
        <p class="wild-title"><span>Snake</span> <em>Into the Wild</em></p>
        <div class="wild-modes">
          <button type="button" data-act="classic"><strong>Classic</strong><span>Eat, grow, and keep clear of your tail.</span><small><span>Best</span> <b data-best="classic">0</b></small></button>
          <button type="button" data-act="survival"><strong>Survival</strong><span>Stalk, strike, and hide from the hawk.</span><small><span>Best</span> <b data-best="survival">0</b></small></button>
        </div>
        <ul class="wild-keys"><li><kbd>WASD</kbd><span>Move</span></li><li><kbd>Shift</kbd><span>Sprint</span></li><li><kbd>Space</kbd><span>Strike</span></li><li><kbd>C</kbd><span>Camera</span></li><li><kbd>P</kbd><span>Pause</span></li></ul>
      </section>
      <div class="wild-hud" hidden>
        <div class="wild-score"><p><span>Score</span> <b data-score>0</b></p><p class="wild-best"><span>Best</span> <b data-top>0</b></p>
          <div class="wild-hunger" role="meter" aria-label="Energy" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
        <div class="wild-alert" role="status"><span class="wild-point">${Cs.arrow}</span><span data-alert></span><i class="wild-clock" hidden></i></div>
      </div>
      <div class="wild-tools"><button type="button" data-act="camera" aria-label="Change camera">${Cs.camera}</button><button type="button" data-act="sound" aria-label="Sound" aria-pressed="true">${Cs.sound}</button><button type="button" data-act="pause" aria-label="Pause">${Cs.pause}</button></div>
      <div class="wild-touch" dir="ltr" hidden><div class="wild-stick"><i></i></div><div class="wild-actions"><button type="button" data-hold="sprint" aria-label="Sprint">${Cs.sprint}</button><button type="button" data-hold="strike" aria-label="Strike">${Cs.strike}</button></div></div>
      <section class="wild-panel" aria-live="polite" hidden><h4 data-head></h4><p class="wild-result"><span>Score</span> <b data-final>0</b></p><p class="wild-record" hidden>New best</p>
        <div><button type="button" class="is-main" data-act="resume">Resume</button><button type="button" class="is-main" data-act="retry">Play again</button><button type="button" data-act="menu">Change mode</button></div></section>`,this.q=n=>t.querySelector(n),this.canvas=this.q("canvas"),this.alert=this.q(".wild-alert"),this.bar=this.q(".wild-hunger i"),this.point=this.q(".wild-point"),t.addEventListener("click",n=>{let i=n.target.closest("[data-act]");i&&e(i.dataset.act)}),t.addEventListener("touchend",n=>{let i=n.target.closest("[data-act]"),s=n.changedTouches[0];!i||!n.cancelable||!i.contains(document.elementFromPoint(s.clientX,s.clientY))||(n.preventDefault(),e(i.dataset.act))},{passive:!1})}progress(t){this.q(".wild-load b").style.transform=`scaleX(${t})`}fail(){this.q(".wild-load").classList.add("is-failed"),this.q(".wild-load p").textContent="The jungle could not load. Close the game and try again."}state(t,e,n){this.root.dataset.state=t,this.root.dataset.mode=e||"",this.q(".wild-load").hidden=t!=="loading",this.q(".wild-menu").hidden=t!=="menu",this.q(".wild-hud").hidden=!e,this.q(".wild-panel").hidden=t!=="paused"&&t!=="over",this.q(".wild-touch").hidden=!(n&&t==="playing"),this.q('[data-act="pause"]').hidden=t!=="playing",this.q('[data-act="camera"]').hidden=t!=="playing",this.q(".wild-tools").hidden=t==="loading"}best(t){for(let e of["classic","survival"])this.q(`[data-best="${e}"]`).textContent=t[e]}score(t,e){this.q("[data-score]").textContent=t,this.q("[data-top]").textContent=Math.max(t,e)}energy(t){t=Math.round(t),t!==this.shown&&(this.shown=t,this.bar.style.transform=`scaleX(${t/100})`,this.bar.parentNode.setAttribute("aria-valuenow",t),this.bar.parentNode.classList.toggle("is-low",t<26))}say(t,e="",n=0){clearTimeout(this.timer),t&&this.said!==t&&(this.said=t,this.q("[data-alert]").textContent=t),this.alert.dataset.tone=e,this.alert.classList.toggle("is-on",!!t),n&&(this.timer=setTimeout(()=>this.say(""),n*1e3))}clock(t){let e=this.q(".wild-clock");e.hidden=t==null,t!=null&&(e.style.transform=`scaleX(${t})`)}aim(t){this.point.hidden=t==null,t!=null&&(this.point.style.transform=`rotate(${t}rad)`)}panel(t,{score:e,record:n,over:i}){this.q("[data-head]").textContent=t,this.q("[data-final]").textContent=e,this.q(".wild-record").hidden=!n,this.q('[data-act="resume"]').hidden=i,this.q('[data-act="retry"]').textContent=i?"Play again":"Restart",this.q('[data-act="retry"]').classList.toggle("is-main",i)}sound(t){this.q('[data-act="sound"]').setAttribute("aria-pressed",t)}},Fo=class{constructor(t,e,n){this.keys=new Set,this.tapped=new Set,this.stick=null,this.held={sprint:!1},this.strike=!1,this.touch=matchMedia("(pointer: coarse)").matches,this.hud=t;let i={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"};window.addEventListener("keydown",u=>{let d=e();if(!d||u.metaKey||u.ctrlKey||u.altKey)return;let f=i[u.code],x=d==="playing";if(x&&(f||u.code==="Space"||u.key==="Shift")){u.preventDefault(),u.stopPropagation(),f?(this.keys.add(f),this.tapped.add(f)):u.key==="Shift"?this.held.shift=!0:u.repeat||(this.strike=!0);return}if(f&&u.code.startsWith("Arrow")){u.preventDefault(),u.stopPropagation(),x||this.browse(f);return}if(!u.repeat){if(u.code==="KeyC"&&x)n("camera");else if(u.code==="KeyP")n(x?"pause":"resume");else if(u.code==="KeyR"&&d!=="menu")n("retry");else if(u.code==="KeyM")n("sound");else return;u.preventDefault(),u.stopPropagation()}},!0),window.addEventListener("keyup",u=>{i[u.code]&&this.keys.delete(i[u.code]),u.key==="Shift"&&(this.held.shift=!1),u.code==="Space"&&e()==="playing"&&u.preventDefault()},!0),window.addEventListener("blur",()=>this.clear());let s=t.q(".wild-stick"),a=t.q(".wild-stick i"),o=t.canvas,l=u=>{let d=u.clientX-this.stick.x,f=u.clientY-this.stick.y,x=Math.hypot(d,f),g=Math.min(x,46);a.style.transform=`translate(${d/(x||1)*g}px, ${f/(x||1)*g}px)`,this.stick.angle=x>9?Math.atan2(f,d):this.stick.angle,this.stick.force=x>9?g/46:0},c=u=>{if(u.pointerType==="mouse"||e()!=="playing"||(u.preventDefault(),this.touch||(this.touch=!0,n("touch")),this.stick))return;let d=t.root.getBoundingClientRect();u.clientX-d.left>d.width*.62||(this.stick={id:u.pointerId,x:u.clientX,y:u.clientY,angle:null,force:0},s.classList.add("is-on"),s.style.left=`${u.clientX-d.left}px`,s.style.top=`${u.clientY-d.top}px`,o.setPointerCapture?.(u.pointerId))},h=u=>{this.stick?.id===u.pointerId&&(this.stick=null,this.drop())};this.drop=()=>{s.classList.remove("is-on"),s.style.left=s.style.top="",a.style.transform=""},o.addEventListener("pointerdown",c),o.addEventListener("pointermove",u=>{this.stick?.id===u.pointerId&&l(u)}),o.addEventListener("pointerup",h),o.addEventListener("pointercancel",h),t.root.addEventListener("touchend",u=>{u.cancelable&&(u.target===o||u.target.closest("[data-hold]"))&&u.preventDefault()},{passive:!1});for(let u of["gesturestart","dblclick"])t.root.addEventListener(u,d=>d.preventDefault(),{passive:!1});t.root.querySelectorAll("[data-hold]").forEach(u=>{let d=u.dataset.hold,f=x=>g=>{g.preventDefault(),u.classList.toggle("is-on",x),d==="strike"?x&&(this.strike=!0):this.held.sprint=x};u.addEventListener("pointerdown",f(!0));for(let x of["pointerup","pointercancel","pointerleave"])u.addEventListener(x,f(!1));u.addEventListener("contextmenu",x=>x.preventDefault())})}browse(t){let e=[...this.hud.root.querySelectorAll(".wild-menu button, .wild-panel button")].filter(a=>a.offsetParent&&!a.hidden),n=e.indexOf(document.activeElement);if(!e.length)return;let i=document.documentElement.dir==="rtl",s=t==="down"||t===(i?"left":"right")?1:-1;e[(n+(n<0?1:s)+e.length)%e.length].focus()}clear(){this.keys.clear(),this.tapped.clear(),this.held={sprint:!1},this.strike=!1,this.stick&&(this.stick=null,this.drop())}read(){let t=o=>this.keys.has(o)||this.tapped.has(o)?1:0,e=t("right")-t("left"),n=t("down")-t("up");this.tapped.clear();let i=e||n?Math.atan2(n,e):null,s=1;i==null&&this.stick?.force&&(i=this.stick.angle,s=this.stick.force);let a=this.strike;return this.strike=!1,{angle:i,force:s,strike:a,sprint:!!(this.held.sprint||this.held.shift)}}};var No=class r{constructor(t){this.base=t,this.on=!0,this.ready=!1,this.buffers={}}async start(){if(this.context){this.context.resume?.();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.context=new t;this.master=e.createGain(),this.master.gain.value=this.on?.85:0;let n=e.createDynamicsCompressor();this.master.connect(n),n.connect(e.destination);let i=e.sampleRate,s=this.noise=e.createBuffer(1,i,i),a=s.getChannelData(0);for(let l=0;l<i;l++)a[l]=Math.random()*2-1;this.slither=this.loop(this.noise,0),this.slitherFilter=e.createBiquadFilter(),this.slitherFilter.type="bandpass",this.slitherFilter.frequency.value=2100,this.slitherFilter.Q.value=.7,this.slither.gain.disconnect(),this.slither.gain.connect(this.slitherFilter).connect(this.master);let o=l=>fetch(`${this.base}audio/${l}.mp3`).then(c=>c.arrayBuffer()).then(c=>e.decodeAudioData(c));try{let[l,c,h]=await Promise.all(["jungle","stream","frogs"].map(o));this.beds=[];for(let f=0;f<4;f++){let x=this.loop(l,.34,f*l.duration/4.3,.97+f*.02),g=this.panner(9);x.gain.disconnect(),x.gain.connect(g).connect(this.master),this.beds.push({p:g,dx:Math.cos(f*1.571+.6)*14,dz:Math.sin(f*1.571+.6)*14,y:9})}let u=this.loop(c,.75);this.stream=this.panner(4),u.gain.disconnect(),u.gain.connect(this.stream).connect(this.master);let d=this.loop(h,.4);this.frogs=this.panner(5),d.gain.disconnect(),d.gain.connect(this.frogs).connect(this.master),this.ready=!0}catch{}}loop(t,e,n=0,i=1){let s=this.context,a=s.createBufferSource(),o=s.createGain();return a.buffer=t,a.loop=!0,a.playbackRate.value=i,o.gain.value=e,a.connect(o).connect(this.master),a.start(0,n),{s:a,gain:o}}panner(t=4){let e=this.context.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1.1,e}static put(t,e,n,i){t.positionX?(t.positionX.value=e,t.positionY.value=n,t.positionZ.value=i):t.setPosition(e,n,i)}set(t){this.on=t,this.master&&this.master.gain.setTargetAtTime(t?.85:0,this.context.currentTime,.06)}suspend(){this.context?.suspend?.()}resume(){this.context?.resume?.()}update(t,{head:e,yaw:n,speed:i,stream:s,pond:a}){if(!this.context)return;let o=this.context.listener,l=Math.cos(n),c=Math.sin(n);if(o.positionX?(o.positionX.value=e.x,o.positionY.value=2.4,o.positionZ.value=e.z,o.forwardX.value=l,o.forwardY.value=0,o.forwardZ.value=c,o.upX.value=0,o.upY.value=1,o.upZ.value=0):(o.setPosition(e.x,2.4,e.z),o.setOrientation(l,0,c,0,1,0)),this.level=Wt(this.level||0,St(i/9)*.085,6,t),this.slither.gain.gain.value=this.level*(.75+.25*Math.sin(performance.now()*.006)),this.slitherFilter.frequency.value=1500+i*150,!!this.ready){for(let h of this.beds)r.put(h.p,e.x+h.dx,h.y,e.z+h.dz);r.put(this.stream,s.x,0,s.z),r.put(this.frogs,a.x,.3,a.z)}}at(t,e,n=.4,i=5){let s=this.panner(i);return r.put(s,t,n,e),s.connect(this.master),s}burst({freq:t=900,q:e=1,time:n=.12,volume:i=.3,type:s="bandpass",sweep:a=0,to:o=this.master,delay:l=0}){if(!this.context)return;let c=this.context,h=c.currentTime+l,u=c.createBufferSource(),d=c.createBiquadFilter(),f=c.createGain();u.buffer=this.noise,d.type=s,d.Q.value=e,d.frequency.setValueAtTime(t,h),a&&d.frequency.exponentialRampToValueAtTime(a,h+n),f.gain.setValueAtTime(0,h),f.gain.linearRampToValueAtTime(i,h+n*.15),f.gain.exponentialRampToValueAtTime(8e-4,h+n),u.connect(d).connect(f).connect(o),u.start(h,Math.random()*.6,n+.05)}tone({from:t,to:e,time:n,volume:i=.2,type:s="sine",out:a=this.master,delay:o=0,wobble:l=0}){if(!this.context)return;let c=this.context,h=c.currentTime+o,u=c.createOscillator(),d=c.createGain();if(u.type=s,u.frequency.setValueAtTime(t,h),u.frequency.exponentialRampToValueAtTime(e,h+n),l){let f=c.createOscillator(),x=c.createGain();f.frequency.value=27,x.gain.value=l,f.connect(x).connect(u.frequency),f.start(h),f.stop(h+n)}d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(i,h+Math.min(.05,n*.2)),d.gain.exponentialRampToValueAtTime(8e-4,h+n),u.connect(d).connect(a),u.start(h),u.stop(h+n+.02)}strike(){this.burst({freq:700,sweep:3600,time:.2,volume:.34,q:.8})}gulp(t,e){if(!this.context)return;let n=this.at(t,e);this.burst({freq:420,time:.09,volume:.7,q:1.4,to:n}),this.tone({from:190,to:70,time:.17,volume:.5,out:n,delay:.07}),this.tone({from:120,to:55,time:.2,volume:.35,out:n,delay:.22})}hop(t,e){this.context&&this.burst({freq:1300,time:.07,volume:.22,to:this.at(t,e)})}splash(t,e){this.context&&this.burst({freq:900,sweep:2400,time:.22,volume:.12,q:.6,to:this.at(t,e)})}thud(){this.burst({freq:130,time:.3,volume:.9,type:"lowpass"}),this.burst({freq:1800,time:.25,volume:.14})}cry(t,e){if(!this.context)return;let n=this.at(t,e,12,12);this.tone({from:3050,to:1750,time:1.15,volume:.19,type:"sawtooth",out:n,wobble:120}),this.tone({from:3110,to:1800,time:1.1,volume:.16,out:n,wobble:80}),this.burst({freq:2700,sweep:1900,time:1,volume:.09,q:3,to:n})}};var h0={edge:"You left the clearing",tail:"You ran into your own tail",hunger:"You went hungry",hawk:"The hawk caught you"},Qn={get:(r,t)=>{try{return localStorage.getItem(`snake-wild-${r}`)??t}catch{return t}},set:(r,t)=>{try{localStorage.setItem(`snake-wild-${r}`,t)}catch{}}},zo=class{constructor(t,{base:e,visible:n,onScore:i=()=>{},debug:s=!1}){this.visible=n,this.onScore=i,this.debug=s,this.state="loading",this.base=e,this.look={classic:0,survival:0},this.scores={classic:+Qn.get("best-classic",0),survival:+Qn.get("best-survival",0)},this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,this.hud=new Uo(t,c=>this.act(c)),this.hud.state("loading"),this.sound=new No(e),this.sound.on=Qn.get("sound","1")==="1",this.hud.sound(this.sound.on),this.controls=new Fo(this.hud,()=>this.visible()?this.state:"",c=>this.act(c));let a=matchMedia("(pointer: coarse)").matches,o=new URLSearchParams(location.search).get("snaketier"),l=o??Qn.get("tier",a||(navigator.deviceMemory||8)<=4?1:2);this.world=new Ro(this.hud.canvas,St(+l||0,0,2)),this.fixed=o!=null,this.eye=new O(0,4,8),this.aim=new O,this.yaw=0,this.frames=[],document.addEventListener("visibilitychange",()=>{document.hidden&&this.hold()}),window.addEventListener("games:pause",()=>this.hold()),this.hud.canvas.addEventListener("webglcontextlost",c=>{c.preventDefault(),this.hold(),this.lost=!0}),this.hud.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),new ResizeObserver(()=>this.fit()).observe(t),this.root=t,this.load()}async load(){try{await this.world.load(this.base,t=>this.hud.progress(t*.9)),this.fit(),this.start("attract"),this.film(1,!0),this.world.update(.016,this.focus,16),await this.world.renderer.compileAsync(this.world.scene,this.world.camera),this.hud.progress(1),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.last=performance.now(),this.debug||requestAnimationFrame(t=>this.frame(t)),this.ready=!0}catch(t){console.error(t),this.hud.fail()}}fit(){let t=this.root.getBoundingClientRect();t.width&&this.world.air&&(this.world.resize(t.width,t.height),this.frameArena())}frameArena(){let t=this.world.camera.clone(),e=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([n,i])=>new O(n*(se.x+1),.4,i*(se.z+.9)));t.fov=36,t.updateProjectionMatrix();for(let n=26;n<100;n+=.5)if(t.position.set(0,n*.972,n*.235),t.lookAt(0,0,0),t.updateMatrixWorld(),e.every(i=>{let s=i.clone().project(t);return Math.abs(s.x)<.97&&s.y<.93&&s.y>-.97})){this.arenaDistance=n;return}this.arenaDistance=100}start(t){this.mode?.dispose(),this.hud.say(""),this.hud.aim(null),this.hud.clock(null),this.controls.clear();let e={classic:Po,survival:Do,attract:Lo}[t];this.mode=new e(this.world,this.sound,(n,i)=>this.hear(n,i)),this.yaw=this.world.python.heading,this.cut=!0,this.fell=0,t!=="attract"&&(this.state="playing",this.hud.shown=null,this.hud.energy(100),this.hud.score(0,this.scores[t]),this.onScore(0),this.hud.state("playing",t,this.controls.touch),this.hud.canvas.focus({preventScroll:!0})),t==="survival"&&!+Qn.get("hid",0)&&this.hud.say("When a hawk circles, hide in tall ferns","",6)}act(t){if(!this.ready)return;let e=this.mode?.name;t==="classic"||t==="survival"?(this.sound.start(),this.start(t)):t==="retry"?e!=="attract"&&(this.sound.start(),this.start(e)):t==="pause"?this.hold():t==="resume"?this.state==="paused"&&(this.state="playing",this.hud.state("playing",e,this.controls.touch),this.last=performance.now(),this.sound.start(),this.hud.canvas.focus({preventScroll:!0})):t==="menu"?(this.start("attract"),this.state="menu",this.hud.best(this.scores),this.hud.state("menu"),this.hud.q(".wild-menu button").focus({preventScroll:!0})):t==="camera"?this.look[e]=(this.look[e]+1)%(e==="survival"?3:2):t==="touch"?this.hud.state(this.state,e,!0):t==="sound"&&(this.sound.set(!this.sound.on),Qn.set("sound",this.sound.on?"1":"0"),this.hud.sound(this.sound.on),this.sound.on&&this.sound.start())}hold(){this.controls.clear(),this.sound.suspend(),this.state==="playing"&&(this.state="paused",this.hud.panel("Paused",{score:this.mode.score}),this.hud.state("paused",this.mode.name),this.visible()&&this.hud.q('[data-act="resume"]').focus({preventScroll:!0}))}hear(t,e){let n=this.mode.name,i=this.hud;if(t==="score")i.score(this.mode.score,this.scores[n]),this.onScore(this.mode.score);else if(t==="hawk")e==="warn"?i.say("Hawk! Hide in the lit ferns","warn"):e==="safe"?(i.say("The hawk lost you","safe",2.4),Qn.set("hid",1)):e==="hit"&&i.say("Caught in the open. Hide in ferns next time","warn",3.2),e!=="warn"&&(i.aim(null),i.clock(null));else if(t==="over"){let s=this.mode.score,a=s>this.scores[n];a&&(this.scores[n]=s,Qn.set(`best-${n}`,s)),this.fell=.85,this.record=a,i.say(""),i.aim(null),i.clock(null),this.controls.clear()}}tick(t,e){let n=this.mode;if(this.state!=="paused"){if(n.name==="survival"){n.step(t,e.angle==null?e:{...e,angle:e.angle+Math.PI/2},this.yaw),this.hud.energy(n.energy);let i=n.refuge(),s=this.world.python.pos;i&&(this.hud.clock(i.left),i.safe?(this.hud.say("Hidden. Wait for the hawk to leave","safe"),this.hud.aim(null)):(this.hud.say("Hawk! Hide in the lit ferns","warn"),this.hud.aim(Math.atan2(i.z-s.z,i.x-s.x)-this.yaw-Math.PI/2)))}else n.step(t,e);this.state==="playing"&&n.over&&(this.fell-=t)<=0&&(this.state="over",this.hud.panel(h0[n.over],{score:n.score,record:this.record,over:!0}),this.hud.state("over",n.name),this.hud.q('[data-act="retry"]').focus({preventScroll:!0}))}}film(t,e=this.cut){let n=this.world,i=n.python,s=i.pos,a=this.mode,o=n.camera,l=o.aspect<1.12,c=new O(s.x,i.y[0]||.4,s.z),h=new O,u=new O,d=46,f=5,x=1,g=17,m=.019;if(a.name==="classic"){d=36;let M=l!==!!this.look.classic,_=M?l?27/Math.max(.46,o.aspect)*.62:21:this.arenaDistance;if(x=0,m=.0035,f=3.2,g=M?17:21.5,M){let E=Math.tan(d*Math.PI/360)*_,R=Math.max(0,se.x+2.4-E*o.aspect),I=Math.max(0,se.z+2.6-E);u.set(St(s.x+Math.cos(i.travel)*1.6,-R,R),0,St(s.z+Math.sin(i.travel)*1.6,-I,I))}a.over&&u.lerp(c,.35),h.set(u.x,_*.972,u.z+_*.235)}else if(a.name==="survival"){let M=this.look.survival,_=i.girth-.37;this.yaw=e?i.travel:this.yaw+ye(i.travel-this.yaw)*(1-Math.exp(-(a.strike||a.coiling?.25:St(i.speed/4.7)*1.55)*t));let[E,R,I]=[[8.2,7.4,2.4],[6.5,15.5,1.6],[5.6,2.5,3]][M].map((v,b)=>v*(1+_*(b<2?1.1:.3))*(l&&b<2?1.28:1));d=M===2?50:46,M===1&&(g=20),m=M===1?.012:.019;let U=Math.cos(this.yaw),y=Math.sin(this.yaw);u.set(s.x+U*I,.3,s.z+y*I),h.set(s.x-U*E,R,s.z-y*E),h.y=Math.max(h.y,n.terrain.groundHeight(h.x,h.z)+1.4),f=4.6,a.jolt>0&&!this.still&&(h.x+=(Math.random()-.5)*a.jolt*.7,h.y+=(Math.random()-.5)*a.jolt*.7)}else{let M=i.travel+1.15+Math.sin(n.time*.07)*.5,_=l?8.8:6.6;d=36,f=.9,x=.6,m=.024,h.set(s.x+Math.cos(M)*_,1.55+.35*Math.sin(n.time*.11),s.z+Math.sin(M)*_),h.y+=Math.max(ae,n.terrain.groundHeight(h.x,h.z))*.8,u.copy(c),u.y+=.1;let E=new O(Math.sin(M),0,-Math.cos(M));l?u.y-=.95:u.addScaledVector(E,document.documentElement.dir==="rtl"?1.05:-1.05);let R=l?1.15:.5;u.x+=Math.cos(i.travel)*R,u.z+=Math.sin(i.travel)*R,this.still&&(f=3)}let p=e?1:1-Math.exp(-f*t);if(this.eye.lerp(h,p),this.aim.lerp(u,e?1:1-Math.exp(-(f+1.2)*t)),this.cut=!1,!this.still&&a.name==="survival"&&(this.rush=Wt(this.rush||0,ht(5.4,8.2,i.speed),3,t),d+=5*this.rush),this.fov!==d&&(this.fov=d,o.fov=d,o.updateProjectionMatrix()),o.position.copy(this.eye),o.lookAt(this.aim),!this.still&&a.name==="survival"){let M=n.time;this.lean=Wt(this.lean||0,St(i.spin*-.011,-.03,.03),3,t),o.rotateX(Math.sin(M*.53)*.0022+Math.sin(M*1.31)*.0012),o.rotateY(Math.sin(M*.41+1)*.0026),o.rotateZ(this.lean)}xe.uCut.value=x,n.scene.fog.density=e?m:Wt(n.scene.fog.density,m,3,t);let w=o.position.y>11;n.flora.crown.mesh.visible=!w,n.air.shafts.visible=!w,n.renderer.toneMappingExposure=Wt(n.renderer.toneMappingExposure,a.name==="classic"?1.62:1.22,4,t),n.butterflies.mesh.visible=a.name!=="classic",xe.uDapple.value=Wt(xe.uDapple.value,a.name==="classic"?.66:1,4,t),this.focus=a.name==="classic"&&g>20?new O(0,0,0):c,this.span=g,n.center=a.name==="classic"?null:c}advance(t,e){let n=Math.ceil(t/.0168);for(let s=0;s<n;s++)this.tick(t/n,s?{...e,strike:!1}:e);this.state!=="paused"&&(this.film(t),this.world.update(t,this.focus,this.span));let i=this.world.python;this.sound.update(t,{head:i.pos,yaw:this.mode.name==="survival"?this.yaw:-Math.PI/2,speed:i.speed,stream:{x:je(i.pos.z),z:i.pos.z},pond:{x:je(-14)-4,z:-14}})}frame(t){requestAnimationFrame(i=>this.frame(i));let e=Math.min(.05,(t-this.last)/1e3),n=t-this.last;if(this.last=t,!this.visible()||document.hidden||this.lost){this.state==="playing"&&this.hold(),this.frames.length=0;return}this.state==="paused"&&this.drawn||(this.drawn=this.state==="paused",this.advance(e,this.controls.read()),this.world.render(),this.pace(n))}pace(t){if(this.fixed||t>400||(this.frames.push(t),this.frames.length<70))return;let e=this.frames.sort((n,i)=>n-i)[35];if(this.frames=[],e<23){this.slow=0;return}++this.slow<2&&e<40||(this.slow=0,this.world.tier>0?(this.world.setTier(this.world.tier-1),Qn.set("tier",this.world.tier)):this.thin||(this.thin=!0,this.world.quality={...this.world.quality,dpr:.6,grass:.2},this.world.resize()))}};(()=>{let r=document.currentScript,t=document.querySelector('[data-game-panel="snake"]'),e=document.querySelector("[data-game-stage]");if(!t||window.Snake3D)return;try{let o=document.createElement("canvas").getContext("webgl2");if(!o)return;o.getExtension("WEBGL_lose_context")?.loseContext()}catch{return}window.dispatchEvent(new CustomEvent("games:pause")),window.Snake3D={step(){},crash(){}};let n=document.createElement("div");n.className="wild",t.append(n),t.classList.add("is-wild");let i=t.querySelector("[data-snake-score]"),s=new URLSearchParams(location.search).has("snakedebug"),a=new zo(n,{base:new URL("snake-wild/assets/",r?.src||new URL("/games/",location.href)).href,debug:s,visible:()=>!t.hidden&&(!e||e.classList.contains("is-open")),onScore:o=>{i&&(i.textContent=o)}});s&&(window.SnakeWild=a)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
