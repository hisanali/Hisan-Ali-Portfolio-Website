import{a as ed}from"./chunk-WOT6VMZA.js";var Cs={};ed(Cs,{Bin:()=>rn,crown:()=>pa,cyl:()=>Ht,deform:()=>Iv,lathe:()=>Wn,merge:()=>dr,mirrorZ:()=>Uv,plate:()=>Fe,rbox:()=>St,ring:()=>Ki,rod:()=>Il,tube:()=>Ji});var Ad=0,zh=1,Rd=2;var oa=1,Cd=2,wi=3,Wi=0,ze=1,hn=2,Zi=0,Js=1,sr=2,Vh=3,Hh=4,Id=5,vs=100,Pd=101,Ld=102,Dd=103,Ud=104,Fd=200,Nd=201,Od=202,Bd=203,ac=204,cc=205,kd=206,zd=207,Vd=208,Hd=209,Gd=210,Wd=211,Xd=212,qd=213,Yd=214,Fc=0,Nc=1,Oc=2,Ks=3,Bc=4,kc=5,zc=6,Vc=7,Gh=0,Zd=1,$d=2,ui=0,Jd=1,Kd=2,Qd=3,jd=4,tf=5,ef=6,nf=7;var Wh=300,rr=301,or=302,Hc=303,Gc=304,aa=306,Qs=1e3,Hi=1001,lc=1002,wn=1003,sf=1004;var ca=1005;var Be=1006,Wc=1007;var Ti=1008;var Gn=1009,Xh=1010,qh=1011,Qr=1012,Xc=1013,Ei=1014,di=1015,As=1016,qc=1017,Yc=1018,jr=1020,Yh=35902,Zh=35899,$h=1021,Jh=1022,En=1023,Vr=1026,to=1027,Rs=1028,Zc=1029,eo=1030,$c=1031;var Jc=1033,la=33776,ha=33777,ua=33778,da=33779,Kc=35840,Qc=35841,jc=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37808,rl=37809,ol=37810,al=37811,cl=37812,ll=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,_l=36492,vl=36494,yl=36495,Ml=36283,bl=36284,Sl=36285,wl=36286;var Io=2300,hc=2301,oc=2302,Ch=2400,Ih=2401,Ph=2402;var rf=3200,of=3201;var Kh=0,af=1,$i="",mn="srgb",Xi="srgb-linear",Po="linear",fe="srgb";var Zs=7680;var Lh=519,cf=512,lf=513,hf=514,Qh=515,uf=516,df=517,ff=518,pf=519,Dh=35044,jh=35048;var tu="300 es",ci=2e3,Lo=2001;var qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nh=Math.PI/180,Do=180/Math.PI;function no(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Jp(i,t){return(i%t+t)%t}function ih(i,t,e){return(1-e)*i+e*t}function yo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),A=Math.atan2(T,p*S);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}let _=a*S;if(c=c*g+d*_,l=l*g+f*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sh=new L,nd=new je,Jt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],S=s[1],b=s[4],_=s[7],T=s[2],A=s[5],C=s[8];return r[0]=o*x+a*S+c*T,r[3]=o*g+a*b+c*A,r[6]=o*p+a*_+c*C,r[1]=l*x+h*S+u*T,r[4]=l*g+h*b+u*A,r[7]=l*p+h*_+u*C,r[2]=d*x+f*S+m*T,r[5]=d*g+f*b+m*A,r[8]=d*p+f*_+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rh.makeScale(t,e)),this}rotate(t){return this.premultiply(rh.makeRotation(-t)),this}translate(t,e){return this.premultiply(rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rh=new Jt;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mf(){let i=Uo("canvas");return i.style.display="block",i}var id={};function Hr(i){i in id||(id[i]=!0,console.warn(i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:t,whitePoint:n,transfer:Po,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var ae=Kp();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ar===void 0&&(Ar=Uo("canvas")),Ar.width=t.width,Ar.height=t.height;let s=Ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=no(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oh(s[o].image)):r.push(oh(s[o]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,ah=new L,gn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Be,o=Ti,a=En,c=Gn,l=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=no(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Wh;gn.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(f+1)/2,T=(p+1)/2,A=(h+d)/4,C=(u+x)/4,w=(m+g)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=C/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=w/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new gn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mo),ka.subVectors(this.max,Mo),Rr.subVectors(t.a,Mo),Cr.subVectors(t.b,Mo),Ir.subVectors(t.c,Mo),ds.subVectors(Cr,Rr),fs.subVectors(Ir,Cr),Ws.subVectors(Rr,Ir);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Ws.z,Ws.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Ws.z,0,-Ws.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Ws.y,Ws.x,0];return!ch(e,Rr,Cr,Ir,ka)||(e=[1,0,0,0,1,0,0,0,1],!ch(e,Rr,Cr,Ir,ka))?!1:(za.crossVectors(ds,fs),e=[za.x,za.y,za.z],ch(e,Rr,Cr,Ir,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,Ba=new Si,Rr=new L,Cr=new L,Ir=new L,ds=new L,fs=new L,Ws=new L,Mo=new L,ka=new L,za=new L,Xs=new L;function ch(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xs.fromArray(i,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),c=t.dot(Xs),l=e.dot(Xs),h=n.dot(Xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var tm=new Si,bo=new L,lh=new L,ys=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(lh)),this.expandByPoint(bo.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bi=new L,hh=new L,Va=new L,ps=new L,uh=new L,Ha=new L,dh=new L,pc=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),ps.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Va),a=ps.dot(this.direction),c=-ps.dot(Va),l=ps.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hh).addScaledVector(Va,d),f}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){uh.subVectors(e,t),Ha.subVectors(n,t),dh.crossVectors(uh,Ha);let o=this.direction.dot(dh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,t);let c=a*this.direction.dot(Ha.crossVectors(ps,Ha));if(c<0)return null;let l=a*this.direction.dot(uh.cross(ps));if(l<0||c+l>o)return null;let h=-a*ps.dot(dh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ms.crossVectors(n,On),ms.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ms.crossVectors(n,On)),ms.normalize(),Ga.crossVectors(On,ms),s[0]=ms.x,s[4]=Ga.x,s[8]=On.x,s[1]=ms.y,s[5]=Ga.y,s[9]=On.y,s[2]=ms.z,s[6]=Ga.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],S=n[3],b=n[7],_=n[11],T=n[15],A=s[0],C=s[4],w=s[8],v=s[12],y=s[1],I=s[5],D=s[9],O=s[13],N=s[2],B=s[6],F=s[10],$=s[14],H=s[3],st=s[7],lt=s[11],ft=s[15];return r[0]=o*A+a*y+c*N+l*H,r[4]=o*C+a*I+c*B+l*st,r[8]=o*w+a*D+c*F+l*lt,r[12]=o*v+a*O+c*$+l*ft,r[1]=h*A+u*y+d*N+f*H,r[5]=h*C+u*I+d*B+f*st,r[9]=h*w+u*D+d*F+f*lt,r[13]=h*v+u*O+d*$+f*ft,r[2]=m*A+x*y+g*N+p*H,r[6]=m*C+x*I+g*B+p*st,r[10]=m*w+x*D+g*F+p*lt,r[14]=m*v+x*O+g*$+p*ft,r[3]=S*A+b*y+_*N+T*H,r[7]=S*C+b*I+_*B+T*st,r[11]=S*w+b*D+_*F+T*lt,r[15]=S*v+b*O+_*$+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],S=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,b=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,_=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,T=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,A=e*S+n*b+s*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=S*C,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*C,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*C,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=b*C,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*C,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=_*C,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*C,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=T*C,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*C,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,S=c*l,b=c*h,_=c*u,T=n.x,A=n.y,C=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(m-b)*T,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(m+b)*C,s[9]=(g-S)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),a=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===ci)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===ci)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Lo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pr=new L,oi=new se,em=new L(0,0,0),nm=new L(1,1,1),ms=new L,Ga=new L,On=new L,od=new se,ad=new je,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,cd=new L,Lr=new je,ki=new se,Wa=new L,So=new L,sm=new L,rm=new je,ld=new L(1,0,0),hd=new L(0,1,0),ud=new L(0,0,1),dd={type:"added"},om={type:"removed"},Dr={type:"childadded",child:null},fh={type:"childremoved",child:null},ye=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=no(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new zn,n=new je,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(t,e){return Lr.setFromAxisAngle(t,e),this.quaternion.premultiply(Lr),this}rotateX(t){return this.rotateOnAxis(ld,t)}rotateY(t){return this.rotateOnAxis(hd,t)}rotateZ(t){return this.rotateOnAxis(ud,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ld,t)}translateY(t){return this.translateOnAxis(hd,t)}translateZ(t){return this.translateOnAxis(ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wa.copy(t):Wa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(So,Wa,this.up):ki.lookAt(Wa,So,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(ki),this.quaternion.premultiply(Lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Dr.child=t,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new L(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new L,zi=new L,ph=new L,Vi=new L,Ur=new L,Fr=new L,fd=new L,mh=new L,gh=new L,xh=new L,_h=new le,vh=new le,yh=new le,_s=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),zi.subVectors(n,e),ph.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(zi),c=ai.dot(ph),l=zi.dot(zi),h=zi.dot(ph),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return _h.setScalar(0),vh.setScalar(0),yh.setScalar(0),_h.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(vh,r.y),o.addScaledVector(yh,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),zi.subVectors(t,e),ai.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ai.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ur.subVectors(s,n),Fr.subVectors(r,n),mh.subVectors(t,n);let c=Ur.dot(mh),l=Fr.dot(mh);if(c<=0&&l<=0)return e.copy(n);gh.subVectors(t,s);let h=Ur.dot(gh),u=Fr.dot(gh);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ur,o);xh.subVectors(t,r);let f=Ur.dot(xh),m=Fr.dot(xh);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Fr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return fd.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(fd,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Ur,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Jp(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mh(o,r,t+1/3),this.g=Mh(o,r,t),this.b=Mh(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=xf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ae.workingToColorSpace(ln.copy(this),t),Math.round(ee(ln.r*255,0,255))*65536+Math.round(ee(ln.g*255,0,255))*256+Math.round(ee(ln.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=mn){ae.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(Xa);let n=ih(gs.h,Xa.h,e),s=ih(gs.s,Xa.s,e),r=ih(gs.l,Xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Zt;Zt.NAMES=xf;var am=0,Ms=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=no(),this.name="",this.type="Material",this.blending=Js,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Tn=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new L,qa=new dt,cm=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dh,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dh&&(t.usage=this.usage),t}};var Oo=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Bo=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},lm=0,ti=new se,bh=new ye,Nr=new L,Bn=new Si,wo=new Si,Ke=new L,Me=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=no(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?Bo:Oo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Bn.min,wo.min),Bn.expandByPoint(Ke),Ke.addVectors(Bn.max,wo.max),Bn.expandByPoint(Ke)):(Bn.expandByPoint(wo.min),Bn.expandByPoint(wo.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ke.fromBufferAttribute(a,l),c&&(Nr.fromBufferAttribute(t,l),Ke.add(Nr)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new L,c[w]=new L;let l=new L,h=new L,u=new L,d=new dt,f=new dt,m=new dt,x=new L,g=new L;function p(w,v,y){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,v),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[w].add(x),a[v].add(x),a[y].add(x),c[w].add(g),c[v].add(g),c[y].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,v=S.length;w<v;++w){let y=S[w],I=y.start,D=y.count;for(let O=I,N=I+D;O<N;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new L,_=new L,T=new L,A=new L;function C(w){T.fromBufferAttribute(s,w),A.copy(T);let v=a[w];b.copy(v),b.sub(T.multiplyScalar(T.dot(v))).normalize(),_.crossVectors(A,v);let I=_.dot(c[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,I)}for(let w=0,v=S.length;w<v;++w){let y=S[w],I=y.start,D=y.count;for(let O=I,N=I+D;O<N;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new se,qs=new pc,Ya=new ys,md=new L,Za=new L,$a=new L,Ja=new L,Sh=new L,Ka=new L,gd=new L,Qa=new L,re=class extends ye{constructor(t=new Me,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Sh.fromBufferAttribute(u,t),o?Ka.addScaledVector(Sh,h):Ka.addScaledVector(Sh.sub(e),h))}e.add(Ka)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(Ya.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Ya,md)===null||qs.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(r).invert(),qs.copy(t.ray).applyMatrix4(pd),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,T=b;_<T;_+=3){let A=a.getX(_),C=a.getX(_+1),w=a.getX(_+2);s=ja(this,p,t,n,l,h,u,A,C,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=ja(this,o,t,n,l,h,u,S,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=S,T=b;_<T;_+=3){let A=_,C=_+1,w=_+2;s=ja(this,p,t,n,l,h,u,A,C,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let S=g,b=g+1,_=g+2;s=ja(this,o,t,n,l,h,u,S,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hm(i,t,e,n,s,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Wi,a),c===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Qa);return l<e.near||l>e.far?null:{distance:l,point:Qa.clone(),object:i}}function ja(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Za),i.getVertexPosition(c,$a),i.getVertexPosition(l,Ja);let h=hm(i,t,e,n,Za,$a,Ja,gd);if(h){let u=new L;_s.getBarycoord(gd,Za,$a,Ja,u),s&&(h.uv=_s.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};_s.getNormal(Za,$a,Ja,d.normal),h.face=d,h.barycoord=u}return h}var li=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function m(x,g,p,S,b,_,T,A,C,w,v){let y=_/C,I=T/w,D=_/2,O=T/2,N=A/2,B=C+1,F=w+1,$=0,H=0,st=new L;for(let lt=0;lt<F;lt++){let ft=lt*I-O;for(let Mt=0;Mt<B;Mt++){let kt=Mt*y-D;st[x]=kt*S,st[g]=ft*b,st[p]=N,l.push(st.x,st.y,st.z),st[x]=0,st[g]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),u.push(Mt/C),u.push(1-lt/w),$+=1}}for(let lt=0;lt<w;lt++)for(let ft=0;ft<C;ft++){let Mt=d+ft+B*lt,kt=d+ft+B*(lt+1),Gt=d+(ft+1)+B*(lt+1),jt=d+(ft+1)+B*lt;c.push(Mt,kt,jt),c.push(kt,Gt,jt),H+=6}a.addGroup(f,H,v),f+=H,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var _f={clone:ar,merge:un},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ko=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new L,xd=new dt,_d=new dt,Qe=class extends ko{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,xd,_d),e.subVectors(_d,xd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Or=-90,Br=1,mc=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Or,Br,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Or,Br,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Or,Br,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zo=class extends gn{constructor(t=[],e=rr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gc=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Zi});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Be),new mc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ie=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Yi=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ei=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=wn,h=wn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vo=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new se,vd=new se,tc=[],yd=new Si,mm=new se,To=new re,Eo=new ys,bs=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),yd.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Eo.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),vd.multiplyMatrices(n,kr),To.matrixWorld=vd,To.raycast(t,tc);for(let o=0,a=tc.length;o<a;o++){let c=tc[o];c.instanceId=r,c.object=this,e.push(c)}tc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(s*this.count),s,this.count,Rs,di));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wh=new L,gm=new L,xm=new Jt,bi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xm.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ys=new ys,_m=new dt(.5,.5),ec=new L,Xr=class{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],S=r[12],b=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,f-h,p-m,T-S).normalize(),s[1].setComponents(l+o,f+h,p+m,T+S).normalize(),s[2].setComponents(l+a,f+u,p+x,T+b).normalize(),s[3].setComponents(l-a,f-u,p-x,T-b).normalize(),n)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(l-c,f-d,p-g,T-_).normalize();else if(s[4].setComponents(l-c,f-d,p-g,T-_).normalize(),e===ci)s[5].setComponents(l+c,f+d,p+g,T+_).normalize();else if(e===Lo)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=_m.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ec.x=s.normal.x>0?t.max.x:t.min.x,ec.y=s.normal.y>0?t.max.y:t.min.y,ec.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ec)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends gn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},tr=class extends gn{constructor(t,e,n=Ei,s,r,o,a=wn,c=wn,l,h=Vr,u=1){if(h!==Vr&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ho=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var qr=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function S(){let _=new L,T=new L,A=0,C=(e-t)/n;for(let w=0;w<=r;w++){let v=[],y=w/r,I=y*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,N=O*c+a,B=Math.sin(N),F=Math.cos(N);T.x=I*B,T.y=-y*n+g,T.z=I*F,u.push(T.x,T.y,T.z),_.set(B,C,F).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-y),v.push(m++)}x.push(v)}for(let w=0;w<s;w++)for(let v=0;v<r;v++){let y=x[v][w],I=x[v+1][w],D=x[v+1][w+1],O=x[v][w+1];(t>0||v!==0)&&(h.push(y,I,O),A+=3),(e>0||v!==r-1)&&(h.push(I,D,O),A+=3)}l.addGroup(p,A,0),p+=A}function b(_){let T=m,A=new dt,C=new L,w=0,v=_===!0?t:e,y=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let I=m;for(let D=0;D<=s;D++){let N=D/s*c+a,B=Math.cos(N),F=Math.sin(N);C.x=v*F,C.y=g*y,C.z=v*B,u.push(C.x,C.y,C.z),d.push(0,y,0),A.x=B*.5+.5,A.y=F*.5*y+.5,f.push(A.x,A.y),m++}for(let D=0;D<s;D++){let O=T+D,N=I+D;_===!0?h.push(N,N+1,O):h.push(N+1,N,O),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new se;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Yr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xc=class extends Yr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var nc=new L,Th=new iu,Eh=new iu,Ah=new iu,Zr=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(nc.subVectors(s[0],s[1]).add(s[0]),l=nc);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Th.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),Eh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),Ah.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Eh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ah.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Th.calc(c),Eh.calc(c),Ah.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function vm(i,t){let e=1-i;return e*e*t}function ym(i,t){return 2*(1-i)*i*t}function Mm(i,t){return i*i*t}function Ro(i,t,e,n){return vm(i,t)+ym(i,e)+Mm(i,n)}function bm(i,t){let e=1-i;return e*e*e*t}function Sm(i,t){let e=1-i;return 3*e*e*i*t}function wm(i,t){return 3*(1-i)*i*i*t}function Tm(i,t){return i*i*i*t}function Co(i,t,e,n,s){return bm(i,t)+Sm(i,e)+wm(i,n)+Tm(i,s)}var Go=class extends Vn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_c=class extends Vn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Vn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends Vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Vn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ro(t,s.x,r.x,o.x),Ro(t,s.y,r.y,o.y),Ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Md(a,c.x,l.x,h.x,u.x),Md(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:Zr,CubicBezierCurve:Go,CubicBezierCurve3:_c,EllipseCurve:Yr,LineCurve:Wo,LineCurve3:vc,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:qo,SplineCurve:Yo}),Mc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yc[s.type]().fromJSON(s))}return this}},er=class extends Mc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Go(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Yr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$r=class extends er{constructor(t){super(t),this.uuid=no(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new er().fromJSON(s))}return this}};function Em(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Pm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Zo(r,o,e,a,c,l,0),o}function vf(i,t,e,n,s){let r;if(s===Hm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=bd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=bd(o/n|0,i[o],i[o+1],r);return r&&Jr(r,r.next)&&(Jo(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||Te(e.prev,e,e.next)===0)){if(Jo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Nm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Rm(i,n,s,r):Am(i)){t.push(c.i,i.i,l.i),Jo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Cm(nr(i),t),Zo(i,t,e,n,s,r,2)):o===2&&Im(i,t,e,n,s,r):Zo(nr(i),t,e,n,s,r,1);break}}}function Am(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ao(s,a,r,c,o,l,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),x=Math.max(a,c,l),g=Math.max(h,u,d),p=Uh(f,m,t,e,n),S=Uh(x,g,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=p&&_&&_.z<=S;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Ao(a,h,c,u,l,d,b.x,b.y)&&Te(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ao(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&Ao(a,h,c,u,l,d,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Ao(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Jr(n,s)&&Mf(n,e,e.next,s)&&$o(n,s)&&$o(s,n)&&(t.push(n.i,e.i,s.i),Jo(e),Jo(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function Im(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&km(o,a)){let c=bf(o,a);o=nr(o,o.next),c=nr(c,c.next),Zo(o,t,e,n,s,r,0),Zo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=vf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Bm(l))}s.sort(Lm);for(let r=0;r<s.length;r++)e=Dm(s[r],e);return e}function Lm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dm(i,t){let e=Um(i,t);if(!e)return t;let n=bf(e,i);return nr(n,n.next),nr(e,e.next)}function Um(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Jr(i,e))return e;do{if(Jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&yf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);$o(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Fm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Fm(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function Nm(i,t,e,n){let s=i;do s.z===0&&(s.z=Uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Om(s)}function Om(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ao(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&yf(i,t,e,n,s,r,o,a)}function km(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zm(i,t)&&($o(i,t)&&$o(t,i)&&Vm(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Jr(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function Mf(i,t,e,n){let s=sc(Te(i,t,e)),r=sc(Te(i,t,n)),o=sc(Te(e,n,i)),a=sc(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&ic(i,e,t)||r===0&&ic(i,n,t)||o===0&&ic(e,i,n)||a===0&&ic(e,t,n))}function ic(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function sc(i){return i>0?1:i<0?-1:0}function zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $o(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Vm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bf(i,t){let e=Fh(i.i,i.x,i.y),n=Fh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bd(i,t,e,n){let s=Fh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nh=class{static triangulate(t,e,n=2){return Em(t,e,n)}},$s=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sd(t),wd(n,t);let o=t.length;e.forEach(Sd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,wd(n,e[c]);let a=Nh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ko=class i extends Me{constructor(t=new $r([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Gm,b,_=!1,T,A,C,w;p&&(b=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),A=new L,C=new L,w=new L),d||(g=0,f=0,m=0,x=0);let v=a.extractPoints(l),y=v.shape,I=v.holes;if(!$s.isClockWise(y)){y=y.reverse();for(let et=0,K=I.length;et<K;et++){let J=I[et];$s.isClockWise(J)&&(I[et]=J.reverse())}}function O(et){let J=10000000000000001e-36,Y=et[0];for(let ct=1;ct<=et.length;ct++){let it=ct%et.length,ht=et[it],Ut=ht.x-Y.x,Ft=ht.y-Y.y,R=Ut*Ut+Ft*Ft,M=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(Y.x),Math.abs(Y.y)),V=J*M*M;if(R<=V){et.splice(it,1),ct--;continue}Y=ht}}O(y),I.forEach(O);let N=I.length,B=y;for(let et=0;et<N;et++){let K=I[et];y=y.concat(K)}function F(et,K,J){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(K,J)}let $=y.length;function H(et,K,J){let Y,ct,it,ht=et.x-K.x,Ut=et.y-K.y,Ft=J.x-et.x,R=J.y-et.y,M=ht*ht+Ut*Ut,V=ht*R-Ut*Ft;if(Math.abs(V)>Number.EPSILON){let W=Math.sqrt(M),nt=Math.sqrt(Ft*Ft+R*R),q=K.x-Ut/W,Pt=K.y+ht/W,pt=J.x-R/nt,Rt=J.y+Ft/nt,At=((pt-q)*R-(Rt-Pt)*Ft)/(ht*R-Ut*Ft);Y=q+ht*At-et.x,ct=Pt+Ut*At-et.y;let ot=Y*Y+ct*ct;if(ot<=2)return new dt(Y,ct);it=Math.sqrt(ot/2)}else{let W=!1;ht>Number.EPSILON?Ft>Number.EPSILON&&(W=!0):ht<-Number.EPSILON?Ft<-Number.EPSILON&&(W=!0):Math.sign(Ut)===Math.sign(R)&&(W=!0),W?(Y=-Ut,ct=ht,it=Math.sqrt(M)):(Y=ht,ct=Ut,it=Math.sqrt(M/2))}return new dt(Y/it,ct/it)}let st=[];for(let et=0,K=B.length,J=K-1,Y=et+1;et<K;et++,J++,Y++)J===K&&(J=0),Y===K&&(Y=0),st[et]=H(B[et],B[J],B[Y]);let lt=[],ft,Mt=st.concat();for(let et=0,K=N;et<K;et++){let J=I[et];ft=[];for(let Y=0,ct=J.length,it=ct-1,ht=Y+1;Y<ct;Y++,it++,ht++)it===ct&&(it=0),ht===ct&&(ht=0),ft[Y]=H(J[Y],J[it],J[ht]);lt.push(ft),Mt=Mt.concat(ft)}let kt;if(g===0)kt=$s.triangulateShape(B,I);else{let et=[],K=[];for(let J=0;J<g;J++){let Y=J/g,ct=f*Math.cos(Y*Math.PI/2),it=m*Math.sin(Y*Math.PI/2)+x;for(let ht=0,Ut=B.length;ht<Ut;ht++){let Ft=F(B[ht],st[ht],it);Tt(Ft.x,Ft.y,-ct),Y===0&&et.push(Ft)}for(let ht=0,Ut=N;ht<Ut;ht++){let Ft=I[ht];ft=lt[ht];let R=[];for(let M=0,V=Ft.length;M<V;M++){let W=F(Ft[M],ft[M],it);Tt(W.x,W.y,-ct),Y===0&&R.push(W)}Y===0&&K.push(R)}}kt=$s.triangulateShape(et,K)}let Gt=kt.length,jt=m+x;for(let et=0;et<$;et++){let K=d?F(y[et],Mt[et],jt):y[et];_?(C.copy(T.normals[0]).multiplyScalar(K.x),A.copy(T.binormals[0]).multiplyScalar(K.y),w.copy(b[0]).add(C).add(A),Tt(w.x,w.y,w.z)):Tt(K.x,K.y,0)}for(let et=1;et<=h;et++)for(let K=0;K<$;K++){let J=d?F(y[K],Mt[K],jt):y[K];_?(C.copy(T.normals[et]).multiplyScalar(J.x),A.copy(T.binormals[et]).multiplyScalar(J.y),w.copy(b[et]).add(C).add(A),Tt(w.x,w.y,w.z)):Tt(J.x,J.y,u/h*et)}for(let et=g-1;et>=0;et--){let K=et/g,J=f*Math.cos(K*Math.PI/2),Y=m*Math.sin(K*Math.PI/2)+x;for(let ct=0,it=B.length;ct<it;ct++){let ht=F(B[ct],st[ct],Y);Tt(ht.x,ht.y,u+J)}for(let ct=0,it=I.length;ct<it;ct++){let ht=I[ct];ft=lt[ct];for(let Ut=0,Ft=ht.length;Ut<Ft;Ut++){let R=F(ht[Ut],ft[Ut],Y);_?Tt(R.x,R.y+b[h-1].y,b[h-1].x+J):Tt(R.x,R.y,u+J)}}}Z(),j();function Z(){let et=s.length/3;if(d){let K=0,J=$*K;for(let Y=0;Y<Gt;Y++){let ct=kt[Y];Et(ct[2]+J,ct[1]+J,ct[0]+J)}K=h+g*2,J=$*K;for(let Y=0;Y<Gt;Y++){let ct=kt[Y];Et(ct[0]+J,ct[1]+J,ct[2]+J)}}else{for(let K=0;K<Gt;K++){let J=kt[K];Et(J[2],J[1],J[0])}for(let K=0;K<Gt;K++){let J=kt[K];Et(J[0]+$*h,J[1]+$*h,J[2]+$*h)}}n.addGroup(et,s.length/3-et,0)}function j(){let et=s.length/3,K=0;yt(B,K),K+=B.length;for(let J=0,Y=I.length;J<Y;J++){let ct=I[J];yt(ct,K),K+=ct.length}n.addGroup(et,s.length/3-et,1)}function yt(et,K){let J=et.length;for(;--J>=0;){let Y=J,ct=J-1;ct<0&&(ct=et.length-1);for(let it=0,ht=h+g*2;it<ht;it++){let Ut=$*it,Ft=$*(it+1),R=K+Y+Ut,M=K+ct+Ut,V=K+ct+Ft,W=K+Y+Ft;te(R,M,V,W)}}}function Tt(et,K,J){c.push(et),c.push(K),c.push(J)}function Et(et,K,J){he(et),he(K),he(J);let Y=s.length/3,ct=S.generateTopUV(n,s,Y-3,Y-2,Y-1);P(ct[0]),P(ct[1]),P(ct[2])}function te(et,K,J,Y){he(et),he(K),he(Y),he(K),he(J),he(Y);let ct=s.length/3,it=S.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);P(it[0]),P(it[1]),P(it[3]),P(it[1]),P(it[2]),P(it[3])}function he(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function P(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yc[s.type]().fromJSON(s)),new i(n,t.options)}},Gm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-u),new dt(d,1-m),new dt(x,1-p)]:[new dt(a,1-c),new dt(h,1-u),new dt(f,1-m),new dt(g,1-p)]}};function Wm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qo=class i extends Me{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new dt,f=new L,m=new L,x=new L,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let S=0;S<=e;S++){let b=n+S*h*s,_=Math.sin(b),T=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*T,o.push(u.x,u.y,u.z),d.x=S/e,d.y=A/(t.length-1),a.push(d.x,d.y);let C=c[3*A+0]*_,w=c[3*A+1],v=c[3*A+0]*T;l.push(C,w,v)}}for(let S=0;S<e;S++)for(let b=0;b<t.length-1;b++){let _=b+S*t.length,T=_,A=_+t.length,C=_+t.length+1,w=_+1;r.push(T,A,w),r.push(C,w,A)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ke=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let S=p*d-o;for(let b=0;b<l;b++){let _=b*u-r;m.push(_,-S,0),x.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let b=S+l*p,_=S+l*(p+1),T=S+1+l*(p+1),A=S+1+l*p;f.push(b,_,A),f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},jo=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new L,m=new dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let S=p+g,b=S,_=S+n+1,T=S+n+2,A=S+1;a.push(b,_,A),a.push(_,T,A)}}this.setIndex(a),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ss=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let S=[],b=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let A=T/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+_,1-b),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let b=h[p][S+1],_=h[p][S],T=h[p+1][S],A=h[p+1][S+1];(p!==0||o>0)&&f.push(b,_,A),(p!==n-1||c<Math.PI)&&f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new ue(m,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hi=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;o.push(x,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ta=class i extends Me{constructor(t=new qo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new dt,h=new L,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),S(),p()}function g(b){h=t.getPointAt(b/e,h);let _=o.normals[b],T=o.binormals[b];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,w=Math.sin(C),v=-Math.cos(C);c.x=v*_.x+w*T.x,c.y=v*_.y+w*T.y,c.z=v*_.z+w*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let T=(s+1)*(b-1)+(_-1),A=(s+1)*b+(_-1),C=(s+1)*b+_,w=(s+1)*(b-1)+_;m.push(T,A,w),m.push(A,C,w)}}function S(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)l.x=b/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new yc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ee=class extends Ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ea=class extends Ee{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bc=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sc=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,c=2*n-e;break;case Ph:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+S*o[l+T]+b*o[c+T]+_*o[u+T];return r}},Tc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ec=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rc(e,this.TimeBufferType),this.values=rc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rc(t.times,Array),values:rc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case hc:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Xm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=hc;var ws=class extends Hn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Io;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="color";var Rc=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Rc.prototype.ValueTypeName="number";var Cc=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)je.slerpFlat(r,0,o,l-a,o,l,c);return r}},na=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Hn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Io;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ic.prototype.ValueTypeName="vector";var Pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sf=new Pc,Lc=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ia=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Rh=new se,Td=new L,Ed=new L,Dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),Rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oh=class extends Dc{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Do*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},sa=class extends Kr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Oh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Es=class extends ko{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends Dc{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Uc=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var su="\\[\\]\\.:\\/",qm=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Ym="[^"+su.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",ru),$m=/(WCOD+)?/.source.replace("WCOD",Ym),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Qm=new RegExp("^"+Zm+$m+Jm+Km+"$"),jm=["material","materials","bones","map"],kh=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(t){let e=Qm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=kh;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);function ou(i,t,e,n){let s=t0(n);switch(e){case $h:return i*t;case Rs:return i*t/s.components*s.byteLength;case Zc:return i*t/s.components*s.byteLength;case eo:return i*t*2/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Jc:return i*t*4/s.components*s.byteLength;case la:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:case tl:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case jc:return Math.max(i,8)*Math.max(t,8)/2;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case vl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case Gn:case Xh:return{byteLength:1,components:1};case Qr:case qh:case As:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Ei:case Xc:case di:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function n0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:c0,aomap_fragment:l0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:S0,color_pars_vertex:w0,color_vertex:T0,common:E0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:I0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:F0,envmap_common_pars_fragment:N0,envmap_pars_fragment:O0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:$0,envmap_vertex:k0,fog_vertex:z0,fog_pars_vertex:V0,fog_fragment:H0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:X0,lights_lambert_fragment:q0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:J0,lights_toon_pars_fragment:K0,lights_phong_fragment:Q0,lights_phong_pars_fragment:j0,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:cg,map_fragment:lg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:dg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:_g,morphtarget_vertex:vg,normal_fragment_begin:yg,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Ig,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Fg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:kg,shadowmap_vertex:zg,shadowmask_pars_fragment:Vg,skinbase_vertex:Hg,skinning_pars_vertex:Gg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:Jg,transmission_pars_fragment:Kg,uv_pars_fragment:Qg,uv_pars_vertex:jg,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:cx,depth_frag:lx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:_x,meshlambert_frag:vx,meshmatcap_vert:yx,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ex,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Ux,sprite_frag:Fx},_t={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ai={basic:{uniforms:un([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:un([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:un([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:un([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:un([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:un([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:un([_t.points,_t.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:un([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:un([_t.common,_t.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:un([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:un([_t.sprite,_t.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:un([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:un([_t.lights,_t.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Ai.physical={uniforms:un([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Tl={r:0,b:0,g:0},cr=new zn,Nx=new se;function Ox(i,t,e,n,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1,T=m(b);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,_){let T=m(_);T&&(T.isCubeTexture||T.mapping===aa)?(h===void 0&&(h=new re(new li(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ar(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(_.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(cr)),h.material.toneMapped=ae.getTransfer(T.colorSpace)!==fe,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new re(new ke(2,2),new sn({name:"BackgroundMaterial",uniforms:ar(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(T.colorSpace)!==fe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(Tl,nu(i)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:g,dispose:S}}function Bx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,I,D,O,N){let B=!1,F=u(O,D,I);r!==F&&(r=F,l(r.object)),B=f(y,O,D,N),B&&m(y,O,D,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(y,I,D,O),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,D){let O=D.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let B=N[I.id];B===void 0&&(B={},N[I.id]=B);let F=B[O];return F===void 0&&(F=d(c()),B[O]=F),F}function d(y){let I=[],D=[],O=[];for(let N=0;N<e;N++)I[N]=0,D[N]=0,O[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,I,D,O){let N=r.attributes,B=I.attributes,F=0,$=D.getAttributes();for(let H in $)if($[H].location>=0){let lt=N[H],ft=B[H];if(ft===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),lt===void 0||lt.attribute!==ft||ft&&lt.data!==ft.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function m(y,I,D,O){let N={},B=I.attributes,F=0,$=D.getAttributes();for(let H in $)if($[H].location>=0){let lt=B[H];lt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor));let ft={};ft.attribute=lt,lt&&lt.data&&(ft.data=lt.data),N[H]=ft,F++}r.attributes=N,r.attributesNum=F,r.index=O}function x(){let y=r.newAttributes;for(let I=0,D=y.length;I<D;I++)y[I]=0}function g(y){p(y,0)}function p(y,I){let D=r.newAttributes,O=r.enabledAttributes,N=r.attributeDivisors;D[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),N[y]!==I&&(i.vertexAttribDivisor(y,I),N[y]=I)}function S(){let y=r.newAttributes,I=r.enabledAttributes;for(let D=0,O=I.length;D<O;D++)I[D]!==y[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function b(y,I,D,O,N,B,F){F===!0?i.vertexAttribIPointer(y,I,D,N,B):i.vertexAttribPointer(y,I,D,O,N,B)}function _(y,I,D,O){x();let N=O.attributes,B=D.getAttributes(),F=I.defaultAttributeValues;for(let $ in B){let H=B[$];if(H.location>=0){let st=N[$];if(st===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),st!==void 0){let lt=st.normalized,ft=st.itemSize,Mt=t.get(st);if(Mt===void 0)continue;let kt=Mt.buffer,Gt=Mt.type,jt=Mt.bytesPerElement,Z=Gt===i.INT||Gt===i.UNSIGNED_INT||st.gpuType===Xc;if(st.isInterleavedBufferAttribute){let j=st.data,yt=j.stride,Tt=st.offset;if(j.isInstancedInterleavedBuffer){for(let Et=0;Et<H.locationSize;Et++)p(H.location+Et,j.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Et=0;Et<H.locationSize;Et++)g(H.location+Et);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Et=0;Et<H.locationSize;Et++)b(H.location+Et,ft/H.locationSize,Gt,lt,yt*jt,(Tt+ft/H.locationSize*Et)*jt,Z)}else{if(st.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)p(H.location+j,st.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let j=0;j<H.locationSize;j++)g(H.location+j);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let j=0;j<H.locationSize;j++)b(H.location+j,ft/H.locationSize,Gt,lt,ft*jt,ft/H.locationSize*j*jt,Z)}}else if(F!==void 0){let lt=F[$];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(H.location,lt);break;case 3:i.vertexAttrib3fv(H.location,lt);break;case 4:i.vertexAttrib4fv(H.location,lt);break;default:i.vertexAttrib1fv(H.location,lt)}}}}S()}function T(){w();for(let y in n){let I=n[y];for(let D in I){let O=I[D];for(let N in O)h(O[N].object),delete O[N];delete I[D]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let I=n[y.id];for(let D in I){let O=I[D];for(let N in O)h(O[N].object),delete O[N];delete I[D]}delete n[y.id]}function C(y){for(let I in n){let D=n[I];if(D[y.id]===void 0)continue;let O=D[y.id];for(let N in O)h(O[N].object),delete O[N];delete D[y.id]}}function w(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function kx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==En&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let w=C===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==di&&!w)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Vx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new bi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,b=S*4,_=p.clippingState||null;c.value=_,_=h(m,d,b,f);for(let T=0;T!==b;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Hx(i){let t=new WeakMap;function e(o,a){return a===Hc?o.mapping=rr:a===Gc&&(o.mapping=or),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hc||a===Gc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new gc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var so=4,wf=[.125,.215,.35,.446,.526,.582],ur=20,au=new Es,Tf=new Zt,cu=null,lu=0,hu=0,uu=!1,hr=(1+Math.sqrt(5))/2,io=1/hr,Ef=[new L(-hr,io,0),new L(hr,io,0),new L(-io,0,hr),new L(io,0,hr),new L(0,hr,-io),new L(0,hr,io),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Gx=new L,oo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gx}=r;cu=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cu,lu,hu),this._renderer.xr.enabled=uu,t.scissorTest=!1,El(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cu=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Be,minFilter:Be,generateMipmaps:!1,type:As,format:En,colorSpace:Xi,depthBuffer:!1},s=Af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wx(r)),this._blurMaterial=Xx(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,au)}_sceneToCubeUV(t,e,n,s,r){let c=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Tf),u.toneMapping=ui,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Tn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new re(new li,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(Tf),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;El(s,_*T,b>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;El(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,au)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ef[(s-r-1)%Ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new re(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ur-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let p=[],S=0;for(let C=0;C<ur;++C){let w=C/x,v=Math.exp(-w*w/2);p.push(v),C===0?S+=v:C<g&&(S+=2*v)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let _=this._sizeLods[s],T=3*_*(s>b-so?s-b+so:0),A=4*(this._cubeSize-_);El(e,T,A,3*_,2*_),c.setRenderTarget(e),c.render(u,au)}};function Wx(i){let t=[],e=[],n=[],s=i,r=i-so+1+wf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-so?c=wf[o-i+so-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*f),b=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,w=A>2?0:-1,v=[C,w,0,C+2/3,w,0,C+2/3,w+1,0,C,w,0,C+2/3,w+1,0,C,w+1,0];S.set(v,x*m*A),b.set(d,g*m*A);let y=[A,A,A,A,A,A];_.set(y,p*m*A)}let T=new Me;T.setAttribute("position",new xe(S,x)),T.setAttribute("uv",new xe(b,g)),T.setAttribute("faceIndex",new xe(_,p)),t.push(T),s>so&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Af(i,t,e){let n=new kn(i,t,e);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function El(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Xx(i,t,e){let n=new Float32Array(ur),s=new L(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Rf(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Cf(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function qx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hc||c===Gc,h=c===rr||c===or;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new oo(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new oo(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Yx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zx(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let b=0,_=S.length;b<_;b+=3){let T=S[b+0],A=S[b+1],C=S[b+2];d.push(T,A,A,C,C,T)}}else if(m!==void 0){let S=m.array;x=m.version;for(let b=0,_=S.length/3-1;b<_;b+=3){let T=b+0,A=b+1,C=b+2;d.push(T,A,A,C,C,T)}}else return;let g=new(eu(d)?Bo:Oo)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $x(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kx(i,t,e){let n=new WeakMap,s=new le;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*T*4*u),C=new Fo(A,_,T,u);C.type=di,C.needsUpdate=!0;let w=b*4;for(let y=0;y<u;y++){let I=g[y],D=p[y],O=S[y],N=_*T*4*y;for(let B=0;B<I.count;B++){let F=B*w;f===!0&&(s.fromBufferAttribute(I,B),A[N+F+0]=s.x,A[N+F+1]=s.y,A[N+F+2]=s.z,A[N+F+3]=0),m===!0&&(s.fromBufferAttribute(D,B),A[N+F+4]=s.x,A[N+F+5]=s.y,A[N+F+6]=s.z,A[N+F+7]=0),x===!0&&(s.fromBufferAttribute(O,B),A[N+F+8]=s.x,A[N+F+9]=s.y,A[N+F+10]=s.z,A[N+F+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new dt(_,T)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Qx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Zf=new gn,If=new tr(1,1),$f=new Fo,Jf=new fc,Kf=new zo,Pf=[],Lf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function ao(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pf[s];if(r===void 0&&(r=new Float32Array(s),Pf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cl(i,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),Ye(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),Ye(e,n)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Df.set(n),i.uniformMatrix4fv(this.addr,!1,Df),Ye(e,n)}}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function h_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(If.compareFunction=Qh,r=If):r=Zf,e.setTexture2D(t||r,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kf,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$f,s)}function __(i){switch(i){case 5126:return jx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function v_(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){let e=ao(t,this.size,2);i.uniform2fv(this.addr,e)}function M_(i,t){let e=ao(t,this.size,3);i.uniform3fv(this.addr,e)}function b_(i,t){let e=ao(t,this.size,4);i.uniform4fv(this.addr,e)}function S_(i,t){let e=ao(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w_(i,t){let e=ao(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T_(i,t){let e=ao(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function A_(i,t){i.uniform2iv(this.addr,t)}function R_(i,t){i.uniform3iv(this.addr,t)}function C_(i,t){i.uniform4iv(this.addr,t)}function I_(i,t){i.uniform1uiv(this.addr,t)}function P_(i,t){i.uniform2uiv(this.addr,t)}function L_(i,t){i.uniform3uiv(this.addr,t)}function D_(i,t){i.uniform4uiv(this.addr,t)}function U_(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zf,r[o])}function F_(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jf,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Kf,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=Cl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$f,r[o])}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return b_;case 35674:return S_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return O_}}var fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Nf(i,t){i.seq.push(t),i.map[t.id]=t}function k_(i,t,e){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nf(e,l===void 0?new fu(a,i,t):new pu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new mu(a),Nf(e,u)),e=u}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Of(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z_=37297,V_=0;function H_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bf=new Jt;function G_(i){ae._getMatrix(Bf,ae.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+H_(i.getShaderSource(t),a)}else return r}function W_(i,t){let e=G_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X_(i,t){let e;switch(t){case Jd:e="Linear";break;case Kd:e="Reinhard";break;case Qd:e="Cineon";break;case jd:e="ACESFilmic";break;case ef:e="AgX";break;case nf:e="Neutral";break;case tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Al=new L;function q_(){ae.getLuminanceCoefficients(Al);let i=Al.x.toFixed(4),t=Al.y.toFixed(4),e=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Z_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fa(i){return i!==""}function zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(J_,Q_)}var K_=new Map;function Q_(i,t){let e=Kt[t];if(e===void 0){let n=K_.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gu(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(j_,tv)}function tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ev(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function nv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===or&&(t="ENVMAP_MODE_REFRACTION"),t}function sv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gh:t="ENVMAP_BLENDING_MULTIPLY";break;case Zd:t="ENVMAP_BLENDING_MIX";break;case $d:t="ENVMAP_BLENDING_ADD";break}return t}function rv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ov(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ev(e),l=nv(e),h=iv(e),u=sv(e),d=rv(e),f=Y_(e),m=Z_(r),x=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(g=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ui?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,W_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),o=gu(o),o=zf(o,e),o=Vf(o,e),a=gu(a),a=zf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+g+o,_=S+p+a,T=Of(s,s.VERTEX_SHADER,b),A=Of(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(A)||"",B=D.trim(),F=O.trim(),$=N.trim(),H=!0,st=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{let lt=kf(s,T,"vertex"),ft=kf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+lt+`
`+ft)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||$==="")&&(st=!1);st&&(I.diagnostics={runnable:H,programLog:B,vertexShader:{log:F,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(T),s.deleteShader(A),w=new ro(s,x),v=$_(s,x)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let v;this.getAttributes=function(){return v===void 0&&C(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,z_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var av=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=av++,this.code=t,this.usedTimes=0}};function cv(i,t,e,n,s,r,o){let a=new No,c=new xu,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,y,I,D,O){let N=D.fog,B=O.geometry,F=v.isMeshStandardMaterial?D.environment:null,$=(v.isMeshStandardMaterial?e:t).get(v.envMap||F),H=$&&$.mapping===aa?$.image.height:null,st=m[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=lt!==void 0?lt.length:0,Mt=0;B.morphAttributes.position!==void 0&&(Mt=1),B.morphAttributes.normal!==void 0&&(Mt=2),B.morphAttributes.color!==void 0&&(Mt=3);let kt,Gt,jt,Z;if(st){let $t=Ai[st];kt=$t.vertexShader,Gt=$t.fragmentShader}else kt=v.vertexShader,Gt=v.fragmentShader,c.update(v),jt=c.getVertexShaderID(v),Z=c.getFragmentShaderID(v);let j=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Tt=O.isInstancedMesh===!0,Et=O.isBatchedMesh===!0,te=!!v.map,he=!!v.matcap,P=!!$,et=!!v.aoMap,K=!!v.lightMap,J=!!v.bumpMap,Y=!!v.normalMap,ct=!!v.displacementMap,it=!!v.emissiveMap,ht=!!v.metalnessMap,Ut=!!v.roughnessMap,Ft=v.anisotropy>0,R=v.clearcoat>0,M=v.dispersion>0,V=v.iridescence>0,W=v.sheen>0,nt=v.transmission>0,q=Ft&&!!v.anisotropyMap,Pt=R&&!!v.clearcoatMap,pt=R&&!!v.clearcoatNormalMap,Rt=R&&!!v.clearcoatRoughnessMap,At=V&&!!v.iridescenceMap,ot=V&&!!v.iridescenceThicknessMap,xt=W&&!!v.sheenColorMap,Ot=W&&!!v.sheenRoughnessMap,Ct=!!v.specularMap,mt=!!v.specularColorMap,Wt=!!v.specularIntensityMap,U=nt&&!!v.transmissionMap,rt=nt&&!!v.thicknessMap,gt=!!v.gradientMap,bt=!!v.alphaMap,at=v.alphaTest>0,Q=!!v.alphaHash,It=!!v.extensions,qt=ui;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(qt=i.toneMapping);let pe={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:Gt,defines:v.defines,customVertexShaderID:jt,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:Et,batchingColor:Et&&O._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&O.instanceColor!==null,instancingMorph:Tt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xi,alphaToCoverage:!!v.alphaToCoverage,map:te,matcap:he,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:H,aoMap:et,lightMap:K,bumpMap:J,normalMap:Y,displacementMap:d&&ct,emissiveMap:it,normalMapObjectSpace:Y&&v.normalMapType===af,normalMapTangentSpace:Y&&v.normalMapType===Kh,metalnessMap:ht,roughnessMap:Ut,anisotropy:Ft,anisotropyMap:q,clearcoat:R,clearcoatMap:Pt,clearcoatNormalMap:pt,clearcoatRoughnessMap:Rt,dispersion:M,iridescence:V,iridescenceMap:At,iridescenceThicknessMap:ot,sheen:W,sheenColorMap:xt,sheenRoughnessMap:Ot,specularMap:Ct,specularColorMap:mt,specularIntensityMap:Wt,transmission:nt,transmissionMap:U,thicknessMap:rt,gradientMap:gt,opaque:v.transparent===!1&&v.blending===Js&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:at,alphaHash:Q,combine:v.combine,mapUv:te&&x(v.map.channel),aoMapUv:et&&x(v.aoMap.channel),lightMapUv:K&&x(v.lightMap.channel),bumpMapUv:J&&x(v.bumpMap.channel),normalMapUv:Y&&x(v.normalMap.channel),displacementMapUv:ct&&x(v.displacementMap.channel),emissiveMapUv:it&&x(v.emissiveMap.channel),metalnessMapUv:ht&&x(v.metalnessMap.channel),roughnessMapUv:Ut&&x(v.roughnessMap.channel),anisotropyMapUv:q&&x(v.anisotropyMap.channel),clearcoatMapUv:Pt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(v.sheenRoughnessMap.channel),specularMapUv:Ct&&x(v.specularMap.channel),specularColorMapUv:mt&&x(v.specularColorMap.channel),specularIntensityMapUv:Wt&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:rt&&x(v.thicknessMap.channel),alphaMapUv:bt&&x(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Y||Ft),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(te||bt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Mt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:te&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===fe,decodeVideoTextureEmissive:it&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===hn,flipSided:v.side===ze,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:It&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&v.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)y.push(I),y.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(S(y,v),b(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function S(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function b(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let y=m[v.type],I;if(y){let D=Ai[y];I=_f.clone(D.uniforms)}else I=v.uniforms;return I}function T(v,y){let I;for(let D=0,O=h.length;D<O;D++){let N=h[D];if(N.cacheKey===y){I=N,++I.usedTimes;break}}return I===void 0&&(I=new ov(i,y,v,r),h.push(I)),I}function A(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function C(v){c.remove(v)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:w}}function lv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||hv),n.length>1&&n.sort(d||Wf),s.length>1&&s.sort(d||Wf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function uv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xf,i.set(n,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var pv=0;function mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gv(i){let t=new dv,e=fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new se,o=new se;function a(l){let h=0,u=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,S=0,b=0,_=0,T=0,A=0,C=0;l.sort(mv);for(let v=0,y=l.length;v<y;v++){let I=l[v],D=I.color,O=I.intensity,N=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*O,u+=D.g*O,d+=D.b*O;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],O);C++}else if(I.isDirectionalLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let $=I.shadow,H=e.get(I);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=F,f++}else if(I.isSpotLight){let F=t.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(D).multiplyScalar(O),F.distance=N,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[x]=F;let $=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,$.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=$.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=B,_++}x++}else if(I.isRectAreaLight){let F=t.get(I);F.color.copy(D).multiplyScalar(O),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=F,g++}else if(I.isPointLight){let F=t.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let $=I.shadow,H=e.get(I);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=F,m++}else if(I.isHemisphereLight){let F=t.get(I);F.skyColor.copy(I.color).multiplyScalar(O),F.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==f||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==b||w.numSpotShadows!==_||w.numSpotMaps!==T||w.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,w.directionalLength=f,w.pointLength=m,w.spotLength=x,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=b,w.numSpotShadows=_,w.numSpotMaps=T,w.numLightProbes=C,n.version=pv++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let b=l[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function qf(i){let t=new gv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function xv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qf(i),t.set(s,[a])):r>=o.length?(a=new qf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function yv(i,t,e){let n=new Xr,s=new dt,r=new dt,o=new le,a=new bc({depthPacking:of}),c=new Sc,l={},h=e.maxTextureSize,u={[Wi]:ze,[ze]:Wi,[hn]:hn},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let p=this.type;this.render=function(A,C,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Zi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==wi&&this.type===wi,N=p===wi&&this.type!==wi;for(let B=0,F=A.length;B<F;B++){let $=A[B],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let st=H.getFrameExtents();if(s.multiply(st),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,H.mapSize.y=r.y)),H.map===null||O===!0||N===!0){let ft=this.type!==wi?{minFilter:wn,magFilter:wn}:{};H.map!==null&&H.map.dispose(),H.map=new kn(s.x,s.y,ft),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let lt=H.getViewportCount();for(let ft=0;ft<lt;ft++){let Mt=H.getViewport(ft);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),D.viewport(o),H.updateMatrices($,ft),n=H.getFrustum(),_(C,w,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===wi&&S(H,w),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,y,I)};function S(A,C){let w=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,w,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,w,f,x,null)}function b(A,C,w,v){let y=null,I=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=w.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=y.uuid,O=C.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let B=N[O];B===void 0&&(B=y.clone(),N[O]=B,C.addEventListener("dispose",T)),y=B}if(y.visible=C.visible,y.wireframe=C.wireframe,v===wi?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=w}return y}function _(A,C,w,v,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===wi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let O=t.update(A),N=A.material;if(Array.isArray(N)){let B=O.groups;for(let F=0,$=B.length;F<$;F++){let H=B[F],st=N[H.materialIndex];if(st&&st.visible){let lt=b(A,st,v,y);A.onBeforeShadow(i,A,C,w,O,lt,H),i.renderBufferDirect(w,null,O,lt,A,H),A.onAfterShadow(i,A,C,w,O,lt,H)}}}else if(N.visible){let B=b(A,N,v,y);A.onBeforeShadow(i,A,C,w,O,B,null),i.renderBufferDirect(w,null,O,B,A,null),A.onAfterShadow(i,A,C,w,O,B,null)}}let D=A.children;for(let O=0,N=D.length;O<N;O++)_(D[O],C,w,v,y)}function T(A){A.target.removeEventListener("dispose",T);for(let w in l){let v=l[w],y=A.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var Mv={[Fc]:Nc,[Oc]:zc,[Bc]:Vc,[Ks]:kc,[Nc]:Fc,[zc]:Oc,[Vc]:Bc,[kc]:Ks};function bv(i,t){function e(){let U=!1,rt=new le,gt=null,bt=new le(0,0,0,0);return{setMask:function(at){gt!==at&&!U&&(i.colorMask(at,at,at,at),gt=at)},setLocked:function(at){U=at},setClear:function(at,Q,It,qt,pe){pe===!0&&(at*=qt,Q*=qt,It*=qt),rt.set(at,Q,It,qt),bt.equals(rt)===!1&&(i.clearColor(at,Q,It,qt),bt.copy(rt))},reset:function(){U=!1,gt=null,bt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,gt=null,bt=null,at=null;return{setReversed:function(Q){if(rt!==Q){let It=t.get("EXT_clip_control");Q?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),rt=Q;let qt=at;at=null,this.setClear(qt)}},getReversed:function(){return rt},setTest:function(Q){Q?j(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Q){gt!==Q&&!U&&(i.depthMask(Q),gt=Q)},setFunc:function(Q){if(rt&&(Q=Mv[Q]),bt!==Q){switch(Q){case Fc:i.depthFunc(i.NEVER);break;case Nc:i.depthFunc(i.ALWAYS);break;case Oc:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case kc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){at!==Q&&(rt&&(Q=1-Q),i.clearDepth(Q),at=Q)},reset:function(){U=!1,gt=null,bt=null,at=null,rt=!1}}}function s(){let U=!1,rt=null,gt=null,bt=null,at=null,Q=null,It=null,qt=null,pe=null;return{setTest:function($t){U||($t?j(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function($t){rt!==$t&&!U&&(i.stencilMask($t),rt=$t)},setFunc:function($t,Ue,Ce){(gt!==$t||bt!==Ue||at!==Ce)&&(i.stencilFunc($t,Ue,Ce),gt=$t,bt=Ue,at=Ce)},setOp:function($t,Ue,Ce){(Q!==$t||It!==Ue||qt!==Ce)&&(i.stencilOp($t,Ue,Ce),Q=$t,It=Ue,qt=Ce)},setLocked:function($t){U=$t},setClear:function($t){pe!==$t&&(i.clearStencil($t),pe=$t)},reset:function(){U=!1,rt=null,gt=null,bt=null,at=null,Q=null,It=null,qt=null,pe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,b=null,_=null,T=null,A=null,C=new Zt(0,0,0),w=0,v=!1,y=null,I=null,D=null,O=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,$=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=$>=2);let st=null,lt={},ft=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),kt=new le().fromArray(ft),Gt=new le().fromArray(Mt);function jt(U,rt,gt,bt){let at=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<gt;It++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(rt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return Q}let Z={};Z[i.TEXTURE_2D]=jt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Ks),J(!1),Y(zh),j(i.CULL_FACE),et(Zi);function j(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function yt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Tt(U,rt){return u[U]!==rt?(i.bindFramebuffer(U,rt),u[U]=rt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Et(U,rt){let gt=f,bt=!1;if(U){gt=d.get(rt),gt===void 0&&(gt=[],d.set(rt,gt));let at=U.textures;if(gt.length!==at.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,It=at.length;Q<It;Q++)gt[Q]=i.COLOR_ATTACHMENT0+Q;gt.length=at.length,bt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(gt)}function te(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let he={[vs]:i.FUNC_ADD,[Pd]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};he[Dd]=i.MIN,he[Ud]=i.MAX;let P={[Fd]:i.ZERO,[Nd]:i.ONE,[Od]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Bd]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function et(U,rt,gt,bt,at,Q,It,qt,pe,$t){if(U===Zi){x===!0&&(yt(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),U!==Id){if(U!==g||$t!==v){if((p!==vs||_!==vs)&&(i.blendEquation(i.FUNC_ADD),p=vs,_=vs),$t)switch(U){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,b=null,T=null,A=null,C.set(0,0,0),w=0,g=U,v=$t}return}at=at||rt,Q=Q||gt,It=It||bt,(rt!==p||at!==_)&&(i.blendEquationSeparate(he[rt],he[at]),p=rt,_=at),(gt!==S||bt!==b||Q!==T||It!==A)&&(i.blendFuncSeparate(P[gt],P[bt],P[Q],P[It]),S=gt,b=bt,T=Q,A=It),(qt.equals(C)===!1||pe!==w)&&(i.blendColor(qt.r,qt.g,qt.b,pe),C.copy(qt),w=pe),g=U,v=!1}function K(U,rt){U.side===hn?yt(i.CULL_FACE):j(i.CULL_FACE);let gt=U.side===ze;rt&&(gt=!gt),J(gt),U.blending===Js&&U.transparent===!1?et(Zi):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let bt=U.stencilWrite;a.setTest(bt),bt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),it(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Y(U){U!==Ad?(j(i.CULL_FACE),U!==I&&(U===zh?i.cullFace(i.BACK):U===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),I=U}function ct(U){U!==D&&(F&&i.lineWidth(U),D=U)}function it(U,rt,gt){U?(j(i.POLYGON_OFFSET_FILL),(O!==rt||N!==gt)&&(i.polygonOffset(rt,gt),O=rt,N=gt)):yt(i.POLYGON_OFFSET_FILL)}function ht(U){U?j(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function Ut(U){U===void 0&&(U=i.TEXTURE0+B-1),st!==U&&(i.activeTexture(U),st=U)}function Ft(U,rt,gt){gt===void 0&&(st===null?gt=i.TEXTURE0+B-1:gt=st);let bt=lt[gt];bt===void 0&&(bt={type:void 0,texture:void 0},lt[gt]=bt),(bt.type!==U||bt.texture!==rt)&&(st!==gt&&(i.activeTexture(gt),st=gt),i.bindTexture(U,rt||Z[U]),bt.type=U,bt.texture=rt)}function R(){let U=lt[st];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(U){kt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),kt.copy(U))}function Ot(U){Gt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Gt.copy(U))}function Ct(U,rt){let gt=l.get(rt);gt===void 0&&(gt=new WeakMap,l.set(rt,gt));let bt=gt.get(U);bt===void 0&&(bt=i.getUniformBlockIndex(rt,U.name),gt.set(U,bt))}function mt(U,rt){let bt=l.get(rt).get(U);c.get(rt)!==bt&&(i.uniformBlockBinding(rt,bt,U.__bindingPointIndex),c.set(rt,bt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,lt={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,S=null,b=null,_=null,T=null,A=null,C=new Zt(0,0,0),w=0,v=!1,y=null,I=null,D=null,O=null,N=null,kt.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:yt,bindFramebuffer:Tt,drawBuffers:Et,useProgram:te,setBlending:et,setMaterial:K,setFlipSided:J,setCullFace:Y,setLineWidth:ct,setPolygonOffset:it,setScissorTest:ht,activeTexture:Ut,bindTexture:Ft,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:At,texImage3D:ot,updateUBOMapping:Ct,uniformBlockBinding:mt,texStorage2D:pt,texStorage3D:Rt,texSubImage2D:W,texSubImage3D:nt,compressedTexSubImage2D:q,compressedTexSubImage3D:Pt,scissor:xt,viewport:Ot,reset:Wt}}function Sv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return f?new OffscreenCanvas(R,M):Uo("canvas")}function x(R,M,V){let W=1,nt=Ft(R);if((nt.width>V||nt.height>V)&&(W=V/Math.max(nt.width,nt.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(W*nt.width),Pt=Math.floor(W*nt.height);u===void 0&&(u=m(q,Pt));let pt=M?m(q,Pt):u;return pt.width=q,pt.height=Pt,pt.getContext("2d").drawImage(R,0,0,q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+q+"x"+Pt+")."),pt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,M,V,W,nt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),M===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let Pt=nt?Po:ae.getTransfer(W);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=Pt===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(R,M){let V;return R?M===null||M===Ei||M===jr?V=i.DEPTH24_STENCIL8:M===di?V=i.DEPTH32F_STENCIL8:M===Qr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ei||M===jr?V=i.DEPTH_COMPONENT24:M===di?V=i.DEPTH_COMPONENT32F:M===Qr&&(V=i.DEPTH_COMPONENT16),V}function T(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==wn&&R.minFilter!==Be?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),w(M),M.isVideoTexture&&h.delete(M)}function C(R){let M=R.target;M.removeEventListener("dispose",C),y(M)}function w(R){let M=n.get(R);if(M.__webglInit===void 0)return;let V=R.source,W=d.get(V);if(W){let nt=W[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&v(R),Object.keys(W).length===0&&d.delete(V)}n.remove(R)}function v(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let V=R.source,W=d.get(V);delete W[M.__cacheKey],o.memory.textures--}function y(R){let M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let nt=0;nt<M.__webglFramebuffer[W].length;nt++)i.deleteFramebuffer(M.__webglFramebuffer[W][nt]);else i.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)i.deleteFramebuffer(M.__webglFramebuffer[W]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=R.textures;for(let W=0,nt=V.length;W<nt;W++){let q=n.get(V[W]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(V[W])}n.remove(R)}let I=0;function D(){I=0}function O(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function N(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function B(R,M){let V=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let W=R.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,R,M);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function F(R,M){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Z(V,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function $(R,M){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Z(V,R,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function H(R,M){let V=n.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let st={[Qs]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},lt={[wn]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[Wc]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},ft={[cf]:i.NEVER,[pf]:i.ALWAYS,[lf]:i.LESS,[Qh]:i.LEQUAL,[hf]:i.EQUAL,[ff]:i.GEQUAL,[uf]:i.GREATER,[df]:i.NOTEQUAL};function Mt(R,M){if(M.type===di&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Be||M.magFilter===Wc||M.magFilter===ca||M.magFilter===Ti||M.minFilter===Be||M.minFilter===Wc||M.minFilter===ca||M.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,st[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,st[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,st[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,lt[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,lt[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wn||M.minFilter!==ca&&M.minFilter!==Ti||M.type===di&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function kt(R,M){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let W=M.source,nt=d.get(W);nt===void 0&&(nt={},d.set(W,nt));let q=N(M);if(q!==R.__cacheKey){nt[q]===void 0&&(nt[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[q].usedTimes++;let Pt=nt[R.__cacheKey];Pt!==void 0&&(nt[R.__cacheKey].usedTimes--,Pt.usedTimes===0&&v(M)),R.__cacheKey=q,R.__webglTexture=nt[q].texture}return V}function Gt(R,M,V){return Math.floor(Math.floor(R/V)/M)}function jt(R,M,V,W){let q=R.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,W,M.data);else{q.sort((ot,xt)=>ot.start-xt.start);let Pt=0;for(let ot=1;ot<q.length;ot++){let xt=q[Pt],Ot=q[ot],Ct=xt.start+xt.count,mt=Gt(Ot.start,M.width,4),Wt=Gt(xt.start,M.width,4);Ot.start<=Ct+1&&mt===Wt&&Gt(Ot.start+Ot.count-1,M.width,4)===mt?xt.count=Math.max(xt.count,Ot.start+Ot.count-xt.start):(++Pt,q[Pt]=Ot)}q.length=Pt+1;let pt=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ot=0,xt=q.length;ot<xt;ot++){let Ot=q[ot],Ct=Math.floor(Ot.start/4),mt=Math.ceil(Ot.count/4),Wt=Ct%M.width,U=Math.floor(Ct/M.width),rt=mt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Wt,U,rt,gt,V,W,M.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function Z(R,M,V){let W=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(W=i.TEXTURE_3D);let nt=kt(R,M),q=M.source;e.bindTexture(W,R.__webglTexture,i.TEXTURE0+V);let Pt=n.get(q);if(q.version!==Pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let pt=ae.getPrimaries(ae.workingColorSpace),Rt=M.colorSpace===$i?null:ae.getPrimaries(M.colorSpace),At=M.colorSpace===$i||pt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ot=x(M.image,!1,s.maxTextureSize);ot=Ut(M,ot);let xt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),Ct=b(M.internalFormat,xt,Ot,M.colorSpace,M.isVideoTexture);Mt(W,M);let mt,Wt=M.mipmaps,U=M.isVideoTexture!==!0,rt=Pt.__version===void 0||nt===!0,gt=q.dataReady,bt=T(M,ot);if(M.isDepthTexture)Ct=_(M.format===to,M.type),rt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Ct,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ct,ot.width,ot.height,0,xt,Ot,null));else if(M.isDataTexture)if(Wt.length>0){U&&rt&&e.texStorage2D(i.TEXTURE_2D,bt,Ct,Wt[0].width,Wt[0].height);for(let at=0,Q=Wt.length;at<Q;at++)mt=Wt[at],U?gt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,mt.width,mt.height,xt,Ot,mt.data):e.texImage2D(i.TEXTURE_2D,at,Ct,mt.width,mt.height,0,xt,Ot,mt.data);M.generateMipmaps=!1}else U?(rt&&e.texStorage2D(i.TEXTURE_2D,bt,Ct,ot.width,ot.height),gt&&jt(M,ot,xt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Ct,ot.width,ot.height,0,xt,Ot,ot.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ct,Wt[0].width,Wt[0].height,ot.depth);for(let at=0,Q=Wt.length;at<Q;at++)if(mt=Wt[at],M.format!==En)if(xt!==null)if(U){if(gt)if(M.layerUpdates.size>0){let It=ou(mt.width,mt.height,M.format,M.type);for(let qt of M.layerUpdates){let pe=mt.data.subarray(qt*It/mt.data.BYTES_PER_ELEMENT,(qt+1)*It/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,qt,mt.width,mt.height,1,xt,pe)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,mt.width,mt.height,ot.depth,xt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Ct,mt.width,mt.height,ot.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,mt.width,mt.height,ot.depth,xt,Ot,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Ct,mt.width,mt.height,ot.depth,0,xt,Ot,mt.data)}else{U&&rt&&e.texStorage2D(i.TEXTURE_2D,bt,Ct,Wt[0].width,Wt[0].height);for(let at=0,Q=Wt.length;at<Q;at++)mt=Wt[at],M.format!==En?xt!==null?U?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,mt.width,mt.height,xt,Ot,mt.data):e.texImage2D(i.TEXTURE_2D,at,Ct,mt.width,mt.height,0,xt,Ot,mt.data)}else if(M.isDataArrayTexture)if(U){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ct,ot.width,ot.height,ot.depth),gt)if(M.layerUpdates.size>0){let at=ou(ot.width,ot.height,M.format,M.type);for(let Q of M.layerUpdates){let It=ot.data.subarray(Q*at/ot.data.BYTES_PER_ELEMENT,(Q+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,xt,Ot,It)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,xt,Ot,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,ot.width,ot.height,ot.depth,0,xt,Ot,ot.data);else if(M.isData3DTexture)U?(rt&&e.texStorage3D(i.TEXTURE_3D,bt,Ct,ot.width,ot.height,ot.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,xt,Ot,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,ot.width,ot.height,ot.depth,0,xt,Ot,ot.data);else if(M.isFramebufferTexture){if(rt)if(U)e.texStorage2D(i.TEXTURE_2D,bt,Ct,ot.width,ot.height);else{let at=ot.width,Q=ot.height;for(let It=0;It<bt;It++)e.texImage2D(i.TEXTURE_2D,It,Ct,at,Q,0,xt,Ot,null),at>>=1,Q>>=1}}else if(Wt.length>0){if(U&&rt){let at=Ft(Wt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Ct,at.width,at.height)}for(let at=0,Q=Wt.length;at<Q;at++)mt=Wt[at],U?gt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,xt,Ot,mt):e.texImage2D(i.TEXTURE_2D,at,Ct,xt,Ot,mt);M.generateMipmaps=!1}else if(U){if(rt){let at=Ft(ot);e.texStorage2D(i.TEXTURE_2D,bt,Ct,at.width,at.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ot,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ct,xt,Ot,ot);g(M)&&p(W),Pt.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function j(R,M,V){if(M.image.length!==6)return;let W=kt(R,M),nt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let q=n.get(nt);if(nt.version!==q.__version||W===!0){e.activeTexture(i.TEXTURE0+V);let Pt=ae.getPrimaries(ae.workingColorSpace),pt=M.colorSpace===$i?null:ae.getPrimaries(M.colorSpace),Rt=M.colorSpace===$i||Pt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let At=M.isCompressedTexture||M.image[0].isCompressedTexture,ot=M.image[0]&&M.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!At&&!ot?xt[Q]=x(M.image[Q],!0,s.maxCubemapSize):xt[Q]=ot?M.image[Q].image:M.image[Q],xt[Q]=Ut(M,xt[Q]);let Ot=xt[0],Ct=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),Wt=b(M.internalFormat,Ct,mt,M.colorSpace),U=M.isVideoTexture!==!0,rt=q.__version===void 0||W===!0,gt=nt.dataReady,bt=T(M,Ot);Mt(i.TEXTURE_CUBE_MAP,M);let at;if(At){U&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Wt,Ot.width,Ot.height);for(let Q=0;Q<6;Q++){at=xt[Q].mipmaps;for(let It=0;It<at.length;It++){let qt=at[It];M.format!==En?Ct!==null?U?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,qt.width,qt.height,Ct,qt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,Wt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,qt.width,qt.height,Ct,mt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,Wt,qt.width,qt.height,0,Ct,mt,qt.data)}}}else{if(at=M.mipmaps,U&&rt){at.length>0&&bt++;let Q=Ft(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,Ct,mt,xt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,xt[Q].width,xt[Q].height,0,Ct,mt,xt[Q].data);for(let It=0;It<at.length;It++){let pe=at[It].image[Q].image;U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,pe.width,pe.height,Ct,mt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,Wt,pe.width,pe.height,0,Ct,mt,pe.data)}}else{U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct,mt,xt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Ct,mt,xt[Q]);for(let It=0;It<at.length;It++){let qt=at[It];U?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,Ct,mt,qt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,Wt,Ct,mt,qt.image[Q])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),q.__version=nt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function yt(R,M,V,W,nt,q){let Pt=r.convert(V.format,V.colorSpace),pt=r.convert(V.type),Rt=b(V.internalFormat,Pt,pt,V.colorSpace),At=n.get(M),ot=n.get(V);if(ot.__renderTarget=M,!At.__hasExternalTextures){let xt=Math.max(1,M.width>>q),Ot=Math.max(1,M.height>>q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,q,Rt,xt,Ot,M.depth,0,Pt,pt,null):e.texImage2D(nt,q,Rt,xt,Ot,0,Pt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,nt,ot.__webglTexture,0,ct(M)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,nt,ot.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let W=M.depthTexture,nt=W&&W.isDepthTexture?W.type:null,q=_(M.stencilBuffer,nt),Pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=ct(M);it(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,q,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,R)}else{let W=M.textures;for(let nt=0;nt<W.length;nt++){let q=W[nt],Pt=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),Rt=b(q.internalFormat,Pt,pt,q.colorSpace),At=ct(M);V&&it(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Rt,M.width,M.height):it(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,Rt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(M.depthTexture);W.__renderTarget=M,(!W.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let nt=W.__webglTexture,q=ct(M);if(M.depthTexture.format===Vr)it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(M.depthTexture.format===to)it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function te(R){let M=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let W=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),W){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,W.removeEventListener("dispose",nt)};W.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=W}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let W=R.texture.mipmaps;W&&W.length>0?Et(M.__webglFramebuffer[0],R):Et(M.__webglFramebuffer,R)}else if(V){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]===void 0)M.__webglDepthbuffer[W]=i.createRenderbuffer(),Tt(M.__webglDepthbuffer[W],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,q)}}else{let W=R.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Tt(M.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(R,M,V){let W=n.get(R);M!==void 0&&yt(W.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&te(R)}function P(R){let M=R.texture,V=n.get(R),W=n.get(M);R.addEventListener("dispose",C);let nt=R.textures,q=R.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=M.version,o.memory.textures++),q){V.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[pt]=[];for(let Rt=0;Rt<M.mipmaps.length;Rt++)V.__webglFramebuffer[pt][Rt]=i.createFramebuffer()}else V.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)V.__webglFramebuffer[pt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let pt=0,Rt=nt.length;pt<Rt;pt++){let At=n.get(nt[pt]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&it(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){let Rt=nt[pt];V.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[pt]);let At=r.convert(Rt.format,Rt.colorSpace),ot=r.convert(Rt.type),xt=b(Rt.internalFormat,At,ot,Rt.colorSpace,R.isXRRenderTarget===!0),Ot=ct(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,xt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,V.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,M);for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)yt(V.__webglFramebuffer[pt][Rt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Rt);else yt(V.__webglFramebuffer[pt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let pt=0,Rt=nt.length;pt<Rt;pt++){let At=nt[pt],ot=n.get(At),xt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,ot.__webglTexture),Mt(xt,At),yt(V.__webglFramebuffer,R,At,i.COLOR_ATTACHMENT0+pt,xt,0),g(At)&&p(xt)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,W.__webglTexture),Mt(pt,M),M.mipmaps&&M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)yt(V.__webglFramebuffer[Rt],R,M,i.COLOR_ATTACHMENT0,pt,Rt);else yt(V.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,pt,0);g(M)&&p(pt),e.unbindTexture()}R.depthBuffer&&te(R)}function et(R){let M=R.textures;for(let V=0,W=M.length;V<W;V++){let nt=M[V];if(g(nt)){let q=S(R),Pt=n.get(nt).__webglTexture;e.bindTexture(q,Pt),p(q),e.unbindTexture()}}}let K=[],J=[];function Y(R){if(R.samples>0){if(it(R)===!1){let M=R.textures,V=R.width,W=R.height,nt=i.COLOR_BUFFER_BIT,q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(R),pt=M.length>1;if(pt)for(let At=0;At<M.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Rt=R.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let At=0;At<M.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let ot=n.get(M[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,V,W,0,0,V,W,nt,i.NEAREST),c===!0&&(K.length=0,J.length=0,K.push(i.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.resolveDepthBuffer===!1&&(K.push(q),J.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let At=0;At<M.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[At]);let ot=n.get(M[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ct(R){return Math.min(s.maxSamples,R.samples)}function it(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ht(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ut(R,M){let V=R.colorSpace,W=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Xi&&V!==$i&&(ae.getTransfer(V)===fe?(W!==En||nt!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=he,this.setupRenderTarget=P,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=it}function wv(i,t){function e(n,s=$i){let r,o=ae.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===Jh)return i.RGB;if(n===En)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===Rs)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===eo)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===la||n===ha||n===ua||n===da)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Qc||n===jc||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===vl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===bl||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Tv,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new vu,p={},S=e.getContextAttributes(),b=null,_=null,T=[],A=[],C=new dt,w=null,v=new Qe;v.viewport=new le;let y=new Qe;y.viewport=new le;let I=[v,y],D=new Uc,O=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=T[Z];return j===void 0&&(j=new Wr,T[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=T[Z];return j===void 0&&(j=new Wr,T[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=T[Z];return j===void 0&&(j=new Wr,T[Z]=j),j.getHandSpace()};function B(Z){let j=A.indexOf(Z.inputSource);if(j===-1)return;let yt=T[j];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<T.length;Z++){let j=A[Z];j!==null&&(A[Z]=null,T[Z].disconnect(j))}O=null,N=null,g.reset();for(let Z in p)delete p[Z];t.setRenderTarget(b),f=null,d=null,u=null,s=null,_=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Tt=null,Et=null;S.depth&&(Et=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=S.stencil?to:Vr,Tt=S.stencil?jr:Ei);let te={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new kn(d.textureWidth,d.textureHeight,{format:En,type:Gn,depthTexture:new tr(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new kn(f.framebufferWidth,f.framebufferHeight,{format:En,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let j=0;j<Z.removed.length;j++){let yt=Z.removed[j],Tt=A.indexOf(yt);Tt>=0&&(A[Tt]=null,T[Tt].disconnect(yt))}for(let j=0;j<Z.added.length;j++){let yt=Z.added[j],Tt=A.indexOf(yt);if(Tt===-1){for(let te=0;te<T.length;te++)if(te>=A.length){A.push(yt),Tt=te;break}else if(A[te]===null){A[te]=yt,Tt=te;break}if(Tt===-1)break}let Et=T[Tt];Et&&Et.connect(yt)}}let H=new L,st=new L;function lt(Z,j,yt){H.setFromMatrixPosition(j.matrixWorld),st.setFromMatrixPosition(yt.matrixWorld);let Tt=H.distanceTo(st),Et=j.projectionMatrix.elements,te=yt.projectionMatrix.elements,he=Et[14]/(Et[10]-1),P=Et[14]/(Et[10]+1),et=(Et[9]+1)/Et[5],K=(Et[9]-1)/Et[5],J=(Et[8]-1)/Et[0],Y=(te[8]+1)/te[0],ct=he*J,it=he*Y,ht=Tt/(-J+Y),Ut=ht*-J;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ut),Z.translateZ(ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Et[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ft=he+ht,R=P+ht,M=ct-Ut,V=it+(Tt-Ut),W=et*P/R*Ft,nt=K*P/R*Ft;Z.projectionMatrix.makePerspective(M,V,W,nt,Ft,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ft(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,yt=Z.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),D.near=y.near=v.near=j,D.far=y.far=v.far=yt,(O!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,N=D.far),D.layers.mask=Z.layers.mask|6,v.layers.mask=D.layers.mask&3,y.layers.mask=D.layers.mask&5;let Tt=Z.parent,Et=D.cameras;ft(D,Tt);for(let te=0;te<Et.length;te++)ft(Et[te],Tt);Et.length===2?lt(D,v,y):D.projectionMatrix.copy(v.projectionMatrix),Mt(Z,D,Tt)};function Mt(Z,j,yt){yt===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Do*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let kt=null;function Gt(Z,j){if(h=j.getViewerPose(l||o),m=j,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Tt=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,Tt=!0);for(let P=0;P<yt.length;P++){let et=yt[P],K=null;if(f!==null)K=f.getViewport(et);else{let Y=u.getViewSubImage(d,et);K=Y.viewport,P===0&&(t.setRenderTargetTextures(_,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(_))}let J=I[P];J===void 0&&(J=new Qe,J.layers.enable(P),J.viewport=new le,I[P]=J),J.matrix.fromArray(et.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(et.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(K.x,K.y,K.width,K.height),P===0&&(D.matrix.copy(J.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Tt===!0&&D.cameras.push(J)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let P=u.getDepthInformation(yt[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<yt.length;P++){let et=yt[P].camera;if(et){let K=p[et];K||(K=new Ho,p[et]=K);let J=u.getCameraImage(et);K.sourceTexture=J}}}}for(let yt=0;yt<T.length;yt++){let Tt=A[yt],Et=T[yt];Tt!==null&&Et!==void 0&&Et.update(Tt,j,l||o)}kt&&kt(Z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let jt=new Yf;jt.setAnimationLoop(Gt),this.setAnimationLoop=function(Z){kt=Z},this.dispose=function(){}}},lr=new zn,Av=new se;function Rv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,nu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ze&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ze&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),b=S.envMap,_=S.envMapRotation;b&&(g.envMap.value=b,lr.copy(_),lr.x*=-1,lr.y*=-1,lr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(lr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let _=b.program;n.uniformBlockBinding(S,_)}function l(S,b){let _=s[S.id];_===void 0&&(m(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(S,T);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let b=u();S.__bindingPointIndex=b;let _=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let b=s[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,C=_.length;A<C;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,y=w.length;v<y;v++){let I=w[v];if(f(I,A,v,T)===!0){let D=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],N=0;for(let B=0;B<O.length;B++){let F=O[B],$=x(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+N,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,_,T){let A=S.value,C=b+"_"+_;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let w=T[C];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return T[C]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function m(S){let b=S.uniforms,_=0,T=16;for(let C=0,w=b.length;C<w;C++){let v=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,I=v.length;y<I;y++){let D=v[y],O=Array.isArray(D.value)?D.value:[D.value];for(let N=0,B=O.length;N<B;N++){let F=O[N],$=x(F),H=_%T,st=H%$.boundary,lt=H+st;_+=st,lt!==0&&T-lt<$.storage&&(_+=T-lt),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=$.storage}}}let A=_%T;return A>0&&(_+=T-A),S.__size=_,S.__cache={},this}function x(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function g(S){let b=S.target;b.removeEventListener("dispose",g);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Rl=class{constructor(t={}){let{canvas:e=mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=mn;let A=0,C=0,w=null,v=-1,y=null,I=new le,D=new le,O=null,N=new Zt(0),B=0,F=e.width,$=e.height,H=1,st=null,lt=null,ft=new le(0,0,F,$),Mt=new le(0,0,F,$),kt=!1,Gt=new Xr,jt=!1,Z=!1,j=new se,yt=new L,Tt=new le,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function he(){return w===null?H:1}let P=n;function et(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",at,!1),P===null){let k="webgl2";if(P=et(k,E),P===null)throw et(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let K,J,Y,ct,it,ht,Ut,Ft,R,M,V,W,nt,q,Pt,pt,Rt,At,ot,xt,Ot,Ct,mt,Wt;function U(){K=new Yx(P),K.init(),Ct=new wv(P,K),J=new zx(P,K,t,Ct),Y=new bv(P,K),J.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),ct=new Jx(P),it=new lv,ht=new Sv(P,K,Y,it,J,Ct,ct),Ut=new Hx(_),Ft=new qx(_),R=new n0(P),mt=new Bx(P,R),M=new Zx(P,R,ct,mt),V=new Qx(P,M,R,ct),ot=new Kx(P,J,ht),pt=new Vx(it),W=new cv(_,Ut,Ft,K,J,mt,pt),nt=new Rv(_,it),q=new uv,Pt=new xv(K),At=new Ox(_,Ut,Ft,Y,V,f,c),Rt=new yv(_,V,J),Wt=new Cv(P,ct,J,Y),xt=new kx(P,K,ct),Ot=new $x(P,K,ct),ct.programs=W.programs,_.capabilities=J,_.extensions=K,_.properties=it,_.renderLists=q,_.shadowMap=Rt,_.state=Y,_.info=ct}U();let rt=new yu(_,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=K.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=K.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(F,$,!1))},this.getSize=function(E){return E.set(F,$)},this.setSize=function(E,k,G=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,$=k,e.width=Math.floor(E*H),e.height=Math.floor(k*H),G===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(F*H,$*H).floor()},this.setDrawingBufferSize=function(E,k,G){F=E,$=k,H=G,e.width=Math.floor(E*G),e.height=Math.floor(k*G),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,k,G,X){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,k,G,X),Y.viewport(I.copy(ft).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Mt)},this.setScissor=function(E,k,G,X){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,k,G,X),Y.scissor(D.copy(Mt).multiplyScalar(H).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(E){Y.setScissorTest(kt=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){lt=E},this.getClearColor=function(E){return E.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,G=!0){let X=0;if(E){let z=!1;if(w!==null){let ut=w.texture.format;z=ut===Jc||ut===$c||ut===Zc}if(z){let ut=w.texture.type,vt=ut===Gn||ut===Ei||ut===Qr||ut===jr||ut===qc||ut===Yc,Lt=At.getClearColor(),wt=At.getClearAlpha(),Vt=Lt.r,Xt=Lt.g,Bt=Lt.b;vt?(m[0]=Vt,m[1]=Xt,m[2]=Bt,m[3]=wt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Vt,x[1]=Xt,x[2]=Bt,x[3]=wt,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}k&&(X|=P.DEPTH_BUFFER_BIT),G&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),At.dispose(),q.dispose(),Pt.dispose(),it.dispose(),Ut.dispose(),Ft.dispose(),V.dispose(),mt.dispose(),Wt.dispose(),W.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ce),rt.removeEventListener("sessionend",go),Mi.stop()};function gt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ct.autoReset,k=Rt.enabled,G=Rt.autoUpdate,X=Rt.needsUpdate,z=Rt.type;U(),ct.autoReset=E,Rt.enabled=k,Rt.autoUpdate=G,Rt.needsUpdate=X,Rt.type=z}function at(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let k=E.target;k.removeEventListener("dispose",Q),It(k)}function It(E){qt(E),it.remove(E)}function qt(E){let k=it.get(E).programs;k!==void 0&&(k.forEach(function(G){W.releaseProgram(G)}),E.isShaderMaterial&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,G,X,z,ut){k===null&&(k=Et);let vt=z.isMesh&&z.matrixWorld.determinant()<0,Lt=si(E,k,G,X,z);Y.setMaterial(X,vt);let wt=G.index,Vt=1;if(X.wireframe===!0){if(wt=M.getWireframeAttribute(G),wt===void 0)return;Vt=2}let Xt=G.drawRange,Bt=G.attributes.position,oe=Xt.start*Vt,me=(Xt.start+Xt.count)*Vt;ut!==null&&(oe=Math.max(oe,ut.start*Vt),me=Math.min(me,(ut.start+ut.count)*Vt)),wt!==null?(oe=Math.max(oe,0),me=Math.min(me,wt.count)):Bt!=null&&(oe=Math.max(oe,0),me=Math.min(me,Bt.count));let Ie=me-oe;if(Ie<0||Ie===1/0)return;mt.setup(z,X,Lt,G,wt);let _e,ge=xt;if(wt!==null&&(_e=R.get(wt),ge=Ot,ge.setIndex(_e)),z.isMesh)X.wireframe===!0?(Y.setLineWidth(X.wireframeLinewidth*he()),ge.setMode(P.LINES)):ge.setMode(P.TRIANGLES);else if(z.isLine){let zt=X.linewidth;zt===void 0&&(zt=1),Y.setLineWidth(zt*he()),z.isLineSegments?ge.setMode(P.LINES):z.isLineLoop?ge.setMode(P.LINE_LOOP):ge.setMode(P.LINE_STRIP)}else z.isPoints?ge.setMode(P.POINTS):z.isSprite&&ge.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))ge.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let zt=z._multiDrawStarts,Se=z._multiDrawCounts,ce=z._multiDrawCount,Fn=wt?R.get(wt).bytesPerElement:1,Er=it.get(X).currentProgram.getUniforms();for(let Nn=0;Nn<ce;Nn++)Er.setValue(P,"_gl_DrawID",Nn),ge.render(zt[Nn]/Fn,Se[Nn])}else if(z.isInstancedMesh)ge.renderInstances(oe,Ie,z.count);else if(G.isInstancedBufferGeometry){let zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Se=Math.min(G.instanceCount,zt);ge.renderInstances(oe,Ie,Se)}else ge.render(oe,Ie)};function pe(E,k,G){E.transparent===!0&&E.side===hn&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,Mn(E,k,G),E.side=Wi,E.needsUpdate=!0,Mn(E,k,G),E.side=hn):Mn(E,k,G)}this.compile=function(E,k,G=null){G===null&&(G=E),p=Pt.get(G),p.init(k),b.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==G&&E.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ut=z.material;if(ut)if(Array.isArray(ut))for(let vt=0;vt<ut.length;vt++){let Lt=ut[vt];pe(Lt,G,z),X.add(Lt)}else pe(ut,G,z),X.add(ut)}),p=b.pop(),X},this.compileAsync=function(E,k,G=null){let X=this.compile(E,k,G);return new Promise(z=>{function ut(){if(X.forEach(function(vt){it.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){z(E);return}setTimeout(ut,10)}K.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let $t=null;function Ue(E){$t&&$t(E)}function Ce(){Mi.stop()}function go(){Mi.start()}let Mi=new Yf;Mi.setAnimationLoop(Ue),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(E){$t=E,rt.setAnimationLoop(E),E===null?Mi.stop():Mi.start()},rt.addEventListener("sessionstart",Ce),rt.addEventListener("sessionend",go),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(k),k=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,w),p=Pt.get(E,b.length),p.init(k),b.push(p),j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Gt.setFromProjectionMatrix(j,ci,k.reversedDepth),Z=this.localClippingEnabled,jt=pt.init(this.clippingPlanes,Z),g=q.get(E,S.length),g.init(),S.push(g),rt.enabled===!0&&rt.isPresenting===!0){let ut=_.xr.getDepthSensingMesh();ut!==null&&Tr(ut,k,-1/0,_.sortObjects)}Tr(E,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(st,lt),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&At.addToRenderList(g,E),this.info.render.frame++,jt===!0&&pt.beginShadows();let G=p.state.shadowsArray;Rt.render(G,E,k),jt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,z=g.transmissive;if(p.setupLights(),k.isArrayCamera){let ut=k.cameras;if(z.length>0)for(let vt=0,Lt=ut.length;vt<Lt;vt++){let wt=ut[vt];_o(X,z,E,wt)}te&&At.render(E);for(let vt=0,Lt=ut.length;vt<Lt;vt++){let wt=ut[vt];xo(g,E,wt,wt.viewport)}}else z.length>0&&_o(X,z,E,k),te&&At.render(E),xo(g,E,k);w!==null&&C===0&&(ht.updateMultisampleRenderTarget(w),ht.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(_,E,k),mt.resetDefaultState(),v=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],jt===!0&&pt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Tr(E,k,G,X){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Gt.intersectsSprite(E)){X&&Tt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let vt=V.update(E),Lt=E.material;Lt.visible&&g.push(E,vt,Lt,G,Tt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Gt.intersectsObject(E))){let vt=V.update(E),Lt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Tt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Tt.copy(vt.boundingSphere.center)),Tt.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(Lt)){let wt=vt.groups;for(let Vt=0,Xt=wt.length;Vt<Xt;Vt++){let Bt=wt[Vt],oe=Lt[Bt.materialIndex];oe&&oe.visible&&g.push(E,vt,oe,G,Tt.z,Bt)}}else Lt.visible&&g.push(E,vt,Lt,G,Tt.z,null)}}let ut=E.children;for(let vt=0,Lt=ut.length;vt<Lt;vt++)Tr(ut[vt],k,G,X)}function xo(E,k,G,X){let z=E.opaque,ut=E.transmissive,vt=E.transparent;p.setupLightsView(G),jt===!0&&pt.setGlobalState(_.clippingPlanes,G),X&&Y.viewport(I.copy(X)),z.length>0&&Ni(z,k,G),ut.length>0&&Ni(ut,k,G),vt.length>0&&Ni(vt,k,G),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function _o(E,k,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new kn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?As:Gn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ut=p.state.transmissionRenderTarget[X.id],vt=X.viewport||I;ut.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);let Lt=_.getRenderTarget(),wt=_.getActiveCubeFace(),Vt=_.getActiveMipmapLevel();_.setRenderTarget(ut),_.getClearColor(N),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),te&&At.render(G);let Xt=_.toneMapping;_.toneMapping=ui;let Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),jt===!0&&pt.setGlobalState(_.clippingPlanes,X),Ni(E,G,X),ht.updateMultisampleRenderTarget(ut),ht.updateRenderTargetMipmap(ut),K.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let me=0,Ie=k.length;me<Ie;me++){let _e=k[me],ge=_e.object,zt=_e.geometry,Se=_e.material,ce=_e.group;if(Se.side===hn&&ge.layers.test(X.layers)){let Fn=Se.side;Se.side=ze,Se.needsUpdate=!0,an(ge,G,X,zt,Se,ce),Se.side=Fn,Se.needsUpdate=!0,oe=!0}}oe===!0&&(ht.updateMultisampleRenderTarget(ut),ht.updateRenderTargetMipmap(ut))}_.setRenderTarget(Lt,wt,Vt),_.setClearColor(N,B),Bt!==void 0&&(X.viewport=Bt),_.toneMapping=Xt}function Ni(E,k,G){let X=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ut=E.length;z<ut;z++){let vt=E[z],Lt=vt.object,wt=vt.geometry,Vt=vt.group,Xt=vt.material;Xt.allowOverride===!0&&X!==null&&(Xt=X),Lt.layers.test(G.layers)&&an(Lt,k,G,wt,Xt,Vt)}}function an(E,k,G,X,z,ut){E.onBeforeRender(_,k,G,X,z,ut),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,k,G,X,E,ut),z.transparent===!0&&z.side===hn&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,_.renderBufferDirect(G,k,X,z,E,ut),z.side=Wi,z.needsUpdate=!0,_.renderBufferDirect(G,k,X,z,E,ut),z.side=hn):_.renderBufferDirect(G,k,X,z,E,ut),E.onAfterRender(_,k,G,X,z,ut)}function Mn(E,k,G){k.isScene!==!0&&(k=Et);let X=it.get(E),z=p.state.lights,ut=p.state.shadowsArray,vt=z.state.version,Lt=W.getParameters(E,z.state,ut,k,G),wt=W.getProgramCacheKey(Lt),Vt=X.programs;X.environment=E.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(E.isMeshStandardMaterial?Ft:Ut).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Q),Vt=new Map,X.programs=Vt);let Xt=Vt.get(wt);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===vt)return Hs(E,Lt),Xt}else Lt.uniforms=W.getUniforms(E),E.onBeforeCompile(Lt,_),Xt=W.acquireProgram(Lt,wt),Vt.set(wt,Xt),X.uniforms=Lt.uniforms;let Bt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=pt.uniform),Hs(E,Lt),X.needsLights=qp(E),X.lightsStateVersion=vt,X.needsLights&&(Bt.ambientLightColor.value=z.state.ambient,Bt.lightProbe.value=z.state.probe,Bt.directionalLights.value=z.state.directional,Bt.directionalLightShadows.value=z.state.directionalShadow,Bt.spotLights.value=z.state.spot,Bt.spotLightShadows.value=z.state.spotShadow,Bt.rectAreaLights.value=z.state.rectArea,Bt.ltc_1.value=z.state.rectAreaLTC1,Bt.ltc_2.value=z.state.rectAreaLTC2,Bt.pointLights.value=z.state.point,Bt.pointLightShadows.value=z.state.pointShadow,Bt.hemisphereLights.value=z.state.hemi,Bt.directionalShadowMap.value=z.state.directionalShadowMap,Bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Bt.spotShadowMap.value=z.state.spotShadowMap,Bt.spotLightMatrix.value=z.state.spotLightMatrix,Bt.spotLightMap.value=z.state.spotLightMap,Bt.pointShadowMap.value=z.state.pointShadowMap,Bt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function Xe(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=ro.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Hs(E,k){let G=it.get(E);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function si(E,k,G,X,z){k.isScene!==!0&&(k=Et),ht.resetTextureUnits();let ut=k.fog,vt=X.isMeshStandardMaterial?k.environment:null,Lt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Xi,wt=(X.isMeshStandardMaterial?Ft:Ut).get(X.envMap||vt),Vt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!G.morphAttributes.position,oe=!!G.morphAttributes.normal,me=!!G.morphAttributes.color,Ie=ui;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ie=_.toneMapping);let _e=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ge=_e!==void 0?_e.length:0,zt=it.get(X),Se=p.state.lights;if(jt===!0&&(Z===!0||E!==y)){let pn=E===y&&X.id===v;pt.setState(X,E,pn)}let ce=!1;X.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Se.state.version||zt.outputColorSpace!==Lt||z.isBatchedMesh&&zt.batching===!1||!z.isBatchedMesh&&zt.batching===!0||z.isBatchedMesh&&zt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&zt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&zt.instancing===!1||!z.isInstancedMesh&&zt.instancing===!0||z.isSkinnedMesh&&zt.skinning===!1||!z.isSkinnedMesh&&zt.skinning===!0||z.isInstancedMesh&&zt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&zt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&zt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&zt.instancingMorph===!1&&z.morphTexture!==null||zt.envMap!==wt||X.fog===!0&&zt.fog!==ut||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==pt.numPlanes||zt.numIntersection!==pt.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Xt||zt.morphTargets!==Bt||zt.morphNormals!==oe||zt.morphColors!==me||zt.toneMapping!==Ie||zt.morphTargetsCount!==ge)&&(ce=!0):(ce=!0,zt.__version=X.version);let Fn=zt.currentProgram;ce===!0&&(Fn=Mn(X,k,z));let Er=!1,Nn=!1,vo=!1,we=Fn.getUniforms(),Qn=zt.uniforms;if(Y.useProgram(Fn.program)&&(Er=!0,Nn=!0,vo=!0),X.id!==v&&(v=X.id,Nn=!0),Er||y!==E){Y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),we.setValue(P,"projectionMatrix",E.projectionMatrix),we.setValue(P,"viewMatrix",E.matrixWorldInverse);let bn=we.map.cameraPosition;bn!==void 0&&bn.setValue(P,yt.setFromMatrixPosition(E.matrixWorld)),J.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&we.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Nn=!0,vo=!0)}if(z.isSkinnedMesh){we.setOptional(P,z,"bindMatrix"),we.setOptional(P,z,"bindMatrixInverse");let pn=z.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),we.setValue(P,"boneTexture",pn.boneTexture,ht))}z.isBatchedMesh&&(we.setOptional(P,z,"batchingTexture"),we.setValue(P,"batchingTexture",z._matricesTexture,ht),we.setOptional(P,z,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",z._indirectTexture,ht),we.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",z._colorsTexture,ht));let jn=G.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&ot.update(z,G,Fn),(Nn||zt.receiveShadow!==z.receiveShadow)&&(zt.receiveShadow=z.receiveShadow,we.setValue(P,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Qn.envMap.value=wt,Qn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(Qn.envMapIntensity.value=k.environmentIntensity),Nn&&(we.setValue(P,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Oa(Qn,vo),ut&&X.fog===!0&&nt.refreshFogUniforms(Qn,ut),nt.refreshMaterialUniforms(Qn,X,H,$,p.state.transmissionRenderTarget[E.id]),ro.upload(P,Xe(zt),Qn,ht)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ro.upload(P,Xe(zt),Qn,ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&we.setValue(P,"center",z.center),we.setValue(P,"modelViewMatrix",z.modelViewMatrix),we.setValue(P,"normalMatrix",z.normalMatrix),we.setValue(P,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let pn=X.uniformsGroups;for(let bn=0,eh=pn.length;bn<eh;bn++){let Gs=pn[bn];Wt.update(Gs,Fn),Wt.bind(Gs,Fn)}}return Fn}function Oa(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function qp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,k,G){let X=it.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),it.get(E.texture).__webglTexture=k,it.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let G=it.get(E);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0};let Yp=P.createFramebuffer();this.setRenderTarget=function(E,k=0,G=0){w=E,A=k,C=G;let X=!0,z=null,ut=!1,vt=!1;if(E){let wt=it.get(E);if(wt.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)ht.setupRenderTarget(E);else if(wt.__hasExternalTextures)ht.rebindTextures(E,it.get(E.texture).__webglTexture,it.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(wt.__boundDepthTexture!==Bt){if(Bt!==null&&it.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(vt=!0);let Xt=it.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[k])?z=Xt[k][G]:z=Xt[k],ut=!0):E.samples>0&&ht.useMultisampledRTT(E)===!1?z=it.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?z=Xt[G]:z=Xt,I.copy(E.viewport),D.copy(E.scissor),O=E.scissorTest}else I.copy(ft).multiplyScalar(H).floor(),D.copy(Mt).multiplyScalar(H).floor(),O=kt;if(G!==0&&(z=Yp),Y.bindFramebuffer(P.FRAMEBUFFER,z)&&X&&Y.drawBuffers(E,z),Y.viewport(I),Y.scissor(D),Y.setScissorTest(O),ut){let wt=it.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,wt.__webglTexture,G)}else if(vt){let wt=k;for(let Vt=0;Vt<E.textures.length;Vt++){let Xt=it.get(E.textures[Vt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Vt,Xt.__webglTexture,G,wt)}}else if(E!==null&&G!==0){let wt=it.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wt.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(E,k,G,X,z,ut,vt,Lt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=it.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt){Y.bindFramebuffer(P.FRAMEBUFFER,wt);try{let Vt=E.textures[Lt],Xt=Vt.format,Bt=Vt.type;if(!J.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-X&&G>=0&&G<=E.height-z&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Lt),P.readPixels(k,G,X,z,Ct.convert(Xt),Ct.convert(Bt),ut))}finally{let Vt=w!==null?it.get(w).__webglFramebuffer:null;Y.bindFramebuffer(P.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,k,G,X,z,ut,vt,Lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=it.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt)if(k>=0&&k<=E.width-X&&G>=0&&G<=E.height-z){Y.bindFramebuffer(P.FRAMEBUFFER,wt);let Vt=E.textures[Lt],Xt=Vt.format,Bt=Vt.type;if(!J.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,oe),P.bufferData(P.PIXEL_PACK_BUFFER,ut.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Lt),P.readPixels(k,G,X,z,Ct.convert(Xt),Ct.convert(Bt),0);let me=w!==null?it.get(w).__webglFramebuffer:null;Y.bindFramebuffer(P.FRAMEBUFFER,me);let Ie=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gf(P,Ie,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,oe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ut),P.deleteBuffer(oe),P.deleteSync(Ie),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,G=0){let X=Math.pow(2,-G),z=Math.floor(E.image.width*X),ut=Math.floor(E.image.height*X),vt=k!==null?k.x:0,Lt=k!==null?k.y:0;ht.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,vt,Lt,z,ut),Y.unbindTexture()};let Zp=P.createFramebuffer(),$p=P.createFramebuffer();this.copyTextureToTexture=function(E,k,G=null,X=null,z=0,ut=null){ut===null&&(z!==0?(Hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=z,z=0):ut=0);let vt,Lt,wt,Vt,Xt,Bt,oe,me,Ie,_e=E.isCompressedTexture?E.mipmaps[ut]:E.image;if(G!==null)vt=G.max.x-G.min.x,Lt=G.max.y-G.min.y,wt=G.isBox3?G.max.z-G.min.z:1,Vt=G.min.x,Xt=G.min.y,Bt=G.isBox3?G.min.z:0;else{let jn=Math.pow(2,-z);vt=Math.floor(_e.width*jn),Lt=Math.floor(_e.height*jn),E.isDataArrayTexture?wt=_e.depth:E.isData3DTexture?wt=Math.floor(_e.depth*jn):wt=1,Vt=0,Xt=0,Bt=0}X!==null?(oe=X.x,me=X.y,Ie=X.z):(oe=0,me=0,Ie=0);let ge=Ct.convert(k.format),zt=Ct.convert(k.type),Se;k.isData3DTexture?(ht.setTexture3D(k,0),Se=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ht.setTexture2DArray(k,0),Se=P.TEXTURE_2D_ARRAY):(ht.setTexture2D(k,0),Se=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);let ce=P.getParameter(P.UNPACK_ROW_LENGTH),Fn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Er=P.getParameter(P.UNPACK_SKIP_PIXELS),Nn=P.getParameter(P.UNPACK_SKIP_ROWS),vo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,_e.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Bt);let we=E.isDataArrayTexture||E.isData3DTexture,Qn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let jn=it.get(E),pn=it.get(k),bn=it.get(jn.__renderTarget),eh=it.get(pn.__renderTarget);Y.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),Y.bindFramebuffer(P.DRAW_FRAMEBUFFER,eh.__webglFramebuffer);for(let Gs=0;Gs<wt;Gs++)we&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,it.get(E).__webglTexture,z,Bt+Gs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,it.get(k).__webglTexture,ut,Ie+Gs)),P.blitFramebuffer(Vt,Xt,vt,Lt,oe,me,vt,Lt,P.DEPTH_BUFFER_BIT,P.NEAREST);Y.bindFramebuffer(P.READ_FRAMEBUFFER,null),Y.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||it.has(E)){let jn=it.get(E),pn=it.get(k);Y.bindFramebuffer(P.READ_FRAMEBUFFER,Zp),Y.bindFramebuffer(P.DRAW_FRAMEBUFFER,$p);for(let bn=0;bn<wt;bn++)we?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,jn.__webglTexture,z,Bt+bn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,jn.__webglTexture,z),Qn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,ut,Ie+bn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,ut),z!==0?P.blitFramebuffer(Vt,Xt,vt,Lt,oe,me,vt,Lt,P.COLOR_BUFFER_BIT,P.NEAREST):Qn?P.copyTexSubImage3D(Se,ut,oe,me,Ie+bn,Vt,Xt,vt,Lt):P.copyTexSubImage2D(Se,ut,oe,me,Vt,Xt,vt,Lt);Y.bindFramebuffer(P.READ_FRAMEBUFFER,null),Y.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Se,ut,oe,me,Ie,vt,Lt,wt,ge,zt,_e.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Se,ut,oe,me,Ie,vt,Lt,wt,ge,_e.data):P.texSubImage3D(Se,ut,oe,me,Ie,vt,Lt,wt,ge,zt,_e):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ut,oe,me,vt,Lt,ge,zt,_e.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ut,oe,me,_e.width,_e.height,ge,_e.data):P.texSubImage2D(P.TEXTURE_2D,ut,oe,me,vt,Lt,ge,zt,_e);P.pixelStorei(P.UNPACK_ROW_LENGTH,ce),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Er),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,vo),ut===0&&k.generateMipmaps&&P.generateMipmap(Se),Y.unbindTexture()},this.initRenderTarget=function(E){it.get(E).__webglFramebuffer===void 0&&ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ht.setTextureCube(E,0):E.isData3DTexture?ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ht.setTexture2DArray(E,0):ht.setTexture2D(E,0),Y.unbindTexture()},this.resetState=function(){A=0,C=0,w=null,Y.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Ri=(i,t,e)=>new L(i,t,e);function St(i,t,e,n=.05,s=3){if(s===1)return new li(i,t,e);let r=new li(1,1,1,s,s,s),o=r.attributes.position,a=r.attributes.normal,c=.5/s,l=Ri(),h=Ri(i/2-n,t/2-n,e/2-n),u=Ri();for(let d=0;d<o.count;d++)l.fromBufferAttribute(o,d),u.set(Math.sign(l.x),Math.sign(l.y),Math.sign(l.z)),l.x-=u.x*c,l.y-=u.y*c,l.z-=u.z*c,l.normalize(),a.setXYZ(d,l.x,l.y,l.z),o.setXYZ(d,h.x*u.x+l.x*n,h.y*u.y+l.y*n,h.z*u.z+l.z*n);return r}var Ht=(i,t,e=14,n=i)=>new qr(n,i,t,e),Wn=(i,t=32)=>new Qo(i.map(e=>new dt(e[0],e[1])),t);function Ji(i,t,e=8,n=5,s=!1,r=.5){let o=new Zr(i.map(a=>Ri(...a)),s,"catmullrom",r);return new ta(o,(i.length-1)*n,t,e,s)}function Il(i,t,e,n=8){let s=Ri(...i),r=Ri(...t);return new qr(e,e,s.distanceTo(r),n).applyQuaternion(new je().setFromUnitVectors(Ri(0,1,0),r.clone().sub(s).normalize())).translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2)}function Fe(i,t,e=.04,n=[],s=2){let r=new $r(i.map(o=>new dt(o[0],o[1])));for(let o of n)r.holes.push(new er(o.map(a=>new dt(a[0],a[1]))));return new Ko(r,{depth:Math.max(.001,t-2*e),bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:s,curveSegments:12}).translate(0,0,-t/2+e)}var Ki=(i,t,e=0,n=1)=>Array.from({length:t},(s,r)=>{let o=e+r/t*Math.PI*2;return[Math.cos(o)*i*n,Math.sin(o)*i]});function Iv(i,t){let e=i.attributes.position,n=Ri();for(let s=0;s<e.count;s++)n.fromBufferAttribute(e,s),t(n),e.setXYZ(s,n.x,n.y,n.z);return i.computeVertexNormals(),i}function pa(i,t){let e=i.attributes.position;for(let n=0;n<e.count;n++)e.setY(n,e.getY(n)+t(e.getX(n),e.getZ(n)));return i}var Pv=new se,Lv=new je,Dv=new zn,rn=class{constructor(){this.m=new Map}add(t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=1){(o||a||c||l!==1)&&e.applyMatrix4(Pv.compose(Ri(0,0,0),Lv.setFromEuler(Dv.set(o,a,c)),Ri(l,l,l))),e.translate(n,s,r);let h=this.m.get(t);return h||this.m.set(t,h=[]),h.push(e),this}pair(t){return t(-1),t(1),this}build(t,{cast:e=!0,receive:n=!0}={}){let s=[];for(let[r,o]of this.m){let a=new re(dr(o),r);a.castShadow=e&&!r.transparent,a.receiveShadow=n&&!r.transparent,r.transparent&&(a.renderOrder=2),a.name=r.name,t.add(a),s.push(a)}return this.m.clear(),s}};function dr(i){let t=0,e=0;for(let h of i)t+=h.attributes.position.count,e+=h.index?h.index.count:h.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),o=t>65535?new Uint32Array(e):new Uint16Array(e),a=0,c=0;for(let h of i){let u=h.attributes.position,d=u.count;if(n.set(u.array,a*3),s.set(h.attributes.normal.array,a*3),h.attributes.uv&&r.set(h.attributes.uv.array,a*2),h.index){let f=h.index.array;for(let m=0;m<f.length;m++)o[c+m]=f[m]+a;c+=f.length}else{for(let f=0;f<d;f++)o[c+f]=a+f;c+=d}a+=d,h.dispose()}let l=new Me;return l.setAttribute("position",new xe(n,3)),l.setAttribute("normal",new xe(s,3)),l.setAttribute("uv",new xe(r,2)),l.setIndex(new xe(o,1)),l}var Uv=i=>{let t=i.attributes.position,e=i.attributes.normal;for(let n=0;n<t.count;n++)t.setZ(n,-t.getZ(n)),e.setZ(n,-e.getZ(n));if(i.index){let n=i.index.array;for(let s=0;s<n.length;s+=3){let r=n[s];n[s]=n[s+1],n[s+1]=r}}else for(let n of Object.values(i.attributes)){let s=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<s;a++){let c=r[o*s+a];r[o*s+a]=r[(o+1)*s+a],r[(o+1)*s+a]=c}}return i};var _a={};ed(_a,{BOOK:()=>Ve,CABLE_R:()=>co,DESK:()=>Dt,DOOR:()=>jf,FLOOR:()=>Xn,KU:()=>es,LAMP:()=>xn,MAT:()=>tn,MUG:()=>pr,NOTE:()=>ts,PHONES:()=>Ii,POT:()=>fr,ROOM:()=>gr,SAW:()=>de,SCREEN:()=>ji,SHELF:()=>Nl,SPEAKERS:()=>Eu,START:()=>qn,TRAVEL:()=>Dl,YARD:()=>Su,areaAt:()=>Au,bound:()=>tp,boxPts:()=>Ll,cable:()=>wu,capTop:()=>Ps,ceiling:()=>Ru,dist:()=>pi,distTo:()=>mi,events:()=>ma,free:()=>Qi,ground:()=>Le,heightAt:()=>Iu,keyboard:()=>xr,late:()=>fi,mouse:()=>ss,mouseF:()=>Ci,near:()=>vr,panel:()=>Tu,pedal:()=>Pi,plain:()=>ga,propDist:()=>_n,props:()=>He,put:()=>be,saw:()=>An,still:()=>Cu,tall:()=>xa,walls:()=>_r});var{abs:Ne,max:Qt,min:Ze,cos:Is,sin:ns,exp:Fv,sqrt:Qf}=Math,Pe=(i,t,e=0)=>Math.sqrt(i*i+t*t+e*e),mr=(i,t,e)=>i<t?t:i>e?e:i,Dt={x0:-66,x1:94,z0:-56,z1:50,thick:3.2},Xn=-74,gr={x0:-160,x1:240,z0:-57.2,z1:330},Su={x0:96,x1:236,z0:-202,z1:-70},jf={x0:179,x1:224,z0:-96,z1:-31},fi={solid:3,open:!0},qn={x:-21,z:0,yaw:0};function Ps(i,t,e){let n=mr(e/i.tz,-1,1),s=mr(t/i.tx,-1,1);return i.h-i.dish*(1-(i.long?0:n*n))*(i.long?-.6*(1-n*n):1)+(i.tilt||0)*s}function bu(i,t,e,n){let s=mr(e/i.h,0,1),r=i.bx+(i.tx-i.bx)*s,o=i.bz+(i.tz-i.bz)*s,a=.26,c=.13,l=Ne(t)-r+a,h=Ne(n)-o+a,u=(Pe(Qt(l,0),Qt(h,0))+Ze(Qt(l,h),0)-a)*.98,d=e-Ps(i,t,n);return i.tipped&&(d=Qt(d,-e)),Pe(Qt(u+c,0),Qt(d+c,0))+Ze(Qt(u,d)+c,0)-c}function Ul(i,t,e,n){let s=i.r,r=Ne(t)-i.a+s,o=Qt(e,i.up?-99:-e-(i.deep||0))-i.b+s,a=Ne(n)-i.c+s;return Pe(Qt(r,0),Qt(o,0),Qt(a,0))+Ze(Qt(r,o,a),0)-s}function Ci(i,t,e,n){let s=mr((t/i.L+.22)/1.22,0,1),r=i.W*(1-.1*Fv(-(t+.2)*(t+.2)/7)),o=i.H*(1-.36*s*s*(3-2*s));return Math.pow(Ne(t)/i.L,2.9)+Math.pow(Ne(n)/r,2.7)+Math.pow(Qt(e,0)/o,2.15)-1}function Nv(i,t,e,n){let s=Ci(i,t,e,n),r=.02,o=Ci(i,t+r,e,n)-s,a=Ci(i,t,e+r,n)-s,c=Ci(i,t,e,n+r)-s;return Ze(Qt(-1.6,s*r/Qt(1e-4,Pe(o,a,c))),Qt(Pe(t-3,e-2.27)-.9,Ne(n)-.25))}function Ov(i,t,e,n){let s=mr((t*i.dx+n*i.dz)/i.len2,0,1),r=t-i.dx*s,o=e-i.dy*s,a=n-i.dz*s;return Pe(r,Qt(o,0),a)-i.r}function Fl(i,t,e,n){let r=Pe(t,n)-i.r+.12,o=Qt(e-i.h,i.up?-99:-e)+.12;return Pe(Qt(r,0),Qt(o,0))+Ze(Qt(r,o),0)-.12}var Bv=(i,t,e,n)=>Pe(t,e,n)-i.r;function kv(i,t,e,n){let s=Ne(n),r=Ne(e),o=Qt(r,s*.866+r*.5)-i.r,a=Ne(t)-i.L;return Pe(Qt(o,0),Qt(a,0))+Ze(Qt(o,a),0)}function zv(i,t,e,n){let s=Pe(e,n)-i.r+.08,r=Ne(t)-i.L+.08;return Pe(Qt(s,0),Qt(r,0))+Ze(Qt(s,r),0)-.08}function Vv(i,t,e,n){if(e>i.plate+1.2)return e-i.plate-1.15;let s=i.at(t,n);if(s&&e>i.case.b*2+.05&&!s.off)return bu(s.s,s.z-n,e-i.plate+s.d,t-s.x);let r=Ul(i.case,t,e-i.case.b,n);return s?Ze(r,s.off?Ul(Hv,t-s.x,e-i.plate-.22+s.d,n-s.z):bu(s.s,s.z-n,e-i.plate+s.d,t-s.x)):r}var Hv={a:.7,b:.32,c:.7,r:.08,up:!0};function Gv(i,t,e,n){return Ze(Fl(i.base,t,e,n),Fl(i.knob,t,e-i.base.h+.3+i.key.d,n))}function Wv(i,t,e,n){let s=mr((t*i.dx+e*i.dy+n*i.dz)/i.len2,0,1);return Pe(t-i.dx*s,e-i.dy*s,n-i.dz*s)-i.r}function Xv(i,t,e,n){let r=Pe(t,e)-i.r+.25,o=Ne(n)-i.w+.25;return Pe(Qt(r,0),Qt(o,0))+Ze(Qt(r,o),0)-.25}var qv={bar:Wv,disc:Xv,cap:bu,box:Ul,mouse:Nv,rope:Ov,cyl:Fl,ball:Bv,hex:kv,keys:Vv,puck:Gv,pen:zv,mug:(i,t,e,n)=>Ze(Fl(i,t,e,n),Ul(Yv,t-5.25,e-4.95,n))},Yv={a:1.7,b:2.8,c:.48,r:.45},He=[];function Qi(i,t,e,n,s,r){return i.free={m:t,I:e,com:n,pts:s,grip:r},i.ext=null,i}var Ll=(i,t,e)=>{let n=[],s=[-1,1],r=.55;for(let o of s)for(let a of s){for(let c of s)n.push([o*(i-.04),a*(t-.04),c*(e-.04)]);n.push([o*i,a*t*r,e*r],[o*i,a*t*r,-e*r],[o*i*r,a*t,e*r],[o*i*r,a*t,-e*r],[o*i*r,a*t*r,e],[o*i*r,a*t*r,-e])}return n};function be(i,t,e,n,s,{yaw:r=0,pitch:o=0,roll:a=0,mu:c=.9,name:l=i,reach:h}={}){let u=Is(r),d=ns(r),f=Is(o),m=ns(o),x=Is(a),g=ns(a),p=[u*f,-u*m*x+d*g,u*m*g+d*x,m,f*x,-f*g,-d*f,d*m*x+u*g,-d*m*g+u*x],S={kind:i,name:l,s:t,x:e,y:n,z:s,yaw:r,pitch:o,roll:a,mu:c,m:p,sdf:qv[i]||t.sdf,reach:h};return He.push(S),S}var es=1.905;function is(i,t,e,n=1,s={}){let o=.91+(n-1)*es/2,a=n>3,c=be("cap",{bx:.91,bz:o,tx:.91-.27,tz:o-(n>1?.24:.27),h:e,dish:.11,long:a,tilt:s.tilt??.05,tipped:s.tipped,col:s.col||"bone",key:s.key||""},i,s.y||0,t,{yaw:s.yaw||0,pitch:s.pitch||0,roll:s.roll||0,mu:.88,name:"keycap "+(s.key||""),reach:Pe(.91,o,e)+.1}),l=[];for(let u of[-1,1])for(let d of a?[-1,-.5,0,.5,1]:[-1,1])l.push([u*(.91-.08),0,d*(o-.08)],[u*(.91-.36),e-.12,d*(o-.36)]);let h=4+(n-1)*1.6;return Qi(c,h,[h*(o*o*1.2+e*e*.6)/3,h*(.91*.91+o*o)*.4,h*(.91*.91*1.2+e*e*.6)/3],[0,e*.42,0],l,.5)}is(-2,-3.42,1.18,1,{key:"W",yaw:.1,col:"orange"});is(12.5,3.9,1.15,1,{key:"D",yaw:-.22});is(16.3,-3.3,1.45,1,{key:"R",yaw:.34,col:"slate"});is(19.4,.9,1,1,{key:"K",yaw:-.5});is(21.8,4.6,1.5,1.75,{key:"tab",yaw:.16});is(24.6,-4.4,1.2,1,{key:"E",yaw:-.12});is(15.2,-10.6,1.25,2.25,{key:"enter",yaw:1.2,col:"slate"});{let t=Math.atan(.18620689655172415),e=is(27.6,1.7,1.45,1,{key:"esc",col:"orange",tipped:!0,tilt:0,roll:Math.PI/2-t,yaw:2.5,y:.91*Is(t)});Object.assign(e,{m:[-.80114,.58558,-.12356,0,-.20647,-.97845,-.59847,-.78388,.16541],x:27.829,y:.81,z:1.3935})}is(32.6,-.4,1.12,6.25,{key:"",col:"slate",yaw:.06});var tn={x:58.5,z:0,a:15,c:14,h:.32};be("box",{a:tn.a,b:tn.h,c:tn.c,r:.12,up:!0},tn.x,0,tn.z,{mu:1.12,name:"mouse mat",reach:21});var ss=be("mouse",{L:5.9,W:3.2,H:3.75},58,tn.h,2.2,{yaw:Math.PI,mu:.8,name:"mouse",reach:7.6}),Ve={x:10.5,z:28,a:11,c:8.2,h:4.2};be("box",{a:Ve.a,b:Ve.h,c:Ve.c,r:.14,up:!0},Ve.x,0,Ve.z,{mu:.95,name:"book",reach:14.6});{let e=Ve.x+Ve.a-.9,n=Math.asin((Ve.h+0)/19);for(let[s,r,o]of[[Ve.z+3.45,.86,"wooden ruler"],[Ve.z-3.45,.56,"steel ruler"]]){let a=e+Is(n)*10-ns(-n)*0,c=Ve.h-ns(n)*(20/2-1)+.24/2+.02;be("box",{a:20/2,b:.24/2,c:1.62,r:.05,deep:1.1},a,c,s,{pitch:-n,mu:r,name:o,reach:10.4})}}var co=.19,wu=(()=>{let i=[[52.6,1,2.2],[50.6,.72,2.3],[48.2,.51,3.6],[45.8,.51,7.2],[42.4,.19,9.4],[39.4,.19,7],[38.4,.19,1.5],[39.8,.19,-5],[40.4,.19,-12],[36,.19,-18.5],[28,.19,-21],[22,.19,-25.5],[20.6,.19,-33],[23,.19,-41],[25.5,.19,-49],[25.8,.19,-55],[25.9,-.5,-56.3],[26,-9,-56.6]],t=[];for(let e=0;e<i.length-1;e++){let n=i[Qt(0,e-1)],s=i[e],r=i[e+1],o=i[Ze(i.length-1,e+2)],a=7;for(let c=0;c<a;c++){let l=c/a,h=[];for(let u=0;u<3;u++)h.push(.5*(2*s[u]+(r[u]-n[u])*l+(2*n[u]-5*s[u]+4*r[u]-o[u])*l*l+(3*s[u]-n[u]-3*r[u]+o[u])*l*l*l));h[2]>Dt.z0&&(h[1]=Qt(h[1],co)),t.push(h)}}t.push(i[i.length-1]);for(let e=0;e<t.length-1;e++){let n=t[e],s=t[e+1];if(s[2]<Dt.z0+.2)break;let r=s[0]-n[0],o=s[1]-n[1],a=s[2]-n[2];be("rope",{dx:r,dy:o,dz:a,len2:r*r+a*a||1e-6,r:co},...n,{mu:.85,name:"cable",reach:Pe(r,o,a)+co})}return t})(),ji={x:0,z:-43,w:61,h:35.6,y:15.5},lo=(i,t,e,n,s,r,o,a={})=>be("box",{a:i,b:t,c:e,r:a.r??.15,up:a.up??!0},n,s,r,{mu:a.mu??.8,name:o,yaw:a.yaw||0,reach:Pe(i,t,e)+.1});lo(12,.4,8,0,.4,-41,"monitor foot",{r:.12});lo(2.4,9,1,0,9.6,-46.4,"monitor neck");var Tu=lo(ji.w/2+.8,ji.h/2+.8,1.1,ji.x,ji.y+ji.h/2,ji.z-1.1,"monitor",{r:.4,up:!1}),Eu=[-40,42].map(i=>lo(6,10,7.2,i,10,-45,"speaker",{r:.5,yaw:i<0?.25:-.25})),xn={x:-54,z:-44,r:7,h:1.5,head:[-41,33,-21],aim:[-47,0,-10]};be("cyl",{r:xn.r,h:xn.h,up:!0},xn.x,0,xn.z,{name:"lamp foot",reach:7.4});be("cyl",{r:1.4,h:2.6,up:!0},xn.x,0,xn.z,{name:"lamp foot",reach:3});be("cyl",{r:.62,h:22,up:!0},xn.x,0,xn.z,{name:"lamp",reach:22.1});var fr={x:62,z:-43,r:6.4,h:11};be("cyl",{r:fr.r,h:fr.h,up:!0},fr.x,0,fr.z,{name:"plant pot",reach:13.5});var Nl=[[2.6,23,8.2,8007456],[3.4,20.5,7.4,2376522],[1.9,24.5,8.4,14272934],[2.9,21.5,7.8,3882821],[2.2,19,7,12145693],[3.8,23.6,8.3,3098161],[1.7,18.4,6.8,14866629]];{let i=73;for(let t of Nl)t.x=i+t[0]/2,i+=t[0]+.04,lo(t[0]/2,t[1]/2,t[2],t.x,t[1]/2,-43,"books",{r:.12})}var ts={x:83.5,z:-14,a:7.4,c:10.5,h:1.3};lo(ts.a,ts.h/2,ts.c,ts.x,ts.h/2,ts.z,"notebook",{r:.12,mu:.9});var Ii={x:57,z:-26,cup:[[-7.6,3.4],[7.6,3.4]],band:Array.from({length:15},(i,t)=>{let e=t/14*Math.PI;return[-Is(e)*8.2,1.9+ns(e)*.4,2.4-ns(e)*8.6]})};for(let[i,t]of Ii.cup)be("cyl",{r:3.9,h:3.6,up:!0},Ii.x+i,0,Ii.z+t,{name:"headphones",mu:.95,reach:5.6});for(let i=1;i<14;i++){let t=Ii.band[i-1],e=Ii.band[i],n=e[0]-t[0],s=e[1]-t[1],r=e[2]-t[2];be("rope",{dx:n,dy:s,dz:r,len2:n*n+r*r,r:.75},Ii.x+t[0],t[1],Ii.z+t[2],{name:"headphones",reach:Pe(n,s,r)+.9})}var ma={key(){},lamp(){}},Zv=["~esc f1 f2 f3 f4 f5 f6 f7 f8 f9 f10 f11 f12 prt del home","` 1 2 3 4 5 6 7 8 9 0 - = back:2 pgup","tab:1.5 q ~w e r t y u i o p [ ] \\:1.5 pgdn","caps:1.75 a s d f g h j k l ; ' enter:2.25 end","shift:2.25 z x c v b n m , . / shift:1.75 up ins","ctrl:1.25 alt:1.25 cmd:1.25 space:6.25 fn ctrl menu left down right"],xr=(()=>{let i=[],t=new Array(384),e=1,n=[1,.98,.9,.84,.84,.84];Zv.forEach((o,a)=>{let c=0;for(let l of o.split(" ")){let h=l[0]==="~"&&l.length>1;h&&(l=l.slice(1));let[u,d]=l.length>2?l.split(":"):[l];d=+d||1,a===5&&"fn ctrl menu".includes(u)&&c>9&&(d=1);let f=(c+d/2-8)*es,m=(a-2.5)*es,x=.89,g=.89+(d-1)*es/2,p=d>3,S={k:u,w:d,x:f,z:m,off:h,d:0,load:0,down:!1,s:{bx:x,bz:g,tx:x-.25,tz:g-.25,h:n[a],dish:p?.05:.09,long:p,tilt:.04}};for(let b=c*4;b<(c+d)*4;b++)t[a*64+b]=S;i.push(S),c+=d}});let r=be("keys",{case:{a:16.2,b:.62,c:6.75,r:.3,up:!0},plate:e,at(o,a){let c=Math.floor((o/es+8)*4),l=Math.floor(a/es+3);return c<0||c>63||l<0||l>5?void 0:t[l*64+c]}},0,.42,-24.2,{roll:.062,mu:.88,name:"keyboard",reach:17.9});return r.keys=i,r})(),Pi=be("puck",{base:{r:2.7,h:.95,up:!0},knob:{r:1.75,h:.75,up:!0},key:{k:"lamp",d:0,load:0,down:!1}},-43,0,-23,{mu:.9,name:"lamp switch",reach:3.4});Pi.keys=[Pi.s.key];var Dl=.34;for(let i of[xr,Pi]){let t=new Set,e=i===Pi;i.press=(n,s,r,o)=>{let a=n-i.x,c=s-i.y,l=r-i.z,h=i.m,u=h[0]*a+h[3]*c+h[6]*l,d=h[2]*a+h[5]*c+h[8]*l,f=e?Pe(u,d)<1.75?i.s.key:null:i.s.at(u,d);f&&(f.load+=o,t.add(f))},i.settle=n=>{for(let s of t){let r=mr((s.load/981-14)/20,0,1)*Dl;s.d+=(r-s.d)*Ze(1,n*(r>s.d?70:45)),s.load=0,!s.down&&s.d>Dl*.6?(s.down=!0,e?ma.lamp():ma.key(s.k)):s.down&&s.d<Dl*.3&&(s.down=!1),s.d<1e-4&&(s.d=0,t.delete(s))}},i.live=t,i.lift=()=>{for(let n of i.keys)n.d=n.load=0,n.down=!1;t.clear()}}var de={x:-50,z:11,a:11,c:15.5,t:.17,r:1.6};be("rope",{dx:17,dy:0,dz:0,len2:289,r:de.r},de.x-8.5,de.r,de.z,{name:"cardboard tube",reach:18.8});var An=be("box",{a:de.a,b:de.t,c:de.c,r:.08,deep:1},de.x,de.r*2+de.t,de.z,{mu:.82,name:"clipboard",reach:19.2}),pr={r:4.1,h:9.4};{let i=(s,r,o=12)=>Array.from({length:o},(a,c)=>[Is(c/o*2*Math.PI)*s,r,ns(c/o*2*Math.PI)*s]);Qi(be("mug",{...pr},81.5,0,9.5,{yaw:-.7,mu:.6,name:"mug",reach:10.4}),330,[3900,3300,3900],[0,4.2,0],[...i(3.7,0),...i(pr.r,1.2,10),...i(pr.r,pr.h,10),[6.95,3.2,0],[6.95,6.6,0]],.42);let t=2.5,e=(s,r,o,a,c)=>{let l=be("box",{a:t/2,b:t/2,c:t/2,r:.1},r,o,a,{yaw:c,mu:.8,name:"block",reach:t*.87});l.tag=s,Qi(l,11,[11.5,11.5,11.5],[0,0,0],Ll(t/2,t/2,t/2),.5)},n=0;for(let s=0;s<3;s++)for(let r=0;r<3-s;r++)e(n++,-56,t/2+s*t,-15+(r-(2-s)/2)*(t+.12),0);for(let[s,r,o,a]of[[0,-35.6,3.2,.5],[1,-33.4,6,-.3]]){let c=be("box",{a:.8,b:.8,c:.8,r:.14},r,.8,o,{yaw:a,mu:.75,name:"dice",reach:1.4});c.tag=s,c.die=!0,Qi(c,7,[3.2,3.2,3.2],[0,0,0],Ll(.8,.8,.8),.42)}Qi(be("box",{a:2.2,b:.6,c:1.05,r:.16},29.5,.6,-10.5,{yaw:.6,mu:1.05,name:"eraser",reach:2.6}),18,[9,34,31],[0,0,0],Ll(2.2,.6,1.05),.8);for(let[s,r,o,a,c]of[[0,0,-9.6,.1,8.7],[2,-33,-8,1.1,7.2]]){let h=[];for(let f of[-1,-.4,.4,1])for(let m=0;m<6;m++){let x=(m+.5)/6*2*Math.PI+Math.PI/6*0;h.push([f*c,ns(x+Math.PI/6)*.36/.866,Is(x+Math.PI/6)*.36/.866])}let u=6.5,d=be("hex",{L:c,r:.36},r,.36/.866*.866,o,{yaw:a,mu:.72,name:"pencil",reach:c+.5});d.tag=s,Qi(d,u,[.55,u*c*c/3,u*c*c/3],[0,0,0],h,.4)}Qi(be("pen",{L:6.6,r:.62},-5.5,.62,-12.6,{yaw:-.06,mu:.75,name:"pen",reach:6.7}),12,[2.6,175,175],[0,0,0],[-.92,-.45,0,.45,.92].map(s=>[s*6.6,0,0]),.5),Qi(be("ball",{r:2},34.2,2,-13.2,{mu:.8,name:"ball",reach:2.05}),5,[13,13,13],[0,0,0],[[0,0,0]],.5)}function _n(i,t,e,n){let s=t-i.x,r=e-i.y,o=n-i.z,a=i.m;return i.sdf(i.s,a[0]*s+a[3]*r+a[6]*o,a[1]*s+a[4]*r+a[7]*o,a[2]*s+a[5]*r+a[8]*o)}var Pl=(i,t,e)=>Ze(t-i.x0,i.x1-t,e-i.z0,i.z1-e),_r=(i,t)=>t<-20&&i>80&&fi.open?Qt(Pl(gr,i,t),Pl(Su,i,t),Pl(jf,i,t)):Pl(gr,i,t),Au=(i,t)=>t<-63&&fi.open?Su:gr;function Le(i,t,e){let n=Qt(Dt.x0-i,i-Dt.x1),s=Qt(Dt.z0-e,e-Dt.z1);if(t>-1.2&&n<-4&&s<-4)return t;let r=Dt.thick/2,o=.3,a=n+o,c=s+o,l=Ne(t+r)-r+o;return Ze(Pe(Qt(a,0),Qt(c,0),Qt(l,0))+Ze(Qt(a,c,l),0)-o,t-Xn,_r(i,e))}function ga(i,t,e,n){if(_r(i,e)<n)return 1/0;let s=Qt(Dt.x0-i,i-Dt.x1,Dt.z0-e,e-Dt.z1);return t>-1.2&&s<-n?0:s>n||t<-Dt.thick-n?Xn:1/0}function tp(i){if(!i.free&&i!==An&&["box","keys"].includes(i.kind)){let t=i.s.case||i.s,e=i.m,n=t.a,s=i.kind==="keys"?2:t.b,r=t.c;i.ext=[0,3,6].map(o=>Ne(e[o])*n+Ne(e[o+1])*s+Ne(e[o+2])*r)}}for(let i of He)tp(i);function Ru(i,t=.6){for(let e of i){let n=e.y+(e.top??(e.ext?e.ext[1]:e.reach));n>t&&(t=n)}return t}ss.top=3.8;for(let i of He)i.late=+!(i.kind==="cap"||i===Ve||/ruler|mouse|cable|^book$/.test(i.name));function vr(i,t,e,n,s){s.length=0;for(let r of He){if(r.late>fi.solid||r.ext&&(Ne(i-r.x)>r.ext[0]+n||Ne(t-r.y)>r.ext[1]+n||Ne(e-r.z)>r.ext[2]+n))continue;let o=i-r.x,a=t-r.y,c=e-r.z,l=n+r.reach;o*o+a*a+c*c<l*l&&s.push(r)}return s}var ep=(i,t)=>t<-3.4&&i.y>-1;function pi(i,t,e){let n=Le(i,t,e);for(let s of He){if(ep(s,t))continue;let r=i-s.x,o=t-s.y,a=e-s.z;Qf(r*r+o*o+a*a)-s.reach<n&&(n=Ze(n,_n(s,i,t,e)))}return n}function mi(i,t,e,n){let s=99;for(let r of i){if(ep(r,e))continue;let o=t-r.x,a=e-r.y,c=n-r.z;Qf(o*o+a*a+c*c)-r.reach<s&&(s=Ze(s,_n(r,t,e,n)))}return s}var xa=He.filter(i=>!i.free&&/monitor$|neck|speaker|books|lamp$|pot/.test(i.name)),Cu=()=>He.filter(i=>!i.free&&i!==An);function Iu(i,t,e=200){let n=e>-1&&i>Dt.x0&&i<Dt.x1&&t>Dt.z0&&t<Dt.z1?0:Xn,s=e<-1;for(let r of He){if(s&&r.y>-1)continue;let o=r.ext,a=Ze(e,r.y+(o?o[1]:r.reach));if(!(a<n||(o?Ne(i-r.x)>o[0]||Ne(t-r.z)>o[2]:Pe(i-r.x,t-r.z)>r.reach)))for(let c=a;c>n;){let l=_n(r,i,c,t);if(l<.004){n=c;break}c-=o&&r.kind==="box"?Qt(.02,l):.05}}return n}var en=matchMedia("(pointer:coarse)").matches,Pu={z:-58.6,y0:20,y1:252,x:[[-150,-72],[-59,19],[32,110]],bar:[39,46.4]},rs=new L(-.42,.7,-.6).normalize(),np=new ei(new Uint8Array([255]),1,1,Rs);np.needsUpdate=!0;var ip=new ei(new Uint8Array([255,255,255,255]),1,1);ip.needsUpdate=!0;var ni={uWh:{value:[0,1,2,3].map(()=>new le(0,50,0,1.35))},uBody:{value:new se},uAo:{value:np},uLamp:{value:new le(...xn.head,0)},uLampD:{value:new L(...xn.aim).sub(new L(...xn.head)).normalize()},uFloor:{value:ip},uEye:{value:new le(0,0,0,0)},uDesk:{value:new le(Dt.x0,Dt.z0,Dt.x1-Dt.x0,Dt.z1-Dt.z0)}},va=`
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`,$v=`
float slab(vec2 a,vec2 c,vec2 h,float s){vec2 d=smoothstep(-s,s,h-abs(a-c));return d.x*d.y;}
float sunIn(vec3 p){if(p.z<-58.6)return 1.;vec3 L=vec3(${rs.x},${rs.y},${rs.z});float t=(${Pu.z}-p.z)/L.z;vec2 w=p.xy+L.xy*t;float s=.18+t*.0055,o=0.;
o=slab(w,vec2(-111.,136.),vec2(39.,116.),s)+slab(w,vec2(-20.,136.),vec2(39.,116.),s)+slab(w,vec2(71.,136.),vec2(39.,116.),s)+slab(w,vec2(155.,28.),vec2(21.,98.),s)+slab(w,vec2(201.5,28.),vec2(21.,98.),s);float r=mod(w.x+20.+45.5,91.)-45.5;
o*=mix(smoothstep(1.5-s,1.5+s,abs(r))*smoothstep(1.4-s,1.4+s,abs(mod(w.y+3.2,46.4)-23.2)),1.,step(120.,w.x));
if(p.y<-3.1){float k=(-3.2-p.y)/L.y;vec2 q=p.xz+L.xz*k;o*=1.-slab(q,uDesk.xy+uDesk.zw*.5,uDesk.zw*.5,.12+k*.006);}return o;}
float cave(vec3 p){float h=max(.4,-3.2-p.y);vec2 a=p.xz-uDesk.xy,b=a-uDesk.zw;vec2 s=a/sqrt(a*a+h*h)-b/sqrt(b*b+h*h);return smoothstep(.06,.40,.25*s.x*s.y);}
float down(vec3 p){return smoothstep(-3.,-8.,p.y);}`;function Ge(i,t={}){let{clearcoat:e}=i,n=t.room?"1.":"down(vP)",s=e?new ea(i):new Ee(i),r=t.world!==!1;return+t.shade&&(t={...t,shade:"uShade",uniforms:{...t.uniforms,uShade:{value:+t.shade}}}),s.onBeforeCompile=o=>{Object.assign(o.uniforms,ni,t.uniforms||{}),t.vertex&&(o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+t.vertexPars).replace("#include <begin_vertex>",`#include <begin_vertex>
`+t.vertex)),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL,vP,vG;varying vec2 vT;`).replace("#include <project_vertex>",`#include <project_vertex>
vL=position;{vec4 lp=vec4(transformed,1.);vec3 ln=objectNormal;
#ifdef USE_INSTANCING
lp=instanceMatrix*lp;ln=mat3(instanceMatrix)*ln;
#endif
vP=(modelMatrix*lp).xyz;vG=mat3(modelMatrix)*ln;}vT=uv;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL,vP,vG;varying vec2 vT;uniform vec4 uWh[4],uDesk,uLamp,uEye;uniform sampler2D uFloor;uniform vec3 uLampD;uniform mat4 uBody;uniform sampler2D uAo;uniform float uShade;${va}${$v}
${t.pars||""}
float relief(vec3 q,vec3 w,vec2 t){return ${t.bump||"0."};}
float shade(vec3 p,vec3 n){float a=1.;
${r?`for(int i=0;i<4;i++){vec3 d=uWh[i].xyz-p;float l2=dot(d,d),r=uWh[i].w;a*=1.-.82*clamp(max(0.,dot(n,d)/sqrt(l2)+.25)*r*r/max(l2,r*r),0.,1.);}
vec3 q=(uBody*vec4(p,1.)).xyz;vec2 e=max(abs(q.xz)-vec2(5.2,1.9),0.);a*=1.-.72*exp(-dot(e,e)*.11)*max(0.,n.y*.7+.3)/(1.+max(0.,-q.y-3.2)*.35)*step(q.y,1.5);
if(p.y<.5&&p.y>-1.)a*=mix(1.,texture2D(uAo,(p.xz-uDesk.xy)/uDesk.zw).r,max(0.,n.y));if(p.y<-73.4&&p.z>-58.)a*=mix(1.,texture2D(uFloor,(p.xz-vec2(-160.,-58.))/vec2(400.,388.)).r,max(0.,n.y));a*=mix(mix(.5,1.,smoothstep(0.,1.3,${t.room?"p.y+74.":"p.y<-1.?p.y+74.:p.y"})),1.,abs(n.y));`:""}
${t.shade?`a*=${t.shade};`:""}return a;}`).replace("#include <color_fragment>",`#include <color_fragment>
float rough=roughness,coat=1.;{vec3 col=diffuseColor.rgb;vec3 q=vL,w=vP;vec2 t=vT;${t.color||""}
diffuseColor.rgb=col;}`).replace("#include <lights_fragment_begin>",Kv(n,r)).replace("#include <roughnessmap_fragment>","float roughnessFactor=rough;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat*=.62*coat;material.specularColor*=.3*coat;
#endif`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.bump?"{float h=relief(vL,vP,vT);vec3 dx=dFdx(vP),dy=dFdy(vP);vec3 gn=normalize(vG);float hx=relief(vL+dFdx(vL),vP+dx,vT+dFdx(vT))-h,hy=relief(vL+dFdy(vL),vP+dy,vT+dFdy(vT))-h;vec3 r1=cross(dy,gn),r2=cross(gn,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(hx*r1+hy*r2);vec3 wn=normalize(abs(det)*gn-gr);normal=normalize((viewMatrix*vec4(wn,0.)).xyz)*(gl_FrontFacing?1.:-1.);}":""}`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
float lit=dot(gl_FragColor.rgb,vec3(1.));if(!(lit<1e4))gl_FragColor.rgb=diffuseColor.rgb*.4;else if(lit>16.)gl_FragColor.rgb*=16./lit;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect/=1.+2.4*max(clearcoatSpecularIndirect.r,clearcoatSpecularIndirect.b); // the window shows in the lacquer without bleaching the colour under it
#endif
{float sh=shade(vP,normalize(vG)),dn=${n};if(dn>0.){vec3 gn=normalize(vG);float cv=cave(vP)*step(vP.y,-3.2);sh*=mix(1.,1.-cv*(${t.room?".81":".52"}+.10*gn.y),dn);reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(2.5));reflectedLight.indirectSpecular*=mix(1.,1.-.8*cv,dn);
vec3 G=vec3(${Jv})-vP;float g2=dot(G,G);reflectedLight.directDiffuse+=dn*cv*vec3(1.,.36,.08)*260.*max(0.,.35+.65*dot(gn,G)/sqrt(g2))*step(vP.x,64.3)/(g2+60.)*diffuseColor.rgb;}reflectedLight.indirectDiffuse*=sh;reflectedLight.indirectSpecular*=mix(sh,1.,.25);reflectedLight.directDiffuse*=mix(1.,sh,.35);
if(uLamp.w>.001){vec3 L=uLamp.xyz-vP;float d2=dot(L,L);L/=sqrt(d2);reflectedLight.directDiffuse+=uLamp.w*vec3(1.,.70,.40)*smoothstep(.70,.93,dot(-L,uLampD))*max(0.,dot(inverseTransformDirection(normal,viewMatrix),L))/d2*sh*diffuseColor.rgb;}
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=sh;
#endif
}`)},s.customProgramCacheKey=()=>[r,t.room,t.color,t.bump,t.shade,t.vertex,t.pars].join("|"),s.name=i.name||"",s}var Jv="57.,-50.,-26.",Kv=(i,t)=>Kt.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`$&float dn0=${i};if(dn0>0.){float si=sunIn(vP);${t?"if(vP.y<-73.4&&vP.z>-58.){vec2 fe=vP.xz-uEye.xy;si*=mix(1.,texture2D(uFloor,(vP.xz-vec2(-160.,-58.))/vec2(400.,388.)).g,smoothstep(300.,480.,dot(fe,fe)));}":""}directLight.color*=mix(1.,si,dn0);}`);function sp(i){let t=new Rl({canvas:i,antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:"high-performance"});return t.toneMapping=ui,t.outputColorSpace=Xi,t.shadowMap.enabled=!0,t.shadowMap.type=oa,t.info.autoReset=!1,t}var Qv=`
vec3 room(vec3 d){float a=atan(d.z,d.x),y=d.y;vec3 c=mix(vec3(.34,.24,.17),vec3(.60,.49,.38),smoothstep(-.12,.65,y));c=mix(c,vec3(.13,.085,.06),smoothstep(.03,-.3,y));
float w=smoothstep(.42,.24,abs(a+2.1))*smoothstep(.02,.16,y)*smoothstep(1.05,.8,y);float w2=smoothstep(.27,.13,abs(a+.62))*smoothstep(.01,.12,y)*smoothstep(.62,.46,y);
c+=vec3(3.6,2.9,2.15)*w+vec3(1.55,1.22,.86)*w2;
float s=smoothstep(.62,.42,abs(a-.55));c=mix(c,vec3(.22,.14,.09)+.10*sin(a*46.)*vec3(.9,.55,.35),s*smoothstep(.45,.33,y)*smoothstep(-.06,.03,y)*.8);
c+=vec3(2.2,1.25,.55)*smoothstep(.10,.035,length(vec2(a-1.25,(y-.2)*1.1)))+vec3(.5,.28,.12)*smoothstep(.5,.0,length(vec2(a-1.25,y-.2)));
float e=smoothstep(.95,.75,abs(a-2.55));float bk=floor((a-1.6)*29.);float ht=.10+.075*h21(vec2(bk,floor((y+.05)*4.6)));vec3 bc=mix(vec3(.30,.10,.05),vec3(.12,.20,.20),h21(vec2(bk,floor((y+.05)*4.6)+9.)))*(.35+.9*h21(vec2(bk,3.)));
c=mix(c,vec3(.17,.10,.062),e*smoothstep(-.09,-.06,y)*smoothstep(.62,.59,y));c=mix(c,bc,e*step(-.05,y)*smoothstep(.56,.54,y)*step(fract((y+.05)*4.6)*.217,ht)*smoothstep(.02,.1,fract((a-1.6)*29.)));
c+=vec3(2.6,1.5,.68)*smoothstep(.085,.04,length(vec2(a+1.12,y-.24)))+vec3(.42,.24,.11)*smoothstep(.6,.0,length(vec2(a+1.12,y-.24)));
float pl=length(vec2((a+2.95)*.9,y-.2));c=mix(c,vec3(.060,.075,.036)*(.5+1.5*fbm(vec2(a*16.,y*18.))),smoothstep(.09,-.05,pl-.10-.16*fbm(vec2(a*7.,y*8.))));return c;}`;function rp(i,t){let e=new sn({side:ze,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;"+va+Qv+"void main(){gl_FragColor=vec4(room(normalize(d)),1.);}"}),n=new Yi,s=new re(new Ss(300,32,20),e);n.add(s);let r=new re(new li(150,2,110),new Tn({color:new Zt(4.2,3.7,3)}));r.position.set(-30,190,-40),n.add(r);let o=new oo(t);i.environment=o.fromScene(n,.012,1,600).texture,o.dispose(),n.remove(r),s.renderOrder=-1,s.frustumCulled=!1,i.add(s),i.environmentIntensity=.62;let a=new ra(16769727,4.2),c=en?2048:3072;a.castShadow=!0,a.shadow.mapSize.set(c,c),Object.assign(a.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:110}),a.shadow.bias=-4e-4,a.shadow.normalBias=.03,a.shadow.radius=en?2:3.2,i.add(a,a.target),i.add(new ia(16773340,11040074,.55));let l=new L(0,1,0).cross(rs).normalize(),h=rs.clone().cross(l),u=new L,d=50/c;return{sun:a,dome:s,follow(f){u.copy(f),ni.uEye.value.set(f.x,f.z,0,0);let m=f.y<-1;if(m!==this.low){this.low=m;let p=a.shadow.camera;p.far=m?190:110,p.updateProjectionMatrix(),a.shadow.bias=m?-24e-5:-4e-4}let x=Math.round(u.dot(l)/d)*d-u.dot(l),g=Math.round(u.dot(h)/d)*d-u.dot(h);u.addScaledVector(l,x).addScaledVector(h,g),a.target.position.copy(u),a.position.copy(u).addScaledVector(rs,m?95:60),a.target.updateMatrixWorld(),a.updateMatrixWorld()}}}var Ol=class{constructor(){this.cam=new Es(-1,1,1,-1,0,1),this.scene=new Yi,this.u={t:{value:null},z:{value:null},px:{value:new dt},nf:{value:new dt(.6,700)},focus:{value:24},blur:{value:1},time:{value:0},gain:{value:.86},taps:{value:en?20:34}},this.taps=this.u.taps.value,this.mat=new sn({depthTest:!1,depthWrite:!1,uniforms:this.u,defines:{TAPS:en?20:34},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
varying vec2 v;uniform sampler2D t,z;uniform vec2 px,nf;uniform float focus,blur,time,gain,taps;
float dist(vec2 u){float d=texture2D(z,u).r;return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}
float coc(float d){float s=d-focus;return s>0.?blur*clamp((s-7.)/(d*.9+14.),0.,1.):blur*.8*clamp((-s-focus*.34)/(d+2.),0.,.7);}
void main(){float d=dist(v),c=coc(d);vec3 s=min(texture2D(t,v).rgb,vec3(12.));float w=1.;
float R=max(c,.35*blur*step(.001,blur))*.021;float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*.9;
if(blur>0.)for(int i=0;i<TAPS;i++){if(float(i)>=taps)break;float r=sqrt((float(i)+.5)/taps);a+=2.39996;vec2 u=v+vec2(cos(a),sin(a))*r*R*px;float e=dist(u),k=coc(e);if(e>d)k=min(k,c*1.15);float m=smoothstep(r*R-.0011,r*R+.0004,k*.021);s+=min(texture2D(t,u).rgb,vec3(12.))*m;w+=m;}
s/=w;s*=gain;
s=(s*(2.51*s+.03))/(s*(2.43*s+.59)+.14);s=clamp(s,0.,1.);
s=mix(vec3(dot(s,vec3(.3,.59,.11))),s,1.09);vec2 q=v-.5;s*=1.-dot(q,q)*.42;
s=mix(s*12.92,1.055*pow(s,vec3(1./2.4))-.055,step(.0031308,s));s+=(fract(sin(dot(gl_FragCoord.xy+time,vec2(41.7,289.1)))*45758.5)-.5)*.012;gl_FragColor=vec4(s,1.);}`}),this.scene.add(new re(new ke(2,2),this.mat)),this.rt=null}size(t,e,n){if(this.rt&&this.rt.width===t&&this.rt.height===e)return;this.rt&&(this.rt.depthTexture.dispose(),this.rt.dispose());let s=new tr(t,e,Ei);this.rt=new kn(t,e,{type:As,samples:n,depthTexture:s,minFilter:Be,magFilter:Be}),this.u.t.value=this.rt.texture,this.u.z.value=s,this.u.px.value.set(Math.min(1,e/t),Math.min(1,t/e))}render(t,e,n){this.u.nf.value.set(n.near,n.far),t.setRenderTarget(this.rt),t.render(e,n),t.setRenderTarget(null),t.render(this.scene,this.cam)}};function Lu(i,t,e,n){let s=new kn(t,e,{type:Gn,format:En,depthBuffer:!1,generateMipmaps:!0,minFilter:Ti,magFilter:Be,wrapS:Qs,wrapT:Qs}),r=new Yi,o=new sn({depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;"+va+n}),a=new re(new ke(2,2),o);return r.add(a),i.setRenderTarget(s),i.render(r,new Es(-1,1,1,-1,0,1)),i.setRenderTarget(null),o.dispose(),a.geometry.dispose(),s.texture.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),s.texture}var{cos:Ls,sin:ho,PI:dn,abs:op,sign:ap,min:hp,max:Du}=Math,cp=`
float tn(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 a=mod(i,per),b=mod(i+1.,per);return mix(mix(h21(a+.37),h21(vec2(b.x,a.y)+.37),f.x),mix(h21(vec2(a.x,b.y)+.37),h21(b+.37),f.x),f.y);}
void main(){vec2 p=v*vec2(63.,38.5);float B=3.,k=floor(v.y*B),y=fract(v.y*B),id=h21(vec2(k,7.3));
vec2 q=vec2(v.x,v.y);float wob=tn(q*vec2(5.,9.)+k*3.,vec2(5.,9.))*1.0+tn(q*vec2(11.,24.),vec2(11.,24.))*.34;
float c0=(y-.5+(id-.5)*.7)*12.8;float arch=c0*c0*.05+wob*1.5;float g=fract(arch*1.35+id*5.);float late=smoothstep(.35,.92,g)*smoothstep(1.,.95,g);
float fine=tn(q*vec2(34.,620.),vec2(34.,620.))*.6+tn(q*vec2(90.,1400.),vec2(90.,1400.))*.4;float broad=tn(q*vec2(4.,30.),vec2(4.,30.));
float pore=smoothstep(.70,.86,tn(q*vec2(74.,760.),vec2(74.,760.)))*(.35+.65*late);float fleck=smoothstep(.82,.95,tn(q*vec2(120.,130.),vec2(120.,130.)))*.25;
vec3 a=vec3(.41,.225,.122),b=vec3(.215,.105,.052);vec3 c=mix(a,b,late*.40+fine*.42+broad*.16);c*=.84+.32*id;c=mix(c,vec3(.10,.045,.02),pore*.62);c+=fleck*vec3(.05,.03,.012);
float e=min(y,1.-y)*12.83,gap=smoothstep(.035,.012,e);c*=1.-gap*.82;float h=.72-late*.12-fine*.10-pore*.35;h*=1.-gap;gl_FragColor=vec4(sqrt(c),h);}`,lp={bone:14866629,slate:3949386,orange:15229467};function Uu(i,t,e=40){let n=[],o=(u,d,f)=>{let m=[];for(let x=0;x<e;x++){let g=(x+.5)/e*dn*2,p=ap(Ls(g)),S=ap(ho(g)),b=(x+.5)%(e/4)/(e/4)*dn/2,_=Math.floor((x+.5)/(e/4)),T=[b,dn/2-b,b,dn/2-b][_];m.push([p*Du(0,u-.26+.26*Ls(T)+f),S*Du(0,d-.26+.26*ho(T)+f)])}return m},a=u=>{let d=hp(1,u/i.h);return[i.bx+(i.tx-i.bx)*d,i.bz+(i.tz-i.bz)*d]};for(let u of[0,.03,i.h*.35,i.h*.7])n.push(o(...a(u),u?0:-.03).map(([d,f])=>[d,u,f]));for(let u of[0,.5,1,dn/2])n.push(o(...a(i.h-.1),-.13*(1-Ls(u))).map(([d,f])=>[d,Ps(i,d,f)-.13*(1-ho(u)),f]));for(let u of[.86,.6,.3,0])n.push(o(...a(i.h),-.13).map(([d,f])=>[d*u,Ps(i,d*u,f*u),f*u]));let c=[],l=[];for(let u of n)for(let d of u)c.push(...d);for(let u=0;u<n.length-1;u++)for(let d=0;d<e;d++){let f=u*e+d,m=u*e+(d+1)%e,x=f+e,g=m+e;l.push(f,x,m,m,x,g)}if(t){let u=c.length/3,d=.16,f=[[.002,0],[i.h*.5,0],[i.h-.3,0]].map(([m])=>o(...a(m),-d).map(([x,g])=>[x,m,g]));f.push(f[2].map(([m,,x])=>[m*.02,i.h-.3,x*.02]));for(let m of[n[0],...f])for(let x of m)c.push(...x);for(let m=0;m<4;m++)for(let x=0;x<e;x++){let g=u+m*e+x,p=u+m*e+(x+1)%e,S=g+e,b=p+e;l.push(g,p,S,p,b,S)}}let h=new Me;return h.setAttribute("position",new xe(new Float32Array(c),3)),h.setIndex(l),h.computeVertexNormals(),t?dr([h,Ht(.28,1,20).translate(0,i.h-.62,0)]):h}var Bl=(i,t)=>{let e=0,n=4.4;if(Ci(ss.s,i,0,t)>0)return 0;for(let s=0;s<24;s++){let r=(e+n)/2;Ci(ss.s,i,r,t)<0?e=r:n=r}return e};function jv(){let e=[],n=[];for(let r=0;r<=30;r++)for(let o=0;o<72;o++){let a=o/72*dn*2,c=Math.pow(r/30,1.15)*dn/2,l=[Ls(a)*Ls(c)*5.9,ho(c)*3.7,ho(a)*Ls(c)*3.2],h=0,u=1.6;for(let d=0;d<22;d++){let f=(h+u)/2;Ci(ss.s,l[0]*f,l[1]*f,l[2]*f)<0?h=f:u=f}e.push(l[0]*h,l[1]*h,l[2]*h)}for(let r=0;r<30;r++)for(let o=0;o<72;o++){let a=r*72+o,c=r*72+(o+1)%72;n.push(a,a+72,c,c,a+72,c+72)}let s=new Me;return s.setAttribute("position",new xe(new Float32Array(e),3)),s.setIndex(n),s.computeVertexNormals(),s}function os(i,t){let e=t.m;return i.matrixAutoUpdate=!1,i.matrix.set(e[0],e[1],e[2],t.x,e[3],e[4],e[5],t.y,e[6],e[7],e[8],t.z,0,0,0,1),i.matrixWorldNeedsUpdate=!0,i}function Li(i,t,e,n=8){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new js(s);return r.colorSpace=mn,r.anisotropy=n,r}function up(i,t){let e=new ie,n=[];i.add(e);let s=(_,T,A)=>{let C=new re(_,T);return C.castShadow=C.receiveShadow=!0,A&&os(C,A),e.add(C),C},r={value:Lu(t,512,1024,cp)},o=Ge({roughness:.5,name:"desk"},{uniforms:{uWood:r},pars:"uniform sampler2D uWood;",bump:"texture2D(uWood,w.xz/vec2(63.,38.5)+.21).a*.016",color:"vec4 T=texture2D(uWood,w.xz/vec2(63.,38.5)+.21);col=T.rgb*T.rgb;float f=vn(w.xz*vec2(9.,150.)),g=vn(w.xz*vec2(2.6,34.)),po=smoothstep(.74,.9,vn(w.xz*vec2(5.5,66.)+3.));col*=(.84+.16*f+.16*g)*(1.-.34*po);rough=.62-.16*T.a+.08*f;"}),a=Dt.x1-Dt.x0,c=Dt.z1-Dt.z0,l=s(St(a,Dt.thick,c,.3,5),o);l.position.set((Dt.x0+Dt.x1)/2,-Dt.thick/2,(Dt.z0+Dt.z1)/2),l.castShadow=!1;let h={};for(let _ in lp)h[_]=Ge({color:lp[_],roughness:.56,name:"keycap"},{bump:"(vn(q.xz*95.+q.y*70.)*.6+vn(q.xy*140.+q.z*90.)*.4)*.0016",color:"rough=.52+.1*vn(q.xz*60.);"});for(let _ of He)_.kind==="cap"&&n.push([s(Uu(_.s,!0),h[_.s.col],_),_]);let u=Ge({color:2303530,roughness:.96,name:"mat"},{bump:"(sin(w.x*62.)*sin(w.z*62.)*.5+.5)*.006*smoothstep(-.4,.4,sin(w.x*31.)*sin(w.z*31.)+.6)",color:"float e=max(abs(w.x-58.5)-14.45,abs(w.z)-13.45);float st=smoothstep(.0,.05,e);float th=step(.35,fract((abs(abs(w.x-58.5)-15.)<.6?w.z:w.x)*5.5+e*1.2));col=mix(col*(.86+.28*vn(w.xz*24.)),mix(vec3(.05),vec3(.62,.19,.03),th),st);"}),d=He.find(_=>_.name==="mouse mat");s(St(tn.a*2,tn.h*2,tn.c*2,.12,5),u,d);let f=Ge({color:1776928,roughness:.42,name:"mouse"},{bump:"vn(q.xz*70.+q.y*50.)*.0011",color:"float s=smoothstep(1.02,.96,q.y)*smoothstep(-4.4,-3.9,-abs(q.x+.4));float g=step(.5,fract((q.x+q.y*.7)*3.2));col=mix(col,vec3(.028)+.02*g,s);rough=mix(.40,.8,s);"}),m=Ge({color:526602,roughness:.7,name:"mouse seams"}),x=Ge({color:15229467,roughness:.4,name:"mouse accent"});s(jv(),f,ss);{let _=new rn,T=(y,I,D=0)=>[y,Bl(y,I)+D,I],A=(y,I=.035,D=m)=>_.add(D,Ji(y,I,6,3)),C=(y,I)=>Array.from({length:I},(D,O)=>y(O/(I-1)));A(C(y=>T(5.55-y*1.55,0),7)),A(C(y=>T(2.05-y*1.75,0),7)),A(C(y=>T(.3-.35*Ls(y*dn*2-dn)*.5,-2.62+y*5.24),19)),_.add(m,St(2.1,.5,.78,.2),3,Bl(3,0)-.16,0),_.add(x,St(.5,.05,.26,.02),1.25,Bl(1.25,0)+0,0,0,0,-.1);let w=Bl(3,0)-.42;_.add(m,Ht(.86,.5,40),3,w,0,dn/2);for(let y=0;y<30;y++){let I=y/30*dn*2;_.add(f,St(.1,.09,.46,.03,1),3+Ls(I)*.87,w+ho(I)*.87,0,0,0,I)}for(let[y,I]of[[.9,1.5],[-.95,1.6]]){let D=C(O=>{let N=y-I/2+O*I,B=3.3;for(;Ci(ss.s,N,1.72,B)>0;)B-=.02;return[N,1.72,B-.03]},6);_.add(m,Ji(D,.17,10,3))}_.add(m,Ht(.3,.9,16,.24),5.75,.72,0,0,0,-dn/2);let v=new ie;os(v,ss),_.build(v),e.add(v)}let g=Ge({color:2369323,roughness:.8,name:"cable"},{bump:"(sin(t.x*900.+t.y*25.13)*sin(t.x*900.-t.y*25.13))*.008",color:"float k=sin(t.x*900.+t.y*25.13)*sin(t.x*900.-t.y*25.13);col*=.75+.6*k;col=mix(col,vec3(.62,.2,.04),step(.86,sin(t.x*450.+t.y*12.566))*.75);"});s(Ji(wu,co,14,2),g);let p=Ge({color:2050636,roughness:.85,name:"book"},{bump:"(sin(w.x*88.)*.5+sin(w.z*88.+w.y*60.)*.5)*.0022+vn(w.xz*30.)*.002",color:"col*=.84+.3*vn(w.xz*40.+w.y*31.);"}),S=Ge({color:15326400,roughness:.95,name:"pages"},{bump:"sin(w.y*170.)*.0015",color:"col*=.74+.3*vn(vec2(w.y*60.,(w.x+w.z)*.25));"});{let _=new rn,{a:T,c:A,h:C}=Ve;_.add(p,St(T*2,.26,A*2,.1),0,C-.13,0).add(p,St(T*2,.26,A*2,.1),0,.13,0).add(p,St(T*2,C,.4,.14),0,C/2,A-.2).add(S,St(T*2-.5,C-.5,A*2-.6,.02,1),0,C/2,-.05);let w=new ie;w.position.set(Ve.x,0,Ve.z),_.build(w),e.add(w)}let b=_=>Li(2048,332,(T,A,C)=>{T.fillStyle=_?"#b9bcbd":"#d8a45f",T.fillRect(0,0,A,C);for(let v=0;v<900;v++)T.fillStyle=_?`rgba(${v%2?255:60},${v%2?255:60},60,.045)`:`rgba(96,48,12,${.03+v%5*.016})`,T.fillRect(v*733%A,v*97.3%C,150+v*37%600,_?1:1+v%3);T.fillStyle=_?"#1b1d1f":"#3b1d0a",T.textAlign="center",T.font="600 44px system-ui,sans-serif";let w=A/20;for(let v=1;v<200;v++){let y=v%10?v%5?34:50:72;T.fillRect(v*w/10-1.5,0,v%10?2.4:3.6,y),v%10===0&&(T.fillText(v/10,v*w/10,118),T.fillRect(v*w/10-1.5,C-26,3,26))}T.font="500 28px system-ui,sans-serif",T.fillText(_?"STAINLESS  20 cm":"BEECH  20 cm",A*.86,C-60)});for(let _ of He)if(/ruler/.test(_.name)){let T=/steel/.test(_.name),A=St(_.s.a*2,_.s.b*2,_.s.c*2,.05),C=A.attributes.position,w=A.attributes.uv;for(let y=0;y<C.count;y++)w.setXY(y,.5-C.getX(y)/(_.s.a*2),.5+C.getZ(y)/(_.s.c*2));let v=Ge({map:b(T),roughness:T?.34:.55,metalness:T?.85:0,name:_.name},{bump:T?"vn(q.xz*vec2(4.,160.))*.0012":"vn(q.xz*vec2(7.,90.))*.003"});s(A,v,_)}return{root:e,add:s,moving:n,pbt:h,uWood:r,follow(){for(let[_,T]of n)os(_,T)},refine(_){if(_===0){let T=r.value;r.value=Lu(t,en?1024:2048,2048,cp),T.dispose()}if(_===1)return(async()=>{let T=Cu(),A=.36,C=Math.ceil(a/A),w=Math.ceil(c/A),v=new Uint8Array(C*w);for(let I=0;I<w;I++){I%40===39&&await new Promise(D=>setTimeout(D,12));for(let D=0;D<C;D++){let O=Dt.x0+(D+.5)*a/C,N=Dt.z0+(I+.5)*c/w,B=1;if(mi(T,O,1.4,N)<1.38){let $=op(O-tn.x)<tn.a-.1&&op(N-tn.z)<tn.c-.1,H=$?tn.h:0;for(let[st,lt]of[[.35,.62],[.9,.42],[2,.26]])B*=1-lt*Du(0,hp(1,1-mi(T,O,H+st,N)/st))}v[I*C+D]=B*255}}let y=new ei(v,C,w,Rs);y.minFilter=y.magFilter=Be,y.unpackAlignment=1,y.needsUpdate=!0,ni.uAo.value=y})();if(_===2){for(let C of He)if(C.kind==="cap"&&C.s.key){let w=C.s,v=w.key,y=v.length>1,I=w.col!=="bone",D=Li(256,256,(F,$)=>{F.fillStyle=I?"#f6ead6":"#33302b",F.textBaseline="middle",F.font=y?"600 74px system-ui,sans-serif":"700 132px system-ui,sans-serif",F.textAlign="center",F.fillText(v,$/2,$/2+6)}),O=new ke(1.15,1.15,8,8).rotateX(-dn/2),N=O.attributes.position;O.rotateY(-dn/2);for(let F=0;F<N.count;F++)N.setY(F,Ps(w,N.getX(F),N.getZ(F))+.004);let B=new re(O,new Ee({map:D,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));B.receiveShadow=!0,os(B,C),e.add(B),n.push([B,C])}let T=Li(1024,512,(C,w,v)=>{C.strokeStyle=C.fillStyle="#e8b25c",C.lineWidth=5,C.strokeRect(28,28,w-56,v-56),C.textAlign="center",C.font="700 92px Georgia,serif",C.fillText("SMALL MACHINES",w/2,236),C.font="400 44px Georgia,serif",C.fillText("a workshop companion",w/2,316)}),A=new re(new ke(15,7.5).rotateX(-dn/2).rotateY(dn/2),new Ee({map:T,transparent:!0,roughness:.42,metalness:.3,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));A.position.set(Ve.x-1,Ve.h+.006,Ve.z),A.receiveShadow=!0,e.add(A)}}}}var{PI:$e,sin:gi,cos:xi,abs:gp,hypot:kl,atan2:ty,max:dp,min:fp}=Math,Nt=$e/2;function ey(){let i="(1.-.62*smoothstep(3.25,1.5,abs(vL.z))*smoothstep(6.6,5.2,vL.y))",t=(n,s,r,o=0,a={},c={})=>Ge({name:n,color:s,roughness:r,metalness:o,...c},{world:!1,...a});return{paint:t("paint",15750668,.38,0,{shade:i,color:"rough=.36+.07*vn(q.xy*40.+q.z*13.);"+"col*=.97+.06*h21(floor((q.xy+q.zz)*260.));"},{clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.1}),black:t("black plastic",1513498,.72,0,{shade:i,bump:"vn(q.xz*52.+q.y*47.)*.0024"}),gloss:t("gloss black",789774,.22,0,{shade:i}),frame:t("frame",1842463,.45,.55,{shade:i}),steel:t("steel",11843514,.32,1,{shade:".8"}),dark:t("dark steel",5593180,.42,1,{shade:".75"}),gold:t("shaft",14267242,.22,1,{shade:".85"}),housing:t("axle",2105892,.5,.35,{shade:".72",bump:"vn(q.xz*40.+q.y*31.)*.002"}),orange:t("orange metal",15358480,.34,.35,{shade:".85"}),rubber:t("hose",1052946,.85,0,{shade:".7"}),seat:t("seat",1776413,.88,0,{shade:".8",bump:"sin(q.z*30.)*.006"}),trim:t("trim",2763565,.8,0,{shade:".75"}),glass:Object.assign(new Ee({name:"glass",color:2896689,roughness:.04,metalness:0,transparent:!0,opacity:.27,envMapIntensity:1.5,depthWrite:!1})),lens:Object.assign(new Ee({name:"lens",color:16777215,roughness:.03,transparent:!0,opacity:.2,envMapIntensity:1.8,depthWrite:!1})),head:new Ee({name:"headlamp",color:14673128,roughness:.18,metalness:.6,emissive:16771528,emissiveIntensity:0}),pod:new Ee({name:"roof lamps",color:14212576,roughness:.2,metalness:.5,emissive:16773852,emissiveIntensity:0}),tail:new Ee({name:"tail lamp",color:10293770,roughness:.25,emissive:16718344,emissiveIntensity:.05}),amber:new Ee({name:"indicator",color:14711312,roughness:.25,emissive:16747024,emissiveIntensity:.05}),back:new Ee({name:"reverse lamp",color:15132386,roughness:.25,emissive:16777215,emissiveIntensity:0})}}var Rn=(i=.075,t=.07)=>dr([Ht(i*1.45,t*.35,14),Ht(i,t,6).translate(0,t*.5,0)]);function ny(i){let e=[Wn([[1.42,-.8],[1.5,-.93],[1.78,-1],[2.12,-.985],[2.32,-.93],[2.43,-.8],[2.47,-.42],[2.475,0],[2.47,.42],[2.43,.8],[2.32,.93],[2.12,.985],[1.78,1],[1.5,.93],[1.42,.8]],en?60:84).rotateX(Nt)],n=26,s=(c,l,h,u,d,f,m,x=0)=>{let g=St(c,l,h,.045);g.rotateY(m),g.rotateX(x),g.translate(0,u,d),g.rotateZ(f),e.push(g)};for(let c=0;c<n;c++){let l=c/n*$e*2,h=$e/n;s(.4,.22,.46,2.505,-.23,l,.42),s(.4,.22,.46,2.505,.23,l+h,.42);for(let u of[-1,1]){let d=l+(u>0?0:h),f=c%2;s(.36,.24,f?.5:.4,2.43,u*(f?.76:.7),d+h*.55,-.25*u,u*.3),s(.3,f?.46:.3,.13,f?2.17:2.22,u*.965,d+h*.55,0,u*-.14)}}for(let c of[-1,1]){let l=new hi(1.74,.025,6,60);l.translate(0,0,c*1),e.push(l)}let r=dr(e),o=new rn;o.add(i.gloss,Wn([[1.36,-.88],[1.46,-.84],[1.46,-.76],[1.33,-.66],[1.27,-.2],[1.27,.42],[1.36,.72],[1.42,.8]].reverse(),40).rotateX(Nt)),o.add(i.gloss,Wn([[1.36,-.88],[1.46,-.84],[1.46,-.76],[1.33,-.66],[1.27,-.2],[1.27,.42],[1.36,.72],[1.42,.8]].map(([c,l])=>[c-.03,l]),40).rotateX(Nt));let a=[];for(let c=0;c<6;c++){let l=c/6*$e*2+$e/6,h=(u,d)=>[xi(l+d)*u,gi(l+d)*u];a.push([h(.62,-.24),h(.62,.24),h(.9,.36),h(1.17,.36),h(1.21,0),h(1.17,-.36),h(.9,-.36)])}o.add(i.gloss,Fe(Ki(1.33,48),.2,.05,a),0,0,.42);for(let c=0;c<6;c++){let l=c/6*$e*2;o.add(i.dark,St(.62,.05,.1,.02),xi(l)*.86,gi(l)*.86,.535,0,0,l)}o.add(i.steel,Wn([[1.3,.76],[1.3,.86],[1.34,.9],[1.6,.9],[1.64,.86],[1.64,.8],[1.5,.76]].reverse(),56).rotateX(Nt));for(let c=0;c<16;c++){let l=(c+.5)/16*$e*2;o.add(i.dark,Rn(.055,.07).rotateX(Nt),xi(l)*1.47,gi(l)*1.47,.9)}o.add(i.orange,Wn([[.001,.62],[.22,.62],[.3,.58],[.34,.48],[.38,.4]].reverse(),24).rotateX(Nt)),o.add(i.dark,Ht(.17,.16,6).rotateX(Nt),0,0,.66),o.add(i.steel,Ht(.07,.24,10).rotateX(Nt),0,0,.7);for(let c=0;c<6;c++){let l=c/6*$e*2+$e/6;o.add(i.dark,Rn(.05,.06).rotateX(Nt),xi(l)*.47,gi(l)*.47,.52)}return o.add(i.dark,Fe(Ki(1,40),.05,.01,[Ki(.42,20),...Array.from({length:12},(c,l)=>Ki(.055,8).map(([h,u])=>[h+xi(l/12*$e*2)*.72,u+gi(l/12*$e*2)*.72]))]),0,0,-.25),{tyre:r,rim:o}}var ba=class{constructor(t,e){this.phys=e;let n=this.G=e.G,s=this.m=this.materials();this.root=new ie,t.add(this.root),this.lit=!1,this.glow=0,this.chassis=new ie,this.body=new ie,this.body.position.set(-n.cg[0],-n.cg[1],-n.cg[2]),this.chassis.add(this.body),this.root.add(this.chassis),this.buildBody(s),this.buildFrame(s),this.buildAxles(s),this.buildWheels(s),this.buildLinks(s),this.buildLights(s),this.sync(0)}materials(){return ey()}wheelParts(t){return ny(t)}get lamps(){return{flares:[[7.98,5.74,2.12,3.6],[8.7,5.18,1.5,2]],at:[8.4,5.7,2.1],to:[36,.5,4.2]}}buildBody(t){let e=new rn,n=t.paint,s=t.black,r=6.74,o=h=>[[2.4,4.5],[2.78,5.22],[3.86,6.02],[6.74,6.02],[7.62,5.22]].map(([u,d])=>[u*h,d]),a=[[7.76,5.22],[7.74,6.1],[7.5,6.44],[2.4,6.72],...o(1)],c=[[-1.9,r],[-1.9,3.95],[-2.18,3.95],...o(-1).slice(1),[-7.72,5.22],[-7.74,6.5],[-7.5,6.72]],l=[[2.3,6.7],[2.3,4.34],[2.08,3.95],[-1.7,3.95],[-1.8,4.05],[-1.8,r]];e.pair(h=>{for(let[f,m]of[[a,3.12],[l,3.14],[c,3.12]])e.add(n,Fe(f,.2,.055),0,0,h*m);e.add(s,St(4.9,2.4,.1,.02,1),.15,5.4,h*2.98),e.add(n,Fe([[2,4.5],[1.7,4.36],[-1.4,4.36],[-1.55,4.5],[-1.55,5.5],[1.6,5.5]],.07,.03),0,.12,h*3.235);for(let f of[1,-1]){let m=[[2.16,3.98],[2.62,5.3],[3.8,6.16],[6.8,6.16],[7.8,5.26]],x=[[7.98,5.5],[6.94,6.44],[3.68,6.44],[2.36,5.5],[1.92,4]],g=[...m,...x].map(([p,S])=>[p*f,S]);f<0&&g.reverse(),e.add(s,Fe(g,1.02,.09),0,0,h*3.66);for(let[p,S]of[[2.42,5],[3.2,5.95],[4.5,6.3],[6.1,6.3],[7.3,5.88]])e.add(t.dark,Rn(.05,.05).rotateX(h*Nt),p*f,S,h*4.17)}let u=.2,d=Fe([[2.28,0],[1.42,2.28],[-1.72,2.34],[-1.8,0]],.18,.05,[[[1.84,.24],[1.18,2],[.02,2.04],[.02,.22]],[[-.2,.22],[-.2,2.04],[-1.42,2.06],[-1.5,.22]]]);e.add(n,d,0,r-.02,h*3.1,-h*u),e.add(t.glass,Fe([[1.9,.18],[1.2,2.06],[-1.5,2.1],[-1.56,.18]],.04,0),0,r-.02,h*3.07,-h*u),e.add(s,St(4,.07,.07,.025),.2,r+.02,h*3.2)}),e.add(n,pa(St(5.02,.36,5.86,.14,7),(h,u)=>.13*(1-(u/2.95)**2)+.03*(1-(h/2.5)**2)),4.93,6.5,0,0,0,-.056),e.add(n,pa(St(3.9,.3,2.7,.13,5),(h,u)=>.05*(1-(u/1.35)**2)),4.6,6.74,0,0,0,-.066),e.add(s,St(1.5,.08,1.7,.03),4.9,6.92,0,0,0,-.066);for(let h=0;h<6;h++)e.add(t.gloss,St(.1,.09,1.5,.03,1),4.33+h*.23,6.985-(h-2.5)*.015,0,0,0,.5);e.add(s,St(.55,.2,5.7,.08),2.28,6.72,0),e.add(n,pa(St(3.42,.3,5.12,.13,7),(h,u)=>.1*(1-(u/2.56)**2)+.04*(1-(h/1.7)**2)),-.16,9.1,0);{let h=kl(.9,2.3),u=ty(.9,2.3),d=3,f=2.58,m=[[-d,0],[d,0],[f,h],[-f,h]],x=[[-d+.34,.26],[d-.34,.26],[f-.27,h-.3],[-f+.27,h-.3]],g=(p,S)=>p.rotateY(Nt).translate(S,0,0).rotateZ(u).translate(2.3,r,0);e.add(n,g(Fe(m,.18,.05,[x]),0)),e.add(t.glass,g(Fe(x.map(([p,S])=>[p*1.02,S]),.04,0),-.02)),e.add(t.gloss,g(Fe(x,.05,.01,[x.map(([p,S])=>[p*.955,h/2+(S-h/2)*.9])]),.06))}{let h=[[-3,3.98],[3,3.98],[3,r],[2.58,9.02],[-2.58,9.02],[-3,r]],u=[[-2.3,7],[2.3,7],[2.1,8.6],[-2.1,8.6]];e.add(n,Fe(h,.16,.05,[u]).rotateY(Nt),-1.8,0,0),e.add(t.glass,Fe(u.map(([d,f])=>[d*1.03,f]),.03,0).rotateY(Nt),-1.8,0,0)}e.add(s,St(.3,1.24,5.9,.1),7.52,5.72,0),e.add(n,Fe([[-2.96,6.36],[-2.96,5.2],[-2.6,5.08],[2.6,5.08],[2.96,5.2],[2.96,6.36]],.16,.05,[[[-1.38,5.32],[1.38,5.32],[1.38,6.14],[-1.38,6.14]],Ki(.56,28).map(([h,u])=>[h+2.12,u+5.74]),Ki(.56,28).map(([h,u])=>[h-2.12,u+5.74])]).rotateY(Nt),7.72,0,0);for(let h=0;h<9;h++)e.add(t.gloss,St(.12,.84,.12,.04),7.7,5.73,(h-4)*.31);e.add(t.orange,St(.06,.16,1.1,.03),7.8,5.73,0),e.pair(h=>{let u=h*2.12,d=5.74;e.add(t.gloss,Wn([[.42,-.12],[.56,.02],[.6,.1],[.53,.12],[.49,.05]],32).rotateZ(-Nt),7.76,d,u),e.add(t.head,Wn([[.001,-.2],[.16,-.18],[.36,-.08],[.49,.04]],32).rotateZ(-Nt),7.76,d,u),e.add(t.head,Ht(.1,.16,14).rotateZ(Nt),7.68,d,u),e.add(t.lens,Wn([[.5,.05],[.38,.12],[.2,.16],[.001,.175]],32).rotateZ(-Nt),7.76,d,u),e.add(t.amber,St(.12,.2,.42,.05),7.76,5.23,h*2.62)}),e.add(s,St(5.7,.16,4.6,.05),-4.75,5.98,0),e.pair(h=>e.add(s,St(5.6,.2,.34,.08),-4.75,6.72,h*3.02)),e.add(n,St(.2,1.5,5.3,.07),-7.66,5.96,0),e.add(n,St(.1,.72,3.9,.04),-7.77,5.98,0),e.add(s,St(.1,.2,.9,.05),-7.8,6.5,0),e.pair(h=>{e.add(s,St(.26,1.02,.5,.07),-7.68,6.02,h*2.92),e.add(t.tail,St(.12,.48,.34,.05),-7.83,6.2,h*2.92),e.add(t.back,St(.12,.22,.34,.05),-7.83,5.76,h*2.92)}),e.build(this.body)}buildFrame(t){let e=this.G,n=new rn,s=t.frame,r=t.black;n.add(r,St(4.1,.24,5.6,.06),.1,4.78,0),n.add(r,St(4.6,.2,2,.06),-2.3,4.78,0),n.add(r,St(4.8,.9,1.9,.1),4.95,5.85,0),n.pair(o=>{n.add(s,St(15.2,.5,.25,.05),.15,4.38,o*1.06),n.add(r,Ji([[2.35,4.1,o*2.6],[2.15,3.78,o*3.3],[1.5,3.72,o*3.42],[-1.4,3.72,o*3.42],[-1.95,3.78,o*3.3],[-2.15,4.1,o*2.6]],.17,10,5));for(let a of[1.3,0,-1.3])n.add(s,Il([a,3.75,o*3.3],[a,4.3,o*1.2],.11));for(let a of[1,-1])n.add(s,Fe([[4,4.2],[4.75,4.2],[4.66,5.95],[4.06,5.95]].map(([c,l])=>[c*a,l]).sort((c,l)=>0),.12,.03,[Ki(.12,10).map(([c,l])=>[4.36*a+c,4.85+l])]),0,0,o*1.04),n.add(t.dark,Ht(.09,.42,12).rotateX(Nt),e.shock[1][0]*a,e.shock[1][1],o*1.26),n.add(s,Fe([[.35,4.3],[1.75,4.3],[1.6,3.8],[1,2.88],[.5,2.88]].map(([c,l])=>[c*a,l]),.12,.03),0,0,o*.72),n.add(t.dark,Rn(.08,.08).rotateX(o*Nt),.75*a,3.05,o*.98),n.add(t.dark,Rn(.08,.08).rotateX(o*Nt),1.35*a,4.02,o*1.3)});for(let o of[7,2,-2.9,-7])n.add(s,Ht(.15,2.3,10).rotateX(Nt),o,4.38,0);n.add(t.housing,St(2.2,1.05,1.24,.16),0,3.62,0),n.add(t.dark,Ht(.34,2.9,18).rotateZ(Nt),0,3.55,0),n.add(t.steel,St(2.9,.09,1.7,.04),0,3.05,0),n.pair(o=>{for(let a of[-.58,.58])n.add(t.steel,St(.9,.09,.54,.04),o*1.8,3.16,a,0,0,o*.26)});for(let o of[-1.1,1.1])for(let a of[-.6,.6])n.add(t.dark,Rn(.06,.05).rotateX($e),o,3.01,a);n.add(t.steel,Ht(.46,1.5,24).rotateZ(Nt),3.06,4.86,0),n.add(t.dark,Ht(.48,.2,24).rotateZ(Nt),3.78,4.86,0);for(let o=0;o<8;o++)n.add(t.orange,Ht(.53,.06,24).rotateZ(Nt),2.44+o*.16,4.86,0);n.add(s,Fe([[-2.3,0],[-1.5,.62],[1.5,.62],[2.3,0],[2.3,-.42],[-2.3,-.42]].map(([o,a])=>[o,a]),.78,.08).rotateX(Nt).rotateY(Nt),8.12,4.55,0),n.add(s,St(1,.12,2.4,.04),8,4.98,0),n.pair(o=>{n.add(s,St(.8,.5,.16,.04),8,5.2,o*1),n.add(t.orange,new hi(.2,.065,8,16,$e*1.35).rotateZ(-$e*.67).rotateX(Nt),8.86,4.45,o*1.75),n.add(s,St(.3,.36,.1,.03),8.7,4.45,o*1.75),n.add(t.dark,Ht(.06,.5,10),8.74,4.45,o*1.75),n.add(r,St(.34,.42,.62,.08),8.35,5.18,o*1.5),n.add(t.pod,St(.06,.28,.46,.02),8.53,5.18,o*1.5),n.add(t.lens,St(.03,.34,.52,.01,1),8.57,5.18,o*1.5)}),n.add(t.dark,Ht(.23,1.7,20).rotateX(Nt),8,5.24,0);for(let o=0;o<13;o++)n.add(t.orange,new hi(.255,.052,6,20),8,5.24,-.62+o*.103);n.add(t.steel,St(.1,.32,.9,.04),8.64,4.62,0),n.add(t.gloss,St(.06,.12,.62,.05),8.7,4.62,0),n.add(t.orange,Ji([[8.08,5.52,.1],[8.5,5.3,.1],[8.8,5,.09],[8.8,4.5,.08]],.045,6,5)),n.add(t.dark,new hi(.13,.05,8,14,$e*1.5).rotateY(.3),8.8,4.4,.08),n.add(t.steel,St(1,.08,2.4,.03),7.85,3.92,0,0,0,.52),n.add(s,Fe([[-2.7,0],[-2.4,.42],[2.4,.42],[2.7,0],[2.7,-.3],[-2.7,-.3]],.62,.07).rotateX(Nt).rotateY(-Nt),-7.86,4.56,0),n.add(t.dark,St(.5,.26,.3,.05),-8.05,4.3,0),n.add(t.steel,Ht(.1,.4,10),-8.12,4.5,0),n.build(this.body)}buildAxles(t){let e=this.G;this.axles=[0,1].map(s=>{let r=new ie,o=new rn,a=s?-1:1,c=t.housing;this.root.add(r),o.add(c,Ht(.28,4.5,18).rotateX(Nt)),o.add(c,Wn([[.3,-.75],[.52,-.62],[.74,-.3],[.78,0],[.74,.3],[.52,.62],[.3,.75]],26).rotateX(Nt),0,0,0),o.add(c,Wn([[.5,0],[.42,.45],[.26,.62],[.26,.86]],20).rotateZ(a*Nt),-a*.3,.1,0),o.add(t.dark,Ht(.17,.2,14).rotateZ(Nt),-a*1.2,.1,0),o.add(t.orange,Wn([[.001,.86],[.3,.84],[.5,.74],[.58,.6],[.64,.58],[.64,.5]].reverse(),28).rotateZ(-a*Nt));for(let l=0;l<8;l++){let h=l/8*$e*2;o.add(t.dark,Rn(.045,.05).rotateZ(-a*Nt),a*.59,xi(h)*.61,gi(h)*.61)}return o.add(c,Fe([[-.95,.2],[-.55,.98],[.55,.98],[.95,.2],[.7,.2],[.42,.74],[-.42,.74],[-.7,.2]],.34,.04).rotateY(Nt),-a*.2,0,0),o.pair(l=>{o.add(t.dark,Ht(.075,.42,10).rotateX(Nt),-a*.35,.92,l*.4),o.add(c,Fe([[-.75,-.2],[-.75,-.55],[-.35,-.55],[.1,-.2],[.1,.1],[-.3,.1]].map(([h,u])=>[h*a,u]),.1,.02),0,0,l*1.32),o.add(t.dark,Ht(.07,.46,10).rotateX(Nt),-a*.55,-.38,l*1.45),o.add(c,St(.4,.5,.14,.05),-a*.24,.1,l*1.68),o.add(t.dark,Ht(.07,.36,10).rotateX(Nt),-a*.3,.12,l*1.86),s?o.add(c,Ht(.42,.24,20).rotateX(Nt),0,0,l*2.26).add(t.orange,St(.5,.36,.2,.07),.62,.55,l*2.62*1):o.add(c,St(.62,.2,.5,.07),0,.5,l*2.3).add(c,St(.62,.2,.5,.07),0,-.5,l*2.3).add(c,St(.5,1,.2,.07),0,0,l*2.06).add(t.dark,Rn(.1,.1),0,.6,l*2.42).add(t.dark,Rn(.1,.1).rotateX($e),0,-.6,l*2.42)}),s||(o.add(t.black,St(.95,.86,1.7,.08),.55,1,-.62),o.add(t.steel,St(.7,.06,1.2,.02),.55,1.46,-.62),o.add(c,St(.2,.7,2,.04),.15,.7,-.62),o.add(t.steel,Ht(.12,.2,12).rotateZ(Nt),1.08,1,-.1)),o.build(r),r}),this.knuckles=[-1,1].map(s=>{let r=new ie,o=new rn;return o.add(t.orange,St(.5,.72,.28,.08)),o.add(t.dark,Ht(.2,.7,14).rotateX(Nt),0,0,s*.25),o.add(t.orange,Il([.1,0,0],[e.armX,0,-s*e.armIn],.11,10)),o.add(t.dark,Rn(.08,.1),e.armX,.1,-s*e.armIn),s>0&&o.add(t.dark,Ht(.055,.4,10),e.armX,.3,-s*e.armIn),o.add(t.orange,St(.36,.5,.24,.07),-.68,.42,s*.42),r.position.z=s*e.pinZ,o.build(r),this.axles[0].add(r),r});let n=(s,r)=>{let o=new ie,a=new rn;a.add(r,Ht(s,1,10),0,.5,0);let[c]=a.build(o);o.userData.rod=c,a.add(t.dark,Ht(s*1.7,s*2.2,14).rotateX(Nt));let[l]=a.build(o),h=l.clone();return o.add(h),o.userData.end=h,o};this.tie=n(.08,t.steel),this.drag=n(.075,t.steel),this.axles[0].add(this.tie,this.drag),this.horn=new ie;{let s=new rn;s.add(t.orange,St(.1,.72,.2,.04),0,-.27,0),s.add(t.dark,Rn(.06,.06).rotateZ(-Nt),.05,0,0),s.build(this.horn),this.horn.position.set(1.2,1,-.1),this.axles[0].add(this.horn)}}buildWheels(t){let{tyre:e,rim:n}=this.wheelParts(t),s=this.G,r=s.R/2.62,o=u=>(u*r).toFixed(3),a=new ie;n.build(a),this.tyreGeo=e,this.rimProto=a;let c=u=>Ge({name:"tyre",color:2105377,roughness:.88},{world:!1,shade:`(.62+.38*smoothstep(${o(1.7)},${o(2.6)},length(vL.xy)))`,bump:"vn(q.xy*46.+q.z*39.)*.003",color:`float r=length(q.xy);col*=.8+.35*vn(q.xy*9.+q.z*7.);col=mix(col,col*1.35+vec3(.012,.009,.006),smoothstep(${o(2.5)},${o(2.62)},r)*.7);`,...u}),l="uniform vec4 uFn[2];uniform vec3 uFc[2];",h=`{vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz,o=vec3(0.);float R=length(position.xy);for(int i=0;i<2;i++){if(uFn[i].w<.5)continue;vec3 e=wp-uFc[i];float d=dot(e,uFn[i].xyz);vec3 l=e-uFn[i].xyz*d;float f=smoothstep(${o(1.75)},${o(.95)},length(l));o+=uFn[i].xyz*min(max(0.,.012-d),.26)*f;transformed.z+=sign(position.z)*.09*f*smoothstep(1.1,.1,d)*smoothstep(${o(1.5)},${o(1.9)},R)*smoothstep(${o(2.5)},${o(2.2)},R);}transformed+=transpose(mat3(modelMatrix))*o*smoothstep(${o(1.6)},${o(2.3)},R);}`;this.wheels=this.phys.wheels.map(u=>{let d={uFn:{value:[new le,new le]},uFc:{value:[new L,new L]}},f=new ie,m=new ie,x=new re(e,c({uniforms:d,vertexPars:l,vertex:h}));x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,m.add(x,a.clone()),f.add(m),u.side<0&&(f.rotation.y=$e);let g=new ie;return g.add(f),this.knuckles?u.end?(g.position.z=u.side*s.wheelZ,this.axles[1].add(g)):(g.position.z=u.side*(s.wheelZ-s.pinZ),this.knuckles[u.side<0?0:1].add(g)):this.axles[u.i].add(g),{u:d,spin:m,w:u,t:x}}),this.extras(e,a,c)}extras(t,e,n){this.spare=new ie;let s=new re(t,n({}));s.castShadow=s.receiveShadow=!0,this.spare.add(s,e.clone()),this.spare.position.set(-4.72,7.12,0),this.spare.rotation.set(-Nt,.3,0,"ZYX"),this.body.add(this.spare)}buildLinks(t){let e=this.phys,n=this.G;this.links=e.links.map(s=>{let r=new ie,o=new rn,a=s.len,c=s.kind==="lower"?.13:.1;o.add(s.kind==="lower"?t.steel:t.dark,Ht(c,a-.5,12),0,a/2,0);for(let l of[0,a])o.add(t.gloss,Ht(.17,.2,16).rotateX(Nt),0,l,0),o.add(t.gloss,Ht(c*.95,.5,10),0,l?a-.3:.3,0),o.add(t.steel,Ht(.09,.26,12).rotateX(Nt),0,l,0);return o.build(r),this.root.add(r),r}),this.coils=e.shocks.map(()=>{let s=new ie,r=new ie,o=new ie,a=new rn;a.add(t.gloss,Ht(.15,.2,14).rotateX(Nt)).add(t.steel,Ht(.08,.28,10).rotateX(Nt)).add(t.gold,Ht(.075,1.9,12),0,1.05,0).add(t.black,Ht(.38,.09,24),0,.3,0).add(t.black,Ht(.17,.3,14),0,.2,0),a.build(r),a.add(t.gloss,Ht(.15,.2,14).rotateX(Nt)).add(t.steel,Ht(.08,.28,10).rotateX(Nt)).add(t.dark,Ht(.225,1.45,20),0,-.98,0).add(t.orange,Ht(.25,.22,20),0,-.28,0).add(t.orange,Ht(.39,.1,24),0,-.46,0).add(t.orange,Ht(.36,.06,24),0,-.36,0).add(t.black,Ht(.24,.1,20),0,-1.7,0),a.build(o);let c=6.5,l=110,h=7,u=Ji(Array.from({length:l},(g,p)=>{let S=p/(l-1)*c*$e*2;return[xi(S)*.315,0,gi(S)*.315]}),.05,h,1),d=u.attributes.position,f=new Float32Array(d.count),m=new Float32Array(d.count);for(let g=0;g<d.count;g++){let p=Math.floor(g/(h+1))/(l-1);f[g]=fp(1,dp(0,(p-.07)/.86)),m[g]=d.getY(g)}let x=new re(u,t.orange);return x.castShadow=!0,x.frustumCulled=!1,s.add(r,o,x),this.root.add(s),{g:s,up:o,spring:x,h:f,o:m,L:0}}),this.shafts=[1,-1].map(s=>{let r=new ie,o=new rn,a=new ie,c=new ie;return o.add(t.dark,Ht(.17,1.9,14),0,-.95,0).add(t.steel,St(.34,.2,.2,.04),0,-.05,0).add(t.steel,St(.06,.3,.36,.02),0,-.2,0),o.build(a),o.add(t.steel,Ht(.105,2,12),0,1,0).add(t.steel,St(.34,.2,.2,.04),0,.05,0),o.build(c),r.add(a,c),this.root.add(r),{g:r,hi:a,a:new L(s*1.45-n.cg[0],3.55-n.cg[1],0),b:new L(-s*1.3,.1,0)}})}buildLights(t){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255,240,214,1)"),s.addColorStop(.16,"rgba(255,214,160,.5)"),s.addColorStop(.45,"rgba(255,180,110,.1)"),s.addColorStop(1,"rgba(255,160,90,0)"),n.fillStyle=s,n.fillRect(0,0,64,64);let r=new js(e),o=this.flare=new Tn({map:r,transparent:!0,opacity:0,blending:sr,depthWrite:!1});this.flares=[];let a=this.lamps;for(let[c,l,h,u]of a.flares.flatMap(([d,f,m,x])=>[[d,f,m,x],[d,f,-m,x]])){let d=new re(new ke(u,u).rotateY(Nt),o);d.position.set(c,l,h),d.renderOrder=4,this.body.add(d),this.flares.push(d)}this.beams=[-1,1].map(c=>{let l=new sa(16769716,0,95,.46,.75,1.1),h=new ye;return l.position.set(a.at[0],a.at[1],c*a.at[2]),h.position.set(a.to[0],a.to[1],c*a.to[2]),l.target=h,this.body.add(l,h),l})}sync(t,e={}){let n=this.phys,s=n.ch,r=this.G,o=r.R/2.62;if(this.chassis.position.set(...s.p),this.chassis.quaternion.set(...s.q),this.axles.forEach((d,f)=>{d.position.set(...n.ax[f].p),d.quaternion.set(...n.ax[f].q)}),this.wheels.forEach(({u:d,spin:f,w:m})=>{f.rotation.z=-m.side*m.ang,!m.end&&this.knuckles&&(this.knuckles[m.side<0?0:1].rotation.y=m.steer);for(let p=0;p<2;p++){let S=m.flat[p],b=S[6]>2e3&&m.touch;d.uFn.value[p].set(S[0],S[1],S[2],b?1:0),d.uFc.value[p].set(S[3],S[4],S[5])}let x=ni.uWh.value[m.i],g=m.c;x.set(g[0],g[1]-1.25*o,g[2],1.3*o)}),n.links.forEach((d,f)=>Sa(this.links[f],d.A,d.C)),n.shocks.forEach((d,f)=>{let m=this.coils[f];Sa(m.g,d.A,d.C);let x=d.len/(m.k||1);if(m.up.position.y=x,gp(x-m.L)>.002){m.L=x;let g=m.spring.geometry.attributes.position,p=g.array,S=m.k?.34:.39,b=x-(m.k?.48:.56);for(let _=0;_<m.h.length;_++)p[_*3+1]=S+(b-S)*m.h[_]+m.o[_];g.needsUpdate=!0}}),this.knuckles){let d=m=>[r.armX*xi(m),r.armX*gi(m)],f=this.knuckles.map((m,x)=>{let g=x?1:-1,p=m.rotation.y,S=-g*r.armIn;return[r.armX*xi(p)+S*gi(p),.17,g*r.pinZ-r.armX*gi(p)+S*xi(p)]});if(zl(this.tie,f[0],f[1]),this.drag){let m=p=>[1.3,1-.56*xi(p),-.1+.56*gi(p)],x=[f[1][0],.45,f[1][2]];this.dragLen||(this.dragLen=kl(x[0]-1.3,x[1]-.44,x[2]+.1));let g=this.horn.rotation.x*-1;for(let p=0;p<6;p++){let S=T=>{let A=m(T);return kl(x[0]-A[0],x[1]-A[1],x[2]-A[2])-this.dragLen},b=S(g),_=(S(g+.001)-b)/.001;g-=dp(-.2,fp(.2,b/(_||1)))}this.horn.rotation.x=-g,zl(this.drag,m(g),x)}}this.shafts?.forEach((d,f)=>{let m=iy.copy(d.a).applyQuaternion(this.chassis.quaternion).add(this.chassis.position),x=sy.copy(d.b).applyQuaternion(this.axles[f].quaternion).add(this.axles[f].position),g=m.distanceTo(x);d.g.position.copy(x),d.g.quaternion.setFromUnitVectors(pp,m.sub(x).normalize()),mp.setFromAxisAngle(pp,n.drive.ang*2.7),d.g.quaternion.multiply(mp),d.hi.position.y=g}),this.follow?.(n),this.chassis.updateMatrixWorld(),ni.uBody.value.copy(this.chassis.matrixWorld).invert(),this.squash&&ni.uBody.value.premultiply(this.squash);let a=1-Math.exp(-t*16);this.glow+=((this.lit?1:0)-this.glow)*a;let c=this.m,l=this.glow;c.head.emissiveIntensity=7*l,c.pod.emissiveIntensity=5*l,this.flare.opacity=.75*l;for(let d of this.beams)d.intensity=210*l;let h=e.brake>.05?1:0,u=e.throttle<-.03&&!h?1:0;c.tail.emissiveIntensity+=(.05+.9*l+4*h-c.tail.emissiveIntensity)*a,c.back.emissiveIntensity+=(3.2*u-c.back.emissiveIntensity)*a,c.amber.emissiveIntensity=.05+.7*l}},pp=new L(0,1,0),iy=new L,sy=new L,mp=new je,ry=new se,ya=new L,Ma=new L,Fu=new L;function Sa(i,t,e){Ma.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),ya.set(1,0,0),gp(Ma.x)>.85&&ya.set(0,1,0),Fu.crossVectors(ya,Ma).normalize(),ya.crossVectors(Ma,Fu),i.position.set(t[0],t[1],t[2]),i.quaternion.setFromRotationMatrix(ry.makeBasis(ya,Ma,Fu))}function zl(i,t,e){Sa(i,t,e);let n=kl(e[0]-t[0],e[1]-t[1],e[2]-t[2]);i.userData.rod.scale.y=n,i.userData.end.position.y=n}var{sqrt:xp,max:oy}=Math,uo=class{constructor(t,e){this.m=t,this.im=1/t,this.I=e,this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.J=new Float64Array(9),this.f=[0,0,0],this.t=[0,0,0]}update(){let[t,e,n,s]=this.q,r=this.R,o=this.J,a=1/this.I[0],c=1/this.I[1],l=1/this.I[2];r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e);for(let h=0;h<3;h++)for(let u=h;u<3;u++)o[h*3+u]=o[u*3+h]=r[h*3]*a*r[u*3]+r[h*3+1]*c*r[u*3+1]+r[h*3+2]*l*r[u*3+2]}out(t,e){let n=this.R,s=this.p;return e[0]=s[0]+n[0]*t[0]+n[1]*t[1]+n[2]*t[2],e[1]=s[1]+n[3]*t[0]+n[4]*t[1]+n[5]*t[2],e[2]=s[2]+n[6]*t[0]+n[7]*t[1]+n[8]*t[2],e}velAt(t,e){let n=this.w,s=this.v,r=t[0]-this.p[0],o=t[1]-this.p[1],a=t[2]-this.p[2];return e[0]=s[0]+n[1]*a-n[2]*o,e[1]=s[1]+n[2]*r-n[0]*a,e[2]=s[2]+n[0]*o-n[1]*r,e}force(t,e,n,s){let r=this.f,o=this.t,a=t[0]-this.p[0],c=t[1]-this.p[1],l=t[2]-this.p[2];r[0]+=e,r[1]+=n,r[2]+=s,o[0]+=c*s-l*n,o[1]+=l*e-a*s,o[2]+=a*n-c*e}kick(t){let e=this.J,n=this.t,s=this.f,r=this.v,o=this.w,a=t*this.im;r[0]+=s[0]*a,r[1]+=s[1]*a,r[2]+=s[2]*a,o[0]+=t*(e[0]*n[0]+e[1]*n[1]+e[2]*n[2]),o[1]+=t*(e[3]*n[0]+e[4]*n[1]+e[5]*n[2]),o[2]+=t*(e[6]*n[0]+e[7]*n[1]+e[8]*n[2])}drift(t){let e=this.p,n=this.v,s=this.w,r=this.q;e[0]+=n[0]*t,e[1]+=n[1]*t,e[2]+=n[2]*t;let o=t/2,[a,c,l,h]=r,u=s[0]*o,d=s[1]*o,f=s[2]*o;r[0]=a+u*h+d*l-f*c,r[1]=c+d*h+f*a-u*l,r[2]=l+f*h+u*c-d*a,r[3]=h-u*a-d*c-f*l;let m=1/xp(r[0]*r[0]+r[1]*r[1]+r[2]*r[2]+r[3]*r[3]);r[0]*=m,r[1]*=m,r[2]*=m,r[3]*=m}},Ds=(i,t,e,n)=>_n(i,t,i.free?oy(e,i.body.p[1]):e,n),ne=[0,1,0];function wa(i,t,e,n,s,r=i?Ds:null){if(!i&&(e>-1.2?t>Dt.x0+.4&&t<Dt.x1-.4&&n>Dt.z0+.4&&n<Dt.z1-.4:e<Xn+1&&_r(t,n)>1)){ne[0]=ne[2]=0,ne[1]=1;return}let o=.012,a,c,l;i?(a=r(i,t+o,e,n)-s,c=r(i,t,e+o,n)-s,l=r(i,t,e,n+o)-s):(a=Le(t+o,e,n)-s,c=Le(t,e+o,n)-s,l=Le(t,e,n+o)-s);let h=xp(a*a+c*c+l*l);if(h<1e-9){ne[0]=ne[2]=0,ne[1]=1;return}ne[0]=a/h,ne[1]=c/h,ne[2]=l/h}var{abs:as,max:Cn,min:Us,sqrt:ay,cos:tS,sin:eS,PI:nS,floor:Nu}=Math,Fs=(i,t,e=0)=>ay(i*i+t*t+e*e),vp=[[-8.4,8.4,4.1,5,0,1.35],[-2.3,2.3,3.12,4.2,0,.85],[-1.45,1.45,2.88,3.2,0,.85],[7.2,7.75,3.6,4.3,0,1.25],[-2.1,2.45,3.95,6.8,0,3.27],[-2.1,2.1,3.56,3.9,0,3.58],[2.4,7.8,5.9,6.6,0,3.1],[2.4,6.6,6.5,6.85,0,2.95],[2.4,7.2,5.35,6.2,0,1],[2.4,3.1,6.6,7,0,3.5],[7.35,7.9,5.05,6.45,0,3.15],[3.2,7.2,6.16,6.44,3,4.26],[7,7.95,5.35,6.1,3.15,4.26],[1.95,2.7,3.95,5.6,3,4.2],[2.6,3.5,5.4,6.2,3.1,4.26],[-7.2,-3.2,6.16,6.44,3,4.26],[-7.95,-7,5.35,6.1,3.15,4.26],[-2.7,-1.95,3.95,5.6,3,4.2],[-3.5,-2.6,5.4,6.2,3.1,4.26],[-7.85,-2,6,6.95,0,3.17],[-7.2,-2.2,6.4,8.15,0,2.6],[-5.9,-4.4,6.9,8.55,2.55,2.92],[-3,-2.6,6.8,10.15,2.2,2.7],[-3,-2.6,9.75,10.15,0,2.7],[-3.8,-2.8,8.4,9.25,0,2.7],[-4.7,-3.7,8.2,8.9,2.4,2.8],[-7.85,-7.5,5.2,6.9,0,3.1],[7.7,8.85,4.15,5.4,0,1.9],[7.7,8.5,4.15,4.7,1.5,2.3],[-8.36,-7.5,4.28,4.95,0,2.65],[8.7,9.25,4.25,4.8,1.5,2.05],[1.3,2.2,7,8.95,3,4.3],[1.3,2,9.4,9.92,0,3.1]].map(([i,t,e,n,s,r])=>[(i+t)/2,(t-i)/2-.1,(e+n)/2,(n-e)/2-.1,s?(s+r)/2:0,(s?(r-s)/2:r)-.1]),Vl=[.1,3.85],yp=()=>vp.flatMap(([i,t,e,n,s,r])=>[1,-1].flatMap(o=>[1,-1].flatMap(a=>(s?[1,-1]:[1]).flatMap(c=>[1,-1].map(l=>[i+o*(t+.07)-Vl[0],e+a*(n+.07)-Vl[1],l*(s+c*(r+.07))]))))).filter(i=>Mp(0,...i)>-.03).map(i=>Ns([i]));function Mp(i,t,e,n){t+=Vl[0],e+=Vl[1],n=as(n);let s=99;for(let o of vp){let a=as(t-o[0])-o[1],c=as(e-o[2])-o[3],l=as(n-o[4])-o[5],h=a>0||c>0||l>0?Fs(Cn(a,0),Cn(c,0),Cn(l,0)):Cn(a,c,l);h<s&&(s=h)}let r=Cn(e-9.95,6.6-e,-2.1-t,(t-2.35)*.93+(e-6.7)*.37,(n-3.1)*.98+(e-6.7)*.2);return Us(s-.1,r)}function cy(i,t,e,n){let s=as(n),r=Fs(t,e,Cn(s-2,0))-.33;r=Us(r,Fs(t,e,n)-.8);let o=(a,c,l,h,u,d,f)=>{let m=as(t-a)-c,x=as(e-l)-h,g=as(f-u)-d;return Fs(Cn(m,0),Cn(x,0),Cn(g,0))+Us(Cn(m,x,g),0)};return r=Us(r,o(i.e?.1:-.1,.64,-.04,.5,1.45,.26,s)),i.e||(r=Us(r,o(.55,.5,1,.46,-.62,.86,n))),r=Us(r,o(0,.2,.55,.42,0,.8,s),o(i.e?.9:-.9,.3,.1,.34,0,.22,s),o(0,.3,0,.62,2.1,.1,s)),i.e||(r=Us(r,o(1.1,.12,.15,.14,0,2.2,s),o(1.25,.2,.34,.14,0,.32,s))),r}var bp=(i,t)=>(e,n,s,r)=>{let o=Fs(n,s)-i+.1,a=as(r)-t+.1;return Fs(Cn(o,0),Cn(a,0))+Us(Cn(o,a),0)-.1},Ta=(i,t,e,n,s)=>({truck:!0,body:i,sdf:t,s:e,reach:n,slick:s,m:i.R,x:0,y:0,z:0,mu:.4}),Sp=Mp,wp=cy;function Ea(i,t,e,n){let s=new Map,r=.01;for(let o=t[0];o<=t[1]+e;o+=e)for(let a=t[2];a<=t[3]+e;a+=e)for(let c=t[4];c<=t[5]+e;c+=e){let l=i(o,a,c);if(l>0||l<-e*1.01)continue;let h=i(o+r,a,c)-l,u=i(o,a+r,c)-l,d=i(o,a,c+r)-l,f=Fs(h,u,d)||1,m=[o-h/f*l,a-u/f*l,c-d/f*l],x=Nu(m[0]/n)+","+Nu(m[1]/n)+","+Nu(m[2]/n);(s.get(x)||s.set(x,[]).get(x)).push(m)}return[...s.values()].map(o=>Ns(o))}function Ns(i,t){let e=[0,0,0];for(let n of i)for(let s=0;s<3;s++)e[s]+=n[s]/i.length;return{pts:i,c:e,r:Cn(...i.map(n=>Fs(n[0]-e[0],n[1]-e[1],n[2]-e[2]))),l:i[0],on:0,an:[0,0,0],o:null,...t}}var Tp=(i,t,e=0)=>Array.from({length:t},(n,s)=>Ns([[(s/(t-1)*2-1)*(i-e),0,0]])),De=[0,0,0],_p=[0,0,0];function Hl(i,t,e,n,s,r,o=0){t.length=0;for(let a of i){a.at(a.c,De);let c=a.r+n+o,l=r&&Le(De[0],De[1],De[2])<c;if(!l)for(let f of e){let m=De[0]-f.x,x=De[1]-f.y,g=De[2]-f.z,p=f.reach+c;if(m*m+x*x+g*g<p*p&&s(f,De[0],De[1],De[2])<c){l=!0;break}}if(!l){a.on=0;continue}let h=n+o,u=null,d=null;for(let f of a.pts){if(a.at(f,De),r){let m=Le(De[0],De[1],De[2]);m<h&&(h=m,u=f,d=null)}for(let m of e){let x=De[0]-m.x,g=De[1]-m.y,p=De[2]-m.z,S=m.reach+h;if(S<0||x*x+g*g+p*p>S*S)continue;let b=s(m,De[0],De[1],De[2]);b<h-(f===a.l?0:.01)&&(h=b,u=f,d=m)}}if(!u){a.on=0;continue}if(u!==a.l&&a.on&&a.world){a.at(a.l,_p),a.at(u,De);for(let f=0;f<3;f++)a.an[f]+=De[f]-_p[f]}a.l=u,d!==a.o&&(a.on=0),a.o=d,t.push(a)}return t}var Ep=(i,t)=>ga(i[0],i[1],i[2],t)===1/0;var{sqrt:Aa,max:Wl,min:Os,cos:ly,sin:hy,asin:uy,abs:dy}=Math,fo=1/1440,_i=[0,0,0],fy=[0,0,0],Gl=[0,0,0],In=(i,t,e=0)=>Math.sqrt(i*i+t*t+e*e);function py(i,t){let e=i[0]+i[4]+i[8];if(e>0){let n=Aa(e+1)*2;t[3]=n/4,t[0]=(i[7]-i[5])/n,t[1]=(i[2]-i[6])/n,t[2]=(i[3]-i[1])/n}else if(i[0]>i[4]&&i[0]>i[8]){let n=Aa(1+i[0]-i[4]-i[8])*2;t[3]=(i[7]-i[5])/n,t[0]=n/4,t[1]=(i[1]+i[3])/n,t[2]=(i[2]+i[6])/n}else if(i[4]>i[8]){let n=Aa(1+i[4]-i[0]-i[8])*2;t[3]=(i[2]-i[6])/n,t[0]=(i[1]+i[3])/n,t[1]=n/4,t[2]=(i[5]+i[7])/n}else{let n=Aa(1+i[8]-i[0]-i[4])*2;t[3]=(i[3]-i[1])/n,t[0]=(i[2]+i[6])/n,t[1]=(i[5]+i[7])/n,t[2]=n/4}}var Ou=class{constructor(){this.soft=1,this.m=180,this.I=180*de.c*de.c/3,this.max=uy(de.r*2/de.c)-.004,this.reset()}reset(){this.a=this.max,this.w=0,this.t=0,this.sync()}velAt(t,e){return e[0]=0,e[1]=-this.w*(t[2]-de.z),e[2]=this.w*(t[1]-de.r),e}force(t,e,n,s){this.t+=(t[1]-de.r)*s-(t[2]-de.z)*n}step(t){this.w+=(this.t+(this.a>0?9e3:-9e3))/this.I*t,this.w*=1-1.5*t,this.t=0,this.a+=this.w*t,dy(this.a)>this.max&&(this.a=this.max*Math.sign(this.a),this.w*this.a>0&&(this.w*=-.12)),this.sync()}sync(){let t=ly(this.a),e=hy(this.a),n=de.r+de.t;An.m[4]=An.m[8]=t,An.m[5]=-e,An.m[7]=e,An.y=de.r+t*n,An.z=de.z+e*n}};function my(i){let t=i.s,e=i.free.com,n=i.kind,s=(c,l,h)=>i.sdf(t,c+e[0],l+e[1],h+e[2]),r=t.r;if(n==="ball")return[];if(n==="hex"||n==="pen")return Tp(t.L,Math.ceil(t.L*2/.3),r*.9);let o=n==="box"?[t.a,t.b,t.c]:n==="mug"?[7,4.8,4.2]:[t.bx,t.h,t.bz],a=n==="mug"?.55:.27;return Ea(n==="cap"&&!t.tipped?(c,l,h)=>Wl(s(c,l,h),-l-e[1]):s,[-o[0],o[0],-o[1],o[1],-o[2],o[2]].map(c=>c*1.02),a,n==="mug"?1.6:.8)}var Xl=class{constructor(t){this.truck=t,this.all=[],this.awake=new Set,this.saw=An.body=new Ou,this.add(He.filter(e=>e.free))}add(t){this.all.push(...t);for(let e of t){let n=e.free;e.home??={m:[...e.m],x:e.x,y:e.y,z:e.z};let s=e.body=new uo(n.m,n.I);s.soft=Os(1,n.m/28),n.k=Os(5e6,.085*n.m/(fo*fo)),n.c=Os(.75*Aa(n.k*n.m/4),.05*n.m/fo),n.P=n.pts.map(r=>({l:r.map((o,a)=>o-n.com[a]),on:0,an:[0,0,0]})),n.skin=null,e.felt=[],this.home(e)}}home(t){let e=t.body,n=t.home,s=t.free.com;for(let r=0;r<3;r++)e.p[r]=[n.x,n.y,n.z][r]+n.m[r*3]*s[0]+n.m[r*3+1]*s[1]+n.m[r*3+2]*s[2];py(n.m,e.q),e.v.fill(0),e.w.fill(0),e.f.fill(0),e.t.fill(0),e.update(),t.m=e.R,t.gone=0,t.still=0;for(let r of t.free.P)r.on=0;this.awake.delete(t),this.place(t)}place(t){let e=t.body,n=e.R,s=t.free.com;t.x=e.p[0]-n[0]*s[0]-n[1]*s[1]-n[2]*s[2],t.y=e.p[1]-n[3]*s[0]-n[4]*s[1]-n[5]*s[2],t.z=e.p[2]-n[6]*s[0]-n[7]*s[1]-n[8]*s[2]}clear(t,e){let n=this.truck.ch.p;return In(n[0]-t.x,n[2]-t.z)>13+e}tidy(){this.clear(de,12)&&this.saw.reset();for(let t of this.all)t.off||(this.clear(t.home,t.reach)?this.home(t):this.lose(t))}lose(t){this.awake.delete(t),t.gone=1e-6,t.x=t.z=t.body.p[0]=1e4}wake(t){if(this.awake.has(t)||t.gone)return;t.still=0,this.awake.add(t),t.near=this.around(t);let e=t.body.p;for(let n of this.all)if(n!==t&&!this.awake.has(n)){let s=n.body.p,r=t.reach+n.reach;(e[0]-s[0])**2+(e[1]-s[1])**2+(e[2]-s[2])**2<r*r&&this.wake(n)}}around(t){return vr(...t.body.p,t.reach+1.5,t.near||[]).filter(e=>e!==t)}push(t,e,n,s,r,o,a){_i[0]=e,_i[1]=n,_i[2]=s,t.body.force(_i,r,o,a),t.free&&(this.awake.has(t)||this.wake(t),t.still=0)}scan(t){let e=this.truck,n=t*fo;for(let s of this.awake){let r=s.body,o=r.p;if(!s.free.skin){s.free.skin=my(s);for(let c of s.free.skin)c.at=(l,h)=>r.out(l,h)}s.near=this.around(s);for(let c of e.solids){let l=c.w?c.w.c:c.body.p;In(l[0]-o[0],l[1]-o[1],l[2]-o[2])<c.reach+s.reach+.6&&(c.x=l[0],c.y=l[1],c.z=l[2],s.near.push(c))}let a=0;for(let c of s.near)c.free&&(a=Wl(a,In(...c.body.v)+In(...c.body.w)*c.reach));Hl(s.free.skin,s.felt,s.near,.1+(a+In(...r.v)+In(...r.w)*s.reach+(s.near.at(-1)?.truck?In(...e.ch.v):0))*n,_n,Ep(o,s.reach+.5),s.kind==="hex"||s.kind==="pen"?s.s.r:0)}}frame(){for(let t of this.awake)(t.body.p[1]<Xn-4||t.look?.dust!==void 0&&t.body.p[1]<Xn+t.s.r*.45)&&this.lose(t);for(let t of this.all)if(t.gone&&!t.off&&(t.gone+=1/60)>4){let e=t.home;this.clear(e,t.reach)&&!this.all.some(n=>n!==t&&!n.gone&&In(n.x-e.x,n.y-e.y,n.z-e.z)<n.reach+t.reach)&&this.home(t)}}touch(t,e,n,s,r,o,a,c){let l=t.free,h=t.body;wa(r,n[0],n[1],n[2],s+o,_n),s<-.3&&r&&r.free&&r.kind==="box"&&ne[0]*(h.p[0]-r.body.p[0])+ne[1]*(h.p[1]-r.body.p[1])+ne[2]*(h.p[2]-r.body.p[2])<0&&(ne[0]=-ne[0],ne[1]=-ne[1],ne[2]=-ne[2]);let u=ne[0],d=ne[1],f=ne[2];o&&(n[0]-=u*o,n[1]-=d*o,n[2]-=f*o);let m=h.velAt(n,fy),x=r&&r.body;x&&(x.velAt(n,Gl),m[0]-=Gl[0],m[1]-=Gl[1],m[2]-=Gl[2]),r&&r.truck&&(t.held=!0);let g=m[0]*u+m[1]*d+m[2]*f,p=x&&r.free,S=(p?Os(.0255/(fo*fo)*Os(l.m,r.free.m),4e6):l.k)*c,b=(p?Os(l.c,r.free.c)*.4:l.c)*c,_=Wl(0,S*Os(-s,p?.9:r?.5:1.5)-b*g),T=m[0]-g*u,A=m[1]-g*d,C=m[2]-g*f;if(r&&s<-.1){let lt=Os(.006,(-s-.1)*.08)*c,ft=x&&x.p&&(!r.free||this.awake.has(r))?x.m/(h.m+x.m):1,Mt=lt*ft,kt=lt-Mt;h.p[0]+=u*Mt,h.p[1]+=d*Mt,h.p[2]+=f*Mt,kt&&(x.p[0]-=u*kt,x.p[1]-=d*kt,x.p[2]-=f*kt)}e.on||(e.on=1,e.an[0]=e.an[1]=e.an[2]=0);let w=e.an,v=S*.5,y=b*.6;w[0]+=T*a,w[1]+=A*a,w[2]+=C*a;let I=w[0]*u+w[1]*d+w[2]*f;w[0]-=I*u,w[1]-=I*d,w[2]-=I*f;let D=-v*w[0]-y*T,O=-v*w[1]-y*A,N=-v*w[2]-y*C,B=In(D,O,N),F=r&&r.slick?0:_*l.grip;if(B>F){let lt=F/B;D*=lt,O*=lt,N*=lt,w[0]=-D/v,w[1]=-O/v,w[2]=-N/v}D+=u*_,O+=d*_,N+=f*_;let $=n[0],H=n[1],st=n[2];h.force(n,D,O,N),x?(r.free&&!this.awake.has(r)&&(In(...h.v)>1.5||_>981*r.free.m*.5)&&this.wake(r),(!r.free||this.awake.has(r))&&(_i[0]=$,_i[1]=H,_i[2]=st,x.force(_i,-D,-O,-N))):r&&r.press&&r.press($,H,st,_)}begin(){for(let t of this.awake){let e=t.body;e.f[1]-=981*e.m}}step(t){this.saw.step(t);for(let s of this.truck.solids){let r=s.w?s.w.c:s.body.p;s.x=r[0],s.y=r[1],s.z=r[2]}for(let s of this.awake){let r=s.free,o=s.body,a=s.kind==="ball"||s.kind==="pen"?s.s.r:0;s.held=!1;for(let d of r.P){let f=o.out(d.l,_i),m=f[0],x=f[1],g=f[2],p=Le(m,x,g),S=null;for(let b of s.near){let _=m-b.x,T=x-b.y,A=g-b.z,C=b.reach+a;if(_*_+T*T+A*A>C*C)continue;let w=_n(b,m,x,g);w<p&&(p=w,S=b)}p-=a,p>=0?d.on=0:this.touch(s,d,f,p,S,a,t,1)}let c=s.kind==="hex"?s.s.r:a,l=s.felt,h=0;for(let d of s.felt){let f=o.out(d.l,_i),m=d.o;d.d=(m?_n(m,f[0],f[1],f[2]):Le(f[0],f[1],f[2]))-c,d.d<-.02?h++:d.on=0}let u=6/Wl(6,h);if(h)for(let d of l)d.d<-.02&&this.touch(s,d,o.out(d.l,_i),d.d,d.o,c,t,u)}for(let s of this.awake){let r=s.body;r.kick(t);let o=1-(s.kind==="ball"?.9:.5)*t;for(let h=0;h<3;h++)r.w[h]*=o,r.f[h]=r.t[h]=0;let a=In(...r.v),c=r.p[1]>0?260:430;if(a>c)for(let h=0;h<3;h++)r.v[h]*=c/a;let l=In(...r.w)*s.reach;if(l>500)for(let h=0;h<3;h++)r.w[h]*=500/l;if(r.drift(t),s.kind==="ball"){let h=Le(...r.p)-s.s.r+.3;h<0&&(r.p[1]-=h,r.v[1]<0&&(r.v[1]*=.5))}r.update(),this.place(s),In(...r.v)<.5&&In(...r.w)*s.reach<.8?s.still+=t:s.still=0}let e=s=>!s.held&&(!s.free||!this.awake.has(s)||s.still>.35),n=null;for(let s of this.awake)e(s)&&s.near.every(e)&&(n??=[]).push(s);if(n)for(let s of n)s.body.v.fill(0),s.body.w.fill(0),this.awake.delete(s)}};var{sqrt:Bu,cos:$n,sin:Ln,abs:vn,max:Pn,min:Yn,atan2:ku,PI:po,sign:zu}=Math,on=(i,t,e=0)=>Math.sqrt(i*i+t*t+e*e),nn=(i,t,e)=>i<t?t:i>e?e:i,Pp={R:2.62,W:2,wheelX:5.3,axleY:2.5,pinZ:2.42,wheelZ:3.6,cg:[.1,3.85,0],lower:[[4.75,2.12,1.5],[.75,3.05,.86]],upper:[[4.95,3.42,.4],[1.35,4.02,1.18]],shock:[[5,2.62,1.7],[4.35,5.72,1.48]],armX:1.05,armIn:-.12,maxSteer:.62,rise:3.45},Zn=48,yr=4,gy=.6,Ap=i=>i<25?1:Pn(.15,1-(i-25)/120),cs=1/1440,Rp=12,xy={low:{top:8.8,stall:16e5,inertia:900},high:{top:29,stall:66e4,inertia:260}};function Cp(i,t=Pp){let e=t,n=2*(e.pinZ-e.armIn),s=e.armX*$n(i)+e.armIn*Ln(i),r=-e.pinZ-e.armX*Ln(i)+e.armIn*$n(i),o=i;for(let a=0;a<5;a++){let c=u=>{let d=e.armX*$n(u)-e.armIn*Ln(u),f=e.pinZ-e.armX*Ln(u)-e.armIn*$n(u);return on(d-s,f-r)-n},l=c(o),h=c(o+1e-4);o-=nn(l*1e-4/(h-l||1e-9),-.2,.2)}return o}var Zl=[[0,1.87,9.6,3]];for(let i of[-1,1]){for(let[t,e,n]of[[8.55,4.35,1.5],[8.45,4.35,2.5],[8.4,5.05,1.5],[7.7,6.35,3.1],[5.3,6.6,3.35],[2.3,6.95,3.15],[1.35,9.2,2.35],[-1,9.45,2.4],[-2.4,9.3,2.4],[-5.2,7.6,2.6],[-7.6,6.5,2.9],[-7.95,4.6,2.4],[2,3.72,3.25],[.7,3.72,3.4],[-.7,3.72,3.4],[-2,3.72,3.25],[2.2,5.4,3.35],[0,5.4,3.35],[-2.2,5.4,3.35],[-5.3,6.5,3.35],[7.8,5.45,4.1],[-7.75,5.4,4.1],[9.1,4.45,1.8],[-7.15,8.45,.95],[-6.2,8.45,1.9],[0,10,1.6],[1.7,9.78,1.9]])Zl.push([0,t,e,i*n]);for(let t of[3.2,1.6,0,-1.6,-3.2])Zl.push([0,t,3.05,i*.75]);for(let t of[1,2])Zl.push([t,0,-.95,i*.35],[t,.8,-.5,i*.35],[t,-.8,-.5,i*.35],[t,0,-.42,i*1.5])}var Jl={id:"crawler",name:"crawler",G:Pp,ch:[186,[900,3500,3300]],ax:[[80,[680,760,110]],[76,[660,740,105]]],wheel:98,reach:[11,10.6,6.6,4.8,2.6],free:[4.98,3.78],top:[4.2,3.78],bump:2.3,ks:[26e3,84e3],cb:1300,cr:1900,tuck:[1.8,2.75,.7],servo:5.2,gears:xy,hold:[26e5,34e4,15e3],shaft:[92e5,9e5,23e3],lock:[44e4,405e3,11500],rows:[[-.86,2.4],[-.42,2.6],[.42,2.6],[.86,2.4]],tyre:[74e3,330,62e3,95],grip:1,slide:.86,side:[.95,[[2.1,14],[1.4,9],[.7,5]]],drum:[2.3,.93],hull:Zl,shell:Sp,axle:wp,corners:yp,box:[-8.6,9.3,-1.1,6.4,-4.4,4.4],axBox:[-1,1.2,-1,1.6,-2.1,2.1],lens:1,tall:6.2},$l=class i{constructor(t=Jl){this.in={throttle:0,steer:0,brake:0,high:!1},this.fit(t),this.loose=new Xl(this),xr.lift(),Pi.lift(),this.scrape=0,this.acc=0,this.time=0,this.air=0,this.safe={...qn,t:0},this.mark=0,this.place(qn.x,qn.z,qn.yaw)}fit(t){Object.assign(this,this.kit(t))}kit(t){let e=this.kits??=new Map;if(!e.has(t)){let n=Object.create(i.prototype);n.make(t),e.set(t,n)}return e.get(t)}make(t){this.V=t;let e=this.G=t.G,n=!!t.hubs,s=([o,a])=>new uo(o,[...a]);this.ch=s(t.ch),this.ax=n?[0,1,2,3].map(o=>s(t.hubs[o>>1])):t.ax.map(s),this.bodies=[this.ch,...this.ax],this.links=[],this.shocks=[],this.arms=[];let r=(o,a,c,l,h,u)=>{let d={kind:o,end:a,side:c,ax:l,a:h,c:u,len:on(h[0]+l.at[0]-u[0]-e.cg[0],h[1]+l.at[1]-u[1]-e.cg[1],h[2]+l.at[2]-u[2]),P:0,A:[0,0,0],C:[0,0,0],ra:[0,0,0],rc:[0,0,0],n:[0,0,0],k:0,b:0};return this.links.push(d),d};if(n)this.ax.forEach((o,a)=>{let c=a>>1,l=c?-1:1,h=a&1?1:-1,u=t.arm,d=o.at=[l*e.wheelX,e.axleY,h*e.wheelZ],f=g=>[l*g[0]-d[0],g[1]-d[1],h*g[2]-d[2]],m=g=>[l*g[0]-e.cg[0],g[1]-e.cg[1],h*g[2]];for(let g of["lower","upper"])for(let p of[1,-1])r(g,c,h,o,f(u[g][0]),m([u[g][1][0]+p*u[g][2],u[g][1][1],u[g][1][2]]));let x=r("toe",c,h,o,f(u.toe[0]),m(u.toe[1]));c||(x.rack=x.c[2]),this.shocks.push({end:c,side:h,ax:o,a:f(u.lower[0]),i:m(u.lower[1]),k:u.shock[1],off:l*u.shock[2],c:m(u.shock[0]),A:[0,0,0],C:[0,0,0],len:t.free[c],load:0})});else for(let o of[0,1]){let a=o?-1:1,c=this.ax[o];c.at=[a*e.wheelX,e.axleY,0];for(let[l,h]of[["lower",e.lower],["upper",e.upper]])for(let u of[-1,1]){let d=r(l,o,u,c,[a*h[0][0]-a*e.wheelX,h[0][1]-e.axleY,u*h[0][2]],[a*h[1][0]-e.cg[0],h[1][1]-e.cg[1],u*h[1][2]]);d.len=on(a*(h[0][0]-h[1][0]),h[0][1]-h[1][1],h[0][2]-h[1][2])}for(let l of[-1,1])this.shocks.push({end:o,side:l,ax:c,a:[a*e.shock[0][0]-a*e.wheelX,e.shock[0][1]-e.axleY,l*e.shock[0][2]],c:[a*e.shock[1][0]-e.cg[0],e.shock[1][1]-e.cg[1],l*e.shock[1][2]],A:[0,0,0],C:[0,0,0],len:3.1,load:0})}this.wheels=[0,1,2,3].map(o=>({i:o,end:o>>1,side:o&1?1:-1,ax:this.ax[n?o:o>>1],ang:o*.1,w:0,steer:0,c:[0,0,0],a:[0,0,1],e1:[1,0,0],e2:[0,1,0],load:0,slip:0,touch:0,torque:0,mu:0,drag:0,on:"",near:[],hot:Array.from({length:Zn},()=>[]),stick:new Uint8Array(Zn*yr),an:new Float64Array(Zn*yr*3),flat:[[0,1,0,0,0,0,0],[0,1,0,0,0,0,0]],I:t.wheel})),this.hull=t.hull.map(([o,a,c,l])=>({b:this.bodies[o],l:o?[a,c,l]:[a-e.cg[0],c-e.cg[1],l],on:0,an:[0,0,0]})),this.hullNear=this.bodies.map(()=>[]),this.hullTop=this.bodies.map(()=>1),this.dress(),this.diffs=[{twist:0,gap:0},{twist:0,gap:0}],this.drive={ang:0,w:0,torque:0,ratio:0},this.steer=0,this.gearI=void 0,this.trail=[null,null],this.dl0=null,this.over=0,this.ch.at=e.cg;for(let o of this.bodies)for(let a=0;a<3;a++)o.p[a]=o.at[a];for(let o of this.bodies)o.update();for(let o of this.links)o.ax.out(o.a,o.A),this.ch.out(o.c,o.C);for(let o of this.shocks)o.A=[0,0,0],o.C=[0,1,0]}swap(t){let e=this.ch.p,n=e[1],s=vn(this.ch.R[3])<.9&&this.up()>.2,r=s?this.yaw():this.safe.yaw,o=e[0],a=e[2];this.fit(t),this.gearI=void 0,this.trail=[null,null],this.place(o,a,r,.9,n+5),this.stuck()&&this.recover()}dress(){let t=this.V,e=(o,a)=>c=>(c.b=o,c.at=(l,h)=>o.out(l,h),c.world=1,c.K=a?24e5:45e5,c.D=a?3500:8e3,c),n=t.skin??=[Ea((o,a,c)=>t.shell(0,o,a,c),t.box,.36,1).concat(t.points?t.points().map(o=>Ns(o)):t.corners()),...[0,1].map(o=>Ea((a,c,l)=>t.axle({e:o},a,c,l),t.axBox,.3,.8))],s=!!t.hubs,r=o=>s&&!(o&1)?-1:1;this.skin=this.bodies.map((o,a)=>n[a&&(s?1+(a-1>>1):a)].map(c=>e(o,a)(Ns(r(a-1)<0&&a?c.pts.map(([l,h,u])=>[l,h,-u]):c.pts)))),this.felt=this.bodies.map(()=>[]),this.solids=[Ta(this.ch,t.shell,0,t.reach[1]),...this.ax.map((o,a)=>Ta(o,t.axle,{e:s?a>>1:a,z:r(a)},t.reach[4]))];for(let o of this.wheels){let a=1+(s?o.i:o.end),[c,l]=t.side,h=(d,f)=>{let m=o.up,x=o.fwd,g=o.a,p=o.c;for(let S=0;S<3;S++)f[S]=p[S]+x[S]*d[0]+m[S]*d[1]+g[S]*d[2];return f};for(let d of[-c,c])for(let[f,m]of l)for(let x=0;x<m;x++)this.skin[a].push(Object.assign(e(o.ax,a)(Ns([0,1,2].map(g=>{let p=(x+g/3)/m*2*po;return[$n(p)*f,Ln(p)*f,d]}))),{at:h}));let u=Ta(o.ax,t.tread??=bp(...t.drum),0,on(...t.drum)+.12,!0);u.m=new Float64Array(9),u.w=o,this.solids.push(u)}if(t.bar)for(let[o,a]of this.ax.entries())for(let c of s?[r(o)]:[-1,1])for(let l of s?["lower","upper"]:["lower"]){let h=this.links.filter(p=>p.ax===a&&p.kind===l&&p.side===c),u={L:h,c:[0,0,0],a:[0,0,1],up:[0,1,0],fwd:[1,0,0]},d=this.lie(u)/2,f=t.bar,m=1+Math.round(d/.45);this.arms.push(u);let x=(p,S)=>{for(let b=0;b<3;b++)S[b]=u.c[b]+u.fwd[b]*p[0]+u.up[b]*p[1]+u.a[b]*p[2];return S};for(let p=0;p<=m;p++){let S=(p/m*2-1)*d*.92,b=h.length>1?f[1]*(S/d+1)/2:0;this.skin[o+1].push(Object.assign(e(a,o+1)(Ns([[S,-f[0],b],[S,-f[0],-b],[S,f[0],b],[S,f[0],-b]])),{at:x}))}let g=Ta(a,(p,S,b,_)=>{let T=h.length>1?f[1]*nn((S/d+1)/2,0,1):0,A=Pn(0,vn(S)-d),C=Pn(0,vn(_)-T);return on(A,b,C)-f[0]},0,d+f[1],!0);g.m=new Float64Array(9),g.w=u,this.solids.push(g)}}lie(t){let[e,n=e]=t.L,s=e.ax.out(e.a,e.A),r=this.ch.out(e.c,e.C),o=n===e?r:this.ch.out(n.c,n.C),a=t.fwd,c=t.up,l=this.ch.R;for(let f=0;f<3;f++){let m=(r[f]+o[f])/2;a[f]=m-s[f],t.c[f]=(s[f]+m)/2,c[f]=l[f*3+1]}let h=on(...a);for(let f=0;f<3;f++)a[f]/=h;let u=Ca(c,a);for(let f=0;f<3;f++)c[f]-=u*a[f];let d=on(...c);for(let f=0;f<3;f++)c[f]/=d;return Yl(a,c,t.a),h}scan(t){let{G:e,V:n}=this,s=n.rows,[r,,o,a,c]=n.reach,l=t*cs,h=u=>{let d=0;for(let f of u)f.body&&(d=Pn(d,f.free?on(...f.body.v)+on(...f.body.w)*f.reach:40));return d};for(let u of this.wheels){u.up=Yl(u.a,u.fwd,u.up),vr(...u.c,e.R+1.6,u.near);let{c:d,a:f,fwd:m,up:x,near:g,hot:p}=u,S=.36+(on(...u.ax.v)+on(...u.ax.w)*(e.wheelZ+1)+h(g))*l,b=Le(d[0],d[1],d[2])<e.R+S;for(let _=0;_<Zn;_++){let T=p[_];if(T.length=0,T.on=!1,!b&&!g.length)continue;let A=Hu[_],C=Vu[_];for(let w=0;w<yr;w++){let v=s[w][0],y=s[w][1],I=d[0]+(m[0]*A+x[0]*C)*y+f[0]*v,D=d[1]+(m[1]*A+x[1]*C)*y+f[1]*v,O=d[2]+(m[2]*A+x[2]*C)*y+f[2]*v;b&&!T.on&&Le(I,D,O)<S&&(T.on=!0);for(let N of g){let B=I-N.x,F=D-N.y,$=O-N.z,H=N.reach+S;B*B+F*F+$*$<H*H&&!T.includes(N)&&Ds(N,I,D,O)<S&&(T.push(N),T.on=!0)}}}}this.bodies.forEach((u,d)=>{let f=d?a:r,m=vr(...u.p,f,this.hullNear[d]),x=ga(...u.p,f),g=this.hullTop[d]=Ru(m,x+.6)+.3,p=u.p[1]-(d?c:o);Hl(this.skin[d],this.felt[d],m,.12+(on(...u.v)+on(...u.w)*(d?3:8)+h(m))*l,Ds,g>p)});for(let u of this.arms)this.lie(u);for(let u of this.solids){let d=u.w,f=u.m;if(d)for(let m=0;m<3;m++)f[m*3]=d.fwd[m],f[m*3+1]=d.up[m],f[m*3+2]=d.a[m]}this.loose.scan(t)}floor(t,e,n,s=99,r=200){let o=$n(n),a=Ln(n),c=-1/0,l=1/0;for(let h of[-7.5,-6.4,-5.3,-4.2,-2.5,0,2.5,4.2,5.3,6.4,7.5])for(let u of[-4.2,-3.4,-2.5,0,2.5,3.4,4.2]){if(c>s)return c;let d=Iu(t+h*o+u*a,e-h*a+u*o,r);l=Yn(l,d),c=Pn(c,vn(h)>2.6&&vn(u)>2?d:d-(this.V.belly??1.4))}return this.low=l,c}place(t,e,n,s=0,r=200){let o=this.G,a=this.floor(t,e,n,99,r);if(!Number.isFinite(a)||_r(t,e)<1&&t!==qn.x)return this.place(qn.x,qn.z,qn.yaw,.6);let c=$n(n),l=Ln(n),h=a+s;this.base=h;let u=(d,f)=>{d.p[0]=t+f[0]*c+f[2]*l,d.p[1]=h+f[1],d.p[2]=e-f[0]*l+f[2]*c,d.q[0]=d.q[2]=0,d.q[1]=Ln(n/2),d.q[3]=$n(n/2),d.v.fill(0),d.w.fill(0),d.update()};u(this.ch,o.cg);for(let d of this.ax)u(d,d.at);for(let d of this.links)d.rack!==void 0&&(d.c[2]=d.rack);this.calm()}calm(){this.drive.w=0,this.drive.ang=0;for(let t of this.diffs)t.twist=t.gap=0;for(let t of this.wheels){t.w=0,t.ang=0,t.stick.fill(0),t.ax.out([0,0,this.V.hubs?0:t.side*this.G.wheelZ],t.c);let e=t.ax.R;t.fwd=[e[0],e[3],e[6]],t.a=[e[2],e[5],e[8]],t.up=[e[1],e[4],e[7]]}for(let t of this.skin.flat())t.on=0;for(let t of this.felt)t.length=0;for(let t of this.hull)t.on=0;for(let t of this.links)t.P=0;this.steer=0,this.dl0=null,this.over=0}yaw(){let t=this.ch.R;return ku(-t[6],t[0])}up(){return this.ch.R[4]}speed(){let t=this.ch.R,e=this.ch.v;return e[0]*t[0]+e[1]*t[3]+e[2]*t[6]}reveal(t){fi.solid=t;for(let e of this.loose.all)e.late===t&&this.loose.home(e);(He.some(e=>e.late===t&&this.wheels.some(n=>_n(e,n.c[0],n.c[1],n.c[2])<2))||this.stuck())&&this.recover()}stuck(t=0){return this.skin.some((e,n)=>{let s=vr(...this.bodies[n].p,this.V.reach[n?3:0],this.hullNear[n]);return s.length&&e.some(r=>{let o=r.at(r.c,Mr);return s.some(a=>Ds(a,o[0],o[1],o[2])<Pn(t,r.r*.5))})})}recover(){let t=this.ch.p,e=t[0],n=t[2],s=this.yaw();vn(this.ch.R[3])>.9&&(s=this.safe.yaw);let r=t[1]>-1&&e>Dt.x0-3&&e<Dt.x1+3&&n>Dt.z0-3&&n<Dt.z1+3;if(!r&&this.nearby(e,n,s))return;if(!r)return this.restart();let o=Dt,a=9;e=nn(e,o.x0+a,o.x1-a),n=nn(n,o.z0+a,o.z1-a);for(let c=0,l=0;c<60;l++){let h=l*po/5+c,u=nn(e+$n(h)*c,o.x0+a,o.x1-a),d=nn(n+Ln(h)*c,o.z0+a,o.z1-a);if(this.floor(u,d,s,5.5)<5.5&&(e=u,n=d,this.place(e,n,s,1.2),!this.stuck()))return;(!c||l%10===9)&&(c+=3)}this.place(e,n,s,1.2)}nearby(t,e,n){let s=this.ch.p[1]-2,r=9,o=Au(t,e),a=(c,l)=>{for(let h=c,u=0;h<l;u++){let d=u*po/5+h,f=nn(t+$n(d)*h,o.x0+r,o.x1-r),m=nn(e+Ln(d)*h,o.z0+r,o.z1-r),x=this.floor(f,m,n,99,s+7);if(x-this.low<1.8&&x<s+3&&x>s-6&&(this.place(f,m,n,1.2,s+7),!this.stuck(.7)))return!0;(!h||u%10===9)&&(h+=3)}};if(a(0,7))return!0;for(let c of this.trail)if(c&&on(c.p[0]-t,c.p[2]-e,c.p[1]-s)<60&&(this.bodies.forEach((l,h)=>{for(let u=0;u<3;u++)l.p[u]=c[h].p[u],l.v[u]=l.w[u]=0;for(let u=0;u<4;u++)l.q[u]=c[h].q[u];l.p[1]+=.4,l.update()}),this.calm(),!this.stuck()))return!0;return a(7,70)}restart(){this.place(qn.x,qn.z,qn.yaw,.6)}update(t){Number.isFinite(this.ch.p[0]+this.ch.p[1]+this.ch.p[2])||this.restart(),this.acc=Yn(this.acc+t,.06);let e=Math.floor(this.acc/cs);if(!e)return;this.acc-=e*cs,this.loose.frame(e*cs),this.scrape=0;for(let s=0;s<e;s++)s%Rp===0&&this.scan(Yn(Rp,e-s)),this.step(cs,s===e-1);this.time+=e*cs;let n=this.wheels.reduce((s,r)=>s+(r.touch>0),0);if(this.air=n?0:this.air+e*cs,this.grounded=n,n===4&&this.up()>.85&&this.time>this.mark&&(this.mark=this.time+.8,this.trail=[this.trail[1],Object.assign(this.bodies.map(s=>({p:[...s.p],q:[...s.q]})),{p:[...this.ch.p]})]),n===4&&this.up()>.95){let s=this.ch.p;s[1]>0&&s[0]>Dt.x0+10&&s[0]<Dt.x1-10&&s[2]>Dt.z0+10&&s[2]<Dt.z1-10&&Object.assign(this.safe,{x:s[0],z:s[2],yaw:this.yaw()})}this.over=this.up()<.35&&on(...this.ch.v)<6?this.over+e*cs:0}step(t,e){let{ch:n,G:s,V:r,drive:o,in:a}=this,{free:c,top:l,bump:h,ks:u,cb:d,cr:f}=r;for(let w of this.bodies)w.update(),w.f[0]=w.f[2]=0,w.f[1]=-981*w.m,w.t.fill(0);this.loose.begin();for(let w of this.shocks){let v=w.ax.out(w.a,w.A),y=n.out(w.c,w.C),I;if(w.i){I=[v[0],v[1],v[2]];let Mt=n.out(w.i,Ra),kt=n.R;for(let Gt=0;Gt<3;Gt++){let jt=kt[Gt*3]*w.off;v[Gt]=(Mt[Gt]+=jt)+((I[Gt]+=jt)-Mt[Gt])*w.k}}let D=y[0]-v[0],O=y[1]-v[1],N=y[2]-v[2],B=Bu(D*D+O*O+N*N),F=[D/B,O/B,N/B],$=w.ax.velAt(v,Mr),H=n.velAt(y,Di),st=(H[0]-$[0])*F[0]+(H[1]-$[1])*F[1]+(H[2]-$[2])*F[2],lt=c[w.end],ft=u[w.end]*Pn(0,lt-B)-(st<0?d:f)*st;if(B<h&&(ft+=9e5*(h-B)),B>l[w.end]&&(ft-=7e5*(B-l[w.end])),r.roll&&(ft-=r.roll[w.end]*(B-this.shocks[this.shocks.indexOf(w)^1].len)),w.len=B,w.load=ft,w.v=st,n.force(y,F[0]*ft,F[1]*ft,F[2]*ft),I){let Mt=w.k;w.ax.force(I,-F[0]*ft*Mt,-F[1]*ft*Mt,-F[2]*ft*Mt),n.force(Ra,-F[0]*ft*(1-Mt),-F[1]*ft*(1-Mt),-F[2]*ft*(1-Mt))}else w.ax.force(v,-F[0]*ft,-F[1]*ft,-F[2]*ft)}let m=0;for(let w of this.wheels){let v=w.c,y=n.p,I=n.R,D=(v[0]-y[0])*I[1]+(v[1]-y[1])*I[4]+(v[2]-y[2])*I[7]+s.cg[1];if(w.end||(m=Pn(m,D-r.tuck[1],r.tuck[0]-D)),w.rise=D,D>s.rise){let O=w.ax.velAt(v,Mr),N=n.velAt(v,Di),B=(O[0]-N[0])*I[1]+(O[1]-N[1])*I[4]+(O[2]-N[2])*I[7],F=Pn(0,3e6*(D-s.rise)+4e3*B);n.force(v,I[1]*F,I[4]*F,I[7]*F),w.ax.force(v,-I[1]*F,-I[4]*F,-I[7]*F)}}if(r.hubs)for(let w of this.wheels){let v=n.R,y=w.a,I=y[0]*v[0]+y[1]*v[3]+y[2]*v[6],D=y[0]*v[2]+y[1]*v[5]+y[2]*v[8],O=ku(I,D)-(w.end?0:this.steer),N=vn(O)-.22;if(N>0){let B=[v[1],v[4],v[7]],F=w.ax,$=(F.w[0]-n.w[0])*B[0]+(F.w[1]-n.w[1])*B[1]+(F.w[2]-n.w[2])*B[2],H=-zu(O)*4e6*Yn(N,.6)-6e3*$;for(let st=0;st<3;st++)F.t[st]+=B[st]*H,n.t[st]-=B[st]*H}}let x=nn(a.steer,-1,1)*s.maxSteer*(1-.5*nn(m/r.tuck[2],0,1));if(r.gyro){let w=n.R,v=this.speed(),y=n.v[0]*w[2]+n.v[1]*w[5]+n.v[2]*w[8],I=n.w[0]*w[1]+n.w[1]*w[4]+n.w[2]*w[7];x=x/(1+Pn(0,v-30)*r.gyro[2]),v>12&&(x-=r.gyro[0]*I*Yn(1,v/60)+r.gyro[1]*ku(y,v)),x=nn(x,-s.maxSteer,s.maxSteer)}if(this.steer+=nn(x-this.steer,-r.servo*t,r.servo*t),r.hubs){let w=-r.arm.rack*Ln(this.steer);for(let v of this.links)v.rack!==void 0&&(v.c[2]=v.rack+w)}else if(e||!this.dl0||vn(this.steer-this.dl0[0])>.001){let w=this.steer;this.dl0=w>=0?[w,w,Cp(w,s)]:[w,-Cp(-w,s),w]}let g=a.high?r.gears.high:r.gears.low,p=a.brake>.05?0:nn(a.throttle,-1,1);this.gearI=(this.gearI??g.inertia)+(g.inertia-(this.gearI??g.inertia))*Yn(1,t*12);let S=nn(g.stall*(p-o.w/g.top),-g.stall,g.stall)*(r.coast&&a.high&&vn(p)<.03?r.coast:1),b=S,_=a.brake*r.hold[0]*(r.hand?1-.85*Yn(1,vn(this.steer)/(.6*s.maxSteer)):1)+(r.coast&&a.high&&vn(o.w)>3?0:1)*(vn(p)<.03?r.hold[1]:0)+r.hold[2],T=r.hand&&a.brake>.05,A=r.lock[0]-r.lock[1]*Yn(1,vn(this.steer)/(s.maxSteer*.8));for(let w=0;w<2;w++){let v=this.wheels[w*2],y=this.wheels[w*2+1],[I,D,O]=r.shaft,N=!w&&r.share&&a.brake<.05?D*r.share:D,B=this.diffs[w];if(T&&w){v.torque=y.torque=0,B.twist=o.ang-(v.ang+y.ang)/2,B.gap=(v.ang-y.ang)/2;continue}let F=o.ang-(v.ang+y.ang)/2-B.twist;if(vn(F)*I>N){let lt=zu(F)*N/I;B.twist+=F-lt,F=lt}let $=nn(I*F+O*(o.w-(v.w+y.w)/2),-N*1.2,N*1.2)/2,H=(v.ang-y.ang)/2-B.gap;if(vn(H)*I>A){let lt=zu(H)*A/I;B.gap+=H-lt,H=lt}let st=nn(I*H+r.lock[2]*(v.w-y.w),-A*1.2,A*1.2);v.torque=$-st,y.torque=$+st}for(let w of this.wheels){let v=w.ax.R,y=w.end||r.hubs?0:this.dl0[w.side<0?1:2];w.steer=y;let I=$n(y),D=Ln(y),O=r.hubs?0:w.side*(s.wheelZ-s.pinZ),N=D*O,B=r.hubs?0:w.side*s.pinZ+I*O,F=w.c,$=w.ax.p,H=w.a;F[0]=$[0]+v[0]*N+v[2]*B,F[1]=$[1]+v[3]*N+v[5]*B,F[2]=$[2]+v[6]*N+v[8]*B;let st=v[0]*I-v[2]*D,lt=v[3]*I-v[5]*D,ft=v[6]*I-v[8]*D;H[0]=v[0]*D+v[2]*I,H[1]=v[3]*D+v[5]*I,H[2]=v[6]*D+v[8]*I,w.fwd[0]=st,w.fwd[1]=lt,w.fwd[2]=ft;let Mt=w.torque;b-=Mt;let kt=r.hubs?n:w.ax;kt.t[0]+=H[0]*Mt,kt.t[1]+=H[1]*Mt,kt.t[2]+=H[2]*Mt;let Gt=Mt+this.tyre(w,t,e);if(w.w+=Gt/w.I*t,T&&w.end){let Z=r.hand*a.brake*t/w.I,j=nn(w.w,-Z,Z),yt=j*w.I/t;w.w-=j;for(let Tt=0;Tt<3;Tt++)w.ax.t[Tt]-=H[Tt]*yt}let jt=(2200+w.drag*34e3)*t/w.I;if(w.drag){let Z=w.ax.velAt(F,Mr),j=-420*w.drag;w.ax.force(F,Z[0]*j,Z[1]*j*.3,Z[2]*j)}}o.w+=b/this.gearI*t;let C=_*t/this.gearI;o.w-=nn(o.w,-C,C),o.torque=S,this.touchHull(t),this.loose.step(t),xr.settle(t),Pi.settle(t);for(let w of this.bodies)w.kick(t);this.solveLinks(t);for(let w of this.bodies)w.drift(t);o.ang+=o.w*t;for(let w of this.wheels)w.ang+=w.w*t}tyre(t,e,n){let{G:s,V:r}=this,o=r.rows,[a,c,l,h]=r.tyre,{grip:u,slide:d}=r,{c:f,a:m,fwd:x,stick:g,an:p,hot:S}=t,b=(Math.round(t.ang*Zn/(2*po))%Zn+Zn)%Zn,_=t.ax,T=_.p,A=t.flat,C=f[1]<-3,w=C&&f[2]>-66?gy:.92,v=0,y=0,I=0,D=0,O=0,N=0,B="",F=Yn(Le(f[0],f[1],f[2]),99);if(n&&(A[0][6]=A[1][6]=0),!t.near.length&&F>s.R+.3)return t.touch&&g.fill(0),t.touch=t.load=t.slip=t.drag=0,0;let $=m[1]*x[2]-m[2]*x[1],H=m[2]*x[0]-m[0]*x[2],st=m[0]*x[1]-m[1]*x[0],lt=$n(t.ang),ft=Ln(t.ang),Mt=_.v,kt=_.w;for(let Gt=0;Gt<Zn;Gt++){let jt=S[(Gt+b)%Zn];if(!jt.on){for(let P=0;P<yr;P++)g[Gt*yr+P]=0;continue}let Z=Vu[Gt],j=Hu[Gt],yt=Z*lt-j*ft,Tt=j*lt+Z*ft,Et=x[0]*Tt+$*yt,te=x[1]*Tt+H*yt,he=x[2]*Tt+st*yt;for(let P=0;P<yr;P++){let et=Gt*yr+P,K=o[P][1],J=o[P][0],Y=f[0]+Et*K+m[0]*J,ct=f[1]+te*K+m[1]*J,it=f[2]+he*K+m[2]*J,ht=Le(Y,ct,it),Ut=null;for(let an=0;an<jt.length;an++){let Mn=jt[an],Xe=Y-Mn.x,Hs=ct-Mn.y,si=it-Mn.z;if(Xe*Xe+Hs*Hs+si*si>Mn.reach*Mn.reach)continue;let Oa=Ds(Mn,Y,ct,it);Oa<ht&&(ht=Oa,Ut=Mn)}if(ht>=0){g[et]=0;continue}wa(Ut,Y,ct,it,ht);let Ft=ne[0],R=ne[1],M=ne[2],V=(Ut?Ut.mu:w)*(t.end&&r.tail&&this.in.high?r.tail*u:u),W=Y-Ft*ht-T[0],nt=ct-R*ht-T[1],q=it-M*ht-T[2],Pt=-(m[1]*he-m[2]*te)*K*t.w,pt=-(m[2]*Et-m[0]*he)*K*t.w,Rt=-(m[0]*te-m[1]*Et)*K*t.w,At=Mt[0]+kt[1]*q-kt[2]*nt+Pt,ot=Mt[1]+kt[2]*W-kt[0]*q+pt,xt=Mt[2]+kt[0]*nt-kt[1]*W+Rt,Ot=Ut&&Ut.body,Ct=Ot?Ot.soft:1,mt=et*3;Ot&&(Ot.velAt(_y(Y,ct,it),Di),At-=Di[0],ot-=Di[1],xt-=Di[2],g[et]&&(p[mt]+=Di[0]*e,p[mt+1]+=Di[1]*e,p[mt+2]+=Di[2]*e));let Wt=At*Ft+ot*R+xt*M,U=-ht,rt=Pn(0,a*U*Ap(Wt)*(1+14*Yn(U*U,.7))-c*Ct*(1+5*Pn(0,U-.5))*Wt);if(!rt){g[et]=0;continue}g[et]||(g[et]=1,p[mt]=Y,p[mt+1]=ct,p[mt+2]=it);let gt=p[mt]-Y,bt=p[mt+1]-ct,at=p[mt+2]-it,Q=gt*Ft+bt*R+at*M;gt-=Q*Ft,bt-=Q*R,at-=Q*M;let It=At-Wt*Ft,qt=ot-Wt*R,pe=xt-Wt*M,$t=l*gt-h*Ct*It,Ue=l*bt-h*Ct*qt,Ce=l*at-h*Ct*pe,go=Bu($t*$t+Ue*Ue+Ce*Ce),Mi=V*rt;if(go>Mi){let an=Mi*d/go;$t*=an,Ue*=an,Ce*=an,p[mt]=Y+$t/l,p[mt+1]=ct+Ue/l,p[mt+2]=it+Ce/l,I+=rt}$t+=Ft*rt,Ue+=R*rt,Ce+=M*rt,Ot?this.loose.push(Ut,Y,ct,it,-$t,-Ue,-Ce):Ut&&Ut.press&&Ut.press(Y,ct,it,rt),_.f[0]+=$t,_.f[1]+=Ue,_.f[2]+=Ce;let Tr=Y-Ft*ht-f[0],xo=ct-R*ht-f[1],_o=it-M*ht-f[2],Ni=(xo*Ce-_o*Ue)*m[0]+(_o*$t-Tr*Ce)*m[1]+(Tr*Ue-xo*$t)*m[2];if(_.t[0]+=nt*Ce-q*Ue-Ni*m[0],_.t[1]+=q*$t-W*Ce-Ni*m[1],_.t[2]+=W*Ue-nt*$t-Ni*m[2],v-=Ni,y+=rt,O+=V*rt,D++,Ut&&(B||=Ut.name,Ut.drag&&(N+=rt*Ut.drag)),n){let an=A[0],Mn=A[1],Xe=!an[6]||an[0]*Ft+an[1]*R+an[2]*M>.86?an:Mn,Hs=Xe[6]+=rt,si=rt/Hs;Xe[0]+=(Ft-Xe[0])*si,Xe[1]+=(R-Xe[1])*si,Xe[2]+=(M-Xe[2])*si,Xe[3]+=(W+T[0]-Xe[3])*si,Xe[4]+=(nt+T[1]-Xe[4])*si,Xe[5]+=(q+T[2]-Xe[5])*si}}}return t.load=y,t.touch=D,t.slip=y?I/y:0,t.mu=y?O/y:0,t.on=B||(D?C?"floor":"desk":""),t.drag=y?N/y:0,v}touchHull(){for(let t of this.hull){let e=t.b,n=e.out(t.l,Mr),s=this.bodies.indexOf(e),r=this.hullNear[s];if(n[1]>this.hullTop[s]){t.on=0;continue}let o=Le(n[0],n[1],n[2]),a=null;for(let c of r){let l=n[0]-c.x,h=n[1]-c.y,u=n[2]-c.z;if(l*l+h*h+u*u>c.reach*c.reach)continue;let d=Ds(c,n[0],n[1],n[2]);d<o&&(o=d,a=c)}o>=0?t.on=0:this.scuff(t,n,o,a,8e5,3e3,12e4)}for(let t of this.felt){let e=0;for(let s of t){let r=s.at(s.l,Mr),o=s.o;s.d=o?Ds(o,r[0],r[1],r[2]):Le(r[0],r[1],r[2]),s.d<-.02?e++:s.on=0}let n=4/Pn(4,e);if(e)for(let s of t)s.d<-.02&&this.scuff(s,s.at(s.l,Mr),s.d,s.o,s.K*n,s.D*n,2e5*n)}}scuff(t,e,n,s,r,o,a){let c=t.b;wa(s,e[0],e[1],e[2],n);let l=c.velAt(e,Di),h=s&&s.body,u=h?h.soft:1;if(h){h.velAt(e,Ra);for(let T=0;T<3;T++)l[T]-=Ra[T],t.on&&(t.an[T]+=Ra[T]*cs)}let d=l[0]*ne[0]+l[1]*ne[1]+l[2]*ne[2],f=Pn(0,(h?Yn(r,h.m*a):r)*-n*Ap(d)-(h?Yn(o,h.m*200):o)*d);h&&s.free&&(f=Yn(f,4e6+h.m*2e5)),t.on||(t.on=1,t.an[0]=e[0],t.an[1]=e[1],t.an[2]=e[2]);let m=[0,0,0],x=0;for(let T=0;T<3;T++)x+=(t.an[T]-e[T])*ne[T];for(let T=0;T<3;T++)m[T]=(t.an[T]-e[T]-x*ne[T])*26e4*u-(l[T]-d*ne[T])*700*u;let g=on(...m),p=.34*f;if(g>p){let T=p/g;for(let A=0;A<3;A++)m[A]*=T,t.an[A]=e[A]+m[A]/(26e4*u);this.scrape+=on(l[0]-d*ne[0],l[1]-d*ne[1],l[2]-d*ne[2])}let S=m[0]+ne[0]*f,b=m[1]+ne[1]*f,_=m[2]+ne[2]*f;h&&this.loose.push(s,e[0],e[1],e[2],-S,-b,-_),c.force(e,S,b,_)}solveLinks(t){let e=this.ch;for(let n of this.links){let s=n.ax,r=s.out(n.a,n.A),o=e.out(n.c,n.C),a=n.n,c=o[0]-r[0],l=o[1]-r[1],h=o[2]-r[2],u=Bu(c*c+l*l+h*h);a[0]=c/u,a[1]=l/u,a[2]=h/u;for(let d=0;d<3;d++)n.ra[d]=r[d]-s.p[d],n.rc[d]=o[d]-e.p[d];n.ca=Yl(n.ra,a,n.ca),n.cc=Yl(n.rc,a,n.cc),n.ja=Ip(s.J,n.ca,n.ja),n.jc=Ip(e.J,n.cc,n.jc),n.k=1/(s.im+e.im+Ca(n.ca,n.ja)+Ca(n.cc,n.jc)),n.b=.12/t*(u-n.len),this.push(n,n.P)}for(let n=0;n<9;n++)for(let s of this.links){let r=s.ax,o=(e.v[0]-r.v[0])*s.n[0]+(e.v[1]-r.v[1])*s.n[1]+(e.v[2]-r.v[2])*s.n[2]+Ca(s.cc,e.w)-Ca(s.ca,r.w),a=-(o+s.b)*s.k;s.P+=a,this.push(s,a)}}push(t,e){let n=this.ch,s=t.ax,r=t.n;for(let o=0;o<3;o++)n.v[o]+=r[o]*e*n.im,s.v[o]-=r[o]*e*s.im,n.w[o]+=t.jc[o]*e,s.w[o]-=t.ja[o]*e}},_y=(i,t,e)=>(ql[0]=i,ql[1]=t,ql[2]=e,ql),ql=[0,0,0],Mr=[0,0,0],Di=[0,0,0],Ra=[0,0,0],Vu=[],Hu=[];for(let i=0;i<Zn;i++)Vu.push($n(i/Zn*2*po)),Hu.push(Ln(i/Zn*2*po));var Yl=(i,t,e=[0,0,0])=>(e[0]=i[1]*t[2]-i[2]*t[1],e[1]=i[2]*t[0]-i[0]*t[2],e[2]=i[0]*t[1]-i[1]*t[0],e),Ca=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ip=(i,t,e=[0,0,0])=>(e[0]=i[0]*t[0]+i[1]*t[1]+i[2]*t[2],e[1]=i[3]*t[0]+i[4]*t[1]+i[5]*t[2],e[2]=i[6]*t[0]+i[7]*t[1]+i[8]*t[2],e);var Kl=class{constructor(t,e){this.k=new Set,this.on=e,this.throttle=this.steer=this.brake=0,this.high=!1,this.touch={steer:0,throttle:0,brake:0,high:!1},this.used=!1;let n={KeyW:"f",ArrowUp:"f",KeyS:"b",ArrowDown:"b",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",Space:"stop",ShiftLeft:"high",ShiftRight:"high"},s={KeyC:"camera",KeyL:"lights",KeyR:"recover",KeyT:"tidy",KeyG:"trails",KeyM:"sound",KeyV:"garage"},r=0,o=()=>{clearTimeout(r),r=0},a=()=>{o(),r=setTimeout(()=>{r=0,e.home()},900)};addEventListener("keydown",d=>{if(d.ctrlKey||d.metaKey||d.altKey||this.off&&!["KeyG","KeyM","KeyV"].includes(d.code))return;n[d.code]?(this.k.add(d.code),this.used=!0,d.preventDefault()):s[d.code]&&!d.repeat&&(e[s[d.code]](),d.code==="KeyR"&&a(),d.preventDefault())}),addEventListener("keyup",d=>{this.k.delete(d.code),d.code==="KeyR"&&o()});let c=()=>{this.k.clear(),Object.assign(this.touch,{steer:0,throttle:0,brake:0}),t.querySelectorAll(".pad i").forEach(d=>d.style.transform="")};this.clear=c,addEventListener("blur",c),document.addEventListener("visibilitychange",()=>document.hidden&&c()),this.map=n;let l=(d,f,m)=>{let x=d.querySelector("i"),g=null,p=b=>{let _=d.getBoundingClientRect(),T=(f?_.height:_.width)/2-30,A=f?-(b.clientY-_.top-_.height/2):b.clientX-_.left-_.width/2,C=Math.max(-1,Math.min(1,A/T));x.style.transform=f?`translateY(${-C*T}px)`:`translateX(${C*T}px)`,C=Math.abs(C)<.05?0:(C-Math.sign(C)*.05)/.95,m(C),d.setAttribute("aria-valuenow",Math.round(C*100))},S=b=>{b.pointerId===g&&(g=null,m(0),x.style.transform="",d.classList.remove("on"))};d.addEventListener("pointerdown",b=>{if(g===null){g=b.pointerId;try{d.setPointerCapture(g)}catch{}d.classList.add("on"),this.used=!0,p(b),b.preventDefault()}}),d.addEventListener("pointermove",b=>b.pointerId===g&&p(b));for(let b of["pointerup","pointercancel","lostpointercapture"])d.addEventListener(b,S)};l(t.querySelector("#steer"),0,d=>this.touch.steer=-d),l(t.querySelector("#gas"),1,d=>this.touch.throttle=d);let h=t.querySelector("#stop");h.addEventListener("pointerdown",d=>{this.touch.brake=1;try{h.setPointerCapture(d.pointerId)}catch{}d.preventDefault()});for(let d of["pointerup","pointercancel","lostpointercapture"])h.addEventListener(d,()=>this.touch.brake=0);let u=t.querySelector("#gear");u.addEventListener("click",()=>{this.touch.high=!this.touch.high,u.blur()});for(let[d,f]of[["#b-cam","camera"],["#b-light","lights"],["#b-rec","recover"],["#b-tidy","tidy"],["#b-trail","trails"],["#b-sound","sound"],["#b-car","garage"]]){let m=t.querySelector(d);if(f==="recover"){m.addEventListener("pointerdown",a);for(let x of["pointerup","pointercancel","pointerleave"])m.addEventListener(x,o)}m.addEventListener("click",()=>{e[f](),m.blur()})}t.addEventListener("contextmenu",d=>d.preventDefault())}free(t){this.off=t,this.clear()}is(t){for(let e of this.k)if(this.map[e]===t)return!0;return!1}update(t){if(this.off)return this.throttle=this.steer=this.brake=0,this;let e=this.touch,n=(o,a,c,l)=>{let h=(Math.abs(a)>Math.abs(o)&&a*o>=0?c:l)*t;return o+Math.max(-h,Math.min(h,a-o))},s=(this.is("f")?1:0)-(this.is("b")?1:0),r=(this.is("l")?1:0)-(this.is("r")?1:0);return this.throttle=e.throttle||n(this.throttle,s,3.2,9),this.steer=e.steer||n(this.steer,r,4.2,7),this.brake=this.is("stop")||e.brake?1:0,this.high=this.is("high")!==e.high,this}};var fn=i=>document.getElementById(i),Ui=fn("view"),vy=new URLSearchParams(location.search),jl=vy.has("dev"),{min:wr,max:us,abs:Bs,exp:Op,sin:Vs,cos:vi,atan2:bS,hypot:Fa,PI:Ia}=Math,hs=(i,t,e)=>wr(e,us(t,i)),Bp=i=>{fn("load").hidden=!0,fn("fatal").hidden=!1,fn("fatal-t").textContent=i},Re;try{Re=sp(Ui)}catch{throw Bp("Deskride needs WebGL 2. Try a current browser with hardware acceleration switched on."),new Error("webgl")}Ui.addEventListener("webglcontextlost",i=>{i.preventDefault(),Bp("The graphics were interrupted. Reload to carry on.")});var Kn=new Yi,Ae=new Qe(34,1,.6,700),Je=new Ol,Ku=rp(Kn,Re),ks=up(Kn,Re),Yt=new $l,Xu={buggy:()=>import("./buggy-JTPQODTM.js"),monster:()=>import("./monster-B4TZAL52.js"),rally:()=>import("./rally-4YE2LZXP.js"),drift:()=>import("./drift-ZEZQT27E.js")},br={},kp={read(){try{return localStorage.getItem("deskride-rc")}catch{return null}},write(i){try{localStorage.setItem("deskride-rc",i)}catch{}}};async function qu(i){if(br[i])return br[i];let t=Xu[i]&&await Xu[i](),e=t?t.spec:Jl,n=Yt.kit(e),s=t?t.rig({...Cs,Truck:ba,aim:Sa,stretch:zl,bolt:Rn,surface:Ge,BufferAttribute:xe,BufferGeometry:Me,BackSide:ze,DoubleSide:hn,Group:ie,Matrix4:se,Mesh:re,MeshStandardMaterial:Ee,PlaneGeometry:ke,SphereGeometry:Ss,TorusGeometry:hi,Vector3:L,canvasTex:Li,PHONE:en,scene:Kn,phys:n},e,t.look):new ba(Kn,n);return s.phys=Yt,s.root.visible=!1,br[i]={spec:e,truck:s}}var We;{let i,t=kp.read();if(Xu[t])try{i=await qu(t)}catch{}i||=await qu("crawler"),We=i.truck,We.root.visible=!0,i.spec!==Jl&&(Yt.fit(i.spec),Yt.restart())}Ku.sun.shadow.autoUpdate=!0;var zs=1,yy=2;function Na(){Je.u.taps.value=Math.round(Je.taps*(.4+.6*zs));let i=innerWidth,t=innerHeight,e=Math.sqrt((en?15e5:37e5)/(i*t)),n=wr(devicePixelRatio||1,yy,e)*zs;Re.setPixelRatio(n),Re.setSize(i,t,!1),Je.size(us(2,Math.floor(i*n)),us(2,Math.floor(t*n)),4),Ae.aspect=i/t,Ae.updateProjectionMatrix()}addEventListener("resize",Na);Na();function My([i,t,e]){let n=us(.4,-3.2-t),s=(o,a,c)=>(o-a)/Fa(o-a,n)-(o-c)/Fa(o-c,n),r=hs((.25*s(i,Dt.x0,Dt.x1)*s(e,Dt.z0,Dt.z1)-.06)/.34,0,1);return t<-3.2?r*r*(3-2*r):0}function Lp(i,t,e,n,s){for(let r=4;r<34;r+=1.5)if(_n(An,i+vi(n)*vi(s)*r,t+Vs(s)*r,e-Vs(n)*vi(s)*r)<.4)return 1;return 0}var by=matchMedia("(prefers-reduced-motion:reduce)"),Dp=["Chase","Tyre","Orbit"],tt={sw:0,up:0,mode:0,yaw:0,pitch:0,zoom:1,ox:0,oy:0,drag:0,pos:new L,at:new L,head:0,snap:!0,orbit:2.35,orbitP:.2},ii=new L,yn=new L,Jn=new L,Ua=new L,Pa=new L;function Up(i,t){for(let n=0;n<8;n++){let s=pi(i.x,i.y,i.z);if(s>=t)return;let r=pi(i.x+.1,i.y,i.z)-s,o=pi(i.x,i.y+.1,i.z)-s+.004,a=pi(i.x,i.y,i.z+.1)-s,c=us(Fa(r,o,a),.03),l=wr(6,t-s+.03)/c;i.x+=r*l,i.y+=o*l,i.z+=a*l}}function Qu(i){let t=Yt.ch.p,e=Ae.aspect<.8?1.45:Ae.aspect<1.2?1.2:1,n=hs(Yt.up(),0,1),s=p=>tt.snap?1:1-Op(-i*p),r=Yt.yaw(),o=((r-tt.head)%(2*Ia)+3*Ia)%(2*Ia)-Ia;Bs(Yt.ch.R[3])<.93&&n>.05&&(tt.head+=o*s(3.4)),!tt.drag&&tt.mode===0&&(tt.ox*=1-s(1.6)*(Bs(Yt.speed())>3?1:0),tt.oy*=1-s(1.6)*(Bs(Yt.speed())>3?1:0)),Je.u.gain.value+=(.86*(1+1.5*Math.sqrt(My(t)))-Je.u.gain.value)*s(1.8);let a=34,c,l,h,u,d=19,f=Yt.V.eye||1,m=tt.show?2:tt.mode;if(tt.show&&!by.matches&&(tt.orbit+=i*.32),m===0){let p=Bs(t[0])<24&&t[2]<-9&&t[2]>-34&&Math.sin(tt.head)>.5?1:0;tt.type=(tt.type??0)+(p-(tt.type??0))*s(2.2),l=tt.head+Ia+.3+tt.ox,tt.board=(tt.board??0)+((t[1]>0&&Fa(t[0]-de.x,t[2]-de.z)<50?us(Lp(t[0],t[1]-2.4,t[2],l,.2),Lp(t[0],t[1]-2.4,t[2],l,.34)):0)-(tt.board??0))*s(1.6),h=hs(.2-.11*tt.type+.6*tt.board+tt.oy,.03,1.3),u=(33*f+7*tt.type)*tt.zoom*e,ii.set(t[0],t[1]+.8+4.4*tt.type,t[2]),x(),ii.y-=1.5,ii.addScaledVector(Ua.set(vi(tt.head),0,-Vs(tt.head)),3.4)}else if(m===1){let p=Yt.wheels[0].c;l=tt.head+.62+tt.ox,h=hs(.07+tt.oy,-.02,1.2),u=15.5*f*tt.zoom*e,d=11*f,a=36,ii.set(p[0],p[1]+1,p[2]).lerp(Ua.set(...t),.3),x()}else tt.show&&Ae.aspect<1&&(a=50),l=tt.orbit+tt.ox,h=hs(tt.orbitP+tt.oy,.02,1.45),u=(tt.show?Ae.aspect<1?38:27:31)*f*tt.zoom*e,ii.set(t[0],t[1]+.4,t[2]),x();function x(){let p=(_,T)=>g(vi(_)*vi(T),Vs(T),-Vs(_)*vi(T),u);d=wr(d,u);let S=0,b=0;if(p(l,h)<d){let _=1e9;for(let T=-7;T<=7;T++)for(let A of[0,.35,.8]){let C=T*.4,w=wr(h+A,1.4)-h,v=Bs(C)+A*1.2+.5*(Bs(C-tt.sw)+Bs(w-tt.up));v<_&&(v+=us(0,d-p(l+C,h+w))),v<_&&(_=v,S=C,b=w)}}tt.sw+=(S-tt.sw)*s(5),tt.up+=(b-tt.up)*s(5),l+=tt.sw,h+=tt.up,Jn.set(vi(l)*vi(h),Vs(h),-Vs(l)*vi(h)),Pa.copy(ii),yn.copy(ii).addScaledVector(Jn,p(l,h))}function g(p,S,b,_){let T=th?5:_,A=t[1]<-4;for(;T<_;T+=.8){let C=ii.x+p*T,w=ii.y+S*T,v=ii.z+b*T;if(mi(xa,C,w,v)<1.3||(A?Le(C,w,v):v-gr.z0)<1.3)return T-.8}return _}if(t[1]<-4)Up(yn,1.25);else if(yn.x>Dt.x0-3&&yn.x<Dt.x1+3&&yn.z>Dt.z0-3&&yn.z<Dt.z1+3)for(let p=0;p<12;p++){let S=pi(yn.x,yn.y,yn.z);if(S>=1.25)break;yn.y+=1.27-S}else yn.y<1.2&&(yn.y=1.2);tt.pos.lerp(yn,s(tt.mode===0?6:9)),tt.at.lerp(ii,s(tt.mode===0?11:13));{ii.copy(Pa),Jn.copy(tt.pos).sub(Pa);let p=Jn.length(),S=g(Jn.x/p,Jn.y/p,Jn.z/p,p);Jn.divideScalar(p),S<p&&(S<10&&yn.distanceTo(Pa)>S+2?tt.pos.copy(yn):tt.pos.copy(Pa).addScaledVector(Jn,S)),Jn.copy(tt.pos).sub(Ua.set(...t)).normalize(),Jn.y=us(Jn.y,.15);for(let b=0;b<12;b++){let _=pi(tt.pos.x,tt.pos.y,tt.pos.z),T=mi(Yt.solids,tt.pos.x,tt.pos.y,tt.pos.z);if(_<.9&&(t[1]<-4?Up(tt.pos,.95):tt.pos.y+=.92-_),T<2&&tt.pos.addScaledVector(Jn,2.1-T),_>=.9&&T>=2)break}}t[1]>=-4&&tt.pos.y<1.1&&pi(tt.pos.x,tt.pos.y,tt.pos.z)<1&&(tt.pos.y+=1-pi(tt.pos.x,tt.pos.y,tt.pos.z)),tt.snap=!1,Ae.position.copy(tt.pos),Ae.lookAt(tt.at),Ae.fov!==a&&(Ae.fov=a,Ae.updateProjectionMatrix()),c=tt.pos.distanceTo(Ua.set(...t))-(m===1?4:1.5),Je.u.focus.value+=(c-Je.u.focus.value)*s(8),We.dist=c}{let i=new Map,t=0;Ui.addEventListener("pointerdown",n=>{i.set(n.pointerId,[n.clientX,n.clientY]);try{Ui.setPointerCapture(n.pointerId)}catch{}tt.drag=i.size}),Ui.addEventListener("pointermove",n=>{let s=i.get(n.pointerId);if(!s)return;let r=n.clientX-s[0],o=n.clientY-s[1];if(s[0]=n.clientX,s[1]=n.clientY,i.size===2){let[c,l]=[...i.values()],h=Fa(c[0]-l[0],c[1]-l[1]);t&&(tt.zoom=hs(tt.zoom*t/h,.5,1.9)),t=h;return}tt.ox-=r*.0062;let a=tt.oy+o*.0048;tt.oy=hs(a,-.3,1.25)});let e=n=>{i.delete(n.pointerId),tt.drag=i.size,t=0};Ui.addEventListener("pointerup",e),Ui.addEventListener("pointercancel",e),Ui.addEventListener("wheel",n=>{tt.zoom=hs(tt.zoom*Op(n.deltaY*.0011),.5,1.9),n.preventDefault()},{passive:!1})}var Yu=0,Dn=(i,t=1.6)=>{fn("toast").textContent=i,fn("toast").classList.add("on"),Yu=t},ju={camera(){tt.mode=(tt.mode+1)%3,tt.ox=tt.oy=0,tt.mode===2&&(tt.orbit=tt.head+2.35-1.7),Dn(Dp[tt.mode]+" camera"),fn("b-cam").setAttribute("aria-label","Camera: "+Dp[tt.mode])},lights(){We.lit=!We.lit,fn("b-light").setAttribute("aria-pressed",We.lit),Dn(We.lit?"Lights on":"Lights off")},recover(){Yt.recover(),Un?.trails.recovered(),Dn("Back on its wheels")},home(){Un?.trails.gate?(Un.trails.back(),Dn(Un.trails.live?"Back to the last gate":"Back to the start of the trail")):(Yt.restart(),Dn("Back on the desk")),tt.snap=!0},tidy(){Yt.loose.tidy(),Dn("Everything back in place")},trails(){Un?Un.list():Dn("Trails are still loading")},garage(){Ql?Ql.toggle():Dn("The garage is still loading")},sound(){if(!Sr)return;let i=Sr.toggle();zp(i),Dn(i?"Sound on":"Sound off")}},Un,Sr,Ql,zp=i=>{fn("b-sound").setAttribute("aria-pressed",i)},Zu={read(){try{return localStorage.getItem("deskride-sound")!=="off"}catch{return!0}},write(i){try{localStorage.setItem("deskride-sound",i?"on":"off")}catch{}}};zp(Zu.read());var yi=new Kl(document.body,ju),La=null,Fp=!1,Gu=0;function Vp(i){yi.high!==La&&(La=yi.high,fn("gear").textContent=La?"High":"Low",fn("gear").classList.toggle("high",La),fn("gear").setAttribute("aria-pressed",La)),Yu>0&&(Yu-=i)<=0&&fn("toast").classList.remove("on");let t=Yt.over>.9;t!==Fp&&(Fp=t,fn("b-rec").classList.toggle("ask",t),t&&Dn(en?"Tipped over. Tap recover":"Tipped over. Press R",4)),Gu<6&&(Gu+=Bs(Yt.speed())*i/6,Gu>=6&&fn("keys").classList.add("gone"))}var $u=0,Da=0,Hp=!0,Wu=0;function Gp(i){yi.update(i),Object.assign(Yt.in,{throttle:yi.throttle,steer:yi.steer,brake:yi.brake,high:yi.high}),Yt.update(i);let t=Yt.ch.p[1];if(t<Xn-20||t<-45&&!Fi){let e=Un?.trails.gate;e?Un.trails.back():Yt.restart(),tt.snap=!0,Dn(e?"Over the edge. Back to the last gate":"Off the desk. Set back at the start",2.4)}Un?.tick(i),Sr?.voice?.tick(i,Yt,Ae),Fi&&!Np&&!Un?.trails.trail&&t<-40&&(Np=!0,Dn(en?"On the floor. Hold recover to go back up":"On the floor. Hold R to go back up",5))}fi.solid=0;fi.open=!1;var th,Fi,mo,Np=!1;function td(i){ks.follow(),th?.tick(i),Fi?.tick(Yt.ch.p),mo?.tick(i),We.sync(i,Yt.in),Qu(i),Ku.follow(Ua.set(Yt.ch.p[0]+vi(tt.head)*6,Yt.ch.p[1]<-2?Yt.ch.p[1]-3.3:0,Yt.ch.p[2]-Vs(tt.head)*6)),Je.u.time.value=(Je.u.time.value+7.13)%97,Re.info.reset(),Je.render(Re,Kn,Ae)}function Wp(i){if(requestAnimationFrame(Wp),!Hp)return;let t=i-$u;$u=i;let e=wr(.05,t/1e3);t>0&&(Gp(e),Vp(e),td(e)),Wu++,!jl&&Wu>40&&t<250&&(Da+=(t-Da)*.06,Wu%45===0&&(Da>21.5&&zs>.5?(zs=us(.5,zs*hs(Math.sqrt(17/Da),.7,.9)),Na()):Da<12&&zs<1&&(zs=wr(1,zs*1.08),Na())))}Re.debug.checkShaderErrors=jl;Yt.update(.05);We.sync(.016,Yt.in);Qu(.016);Re.setRenderTarget(Je.rt);Re.compile(Kn,Ae);Re.setRenderTarget(null);Re.compile(Je.scene,Je.cam);await new Promise(i=>{let t=[...Re.info.programs],e=()=>t.every(n=>n.isReady())?i():setTimeout(e,8);e()});td(.016);await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i)));fn("load").hidden=!0;document.body.dataset.ready="1";Ui.focus({preventScroll:!0});$u=performance.now();performance.mark("deskride:play");requestAnimationFrame(Wp);var ls=i=>new Promise(t=>setTimeout(async()=>{await i(),t()},60)),Sy=(async()=>{let i=import("./station-ASUHBNNV.js"),t=import("./detail-V6T4J4K3.js");t.catch(()=>{}),await ls(async()=>{th=await(await i).buildStation({desk:ks,scene:Kn,cam:Ae,renderer:Re,target:Je.rt},{...Cs,canvasTex:Li,capGeo:Uu,seat:os,PHONE:en,surface:Ge,U:ni,BufferAttribute:xe,BufferGeometry:Me,DoubleSide:hn,DynamicDrawUsage:jh,Group:ie,InstancedMesh:bs,Matrix4:se,Mesh:re,MeshBasicMaterial:Tn,MeshStandardMaterial:Ee,Object3D:ye,PlaneGeometry:ke,Quaternion:je,Vector3:L,capTop:Ps,events:ma,KU:es,keyboard:xr,LAMP:xn,MAT:tn,MUG:pr,NOTE:ts,panel:Tu,pedal:Pi,PHONES:Ii,POT:fr,props:He,SAW:de,saw:An,SCREEN:ji,SHELF:Nl,SPEAKERS:Eu}),Yt.reveal(1),document.body.dataset.station="1"}),import("./sound-R2VXWXZO.js").then(r=>{Sr=r.live(Zu.read,Zu.write),yi.used&&Sr.start(),document.body.dataset.sound="1"}).catch(()=>{});let e=import("./room-JR6X2EIE.js");e.catch(()=>{}),await ls(()=>ks.refine(0));let n=await t;Ju=()=>{br.crawler&&!br.crawler.full&&(br.crawler.full=!0,n.addDetail(br.crawler.truck,{...Cs,bolt:Rn},Li,{Mesh:re,MeshStandardMaterial:Ee,PlaneGeometry:ke,RingGeometry:jo,TorusGeometry:hi}))},await ls(Ju),await ls(async()=>{Ql=(await import("./garage-W4K3SL2T.js")).open({now:()=>Yt.V.id,wear:Xp,toast:Dn,show:wy})}),await ls(()=>ks.refine(2)),await ls(()=>ks.refine(1)),await ls(async()=>{Fi=await(await e).buildRoom({desk:ks,scene:Kn,cam:Ae,renderer:Re,target:Je.rt,world:_a},{...Cs,canvasTex:Li,seat:os,PHONE:en,Quaternion:je,Vector3:L,surface:Ge,SUN:rs,U:ni,WINDOW:Pu,BufferAttribute:xe,BufferGeometry:Me,Color:Zt,DataTexture:ei,distTo:mi,DoubleSide:hn,FLOOR:Xn,Group:ie,InstancedMesh:bs,LinearFilter:Be,Matrix4:se,Mesh:re,MeshBasicMaterial:Tn,MeshStandardMaterial:Ee,Object3D:ye,PlaneGeometry:ke,RGFormat:eo,ROOM:gr}),Yt.loose.add(Fi.layout.placed.filter(r=>r.free)),Yt.reveal(2),document.body.dataset.room="1"}),performance.mark("deskride:room"),Fi.shadeFloor().catch(()=>{});let s=import("./outside-7LAIM5TE.js");s.catch(()=>{}),await ls(async()=>{mo=await(await s).buildOutside({desk:ks,scene:Kn,cam:Ae,renderer:Re,target:Je.rt,world:_a,room:Fi},{...Cs,BackSide:ze,canvasTex:Li,seat:os,PHONE:en,Quaternion:je,Vector3:L,surface:Ge,SUN:rs,U:ni,NOISE:va,late:fi,BufferAttribute:xe,BufferGeometry:Me,Color:Zt,DataTexture:ei,distTo:mi,DoubleSide:hn,FLOOR:Xn,Group:ie,InstancedMesh:bs,LinearFilter:Be,Matrix4:se,Mesh:re,MeshBasicMaterial:Tn,MeshStandardMaterial:Ee,Object3D:ye,PlaneGeometry:ke,RGFormat:eo,ShaderMaterial:sn,SphereGeometry:Ss}),xa.push(...mo.layout.tall),Yt.loose.add(mo.layout.placed.filter(r=>r.free)),Yt.reveal(3),Fi.shadeFloor().then(mo.shade).catch(()=>{}),document.body.dataset.yard="1"}),await ls(async()=>{Un=await(await import("./gates-Q4LU6TGI.js")).buildGates({desk:ks,scene:Kn,cam:Ae,renderer:Re,target:Je.rt,world:_a,room:Fi,phys:Yt,input:yi,light:()=>{We.lit||ju.lights()},toast:Dn,snap:()=>{tt.snap=!0},sound:()=>jl&&window.DR.voice||Sr?.voice},{...Cs,AdditiveBlending:sr,canvasTex:Li,DoubleSide:hn,Group:ie,InstancedMesh:bs,Matrix4:se,Mesh:re,MeshBasicMaterial:Tn,Object3D:ye,PHONE:en,PlaneGeometry:ke,seat:os,surface:Ge,Vector3:L}),document.body.dataset.trails="1"}),performance.mark("deskride:full"),document.body.dataset.full="1"})().catch(i=>console.warn("Optional detail did not load",i)),Ju=()=>{};async function Xp(i){let t=await qu(i);if(t.truck===We)return;Ju(),t.truck.lit=We.lit,We.root.visible=!1,t.truck.root.visible=!0,Re.setRenderTarget(Je.rt);let e=Re.extensions.has("KHR_parallel_shader_compile")?Re.compileAsync(t.truck.root,Ae,Kn).catch(()=>{}):Re.compile(t.truck.root,Ae,Kn);Re.setRenderTarget(null),We.root.visible=!0,t.truck.root.visible=!1,await e,We.root.visible=!1,Yt.swap(t.spec),We=t.truck,We.root.visible=!0;let n=Un?.trails.trail;n&&(Un.trails.start(n.id),tt.snap=!0),We.sync(.016,Yt.in),kp.write(i)}function wy(i,t){tt.show=i,tt.ox=tt.oy=0,tt.zoom=1,i?(tt.orbit=tt.head+.75,Ae.setViewOffset(innerWidth,innerHeight,0,Math.min(t,innerHeight*.6)/2,innerWidth,innerHeight)):(Ae.clearViewOffset(),Ui.focus({preventScroll:!0})),yi.free(i)}jl&&(window.DR={choose:Xp,get garage(){return Ql},ready:Sy,late:fi,get station(){return th},get room(){return Fi},get yard(){return mo},get gates(){return Un},get audio(){return Sr},Sound:()=>import("./sound-R2VXWXZO.js"),phys:Yt,get truck(){return We},cam:Ae,c:tt,input:yi,act:ju,lensGap:()=>{let i=tt.pos,t=!1;for(let e=.05;e<1;e+=.03){let[n,s,r]=Yt.ch.p,o=[n+(i.x-n)*e,s+(i.y-s)*e,r+(i.z-r)*e];mi(xa,...o)<0&&(t=!0)}return{truck:mi(Yt.solids,i.x,i.y,i.z),world:pi(i.x,i.y,i.z),blocked:t}},lens:Je,renderer:Re,scene:Kn,light:Ku,pause:i=>{Hp=!i},step(i,t=1/60){for(let e=0;e<i;e++)Gp(t),Vp(t),We.sync(t,Yt.in),Qu(t)},draw:td,size:Na});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
