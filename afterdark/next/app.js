/* three.js: MIT, copyright three.js authors. Built from src/ by build.mjs */
var $d=0,Uu=1,Kd=2;var fa=1,Gl=2,wi=3,Oi=0,en=1,Ie=2,Hi=0,zs=1,da=2,Fu=3,Nu=4,Jd=5,hs=100,jd=101,Qd=102,tp=103,ep=104,np=200,ip=201,sp=202,rp=203,gl=204,xl=205,op=206,ap=207,lp=208,cp=209,hp=210,up=211,fp=212,dp=213,pp=214,Wl=0,ql=1,Xl=2,Os=3,Yl=4,Zl=5,$l=6,Kl=7,zu=0,mp=1,gp=2,Vi=0,xp=1,yp=2,_p=3,Jl=4,vp=5,Mp=6,bp=7,vu="attached",wp="detached",Ou=300,$s=301,Ks=302,jl=303,Ql=304,pa=306,us=1e3,cs=1001,yl=1002,bn=1003,Sp=1004;var ma=1005;var li=1006,tc=1007;var Si=1008;var ui=1009,ku=1010,Bu=1011,zr=1012,ec=1013,gs=1014,Sn=1015,Or=1016,nc=1017,ic=1018,kr=1020,Hu=35902,Vu=35899,Gu=1021,Wu=1022,fn=1023,Ar=1026,Br=1027,sc=1028,rc=1029,qu=1030,oc=1031;var ac=1033,ga=33776,xa=33777,ya=33778,_a=33779,lc=35840,cc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37808,gc=37809,xc=37810,yc=37811,_c=37812,vc=37813,Mc=37814,bc=37815,wc=37816,Sc=37817,Ec=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Ic=36494,Pc=36495,Lc=36283,Dc=36284,Uc=36285,Fc=36286;var Ao=2300,_l=2301,ml=2302,Mu=2400,bu=2401,wu=2402;var Ep=3200,Hr=3201;var Xu=0,Tp=1,Gi="",ze="srgb",ks="srgb-linear",Ro="linear",fe="srgb";var Ns=7680;var Su=519,Ap=512,Rp=513,Cp=514,Yu=515,Ip=516,Pp=517,Lp=518,Dp=519,Eu=35044,Vr=35048;var Zu="300 es",ai=2e3,Co=2001;var ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vh=Math.PI/180,Io=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Z0(i,t){return(i%t+t)%t}function Gh(i,t,e){return(1-e)*i+e*t}function po(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),S=Math.atan2(M,p*_);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let y=a*_;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wh.copy(this).projectOnVector(t),this.sub(Wh)}reflect(t){return this.sub(Wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new L,dd=new ye,Gt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],M=s[2],S=s[5],E=s[8];return r[0]=o*x+a*_+c*M,r[3]=o*g+a*v+c*S,r[6]=o*p+a*y+c*E,r[1]=l*x+h*_+u*M,r[4]=l*g+h*v+u*S,r[7]=l*p+h*y+u*E,r[2]=f*x+d*_+m*M,r[5]=f*g+d*v+m*S,r[8]=f*p+d*y+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qh.makeScale(t,e)),this}rotate(t){return this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qh=new Gt;function $u(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){let i=Po("canvas");return i.style.display="block",i}var pd={};function Rr(i){i in pd||(pd[i]=!0,console.warn(i))}function Fp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var md=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $0(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:md,fromXYZ:gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:md,fromXYZ:gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var oe=$0();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Po("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Po("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},K0=0,Cr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xh(s[o].image)):r.push(Xh(s[o]))}else r=Xh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var J0=0,Yh=new L,Qe=class i extends ki{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cs,s=cs,r=li,o=Si,a=fn,c=ui,l=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Js(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ou;Qe.DEFAULT_ANISOTROPY=1;var ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(d+1)/2,M=(p+1)/2,S=(h+f)/4,E=(u+x)/4,C=(m+g)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=E/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=E/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Ml{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lo=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),qa.subVectors(this.max,mo),dr.subVectors(t.a,mo),pr.subVectors(t.b,mo),mr.subVectors(t.c,mo),ns.subVectors(pr,dr),is.subVectors(mr,pr),Ls.subVectors(dr,mr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ls.z,Ls.y,ns.z,0,-ns.x,is.z,0,-is.x,Ls.z,0,-Ls.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ls.y,Ls.x,0];return!Zh(e,dr,pr,mr,qa)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,dr,pr,mr,qa))?!1:(Xa.crossVectors(ns,is),e=[Xa.x,Xa.y,Xa.z],Zh(e,dr,pr,mr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new L,new L,new L,new L,new L,new L,new L,new L],si=new L,Wa=new ci,dr=new L,pr=new L,mr=new L,ns=new L,is=new L,Ls=new L,mo=new L,qa=new L,Xa=new L,Ds=new L;function Zh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=t.dot(Ds),l=e.dot(Ds),h=n.dot(Ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var j0=new ci,go=new L,$h=new L,Ve=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):j0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add($h)),this.expandByPoint(go.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Di=new L,Kh=new L,Ya=new L,ss=new L,Jh=new L,Za=new L,jh=new L,Ir=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kh.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(Kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ya),a=ss.dot(this.direction),c=-ss.dot(Ya),l=ss.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kh).addScaledVector(Ya,f),d}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){Jh.subVectors(e,t),Za.subVectors(n,t),jh.crossVectors(Jh,Za);let o=this.direction.dot(jh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,t);let c=a*this.direction.dot(Za.crossVectors(ss,Za));if(c<0)return null;let l=a*this.direction.dot(Jh.cross(ss));if(l<0||c+l>o)return null;let h=-a*ss.dot(jh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q0,t,tg)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),rs.crossVectors(n,Un),rs.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),rs.crossVectors(n,Un)),rs.normalize(),$a.crossVectors(Un,rs),s[0]=rs.x,s[4]=$a.x,s[8]=Un.x,s[1]=rs.y,s[5]=$a.y,s[9]=Un.y,s[2]=rs.z,s[6]=$a.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],v=n[7],y=n[11],M=n[15],S=s[0],E=s[4],C=s[8],b=s[12],w=s[1],A=s[5],I=s[9],F=s[13],N=s[2],k=s[6],O=s[10],G=s[14],U=s[3],W=s[7],$=s[11],et=s[15];return r[0]=o*S+a*w+c*N+l*U,r[4]=o*E+a*A+c*k+l*W,r[8]=o*C+a*I+c*O+l*$,r[12]=o*b+a*F+c*G+l*et,r[1]=h*S+u*w+f*N+d*U,r[5]=h*E+u*A+f*k+d*W,r[9]=h*C+u*I+f*O+d*$,r[13]=h*b+u*F+f*G+d*et,r[2]=m*S+x*w+g*N+p*U,r[6]=m*E+x*A+g*k+p*W,r[10]=m*C+x*I+g*O+p*$,r[14]=m*b+x*F+g*G+p*et,r[3]=_*S+v*w+y*N+M*U,r[7]=_*E+v*A+y*k+M*W,r[11]=_*C+v*I+y*O+M*$,r[15]=_*b+v*F+y*G+M*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,v=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,y=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,M=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,S=e*_+n*v+s*y+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=_*E,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*E,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*E,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*E,t[4]=v*E,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*E,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*E,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*E,t[8]=y*E,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*E,t[12]=M*E,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*E,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*E,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=c*l,v=c*h,y=c*u,M=n.x,S=n.y,E=n.z;return s[0]=(1-(x+p))*M,s[1]=(d+y)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+v)*E,s[9]=(g-_)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ri.copy(this);let l=1/r,h=1/o,u=1/a;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,e.setFromRotationMatrix(ri),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===ai)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Co)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ai,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===ai)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Co)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gr=new L,ri=new wt,Q0=new L(0,0,0),tg=new L(1,1,1),rs=new L,$a=new L,Un=new L,xd=new wt,yd=new ye,tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},eg=0,_d=new L,xr=new ye,Ui=new wt,Ka=new L,xo=new L,ng=new L,ig=new ye,vd=new L(1,0,0),Md=new L(0,1,0),bd=new L(0,0,1),wd={type:"added"},sg={type:"removed"},yr={type:"childadded",child:null},Qh={type:"childremoved",child:null},Oe=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new tn,n=new ye,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Gt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(vd,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vd,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(xo,Ka,this.up):Ui.lookAt(Ka,xo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ui),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sg),Qh.child=t,this.dispatchEvent(Qh),Qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new L(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new L,Fi=new L,tu=new L,Ni=new L,_r=new L,vr=new L,Sd=new L,eu=new L,nu=new L,iu=new L,su=new ee,ru=new ee,ou=new ee,ls=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),oi.subVectors(t,e),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){oi.subVectors(s,e),Fi.subVectors(n,e),tu.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Fi),c=oi.dot(tu),l=Fi.dot(Fi),h=Fi.dot(tu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return su.setScalar(0),ru.setScalar(0),ou.setScalar(0),su.fromBufferAttribute(t,e),ru.fromBufferAttribute(t,n),ou.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(su,r.x),o.addScaledVector(ru,r.y),o.addScaledVector(ou,r.z),o}static isFrontFacing(t,e,n,s){return oi.subVectors(n,e),Fi.subVectors(t,e),oi.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),oi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),vr.subVectors(r,n),eu.subVectors(t,n);let c=_r.dot(eu),l=vr.dot(eu);if(c<=0&&l<=0)return e.copy(n);nu.subVectors(t,s);let h=_r.dot(nu),u=vr.dot(nu);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(_r,o);iu.subVectors(t,r);let d=_r.dot(iu),m=vr.dot(iu);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(vr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Sd.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Sd,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(_r,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function au(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Z0(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=au(o,r,t+1/3),this.g=au(o,r,t),this.b=au(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return oe.workingToColorSpace(rn.copy(this),t),Math.round(te(rn.r*255,0,255))*65536+Math.round(te(rn.g*255,0,255))*256+Math.round(te(rn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=ze){oe.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(Ja);let n=Gh(os.h,Ja.h,e),s=Gh(os.s,Ja.s,e),r=Gh(os.l,Ja.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Nt;Nt.NAMES=Np;var rg=0,Bi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=zs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new L,ja=new ft,og=0,Bt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=po(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=po(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=po(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=po(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Eu&&(t.usage=this.usage),t}};var Uo=class extends Bt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fo=class extends Bt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Bt{constructor(t,e,n){super(new Float32Array(t),e,n)}},ag=0,Gn=new wt,lu=new Oe,Mr=new L,Fn=new ci,yo=new ci,$e=new L,de=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($u(t)?Fo:Uo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yo.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Fn.min,yo.min),Fn.expandByPoint($e),$e.addVectors(Fn.max,yo.max),Fn.expandByPoint($e)):(Fn.expandByPoint(yo.min),Fn.expandByPoint(yo.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$e.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(t,l),$e.add(Mr)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;let l=new L,h=new L,u=new L,f=new ft,d=new ft,m=new ft,x=new L,g=new L;function p(C,b,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[C].add(x),a[b].add(x),a[w].add(x),c[C].add(g),c[b].add(g),c[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){let w=_[C],A=w.start,I=w.count;for(let F=A,N=A+I;F<N;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new L,y=new L,M=new L,S=new L;function E(C){M.fromBufferAttribute(s,C),S.copy(M);let b=a[C];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(S,b);let A=y.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,A)}for(let C=0,b=_.length;C<b;++C){let w=_[C],A=w.start,I=w.count;for(let F=A,N=A+I;F<N;F+=3)E(t.getX(F+0)),E(t.getX(F+1)),E(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new wt,Us=new Ir,Qa=new Ve,Td=new L,tl=new L,el=new L,nl=new L,cu=new L,il=new L,Ad=new L,sl=new L,Zt=class extends Oe{constructor(t=new de,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(cu.fromBufferAttribute(u,t),o?il.addScaledVector(cu,h):il.addScaledVector(cu.sub(e),h))}e.add(il)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Qa.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Qa,Td)===null||Us.origin.distanceToSquared(Td)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),Us.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let S=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);s=rl(this,p,t,n,l,h,u,S,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=rl(this,o,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let S=y,E=y+1,C=y+2;s=rl(this,p,t,n,l,h,u,S,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=rl(this,o,t,n,l,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lg(i,t,e,n,s,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;sl.copy(a),sl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sl);return l<e.near||l>e.far?null:{distance:l,point:sl.clone(),object:i}}function rl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,tl),i.getVertexPosition(c,el),i.getVertexPosition(l,nl);let h=lg(i,t,e,n,tl,el,nl,Ad);if(h){let u=new L;ls.getBarycoord(Ad,tl,el,nl,u),s&&(h.uv=ls.getInterpolatedAttribute(s,a,c,l,u,new ft)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,c,l,u,new ft)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};ls.getNormal(tl,el,nl,f.normal),h.face=f,h.barycoord=u}return h}var Nn=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function m(x,g,p,_,v,y,M,S,E,C,b){let w=y/E,A=M/C,I=y/2,F=M/2,N=S/2,k=E+1,O=C+1,G=0,U=0,W=new L;for(let $=0;$<O;$++){let et=$*A-F;for(let Ct=0;Ct<k;Ct++){let Qt=Ct*w-I;W[x]=Qt*_,W[g]=et*v,W[p]=N,l.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(Ct/E),u.push(1-$/C),G+=1}}for(let $=0;$<C;$++)for(let et=0;et<E;et++){let Ct=f+et+k*$,Qt=f+et+k*($+1),vt=f+(et+1)+k*($+1),pt=f+(et+1)+k*$;c.push(Ct,Qt,pt),c.push(Qt,vt,pt),U+=6}a.addGroup(d,U,b),d+=U,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function cg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Nc={clone:js,merge:ln},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},No=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new L,Rd=new ft,Cd=new ft,Ke=class extends No{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},br=-90,wr=1,wl=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(br,wr,t,e);s.layers=this.layers,this.add(s);let r=new Ke(br,wr,t,e);r.layers=this.layers,this.add(r);let o=new Ke(br,wr,t,e);o.layers=this.layers,this.add(o);let a=new Ke(br,wr,t,e);a.layers=this.layers,this.add(a);let c=new Ke(br,wr,t,e);c.layers=this.layers,this.add(c);let l=new Ke(br,wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zo=class extends Qe{constructor(t=[],e=$s,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sl=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Hi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=li),new wl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ve=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},fg={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Id=new L,Pd=new ee,Ld=new ee,dg=new L,Dd=new wt,ol=new L,hu=new Ve,Ud=new wt,uu=new Ir,ko=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new wt,this.bindMatrixInverse=new wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ve),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hu.copy(this.boundingSphere),hu.applyMatrix4(s),t.ray.intersectsSphere(hu)!==!1&&(Ud.copy(s).invert(),uu.copy(t.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&uu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uu)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Pd.fromBufferAttribute(s.attributes.skinIndex,t),Ld.fromBufferAttribute(s.attributes.skinWeight,t),Id.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Ld.getComponent(r);if(o!==0){let a=Pd.getComponent(r);Dd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(dg.copy(Id).applyMatrix4(Dd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends Oe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hs=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=bn,h=bn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new wt,pg=new wt,Bo=class i{constructor(t=[],e=[]){this.uuid=Js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:pg;Fd.multiplyMatrices(a,e[r]),Fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Hs(e,t,t,fn,Sn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lr),this.bones.push(o),this.boneInverses.push(new wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Mi=class extends Bt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new wt,Nd=new wt,al=[],zd=new ci,mg=new wt,_o=new Zt,vo=new Ve,wn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),zd.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(zd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ve),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),vo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),t.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Nd.multiplyMatrices(n,Sr),_o.matrixWorld=Nd,_o.raycast(t,al);for(let o=0,a=al.length;o<a;o++){let c=al[o];c.instanceId=r,c.object=this,e.push(c)}al.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,sc,Sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fu=new L,gg=new L,xg=new Gt,_i=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fu.subVectors(n,e).cross(gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xg.getNormalMatrix(t),s=this.coplanarPoint(fu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new Ve,yg=new ft(.5,.5),ll=new L,Wn=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,p-m,M-_).normalize(),s[1].setComponents(l+o,d+h,p+m,M+_).normalize(),s[2].setComponents(l+a,d+u,p+x,M+v).normalize(),s[3].setComponents(l-a,d-u,p-x,M-v).normalize(),n)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,p-g,M-y).normalize();else if(s[4].setComponents(l-c,d-f,p-g,M-y).normalize(),e===ai)s[5].setComponents(l+c,d+f,p+g,M+y).normalize();else if(e===Co)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=yg.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var El=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new L,Al=new L,Od=new wt,Mo=new Ir,cl=new Ve,du=new L,kd=new L,Rl=class extends Oe{constructor(t=new de,e=new El){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tl.fromBufferAttribute(e,s-1),Al.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(Al);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;Od.copy(s).invert(),Mo.copy(t.ray).applyMatrix4(Od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),v=hl(this,t,Mo,c,p,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=hl(this,t,Mo,c,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=hl(this,t,Mo,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=hl(this,t,Mo,c,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hl(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Tl.fromBufferAttribute(a,s),Al.fromBufferAttribute(a,r),e.distanceSqToSegment(Tl,Al,du,kd)>n)return;du.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(du);if(!(l<t.near||l>t.far))return{distance:l,point:kd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Bd=new L,Hd=new L,Ho=class extends Rl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Bd.fromBufferAttribute(e,s),Hd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bd.distanceTo(Hd);t.setAttribute("lineDistance",new Ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bi=class extends Qe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vo=class extends Qe{constructor(t,e,n=gs,s,r,o,a=bn,c=bn,l,h=Ar,u=1){if(h!==Ar&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Go=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wo=class i extends de{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,x=s+1,g=new L,p=new L;for(let _=0;_<=m;_++){let v=0,y=0,M=0,S=0;if(_<=n){let b=_/n,w=b*Math.PI/2;y=-h-t*Math.cos(w),M=t*Math.sin(w),S=-t*Math.cos(w),v=b*u}else if(_<=n+r){let b=(_-n)/r;y=-h+b*e,M=t,S=0,v=u+b*f}else{let b=(_-n-r)/n,w=b*Math.PI/2;y=h+t*Math.sin(w),M=t*Math.cos(w),S=t*Math.sin(w),v=u+f+b*u}let E=Math.max(0,Math.min(1,v/d)),C=0;_===0?C=.5/s:_===m&&(C=-.5/s);for(let b=0;b<=s;b++){let w=b/s,A=w*Math.PI*2,I=Math.sin(A),F=Math.cos(A);p.x=-M*F,p.y=y,p.z=M*I,a.push(p.x,p.y,p.z),g.set(-M*F,S,M*I),g.normalize(),c.push(g.x,g.y,g.z),l.push(w+C,E)}if(_>0){let b=(_-1)*x;for(let w=0;w<s;w++){let A=b+w,I=b+w+1,F=_*x+w,N=_*x+w+1;o.push(A,I,F),o.push(I,N,F)}}}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vs=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function _(){let y=new L,M=new L,S=0,E=(e-t)/n;for(let C=0;C<=r;C++){let b=[],w=C/r,A=w*(e-t)+t;for(let I=0;I<=s;I++){let F=I/s,N=F*c+a,k=Math.sin(N),O=Math.cos(N);M.x=A*k,M.y=-w*n+g,M.z=A*O,u.push(M.x,M.y,M.z),y.set(k,E,O).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-w),b.push(m++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let w=x[b][C],A=x[b+1][C],I=x[b+1][C+1],F=x[b][C+1];(t>0||b!==0)&&(h.push(w,A,F),S+=3),(e>0||b!==r-1)&&(h.push(A,I,F),S+=3)}l.addGroup(p,S,0),p+=S}function v(y){let M=m,S=new ft,E=new L,C=0,b=y===!0?t:e,w=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;let A=m;for(let I=0;I<=s;I++){let N=I/s*c+a,k=Math.cos(N),O=Math.sin(N);E.x=b*O,E.y=g*w,E.z=b*k,u.push(E.x,E.y,E.z),f.push(0,w,0),S.x=k*.5+.5,S.y=O*.5*w+.5,d.push(S.x,S.y),m++}for(let I=0;I<s;I++){let F=M+I,N=A+I;y===!0?h.push(N,N+1,F):h.push(N+1,N,F),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new wt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Dr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ul=new L,pu=new Ju,mu=new Ju,gu=new Ju,Ur=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ul.subVectors(s[0],s[1]).add(s[0]),l=ul);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ul),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),pu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),mu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),gu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),mu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),gu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(pu.calc(c),mu.calc(c),gu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function _g(i,t){let e=1-i;return e*e*t}function vg(i,t){return 2*(1-i)*i*t}function Mg(i,t){return i*i*t}function Eo(i,t,e,n){return _g(i,t)+vg(i,e)+Mg(i,n)}function bg(i,t){let e=1-i;return e*e*e*t}function wg(i,t){let e=1-i;return 3*e*e*i*t}function Sg(i,t){return 3*(1-i)*i*i*t}function Eg(i,t){return i*i*i*t}function To(i,t,e,n,s){return bg(i,t)+wg(i,e)+Sg(i,n)+Eg(i,s)}var Xo=class extends zn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Il=class extends zn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(To(t,s.x,r.x,o.x,a.x),To(t,s.y,r.y,o.y,a.y),To(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yo=class extends zn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends zn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends zn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends zn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Eo(t,s.x,r.x,o.x),Eo(t,s.y,r.y,o.y),Eo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Vd(a,c.x,l.x,h.x,u.x),Vd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Ur,CubicBezierCurve:Xo,CubicBezierCurve3:Il,EllipseCurve:Dr,LineCurve:Yo,LineCurve3:Pl,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:$o,SplineCurve:Ko}),Ll=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Tu[s.type]().fromJSON(s))}return this}},Jo=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yo(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zo(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xo(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Dr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fs=class extends Jo{constructor(t){super(t),this.uuid=Js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jo().fromJSON(s))}return this}};function Tg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Pg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return jo(r,o,e,a,c,l,0),o}function zp(i,t,e,n,s){let r;if(s===Vg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gd(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(ta(r),r=r.next),r}function Gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fr(e,e.next)||Re(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ng(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Rg(i,n,s,r):Ag(i)){t.push(c.i,i.i,l.i),ta(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Cg(Gs(i),t),jo(i,t,e,n,s,r,2)):o===2&&Ig(i,t,e,n,s,r):jo(Gs(i),t,e,n,s,r,1);break}}}function Ag(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&wo(s,a,r,c,o,l,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=Au(d,m,t,e,n),_=Au(x,g,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&wo(a,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&wo(a,h,c,u,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&wo(a,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&wo(a,h,c,u,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fr(n,s)&&kp(n,e,e.next,s)&&Qo(n,s)&&Qo(s,n)&&(t.push(n.i,e.i,s.i),ta(e),ta(e.next),e=i=s),e=e.next}while(e!==i);return Gs(e)}function Ig(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kg(o,a)){let c=Bp(o,a);o=Gs(o,o.next),c=Gs(c,c.next),jo(o,t,e,n,s,r,0),jo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Pg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=zp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Og(l))}s.sort(Lg);for(let r=0;r<s.length;r++)e=Dg(s[r],e);return e}function Lg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dg(i,t){let e=Ug(i,t);if(!e)return t;let n=Bp(e,i);return Gs(n,n.next),Gs(e,e.next)}function Ug(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fr(i,e))return e;do{if(Fr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Op(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Fg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Fg(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Ng(i,t,e,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Au(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Og(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Op(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function wo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Op(i,t,e,n,s,r,o,a)}function kg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bg(i,t)&&(Qo(i,t)&&Qo(t,i)&&Hg(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Fr(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fr(i,t){return i.x===t.x&&i.y===t.y}function kp(i,t,e,n){let s=dl(Re(i,t,e)),r=dl(Re(i,t,n)),o=dl(Re(e,n,i)),a=dl(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&fl(i,e,t)||r===0&&fl(i,n,t)||o===0&&fl(e,i,n)||a===0&&fl(e,t,n))}function fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dl(i){return i>0?1:i<0?-1:0}function Bg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qo(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Hg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bp(i,t){let e=Ru(i.i,i.x,i.y),n=Ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=Ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cu=class{static triangulate(t,e,n=2){return Tg(t,e,n)}},Tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wd(t),qd(n,t);let o=t.length;e.forEach(Wd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,qd(n,e[c]);let a=Cu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nr=class i extends de{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,f=new ft,d=new L,m=new L,x=new L,g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=e;_++){let v=n+_*h*s,y=Math.sin(v),M=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),a.push(f.x,f.y);let E=c[3*S+0]*y,C=c[3*S+1],b=c[3*S+0]*M;l.push(E,C,b)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let y=v+_*t.length,M=y,S=y+t.length,E=y+t.length+1,C=y+1;r.push(M,S,C),r.push(E,C,S)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var an=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let v=_+l*p,y=_+l*(p+1),M=_+1+l*(p+1),S=_+1+l*p;d.push(v,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ws=class i extends de{constructor(t=new fs([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Tr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Tr.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=Tr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];d=d.concat(_)}for(let g=0,p=d.length;g<p;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],v=_[0]+u,y=_[1]+u,M=_[2]+u;n.push(v,y,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Gg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var hi=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let S=M/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let v=h[p][_+1],y=h[p][_],M=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&d.push(v,y,S),(p!==n-1||c<Math.PI)&&d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,_=(s+1)*d+m;o.push(x,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ea=class i extends de{constructor(t=new $o(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new ft,h=new L,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),_(),p()}function g(v){h=t.getPointAt(v/e,h);let y=o.normals[v],M=o.binormals[v];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,C=Math.sin(E),b=-Math.cos(E);c.x=b*y.x+C*M.x,c.y=b*y.y+C*M.y,c.z=b*y.z+C*M.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),S=(s+1)*v+(y-1),E=(s+1)*v+y,C=(s+1)*(v-1)+y;m.push(M,S,C),m.push(S,E,C)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ue=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},na=class extends ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ds=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bu:r=t,a=2*e-n;break;case wu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bu:o=t,c=2*n-e;break;case wu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+_*o[l+M]+v*o[c+M]+y*o[u+M];return r}},Fl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Nl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pl(e,this.TimeBufferType),this.values=pl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pl(t.times,Array),values:pl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Wg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=_l;var ps=class extends On{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ao;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};zl.prototype.ValueTypeName="color";var Ol=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="number";var kl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ye.slerpFlat(r,0,o,l-a,o,l,c);return r}},ia=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends On{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Ao;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="vector";var So={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hp=new Hl,sa=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ra=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xu=new wt,Xd=new L,Yd=new L,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xd),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Iu=class extends oa{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Io*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},aa=class extends Ys{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Zd=new wt,bo=new L,yu=new L,Pu=class extends oa{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bo.setFromMatrixPosition(t.matrixWorld),n.position.copy(bo),yu.copy(n.position),yu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yu),n.updateMatrixWorld(),s.makeTranslation(-bo.x,-bo.y,-bo.z),Zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd,n.coordinateSystem,n.reversedDepth)}},la=class extends Ys{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ca=class extends No{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lu=class extends oa{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Lu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zs=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _u=new WeakMap,ua=class extends sa{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=So.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{if(_u.has(o)===!0)s&&s(_u.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(l),r.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return So.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),_u.set(c,l),So.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});So.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ju="\\[\\]\\.:\\/",qg=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",Xg="[^"+ju.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Zg=/(WCOD+)?/.source.replace("WCOD",Xg),$g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),Jg=new RegExp("^"+Yg+Zg+$g+Kg+"$"),jg=["material","materials","bones","map"],Du=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=Jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Du;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);function tf(i,t,e,n){let s=Qg(n);switch(e){case Gu:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case Wu:return i*t*3/s.components*s.byteLength;case fn:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Cc:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(i){switch(i){case ui:case ku:return{byteLength:1,components:1};case zr:case Bu:case Or:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case gs:case ec:case Sn:return{byteLength:4,components:1};case Hu:case Vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function um(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ex(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,Tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,t1=`struct PhysicalMaterial {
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
}`,e1=`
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u1=`#if defined( USE_POINTS_UV )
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
#endif`,f1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`#ifdef USE_MORPHTARGETS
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
#endif`,y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S1=`#ifdef USE_NORMALMAP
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
#endif`,E1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B1=`float getShadowMask() {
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
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ny=`uniform sampler2D t2D;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`#include <common>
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
}`,ly=`#if DEPTH_PACKING == 3200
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
}`,cy=`#define DISTANCE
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
}`,hy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,_y=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,by=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,Ey=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define TOON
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
}`,Ry=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Ly=`uniform vec3 color;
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
}`,Dy=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:sx,alphamap_pars_fragment:rx,alphatest_fragment:ox,alphatest_pars_fragment:ax,aomap_fragment:lx,aomap_pars_fragment:cx,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:xx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:vx,color_fragment:Mx,color_pars_fragment:bx,color_pars_vertex:wx,color_vertex:Sx,common:Ex,cube_uv_reflection_fragment:Tx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Rx,displacementmap_vertex:Cx,emissivemap_fragment:Ix,emissivemap_pars_fragment:Px,colorspace_fragment:Lx,colorspace_pars_fragment:Dx,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Nx,envmap_pars_vertex:zx,envmap_physical_pars_fragment:Zx,envmap_vertex:Ox,fog_vertex:kx,fog_pars_vertex:Bx,fog_fragment:Hx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Wx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Xx,lights_pars_begin:Yx,lights_toon_fragment:$x,lights_toon_pars_fragment:Kx,lights_phong_fragment:Jx,lights_phong_pars_fragment:jx,lights_physical_fragment:Qx,lights_physical_pars_fragment:t1,lights_fragment_begin:e1,lights_fragment_maps:n1,lights_fragment_end:i1,logdepthbuf_fragment:s1,logdepthbuf_pars_fragment:r1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:a1,map_fragment:l1,map_pars_fragment:c1,map_particle_fragment:h1,map_particle_pars_fragment:u1,metalnessmap_fragment:f1,metalnessmap_pars_fragment:d1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:x1,morphtarget_vertex:y1,normal_fragment_begin:_1,normal_fragment_maps:v1,normal_pars_fragment:M1,normal_pars_vertex:b1,normal_vertex:w1,normalmap_pars_fragment:S1,clearcoat_normal_fragment_begin:E1,clearcoat_normal_fragment_maps:T1,clearcoat_pars_fragment:A1,iridescence_pars_fragment:R1,opaque_fragment:C1,packing:I1,premultiplied_alpha_fragment:P1,project_vertex:L1,dithering_fragment:D1,dithering_pars_fragment:U1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:N1,shadowmap_pars_fragment:z1,shadowmap_pars_vertex:O1,shadowmap_vertex:k1,shadowmask_pars_fragment:B1,skinbase_vertex:H1,skinning_pars_vertex:V1,skinning_vertex:G1,skinnormal_vertex:W1,specularmap_fragment:q1,specularmap_pars_fragment:X1,tonemapping_fragment:Y1,tonemapping_pars_fragment:Z1,transmission_fragment:$1,transmission_pars_fragment:K1,uv_pars_fragment:J1,uv_pars_vertex:j1,uv_vertex:Q1,worldpos_vertex:ty,background_vert:ey,background_frag:ny,backgroundCube_vert:iy,backgroundCube_frag:sy,cube_vert:ry,cube_frag:oy,depth_vert:ay,depth_frag:ly,distanceRGBA_vert:cy,distanceRGBA_frag:hy,equirect_vert:uy,equirect_frag:fy,linedashed_vert:dy,linedashed_frag:py,meshbasic_vert:my,meshbasic_frag:gy,meshlambert_vert:xy,meshlambert_frag:yy,meshmatcap_vert:_y,meshmatcap_frag:vy,meshnormal_vert:My,meshnormal_frag:by,meshphong_vert:wy,meshphong_frag:Sy,meshphysical_vert:Ey,meshphysical_frag:Ty,meshtoon_vert:Ay,meshtoon_frag:Ry,points_vert:Cy,points_frag:Iy,shadow_vert:Py,shadow_frag:Ly,sprite_vert:Dy,sprite_frag:Uy},ct={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Ei={basic:{uniforms:ln([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:ln([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:ln([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:ln([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:ln([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:ln([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:ln([ct.points,ct.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:ln([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:ln([ct.common,ct.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:ln([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:ln([ct.sprite,ct.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:ln([ct.common,ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:ln([ct.lights,ct.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ei.physical={uniforms:ln([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var zc={r:0,b:0,g:0},Qs=new tn,Fy=new wt;function Ny(i,t,e,n,s,r,o){let a=new Nt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,M=m(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===pa)?(h===void 0&&(h=new Zt(new Nn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:js(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(y.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(Qs)),h.material.toneMapped=oe.getTransfer(M.colorSpace)!==fe,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Zt(new an(2,2),new un({name:"BackgroundMaterial",uniforms:js(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=oe.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(zc,Ku(i)),n.buffers.color.setClear(zc.r,zc.g,zc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:_}}function zy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,A,I,F,N){let k=!1,O=u(F,I,A);r!==O&&(r=O,l(r.object)),k=d(w,F,I,N),k&&m(w,F,I,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(w,A,I,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,A,I){let F=I.wireframe===!0,N=n[w.id];N===void 0&&(N={},n[w.id]=N);let k=N[A.id];k===void 0&&(k={},N[A.id]=k);let O=k[F];return O===void 0&&(O=f(c()),k[F]=O),O}function f(w){let A=[],I=[],F=[];for(let N=0;N<e;N++)A[N]=0,I[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:F,object:w,attributes:{},index:null}}function d(w,A,I,F){let N=r.attributes,k=A.attributes,O=0,G=I.getAttributes();for(let U in G)if(G[U].location>=0){let $=N[U],et=k[U];if(et===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(et=w.instanceColor)),$===void 0||$.attribute!==et||et&&$.data!==et.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function m(w,A,I,F){let N={},k=A.attributes,O=0,G=I.getAttributes();for(let U in G)if(G[U].location>=0){let $=k[U];$===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&($=w.instanceColor));let et={};et.attribute=$,$&&$.data&&(et.data=$.data),N[U]=et,O++}r.attributes=N,r.attributesNum=O,r.index=F}function x(){let w=r.newAttributes;for(let A=0,I=w.length;A<I;A++)w[A]=0}function g(w){p(w,0)}function p(w,A){let I=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;I[w]=1,F[w]===0&&(i.enableVertexAttribArray(w),F[w]=1),N[w]!==A&&(i.vertexAttribDivisor(w,A),N[w]=A)}function _(){let w=r.newAttributes,A=r.enabledAttributes;for(let I=0,F=A.length;I<F;I++)A[I]!==w[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function v(w,A,I,F,N,k,O){O===!0?i.vertexAttribIPointer(w,A,I,N,k):i.vertexAttribPointer(w,A,I,F,N,k)}function y(w,A,I,F){x();let N=F.attributes,k=I.getAttributes(),O=A.defaultAttributeValues;for(let G in k){let U=k[G];if(U.location>=0){let W=N[G];if(W===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),W!==void 0){let $=W.normalized,et=W.itemSize,Ct=t.get(W);if(Ct===void 0)continue;let Qt=Ct.buffer,vt=Ct.type,pt=Ct.bytesPerElement,Y=vt===i.INT||vt===i.UNSIGNED_INT||W.gpuType===ec;if(W.isInterleavedBufferAttribute){let J=W.data,ot=J.stride,Rt=W.offset;if(J.isInstancedInterleavedBuffer){for(let mt=0;mt<U.locationSize;mt++)p(U.location+mt,J.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let mt=0;mt<U.locationSize;mt++)g(U.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let mt=0;mt<U.locationSize;mt++)v(U.location+mt,et/U.locationSize,vt,$,ot*pt,(Rt+et/U.locationSize*mt)*pt,Y)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)p(U.location+J,W.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<U.locationSize;J++)g(U.location+J);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let J=0;J<U.locationSize;J++)v(U.location+J,et/U.locationSize,vt,$,et*pt,et/U.locationSize*J*pt,Y)}}else if(O!==void 0){let $=O[G];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(U.location,$);break;case 3:i.vertexAttrib3fv(U.location,$);break;case 4:i.vertexAttrib4fv(U.location,$);break;default:i.vertexAttrib1fv(U.location,$)}}}}_()}function M(){C();for(let w in n){let A=n[w];for(let I in A){let F=A[I];for(let N in F)h(F[N].object),delete F[N];delete A[I]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let A=n[w.id];for(let I in A){let F=A[I];for(let N in F)h(F[N].object),delete F[N];delete A[I]}delete n[w.id]}function E(w){for(let A in n){let I=n[A];if(I[w.id]===void 0)continue;let F=I[w.id];for(let N in F)h(F[N].object),delete F[N];delete I[w.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Oy(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ky(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ui&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Sn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function By(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _i,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,y=p.clippingState||null;c.value=y,y=h(m,f,v,d);for(let M=0;M!==v;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Hy(i){let t=new WeakMap;function e(o,a){return a===jl?o.mapping=$s:a===Ql&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jl||a===Ql)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Sl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wr=4,Vp=[.125,.215,.35,.446,.526,.582],nr=20,ef=new ca,Gp=new Nt,nf=null,sf=0,rf=0,of=!1,er=(1+Math.sqrt(5))/2,Gr=1/er,Wp=[new L(-er,Gr,0),new L(er,Gr,0),new L(-Gr,0,er),new L(Gr,0,er),new L(0,er,-Gr),new L(0,er,Gr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Vy=new L,Xr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Vy}=r;nf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nf,sf,rf),this._renderer.xr.enabled=of,t.scissorTest=!1,Oc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nf=this._renderer.getRenderTarget(),sf=this._renderer.getActiveCubeFace(),rf=this._renderer.getActiveMipmapLevel(),of=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:li,minFilter:li,generateMipmaps:!1,type:Or,format:fn,colorSpace:ks,depthBuffer:!1},s=qp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gy(r)),this._blurMaterial=Wy(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,ef)}_sceneToCubeUV(t,e,n,s,r){let c=new Ke(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Gp),u.toneMapping=Vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new on({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Zt(new Nn,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Gp),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;Oc(s,y*M,v>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===$s||t.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ef)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wp[(s-r-1)%Wp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*nr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let p=[],_=0;for(let E=0;E<nr;++E){let C=E/x,b=Math.exp(-C*C/2);p.push(b),E===0?_+=b:E<g&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-n;let y=this._sizeLods[s],M=3*y*(s>v-Wr?s-v+Wr:0),S=4*(this._cubeSize-y);Oc(e,M,S,3*y,2*y),c.setRenderTarget(e),c.render(u,ef)}};function Gy(i){let t=[],e=[],n=[],s=i,r=i-Wr+1+Vp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Wr?c=Vp[o-i+Wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,C=S>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];_.set(b,x*m*S),v.set(f,g*m*S);let w=[S,S,S,S,S,S];y.set(w,p*m*S)}let M=new de;M.setAttribute("position",new Bt(_,x)),M.setAttribute("uv",new Bt(v,g)),M.setAttribute("faceIndex",new Bt(y,p)),t.push(M),s>Wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qp(i,t,e){let n=new vi(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wy(i,t,e){let n=new Float32Array(nr),s=new L(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gf(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Xp(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gf(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Yp(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gf(){return`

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
	`}function qy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===jl||c===Ql,h=c===$s||c===Ks;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Xr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Xy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yy(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let M=_[v+0],S=_[v+1],E=_[v+2];f.push(M,S,S,E,E,M)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let M=v+0,S=v+1,E=v+2;f.push(M,S,S,E,E,M)}}else return;let g=new($u(f)?Fo:Uo)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zy(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $y(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ky(i,t,e){let n=new WeakMap,s=new ee;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*u),E=new Lo(S,y,M,u);E.type=Sn,E.needsUpdate=!0;let C=v*4;for(let w=0;w<u;w++){let A=g[w],I=p[w],F=_[w],N=y*M*4*w;for(let k=0;k<A.count;k++){let O=k*C;d===!0&&(s.fromBufferAttribute(A,k),S[N+O+0]=s.x,S[N+O+1]=s.y,S[N+O+2]=s.z,S[N+O+3]=0),m===!0&&(s.fromBufferAttribute(I,k),S[N+O+4]=s.x,S[N+O+5]=s.y,S[N+O+6]=s.z,S[N+O+7]=0),x===!0&&(s.fromBufferAttribute(F,k),S[N+O+8]=s.x,S[N+O+9]=s.y,S[N+O+10]=s.z,S[N+O+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ft(y,M)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jy(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var fm=new Qe,Zp=new Vo(1,1),dm=new Lo,pm=new bl,mm=new zo,$p=[],Kp=[],Jp=new Float32Array(16),jp=new Float32Array(9),Qp=new Float32Array(4);function Yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$p[s];if(r===void 0&&(r=new Float32Array(s),$p[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Kp[t];e===void 0&&(e=new Int32Array(t),Kp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Qp.set(n),i.uniformMatrix2fv(this.addr,!1,Qp),We(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;jp.set(n),i.uniformMatrix3fv(this.addr,!1,jp),We(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Jp.set(n),i.uniformMatrix4fv(this.addr,!1,Jp),We(e,n)}}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zp.compareFunction=Yu,r=Zp):r=fm,e.setTexture2D(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pm,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mm,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dm,s)}function x_(i){switch(i){case 5126:return jy;case 35664:return Qy;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function y_(i,t){i.uniform1fv(this.addr,t)}function __(i,t){let e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function v_(i,t){let e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function M_(i,t){let e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function b_(i,t){let e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w_(i,t){let e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S_(i,t){let e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function T_(i,t){i.uniform2iv(this.addr,t)}function A_(i,t){i.uniform3iv(this.addr,t)}function R_(i,t){i.uniform4iv(this.addr,t)}function C_(i,t){i.uniform1uiv(this.addr,t)}function I_(i,t){i.uniform2uiv(this.addr,t)}function P_(i,t){i.uniform3uiv(this.addr,t)}function L_(i,t){i.uniform4uiv(this.addr,t)}function D_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fm,r[o])}function U_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pm,r[o])}function F_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||mm,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||dm,r[o])}function z_(i){switch(i){case 5126:return y_;case 35664:return __;case 35665:return v_;case 35666:return M_;case 35674:return b_;case 35675:return w_;case 35676:return S_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return I_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return N_}}var lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z_(e.type)}},hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},af=/(\w+)(\])?(\[|\.)?/g;function tm(i,t){i.seq.push(t),i.map[t.id]=t}function O_(i,t,e){let n=i.name,s=n.length;for(af.lastIndex=0;;){let r=af.exec(n),o=af.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tm(e,l===void 0?new lf(a,i,t):new cf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new hf(a),tm(e,u)),e=u}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);O_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function em(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k_=37297,B_=0;function H_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nm=new Gt;function V_(i){oe._getMatrix(nm,oe.workingColorSpace,i);let t=`mat3( ${nm.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ro:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function im(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+H_(i.getShaderSource(t),a)}else return r}function G_(i,t){let e=V_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W_(i,t){let e;switch(t){case xp:e="Linear";break;case yp:e="Reinhard";break;case _p:e="Cineon";break;case Jl:e="ACESFilmic";break;case Mp:e="AgX";break;case bp:e="Neutral";break;case vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new L;function q_(){oe.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function va(i){return i!==""}function sm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(i){return i.replace($_,J_)}var K_=new Map;function J_(i,t){let e=Jt[t];if(e===void 0){let n=K_.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uf(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(i){return i.replace(j_,Q_)}function Q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function tv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function ev(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Ks:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function iv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zu:t="ENVMAP_BLENDING_MULTIPLY";break;case mp:t="ENVMAP_BLENDING_MIX";break;case gp:t="ENVMAP_BLENDING_ADD";break}return t}function sv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=tv(e),l=ev(e),h=nv(e),u=iv(e),f=sv(e),d=X_(e),m=Y_(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(va).join(`
`),p.length>0&&(p+=`
`)):(g=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[am(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Vi?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=uf(o),o=sm(o,e),o=rm(o,e),a=uf(a),a=sm(a,e),a=rm(a,e),o=om(o),a=om(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,M=em(s,s.VERTEX_SHADER,v),S=em(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(S)||"",k=I.trim(),O=F.trim(),G=N.trim(),U=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let $=im(s,M,"vertex"),et=im(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+$+`
`+et)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||G==="")&&(W=!1);W&&(A.diagnostics={runnable:U,programLog:k,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(M),s.deleteShader(S),C=new qr(s,x),b=Z_(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,k_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var ov=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new df(t),e.set(t,n)),n}},df=class{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}};function av(i,t,e,n,s,r,o){let a=new Do,c=new ff,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,w,A,I,F){let N=I.fog,k=F.geometry,O=b.isMeshStandardMaterial?I.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),U=G&&G.mapping===pa?G.image.height:null,W=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,et=$!==void 0?$.length:0,Ct=0;k.morphAttributes.position!==void 0&&(Ct=1),k.morphAttributes.normal!==void 0&&(Ct=2),k.morphAttributes.color!==void 0&&(Ct=3);let Qt,vt,pt,Y;if(W){let he=Ei[W];Qt=he.vertexShader,vt=he.fragmentShader}else Qt=b.vertexShader,vt=b.fragmentShader,c.update(b),pt=c.getVertexShaderID(b),Y=c.getFragmentShaderID(b);let J=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),Rt=F.isInstancedMesh===!0,mt=F.isBatchedMesh===!0,qt=!!b.map,Fe=!!b.matcap,D=!!G,ce=!!b.aoMap,Vt=!!b.lightMap,Dt=!!b.bumpMap,Mt=!!b.normalMap,Se=!!b.displacementMap,bt=!!b.emissiveMap,Kt=!!b.metalnessMap,Ze=!!b.roughnessMap,De=b.anisotropy>0,P=b.clearcoat>0,T=b.dispersion>0,V=b.iridescence>0,K=b.sheen>0,tt=b.transmission>0,Z=De&&!!b.anisotropyMap,At=P&&!!b.clearcoatMap,at=P&&!!b.clearcoatNormalMap,St=P&&!!b.clearcoatRoughnessMap,Et=V&&!!b.iridescenceMap,st=V&&!!b.iridescenceThicknessMap,dt=K&&!!b.sheenColorMap,zt=K&&!!b.sheenRoughnessMap,Tt=!!b.specularMap,ht=!!b.specularColorMap,$t=!!b.specularIntensityMap,z=tt&&!!b.transmissionMap,rt=tt&&!!b.thicknessMap,lt=!!b.gradientMap,xt=!!b.alphaMap,nt=b.alphaTest>0,j=!!b.alphaHash,_t=!!b.extensions,Xt=Vi;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let _e={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Qt,fragmentShader:vt,defines:b.defines,customVertexShaderID:pt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:mt,batchingColor:mt&&F._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&F.instanceColor!==null,instancingMorph:Rt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ks,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:Fe,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:U,aoMap:ce,lightMap:Vt,bumpMap:Dt,normalMap:Mt,displacementMap:f&&Se,emissiveMap:bt,normalMapObjectSpace:Mt&&b.normalMapType===Tp,normalMapTangentSpace:Mt&&b.normalMapType===Xu,metalnessMap:Kt,roughnessMap:Ze,anisotropy:De,anisotropyMap:Z,clearcoat:P,clearcoatMap:At,clearcoatNormalMap:at,clearcoatRoughnessMap:St,dispersion:T,iridescence:V,iridescenceMap:Et,iridescenceThicknessMap:st,sheen:K,sheenColorMap:dt,sheenRoughnessMap:zt,specularMap:Tt,specularColorMap:ht,specularIntensityMap:$t,transmission:tt,transmissionMap:z,thicknessMap:rt,gradientMap:lt,opaque:b.transparent===!1&&b.blending===zs&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:nt,alphaHash:j,combine:b.combine,mapUv:qt&&x(b.map.channel),aoMapUv:ce&&x(b.aoMap.channel),lightMapUv:Vt&&x(b.lightMap.channel),bumpMapUv:Dt&&x(b.bumpMap.channel),normalMapUv:Mt&&x(b.normalMap.channel),displacementMapUv:Se&&x(b.displacementMap.channel),emissiveMapUv:bt&&x(b.emissiveMap.channel),metalnessMapUv:Kt&&x(b.metalnessMap.channel),roughnessMapUv:Ze&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:At&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(b.sheenRoughnessMap.channel),specularMapUv:Tt&&x(b.specularMap.channel),specularColorMapUv:ht&&x(b.specularColorMap.channel),specularIntensityMapUv:$t&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:rt&&x(b.thicknessMap.channel),alphaMapUv:xt&&x(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Mt||De),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(qt||xt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Ct,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ie,flipSided:b.side===en,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_t&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&b.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)w.push(A),w.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(w,b),v(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function _(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let w=m[b.type],A;if(w){let I=Ei[w];A=Nc.clone(I.uniforms)}else A=b.uniforms;return A}function M(b,w){let A;for(let I=0,F=h.length;I<F;I++){let N=h[I];if(N.cacheKey===w){A=N,++A.usedTimes;break}}return A===void 0&&(A=new rv(i,w,b,r),h.push(A)),A}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:C}}function lv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||cv),n.length>1&&n.sort(f||lm),s.length>1&&s.sort(f||lm)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function hv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new cm,i.set(n,[o])):s>=r.length?(o=new cm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Nt};break;case"SpotLight":e={position:new L,direction:new L,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function fv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dv=0;function pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mv(i){let t=new uv,e=fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new wt,o=new wt;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,M=0,S=0,E=0;l.sort(pv);for(let b=0,w=l.length;b<w;b++){let A=l[b],I=A.color,F=A.intensity,N=A.distance,k=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*F,u+=I.g*F,f+=I.b*F;else if(A.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(A.sh.coefficients[O],F);E++}else if(A.isDirectionalLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,U=e.get(A);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=A.shadow.matrix,_++}n.directional[d]=O,d++}else if(A.isSpotLight){let O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(I).multiplyScalar(F),O.distance=N,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,n.spot[x]=O;let G=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,G.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[x]=G.matrix,A.castShadow){let U=e.get(A);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=k,y++}x++}else if(A.isRectAreaLight){let O=t.get(A);O.color.copy(I).multiplyScalar(F),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=O,g++}else if(A.isPointLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){let G=A.shadow,U=e.get(A);U.shadowIntensity=G.intensity,U.shadowBias=G.bias,U.shadowNormalBias=G.normalBias,U.shadowRadius=G.radius,U.shadowMapSize=G.mapSize,U.shadowCameraNear=G.camera.near,U.shadowCameraFar=G.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=A.shadow.matrix,v++}n.point[m]=O,m++}else if(A.isHemisphereLight){let O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(F),O.groundColor.copy(A.groundColor).multiplyScalar(F),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=E,n.version=dv++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function hm(i){let t=new mv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hm(i),t.set(s,[a])):r>=o.length?(a=new hm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`;function _v(i,t,e){let n=new Wn,s=new ft,r=new ft,o=new ee,a=new ds({depthPacking:Hr}),c=new Dl,l={},h=e.maxTextureSize,u={[Oi]:en,[en]:Oi,[Ie]:Ie},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:xv,fragmentShader:yv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let p=this.type;this.render=function(S,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==wi&&this.type===wi,N=p===wi&&this.type!==wi;for(let k=0,O=S.length;k<O;k++){let G=S[k],U=G.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();if(s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y)),U.map===null||F===!0||N===!0){let et=this.type!==wi?{minFilter:bn,magFilter:bn}:{};U.map!==null&&U.map.dispose(),U.map=new vi(s.x,s.y,et),U.map.texture.name=G.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let $=U.getViewportCount();for(let et=0;et<$;et++){let Ct=U.getViewport(et);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),I.viewport(o),U.updateMatrices(G,et),n=U.getFrustum(),y(E,C,U.camera,G,this.type)}U.isPointLightShadow!==!0&&this.type===wi&&_(U,C),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,w,A)};function _(S,E){let C=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new vi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,d,x,null)}function v(S,E,C,b){let w=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)w=A;else if(w=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let I=w.uuid,F=E.uuid,N=l[I];N===void 0&&(N={},l[I]=N);let k=N[F];k===void 0&&(k=w.clone(),N[F]=k,E.addEventListener("dispose",M)),w=k}if(w.visible=E.visible,w.wireframe=E.wireframe,b===wi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=C}return w}function y(S,E,C,b,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===wi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let F=t.update(S),N=S.material;if(Array.isArray(N)){let k=F.groups;for(let O=0,G=k.length;O<G;O++){let U=k[O],W=N[U.materialIndex];if(W&&W.visible){let $=v(S,W,b,w);S.onBeforeShadow(i,S,E,C,F,$,U),i.renderBufferDirect(C,null,F,$,S,U),S.onAfterShadow(i,S,E,C,F,$,U)}}}else if(N.visible){let k=v(S,N,b,w);S.onBeforeShadow(i,S,E,C,F,k,null),i.renderBufferDirect(C,null,F,k,S,null),S.onAfterShadow(i,S,E,C,F,k,null)}}let I=S.children;for(let F=0,N=I.length;F<N;F++)y(I[F],E,C,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let C in l){let b=l[C],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var vv={[Wl]:ql,[Xl]:$l,[Yl]:Kl,[Os]:Zl,[ql]:Wl,[$l]:Xl,[Kl]:Yl,[Zl]:Os};function Mv(i,t){function e(){let z=!1,rt=new ee,lt=null,xt=new ee(0,0,0,0);return{setMask:function(nt){lt!==nt&&!z&&(i.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){z=nt},setClear:function(nt,j,_t,Xt,_e){_e===!0&&(nt*=Xt,j*=Xt,_t*=Xt),rt.set(nt,j,_t,Xt),xt.equals(rt)===!1&&(i.clearColor(nt,j,_t,Xt),xt.copy(rt))},reset:function(){z=!1,lt=null,xt.set(-1,0,0,0)}}}function n(){let z=!1,rt=!1,lt=null,xt=null,nt=null;return{setReversed:function(j){if(rt!==j){let _t=t.get("EXT_clip_control");j?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),rt=j;let Xt=nt;nt=null,this.setClear(Xt)}},getReversed:function(){return rt},setTest:function(j){j?J(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(j){lt!==j&&!z&&(i.depthMask(j),lt=j)},setFunc:function(j){if(rt&&(j=vv[j]),xt!==j){switch(j){case Wl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=j}},setLocked:function(j){z=j},setClear:function(j){nt!==j&&(rt&&(j=1-j),i.clearDepth(j),nt=j)},reset:function(){z=!1,lt=null,xt=null,nt=null,rt=!1}}}function s(){let z=!1,rt=null,lt=null,xt=null,nt=null,j=null,_t=null,Xt=null,_e=null;return{setTest:function(he){z||(he?J(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(he){rt!==he&&!z&&(i.stencilMask(he),rt=he)},setFunc:function(he,Pi,yi){(lt!==he||xt!==Pi||nt!==yi)&&(i.stencilFunc(he,Pi,yi),lt=he,xt=Pi,nt=yi)},setOp:function(he,Pi,yi){(j!==he||_t!==Pi||Xt!==yi)&&(i.stencilOp(he,Pi,yi),j=he,_t=Pi,Xt=yi)},setLocked:function(he){z=he},setClear:function(he){_e!==he&&(i.clearStencil(he),_e=he)},reset:function(){z=!1,rt=null,lt=null,xt=null,nt=null,j=null,_t=null,Xt=null,_e=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,M=null,S=null,E=new Nt(0,0,0),C=0,b=!1,w=null,A=null,I=null,F=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=G>=1):U.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=G>=2);let W=null,$={},et=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Qt=new ee().fromArray(et),vt=new ee().fromArray(Ct);function pt(z,rt,lt,xt){let nt=new Uint8Array(4),j=i.createTexture();i.bindTexture(z,j),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<lt;_t++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(rt+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return j}let Y={};Y[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Os),Dt(!1),Mt(Uu),J(i.CULL_FACE),ce(Hi);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ot(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Rt(z,rt){return u[z]!==rt?(i.bindFramebuffer(z,rt),u[z]=rt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function mt(z,rt){let lt=d,xt=!1;if(z){lt=f.get(rt),lt===void 0&&(lt=[],f.set(rt,lt));let nt=z.textures;if(lt.length!==nt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let j=0,_t=nt.length;j<_t;j++)lt[j]=i.COLOR_ATTACHMENT0+j;lt.length=nt.length,xt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(lt)}function qt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let Fe={[hs]:i.FUNC_ADD,[jd]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};Fe[tp]=i.MIN,Fe[ep]=i.MAX;let D={[np]:i.ZERO,[ip]:i.ONE,[sp]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[op]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[dp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(z,rt,lt,xt,nt,j,_t,Xt,_e,he){if(z===Hi){x===!0&&(ot(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),z!==Jd){if(z!==g||he!==b){if((p!==hs||y!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,y=hs),he)switch(z){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case da:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,v=null,M=null,S=null,E.set(0,0,0),C=0,g=z,b=he}return}nt=nt||rt,j=j||lt,_t=_t||xt,(rt!==p||nt!==y)&&(i.blendEquationSeparate(Fe[rt],Fe[nt]),p=rt,y=nt),(lt!==_||xt!==v||j!==M||_t!==S)&&(i.blendFuncSeparate(D[lt],D[xt],D[j],D[_t]),_=lt,v=xt,M=j,S=_t),(Xt.equals(E)===!1||_e!==C)&&(i.blendColor(Xt.r,Xt.g,Xt.b,_e),E.copy(Xt),C=_e),g=z,b=!1}function Vt(z,rt){z.side===Ie?ot(i.CULL_FACE):J(i.CULL_FACE);let lt=z.side===en;rt&&(lt=!lt),Dt(lt),z.blending===zs&&z.transparent===!1?ce(Hi):ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let xt=z.stencilWrite;a.setTest(xt),xt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function Mt(z){z!==$d?(J(i.CULL_FACE),z!==A&&(z===Uu?i.cullFace(i.BACK):z===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),A=z}function Se(z){z!==I&&(O&&i.lineWidth(z),I=z)}function bt(z,rt,lt){z?(J(i.POLYGON_OFFSET_FILL),(F!==rt||N!==lt)&&(i.polygonOffset(rt,lt),F=rt,N=lt)):ot(i.POLYGON_OFFSET_FILL)}function Kt(z){z?J(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function Ze(z){z===void 0&&(z=i.TEXTURE0+k-1),W!==z&&(i.activeTexture(z),W=z)}function De(z,rt,lt){lt===void 0&&(W===null?lt=i.TEXTURE0+k-1:lt=W);let xt=$[lt];xt===void 0&&(xt={type:void 0,texture:void 0},$[lt]=xt),(xt.type!==z||xt.texture!==rt)&&(W!==lt&&(i.activeTexture(lt),W=lt),i.bindTexture(z,rt||Y[z]),xt.type=z,xt.texture=rt)}function P(){let z=$[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(z){Qt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Qt.copy(z))}function zt(z){vt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),vt.copy(z))}function Tt(z,rt){let lt=l.get(rt);lt===void 0&&(lt=new WeakMap,l.set(rt,lt));let xt=lt.get(z);xt===void 0&&(xt=i.getUniformBlockIndex(rt,z.name),lt.set(z,xt))}function ht(z,rt){let xt=l.get(rt).get(z);c.get(rt)!==xt&&(i.uniformBlockBinding(rt,xt,z.__bindingPointIndex),c.set(rt,xt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,$={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,M=null,S=null,E=new Nt(0,0,0),C=0,b=!1,w=null,A=null,I=null,F=null,N=null,Qt.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ot,bindFramebuffer:Rt,drawBuffers:mt,useProgram:qt,setBlending:ce,setMaterial:Vt,setFlipSided:Dt,setCullFace:Mt,setLineWidth:Se,setPolygonOffset:bt,setScissorTest:Kt,activeTexture:Ze,bindTexture:De,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:Et,texImage3D:st,updateUBOMapping:Tt,uniformBlockBinding:ht,texStorage2D:at,texStorage3D:St,texSubImage2D:K,texSubImage3D:tt,compressedTexSubImage2D:Z,compressedTexSubImage3D:At,scissor:dt,viewport:zt,reset:$t}}function bv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return d?new OffscreenCanvas(P,T):Po("canvas")}function x(P,T,V){let K=1,tt=De(P);if((tt.width>V||tt.height>V)&&(K=V/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(K*tt.width),At=Math.floor(K*tt.height);u===void 0&&(u=m(Z,At));let at=T?m(Z,At):u;return at.width=Z,at.height=At,at.getContext("2d").drawImage(P,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+At+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,T,V,K,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=T;if(T===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),T===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),T===i.RGBA){let At=tt?Ro:oe.getTransfer(K);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=At===fe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(P,T){let V;return P?T===null||T===gs||T===kr?V=i.DEPTH24_STENCIL8:T===Sn?V=i.DEPTH32F_STENCIL8:T===zr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gs||T===kr?V=i.DEPTH_COMPONENT24:T===Sn?V=i.DEPTH_COMPONENT32F:T===zr&&(V=i.DEPTH_COMPONENT16),V}function M(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==li?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&h.delete(T)}function E(P){let T=P.target;T.removeEventListener("dispose",E),w(T)}function C(P){let T=n.get(P);if(T.__webglInit===void 0)return;let V=P.source,K=f.get(V);if(K){let tt=K[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(P),Object.keys(K).length===0&&f.delete(V)}n.remove(P)}function b(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let V=P.source,K=f.get(V);delete K[T.__cacheKey],o.memory.textures--}function w(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let tt=0;tt<T.__webglFramebuffer[K].length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[K][tt]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=P.textures;for(let K=0,tt=V.length;K<tt;K++){let Z=n.get(V[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(P)}let A=0;function I(){A=0}function F(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function N(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function k(P,T){let V=n.get(P);if(P.isVideoTexture&&Kt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function O(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Y(V,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function G(P,T){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Y(V,P,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function U(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){J(V,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let W={[us]:i.REPEAT,[cs]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},$={[bn]:i.NEAREST,[Sp]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[li]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},et={[Ap]:i.NEVER,[Dp]:i.ALWAYS,[Rp]:i.LESS,[Yu]:i.LEQUAL,[Cp]:i.EQUAL,[Lp]:i.GEQUAL,[Ip]:i.GREATER,[Pp]:i.NOTEQUAL};function Ct(P,T){if(T.type===Sn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===li||T.magFilter===tc||T.magFilter===ma||T.magFilter===Si||T.minFilter===li||T.minFilter===tc||T.minFilter===ma||T.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,$[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==ma&&T.minFilter!==Si||T.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Qt(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let K=T.source,tt=f.get(K);tt===void 0&&(tt={},f.set(K,tt));let Z=N(T);if(Z!==P.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[Z].usedTimes++;let At=tt[P.__cacheKey];At!==void 0&&(tt[P.__cacheKey].usedTimes--,At.usedTimes===0&&b(T)),P.__cacheKey=Z,P.__webglTexture=tt[Z].texture}return V}function vt(P,T,V){return Math.floor(Math.floor(P/V)/T)}function pt(P,T,V,K){let Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,K,T.data);else{Z.sort((st,dt)=>st.start-dt.start);let At=0;for(let st=1;st<Z.length;st++){let dt=Z[At],zt=Z[st],Tt=dt.start+dt.count,ht=vt(zt.start,T.width,4),$t=vt(dt.start,T.width,4);zt.start<=Tt+1&&ht===$t&&vt(zt.start+zt.count-1,T.width,4)===ht?dt.count=Math.max(dt.count,zt.start+zt.count-dt.start):(++At,Z[At]=zt)}Z.length=At+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let st=0,dt=Z.length;st<dt;st++){let zt=Z[st],Tt=Math.floor(zt.start/4),ht=Math.ceil(zt.count/4),$t=Tt%T.width,z=Math.floor(Tt/T.width),rt=ht,lt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,$t,z,rt,lt,V,K,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Y(P,T,V){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let tt=Qt(P,T),Z=T.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+V);let At=n.get(Z);if(Z.version!==At.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let at=oe.getPrimaries(oe.workingColorSpace),St=T.colorSpace===Gi?null:oe.getPrimaries(T.colorSpace),Et=T.colorSpace===Gi||at===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let st=x(T.image,!1,s.maxTextureSize);st=Ze(T,st);let dt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),Tt=v(T.internalFormat,dt,zt,T.colorSpace,T.isVideoTexture);Ct(K,T);let ht,$t=T.mipmaps,z=T.isVideoTexture!==!0,rt=At.__version===void 0||tt===!0,lt=Z.dataReady,xt=M(T,st);if(T.isDepthTexture)Tt=y(T.format===Br,T.type),rt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Tt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Tt,st.width,st.height,0,dt,zt,null));else if(T.isDataTexture)if($t.length>0){z&&rt&&e.texStorage2D(i.TEXTURE_2D,xt,Tt,$t[0].width,$t[0].height);for(let nt=0,j=$t.length;nt<j;nt++)ht=$t[nt],z?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ht.width,ht.height,dt,zt,ht.data):e.texImage2D(i.TEXTURE_2D,nt,Tt,ht.width,ht.height,0,dt,zt,ht.data);T.generateMipmaps=!1}else z?(rt&&e.texStorage2D(i.TEXTURE_2D,xt,Tt,st.width,st.height),lt&&pt(T,st,dt,zt)):e.texImage2D(i.TEXTURE_2D,0,Tt,st.width,st.height,0,dt,zt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Tt,$t[0].width,$t[0].height,st.depth);for(let nt=0,j=$t.length;nt<j;nt++)if(ht=$t[nt],T.format!==fn)if(dt!==null)if(z){if(lt)if(T.layerUpdates.size>0){let _t=tf(ht.width,ht.height,T.format,T.type);for(let Xt of T.layerUpdates){let _e=ht.data.subarray(Xt*_t/ht.data.BYTES_PER_ELEMENT,(Xt+1)*_t/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Xt,ht.width,ht.height,1,dt,_e)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ht.width,ht.height,st.depth,dt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Tt,ht.width,ht.height,st.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,ht.width,ht.height,st.depth,dt,zt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Tt,ht.width,ht.height,st.depth,0,dt,zt,ht.data)}else{z&&rt&&e.texStorage2D(i.TEXTURE_2D,xt,Tt,$t[0].width,$t[0].height);for(let nt=0,j=$t.length;nt<j;nt++)ht=$t[nt],T.format!==fn?dt!==null?z?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Tt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ht.width,ht.height,dt,zt,ht.data):e.texImage2D(i.TEXTURE_2D,nt,Tt,ht.width,ht.height,0,dt,zt,ht.data)}else if(T.isDataArrayTexture)if(z){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Tt,st.width,st.height,st.depth),lt)if(T.layerUpdates.size>0){let nt=tf(st.width,st.height,T.format,T.type);for(let j of T.layerUpdates){let _t=st.data.subarray(j*nt/st.data.BYTES_PER_ELEMENT,(j+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,st.width,st.height,1,dt,zt,_t)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,dt,zt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,st.width,st.height,st.depth,0,dt,zt,st.data);else if(T.isData3DTexture)z?(rt&&e.texStorage3D(i.TEXTURE_3D,xt,Tt,st.width,st.height,st.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,dt,zt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,st.width,st.height,st.depth,0,dt,zt,st.data);else if(T.isFramebufferTexture){if(rt)if(z)e.texStorage2D(i.TEXTURE_2D,xt,Tt,st.width,st.height);else{let nt=st.width,j=st.height;for(let _t=0;_t<xt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Tt,nt,j,0,dt,zt,null),nt>>=1,j>>=1}}else if($t.length>0){if(z&&rt){let nt=De($t[0]);e.texStorage2D(i.TEXTURE_2D,xt,Tt,nt.width,nt.height)}for(let nt=0,j=$t.length;nt<j;nt++)ht=$t[nt],z?lt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,dt,zt,ht):e.texImage2D(i.TEXTURE_2D,nt,Tt,dt,zt,ht);T.generateMipmaps=!1}else if(z){if(rt){let nt=De(st);e.texStorage2D(i.TEXTURE_2D,xt,Tt,nt.width,nt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,zt,st)}else e.texImage2D(i.TEXTURE_2D,0,Tt,dt,zt,st);g(T)&&p(K),At.__version=Z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,V){if(T.image.length!==6)return;let K=Qt(P,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let Z=n.get(tt);if(tt.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+V);let At=oe.getPrimaries(oe.workingColorSpace),at=T.colorSpace===Gi?null:oe.getPrimaries(T.colorSpace),St=T.colorSpace===Gi||At===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Et=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!Et&&!st?dt[j]=x(T.image[j],!0,s.maxCubemapSize):dt[j]=st?T.image[j].image:T.image[j],dt[j]=Ze(T,dt[j]);let zt=dt[0],Tt=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),$t=v(T.internalFormat,Tt,ht,T.colorSpace),z=T.isVideoTexture!==!0,rt=Z.__version===void 0||K===!0,lt=tt.dataReady,xt=M(T,zt);Ct(i.TEXTURE_CUBE_MAP,T);let nt;if(Et){z&&rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,$t,zt.width,zt.height);for(let j=0;j<6;j++){nt=dt[j].mipmaps;for(let _t=0;_t<nt.length;_t++){let Xt=nt[_t];T.format!==fn?Tt!==null?z?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Xt.width,Xt.height,Tt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,$t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Xt.width,Xt.height,Tt,ht,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,$t,Xt.width,Xt.height,0,Tt,ht,Xt.data)}}}else{if(nt=T.mipmaps,z&&rt){nt.length>0&&xt++;let j=De(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,$t,j.width,j.height)}for(let j=0;j<6;j++)if(st){z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Tt,ht,dt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,dt[j].width,dt[j].height,0,Tt,ht,dt[j].data);for(let _t=0;_t<nt.length;_t++){let _e=nt[_t].image[j].image;z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,_e.width,_e.height,Tt,ht,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,$t,_e.width,_e.height,0,Tt,ht,_e.data)}}else{z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Tt,ht,dt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,$t,Tt,ht,dt[j]);for(let _t=0;_t<nt.length;_t++){let Xt=nt[_t];z?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,Tt,ht,Xt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,$t,Tt,ht,Xt.image[j])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),Z.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ot(P,T,V,K,tt,Z){let At=r.convert(V.format,V.colorSpace),at=r.convert(V.type),St=v(V.internalFormat,At,at,V.colorSpace),Et=n.get(T),st=n.get(V);if(st.__renderTarget=T,!Et.__hasExternalTextures){let dt=Math.max(1,T.width>>Z),zt=Math.max(1,T.height>>Z);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,St,dt,zt,T.depth,0,At,at,null):e.texImage2D(tt,Z,St,dt,zt,0,At,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,tt,st.__webglTexture,0,Se(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,tt,st.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(P,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let K=T.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Z=y(T.stencilBuffer,tt),At=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=Se(T);bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Z,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{let K=T.textures;for(let tt=0;tt<K.length;tt++){let Z=K[tt],At=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),St=v(Z.internalFormat,At,at,Z.colorSpace),Et=Se(T);V&&bt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,St,T.width,T.height):bt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);let tt=K.__webglTexture,Z=Se(T);if(T.depthTexture.format===Ar)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(T.depthTexture.format===Br)bt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function qt(P){let T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?mt(T.__webglFramebuffer[0],P):mt(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),Rt(T.__webglDepthbuffer[K],P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Rt(T.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(P,T,V){let K=n.get(P);T!==void 0&&ot(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&qt(P)}function D(P){let T=P.texture,V=n.get(P),K=n.get(T);P.addEventListener("dispose",E);let tt=P.textures,Z=P.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,o.memory.textures++),Z){V.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[at]=[];for(let St=0;St<T.mipmaps.length;St++)V.__webglFramebuffer[at][St]=i.createFramebuffer()}else V.__webglFramebuffer[at]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)V.__webglFramebuffer[at]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(At)for(let at=0,St=tt.length;at<St;at++){let Et=n.get(tt[at]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&bt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let at=0;at<tt.length;at++){let St=tt[at];V.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[at]);let Et=r.convert(St.format,St.colorSpace),st=r.convert(St.type),dt=v(St.internalFormat,Et,st,St.colorSpace,P.isXRRenderTarget===!0),zt=Se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,V.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)ot(V.__webglFramebuffer[at][St],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St);else ot(V.__webglFramebuffer[at],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let at=0,St=tt.length;at<St;at++){let Et=tt[at],st=n.get(Et),dt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,st.__webglTexture),Ct(dt,Et),ot(V.__webglFramebuffer,P,Et,i.COLOR_ATTACHMENT0+at,dt,0),g(Et)&&p(dt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),Ct(at,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)ot(V.__webglFramebuffer[St],P,T,i.COLOR_ATTACHMENT0,at,St);else ot(V.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,at,0);g(T)&&p(at),e.unbindTexture()}P.depthBuffer&&qt(P)}function ce(P){let T=P.textures;for(let V=0,K=T.length;V<K;V++){let tt=T[V];if(g(tt)){let Z=_(P),At=n.get(tt).__webglTexture;e.bindTexture(Z,At),p(Z),e.unbindTexture()}}}let Vt=[],Dt=[];function Mt(P){if(P.samples>0){if(bt(P)===!1){let T=P.textures,V=P.width,K=P.height,tt=i.COLOR_BUFFER_BIT,Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),at=T.length>1;if(at)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let St=P.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let st=n.get(T[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,tt,i.NEAREST),c===!0&&(Vt.length=0,Dt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Vt.push(Z),Dt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let st=n.get(T[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Se(P){return Math.min(s.maxSamples,P.samples)}function bt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Kt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ze(P,T){let V=P.colorSpace,K=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ks&&V!==Gi&&(oe.getTransfer(V)===fe?(K!==fn||tt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function De(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=U,this.rebindTextures=Fe,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=bt}function wv(i,t){function e(n,s=Gi){let r,o=oe.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===Bu)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===gs)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Or)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===fn)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===qu)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===ga||n===xa||n===ya||n===_a)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mc||n===gc||n===xc||n===yc||n===_c||n===vc||n===Mc||n===bc||n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Ic||n===Pc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sv=`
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

}`,pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new un({vertexShader:Sv,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mf=class extends ki{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new pf,p={},_=e.getContextAttributes(),v=null,y=null,M=[],S=[],E=new ft,C=null,b=new Ke;b.viewport=new ee;let w=new Ke;w.viewport=new ee;let A=[b,w],I=new Vl,F=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=M[Y];return J===void 0&&(J=new Pr,M[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=M[Y];return J===void 0&&(J=new Pr,M[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=M[Y];return J===void 0&&(J=new Pr,M[Y]=J),J.getHandSpace()};function k(Y){let J=S.indexOf(Y.inputSource);if(J===-1)return;let ot=M[J];ot!==void 0&&(ot.update(Y.inputSource,Y.frame,l||o),ot.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let Y=0;Y<M.length;Y++){let J=S[Y];J!==null&&(S[Y]=null,M[Y].disconnect(J))}F=null,N=null,g.reset();for(let Y in p)delete p[Y];t.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Rt=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?Br:Ar,Rt=_.stencil?kr:gs);let qt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new vi(f.textureWidth,f.textureHeight,{format:fn,type:ui,depthTexture:new Vo(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new vi(d.framebufferWidth,d.framebufferHeight,{format:fn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Y){for(let J=0;J<Y.removed.length;J++){let ot=Y.removed[J],Rt=S.indexOf(ot);Rt>=0&&(S[Rt]=null,M[Rt].disconnect(ot))}for(let J=0;J<Y.added.length;J++){let ot=Y.added[J],Rt=S.indexOf(ot);if(Rt===-1){for(let qt=0;qt<M.length;qt++)if(qt>=S.length){S.push(ot),Rt=qt;break}else if(S[qt]===null){S[qt]=ot,Rt=qt;break}if(Rt===-1)break}let mt=M[Rt];mt&&mt.connect(ot)}}let U=new L,W=new L;function $(Y,J,ot){U.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(ot.matrixWorld);let Rt=U.distanceTo(W),mt=J.projectionMatrix.elements,qt=ot.projectionMatrix.elements,Fe=mt[14]/(mt[10]-1),D=mt[14]/(mt[10]+1),ce=(mt[9]+1)/mt[5],Vt=(mt[9]-1)/mt[5],Dt=(mt[8]-1)/mt[0],Mt=(qt[8]+1)/qt[0],Se=Fe*Dt,bt=Fe*Mt,Kt=Rt/(-Dt+Mt),Ze=Kt*-Dt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ze),Y.translateZ(Kt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),mt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let De=Fe+Kt,P=D+Kt,T=Se-Ze,V=bt+(Rt-Ze),K=ce*D/P*De,tt=Vt*D/P*De;Y.projectionMatrix.makePerspective(T,V,K,tt,De,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let J=Y.near,ot=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),I.near=w.near=b.near=J,I.far=w.far=b.far=ot,(F!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,N=I.far),I.layers.mask=Y.layers.mask|6,b.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;let Rt=Y.parent,mt=I.cameras;et(I,Rt);for(let qt=0;qt<mt.length;qt++)et(mt[qt],Rt);mt.length===2?$(I,b,w):I.projectionMatrix.copy(b.projectionMatrix),Ct(Y,I,Rt)};function Ct(Y,J,ot){ot===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ot.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Io*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let Qt=null;function vt(Y,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Rt=!1;ot.length!==I.cameras.length&&(I.cameras.length=0,Rt=!0);for(let D=0;D<ot.length;D++){let ce=ot[D],Vt=null;if(d!==null)Vt=d.getViewport(ce);else{let Mt=u.getViewSubImage(f,ce);Vt=Mt.viewport,D===0&&(t.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(y))}let Dt=A[D];Dt===void 0&&(Dt=new Ke,Dt.layers.enable(D),Dt.viewport=new ee,A[D]=Dt),Dt.matrix.fromArray(ce.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(ce.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),D===0&&(I.matrix.copy(Dt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Rt===!0&&I.cameras.push(Dt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let D=u.getDepthInformation(ot[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ot.length;D++){let ce=ot[D].camera;if(ce){let Vt=p[ce];Vt||(Vt=new Go,p[ce]=Vt);let Dt=u.getCameraImage(ce);Vt.sourceTexture=Dt}}}}for(let ot=0;ot<M.length;ot++){let Rt=S[ot],mt=M[ot];Rt!==null&&mt!==void 0&&mt.update(Rt,J,l||o)}Qt&&Qt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let pt=new um;pt.setAnimationLoop(vt),this.setAnimationLoop=function(Y){Qt=Y},this.dispose=function(){}}},tr=new tn,Tv=new wt;function Av(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ku(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,tr.copy(y),tr.x*=-1,tr.y*=-1,tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),g.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(tr)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let M=v.program;n.updateUBOMapping(_,M);let S=t.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){let v=u();_.__bindingPointIndex=v;let y=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,E=y.length;S<E;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,w=C.length;b<w;b++){let A=C[b];if(d(A,S,b,M)===!0){let I=A.__offset,F=Array.isArray(A.value)?A.value:[A.value],N=0;for(let k=0;k<F.length;k++){let O=F[k],G=x(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+N,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,N),N+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,v,y,M){let S=_.value,E=v+"_"+y;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{let C=M[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(_){let v=_.uniforms,y=0,M=16;for(let E=0,C=v.length;E<C;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,A=b.length;w<A;w++){let I=b[w],F=Array.isArray(I.value)?I.value:[I.value];for(let N=0,k=F.length;N<k;N++){let O=F[N],G=x(O),U=y%M,W=U%G.boundary,$=U+W;y+=W,$!==0&&M-$<G.storage&&(y+=M-$),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=G.storage}}}let S=y%M;return S>0&&(y+=M-S),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Bc=class{constructor(t={}){let{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=ze;let S=0,E=0,C=null,b=-1,w=null,A=new ee,I=new ee,F=null,N=new Nt(0),k=0,O=e.width,G=e.height,U=1,W=null,$=null,et=new ee(0,0,O,G),Ct=new ee(0,0,O,G),Qt=!1,vt=new Wn,pt=!1,Y=!1,J=new wt,ot=new L,Rt=new ee,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Fe(){return C===null?U:1}let D=n;function ce(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),D===null){let B="webgl2";if(D=ce(B,R),D===null)throw ce(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Vt,Dt,Mt,Se,bt,Kt,Ze,De,P,T,V,K,tt,Z,At,at,St,Et,st,dt,zt,Tt,ht,$t;function z(){Vt=new Xy(D),Vt.init(),Tt=new wv(D,Vt),Dt=new ky(D,Vt,t,Tt),Mt=new Mv(D,Vt),Dt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),Se=new $y(D),bt=new lv,Kt=new bv(D,Vt,Mt,bt,Dt,Tt,Se),Ze=new Hy(y),De=new qy(y),P=new ex(D),ht=new zy(D,P),T=new Yy(D,P,Se,ht),V=new Jy(D,T,P,Se),st=new Ky(D,Dt,Kt),at=new By(bt),K=new av(y,Ze,De,Vt,Dt,ht,at),tt=new Av(y,bt),Z=new hv,At=new gv(Vt),Et=new Ny(y,Ze,De,Mt,V,d,c),St=new _v(y,V,Dt),$t=new Rv(D,Se,Dt,Mt),dt=new Oy(D,Vt,Se),zt=new Zy(D,Vt,Se),Se.programs=K.programs,y.capabilities=Dt,y.extensions=Vt,y.properties=bt,y.renderLists=Z,y.shadowMap=St,y.state=Mt,y.info=Se}z();let rt=new mf(y,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(O,G,!1))},this.getSize=function(R){return R.set(O,G)},this.setSize=function(R,B,q=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,G=B,e.width=Math.floor(R*U),e.height=Math.floor(B*U),q===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(O*U,G*U).floor()},this.setDrawingBufferSize=function(R,B,q){O=R,G=B,U=q,e.width=Math.floor(R*q),e.height=Math.floor(B*q),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,B,q,X){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,B,q,X),Mt.viewport(A.copy(et).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(Ct)},this.setScissor=function(R,B,q,X){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,B,q,X),Mt.scissor(I.copy(Ct).multiplyScalar(U).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){Mt.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,q=!0){let X=0;if(R){let H=!1;if(C!==null){let it=C.texture.format;H=it===ac||it===oc||it===rc}if(H){let it=C.texture.type,ut=it===ui||it===gs||it===zr||it===kr||it===nc||it===ic,yt=Et.getClearColor(),gt=Et.getClearAlpha(),Ft=yt.r,kt=yt.g,It=yt.b;ut?(m[0]=Ft,m[1]=kt,m[2]=It,m[3]=gt,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Ft,x[1]=kt,x[2]=It,x[3]=gt,D.clearBufferiv(D.COLOR,0,x))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),q&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Et.dispose(),Z.dispose(),At.dispose(),bt.dispose(),Ze.dispose(),De.dispose(),V.dispose(),ht.dispose(),$t.dispose(),K.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",yi),rt.removeEventListener("sessionend",ad),Is.stop()};function lt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=Se.autoReset,B=St.enabled,q=St.autoUpdate,X=St.needsUpdate,H=St.type;z(),Se.autoReset=R,St.enabled=B,St.autoUpdate=q,St.needsUpdate=X,St.type=H}function nt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function j(R){let B=R.target;B.removeEventListener("dispose",j),_t(B)}function _t(R){Xt(R),bt.remove(R)}function Xt(R){let B=bt.get(R).programs;B!==void 0&&(B.forEach(function(q){K.releaseProgram(q)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,q,X,H,it){B===null&&(B=mt);let ut=H.isMesh&&H.matrixWorld.determinant()<0,yt=V0(R,B,q,X,H);Mt.setMaterial(X,ut);let gt=q.index,Ft=1;if(X.wireframe===!0){if(gt=T.getWireframeAttribute(q),gt===void 0)return;Ft=2}let kt=q.drawRange,It=q.attributes.position,ne=kt.start*Ft,pe=(kt.start+kt.count)*Ft;it!==null&&(ne=Math.max(ne,it.start*Ft),pe=Math.min(pe,(it.start+it.count)*Ft)),gt!==null?(ne=Math.max(ne,0),pe=Math.min(pe,gt.count)):It!=null&&(ne=Math.max(ne,0),pe=Math.min(pe,It.count));let Ce=pe-ne;if(Ce<0||Ce===1/0)return;ht.setup(H,X,yt,q,gt);let Me,xe=dt;if(gt!==null&&(Me=P.get(gt),xe=zt,xe.setIndex(Me)),H.isMesh)X.wireframe===!0?(Mt.setLineWidth(X.wireframeLinewidth*Fe()),xe.setMode(D.LINES)):xe.setMode(D.TRIANGLES);else if(H.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),Mt.setLineWidth(Lt*Fe()),H.isLineSegments?xe.setMode(D.LINES):H.isLineLoop?xe.setMode(D.LINE_LOOP):xe.setMode(D.LINE_STRIP)}else H.isPoints?xe.setMode(D.POINTS):H.isSprite&&xe.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Lt=H._multiDrawStarts,Te=H._multiDrawCounts,ae=H._multiDrawCount,Ln=gt?P.get(gt).bytesPerElement:1,ur=bt.get(X).currentProgram.getUniforms();for(let Dn=0;Dn<ae;Dn++)ur.setValue(D,"_gl_DrawID",Dn),xe.render(Lt[Dn]/Ln,Te[Dn])}else if(H.isInstancedMesh)xe.renderInstances(ne,Ce,H.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,Lt);xe.renderInstances(ne,Ce,Te)}else xe.render(ne,Ce)};function _e(R,B,q){R.transparent===!0&&R.side===Ie&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Ga(R,B,q),R.side=Oi,R.needsUpdate=!0,Ga(R,B,q),R.side=Ie):Ga(R,B,q)}this.compile=function(R,B,q=null){q===null&&(q=R),p=At.get(q),p.init(B),v.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==q&&R.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let X=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let it=H.material;if(it)if(Array.isArray(it))for(let ut=0;ut<it.length;ut++){let yt=it[ut];_e(yt,q,H),X.add(yt)}else _e(it,q,H),X.add(it)}),p=v.pop(),X},this.compileAsync=function(R,B,q=null){let X=this.compile(R,B,q);return new Promise(H=>{function it(){if(X.forEach(function(ut){bt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){H(R);return}setTimeout(it,10)}Vt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let he=null;function Pi(R){he&&he(R)}function yi(){Is.stop()}function ad(){Is.start()}let Is=new um;Is.setAnimationLoop(Pi),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(R){he=R,rt.setAnimationLoop(R),R===null?Is.stop():Is.start()},rt.addEventListener("sessionstart",yi),rt.addEventListener("sessionend",ad),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,B,C),p=At.get(R,v.length),p.init(B),v.push(p),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),vt.setFromProjectionMatrix(J,ai,B.reversedDepth),Y=this.localClippingEnabled,pt=at.init(this.clippingPlanes,Y),g=Z.get(R,_.length),g.init(),_.push(g),rt.enabled===!0&&rt.isPresenting===!0){let it=y.xr.getDepthSensingMesh();it!==null&&Bh(it,B,-1/0,y.sortObjects)}Bh(R,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(W,$),qt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,qt&&Et.addToRenderList(g,R),this.info.render.frame++,pt===!0&&at.beginShadows();let q=p.state.shadowsArray;St.render(q,R,B),pt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,H=g.transmissive;if(p.setupLights(),B.isArrayCamera){let it=B.cameras;if(H.length>0)for(let ut=0,yt=it.length;ut<yt;ut++){let gt=it[ut];cd(X,H,R,gt)}qt&&Et.render(R);for(let ut=0,yt=it.length;ut<yt;ut++){let gt=it[ut];ld(g,R,gt,gt.viewport)}}else H.length>0&&cd(X,H,R,B),qt&&Et.render(R),ld(g,R,B);C!==null&&E===0&&(Kt.updateMultisampleRenderTarget(C),Kt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,B),ht.resetDefaultState(),b=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],pt===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Bh(R,B,q,X){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||vt.intersectsSprite(R)){X&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(J);let ut=V.update(R),yt=R.material;yt.visible&&g.push(R,ut,yt,q,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||vt.intersectsObject(R))){let ut=V.update(R),yt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Rt.copy(ut.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(J)),Array.isArray(yt)){let gt=ut.groups;for(let Ft=0,kt=gt.length;Ft<kt;Ft++){let It=gt[Ft],ne=yt[It.materialIndex];ne&&ne.visible&&g.push(R,ut,ne,q,Rt.z,It)}}else yt.visible&&g.push(R,ut,yt,q,Rt.z,null)}}let it=R.children;for(let ut=0,yt=it.length;ut<yt;ut++)Bh(it[ut],B,q,X)}function ld(R,B,q,X){let H=R.opaque,it=R.transmissive,ut=R.transparent;p.setupLightsView(q),pt===!0&&at.setGlobalState(y.clippingPlanes,q),X&&Mt.viewport(A.copy(X)),H.length>0&&Va(H,B,q),it.length>0&&Va(it,B,q),ut.length>0&&Va(ut,B,q),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function cd(R,B,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new vi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Or:ui,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let it=p.state.transmissionRenderTarget[X.id],ut=X.viewport||A;it.setSize(ut.z*y.transmissionResolutionScale,ut.w*y.transmissionResolutionScale);let yt=y.getRenderTarget(),gt=y.getActiveCubeFace(),Ft=y.getActiveMipmapLevel();y.setRenderTarget(it),y.getClearColor(N),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),qt&&Et.render(q);let kt=y.toneMapping;y.toneMapping=Vi;let It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),pt===!0&&at.setGlobalState(y.clippingPlanes,X),Va(R,q,X),Kt.updateMultisampleRenderTarget(it),Kt.updateRenderTargetMipmap(it),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let pe=0,Ce=B.length;pe<Ce;pe++){let Me=B[pe],xe=Me.object,Lt=Me.geometry,Te=Me.material,ae=Me.group;if(Te.side===Ie&&xe.layers.test(X.layers)){let Ln=Te.side;Te.side=en,Te.needsUpdate=!0,hd(xe,q,X,Lt,Te,ae),Te.side=Ln,Te.needsUpdate=!0,ne=!0}}ne===!0&&(Kt.updateMultisampleRenderTarget(it),Kt.updateRenderTargetMipmap(it))}y.setRenderTarget(yt,gt,Ft),y.setClearColor(N,k),It!==void 0&&(X.viewport=It),y.toneMapping=kt}function Va(R,B,q){let X=B.isScene===!0?B.overrideMaterial:null;for(let H=0,it=R.length;H<it;H++){let ut=R[H],yt=ut.object,gt=ut.geometry,Ft=ut.group,kt=ut.material;kt.allowOverride===!0&&X!==null&&(kt=X),yt.layers.test(q.layers)&&hd(yt,B,q,gt,kt,Ft)}}function hd(R,B,q,X,H,it){R.onBeforeRender(y,B,q,X,H,it),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(y,B,q,X,R,it),H.transparent===!0&&H.side===Ie&&H.forceSinglePass===!1?(H.side=en,H.needsUpdate=!0,y.renderBufferDirect(q,B,X,H,R,it),H.side=Oi,H.needsUpdate=!0,y.renderBufferDirect(q,B,X,H,R,it),H.side=Ie):y.renderBufferDirect(q,B,X,H,R,it),R.onAfterRender(y,B,q,X,H,it)}function Ga(R,B,q){B.isScene!==!0&&(B=mt);let X=bt.get(R),H=p.state.lights,it=p.state.shadowsArray,ut=H.state.version,yt=K.getParameters(R,H.state,it,B,q),gt=K.getProgramCacheKey(yt),Ft=X.programs;X.environment=R.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(R.isMeshStandardMaterial?De:Ze).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Ft===void 0&&(R.addEventListener("dispose",j),Ft=new Map,X.programs=Ft);let kt=Ft.get(gt);if(kt!==void 0){if(X.currentProgram===kt&&X.lightsStateVersion===ut)return fd(R,yt),kt}else yt.uniforms=K.getUniforms(R),R.onBeforeCompile(yt,y),kt=K.acquireProgram(yt,gt),Ft.set(gt,kt),X.uniforms=yt.uniforms;let It=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(It.clippingPlanes=at.uniform),fd(R,yt),X.needsLights=W0(R),X.lightsStateVersion=ut,X.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.lightProbe.value=H.state.probe,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.directionalShadowMap.value=H.state.directionalShadowMap,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotShadowMap.value=H.state.spotShadowMap,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMap.value=H.state.pointShadowMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=kt,X.uniformsList=null,kt}function ud(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=qr.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function fd(R,B){let q=bt.get(R);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function V0(R,B,q,X,H){B.isScene!==!0&&(B=mt),Kt.resetTextureUnits();let it=B.fog,ut=X.isMeshStandardMaterial?B.environment:null,yt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ks,gt=(X.isMeshStandardMaterial?De:Ze).get(X.envMap||ut),Ft=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,kt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,pe=!!q.morphAttributes.color,Ce=Vi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ce=y.toneMapping);let Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=Me!==void 0?Me.length:0,Lt=bt.get(X),Te=p.state.lights;if(pt===!0&&(Y===!0||R!==w)){let hn=R===w&&X.id===b;at.setState(X,R,hn)}let ae=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Te.state.version||Lt.outputColorSpace!==yt||H.isBatchedMesh&&Lt.batching===!1||!H.isBatchedMesh&&Lt.batching===!0||H.isBatchedMesh&&Lt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Lt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Lt.instancing===!1||!H.isInstancedMesh&&Lt.instancing===!0||H.isSkinnedMesh&&Lt.skinning===!1||!H.isSkinnedMesh&&Lt.skinning===!0||H.isInstancedMesh&&Lt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Lt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Lt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Lt.instancingMorph===!1&&H.morphTexture!==null||Lt.envMap!==gt||X.fog===!0&&Lt.fog!==it||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==at.numPlanes||Lt.numIntersection!==at.numIntersection)||Lt.vertexAlphas!==Ft||Lt.vertexTangents!==kt||Lt.morphTargets!==It||Lt.morphNormals!==ne||Lt.morphColors!==pe||Lt.toneMapping!==Ce||Lt.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,Lt.__version=X.version);let Ln=Lt.currentProgram;ae===!0&&(Ln=Ga(X,B,H));let ur=!1,Dn=!1,fo=!1,Ae=Ln.getUniforms(),Hn=Lt.uniforms;if(Mt.useProgram(Ln.program)&&(ur=!0,Dn=!0,fo=!0),X.id!==b&&(b=X.id,Dn=!0),ur||w!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ae.setValue(D,"projectionMatrix",R.projectionMatrix),Ae.setValue(D,"viewMatrix",R.matrixWorldInverse);let vn=Ae.map.cameraPosition;vn!==void 0&&vn.setValue(D,ot.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&Ae.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Dn=!0,fo=!0)}if(H.isSkinnedMesh){Ae.setOptional(D,H,"bindMatrix"),Ae.setOptional(D,H,"bindMatrixInverse");let hn=H.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ae.setValue(D,"boneTexture",hn.boneTexture,Kt))}H.isBatchedMesh&&(Ae.setOptional(D,H,"batchingTexture"),Ae.setValue(D,"batchingTexture",H._matricesTexture,Kt),Ae.setOptional(D,H,"batchingIdTexture"),Ae.setValue(D,"batchingIdTexture",H._indirectTexture,Kt),Ae.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Ae.setValue(D,"batchingColorTexture",H._colorsTexture,Kt));let Vn=q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&st.update(H,q,Ln),(Dn||Lt.receiveShadow!==H.receiveShadow)&&(Lt.receiveShadow=H.receiveShadow,Ae.setValue(D,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Hn.envMap.value=gt,Hn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Hn.envMapIntensity.value=B.environmentIntensity),Dn&&(Ae.setValue(D,"toneMappingExposure",y.toneMappingExposure),Lt.needsLights&&G0(Hn,fo),it&&X.fog===!0&&tt.refreshFogUniforms(Hn,it),tt.refreshMaterialUniforms(Hn,X,U,G,p.state.transmissionRenderTarget[R.id]),qr.upload(D,ud(Lt),Hn,Kt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qr.upload(D,ud(Lt),Hn,Kt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(D,"center",H.center),Ae.setValue(D,"modelViewMatrix",H.modelViewMatrix),Ae.setValue(D,"normalMatrix",H.normalMatrix),Ae.setValue(D,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let hn=X.uniformsGroups;for(let vn=0,Hh=hn.length;vn<Hh;vn++){let Ps=hn[vn];$t.update(Ps,Ln),$t.bind(Ps,Ln)}}return Ln}function G0(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function W0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,B,q){let X=bt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),bt.get(R.texture).__webglTexture=B,bt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let q=bt.get(R);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let q0=D.createFramebuffer();this.setRenderTarget=function(R,B=0,q=0){C=R,S=B,E=q;let X=!0,H=null,it=!1,ut=!1;if(R){let gt=bt.get(R);if(gt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(gt.__webglFramebuffer===void 0)Kt.setupRenderTarget(R);else if(gt.__hasExternalTextures)Kt.rebindTextures(R,bt.get(R.texture).__webglTexture,bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let It=R.depthTexture;if(gt.__boundDepthTexture!==It){if(It!==null&&bt.has(It)&&(R.width!==It.image.width||R.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(R)}}let Ft=R.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ut=!0);let kt=bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?H=kt[B][q]:H=kt[B],it=!0):R.samples>0&&Kt.useMultisampledRTT(R)===!1?H=bt.get(R).__webglMultisampledFramebuffer:Array.isArray(kt)?H=kt[q]:H=kt,A.copy(R.viewport),I.copy(R.scissor),F=R.scissorTest}else A.copy(et).multiplyScalar(U).floor(),I.copy(Ct).multiplyScalar(U).floor(),F=Qt;if(q!==0&&(H=q0),Mt.bindFramebuffer(D.FRAMEBUFFER,H)&&X&&Mt.drawBuffers(R,H),Mt.viewport(A),Mt.scissor(I),Mt.setScissorTest(F),it){let gt=bt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,gt.__webglTexture,q)}else if(ut){let gt=B;for(let Ft=0;Ft<R.textures.length;Ft++){let kt=bt.get(R.textures[Ft]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ft,kt.__webglTexture,q,gt)}}else if(R!==null&&q!==0){let gt=bt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(R,B,q,X,H,it,ut,yt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){Mt.bindFramebuffer(D.FRAMEBUFFER,gt);try{let Ft=R.textures[yt],kt=Ft.format,It=Ft.type;if(!Dt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-X&&q>=0&&q<=R.height-H&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(B,q,X,H,Tt.convert(kt),Tt.convert(It),it))}finally{let Ft=C!==null?bt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(R,B,q,X,H,it,ut,yt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt)if(B>=0&&B<=R.width-X&&q>=0&&q<=R.height-H){Mt.bindFramebuffer(D.FRAMEBUFFER,gt);let Ft=R.textures[yt],kt=Ft.format,It=Ft.type;if(!Dt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(B,q,X,H,Tt.convert(kt),Tt.convert(It),0);let pe=C!==null?bt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,pe);let Ce=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Fp(D,Ce,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(ne),D.deleteSync(Ce),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,q=0){let X=Math.pow(2,-q),H=Math.floor(R.image.width*X),it=Math.floor(R.image.height*X),ut=B!==null?B.x:0,yt=B!==null?B.y:0;Kt.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,ut,yt,H,it),Mt.unbindTexture()};let X0=D.createFramebuffer(),Y0=D.createFramebuffer();this.copyTextureToTexture=function(R,B,q=null,X=null,H=0,it=null){it===null&&(H!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=H,H=0):it=0);let ut,yt,gt,Ft,kt,It,ne,pe,Ce,Me=R.isCompressedTexture?R.mipmaps[it]:R.image;if(q!==null)ut=q.max.x-q.min.x,yt=q.max.y-q.min.y,gt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,kt=q.min.y,It=q.isBox3?q.min.z:0;else{let Vn=Math.pow(2,-H);ut=Math.floor(Me.width*Vn),yt=Math.floor(Me.height*Vn),R.isDataArrayTexture?gt=Me.depth:R.isData3DTexture?gt=Math.floor(Me.depth*Vn):gt=1,Ft=0,kt=0,It=0}X!==null?(ne=X.x,pe=X.y,Ce=X.z):(ne=0,pe=0,Ce=0);let xe=Tt.convert(B.format),Lt=Tt.convert(B.type),Te;B.isData3DTexture?(Kt.setTexture3D(B,0),Te=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Kt.setTexture2DArray(B,0),Te=D.TEXTURE_2D_ARRAY):(Kt.setTexture2D(B,0),Te=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let ae=D.getParameter(D.UNPACK_ROW_LENGTH),Ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ur=D.getParameter(D.UNPACK_SKIP_PIXELS),Dn=D.getParameter(D.UNPACK_SKIP_ROWS),fo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,It);let Ae=R.isDataArrayTexture||R.isData3DTexture,Hn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let Vn=bt.get(R),hn=bt.get(B),vn=bt.get(Vn.__renderTarget),Hh=bt.get(hn.__renderTarget);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,vn.__webglFramebuffer),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Hh.__webglFramebuffer);for(let Ps=0;Ps<gt;Ps++)Ae&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(R).__webglTexture,H,It+Ps),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,it,Ce+Ps)),D.blitFramebuffer(Ft,kt,ut,yt,ne,pe,ut,yt,D.DEPTH_BUFFER_BIT,D.NEAREST);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||bt.has(R)){let Vn=bt.get(R),hn=bt.get(B);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,X0),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Y0);for(let vn=0;vn<gt;vn++)Ae?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Vn.__webglTexture,H,It+vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Vn.__webglTexture,H),Hn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,it,Ce+vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,it),H!==0?D.blitFramebuffer(Ft,kt,ut,yt,ne,pe,ut,yt,D.COLOR_BUFFER_BIT,D.NEAREST):Hn?D.copyTexSubImage3D(Te,it,ne,pe,Ce+vn,Ft,kt,ut,yt):D.copyTexSubImage2D(Te,it,ne,pe,Ft,kt,ut,yt);Mt.bindFramebuffer(D.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Hn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Te,it,ne,pe,Ce,ut,yt,gt,xe,Lt,Me.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,it,ne,pe,Ce,ut,yt,gt,xe,Me.data):D.texSubImage3D(Te,it,ne,pe,Ce,ut,yt,gt,xe,Lt,Me):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,ne,pe,ut,yt,xe,Lt,Me.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,ne,pe,Me.width,Me.height,xe,Me.data):D.texSubImage2D(D.TEXTURE_2D,it,ne,pe,ut,yt,xe,Lt,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,ae),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ur),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fo),it===0&&B.generateMipmaps&&D.generateMipmap(Te),Mt.unbindTexture()},this.initRenderTarget=function(R){bt.get(R).__webglFramebuffer===void 0&&Kt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Kt.setTextureCube(R,0):R.isData3DTexture?Kt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Kt.setTexture2DArray(R,0):Kt.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,Mt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};async function fi(i){let t=await fetch(i);if(!t.ok)throw new Error(i+" "+t.status);let e=new Uint8Array(await t.arrayBuffer());return e[0]===31&&e[1]===139&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),Cv(e)}function Cv(i){let t=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),n=4+t;return{head:e,i16(s,r){let o=s*r,a=new Int32Array(o);for(let c=0,l=0;c<r;c++)for(let h=0,u=0;h<s;h++,l++){let f=i[n+l]|i[n+o+l]<<8;u+=f>>>1^-(f&1),a[h*r+c]=u}return n+=o*2,a},i8(s,r){let o=s*r,a=new Int16Array(o);for(let c=0,l=0;c<r;c++)for(let h=0,u=0;h<s;h++,l++){let f=i[n+l];u+=f>>>1^-(f&1),a[h*r+c]=u}return n+=o,a},raw(s){let r=i.slice(n,n+s);return n+=s,r}}}var ym="assets/";async function _m(){return await fi(ym+"hero.bin")}var qn=(i,t,e=4,n="flipY")=>new Promise((s,r)=>new ua().setOptions({imageOrientation:n,premultiplyAlpha:"none",colorSpaceConversion:"none"}).load(ym+i,o=>{let a=new Qe(o);a.flipY=!1,t&&(a.colorSpace=ze),a.generateMipmaps=!0,a.minFilter=Si,a.anisotropy=e,a.wrapS=a.wrapT=us,a.needsUpdate=!0,s(a)},void 0,r)),vm=()=>Promise.all([qn("body-1024.webp",1),qn("head-1024.webp",1),qn("hair-512.webp",1)]);function Iv(i){let t=i.head,e=t.v,n=i.i16(e,3),s=i.i8(e,3),r=i.i16(e,2),o=i.i8(e,4),a=i.i8(e,4),c=i.raw(e),l=i.raw(t.i*2),h=new Float32Array(e*3),u=new Float32Array(e*3),f=new Float32Array(e*2),d=new Uint8Array(e*4),m=new Uint8Array(e*4),x=new Uint16Array(t.i);for(let g=0;g<e;g++){for(let p=0;p<3;p++)h[g*3+p]=t.lo[p]+(n[g*3+p]&65535)/65535*(t.hi[p]-t.lo[p]),u[g*3+p]=(s[g*3+p]<<24>>24)/127;for(let p=0;p<2;p++)f[g*2+p]=(r[g*2+p]&65535)/65535;for(let p=0;p<4;p++)d[g*4+p]=o[g*4+p],m[g*4+p]=a[g*4+p]}for(let g=0,p=0;g<t.i;g++){let _=l[g*2]|l[g*2+1]<<8,v=p-_;x[g]=v,_||p++}return Pv(h,u,c,e),{pos:h,nor:u,uv:f,si:d,sw:m,kind:Float32Array.from(c),ix:x,groups:t.groups}}function Pv(i,t,e,n){let o=new Map,a=(h,u,f)=>(h+512)*1048576+(u+512)*1024+(f+512),c=h=>[0,1,2].map(u=>Math.floor(i[h*3+u]/.004)),l=new Uint8Array(n);for(let h=0;h<n;h++)if(e[h]<4){let u=a(...c(h));(o.get(u)||o.set(u,[]).get(u)).push(h)}for(let h=0;h<n;h++)if(e[h]<4&&!l[h]){let[u,f,d]=c(h),m=[];for(let _=-1;_<2;_++)for(let v=-1;v<2;v++)for(let y=-1;y<2;y++)for(let M of o.get(a(u+_,f+v,d+y))||[])e[M]===e[h]&&!l[M]&&Math.hypot(i[M*3]-i[h*3],i[M*3+1]-i[h*3+1],i[M*3+2]-i[h*3+2])<.0012&&t[M*3]*t[h*3]+t[M*3+1]*t[h*3+1]+t[M*3+2]*t[h*3+2]>.3&&m.push(M);if(m.length<2)continue;let x=[0,0,0],g=[0,0,0];for(let _ of m)for(let v=0;v<3;v++)x[v]+=i[_*3+v]/m.length,g[v]+=t[_*3+v];let p=Math.hypot(...g)||1;for(let _ of m){l[_]=1;for(let v=0;v<3;v++)i[_*3+v]=x[v],t[_*3+v]=g[v]/p}}}function gm(i){let t=new de,e=(s,r,o,a)=>t.setAttribute(s,new Bt(r,o,a));e("position",i.pos,3),e("normal",i.nor,3),e("uv",i.uv,2),e("skinIndex",i.si,4),e("skinWeight",i.sw,4,!0),e("kind",i.kind,1),t.setIndex(new Bt(i.ix,1));let n=0;return i.groups.forEach((s,r)=>{t.addGroup(n,s,r),n+=s}),t.boundingSphere=new Ve(new L(0,.9,0),1.6),t}function Lv(i){let t=i.pos.length/3,e=new Map,n=new Float32Array(t*3),s=new Int32Array(t),r=[];for(let _=0;_<t;_++){let v=`${Math.round(i.pos[_*3]*2e4)},${Math.round(i.pos[_*3+1]*2e4)},${Math.round(i.pos[_*3+2]*2e4)}`,y=e.get(v);y===void 0&&(y=r.length,e.set(v,y),r.push([0,0,0])),s[_]=y;for(let M=0;M<3;M++)r[y][M]+=i.nor[_*3+M]}for(let _=0;_<t;_++){let v=r[s[_]],y=Math.hypot(...v)||1;for(let M=0;M<3;M++)n[_*3+M]=v[M]/y}let o=Array.from(i.pos),a=Array.from(i.nor),c=Array.from(i.uv),l=Array.from(i.si),h=Array.from(i.sw),u=Array.from(i.kind),f=[],d=new Map,m=t,x=i.groups[0]+i.groups[1],g=[i.groups[0]*4,i.groups[1]*4,i.groups[2]],p=(_,v)=>{_>v&&([_,v]=[v,_]);let y=_*65536+v,M=d.get(y);if(M!==void 0)return M;let S=0,E=0,C=[0,1,2].map(W=>i.pos[v*3+W]-i.pos[_*3+W]);for(let W=0;W<3;W++)S+=C[W]*n[_*3+W],E-=C[W]*n[v*3+W];let b=u[_]===5||u[_]===6?0:1,w=[],I=.16*Math.hypot(...C);S=Math.max(-I,Math.min(I,S)),E=Math.max(-I,Math.min(I,E));for(let W=0;W<3;W++)o.push((i.pos[_*3+W]+i.pos[v*3+W])/2-b*(S*n[_*3+W]+E*n[v*3+W])/8),w.push(i.nor[_*3+W]+i.nor[v*3+W]);let F=Math.hypot(...w)||1;a.push(w[0]/F,w[1]/F,w[2]/F),c.push((i.uv[_*2]+i.uv[v*2])/2,(i.uv[_*2+1]+i.uv[v*2+1])/2),u.push(i.kind[_]);let N={};for(let W of[_,v])for(let $=0;$<4;$++)i.sw[W*4+$]&&(N[i.si[W*4+$]]=(N[i.si[W*4+$]]||0)+i.sw[W*4+$]);let k=Object.entries(N).sort((W,$)=>$[1]-W[1]||W[0]-$[0]).slice(0,4),O=k.reduce((W,$)=>W+$[1],0),G=255,U=k.map(W=>{let $=Math.round(W[1]/O*255);return G-=$,$});U[0]+=G;for(let W=0;W<4;W++)l.push(k[W]?+k[W][0]:0),h.push(U[W]||0);return d.set(y,m),m++};for(let _=0;_<x;_+=3){let v=i.ix[_],y=i.ix[_+1],M=i.ix[_+2],S=p(v,y),E=p(y,M),C=p(M,v);f.push(v,S,C,S,y,E,C,E,M,S,E,C)}for(let _=x;_<i.ix.length;_++)f.push(i.ix[_]);return{pos:new Float32Array(o),nor:new Float32Array(a),uv:new Float32Array(c),si:new Uint8Array(l),sw:new Uint8Array(h),kind:new Float32Array(u),ix:new Uint32Array(f),groups:g}}var Dv=`
  #if NUM_DIR_LIGHTS > 0
  { vec3 sunD = directionalLights[ 0 ].direction, sunC = directionalLights[ 0 ].color; float nl = dot( normal, sunD ), rim = pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 4. );
    if ( isSkin > .5 ) { float wr = smoothstep( -.32, .3, nl ) * .20 - max( nl, 0. ) * .10; reflectedLight.directDiffuse += max( wr, 0. ) * sunC * vec3( .50, .22, .14 ) * diffuseColor.rgb; }
    else if ( isCloth > .5 ) reflectedLight.indirectDiffuse += rim * diffuseColor.rgb * ( .35 + .25 * sunC ); }
  #endif`,Vc={top:{value:new ee(1,1,1,0)},leg:{value:new ee(1,1,1,0)}};function xm(i,t){return i.onBeforeCompile=e=>{e.uniforms.wTop=Vc.top,e.uniforms.wLeg=Vc.leg,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float kind; varying float vKind; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKind = kind; vP = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKind; varying vec3 vP; uniform vec4 wTop, wLeg; float isSkin, isCloth;
      float hs( float n ) { return fract( sin( n * 91.17 ) * 4375.85 ); } float strand( float x, float y ) { float i = floor( x ), f = x - i, a = hs( i + floor( y ) * 17. ), b = hs( i + 1. + floor( y ) * 17. ); return mix( a, b, f * f * ( 3. - 2. * f ) ); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float k = floor( vKind + .5 ), lum = dot( diffuseColor.rgb, vec3( .33 ) ); isSkin = float( k == 3. ); isCloth = float( k < 1.5 || k == 5. );
        if ( k < .5 && wTop.a > 0. ) diffuseColor.rgb = wTop.rgb * clamp( lum / wTop.a, .35, 1.5 ); else if ( k == 1. && wLeg.a > 0. ) diffuseColor.rgb = wLeg.rgb * clamp( lum / wLeg.a, .35, 1.5 );
        ${t?`roughnessFactor = k < .5 ? .84 : k < 1.5 ? .88 : k < 2.5 ? .58 : k < 3.5 ? .56 : .9;
        if ( isCloth > .5 ) { vec2 w = vMapUv * ( k < .5 ? 620. : 760. ); float fade = 1. - smoothstep( .25, .8, max( fwidth( w.x ), fwidth( w.y ) ) ); vec2 t = sin( w * 6.2831 ); diffuseColor.rgb *= 1. + fade * ( k < .5 ? .07 * t.x * t.y : .10 * sin( ( w.x + w.y ) * 6.2831 ) ); }`:`roughnessFactor = k == 4. ? .07 : k == 6. ? .5 : mix( .78, .50, smoothstep( .015, .09, lum ) ); float hair = ( 1. - smoothstep( .012, .05, lum ) ) * float( k == 3. ); isSkin *= 1. - hair;
        if ( hair > .01 ) { vec3 c = vP - vec3( 0., 1.62, .0 ); float an = atan( c.x, -c.z ) + .02 * sin( c.y * 60. ), up = 1. - smoothstep( .06, .15, c.y ), y = c.y * 26. + hs( floor( an * 60. ) ), fy = fract( y ); float s1 = mix( strand( an * 210., y ), strand( an * 210., y + 1. ), fy * fy ), s2 = strand( an * 74. + 9., y * .4 ); float fd = 1. - smoothstep( .4, 1.6, fwidth( an * 210. ) ); s1 = mix( .5, s1, fd ); diffuseColor.rgb = mix( diffuseColor.rgb, ( diffuseColor.rgb * .8 + vec3( .0075, .0058, .0048 ) ) * ( .30 + 1.5 * s1 * ( .55 + .9 * s2 ) ), hair ); roughnessFactor = mix( roughnessFactor, .42 + .4 * s1, hair ); }`}`).replace("#include <lights_fragment_end>","#include <lights_fragment_end>"+Dv)},i.customProgramCacheKey=()=>"hero"+t,i}var Gc=class{constructor(t,[e,n,s]){let r=t.head;this.rig=r,this.data=Iv(t),this.mats=[xm(new ue({map:e,metalness:0}),1),xm(new ue({map:n,metalness:0}),0),new ue({map:s,alphaTest:.32,alphaToCoverage:!0,side:Ie,color:new Nt(1.7,1.45,1.25),roughness:.5,metalness:0})],this.bones=r.bones.map((o,a)=>{let c=new Lr;return c.name=o,c.position.fromArray(r.pos[a]),c.quaternion.fromArray(r.rot[a]),c}),this.root=new ve,r.par.forEach((o,a)=>(o<0?this.root:this.bones[o]).add(this.bones[a])),this.root.updateMatrixWorld(!0),this.skeleton=new Bo(this.bones),this.mesh=new ko(gm(this.data),this.mats),this.mesh.bind(this.skeleton,new wt),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.at=Object.fromEntries(r.bones.map((o,a)=>[o,a])),this.rest=r.rot.map(o=>new ye(...o)),this.blink=2,this.eye=[0,0,0,0],this.eyeT=1,this.q=new ye,this.e=new tn,this.hands=null,this.lid=Object.fromEntries(["L","R"].map(o=>{let a=new ye;return this.bones[this.at[o+"EyeBlinkTop"]].getWorldQuaternion(a),[o,new L(1,0,0).applyQuaternion(a.invert())]})),this.eyeAx=Object.fromEntries(["L","R"].map(o=>{let a=new ye;return this.bones[this.at[o+"Eye"]].getWorldQuaternion(a).invert(),[o,[new L(0,1,0).applyQuaternion(a),new L(1,0,0).applyQuaternion(a)]]}))}wear(t,e){let n=new Nt;for(let[s,r,o]of[[Vc.top,t,.5],[Vc.leg,e,.035]])r?(n.set(r),s.value.set(n.r,n.g,n.b,o)):s.value.w=0}async folds(){let[t,e]=await Promise.all([qn("body-n-1024.webp"),qn("head-n-1024.webp")]);this.normals(t,e)}normals(t,e){this.mats[0].normalMap=t,this.mats[1].normalMap=e,this.mats[0].normalScale.set(1,1),this.mats[1].normalScale.set(.9,.9),this.mats.forEach(n=>{n.needsUpdate=!0})}round(){let t=gm(Lv(this.data)),e=this.mesh.geometry;this.mesh.geometry=t,e.dispose(),this.fine=!0}async sharp(t){let[e,n]=await Promise.all([qn("body-2048.webp",1,t),qn("head-2048.webp",1,t)]);[this.mats[0].map,e].forEach((o,a)=>a||o.dispose()),this.mats[1].map.dispose(),this.mats[0].map=e,this.mats[1].map=n;let[s,r]=await Promise.all([qn("body-n-2048.webp",0,t),qn("head-n-2048.webp",0,t)]);this.mats[0].normalMap?.dispose(),this.mats[1].normalMap?.dispose(),this.normals(s,r),this.crisp=!0}pose(t,e,n){this.map||(this.map=t.B.map(h=>this.bones[this.at[h]]));for(let h=0;h<t.n;h++)this.map[h].quaternion.fromArray(t.lq[h]);this.map[0].position.fromArray(t.wp[0]);let s=t.speed,r=t.grip!==void 0?Math.max(0,Math.min(2,t.grip)):s<.2?0:s<1.4?s/1.4:1+Math.min(1,(s-1.4)/1.4);this.grip=this.grip===void 0?r:this.grip+(r-this.grip)*(1-Math.exp(-n*5));let o=Math.min(1,Math.floor(this.grip)),a=this.grip-o;e.fingers.forEach((h,u)=>{this.bones[this.at[h]].quaternion.fromArray(e.hands[o][u]).slerp(this.q.fromArray(e.hands[o+1][u]),a)}),(this.blink-=n)<-.18&&(this.blink=1.2+Math.random()*3.8);let c=-this.blink,l=c<0?0:c<.06?c/.06:1-(c-.06)/.12;(this.eyeT-=n)<0&&(this.eyeT=.5+Math.random()*2.2,this.eye[2]=(Math.random()-.5)*.3,this.eye[3]=(Math.random()-.5)*.1);for(let h=0;h<2;h++)this.eye[h]+=(this.eye[h+2]-this.eye[h])*(1-Math.exp(-n*30));for(let h of["L","R"]){let u=this.at[h+"EyeBlinkTop"],f=this.at[h+"Eye"];this.bones[u].quaternion.copy(this.rest[u]).multiply(this.q.setFromAxisAngle(this.lid[h],.05+Math.max(0,l)*.48)),this.bones[f].quaternion.copy(this.rest[f]).multiply(this.q.setFromAxisAngle(this.eyeAx[h][0],this.eye[0])).multiply(this.q.setFromAxisAngle(this.eyeAx[h][1],this.eye[1]))}}};var Tn={x0:10.4,x1:14,z0:-3.4,z1:1.4,n:10,run:.36,rise:.15},Wi={x0:14,x1:24,z0:-5,z1:3,y:1.5},cn={x0:24,x1:36,z0:-3.4,z1:1.4},Be={z0:5,z1:12,y:-.14};var Ee=18,Pe={x0:84,x1:246,z0:-44,z1:-5.4},Zr={x0:-262,x1:262,z0:-36,z1:60},Ma=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Uv=24,yf=new Map,Mm=(i,t)=>i*4096+t,$r=i=>Math.floor(i/Uv)+2048,Fv={flat:[],box:[],post:[]},Wc=(i,t)=>yf.get(Mm($r(i),$r(t)))||Fv,xf=new Map;function _f(i,t,e,n,s,r,o){for(let a=$r(e);a<=$r(n);a++)for(let c=$r(s);c<=$r(r);c++){let l=Mm(a,c),h=yf.get(l);h||yf.set(l,h={flat:[],box:[],post:[]}),h[i].push(t)}return o&&(xf.has(o)||xf.set(o,new Set),xf.get(o).add(t)),t}var xs=(i,t)=>_f("flat",i,i.x0,i.x1,i.z0,i.z1,t),bm=(i,t,e,n,s,r=Be.y)=>xs({x0:i,x1:t,z0:e,z1:n,y:r,road:1},s),ie=(i,t,e,n,s=9,r,o=0)=>_f("box",{x0:i,x1:t,z0:e,z1:n,h:s,y:o},i-1.4,t+1.4,e-1.4,n+1.4,r),qc=(i,t,e,n)=>_f("post",{x:i,z:t,r:e},i-e-1.4,i+e+1.4,t-e-1.4,t+e+1.4,n);var Yn=new Set,Nv=[{...Pe,y:(i,t)=>{let e=-5.4-t;return Math.min(1,Math.max(0,Math.min(i-Pe.x0,Pe.x1-i)/3))*(-.02-Math.max(0,e-.5)*.048+.035*Math.sin(i*.31+t*.2)*Math.min(1,e/4))},sand:1}],zv=(i,t,e)=>i.axis==="x"?i.y+(i.y1-i.y)*(t-i.x0)/(i.x1-i.x0):i.axis==="z"?i.y+(i.y1-i.y)*(e-i.z0)/(i.z1-i.z0):i.y;function Ht(i,t){if(i>10&&i<37&&t<3.2){if(Ma(Tn,i,t))return Math.min(Tn.n,Math.floor((i-Tn.x0)/Tn.run+1e-6)+1)*Tn.rise;if(Ma(Wi,i,t))return Wi.y;if(Ma(cn,i,t))return Wi.y*(cn.x1-i)/(cn.x1-cn.x0)}let e=Wc(i,t).flat;for(let n=e.length-1;n>=0;n--)if(Ma(e[n],i,t))return zv(e[n],i,t);for(let n of Nv)if(Ma(n,i,t))return n.y(i,t);return 0}function vf(i,t){if(Xc(i,t))return[0,1,0];let e=Ht(i,t),n=.12,s=Ht(i+n,t),r=Ht(i-n,t),o=Ht(i,t+n),a=Ht(i,t-n),c=Math.abs(s-e)>Math.abs(r-e)?(e-r)/n:(s-e)/n,l=Math.abs(o-e)>Math.abs(a-e)?(e-a)/n:(o-e)/n;Math.abs(c)>.7&&(c=0),Math.abs(l)>.7&&(l=0);let h=Math.hypot(c,1,l);return[-c/h,1/h,-l/h]}var Xc=(i,t,e=0)=>i>Tn.x0-e&&i<Tn.x1+e&&t>Tn.z0&&t<Tn.z1;function wm(i,t,e,n){let s=Tn;if(t>s.z0&&t<s.z1&&i>s.x0-.3&&i<s.x1+.3&&Math.abs(e)>.35){let r=Math.floor((i-s.x0)/s.run),o=s.x0+r*s.run;return r>=0&&r<s.n?[o+s.run*.5+(e>0?.06:-.08),t]:r<0?[e>0?Math.min(i,s.x0-.12):Math.min(i,s.x0-.24),t]:[e>0?Math.max(i,s.x1+.2):Math.max(i,s.x1+.1),t]}for(let r of Wc(i,t).flat)if(!(i<r.x0-.3||i>r.x1+.3||t<r.z0-.3||t>r.z1+.3))for(let[o,a,c]of[[1,r.z0,1],[1,r.z1,-1],[0,r.x0,1],[0,r.x1,-1]]){let l=o?t:i,h=o?n:e,u=l-a;if(Math.abs(u)>.2)continue;let f=o?Ht(i,a-.05):Ht(a-.05,t),d=o?Ht(i,a+.05):Ht(a+.05,t);if(Math.abs(f-d)<.05)continue;let m=f<d?-1:1,x=g=>o?[i,g]:[g,t];if(Math.abs(h)>.4){let g=Math.sign(h);if(u*g>-.11&&u*g<.19)return x(a+g*(u*g<.04?-.11:.19))}else if(Math.abs(u)<.1)return x(a-m*.1)}return[i,t]}var Ov=(...i)=>ie(...i);for(let[i,t,e,n]of[[14,24,-5.6,-4.75],[14,24,2.75,3.4],[10.2,14,-3.75,-3.3],[10.2,14,1.3,1.75],[24,36.2,-3.75,-3.3],[24,36.2,1.3,1.75],[13.75,14.3,-5,-3.3],[13.75,14.3,1.3,3],[23.7,24.25,-5,-3.3],[23.7,24.25,1.3,3]])Ov(i,t,e,n,2.3);bm(-262,262,Be.z0,Be.z1);var qi=[[-206,-164],[-118,-76],[-34,8],[58,100],[142,184]];for(let[i,t]of qi)bm(i,t,Be.z1,Be.z1+2.6);var Xn=[-140,-48,44,122,204];for(let i of Xn)xs({x0:i-1.8,x1:i+1.8,z0:Be.z0-1.3,z1:Be.z0,y:0,y1:Be.y+.015,axis:"z",kind:"pave"}),xs({x0:i-1.8,x1:i+1.8,z0:Be.z1,z1:Be.z1+1.3,y:Be.y+.015,y1:0,axis:"z",kind:"pave"});ie(Zr.x0-2,Pe.x0,-6.4,-5.4,.46,0,-9);ie(Pe.x1,Zr.x1,-6.4,-5.4,.46,0,-9);var Ti=[],ba=[],wa=[[-23,-3.2],[7.2,-4],[39,-3.4]],Sm=[-23,2.5];for(let i=-246;i<250;i+=16){if(i>6&&i<38)continue;let t=i+8;Xn.some(e=>Math.abs(e-i)<3)||ba.push([i,4.1]),Xn.some(e=>Math.abs(e-t)<3)||wa.push([t,3.4]),t<Pe.x0?Ti.push([i+3,-4.05]):Ti.push([i+3,-3.9])}for(let i=-238;i<250;i+=16)!Xn.some(t=>Math.abs(t-i)<3)&&!qi.some(([t,e])=>i>t-1&&i<e+1)&&ba.push([i,12.9]);for(let[i,t]of ba)qc(i,t,.13);for(let[i,t]of wa)qc(i,t,.3);for(let[i,t]of Ti)ie(i-.95,i+.95,t-.3,t+.3,.5);ie(-24.2,-21.8,1.6,3.4,2.6);function dn(i,t,e=.27,n,s=0){i=Math.min(Zr.x1,Math.max(Zr.x0,i)),t=Math.min(Zr.z1,Math.max(Zr.z0,t));for(let r=0;r<2;r++){let o=Wc(i,t);for(let a of o.box){if(a.y>1.9)continue;let c=Math.min(a.x1,Math.max(a.x0,i)),l=Math.min(a.z1,Math.max(a.z0,t)),h=i-c,u=t-l,f=Math.hypot(h,u);if(!(f>=e))if(f>1e-5)i=c+h/f*e,t=l+u/f*e;else{let d=[i-a.x0,a.x1-i,t-a.z0,a.z1-t],m=d.indexOf(Math.min(...d));m===0?i=a.x0-e:m===1?i=a.x1+e:m===2?t=a.z0-e:t=a.z1+e}}for(let a of o.post){let c=i-a.x,l=t-a.z,h=Math.hypot(c,l)||1e-4;h<e+a.r&&(i=a.x+c/h*(e+a.r),t=a.z+l/h*(e+a.r))}for(let a of Yn)a!==n&&!(a.r&&n?.hl)&&Math.abs(a.x-i)<5&&Math.abs(a.z-t)<5&&([i,t]=Yc(a,i,t,e))}return[i,t]}function Yc(i,t,e,n){if(i.r){let d=t-i.x,m=e-i.z,x=Math.hypot(d,m)||1e-4,g=n+i.r;return x<g?[i.x+d/x*g,i.z+m/x*g]:[t,e]}let s=Math.sin(i.yaw),r=Math.cos(i.yaw),o=t-i.x,a=e-i.z,c=o*r-a*s,l=o*s+a*r,h=Math.min(i.hw,Math.max(-i.hw,c)),u=Math.min(i.hl,Math.max(-i.hl,l)),f=Math.hypot(c-h,l-u);return f>=n?[t,e]:(f>1e-5?(c=h+(c-h)/f*n,l=u+(l-u)/f*n):i.hw-Math.abs(c)<i.hl-Math.abs(l)?c=Math.sign(c||1)*(i.hw+n):l=Math.sign(l||1)*(i.hl+n),[i.x+c*r+l*s,i.z-c*s+l*r])}function Em(i,t,e){for(let n of Wc(i,e).box)if(t<n.h&&t>n.y-.1&&i>n.x0-.12&&i<n.x1+.12&&e>n.z0-.12&&e<n.z1+.12)return!0;return t<Ht(i,e)+.14}var Q=(i,t,e)=>i<t?t:i>e?e:i,An=i=>i*i*(3-2*i),se=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),Yt=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],di=i=>[-i[0],-i[1],-i[2],i[3]],Xi=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],Yi=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},me=(i,t)=>{let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*o+n*c-s*a,t[1]+r*a+s*o-e*c,t[2]+r*c+e*a-n*o]},ys=(i,t)=>{let e=Math.hypot(...i),n=Math.hypot(...t),s=e*n+i[0]*t[0]+i[1]*t[1]+i[2]*t[2],r=[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0],s],o=Math.hypot(...r)||1;return r.map(a=>a/o)},Mf=i=>{let t=i[3]<0?-1:1,e=Math.hypot(i[0],i[1],i[2]),n=e<1e-7?2*t:2*Math.atan2(e,t*i[3])/e*t;return[i[0]*n,i[1]*n,i[2]*n]},Tm=i=>{let t=Math.hypot(...i);if(t<1e-7)return[i[0]/2,i[1]/2,i[2]/2,1];let e=Math.sin(t/2)/t;return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},Kr=(i,t,e,n,s,r,o)=>{let a=e[n]*s[r]+e[n+1]*s[r+1]+e[n+2]*s[r+2]+e[n+3]*s[r+3],c=a<0?-o:o,l=1-o,h=e[n]*l+s[r]*c,u=e[n+1]*l+s[r+1]*c,f=e[n+2]*l+s[r+2]*c,d=e[n+3]*l+s[r+3]*c,m=1/Math.hypot(h,u,f,d);i[t]=h*m,i[t+1]=u*m,i[t+2]=f*m,i[t+3]=d*m};var $c={walk:1.4,jog:2.75,sprint:5.7},kv=["walkSlow","walk","walkFast","jog","run","sprint"];function Am(i){let t=i.head,e=t.bones.length,n={};for(let[s,r]of Object.entries(t.clips)){let o=e*4+6,a=i.i16(r.n,o),c=new Float32Array(r.n*e*4),l=new Float32Array(r.n*3),h=new Float32Array(r.n*3);for(let u=0;u<r.n;u++){for(let f=0;f<e*4;f++)c[u*e*4+f]=a[u*o+f]/32767;for(let f=0;f<3;f++)l[u*3+f]=a[u*o+e*4+f]/1e4,h[u*3+f]=a[u*o+e*4+3+f]/(f<2?5e3:1e4)}n[s]={...r,name:s,q:c,pel:l,root:h,ct:r.ct&&Array.from(r.ct,u=>+u)},r.kind==="loop"&&(n[s].speed=r.stride/(r.n-1)*30)}return{bones:t.bones,fingers:t.fingers,hands:t.hands,clips:n}}var Zc=class{constructor(t,e){this.m=t,this.clips=t.clips,this.rig=e;let n=this.B=t.bones,s=this.ix=Object.fromEntries(n.map((o,a)=>[o,a]));this.par=n.map(o=>{let a=e.par[e.bones.indexOf(o)];return a<0?-1:s[e.bones[a]]}),this.off=n.map(o=>e.pos[e.bones.indexOf(o)]),this.legs=["L","R"].map(o=>({th:s[o+"Thigh"],ca:s[o+"Calf"],ft:s[o+"Foot"],to:s[o+"Toe0"],l1:Math.hypot(...this.off[s[o+"Calf"]]),l2:Math.hypot(...this.off[s[o+"Foot"]])}));{let o=[];e.bones.forEach((a,c)=>{o[c]=e.par[c]<0?e.rot[c]:Yt(o[e.par[c]],e.rot[c])});for(let a of this.legs){let c=di(o[e.bones.indexOf(n[a.ft])]),l=di(o[e.bones.indexOf(n[a.to])]),h=a===this.legs[0]?1:-1;a.heel=[-.022,.022].map(u=>me(c,[h*.008+u,-.103,-.073])),a.tip=[-.03,.03].map(u=>me(l,[h*-.004+u,.004,.078]))}for(let a of this.legs)a.front=Math.sign(me(o[e.bones.indexOf(n[a.th])],[0,1,0])[2])}let r=n.length;this.n=r,this.q=new Float32Array(r*4),this.pel=new Float32Array(3),this.prevQ=new Float32Array(r*4),this.prevP=new Float32Array(3),this.lastQ=new Float32Array(r*4),this.lastP=new Float32Array(3),this.oq=new Float32Array(r*3),this.vq=new Float32Array(r*3),this.op=new Float32Array(3),this.vp=new Float32Array(3),this.tq=new Float32Array(r*4),this.tp=new Float32Array(3),this.wq=n.map(()=>[0,0,0,1]),this.wp=n.map(()=>[0,0,0]),this.lq=n.map(()=>[0,0,0,1]),this.feet=[0,1].map(()=>({lock:!1,x:0,z:0,yaw:0,ox:0,oz:0,h:0,h0:0,h1:0,sx:0,sz:0,T:.3,cx:0,cz:0,out:[0,0,0],tilt:[0,0,0,1],slip:0,w:1})),this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,yaw:n,y:Ht(t,e),vy:0,speed:0,yawRate:0,phase:.69,mode:"idle",clip:this.clips.idle,f:0,rate:1,warp:1,lean:0,pitch:0,drop:0,effort:0,breath:0,t:0,still:0,look:0,lookPitch:0,vx:0,vz:0,stairK:0,acc:0,fresh:!0}),this.oq.fill(0),this.vq.fill(0),this.op.fill(0),this.vp.fill(0);for(let s of this.feet)Object.assign(s,{lock:!1,ox:0,oz:0,h:this.y,h0:this.y,h1:this.y,cx:0,cz:0,gx:0,gz:0,pick:null,w:1});this.update(1/60,null),this.fresh=!1}sample(t,e,n,s){let r=t.n-1;e=t.kind==="loop"||t.kind==="idle"?(e%r+r)%r:Q(e,0,r);let a=Math.min(Math.floor(e),r-1),c=e-a,l=this.n*4,h=a*l,u=h+l;for(let f=0;f<this.n;f++){let d=f*4;Kr(n,d,t.q,h+d,t.q,u+d,c)}for(let f=0;f<3;f++)s[f]=t.pel[a*3+f]*(1-c)+t.pel[a*3+3+f]*c}contact(t,e,n){if(!t.ct)return 1;let s=t.n-1;e=t.kind==="loop"?(e%s+s)%s:Q(e,0,s);let r=Math.floor(e),o=t.kind==="loop"?(r+1)%s:Math.min(r+1,s),a=e-r,c=l=>t.ct[l]>>n&1;return c(r)*(1-a)+c(o)*a}frame(t,e){let n=t.n-1,s=((t.R-t.L)%n+n)%n;return e-=Math.floor(e),t.L+(e<.5?e*2*s:s+(e*2-1)*(n-s))}gait(t){let e=kv.map(r=>this.clips[r]);if(t<=e[0].speed)return[e[0],e[0],0,e[0].stride*Q(t/e[0].speed,.72,1)];let n=0;for(;n<e.length-2&&t>e[n+1].speed;)n++;let s=Q((t-e[n].speed)/(e[n+1].speed-e[n].speed),0,1);return[e[n],e[n+1],s,e[n].stride+(e[n+1].stride-e[n].stride)*s]}pose(t,e){if(this.mode!=="move")return this.sample(this.clip,this.f,t,e);let[n,s,r]=this.gait(this.gv);if(this.sample(n,this.frame(n,this.phase),t,e),r<.001)return;let o=this.tq2||(this.tq2=new Float32Array(this.n*4)),a=this.tp2||(this.tp2=[0,0,0]);this.sample(s,this.frame(s,this.phase),o,a);for(let c=0;c<this.n;c++)Kr(t,c*4,t,c*4,o,c*4,r);for(let c=0;c<3;c++)e[c]+=(a[c]-e[c])*r}go(t,e,n,s=1,r=1){let o=this.dt||.016666666666666666;Object.assign(this,{mode:t,clip:e,f:n,rate:s,warp:r}),t==="move"&&(this.gv=this.speed,this.freq=this.speed/this.gait(this.speed)[3]),this.pose(this.tq,this.tp);for(let a=0;a<this.n;a++){let c=a*4,l=this.lastQ.subarray(c,c+4),h=this.prevQ.subarray(c,c+4),u=this.tq.subarray(c,c+4),f=Mf(Yt(l,di(u))),d=Mf(Yt(h,di(u)));for(let m=0;m<3;m++)this.oq[a*3+m]=f[m],this.vq[a*3+m]=Q((f[m]-d[m])/o,-9,9)*.5}for(let a=0;a<3;a++)this.op[a]=this.lastP[a]-this.tp[a],this.vp[a]=Q((this.lastP[a]-this.prevP[a])/o,-2,2)*.5}begin(t,e){let n=se(t-this.yaw),s=Math.abs(n);if(this.dir0=t,s<.5){let a=e>2;this.go("start",this.clips[a?"runStart":"walkStart"],a?2:5,a?1.3:1.5),this.turnTo=n;return}let r=s<1.55?60:s<2.6?120:180,o=this.clips["turn"+(n>0?"L":"R")+r];this.go("start",o,2,{60:1.45,120:1.6,180:1.7}[r],s/(r*Math.PI/180)),this.turnTo=0}halt(){let t=this.speed>2.1,e=[9];for(let o of["","M"]){let a=this.clips[(t?"runStop":"walkStop")+o];for(let c=0;c<=(t?3:9);c++){let l=Math.abs((a.ph[c]-this.phase+1.5)%1-.5)+c*.004;l<e[0]&&(e=[l,a,c])}}let[,n,s]=e,r=Math.max(.6,(n.root[s*3+4]-n.root[s*3+1])*30);this.go("stop",n,s,Q(this.speed/r,.95,1.5))}update(t,e){this.dt=t,this.t+=t;let n=e&&e.mag>.08,s=n?e.dir:this.yaw,r=n?e.pace:0,o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=Xc(this.x+o*.35,this.z+a*.35,.25)||Xc(this.x,this.z,.15),l=Math.abs(o);this.stairK+=((c&&l>.5?1:0)-this.stairK)*(1-Math.exp(-t*9));let h=c&&l>.5;h&&(r=r>2?Math.min(r,2.45):Math.min(r,.92));let u=vf(this.x,this.z),f=-(u[0]*o+u[2]*a);h||(r*=1-Q(f,-.5,.5)*.9);let d=0,m=0;if(this.mode==="idle")this.speed=0,this.f+=t*this.clip.fps,this.still+=t,this.clip.name==="look"&&this.f>this.clip.n-6?this.go("idle",this.clips.idle,0):this.clip.name==="idle"&&this.still>14&&(this.still=0,this.go("idle",this.clips.look,0)),n&&(this.still=0,this.begin(s,r));else if(this.mode==="start"||this.mode==="stop"){let M=this.clip,S=this.f,E=Math.min(M.n-1,S+t*30*this.rate);this.f=E;let C=(U,W)=>{let $=Math.min(Math.floor(U),M.n-2),et=U-$;return M.root[$*3+W]*(1-et)+M.root[$*3+3+W]*et},b=C(S,2),w=C(E,0)-C(S,0),A=C(E,1)-C(S,1),I=w*Math.cos(b)-A*Math.sin(b),F=w*Math.sin(b)+A*Math.cos(b),N=Math.sin(this.yaw),k=Math.cos(this.yaw);d=I*k+F*N,m=-I*N+F*k,this.speed=Math.hypot(w,A)/t;let O=(C(E,2)-b)*this.warp,G=E/(M.n-1);if(this.mode==="start"){if(this.turnTo){let U=this.turnTo*(1-Math.exp(-t*6));this.turnTo-=U,O+=U}if(n&&G>.35){let U=(M.root[(M.n-1)*3+2]-C(E,2))*this.warp+(this.turnTo||0),W=se(s-this.yaw-O-U);O+=Q(W*5,-2.6,2.6)*t}this.yaw=se(this.yaw+O),!n&&(G<.45||this.speed<.35)?this.go("idle",this.clips.idle,0):n?G>=.97&&(this.phase=M.ph[M.n-1],this.speed=Q(this.speed,.85,2.6),this.acc=0,this.go("move",null,0)):(this.phase=M.ph[Math.round(E)],this.speed<1&&(this.speed=1),this.halt())}else{this.yaw=se(this.yaw+O);let U=M.name.startsWith("run")?27:38;n?this.speed>.75&&E<U*.55?(this.phase=M.ph[Math.round(E)],this.acc=0,this.go("move",null,0)):(this.speed<.45||E>U*.7)&&this.begin(s,r):E>=U&&(this.still=0,this.go("idle",this.clips.idle,0))}}else{let M=se(s-this.yaw),S=Math.abs(M),E=r||0;n&&(S>1.7&&this.speed>1?E=Math.min(E,1.15):S>.8&&(E=Math.min(E,1.2+2.4*(1.7-S))),E=Math.max(E,.8));let C=n?E>this.speed?this.speed<2.2?3.4:4.6:h?8:7:9,w=Q(((n?E:2.7)-this.speed)*6,-C,C);this.acc+=(w-this.acc)*(1-Math.exp(-t*14)),this.speed=Math.max(.7,this.speed+this.acc*t);let A=Q(4.4-this.speed*.38,2.1,4.2);this.yawRate+=(Q(M*7,-A,A)-this.yawRate)*(1-Math.exp(-t*11)),this.yaw=se(this.yaw+this.yawRate*t),this.gv=this.speed;let[,,,I]=this.gait(this.speed);if(this.stairK>.01){let F=2*Tn.run*(this.speed>1.35?2:1)/Math.max(.5,l);I+=(F-I)*this.stairK,this.speed<1.35&&(this.gv=Math.max(this.gv,1.1))}this.phase+=t*this.speed/I,this.freq=this.speed/I,d=Math.sin(this.yaw)*this.speed*t,m=Math.cos(this.yaw)*this.speed*t,!n&&(this.speed<3.15||h)&&this.halt()}this.mode!=="move"&&(this.yawRate*=Math.exp(-t*9),this.acc*=Math.exp(-t*9));let[x,g]=dn(this.x+d,this.z+m),p=Math.hypot(x-this.x,g-this.z),_=Math.hypot(d,m);this.mode==="move"&&_>1e-5&&p<_*.5&&(this.speed=Math.max(.7,this.speed*Math.exp(-t*8))),this.vx=(x-this.x)/t,this.vz=(g-this.z)/t,this.x=x,this.z=g,this.pose(this.q,this.pel);let v=15,y=Math.exp(-v*t);for(let M=0;M<this.n;M++){let S=[0,0,0];for(let b=0;b<3;b++){let w=M*3+b,A=this.oq[w],I=this.vq[w]+v*A;S[b]=this.oq[w]=(A+I*t)*y,this.vq[w]=(this.vq[w]-v*I*t)*y}let E=M*4,C=Yt(Tm(S),this.q.subarray(E,E+4));this.q[E]=C[0],this.q[E+1]=C[1],this.q[E+2]=C[2],this.q[E+3]=C[3]}for(let M=0;M<3;M++){let S=this.op[M],E=this.vp[M]+v*S;this.op[M]=(S+E*t)*y,this.vp[M]=(this.vp[M]-v*E*t)*y,this.pel[M]+=this.op[M]}this.prevQ.set(this.lastQ),this.prevP.set(this.lastP),this.lastQ.set(this.q),this.lastP.set(this.pel),this.fresh&&(this.prevQ.set(this.q),this.prevP.set(this.pel)),this.layers(t,e,f,h),this.plant(t,h)}layers(t,e,n,s){let r=(m,x,g)=>m+(x-m)*(1-Math.exp(-t*g)),o=this.speed,a=Math.sin(this.yaw)>0?1:-1;this.lean=r(this.lean,Q(o*this.yawRate/9.8*.8,-.24,.24),8),this.pitch=r(this.pitch,Q(this.acc*.012,-.07,.07)+Q(n,-.3,.3)*.5+this.stairK*(a>0?.11:-.02),7),this.effort=r(this.effort,Q(o/5.7,0,1),o>3?.16:.07),this.breath+=t*(1.5+this.effort*3.2);let c=e&&e.look!=null?se(e.look-this.yaw):0,l=Math.abs(c)<1.9?Q(c,-.95,.95)*(this.mode==="idle"?.75:.4):0;this.look=r(this.look,Q(l+this.yawRate*.1,-.9,.9),4.5);let h=this.ix,u=Math.sin(this.breath),f=.01+this.effort*.03,d=(m,x,g)=>{let p=h[m];this.extra[p]=this.extra[p]?Yt(Yi(x,g),this.extra[p]):Yi(x,g)};this.extra={},d("Pelvis",[0,0,1],-this.lean*.75),d("Pelvis",[1,0,0],this.pitch*.35),d("Spine1",[1,0,0],this.pitch*.65),d("Spine1",[0,0,1],-this.lean*.15),d("Spine2",[1,0,0],-u*f),d("Neck",[1,0,0],u*f*.8-this.pitch*.6),d("LClavicle",[0,0,1],u*f*.9),d("RClavicle",[0,0,1],-u*f*.9),d("Spine2",[0,1,0],this.look*.18),d("Neck",[0,1,0],this.look*.34),d("Head",[0,1,0],this.look*.48),d("Head",[0,0,1],this.lean*.5)}fk(t){let e=Xi(this.yaw),n=di(e);for(let s=0;s<this.n;s++){let r=this.par[s],o=s*4,a=[this.q[o],this.q[o+1],this.q[o+2],this.q[o+3]],c;if(r<0){c=Yt(e,a);let h=me(e,this.pel);this.wp[s]=[this.x+h[0],t+h[1],this.z+h[2]]}else{c=Yt(this.wq[r],a);let h=me(this.wq[r],this.off[s]),u=this.wp[r];this.wp[s]=[u[0]+h[0],u[1]+h[1],u[2]+h[2]]}let l=this.extra[s];l&&(c=Yt(Yt(e,Yt(l,n)),c)),this.wq[s]=c}}plant(t,e){let n=this.feet,s=Math.sin(this.yaw),r=Math.cos(this.yaw);this.fk(0);let o=this.legs.map(g=>[this.wp[g.to].slice()]);o.forEach((g,p)=>this.sole(p,g[0][1]));for(let g=0;g<2;g++){let p=n[g],[_]=o[g],v,y=.25,M=.3;if(this.mode==="move"){let[F,N,k]=this.gait(this.gv);v=this.contact(F,this.frame(F,this.phase),g)*(1-k)+this.contact(N,this.frame(N,this.phase),g)*k,y=(((g?.5:0)-this.phase)%1+1)%1/Math.max(.3,this.freq),M=y}else{if(v=this.contact(this.clip,this.f,g),this.clip.ct&&v<.5){let F=Math.floor(this.f);for(;F<this.clip.n-1&&!(this.clip.ct[F]>>g&1);)F++;y=Math.max(.01,(F-this.f)/30/this.rate)}M=y}let S=v>.5,E=_[0]+p.ox,C=_[2]+p.oz;if(S||(p.wait=!1),S&&!p.lock&&!p.wait&&(p.lock=!0,p.x=E,p.z=C,p.h1=Ht(E,C),p.yaw=this.yaw),p.lock){let F=p.x-_[0],N=p.z-_[2],k=Math.hypot(F,N);!S||k>.3+.22*this.stairK||p.far&&!(e&&this.speed<1.35&&p.h1<p.h0-.02)?(p.lock=!1,p.wait=S,p.h0=p.h,p.T=Math.max(.12,M),p.sx=p.x,p.sz=p.z,p.cx=p.cz=p.gx=p.gz=0,p.pick=null):(p.ox=F,p.oz=N,p.h+=(p.h1-p.h)*(1-Math.exp(-t*40)))}if(!p.lock){let F=Q(1-y/p.T,0,1),N=Math.exp(-t*(6+10*F));p.ox=(p.ox-p.cx)*N+p.cx,p.oz=(p.oz-p.cz)*N+p.cz;let k=_[0]+this.vx*y,O=_[2]+this.vz*y,G=this.mode==="move"?this.reach(g):null,U=F*F,W=G?(this.x+this.vx*y+G[0])*(1-U)+k*U:k,$=G?(this.z+this.vz*y+G[1])*(1-U)+O*U:O,et=this.mode==="move";if(et&&(!p.pick||Math.hypot(p.pick[0]-W,p.pick[1]-$)>.27)){let ce=wm(W,$,s,r);p.pick=Math.hypot(ce[0]-W,ce[1]-$)>.002?ce:null}let Ct=et&&p.pick?p.pick[0]-W:0,Qt=et&&p.pick?p.pick[1]-$:0,vt=1-Math.exp(-t*16);p.gx+=(Ct-p.gx)*vt,p.gz+=(Qt-p.gz)*vt,p.h1=Ht(W+Ct,$+Qt);let pt=An(F),Y=p.gx*pt,J=p.gz*pt;p.ox+=Y-p.cx,p.oz+=J-p.cz,p.cx=Y,p.cz=J;let ot=p.h1-p.h0,Rt=ot>0?An(Q(F*1.75,0,1)):An(Q(F*1.15-.05,0,1)),mt=p.h0+ot*Rt+(ot>0?.28:-.1)*ot*Math.sin(Math.PI*F)*Q(1-p.sole/.12,0,1)-Math.max(0,p.sole-.05)*.8*Q(Math.abs(ot)/.3,0,1),qt=_[0]+p.ox,Fe=_[2]+p.oz,D=this.clear(qt,Fe,s,r);mt=Math.max(mt,D-Math.max(0,Math.min(_[1],p.sole)-.012)),p.h+=(mt-p.h)*(1-Math.exp(-t*45)),p.h=Math.max(p.h,D-Math.max(0,Math.min(_[1],p.sole))-.004)}p.w+=((S?1:0)-p.w)*(1-Math.exp(-t*26));let b=Math.max(.007,_[1]),w=b+(Math.min(b,.016)-b)*p.w;this.sole(g,w),p.out=[_[0]+p.ox,w+p.h,_[2]+p.oz];let A=vf(p.out[0],p.out[2]),I=ys([0,1,0],A);p.tilt=p.tilt.map((F,N)=>F+(I[N]-F)*(1-Math.exp(-t*16)))}let a=Math.min(n[0].h,n[1].h),c=(n[0].h+n[1].h)/2,l=a+(c-a)*(e?.75:.9);this.fresh&&(this.y=l,this.vy=0);let h=e?11:14,u=this.vy+h*(this.y-l),f=Math.exp(-h*t),d=this.y-l;this.y=l+(d+u*t)*f,this.vy=(this.vy-h*u*t)*f;let m=0,x=[];for(let g=0;g<2;g++){let p=this.legs[g],_=n[g],v=me(Yt(_.tilt,_.fq),this.off[p.to].map(w=>-w)),y=[_.out[0]+v[0],_.out[1]+v[1],_.out[2]+v[2]],M=this.wp[p.th];x.push(y);let S=(p.l1+p.l2)*.985,E=(M[0]-y[0])**2+(M[2]-y[2])**2,C=y[1]+Math.sqrt(Math.max(.02,S*S-E)),b=M[1]+this.y;b>C&&(m=Math.max(m,(b-C)*(_.lock?1:e&&this.speed<1.35?.85:.6)))}this.drop+=(Math.min(m,.22)-this.drop)*(1-Math.exp(-t*(m>this.drop?40:9))),this.fk(this.y-this.drop);for(let g=0;g<2;g++)this.leg(this.legs[g],x[g],n[g]);for(let g=0;g<this.n;g++)this.lq[g]=this.par[g]<0?this.wq[g]:Yt(di(this.wq[this.par[g]]),this.wq[g])}reach(t){let[e,,,n]=this.gait(this.gv),s=e.name+t;if(this.rc||={},!this.rc[s]){let l=new Float32Array(this.n*4),h=[0,0,0];this.sample(e,this.frame(e,t?.5:0),l,h);let u=[],f=[];for(let d=0;d<this.n;d++){let m=this.par[d],x=l.subarray(d*4,d*4+4);if(m<0)u[d]=x,f[d]=h;else{u[d]=Yt(u[m],x);let g=me(u[m],this.off[d]);f[d]=g.map((p,_)=>p+f[m][_])}}this.rc[s]=f[this.legs[t].to]}let r=this.rc[s],o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=r[2];return[r[0]*a+c*o,-r[0]*o+c*a]}clear(t,e,n,s){let r=-9;for(let o=-.41;o<=.37;o+=.04)r=Math.max(r,Ht(t+n*o,e+s*o)-Math.max(0,o-.1,-.17-o)*2.2);return r}sole(t,e){let n=this.legs[t],s=this.feet[t],r=this.wq[n.ft],o=this.wq[n.to],a=this.off[n.to],c=e,l=(h,u)=>{let f=null;for(let g of h){let p=u(g);(!f||p[1]<f[1])&&(f=p)}let d=Math.hypot(...f);if(e+f[1]>=0)return c=Math.min(c,e+f[1]),null;let m=-e,x=Math.sqrt(Math.max(.01,d*d-m*m))/(Math.hypot(f[0],f[2])||1);return c=Math.min(c,0),ys(f,[f[0]*x,m,f[2]*x])};for(let h=0;h<2;h++){let u=l(n.heel,f=>me(r,[f[0]-a[0],f[1]-a[1],f[2]-a[2]]));if(!u)break;r=Yt(u,r),o=Yt(u,o)}for(let h=0;h<2;h++){let u=l(n.tip,f=>me(o,f));if(!u)break;o=Yt(u,o)}s.fq=r,s.tq=o,s.sole=c}leg(t,e,n){let s=this.wp[t.th],r=this.wp[t.ca],o=this.wp[t.ft],a=(A,I)=>[A[0]-I[0],A[1]-I[1],A[2]-I[2]],c=(A,I)=>A[0]*I[0]+A[1]*I[1]+A[2]*I[2],l=a(e,s),h=Math.hypot(...l);n.far=h>(t.l1+t.l2)*1.012;let u=(t.l1+t.l2)*.9985,f=.014,d=u-f;if(h>d){let A=d+f*(1-Math.exp(-(h-d)/f));l=l.map(I=>I*A/h),h=A}let m=l.map(A=>A/h),x=a(r,s),g=me(this.wq[t.th],[0,t.front,0]),p=c(g,m),_=g.map((A,I)=>A-m[I]*p),v=Math.hypot(..._)||1,y=(t.l1*t.l1-t.l2*t.l2+h*h)/(2*h),M=Math.sqrt(Math.max(0,t.l1*t.l1-y*y)),S=s.map((A,I)=>A+m[I]*y+_[I]/v*M),E=s.map((A,I)=>A+l[I]),C=ys(x,a(S,s)),b=ys(me(C,a(o,r)),a(E,S));this.wq[t.th]=Yt(C,this.wq[t.th]),this.wq[t.ca]=Yt(b,Yt(C,this.wq[t.ca])),this.wq[t.ft]=Yt(n.tilt,n.fq),this.wq[t.to]=Yt(n.tilt,n.tq),this.wp[t.ca]=S,this.wp[t.ft]=E;let w=me(this.wq[t.ft],this.off[t.to]);this.wp[t.to]=E.map((A,I)=>A+w[I])}};var nn=i=>{i=(i*7919+13)%2147483647||1;let t=()=>(i=i*16807%2147483647)/2147483647;return t(),t(),t.pick=e=>e[Math.floor(t()*e.length)],t.r=(e,n)=>e+t()*(n-e),t};var vs=L,Sa=new vs,_s=new Nt,Bv=new vs,Ea=new vs,Hv=new vs,jt=(i,t,e,n=0,s=1)=>new wt().compose(new vs(i,t,e),new ye().setFromAxisAngle(new vs(0,1,0),n),Array.isArray(s)?new vs(...s):new vs(s,s,s)),Vv=[[0,0],[1,0],[1,1],[0,1]],Ai=class{constructor(){this.b={},this.M=null,this.R=null}at(t){return this.M=t,this.R=t?new Gt().getNormalMatrix(t):null,this}bin(t){return this.b[t]||={p:[],n:[],u:[],c:[],i:[]}}quad(t,e,n,s,r,o=16777215,a){let c=this.bin(t),l=c.p.length/3,h=[e,n,s,r];Sa.crossVectors(Ea.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Hv.set(r[0]-e[0],r[1]-e[1],r[2]-e[2])).normalize(),_s.set(o);let u=Math.abs(Sa.x),f=Math.abs(Sa.y),d=this.R?Bv.copy(Sa).applyMatrix3(this.R).normalize():Sa,m=d.x,x=d.y,g=d.z;for(let p=0;p<4;p++){let _=h[p];a?c.u.push(...(a===1?Vv:a)[p]):f>.7?c.u.push(_[0],-_[2]):u>.7?c.u.push(_[2],_[1]):c.u.push(_[0],_[1]),this.M?(Ea.set(_[0],_[1],_[2]).applyMatrix4(this.M),c.p.push(Ea.x,Ea.y,Ea.z)):c.p.push(_[0],_[1],_[2]),c.n.push(m,x,g),c.c.push(_s.r,_s.g,_s.b)}c.i.push(l,l+1,l+2,l,l+2,l+3)}box(t,e,n,s,r,o,a,c,l=""){let h=(u,f,d,m,x)=>{l.includes(u)||this.quad(t,f,d,m,x,c)};h("t",[e,r,a],[n,r,a],[n,r,o],[e,r,o]),h("b",[e,s,o],[n,s,o],[n,s,a],[e,s,a]),h("s",[e,s,a],[n,s,a],[n,r,a],[e,r,a]),h("n",[n,s,o],[e,s,o],[e,r,o],[n,r,o]),h("e",[n,s,a],[n,s,o],[n,r,o],[n,r,a]),h("w",[e,s,o],[e,s,a],[e,r,a],[e,r,o])}flat(t,e,n,s,r,o,a,c){this.quad(t,[e,o,r],[n,o,r],[n,o,s],[e,o,s],a,c)}face(t,e,n,s,r,o,a,c){this.quad(t,[n,s,o],[e,s,o],[e,r,o],[n,r,o],a,c)}geo(t,e,n=16777215,s){s&&e.applyMatrix4(s),this.M&&e.applyMatrix4(this.M);let r=this.bin(t),o=r.p.length/3,a=e.attributes.position,c=e.attributes.normal,l=e.attributes.uv;_s.set(n);for(let h=0;h<a.count;h++)r.p.push(a.getX(h),a.getY(h),a.getZ(h)),r.n.push(c.getX(h),c.getY(h),c.getZ(h)),r.u.push(l?l.getX(h):0,l?l.getY(h):0),r.c.push(_s.r,_s.g,_s.b);if(e.index)for(let h of e.index.array)r.i.push(o+h);else for(let h=0;h<a.count;h++)r.i.push(o+h)}cyl(t,e,n,s,r,o,a,c,l){this.geo(t,new ke(o,r,a,c,1),l,jt(e,n+a/2,s))}done(t,e,{cast:n=!0,cell:s=0}={}){let r=[];for(let[o,a]of Object.entries(this.b)){let c=new Map;if(s)for(let l=0;l<a.i.length;l+=3){let h=a.i[l]*3,u=Math.floor(a.p[h]/s)*1e3+Math.floor(a.p[h+2]/s),f=c.get(u);f||c.set(u,f=[]),f.push(a.i[l],a.i[l+1],a.i[l+2])}else c.set(0,a.i);for(let l of c.values()){let h=new de,u=a.p,f=a.n,d=a.u,m=a.c,x=l;if(c.size>1){let y=new Map;u=[],f=[],d=[],m=[],x=l.map(M=>{let S=y.get(M);return S===void 0&&(S=y.size,y.set(M,S),u.push(a.p[M*3],a.p[M*3+1],a.p[M*3+2]),f.push(a.n[M*3],a.n[M*3+1],a.n[M*3+2]),d.push(a.u[M*2],a.u[M*2+1]),m.push(a.c[M*3],a.c[M*3+1],a.c[M*3+2])),S})}let g=u.length/3,p=new Int8Array(g*3),_=new Uint8Array(g*3);for(let y=0;y<g*3;y++)p[y]=Math.round(f[y]*127),_[y]=Math.round(Math.sqrt(Math.min(1,m[y]))*255);h.setAttribute("position",new Ot(u,3)),h.setAttribute("normal",new Bt(p,3,!0)),h.setAttribute("uv",new Ot(d,2)),h.setAttribute("color",new Bt(_,3,!0)),h.setIndex(x);let v=new Zt(h,e[o]);v.receiveShadow=!0,v.castShadow=n&&!e[o].userData.noCast,v.matrixAutoUpdate=!1,t.add(v),r.push(v)}}return this.b={},r}};var Zi=L,Wt=nn(7),qe=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Kc=new Zi(-.62,.44,-.52).normalize(),Rn=(i,t,e=!0,n=!0,s=i)=>{let r=document.createElement("canvas");r.width=i,r.height=s,t(r.getContext("2d"),i,s);let o=new bi(r);return e&&(o.colorSpace=ze),n&&(o.wrapS=o.wrapT=us),o.anisotropy=8,o},Jr=(i,t,e,n)=>{for(let s=0;s<e;s++){let r=Wt()<.5?0:255;i.fillStyle=`rgba(${r},${r},${r},${n*Wt()})`;let o=1+Wt()*2;i.fillRect(Wt()*t,Wt()*t,o,o)}},bf={value:0},Rm=`uniform vec3 sun, zen, mid, hor, warm; uniform float night, cloud;
  vec3 sky(vec3 d){ float y=max(d.y,0.), s=max(dot(d,sun),0.), side=pow(max(dot(normalize(vec3(d.x,.0001,d.z)),normalize(vec3(sun.x,.0001,sun.z)))*.5+.5,0.),2.5); vec3 lo=mix(hor,warm,side); vec3 c=mix(lo,mid,smoothstep(0.,.32,y)); c=mix(c,zen,smoothstep(.22,.95,y)); float up=smoothstep(-.08,.06,sun.y); c+=up*(1.-cloud*.8)*(mix(warm,vec3(1.),.35)*pow(s,10.)*.25+mix(vec3(1.,.6,.3),vec3(1.,.95,.85),smoothstep(.1,.5,sun.y))*(pow(s,180.)*1.2+smoothstep(.99955,.9998,s)*9.)); return c; }`,wf={clear:{cloud:.25,far:1500,near:90,wet:0,rain:0,dust:0,name:"Clear"},haze:{cloud:.4,far:620,near:30,wet:0,rain:0,dust:.25,name:"Humid haze"},dust:{cloud:.5,far:210,near:8,wet:0,rain:0,dust:1,name:"Dust in the air"},rain:{cloud:1,far:420,near:15,wet:1,rain:1,dust:0,name:"Rain"}},Jc=class{constructor(t,e,n){this.scene=t,this.renderer=e,this.tier=n,this.t=0,this.hour=16.9,this.w={...wf.clear},this.goal="clear",t.fog=new Oo(11898748,45,900),this.u={sun:{value:new Zi},zen:{value:new Zi},mid:{value:new Zi},hor:{value:new Zi},warm:{value:new Zi},night:{value:0},cloud:{value:.25},t:{value:0}};let s=this.sky=new Zt(new hi(2e3,32,20),new un({side:en,depthWrite:!1,fog:!1,uniforms:this.u,vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww; }",fragmentShader:`varying vec3 d; uniform float t; ${Rm}
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec3 v=normalize(d); vec3 c=sky(v); if(v.y>.015){
        if(night>.01){ vec3 q=floor(v*170.); float k=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.5); vec3 f=fract(v*170.)-.5; c+=night*(1.-cloud)*step(.9965,k)*smoothstep(.45,.05,length(f))*(.35+.65*fract(k*917.))*smoothstep(.02,.25,v.y); }
        vec2 p=v.xz/(v.y+.12)*vec2(.9,2.2)+t*.0016; float q=n(p)*.55+n(p*2.3)*.28+n(p*5.1)*.17; float k=smoothstep(.74-cloud*.62,1.02-cloud*.45,q)*smoothstep(.015,.16,v.y)*(.45+.5*cloud); vec3 cc=mix(mix(hor,vec3(1.),.25)*(.75+.5*max(dot(v,sun),0.)),hor*.8,cloud); c=mix(c,cc,k); } gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));s.renderOrder=5,s.frustumCulled=!1,t.add(s),this.probe=new Bs;{let a=new Zt(new hi(900,24,14),s.material);this.probe.add(a),this.gr=new Zt(new Vs(60,24).rotateX(-Math.PI/2),new on({color:7034436})),this.gr.position.y=-3,this.probe.add(this.gr)}this.pm=new Xr(e);let r=this.sun=new ha(16761994,3.5);r.castShadow=!0,this.r=7.5;let o=r.shadow;Object.assign(o.camera,{near:1,far:90}),o.mapSize.setScalar(n?2048:1024),o.bias=-4e-4,o.radius=2.2,t.add(r,r.target),this.hemi=new ra(9414360,9071180,.75),t.add(this.hemi),this.lampAt=[],this.spots=[0,1,2].slice(0,n?3:2).map(()=>{let a=new la(16757865,0,15,1.6);return a.position.set(0,-50,0),t.add(a),a}),this.materials(),this.shadowSize(7.5),this.time(this.hour,1),this.sea()}shadowSize(t){if(Math.abs(t-this.r)<.5&&this.sized)return;this.sized=1,this.r=t;let e=this.sun.shadow.camera;Object.assign(e,{left:-t,right:t,top:t,bottom:-t}),e.updateProjectionMatrix(),this.sun.shadow.normalBias=.018*t/7.5}time(t,e){this.hour=t=(t%24+24)%24;let n=(t-6)/12*Math.PI,s=Math.sin(n),r=this.u,o=this.w;Kc.set(Math.cos(n),s*.9,-.5+.82*Math.max(0,s)).normalize(),r.sun.value.copy(Kc);let a=Kc.y,c=An(Q((a-.12)/.36,0,1)),l=1-An(Q((a+.22)/.24,0,1));this.night=l,this.lit=1-An(Q((a+.04)/.16,0,1));let h=qe(qe([.1,.17,.36],[.085,.22,.55],c),[.006,.01,.026],l),u=qe(qe([.34,.42,.6],[.26,.46,.76],c),[.012,.02,.046],l),f=qe(qe([.62,.46,.42],[.6,.72,.82],c),[.04,.04,.055],l),d=qe(qe([1,.6,.3],[.74,.78,.8],c),[.05,.044,.05],l),m=qe(qe([.4,.38,.38],[.5,.53,.56],c),[.018,.02,.026],l),x=qe(qe([.7,.48,.3],[.72,.6,.44],c),[.045,.034,.024],l),g=Q((o.cloud-.4)*1.4,0,1);[h,u,f,d]=[h,u,f,d].map((b,w)=>qe(qe(b,m,g*[.9,.85,.8,.75][w]),x,o.dust*[.75,.85,.92,.9][w])),r.zen.value.fromArray(h),r.mid.value.fromArray(u),r.hor.value.fromArray(f),r.warm.value.fromArray(d),r.night.value=l,r.cloud.value=o.cloud;let p=qe(f,d,.35),_=this.scene.fog;_.color.setRGB(p[0]*.95,p[1]*.95,p[2]*.95),_.near=o.near,_.far=o.far;let v=(1-g*.92)*(1-o.dust*.6),y=this.sun,M=An(Q((a+.01)/.14,0,1)),S=M<.02;this.dir=(this.dir||new Zi).copy(S?new Zi(-.35,.72,-.45).normalize():Kc),S||(this.dir.y=Math.max(.1,this.dir.y)),this.dir.normalize();let E=qe([1,.52,.24],[1,.93,.82],An(Q(a/.5,0,1)));S?(y.color.setRGB(.42,.55,.95),y.intensity=.42*l*v):(y.color.setRGB(...E),y.intensity=(2.3+1.7*c)*M*v),this.hemi.color.setRGB(...qe(u,[.4,.5,.85],l*.6)),this.hemi.groundColor.setRGB(...qe([.3,.21,.13],[.07,.055,.05],l)),this.hemi.intensity=.85+.35*g*(1-l)+l*1.6,this.gr.material.color.setRGB(...qe([.15,.1,.065].map(b=>b*(1+c)),[.02,.016,.012],l)),this.renderer.toneMappingExposure=.92+.1*l-.08*c;let C=this.m;if(C&&(C.glow.emissiveIntensity=.25+2.6*this.lit,C.win.emissiveIntensity=.04+1.15*this.lit,C.sign.emissiveIntensity=.15+1.1*this.lit,C.neon.emissiveIntensity=.5+2.2*this.lit,this.pools&&(this.pools.material.opacity=.55*this.lit)),e||Math.abs(t-(this.envH??99))>.22||Math.abs(o.cloud-this.envC)>.12){this.envH=t,this.envC=o.cloud;let b=this.scene.environment,w=r.night.value;r.night.value=0,this.scene.environment=this.pm.fromScene(this.probe,.02,.1,1e3).texture,r.night.value=w,b&&b.dispose(),this.scene.environmentIntensity=.62+l*.5}}weather(t,e){this.goal=t,e&&(Object.assign(this.w,wf[t]),bf.value=this.w.wet)}materials(){let t=Rn(512,(h,u)=>{h.fillStyle="#a89a86",h.fillRect(0,0,u,u);let f=u/8;for(let d=0;d<8;d++)for(let m=-1;m<8;m++){let x=m*f+d%2*f/2,g=Wt()*26-13;h.fillStyle=`rgb(${190+g},${174+g},${150+g})`,h.fillRect(x+1.6,d*f+1.6,f-3.2,f-3.2),h.fillStyle="rgba(255,240,214,.16)",h.fillRect(x+1.6,d*f+1.6,f-3.2,2),h.fillStyle="rgba(40,26,16,.18)",h.fillRect(x+1.6,d*f+f-3.6,f-3.2,2)}Jr(h,u,5e3,.13)}),e=Rn(512,(h,u)=>{h.fillStyle="#f4f0e8",h.fillRect(0,0,u,u);for(let f=0;f<90;f++)h.fillStyle=`rgba(${Wt()<.5?"120,96,70":"255,255,255"},.022)`,h.beginPath(),h.ellipse(Wt()*u,Wt()*u,20+Wt()*88,12+Wt()*52,Wt()*3,0,7),h.fill();for(let f=0;f<26;f++){let d=Wt()*u,m=40+Wt()*160,x=h.createLinearGradient(0,0,0,m);x.addColorStop(0,"rgba(110,86,60,.10)"),x.addColorStop(1,"rgba(110,86,60,0)"),h.save(),h.translate(d,Wt()*u),h.fillStyle=x,h.fillRect(0,0,2+Wt()*7,m),h.restore()}Jr(h,u,7e3,.08)}),n=Rn(512,(h,u)=>{h.fillStyle="#676360",h.fillRect(0,0,u,u),Jr(h,u,26e3,.2);for(let f=0;f<5;f++){h.strokeStyle="rgba(22,20,20,.35)",h.lineWidth=1.2,h.beginPath();let d=Wt()*u,m=Wt()*u;h.moveTo(d,m);for(let x=0;x<12;x++)d+=Wt()*34-17,m+=Wt()*26,h.lineTo(d,m);h.stroke()}}),s=Rn(512,(h,u)=>{h.fillStyle="#a08a76",h.fillRect(0,0,u,u);for(let f=0;f<520;f++){h.strokeStyle=`rgba(${Wt()<.55?"52,38,30":"226,200,172"},.13)`,h.lineWidth=.8+Wt()*5,h.beginPath();let d=Wt()*u,m=Wt()*u;h.moveTo(d,m),h.lineTo(d+Wt()*90-20,m+Wt()*40-10),h.stroke()}Jr(h,u,9e3,.2)}),r=Rn(512,(h,u)=>{h.fillStyle="#d9c19a",h.fillRect(0,0,u,u);for(let f=0;f<160;f++){h.strokeStyle=`rgba(${Wt()<.5?"140,108,70":"255,240,214"},.12)`,h.lineWidth=2+Wt()*4,h.beginPath();let d=Wt()*u,m=Wt()*u;h.moveTo(m,d),h.quadraticCurveTo(m+40,d+Wt()*16-8,m+90,d+Wt()*10-5),h.stroke()}Jr(h,u,16e3,.14)}),o=Rn(256,(h,u)=>{h.fillStyle="#d8d0c4",h.fillRect(0,0,u,u),h.strokeStyle="rgba(80,66,50,.35)",h.lineWidth=2;for(let f of[0,u/2])h.strokeRect(f,0,u/2,u/2),h.strokeRect(f,u/2,u/2,u/2);Jr(h,u,900,.06)}),a=Rn(256,(h,u)=>{h.fillStyle="#ffffff",h.fillRect(0,0,u,u);for(let f=0;f<220;f++){h.strokeStyle=`rgba(60,34,14,${.04+Wt()*.13})`,h.lineWidth=.6+Wt()*2;let d=Wt()*u;h.beginPath(),h.moveTo(d,0),h.bezierCurveTo(d+Wt()*10-5,u*.3,d+Wt()*10-5,u*.7,d,u),h.stroke()}});t.repeat.setScalar(1/3.2),e.repeat.setScalar(1/5),n.repeat.setScalar(1/4.5),s.repeat.setScalar(1/34),r.repeat.setScalar(1/4),o.repeat.setScalar(1/1.2),a.repeat.setScalar(1/1.1);let c=(h,u={})=>{let f=new ue({vertexColors:!0,metalness:0,roughness:.9,...h});return Object.assign(f.userData,u),f.onBeforeCompile=d=>{d.uniforms.wet=bf,d.vertexShader=d.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR
vColor.rgb*=vColor.rgb;
#endif`),u.wet&&(d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform float wet;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{ float up=smoothstep(.75,.95,(vec4(normalize(vNormal),0.)*viewMatrix).y), pn=sin(vMapUv.x*1.9+sin(vMapUv.y*1.3)*1.4)*sin(vMapUv.y*2.3+sin(vMapUv.x*.8)*1.1)+.35*sin(vMapUv.x*5.1+vMapUv.y*3.7), pud=smoothstep(.15,.55,pn)*smoothstep(.5,1.,wet)*up; float k=wet*mix(.35,1.,up); diffuseColor.rgb*=1.-(.40+.22*pud)*k; roughnessFactor=mix(roughnessFactor,mix(.36,.05,pud),k); }`))},f.customProgramCacheKey=()=>"w"+(u.wet?1:0),f};this.m={pave:c({map:t,bumpMap:t,bumpScale:1.4,roughness:.82},{wet:1}),wall:c({map:e}),road:c({map:n,roughness:.93},{wet:1}),stone:c({map:e,roughness:.86},{wet:1}),rock:c({map:s,bumpMap:s,bumpScale:5,roughness:1},{noCast:1}),sand:c({map:r,bumpMap:r,bumpScale:1.2,roughness:1},{wet:1}),tile:c({map:o,roughness:.32}),wood:c({map:a,roughness:.55}),plain:c({}),fabric:c({roughness:1,side:Ie}),metal:c({roughness:.38,metalness:.8}),leaf:c({side:Ie,roughness:.7}),dark:c({roughness:.1,metalness:.25,envMapIntensity:1.3}),win:c({color:4868684,roughness:.12,metalness:.2,envMapIntensity:1.2,emissive:16754784,emissiveIntensity:.1},{noCast:1}),glow:c({emissive:16752704,emissiveIntensity:2.4,vertexColors:!1,color:2758664},{noCast:1}),neon:c({roughness:.4,emissive:16777215,emissiveIntensity:1},{noCast:1}),sign:c({roughness:.5,vertexColors:!1,emissive:16777215},{noCast:1}),paint:c({roughness:.75},{noCast:1}),glass:new ue({color:10466488,transparent:!0,opacity:.16,roughness:.03,metalness:.1,envMapIntensity:1.8,depthWrite:!1})},this.m.glass.userData.noCast=1;let l=this.m.neon;l.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb*=vColor.rgb;`),h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=vColor.rgb;")},l.customProgramCacheKey=()=>"neon",this.m.paint.polygonOffset=!0,this.m.paint.polygonOffsetFactor=-1,this.m.paint.polygonOffsetUnits=-4}sea(){let t=Rn(256,(r,o)=>{let a=r.createImageData(o,o),c=[];for(let h=0;h<26;h++)c.push([Math.round(Wt()*14-7),Math.round(Wt()*18-9),Wt()*6.28,.3+Wt()]);let l=Array.from({length:256},(h,u)=>Math.cos(u/256*6.2832));for(let h=0;h<o;h++)for(let u=0;u<o;u++){let f=0,d=0;for(let[x,g,p,_]of c){let v=l[(x*u+g*h+p*40.7|0)&255]*_;f+=v*x,d+=v*g}let m=(h*o+u)*4;a.data[m]=128+f*1.5,a.data[m+1]=128+d*1.5,a.data[m+2]=255,a.data[m+3]=255}r.putImageData(a,0,0)},!1),e=Nc.clone(ct.fog),n=this.water=new un({fog:!0,uniforms:{...e,...this.u,n:{value:t},bx:{value:new ft(Pe.x0,Pe.x1)}},vertexShader:`varying vec3 w;
      #include <fog_pars_vertex>
      void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; vec4 mvPosition=viewMatrix*p; gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`varying vec3 w; uniform float t; uniform sampler2D n; uniform vec2 bx;
      #include <fog_pars_fragment>
      ${Rm} void main(){ vec3 V=normalize(cameraPosition-w); float D=length(cameraPosition-w); vec2 a=texture2D(n,w.xz*.045+vec2(t*.010,t*.014)).xy-.5, b=texture2D(n,w.zx*.13+vec2(-t*.021,t*.012)).xy-.5; float f=1./(1.+D*.012); vec3 N=normalize(vec3((a.x+b.x*.7)*1.1*f,1.,(a.y+b.y*.7)*1.1*f)); vec3 R=reflect(-V,N); R.y=abs(R.y); float F=.03+.97*pow(1.-max(dot(N,V),0.),5.); float lum=dot(mid,vec3(.33)); vec3 deep=mix(vec3(.010,.085,.105),vec3(.018,.075,.095),.5)*(.12+lum*2.2);
      float e=min(1.,max(0.,min(w.x-bx.x,bx.y-w.x)/6.)), dep=clamp((-w.z-5.9)*.048,0.,3.)*e+(1.-e)*3.-1.45; vec3 sh=vec3(.10,.34,.32)*(.10+lum*1.6); deep=mix(sh,deep,smoothstep(0.,1.3,dep)); vec3 c=mix(deep,sky(R)*.9,F); c+=mix(vec3(1.,.66,.34),vec3(1.,.95,.88),smoothstep(.1,.6,sun.y))*pow(max(dot(R,sun),0.),260.)*5.*smoothstep(-.03,.05,sun.y)*(1.-cloud*.8);
      float wave=dep*7.+a.x*2.6+sin(w.x*.11+t*.22)*.7-t*.55, foam=e*smoothstep(1.1,.0,dep)*smoothstep(.62,.95,sin(wave)*.5+.5+b.x*.7)+e*smoothstep(.10,.0,abs(dep+.02+.05*sin(t*.55+w.x*.05)))*.9; c=mix(c,vec3(.85,.88,.88)*(.06+lum*1.5),clamp(foam,0.,.9)); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
      }`}),s=this.seaMesh=new Zt(new an(4e3,1800,1,1).rotateX(-Math.PI/2),n);s.position.set(0,-1.5,-905.6),this.scene.add(s)}lamps(t){this.lampAt=t,t=t.filter(s=>s[3]),this.pools&&(this.scene.remove(this.pools),this.pools.geometry.dispose()),this.poolM||(this.poolM=new on({map:Rn(128,(s,r)=>{let o=s.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);o.addColorStop(0,"#fff"),o.addColorStop(.25,"#8a8a8a"),o.addColorStop(.6,"#242424"),o.addColorStop(1,"#000"),s.fillStyle=o,s.fillRect(0,0,r,r)},!0,!1),color:16756832,blending:da,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,fog:!1}));let e=new wn(new an(1,1).rotateX(-Math.PI/2),this.poolM,t.length),n=new wt;t.forEach(([s,r,o,a],c)=>e.setMatrixAt(c,n.makeScale(a*2,1,a*2).setPosition(s,Ht(s,o)+.02,o))),e.computeBoundingSphere(),e.renderOrder=1,e.material.opacity=.55*this.lit,this.pools=e,this.scene.add(e)}rainfall(){let t=this.tier?2600:1100,e=new Float32Array(t*6),n=new Float32Array(t*2);for(let a=0;a<t;a++){let c=Wt()*24-12,l=Wt()*12,h=Wt()*24-12;e.set([c,l,h,c,l,h],a*6),n[a*2+1]=1}let s=new de;s.setAttribute("position",new Bt(e,3)),s.setAttribute("k",new Bt(n,1));let r=new un({transparent:!0,depthWrite:!1,uniforms:{t:this.u.t,a:{value:0},c:{value:new Zi},col:this.u.hor},vertexShader:"attribute float k; uniform float t; uniform vec3 c; varying float v; void main(){ vec3 p=position; p.y=mod(p.y-t*9.,12.); p.x=mod(p.x-c.x+12.,24.)-12.; p.z=mod(p.z-c.z+12.,24.)-12.; v=1.-k; p.y+=k*.42; p.x+=k*.03; vec3 w=vec3(c.x+p.x,c.y-4.+p.y,c.z+p.z); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"uniform float a; uniform vec3 col; varying float v; void main(){ gl_FragColor=vec4(col+.12,a*(.12+.30*v)); }"}),o=new Ho(s,r);o.frustumCulled=!1,o.renderOrder=6,this.drops=o,this.scene.add(o)}update(t,e,n){this.t+=t,this.u.t.value=this.t,this.sky.position.set(e.x,0,e.z),this.seaMesh.position.x=Math.round(e.x/50)*50;let s=wf[this.goal],r=this.w,o=0;for(let l of["cloud","far","near","rain","dust"]){let h=s[l]-r[l];Math.abs(h)>.002&&(r[l]+=h*(1-Math.exp(-t*.35)),o=1)}r.wet+=(s.wet-r.wet)*(1-Math.exp(-t*(s.wet>r.wet?.25:.05))),bf.value=r.wet,(o||this.rate)&&this.time(this.hour+t*(this.rate||0)/3600),r.rain>.02&&!this.drops&&this.rainfall(),this.drops&&(this.drops.visible=r.rain>.02&&!this.indoors,this.drops.material.uniforms.a.value=r.rain,n&&this.drops.material.uniforms.c.value.copy(n));let a=this.sun,c=this.r*2/a.shadow.mapSize.x;a.target.position.set(Math.round(e.x/c)*c,e.y+.6,Math.round(e.z/c)*c),a.position.copy(a.target.position).addScaledVector(this.dir,40),this.lampAt.length&&((this.scan=(this.scan||0)-t)<=0&&(this.scan=.25,this.close=this.lampAt.map(l=>[Math.hypot(l[0]-e.x,l[2]-e.z)+(l[4]?this.indoors?-40:6:this.lit>.02?0:900),l]).sort((l,h)=>l[0]-h[0]).slice(0,this.spots.length).map(l=>l[1])),this.spots.forEach((l,h)=>{let u=this.close[h];if(!u){l.intensity=0;return}(l.position.x!==u[0]||l.position.z!==u[2])&&(l.position.set(u[0],u[1],u[2]),l.k=0),l.k=Math.min(1,(l.k||0)+t*2.5),l.intensity=(u[4]?7:16*this.lit)*l.k}))}},jc=class{constructor(t){let e=Rn(64,(s,r)=>{let o=s.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);o.addColorStop(0,"rgba(0,0,0,.95)"),o.addColorStop(.45,"rgba(0,0,0,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,r,r)},!1,!1);this.tex=e;let n=()=>new on({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!1});this.o=[0,1,2].map(s=>{let r=new Zt(new an(1,1).rotateX(-Math.PI/2),n());return r.scale.set(...s<2?[.17,1,.4]:[.62,1,.62]),r.renderOrder=1,t.add(r),r})}slab(t,e,n,s=.8){let r=this.box||=Rn(64,(a,c)=>{let l=a.createImageData(c,c);for(let h=0;h<c;h++)for(let u=0;u<c;u++){let f=d=>An(Q((1-Math.abs(d/c*2-1))/.32,0,1));l.data[(h*c+u)*4+3]=255*f(u)*f(h)}a.putImageData(l,0,0)},!1,!1),o=new Zt(new an(e,n).rotateX(-Math.PI/2),new on({map:r,transparent:!0,opacity:s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,toneMapped:!1}));return o.renderOrder=1,t.add(o),o}show(t){this.o.forEach(e=>{e.visible=t})}update(t){t.legs.forEach((n,s)=>{let r=t.wp[n.ft],o=t.wp[n.to],a=(r[0]+o[0])/2+Math.sin(t.yaw)*.02,c=(r[2]+o[2])/2+Math.cos(t.yaw)*.02,l=Ht(a,c),h=Math.max(0,Math.min(o[1]-.01,r[1]-.105)-l),u=this.o[s];u.position.set(a,l+.004,c),u.rotation.y=Math.atan2(o[0]-r[0],o[2]-r[2]),u.material.opacity=.62*Math.max(0,1-h/.16)});let e=Ht(t.x,t.z);this.o[2].position.set(t.x,e+.003,t.z),this.o[2].material.opacity=.22}};var Cn=[],Ms=[],jr=[],Gv={chair:[.24,.25,.86,1],stool:[.17,.17,.74,1],table:[.38,.38,.75,1],round:[.36,.36,.74,1],sofa:[1,.43,.8,1],arm:[.45,.43,.8,1],coffee:[.55,.3,.4,1],bed:[.85,1.03,.55,1],night:[.23,.2,.5,1],robe:[.95,.3,2.2,1],tv:[.9,.2,1.4,1],kitchen:[1.4,.31,.92,1],island:[.95,.35,.92,1],fridge:[.36,.36,1.9,1],counter:[1.5,.36,1.08,1],case:[.8,.38,1.3,1],shelf:[1.35,.28,1.9,1],cooler:[1.25,.37,2.1,1],till:[.75,.32,1,1],plant:[.2,.2,1.5,1],rug:[1.4,.95,.01,0],lampF:[.16,.16,1.6,1],desk:[.7,.32,.75,1],backbar:[1.7,.26,2.3,1]},Wv=i=>Math.abs(Math.sin(i))>.7;function qv(i){for(let t of i.items){let e=Gv[t.k];if(!e||!e[3])continue;let n=i.x0+t.x,s=i.z0+t.z,[r,o]=Wv(t.r||0)?[e[1],e[0]]:[e[0],e[1]];ie(n-r,n+r,s-o,s+o,e[2])}}function Qc(i){let e=i.h||3.1,{x0:n,x1:s,z0:r,z1:o}=i;Cn.push(i);let a=[...i.doors].sort((l,h)=>l[0]-h[0]),c=n;for(let[l,h]of a)ie(c-.22,l,r-.22,r,9),c=h;ie(c,s+.22,r-.22,r,9);for(let[l,h]of a)ie(l,h,r-.22,r,9,0,2.35);ie(n-.22,n,r-.22,o+.22,9),ie(s,s+.22,r-.22,o+.22,9),ie(n-.22,s+.22,o,o+.22,9),ie(n-.22,s+.22,r-.22,o+.22,9,0,e);for(let l of i.walls||[])ie(n+l[0],n+l[1],r+l[2],r+l[3],9);xs({x0:n-.22,x1:s+.22,z0:r-.22,z1:o+.22,y:0,kind:"tile"}),qv(i);for(let l of i.spots)Ms.push({...l,x:n+l.x,z:r+l.z,room:i.id})}var Xv=(i,t)=>t.map(([e,n,s])=>({k:i,x:e,z:n,r:s})),Cm=(i,t,e="Sit down")=>i.map(([n,s,r])=>({do:"sit",x:n,z:s,yaw:r,h:t,label:e})),Xe=Math.PI,Zn=Math.PI/2;{let i=[[1.3,5.2,Xe]];Qc({id:"home",name:"Your flat",kind:"home",x0:-31,x1:-21,z0:18.2,z1:27.2,h:3,doors:[[-26.6,-25.5]],wins:[[-30.2,-27.9],[-24.2,-21.9]],walls:[[5.9,6.02,4.3,9],[5.9,7.2,4.3,4.42],[8.3,10,4.3,4.42]],items:[{k:"rug",x:1.9,z:2.6,r:0},{k:"sofa",x:1.9,z:3.9,r:Xe},{k:"coffee",x:1.9,z:2.5,r:0},{k:"tv",x:1.9,z:.35,r:0},{k:"arm",x:.55,z:2.4,r:Zn},{k:"kitchen",x:1.6,z:8.65,r:Xe},{k:"fridge",x:3.45,z:8.6,r:Xe},{k:"island",x:1.9,z:6.9,r:0},{k:"stool",x:1.45,z:6.2,r:0},{k:"stool",x:2.3,z:6.2,r:0},{k:"plant",x:9.6,z:.45,r:0},{k:"desk",x:8.3,z:.4,r:0},{k:"bed",x:8.75,z:7.75,r:Xe},{k:"night",x:7.5,z:8.65,r:Xe},{k:"robe",x:9.6,z:5.5,r:-Zn},{k:"lampF",x:3.3,z:.4,r:0}],spots:[...Cm([[1.4,3.86,Xe],[2.35,3.86,Xe]],.44,"Sit on the sofa"),{do:"sleep",x:7.55,z:7,yaw:Zn,label:"Sleep until morning"},{do:"wardrobe",x:8.9,z:5.5,yaw:Zn,label:"Change clothes"},{do:"eat",x:2.7,z:7.95,yaw:0,label:"Make karak tea"},{do:"save",x:8.3,z:1.1,yaw:Xe,label:"Use the desk"}]})}{let i=[[1.4,1.6],[1.4,4],[1.4,6.4],[4.3,1.6]],t=i.flatMap(([e,n])=>[[e,n+.74,Xe],[e,n-.74,0]]);Qc({id:"cafe",name:"Qahwa Bahr",kind:"cafe",x0:104,x1:114,z0:18.2,z1:27.4,h:3.3,doors:[[110.2,111.7]],wins:[[104.5,109.6],[112.1,113.6]],items:[...i.map(([e,n])=>({k:"round",x:e,z:n,r:0})),...Xv("chair",t),{k:"counter",x:7.4,z:6.3,r:Xe},{k:"case",x:5.05,z:6.3,r:Xe},{k:"backbar",x:6.6,z:8.9,r:Xe},{k:"plant",x:9.6,z:.5,r:0},{k:"plant",x:.4,z:8.7,r:0},{k:"sofa",x:9.5,z:3.4,r:-Zn}],spots:[...Cm(t,.45),{do:"buy",shop:"cafe",x:7.4,z:5.45,yaw:0,label:"Order at the counter"}]})}var Sf=[[104.9,15.6],[107.3,15.6],[109.4,15.6]];for(let[i,t]of Sf){ie(i-.36,i+.36,t-.36,t+.36,.74);for(let[e,n]of[[-.78,Zn],[.78,-Zn]])ie(i+e-.24,i+e+.24,t-.24,t+.24,.86),Ms.push({do:"sit",x:i+e,z:t,yaw:n,h:.45,label:"Sit outside",room:"cafe"})}Qc({id:"mart",name:"Al Mina Market",kind:"mart",x0:14,x1:23,z0:18.2,z1:27.6,h:3.2,doors:[[17.6,19.1]],wins:[[14.4,17.2],[19.5,22.6]],items:[{k:"shelf",x:2.2,z:3.1,r:0},{k:"shelf",x:2.2,z:3.66,r:Xe},{k:"shelf",x:2.2,z:5.9,r:0},{k:"shelf",x:2.2,z:6.46,r:Xe},{k:"cooler",x:1.9,z:9,r:Xe},{k:"cooler",x:4.6,z:9,r:Xe},{k:"shelf",x:8.7,z:5.9,r:-Zn},{k:"till",x:7.4,z:2.2,r:-Zn},{k:"plant",x:.4,z:.4,r:0}],spots:[{do:"buy",shop:"mart",x:6.55,z:2.2,yaw:Zn,label:"Pay at the till"}]});var Je={x0:-250,x1:-214,z0:18,z1:38,pumps:[[-238,26],[-226,26]],canopy:[-244,-220,21,31,5.2]};for(let[i,t]of[[-247,-240],[-224,-217]])xs({x0:i,x1:t,z0:Be.z1,z1:Be.z1+1.8,y:Be.y,y1:0,axis:"z",kind:"forecourt"}),xs({x0:i,x1:t,z0:Be.z1+1.8,z1:Ee,y:0,kind:"forecourt"});xs({x0:Je.x0,x1:Je.x1,z0:Je.z0,z1:Je.z1,y:0,kind:"forecourt"});for(let[i,t]of Je.pumps){ie(i-1.9,i+1.9,t-.55,t+.55,2);for(let e of[-1,1])Ms.push({do:"fuel",x:i,z:t+e*.95,yaw:e>0?Xe:0,label:"Fill up",car:1})}Qc({id:"fuelshop",name:"Station shop",kind:"fuelshop",x0:-243,x1:-235,z0:38.2,z1:44.6,h:3.2,doors:[[-239.8,-238.3]],wins:[[-242.6,-240.2],[-237.9,-235.4]],items:[{k:"shelf",x:1.8,z:3,r:0},{k:"cooler",x:2.2,z:6,r:Xe},{k:"till",x:6.4,z:2.2,r:-Zn}],spots:[{do:"buy",shop:"mart",x:5.55,z:2.2,yaw:Zn,label:"Pay at the till"}]});ie(Je.x0-.3,Je.x0,13,46,2);ie(Je.x1,Je.x1+.3,18,46,2);ie(Je.x0,-243.2,38,38.4,2);ie(-234.8,Je.x1,38,38.4,2);var ir=nn(41),Im=[{x0:Je.x0,x1:Je.x1,kind:"fuel"},{x0:-104,x1:-74,kind:"mosque"},{x0:-34,x1:-18,kind:"flats",room:"home",floors:4},{x0:11,x1:26,kind:"house",room:"mart",floors:3},{x0:102,x1:116,kind:"house",room:"cafe",floors:3},{x0:192,x1:226,kind:"hotel",floors:6},{x0:38.6,x1:49.4,kind:"gate"}];Im.sort((i,t)=>i.x0-t.x0);var sr=-212,Pm=i=>{for(;i-sr>5;){let t=ir.r(7.5,13.5);i-sr-t<6&&(t=i-sr),t>16&&(t/=2),jr.push({x0:sr,x1:sr+t,kind:ir()<.24?"flats":ir()<.5?"house":"merchant",floors:ir()<.25?4:ir()<.6?3:2,seed:Math.floor(ir()*1e6)}),sr+=t+.02}};for(let i of Im){if(i.kind==="fuel"){jr.push(i);continue}Pm(i.x0-.02),jr.push({...i,seed:Math.floor(ir()*1e6)}),sr=i.x1+.02}Pm(252);for(let i of jr){if(i.kind==="fuel")continue;if(i.kind==="mosque"){ie(i.x0,i.x1,26,48,12),ie(i.x0,i.x0+.3,18,26,1),ie(i.x1-.3,i.x1,18,26,1),ie(i.x0,i.x0+11,18,18.3,1),ie(i.x1-11,i.x1,18,18.3,1),qc(i.x1-3.4,23,1.5);continue}if(i.kind==="gate"){ie(i.x0,i.x0+3.6,18,21,9),ie(i.x1-3.6,i.x1,18,21,9),ie(i.x0,i.x1,36,37,9),ie(i.x0,i.x0+2.4,21,36,9),ie(i.x1-2.4,i.x1,21,36,9);continue}let t=Cn.find(e=>e.id===i.room);t?(ie(i.x0,t.x0-.2,Ee,30,9),ie(t.x1+.2,i.x1,Ee,30,9)):ie(i.x0,i.x1,Ee,30,9)}var Ta=new L;function $n(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ta.copy(t),Ta[n]=0,Ta.normalize();let l=.5*o/(o+a),h=1-Ta.angleTo(i)/c;return Math.sign(Ta[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Qr=class i extends Nn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new L,g=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=$n(x,l,"z","y",r,n),d[_+1]=1-$n(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-$n(x,l,"z","y",r,n),d[_+1]=1-$n(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-$n(x,l,"x","z",r,t),d[_+1]=$n(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-$n(x,l,"x","z",r,t),d[_+1]=1-$n(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-$n(x,l,"x","y",r,t),d[_+1]=1-$n(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=$n(x,l,"x","y",r,t),d[_+1]=1-$n(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Yv=Math.PI*2,ge=(i,t,e,n,s,r,o,a,c,l=.06,h=2)=>i.geo(t,new Qr(r,o,a,h,Math.min(l,r/2.01,o/2.01,a/2.01)),c,jt(e,n,s)),th=(i,t,e,n,s,r,o,a,c=8)=>i.cyl(t,e,n,s,r,r,o,c,a),Zv=["\u0642\u0647\u0648\u0629 \u0628\u062D\u0631|Qahwa Bahr","\u0645\u064A\u0646\u0627\u0621 \u0645\u0627\u0631\u0643\u062A|Al Mina Market","\u0645\u062D\u0637\u0629 \u0627\u0644\u062E\u0644\u064A\u062C|Gulf Fuel","\u0645\u062E\u0628\u0632 \u0627\u0644\u0635\u0628\u0627\u062D|Morning Bakery","\u062E\u064A\u0627\u0637 \u0645\u0633\u0642\u0637|Muscat Tailor","\u062D\u0644\u0648\u0649 \u0639\u0645\u0627\u0646\u064A\u0629|Omani Halwa","\u0644\u0628\u0627\u0646 \u0638\u0641\u0627\u0631|Dhofar Frankincense","\u0635\u064A\u062F\u0644\u064A\u0629|Pharmacy","\u0641\u0636\u064A\u0627\u062A \u0645\u0637\u0631\u062D|Muttrah Silver","\u0623\u0642\u0645\u0634\u0629 \u0627\u0644\u0646\u0648\u0631|Al Noor Textiles","\u0645\u0637\u0639\u0645 \u0627\u0644\u0645\u0631\u0633\u0627\u0629|Anchor Grill","\u0639\u0635\u0627\u0626\u0631|Fresh Juice","\u0645\u0643\u062A\u0628\u0629|Bookshop","\u0628\u0647\u0627\u0631\u0627\u062A|Spice House","\u0641\u0646\u062F\u0642 \u0627\u0644\u0643\u0648\u0631\u0646\u064A\u0634|Corniche Hotel","\u0633\u0648\u0642 \u0645\u0637\u0631\u062D|Muttrah Souq","\u062D\u0644\u0627\u0642|Barber","\u0647\u0648\u0627\u062A\u0641|Mobiles","\u0623\u0633\u0645\u0627\u0643|Fish Market","\u0633\u062C\u0627\u062F|Carpets","\u0645\u0633\u0642\u0637|Muscat 12","\u0627\u0644\u0645\u0637\u0627\u0631|Airport 38","\u0627\u0644\u0645\u0627\u0631\u064A\u0646\u0627|Marina","\u0648\u0633\u0637 \u0627\u0644\u0645\u062F\u064A\u0646\u0629|Downtown","\u0627\u0644\u0628\u0644\u062F\u0629 \u0627\u0644\u0642\u062F\u064A\u0645\u0629|Old Town","\u0627\u0644\u062C\u0628\u0644|Mountain Road","\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629|Industrial","\u0627\u0644\u0634\u0627\u0637\u0626|Beach","\u0627\u0644\u0641\u0644\u0644|Villas","\u0645\u0648\u0627\u0642\u0641|Parking","\u0643\u0631\u0627\u062C|Garage","\u0645\u0643\u0627\u062A\u0628|Offices","\u062A\u0623\u062C\u064A\u0631 \u0642\u0648\u0627\u0631\u0628|Boat Hire","\u0645\u063A\u0627\u062F\u0631\u0648\u0646|Departures","\u0645\u063A\u0633\u0644\u0629 \u0633\u064A\u0627\u0631\u0627\u062A|Car Wash","\u062A\u0648\u0635\u064A\u0644|Deliveries","\u0634\u0642\u0642 \u0644\u0644\u0628\u064A\u0639|Homes for Sale","\u0632\u0647\u0648\u0631|Flowers","\u0628\u0646\u0643|Bank","\u0643\u0631\u0643|Karak"],Lm=()=>Rn(1024,(i,t,e)=>{let n=e/20;Zv.forEach((s,r)=>{let o=r%2*t/2,a=Math.floor(r/2)*n,[c,l]=s.split("|"),h=["#17464a","#7a2a1e","#1d3557","#5a3b1c","#23402c","#3a2148"][r*7%6],u=r>=20&&r<29;i.fillStyle=u?"#0d4a86":h,i.fillRect(o,a,t/2,n),i.fillStyle="#fff4dd",i.textBaseline="middle",i.font=`700 ${n*.46}px "Noto Naskh Arabic","Geeza Pro","Segoe UI",Tahoma,sans-serif`,i.textAlign="right",i.fillText(c,o+t/2-18,a+n*.5,t*.22),i.font=`700 ${n*.4}px "Segoe UI",system-ui,-apple-system,sans-serif`,i.textAlign="left",i.fillText(l,o+18,a+n*.52,t*.245)})},!0,!1,1280),$v=i=>{let t=i%2/2,e=1-Math.floor(i/2)/20,n=.002;return[[t+.5-n,e-.05+n],[t+n,e-.05+n],[t+n,e-n],[t+.5-n,e-n]].reverse().map((s,r,o)=>o[[3,2,1,0][r]])},Ri=(i,t,e,n,s,r,o)=>{let[a,c,l,h]=$v(t);i.quad("sign",[e+r/2,n,s],[e-r/2,n,s],[e-r/2,n+o,s],[e+r/2,n+o,s],16777215,[c,a,h,l]),i.box("plain",e-r/2-.04,e+r/2+.04,n-.04,n+o+.04,s+.005,s+.1,2827810,"s")},to=9067060,rr=4861724,Aa=13081192,Ef=[13777711,15249978,3112271,2908062,15788760,9190006,14710061,3843744,2106412],Ra={chair(i){for(let t of[-.18,.18])i.box("wood",t-.018,t+.018,0,.44,.16,.196,rr,"bt"),i.box("wood",t-.018,t+.018,0,.86,-.2,-.164,rr,"b");ge(i,"wood",0,.45,0,.42,.045,.42,to,.02,1);for(let t of[.6,.71,.82])i.box("wood",-.17,.17,t-.028,t+.028,-.196,-.172,to)},stool(i){i.cyl("metal",0,0,0,.17,.16,.02,14,2763308),th(i,"metal",0,.02,0,.022,.66,2763308),i.cyl("fabric",0,.67,0,.17,.16,.07,16,8207142)},table(i){ge(i,"wood",0,.735,0,.78,.035,.78,Aa,.015,1);for(let t of[-.33,.33])for(let e of[-.33,.33])i.box("wood",t-.025,t+.025,0,.72,e-.025,e+.025,rr,"bt")},round(i){i.cyl("stone",0,.71,0,.36,.36,.03,24,15920354),th(i,"metal",0,.02,0,.03,.69,2763308),i.cyl("metal",0,0,0,.24,.22,.02,18,2763308),i.cyl("plain",.12,.74,.1,.032,.04,.075,12,16052198),i.cyl("plain",.12,.738,.1,.07,.075,.01,14,16052198),i.cyl("plain",-.1,.74,-.12,.03,.03,.1,10,10251055)},sofa(i,t={}){let e=t.c||11116687;ge(i,"fabric",0,.22,0,2,.26,.84,e,.05);for(let n of[-.44,.44])ge(i,"fabric",n,.4,.06,.87,.17,.68,e,.07),ge(i,"fabric",n,.64,-.27,.87,.44,.22,e,.09);for(let n of[-.93,.93])ge(i,"fabric",n,.38,0,.17,.46,.84,e,.07);ge(i,"fabric",-.62,.6,-.1,.4,.36,.14,12080943,.06),ge(i,"fabric",.6,.6,-.1,.38,.34,.14,3104098,.06);for(let n of[-.85,.85])for(let s of[-.32,.32])i.box("wood",n-.025,n+.025,0,.1,s-.025,s+.025,rr,"bt")},arm(i){ge(i,"fabric",0,.24,0,.88,.26,.82,10115640,.05),ge(i,"fabric",0,.42,.05,.6,.16,.66,10115640,.07),ge(i,"fabric",0,.66,-.28,.66,.46,.2,10115640,.09);for(let e of[-.36,.36])ge(i,"fabric",e,.42,0,.16,.4,.82,10115640,.07)},coffee(i){ge(i,"wood",0,.37,0,1.1,.05,.58,Aa,.02,1),i.box("wood",-.46,-.42,0,.35,-.22,.22,rr,"bt"),i.box("wood",.42,.46,0,.35,-.22,.22,rr,"bt"),i.cyl("metal",-.2,.395,.02,.08,.05,.17,14,13214282),i.cyl("metal",-.2,.56,.02,.05,.012,.07,12,13214282);for(let t of[.05,.17])i.cyl("plain",t,.395,.1,.02,.03,.045,10,16183784);i.box("plain",.2,.42,.395,.425,-.2,-.02,2051679)},bed(i){ge(i,"wood",0,.16,0,1.7,.22,2.04,to,.02,1),ge(i,"fabric",0,.36,.02,1.62,.24,1.96,15986663,.07),ge(i,"fabric",0,.43,.3,1.68,.18,1.42,3498090,.08),ge(i,"fabric",0,.5,-.36,1.66,.08,.22,15261904,.04);for(let t of[-.4,.4])ge(i,"fabric",t,.56,-.76,.64,.16,.4,16777215,.07,3);ge(i,"wood",0,.62,-1,1.8,1,.07,to,.02,1)},night(i){ge(i,"wood",0,.25,0,.46,.5,.4,to,.015,1),i.box("metal",-.05,.05,.33,.345,.2,.215,13214282),i.cyl("plain",0,.5,0,.06,.02,.2,12,14273976),i.cyl("neon",0,.68,0,.12,.08,.16,16,16763018)},robe(i){i.box("wood",-.95,.95,0,2.2,-.3,.28,Aa,"b");for(let t of[-.63,0,.63])i.box("wood",t-.305,t+.305,.06,2.14,.28,.3,12159578,"n"),i.box("metal",t+.24,t+.255,.95,1.25,.3,.325,5917236)},tv(i){ge(i,"wood",0,.27,0,1.8,.34,.38,to,.015,1),i.box("dark",-.62,.62,.62,1.33,-.06,-.02,790034),i.quad("neon",[-.6,.64,-.018],[.6,.64,-.018],[.6,1.31,-.018],[-.6,1.31,-.018],1851224),i.box("metal",-.2,.2,.44,.62,-.06,-.03,1842206)},kitchen(i){i.box("wood",-1.4,1.4,.08,.87,-.3,.28,15130061,"b"),i.box("plain",-1.4,1.4,0,.08,-.3,.22,2762274,"b"),i.box("stone",-1.42,1.42,.87,.91,-.3,.32,5065286);for(let t=-1.4;t<1.39;t+=.7)i.box("wood",t+.012,t+.688,.1,.85,.28,.298,14207924,"n"),i.box("metal",t+.28,t+.42,.77,.785,.298,.32,3815994),i.box("wood",t+.012,t+.688,1.45,2.2,-.3,.02,15130061);i.box("dark",-.3,.3,.912,.918,-.2,.22,1052948),i.box("metal",.55,1.05,.905,.915,-.18,.18,12106944),i.geo("metal",new qs(.09,.012,6,12,Math.PI),13159632,jt(.8,1.12,-.2)),th(i,"metal",.71,.91,-.2,.012,.21,13159632),i.cyl("metal",-.18,.92,0,.075,.06,.13,14,12171709),i.box("tile",-1.42,1.42,.91,1.45,-.31,-.3,15789024,"n")},island(i){i.box("wood",-.9,.9,0,.87,-.24,.28,12159578,"b"),ge(i,"stone",0,.895,0,1.9,.05,.7,15722973,.015,1),i.cyl("plain",.5,.92,.05,.11,.16,.07,18,3104098);for(let t=0;t<6;t++)i.geo("plain",new hi(.042,8,6),[14187046,14916140,8034874][t%3],jt(.5+Math.cos(t)*.07,.985+t%2*.02,.05+Math.sin(t)*.07))},fridge(i){ge(i,"metal",0,.95,0,.72,1.88,.7,13225166,.02,1),i.box("metal",-.3,-.28,1.05,1.6,.35,.385,7829883),i.box("metal",-.3,-.28,.35,.85,.35,.385,7829883),i.box("dark",-.352,.352,.945,.955,.3,.352,2105376)},counter(i){i.box("wood",-1.5,1.5,0,1.02,-.32,.3,8014892,"b");for(let t=-1.46;t<1.45;t+=.09)i.box("wood",t,t+.055,.08,1,.3,.325,10513472,"n");ge(i,"stone",0,1.05,0,3.06,.06,.74,15788767,.02,1),ge(i,"metal",-.75,1.28,-.05,.72,.4,.46,11844285,.04),i.box("dark",-1.06,-.44,1.17,1.24,.17,.2,1382426);for(let t of[-.92,-.58])i.cyl("metal",t,1.15,.22,.03,.035,.05,10,2763306),i.box("plain",t-.015,t+.015,1.17,1.19,.24,.38,1840660);for(let t=0;t<6;t++)i.cyl("plain",-1.02+t*.11,1.48,-.05,.032,.042,.07,10,16183784);i.box("dark",.55,.85,1.12,1.36,-.05,-.02,1119256),i.box("metal",.66,.74,1.08,1.14,-.08,.06,2763306)},case(i){i.box("wood",-.8,.8,0,.5,-.36,.36,8014892,"b");for(let t of[.62,.92]){i.box("plain",-.76,.76,t-.015,t,-.3,.3,15722973);let e=nn(Math.round(t*100));for(let n=0;n<9;n++)for(let s of[-.14,.12]){let r=e.pick([13208126,9062946,15123332,14263130,5909530]);i.geo("plain",e()<.5?new ke(.055,.06,.06,12):new Qr(.12,.05,.09,1,.015),r,jt(-.68+n*.17,t+.03,s,e()*3))}}i.box("glass",-.8,.8,.5,1.28,-.36,.36,16777215,"b"),i.box("metal",-.82,.82,1.27,1.3,-.38,.38,9211794),i.box("neon",-.76,.76,1.245,1.265,.28,.32,16769720)},backbar(i){i.box("wood",-1.7,1.7,0,.9,-.26,.24,5912608,"b"),i.box("stone",-1.72,1.72,.9,.94,-.26,.27,15788767),i.box("tile",-1.7,1.7,.94,2.9,-.26,-.24,4161404);for(let t of[1.45,1.9]){i.box("wood",-1.6,1.6,t-.03,t,-.24,.02,Aa);let e=nn(t*10|0);for(let n=-1.5;n<1.5;n+=.13)e()<.85&&i.cyl("plain",n,t,-.1,.035,e()<.5?.035:.02,.1+e()*.16,10,e.pick([16052198,10251055,3104098,13214282,5909530]))}for(let t=0;t<3;t++){i.box("plain",-1.5+t*1.03,-.56+t*1.03,2.18,2.78,-.24,-.225,1907223);let e=nn(t+3);for(let n=0;n<6;n++)i.box("neon",-1.42+t*1.03,-1.42+t*1.03+.3+e()*.3,2.66-n*.08,2.68-n*.08,-.224,-.22,14208954)}},shelf(i,t,e=1){i.box("metal",-1.35,1.35,0,1.9,-.28,-.25,14210252),i.box("metal",-1.35,1.35,0,.12,-.26,.26,12235944,"b");let n=nn(e);for(let s of[.12,.55,.98,1.41]){i.box("metal",-1.35,1.35,s-.02,s,-.26,.24,15262940),i.box("plain",-1.35,1.35,s-.035,s+.01,.24,.25,11549226);for(let r=-1.3;r<1.22;){let o=.07+n()*.12,a=.14+n()*.2,c=n.pick(Ef),l=2+Math.floor(n()*3);for(let h=0;h<l&&r<1.26;h++,r+=o+.008)n()<.5?i.box("plain",r,r+o,s,s+a,-.1,.2,c,"bn"):(i.cyl("plain",r+o/2,s,.1,o/2,o/2,a*.8,9,c),i.cyl("plain",r+o/2,s+a*.8,.1,o/2,o/5,a*.2,9,15788760))}}for(let s of[-1.35,1.32])i.box("metal",s,s+.03,0,1.9,-.28,.25,13157046)},cooler(i,t,e=1){i.box("metal",-1.25,1.25,0,2.1,-.36,-.2,2764080,"b"),i.box("metal",-1.25,1.25,0,.2,-.2,.34,2764080,"b"),i.box("metal",-1.25,1.25,1.95,2.1,-.2,.34,2764080),i.quad("neon",[-1.2,1.98,.345],[1.2,1.98,.345],[1.2,2.07,.345],[-1.2,2.07,.345],7324896),i.box("neon",-1.2,1.2,.22,1.94,-.2,-.19,10467005);let n=nn(e+5);for(let s of[.22,.62,1.02,1.42]){i.box("metal",-1.22,1.22,s-.015,s,-.18,.28,14343390);for(let r=-1.15;r<1.15;){let o=n.pick(Ef),a=3+Math.floor(n()*4);for(let c=0;c<a&&r<1.16;c++,r+=.085)i.cyl("plain",r,s,.14,.036,.036,.17,8,o),i.cyl("plain",r,s+.17,.14,.036,.013,.07,8,o)}}for(let s of[-1.25,-.42,.42,1.22])i.box("metal",s,s+.03,.2,1.95,.28,.34,2764080);i.quad("glass",[-1.22,.2,.335],[1.22,.2,.335],[1.22,1.95,.335],[-1.22,1.95,.335])},till(i){i.box("wood",-.75,.75,0,.96,-.3,.3,10120002,"b"),ge(i,"stone",0,.98,0,1.56,.05,.68,3815996,.015,1),i.box("dark",-.18,.18,1.1,1.36,-.06,-.03,1053720),i.box("metal",-.2,.2,1,1.08,-.16,.06,2764080);let t=nn(9);for(let e=0;e<8;e++)i.box("plain",.3+e%4*.1,.38+e%4*.1,1,1.1,.02+(e>>2)*.14,.13+(e>>2)*.14,t.pick(Ef))},plant(i,t,e=1){i.cyl("stone",0,0,0,.15,.19,.36,14,14271648),i.cyl("plain",0,.33,0,.17,.17,.02,12,3811868);let n=nn(e+2);for(let s=0;s<22;s++){let r=s*2.4,o=.55+n()*.45,a=.9+n()*.5,c=.055,l=[Math.cos(r),Math.sin(r)],h=u=>[l[0]*o*u*.75,.35+a*o*(u*1.55-u*u*.75),l[1]*o*u*.75];for(let u=0;u<4;u++){let f=u/4,d=(u+1)/4,m=h(f),x=h(d),g=c*Math.sin(Math.PI*(.12+f*.88)),p=c*Math.sin(Math.PI*Math.min(1,.12+d*.88));i.quad("leaf",[m[0]-l[1]*g,m[1],m[2]+l[0]*g],[m[0]+l[1]*g,m[1],m[2]-l[0]*g],[x[0]+l[1]*p,x[1],x[2]-l[0]*p],[x[0]-l[1]*p,x[1],x[2]+l[0]*p],s%3?4156210:5799740)}}},rug(i){i.flat("fabric",-1.4,1.4,-.95,.95,.006,8007202),i.flat("fabric",-1.3,1.3,-.85,.85,.009,14268810),i.flat("fabric",-1.2,1.2,-.75,.75,.012,8007202);for(let t=-1;t<=1;t+=.5)i.quad("fabric",[t,.015,.45],[t+.22,.015,0],[t,.015,-.45],[t-.22,.015,0],2047826),i.quad("fabric",[t,.018,.24],[t+.12,.018,0],[t,.018,-.24],[t-.12,.018,0],14268810)},lampF(i){i.cyl("metal",0,0,0,.15,.14,.025,18,2762274),th(i,"metal",0,.02,0,.013,1.3,2762274),i.cyl("neon",0,1.28,0,.19,.13,.28,18,16763018)},desk(i){ge(i,"wood",0,.735,0,1.4,.035,.62,Aa,.012,1);for(let t of[-.64,.64])i.box("wood",t-.025,t+.025,0,.72,-.28,.28,rr,"bt");i.box("dark",-.22,.22,.77,1.08,-.14,-.125,1119256),i.quad("neon",[-.2,.79,-.123],[.2,.79,-.123],[.2,1.06,-.123],[-.2,1.06,-.123],3104098),i.box("metal",-.2,.2,.753,.768,-.1,.14,12172480),i.box("plain",.36,.6,.755,.8,-.1,.1,8007202),i.box("plain",.37,.59,.8,.83,-.09,.1,15130061)}};function Dm(i,t){t.items.forEach((e,n)=>{i.at(jt(t.x0+e.x,0,t.z0+e.z,e.r||0)),Ra[e.k](i,e,n*13+t.x0*3|0)}),i.at(null)}function Um(i){i.box("stone",-1.9,1.9,0,.16,-.55,.55,14209734,"b");for(let t of[-.75,.75]){ge(i,"plain",t,.98,0,.62,1.64,.46,15921386,.05),i.box("plain",t-.312,t+.312,1.5,1.72,-.235,.235,1010524);for(let e of[-1,1])i.box("dark",t-.2,t+.2,1.18,1.42,e>0?.225:-.24,e>0?.24:-.225,856082),i.box("plain",t+.19,t+.26,.75,1.05,e>0?.23:-.29,e>0?.29:-.23,1842206),i.geo("plain",new qs(.2,.016,6,14,Math.PI),1381653,jt(t+.12,.62,e*.26,0,[1,-1.2,1]))}for(let t of[-1.7,1.7])i.cyl("metal",t,.16,0,.05,.05,.85,10,15249978)}function Fm(i,t,e,n){i.cyl("metal",t,0,e,.11,.085,.5,10,2896696),i.cyl("metal",t,.5,e,.06,.045,5,10,2896696),i.geo("metal",new qs(.55,.032,6,10,Math.PI/2),2896696,jt(t,5.45,e+n*.55,n>0?Math.PI/2:-Math.PI/2)),i.geo("metal",new Qr(.22,.1,.52,1,.03),2896696,jt(t,5.98,e+n*.78)),i.box("glow",t-.08,t+.08,5.915,5.932,e+n*.78-.2,e+n*.78+.2,16777215)}function Nm(i,t,e){for(let n=0;n<4;n++)i.box("wood",t-.95,t+.95,.43,.465,e-.27+n*.14,e-.16+n*.14,10120002);for(let n of[-.72,.6])i.box("stone",t+n,t+n+.12,0,.43,e-.25,e+.25,13284752,"bt")}function zm(i,t,e){i.cyl("metal",t,0,e,.2,.22,.8,14,2375996),i.cyl("metal",t,.8,e,.23,.16,.08,14,1780777)}function Om(i,t,e){let n=[],s=Rn(256,(A,I)=>{A.clearRect(0,0,I,I),A.lineCap="round";for(let F=0;F<38;F++){let N=4+F*6.3,k=Math.sin(Math.min(1,(F+5)/44)*Math.PI)**.6*I*.48;for(let O of[-1,1])A.strokeStyle=["#53683a","#657a47","#475d35","#788653"][(F+(O>0?2:0))%4],A.lineWidth=3.3,A.beginPath(),A.moveTo(N,I/2),A.quadraticCurveTo(N+k*.32,I/2+O*k*.5,N+k*.62,I/2+O*k),A.stroke()}A.strokeStyle="#8b8a4e",A.lineWidth=5,A.beginPath(),A.moveTo(0,I/2),A.lineTo(I-4,I/2),A.stroke()},!0,!1),r=new ue({map:s,alphaTest:.3,side:Ie,roughness:.75,vertexColors:!0});e&&(r.alphaToCoverage=!0);let o=nn(5),a=new ve,c=[],l=[],h=[],u=[],f=[],d=e?46:32;for(let A=0;A<d;A++){let I=A*2.399,F=1.35-A/d*2.05,N=2.7+o()*.7,k=Math.cos(I),O=Math.sin(I),G=6,U=.4,W=A>d-5;for(let $=0;$<=G;$++){let et=$/G,Ct=F*et*1.7-et*et*1.95+.05,Qt=N*(et-.1*et*et),vt=.16*Math.sin(Math.PI*et);for(let pt of[-1,0,1]){c.push(k*Qt-O*pt*U,Ct-Math.abs(pt)*vt-Math.abs(pt)*.12,O*Qt+k*pt*U),l.push(k*.25-O*pt*.5,.8,O*.25+k*pt*.5),h.push(et,.5+pt*.5);let Y=W?[1,.72,.45]:[.8+et*.35,.85+et*.25,.7];u.push(...Y)}if($){let pt=c.length/3-6;f.push(pt,pt+1,pt+3,pt+1,pt+4,pt+3,pt+1,pt+2,pt+4,pt+2,pt+5,pt+4)}}}let m=new de;m.setAttribute("position",new Ot(c,3)),m.setAttribute("normal",new Ot(l,3)),m.setAttribute("uv",new Ot(h,2)),m.setAttribute("color",new Ot(u,3)),m.setIndex(f);let x=[],g=[],p=[],_=[],v=22,y=9;for(let A=0;A<=v;A++)for(let I=0;I<y;I++){let F=A/v,N=I/y*Yv,k=(.17-.05*F+(F<.08?(.08-F)*1.1:0))*(A%2?1.1:.94);x.push(Math.cos(N)*k,F,Math.sin(N)*k),g.push(Math.cos(N),A%2?.3:-.3,Math.sin(N));let O=(A%2?.52:.4)*(.9+.2*Math.sin(I*5+A*3));if(p.push(O,O*.86,O*.7),A){let G=(A-1)*y,U=(I+1)%y;_.push(G+I,G+y+I,G+U,G+U,G+y+I,G+y+U)}}let M=new de;M.setAttribute("position",new Ot(x,3)),M.setAttribute("normal",new Ot(g,3)),M.setAttribute("color",new Ot(p,3)),M.setAttribute("uv",new Ot(new Float32Array(x.length/3*2),2)),M.setIndex(_);let S=new Map;for(let A of i){let I=Math.floor(A[0]/90)*1e3+Math.floor(A[1]/90);(S.get(I)||S.set(I,[]).get(I)).push(A)}let E=new wt,C=new tn,b=new ye,w=L;for(let A of S.values()){let I=new wn(m,r,A.length),F=new wn(M,t.plain,A.length);A.forEach(([N,k,O=0],G)=>{let U=5.4+o()*2.6,W=o()*.1-.05,$=o()*.1-.05;b.setFromEuler(C.set($,0,-W)),F.setMatrixAt(G,E.compose(new w(N,O,k),b,new w(1,U,1)));let et=new w(0,U,0).applyQuaternion(b);I.setMatrixAt(G,E.compose(new w(N+et.x,O+et.y-.05,k+et.z),new ye().setFromEuler(C.set(0,o()*6.3,0)),new w(1,1,1).multiplyScalar(.95+o()*.3)))});for(let N of[I,F])N.castShadow=N.receiveShadow=!0,N.computeBoundingSphere(),a.add(N)}return a.userData.mat=r,a}var Kv=[16051424,15721164,15325114,16183784,15127485,15391947],nh=[5912608,7029799,4926488,4151890,3100003],km=new Map,Wm=(i,t,e)=>{let n=`${i.toFixed(2)} ${t.toFixed(2)} ${e}`,s=km.get(n);if(!s){let r=new fs,o=i/2,a=t-o*(e?1.15:1);r.moveTo(-o,0),r.lineTo(o,0),r.lineTo(o,a),e?(r.quadraticCurveTo(o*.96,t-o*.3,0,t),r.quadraticCurveTo(-o*.96,t-o*.3,-o,a)):r.absarc(0,a,o,0,Math.PI,!1),s=new Ws(r,6).rotateY(Math.PI),km.set(n,s)}return s.clone()},pn=(i,t,e,n,s,r,o,a,c=1)=>i.geo(t,Wm(r,o,c),a,jt(e,n,s)),Bm=(i,t,e,n,s,r,o,a,c)=>{let h=(e+n)/2,u=(n-e)/2,f=d=>c+(r-.35-c)*Math.sqrt(Math.max(0,1-d*d))**.85;for(let d=0;d<10;d++){let m=-1+d*2/10,x=m+2/10,g=f(m),p=f(x);i.quad(t,[h+x*u,p,o],[h+m*u,g,o],[h+m*u,r,o],[h+x*u,r,o],a),i.quad(t,[h+m*u,g,o],[h+x*u,p,o],[h+x*u,p,o+.5],[h+m*u,g,o+.5],a)}},bs=(i,t,e,n,s,r,o,a)=>{i.face(o?"win":"dark",t-n/2,t+n/2,e,e+s,r,o?14268810:a||2569276)};function Hm(i,t,e,n,s,r,o,a){let c=r()<.4;i.box("stone",t-n/2-.12,t-n/2,e-.02,e+s+.12,-.07,0,a,"bs"),i.box("stone",t+n/2,t+n/2+.12,e-.02,e+s+.12,-.07,0,a,"bs"),i.box("stone",t-n/2,t+n/2,e+s,e+s+.12,-.07,0,a,"sew"),i.box("stone",t-n/2-.18,t+n/2+.18,e-.12,e,-.13,0,a,"s"),bs(i,t,e,n,s,-.012,c),i.box("plain",t-.025,t+.025,e,e+s,-.04,-.012,o,"stb"),i.box("plain",t-n/2,t+n/2,e+s*.66,e+s*.66+.05,-.038,-.012,o,"sew")}var Jv=(i,t,e)=>{i.box("plain",t-.38,t+.38,e,e+.52,-.34,-.04,14605010,"s"),i.box("dark",t-.28,t+.12,e+.08,e+.44,-.345,-.34,4869198,"tbsew")};function ih(i,t,e,n,s,r,o=.95,a=.115){i.box("plain",t,e,n+o-.06,n+o,s-.03,s+.03,r),i.box("plain",t,e,n+.06,n+.11,s-.02,s+.02,r);for(let c=t+.04;c<e;c+=a)i.box("plain",c-.016,c+.016,n+.1,n+o-.05,s-.014,s+.014,r,"tbs")}function Vm(i,t,e,n,s,r,o){i.box("plain",t-n/2,t+n/2,e-.14,e,-s,0,r,"s");for(let a of[-n/2+.1,n/2-.22])i.box("plain",t+a,t+a+.12,e-.5,e-.14,-s*.7,0,r,"ts");ih(i,t-n/2,t+n/2,e,-s+.04,r);for(let a of[t-n/2+.03,t+n/2-.03]){i.box("plain",a-.03,a+.03,e+.89,e+.95,-s,0,r,"s"),i.box("plain",a-.03,a+.03,e,e+.95,-s,-s+.06,r,"b");for(let c=-s+.16;c<-.04;c+=.13)i.box("plain",a-.014,a+.014,e+.1,e+.9,c-.014,c+.014,r,"tb")}if(o){for(let a of[t-n/2+.05,t+n/2-.05,t])i.box("plain",a-.045,a+.045,e+.95,e+2.35,-s,-s+.09,r,"tb");i.box("plain",t-n/2-.1,t+n/2+.1,e+2.35,e+2.45,-s-.12,0,r,"s");for(let a=t-n/2;a<t+n/2-.1;a+=.24)i.box("plain",a,a+.13,e+2.2,e+2.35,-s+.01,-s+.05,r,"t")}}var or=(i,t,e,n,s,r=0)=>{let o=Math.max(2,Math.round((e-t)/.72)),a=(e-t)/o;for(let c=0;c<o;c++){let l=t+(c+.5)*a;i.quad("wall",[l+a*.32,n,r],[l-a*.32,n,r],[l-a*.32,n+.34,r],[l+a*.32,n+.34,r],s),i.quad("wall",[l-a*.32,n,r+.22],[l+a*.32,n,r+.22],[l+a*.32,n+.34,r+.22],[l-a*.32,n+.34,r+.22],s),i.quad("wall",[l+a*.32,n+.34,r],[l-a*.32,n+.34,r],[l,n+.62,r+.11],[l,n+.62,r+.11],s),i.quad("wall",[l-a*.32,n+.34,r+.22],[l+a*.32,n+.34,r+.22],[l,n+.62,r+.11],[l,n+.62,r+.11],s),i.quad("wall",[l+a*.32,n,r+.22],[l+a*.32,n,r],[l+a*.32,n+.34,r],[l+a*.32,n+.34,r+.22],s),i.quad("wall",[l-a*.32,n,r],[l-a*.32,n,r+.22],[l-a*.32,n+.34,r+.22],[l-a*.32,n+.34,r],s)}},Tf=(i,t,e,n,s)=>{if(s()<.8){let r=s.r(1,t-1),o=s.r(3,e-2);i.cyl("plain",r,n+.5,o,.6,.6,1.1,14,15328991),i.cyl("plain",r,n+1.6,o,.6,.1,.2,14,15328991);for(let a of[-.4,.4])i.box("metal",r+a-.03,r+a+.03,n,n+.5,o-.4,o+.4,7829367)}if(s()<.6){let r=s.r(1,Math.max(1.2,t-3.2));i.box("wall",r,r+2.4,n,n+2.3,e*.45,e*.45+2.6,15326923,"b")}if(s()<.5){let r=s.r(1,t-1);i.cyl("metal",r,n,2.5,.025,.02,2.2,5,8947848),i.geo("plain",new hi(.42,12,5,0,6.3,0,1.1).rotateX(-1.9),14474456,jt(r,n+1.1,2.5))}};function jv(i,t,e,n,s,r=1.25){let o=s.pick([10170146,2054738,2377579,11893034,6958917]),a=Math.max(3,Math.round((e-t)/.42)),c=(e-t)/a;for(let l=0;l<a;l++){let h=t+l*c,u=h+c,f=l%2?o:15853784;i.quad("fabric",[u,n-.42,-r],[h,n-.42,-r],[h,n,-.03],[u,n,-.03],f),i.quad("fabric",[u,n-.64,-r-.01],[h,n-.64,-r-.01],[h,n-.42,-r],[u,n-.42,-r],f)}}function Gm(i,t,e,n,s,r){let o=e-t,a=n.pick(nh);i.box("stone",t,t+.22,0,3.05,-.1,0,13615270,"bs"),i.box("stone",e-.22,e,0,3.05,-.1,0,13615270,"bs");let c=t+.22,l=e-.22,h=c+(l-c)*(n()<.5?.22:.78);i.face("win",c,l,.45,2.45,-.004,9269068),i.face("dark",c,l,.45,2.45,-.012,4608602);for(let u=0,f=Math.max(2,Math.round((l-c)/1.5));u<=f;u++){let d=c+(l-c)*u/f;i.box("plain",d-.035,d+.035,0,2.5,-.07,0,a,"bs")}i.box("plain",c,l,0,.45,-.06,0,a,"bs"),i.box("plain",c,l,2.45,2.55,-.08,0,a,"s"),i.box("plain",h-.5,h+.5,0,2.4,-.09,-.02,a,"bs"),i.face("dark",h-.38,h+.38,.5,2.25,-.095,4016206),i.box("metal",h+.28,h+.31,1,1.4,-.14,-.095,13214282),s>=0&&Ri(i,s,(t+e)/2,2.62,-.13,Math.min(o-.5,3.9),.46),n()<.55&&jv(i,c,l,2.55,n)}var eo=(i,t,e,n,s,r=0)=>{i.face("wall",0,t,r,e,0,s),i.quad("wall",[t,0,n],[t,0,0],[t,e,0],[t,e,n],s),i.quad("wall",[0,0,0],[0,0,n],[0,e,n],[0,e,0],s),i.quad("wall",[0,0,n],[t,0,n],[t,e,n],[0,e,n],s),i.flat("stone",0,t,0,n,e,13287342)},eh=(i,t)=>Math.max(1,Math.floor((i-.6)/t)),ar=(i,t,e)=>i*(e+.5)/t,Qv={merchant(i,t,e,n,s,r){let o=eh(e,2.35),a=t.floors,c=3.5,l=3.7+(a-1)*c+.7,h=s.pick(Kv),u=s.pick(nh),f=s.pick([14206112,16050905,13481875]);if(eo(i,e,l,n,h,r),!r){i.box("stone",0,e,0,.62,-.06,0,12166792,"bs");let m=Math.floor(o/2);for(let x=0;x<o;x++){let g=ar(e,o,x);if(x===m){pn(i,"stone",g,0,-.045,2,3.1,f),pn(i,"plain",g,0,-.055,1.55,2.75,u);for(let p=-3;p<=3;p++)i.box("metal",g+p*.22-.02,g+p*.22+.02,.5,.54,-.09,-.055,13214282);i.box("plain",g-.02,g+.02,.05,2.2,-.085,-.055,2824720,"bs")}else{pn(i,"stone",g,.8,-.04,1.42,2.15,f),pn(i,s()<.3?"win":"dark",g,.92,-.05,1.15,1.9,3358794);for(let p=-3;p<=3;p++)i.box("metal",g+p*.16-.012,g+p*.16+.012,.95,2.45,-.08,-.056,3159610,"bts")}}}i.box("stone",-.05,e+.05,3.62,3.8,-.12,0,f,"s");let d=Math.floor(s()*3);for(let m=1;m<a;m++){let x=3.8+(m-1)*c;for(let g=0;g<o;g++){let p=ar(e,o,g),_=d===0?g%2===0:d===1?g===Math.floor(o/2):m===1;if(pn(i,"stone",p,x+(_?0:.55),-.04,1.32,_?2.7:2.15,f),pn(i,s()<.4?"win":"dark",p,x+(_?0:.66),-.05,1.02,_?2.5:1.9,3819086),_)Vm(i,p,x+.02,1.75,.85,u,s()<.6||d===1);else if(i.box("stone",p-.7,p+.7,x+.45,x+.57,-.14,0,f,"s"),s()<.4)for(let v of[-1,1])i.box("plain",p+v*.82-.27,p+v*.82+.27,x+.66,x+2.05,-.07,-.02,u,"s")}m<a-1&&i.box("stone",-.03,e+.03,x+c-.22,x+c-.08,-.07,0,f,"s")}i.box("stone",-.08,e+.08,l-.24,l,-.16,0,f,"s"),i.box("wall",0,e,l,l+.5,0,.22,h,"b"),or(i,0,e,l+.5,h),Tf(i,e,n,l,s)},house(i,t,e,n,s,r){let o=t.floors,a=3.25,c=3.4+(o-1)*a+.3,l=s.pick([15326406,15854301,14268826,14928302,13620164,15391160]),h=eh(e,2.6),u=15919835,f=s.pick(nh);if(eo(i,e,c,n,l,r),!r){let d=Math.max(1,Math.round(e/5));for(let m=0;m<d;m++)Gm(i,.3+(e-.6)*m/d+.1,.3+(e-.6)*(m+1)/d-.1,s,Math.floor(s.r(3,20)))}i.box("stone",-.06,e+.06,3.2,3.38,-.1,0,u,"s");for(let d=1;d<o;d++){let m=3.4+(d-1)*a;for(let x=0;x<h;x++){let g=ar(e,h,x);t.seed%3===0&&(x+d)%2===0?(bs(i,g,m+.05,1.5,2.2,-.012,s()<.4),i.box("plain",g-.02,g+.02,m,m+2.25,-.04,-.012,f,"s"),Vm(i,g,m+.02,2.1,.95,f)):(Hm(i,g,m+.85,1.15,1.45,s,f,u),s()<.45&&Jv(i,g+(s()<.5?-.95:.95),m+.35))}}i.box("stone",-.07,e+.07,c-.2,c+.02,-.14,0,u,"s"),i.box("wall",0,e,c,c+.85,0,.2,l,"b"),i.cyl("metal",e-.15,3.4,-.08,.05,.05,c-3.4,6,12168861),Tf(i,e,n,c,s)},flats(i,t,e,n,s,r){let o=t.floors,a=3.2,c=3.6+(o-1)*a,l=s.pick([14469028,15129803,13810848]),h=15920870,u=eh(e,3.3),f=e/u,d=s()<.6,m=9067060;if(i.face("stone",0,e,r,c,0,h),i.quad("wall",[e,0,n],[e,0,0],[e,c,0],[e,c,n],h),i.quad("wall",[0,0,0],[0,0,n],[0,c,n],[0,c,0],h),i.quad("wall",[0,0,n],[e,0,n],[e,c,n],[0,c,n],h),i.flat("stone",0,e,0,n,c,13287342),!r){i.box("stone",0,e,0,3.3,-.06,0,l,"bs");for(let x=0;x<u;x++){let g=ar(e,u,x);x===u>>1?(i.box("stone",g-1.4,g+1.4,2.75,2.95,-1.3,0,h,"s"),bs(i,g,.02,2,2.6,-.075,1),i.box("metal",g-.03,g+.03,0,2.62,-.11,-.07,2961974)):(bs(i,g,.7,2.3,1.9,-.075,s()<.4),i.box("metal",g-.02,g+.02,.7,2.6,-.1,-.07,2961974))}}for(let x=1;x<o;x++){let g=3.6+(x-1)*a;i.box("stone",0,e,g-.3,g,-.05,0,h,"s");for(let p=0;p<u;p++){let _=ar(e,u,p),v=f-.9;if((p+(t.seed&1))%2===0){i.box("stone",_-v/2,_+v/2,g-.18,g,-1.25,0,h,"s"),bs(i,_,g+.02,v-.3,2.35,-.012,s()<.42);for(let y=1;y<3;y++)i.box("metal",_-v/2+.15+(v-.3)*y/3-.02,_-v/2+.15+(v-.3)*y/3+.02,g,g+2.4,-.05,-.012,2961974,"s");d?(i.quad("glass",[_+v/2,g,-1.22],[_-v/2,g,-1.22],[_-v/2,g+.95,-1.22],[_+v/2,g+.95,-1.22]),i.box("metal",_-v/2,_+v/2,g+.95,g+1,-1.25,-1.19,10132895)):ih(i,_-v/2,_+v/2,g,-1.22,4869970,1,.16),i.box("stone",_-v/2-.12,_-v/2,g-.18,g+a-.3,-1.25,0,l,"s"),s()<.4&&i.cyl("leaf",_+v*.3,g,-.9,.2,.34,.8,8,5206072)}else i.box("stone",_-1.1,_+1.1,g,g+a-.3,-.09,0,l,"bs"),bs(i,_,g+.7,1.7,1.6,-.1,s()<.42),i.box("wood",_-.85,_-.45,g+.7,g+2.3,-.14,-.1,m,"s")}}i.box("stone",-.1,e+.1,c-.1,c+.9,-.14,.16,h,"b"),Tf(i,e,n,c,s)},hotel(i,t,e,n,s){let r=t.floors,o=3.3,a=5+(r-1)*o,c=15259318,l=16183524,h=Math.floor(e/3.4),u=e/h;eo(i,e,a,n,c),i.face("win",0,e,.4,4.2,-.01,11569754);for(let f=0;f<=h;f++){let d=f*u;i.box("stone",d-.32,d+.32,0,4.4,-.5,0,l,"bs"),i.box("stone",d-.4,d+.4,0,.5,-.58,0,13219218,"bs"),f<h&&Bm(i,"stone",d+.32,d+u-.32,0,4.75,-.45,l,3)}i.box("stone",-.1,e+.1,4.7,5,-.6,0,l,"s");for(let f=1;f<r;f++){let d=5+(f-1)*o;for(let m=0;m<h;m++){let x=(m+.5)*u;bs(i,x,d+.05,1.7,2.35,-.012,s()<.5),i.box("stone",x-1.02,x-.85,d,d+2.6,-.1,0,l,"bs"),i.box("stone",x+.85,x+1.02,d,d+2.6,-.1,0,l,"bs"),i.box("stone",x-1.02,x+1.02,d+2.4,d+2.6,-.12,0,l,"s"),i.box("stone",x-1.1,x+1.1,d-.12,d+.03,-.7,0,l,"s"),ih(i,x-1.08,x+1.08,d+.02,-.66,3813928,.95,.15)}i.box("stone",-.04,e+.04,d+o-.22,d+o-.1,-.1,0,l,"s")}i.box("stone",-.15,e+.15,a-.1,a+.3,-.35,0,l,"s"),i.box("wall",0,e,a+.3,a+1.1,0,.3,l,"b");for(let f of[e*.12,e*.88])i.box("wall",f-1.8,f+1.8,a,a+2.6,.4,4,l,"b"),i.geo("stone",new hi(1.7,18,9,0,6.3,0,1.6),14203e3,jt(f,a+2.6,2.2));Ri(i,14,e/2,a+1.25,-.05,9,1.05);for(let f of[e/2-2.6,e/2+2.6])i.cyl("metal",f,0,-3.2,.08,.08,3.4,10,13214282);i.box("stone",e/2-3.2,e/2+3.2,3.4,3.62,-3.6,0,l,"s"),i.box("glow",e/2-2.6,e/2+2.6,3.37,3.4,-3.3,-.5,0,"tnsew")},mosque(i,t,e,n,s){i.flat("tile",0,e,0,8,.02,15919833);for(let[m,x]of[[0,11],[e-11,e]])i.box("wall",m,x,0,1,0,.3,16249834,"b"),or(i,m,x,1,16249834,.04);for(let m of[0,e-.3])i.box("wall",m,m+.3,0,1,0,8,16249834,"b");let a=8,c=7.4;i.at(i.M0.clone().multiply(jt(0,0,a))),eo(i,e,c,20,16249834);let l=7,h=e/l;for(let m=0;m<l;m++){let x=(m+.5)*h;pn(i,"stone",x,0,-.05,2.9,5.4,14470576),pn(i,m===3?"plain":"dark",x,0,-.07,2.3,4.9,m===3?5912608:3491150);for(let g=-2;g<=2;g++)i.box("plain",x+g*.42-.025,x+g*.42+.025,0,3.6,-.11,-.07,m===3?8014890:14470576,"bs");i.box("stone",x-h/2-.16,x-h/2+.16,0,6.6,-.14,0,16249834,"bs")}i.box("stone",-.1,e+.1,6.6,6.85,-.2,0,14470576,"s"),i.box("wall",0,e,c,c+.5,0,.25,16249834,"b"),or(i,0,e,c+.5,16249834),i.cyl("wall",e/2,c,10,5.4,5.4,2.4,28,16249834);for(let m=0;m<14;m++){let x=m/14*6.283;i.geo("win",Wm(.7,1.5,1),11569754,new wt().makeRotationY(x+Math.PI).setPosition(e/2+Math.sin(x)*5.43,c+.5,10+Math.cos(x)*5.43))}let u=[];for(let m=0;m<=14;m++){let x=m/14;u.push(new ft(5.3*Math.max(0,Math.cos(x*1.5708))**.72*(1+.05*Math.sin(x*3.14)),6.6*Math.sin(x*1.5708)**1.08))}i.geo("metal",new Nr(u,32),13215318,jt(e/2,c+2.4,10)),i.cyl("metal",e/2,c+8.9,10,.08,.03,1.5,8,14267994),i.at(i.M0);let f=e-3.4,d=5;i.box("wall",f-1.5,f+1.5,0,9,d-1.5,d+1.5,16249834,"b");for(let m of[2.4,5.4])pn(i,"dark",f,m,d-1.52,.7,2,3491150);i.box("stone",f-1.7,f+1.7,9,9.35,d-1.7,d+1.7,14470576),i.cyl("wall",f,9.35,d,1.2,1.05,11,16,16249834);for(let m of[13,17])i.cyl("stone",f,m,d,1.2,1.2,.22,16,14470576);i.cyl("stone",f,20.3,d,1.15,1.75,.8,16,14470576),i.cyl("stone",f,21.1,d,1.8,1.8,.16,16,16249834);for(let m=0;m<16;m++){let x=m/16*6.283;i.box("stone",f+Math.sin(x)*1.68-.05,f+Math.sin(x)*1.68+.05,21.2,22,d+Math.cos(x)*1.68-.05,d+Math.cos(x)*1.68+.05,16249834,"b")}i.cyl("stone",f,22,d,1.75,1.75,.1,16,16249834),i.cyl("wall",f,21.2,d,.75,.7,4,12,16249834),i.cyl("neon",f,24.9,d,.78,.78,.12,12,7332e3),i.geo("metal",new Nr(u.map(m=>m.clone().multiplyScalar(.17)),14),13215318,jt(f,25.1,d)),i.cyl("metal",f,26.1,d,.05,.02,1.1,6,14267994)},gate(i,t,e,n,s){for(let[a,c]of[[0,3.6],[e-3.6,e]])i.box("wall",a,c,0,9.5,0,3,15324592,"b"),pn(i,"stone",(a+c)/2,1,-.03,1.9,4.4,16116436),pn(i,"dark",(a+c)/2,1.2,-.05,1.5,4,3815992),pn(i,"stone",(a+c)/2,6.2,-.03,1.2,2.2,16116436),pn(i,"win",(a+c)/2,6.3,-.05,.9,1.95,11569754),i.box("stone",a-.1,c+.1,5.6,5.85,-.14,0,16116436,"s"),or(i,a,c,9.5,15324592),or(i,a,c,9.5,15324592,2.78);Bm(i,"wall",3.6,e-3.6,0,8.2,0,15324592,3.4),i.box("wall",3.6,e-3.6,8.2,8.4,0,3,15324592,"b"),or(i,3.6,e-3.6,8.4,15324592),Ri(i,15,e/2,7.35,-.1,3.4,.55),i.flat("tile",2.4,e-2.4,0,18,.012,14271648);for(let a of[0,1])for(let c=3;c<18;c+=3){i.at(i.M0.clone().multiply(jt(a?e-2.4:2.4,0,a?c:c+3,a?-Math.PI/2:Math.PI/2))),i.face("wall",0,3,0,4.2,0,15324592),i.at(i.M0.clone().multiply(jt(a?e-2.4:2.4,0,a?c+3:c,a?Math.PI/2:-Math.PI/2)));let l=nn(c*7+a);Gm(i,.1,2.9,l,Math.floor(l.r(4,20)))}i.at(i.M0);for(let a=3.2;a<18;a+=.9)i.box("wood",2.4,e-2.4,4.2,4.36,a,a+.12,5912608);for(let a=4;a<18;a+=3.2)i.cyl("metal",e/2,3.5,a,.02,.02,.7,5,2827810),i.cyl("neon",e/2,3.1,a,.1,.16,.4,8,16757865);i.face("wall",2.4,e-2.4,0,4.4,17.98,15324592),pn(i,"plain",e/2,0,17.95,2.2,3.2,5912608)},tower(i,t,e,n,s){let r=t.floors,o=r*3.7+1.5,a=s.pick([4876920,5926762,4151408,7628890]),c=s.pick([15327956,13616304,10134696]),l=t.seed%3;for(let[h,u,f,d]of[[0,0,0,e],[e,n,-Math.PI/2,n],[e,n,Math.PI,e],[0,n,Math.PI/2,n]].map((m,x)=>[[0,0],[e,0],[e,n],[0,n]][x].concat(m.slice(2)))){i.at(i.M0.clone().multiply(jt(h,0,u,f))),i.face("dark",0,d,0,o,0,a);let m=l?1.6:3.2;for(let x=1;x<=r;x++){i.box("stone",0,d,x*3.7-.35,x*3.7,l===2?-.5:-.12,0,c,"s");for(let g=.2;g<d-1;g+=1.6)s()<.3&&i.face("win",g,g+1.4,x*3.7+.1,Math.min(o,x*3.7+3.2),-.02,12165756)}if(l!==2)for(let x=0;x<=d;x+=m)i.box("stone",x-.09,x+.09,0,o,l?-.34:-.22,0,c,"bs")}i.at(i.M0),i.flat("stone",0,e,0,n,o,12169378),i.box("stone",e*.25,e*.75,o,o+3,n*.25,n*.75,c,"b"),l===1&&i.cyl("metal",e/2,o+3,n/2,.25,.05,12,8,13421772),i.box("stone",e/2-3.4,e/2+3.4,3.4,3.8,-2.4,0,c,"s"),i.box("glow",e/2-3,e/2+3,3.36,3.4,-2.2,-.2,0,"tnsew"),t.sign>=0&&Ri(i,t.sign,e/2,3.95,-2.3,5,.7)},villa(i,t,e,n,s){let r=s.pick([16051938,15391165,15852752]),o=s.pick([14140320,12163698,16249576]),a=s.pick(nh),c=7,l=e-4;for(let[f,d]of[[0,e*.32],[e*.32+4.4,e]])i.box("wall",f,d,0,2.1,0,.25,r,"b"),i.box("stone",f-.05,d+.05,2.1,2.22,-.06,.31,o,"b");for(let f of[e*.32-.3,e*.32+4.1])i.box("stone",f,f+.6,0,2.7,-.1,.5,o,"b"),i.box("glow",f+.18,f+.42,2.7,2.95,.08,.32,0);for(let f of[0,e-.25])i.box("wall",f,f+.25,0,2.1,0,n,r,"b");i.box("wall",0,e,0,2.1,n-.25,n,r,"b"),i.flat("tile",e*.32,e*.32+4.4,0,c,.012,14865336),i.flat("leaf",.3,e*.32-.1,.3,c,.02,6258752),i.flat("leaf",e*.32+4.5,e-.3,.3,c,.02,6258752),i.at(i.M0.clone().multiply(jt(2,0,c)));let h=7.2;eo(i,l,h,n-c-2,r);let u=eh(l,3.2);for(let f=0;f<2;f++)for(let d=0;d<u;d++){let m=ar(l,u,d),x=f*3.5;if(!f&&d===u>>1){i.box("stone",m-1.7,m+1.7,3.1,3.4,-2,0,o,"s");for(let g of[-1.45,1.45])i.cyl("stone",m+g,0,-1.75,.2,.17,3.1,12,o);pn(i,"plain",m,0,-.03,1.7,2.7,a)}else f&&d===u>>1?(bs(i,m,x+.1,2,2.3,-.012,1),ih(i,m-1.6,m+1.6,3.4,-1.95,a)):Hm(i,m,x+.85,1.5,1.6,s,a,o)}i.box("stone",-.25,l+.25,h,h+.2,-.35,n-c-1.7,o),t.seed%2?or(i,0,l,h+.2,r):i.box("wall",0,l,h+.2,h+.8,0,.2,r,"b"),i.at(i.M0);for(let f of[e*.15,e*.85])i.cyl("leaf",f,0,1.6,.9,.3,1.7,9,5008696)},shed(i,t,e,n,s){let r=s.pick([12170408,10465461,13352863,11053214]),o=s.r(7,9.5),a=s.pick([2776970,11026476,3107410,13209388]);eo(i,e,o,n,r);for(let h=.25;h<e;h+=.5)i.box("metal",h-.05,h+.05,0,o,-.05,0,r,"tbs");i.box("plain",0,e,o-1.2,o-.3,-.08,0,a,"s");let c=Math.max(1,Math.floor(e/7));for(let h=0;h<c;h++){let u=ar(e,c,h);i.box("metal",u-2.1,u+2.1,0,4.6,-.1,-.06,h===0?3817026:13683904,"bs");for(let f=.3;f<4.5;f+=.3)i.box("metal",u-2.05,u+2.05,f,f+.03,-.125,-.1,9079428,"s");i.box("plain",u-2.3,u-2.1,0,4.8,-.14,0,15249978,"bs"),i.box("plain",u+2.1,u+2.3,0,4.8,-.14,0,15249978,"bs"),i.box("glow",u-.4,u+.4,5,5.15,-.5,0,0)}Ri(i,t.sign??30,e/2,o-1.15,-.12,5.4,.76);let l=4;for(let h=0;h<l;h++){let u=n*(h+.5)/l;i.box("metal",e*.3,e*.3+1.4,o,o+.7,u-.7,u+.7,12172480,"b")}}};function Af(i,t,e,n,s,r=0){i.M0=e,i.at(e),Qv[t.kind](i,t,n,s,nn(t.seed||1),r),i.at(null)}var Kn=-262,pi=262,mn=Be.y,qm=Math.PI*2,ws=(i,t,e)=>{let n=[],s=i;for(let[r,o]of[...e].sort((a,c)=>a[0]-c[0]))o<=s||r>=t||(r>s&&n.push([s,r]),s=Math.max(s,o));return s<t&&n.push([s,t]),n},$i=Xn.map(i=>[i-1.8,i+1.8]),Ca=[[-247,-240],[-224,-217]];function Ym(i){let t=new Ai,e=Tn,n=Be.z0,s=Be.z1,r=(l,h,u,f,d="pave",m)=>t.flat(d,l,h,u,f,0,m);for(let[l,h]of ws(Kn,pi,[[e.x0,cn.x1]]))r(l,h,-5.4,n-1.3);r(e.x0,cn.x1,e.z1,n-1.3),r(e.x0,cn.x1,-5.4,e.z0);for(let[l,h]of ws(Kn,pi,$i))r(l,h,n-1.3,n-.28);for(let[l,h]of ws(Kn,pi,[...$i,...qi,...Ca]))r(l,h,s+.28,s+1.8);for(let[l,h]of ws(Kn,pi,[...$i,...qi,...Ca]))r(l,h,s+1.8,s+2.88);for(let[l,h]of ws(Kn,pi,Ca))r(l,h,s+2.88,Ee);for(let[l,h]of $i)r(l,h,s+1.3,s+2.88);t.flat("road",Kn,pi,n,s,mn);for(let[l,h]of qi)t.flat("road",l,h,s,s+2.6,mn,14210252);for(let[l,h]of $i){t.quad("stone",[l,mn+.015,n],[h,mn+.015,n],[h,0,n-1.3],[l,0,n-1.3],15260084),t.quad("stone",[l,0,s+1.3],[h,0,s+1.3],[h,mn+.015,s],[l,mn+.015,s],15260084);for(let[u,f]of[[l,1],[h,-1]])for(let[d,m]of[[n,n-1.3],[s,s+1.3]]){let x=[[u,mn,d],[u,0,m],[u,0,d],[u,0,d]];t.quad("stone",...x,13616304),t.quad("stone",x[2],x[1],x[0],x[0],13616304)}for(let u=0;u<9;u++)for(let f=0;f<2;f++)t.box("plain",l+.2+u*.4,l+.34+u*.4,0,.008,n-1.55-f*.16,n-1.45-f*.16,14264378,"b"),t.box("plain",l+.2+u*.4,l+.34+u*.4,0,.008,s+1.45+f*.16,s+1.55+f*.16,14264378,"b")}let o=(l,h,u,f)=>{for(let d=l;d<h-.01;d+=2){let m=Math.min(h,d+2),x=Math.round((d-Kn)/2)&1?14867147:10129796;t.box("stone",d+.008,m-.008,mn-.05,0,f>0?u-.28:u,f>0?u:u+.28,x,f>0?"bnew":"bsew")}};for(let[l,h]of ws(Kn,pi,$i))o(l,h,n,1);for(let[l,h]of ws(Kn,pi,[...$i,...qi,...Ca]))o(l,h,s,-1);for(let[l,h]of qi)o(l,h,s+2.6,-1),t.quad("stone",[l,mn,s],[l,mn,s+2.6],[l,0,s+2.6],[l,0,s],13616304),t.quad("stone",[h,mn,s+2.6],[h,mn,s],[h,0,s],[h,0,s+2.6],13616304);for(let[l,h]of Ca)t.quad("stone",[l,0,s+1.8],[h,0,s+1.8],[h,mn,s],[l,mn,s],14208180),t.flat("stone",l,h,s+1.8,Ee,0,14208180);let a=(l,h,u,f)=>t.flat("paint",l,h,u,f,mn+.006,15131352);for(let l=Kn;l<pi;l+=6)$i.some(([h,u])=>l+3>h-3&&l<u+3)||a(l,l+3,8.44,8.56);for(let l of[n+.32,s-.42])for(let[h,u]of ws(Kn,pi,$i))a(h,u,l,l+.1);for(let l of Xn){for(let h=n+.35;h<s-.3;h+=.92)a(l-1.5,l+1.5,h,h+.48);a(l-3.4,l-3.05,8.6,s-.5),a(l+3.05,l+3.4,n+.5,8.4)}for(let[l,h]of qi)for(let u=l;u<=h+.01;u+=6)a(u-.05,u+.05,s+.05,s+2.55);for(let l=0;l<e.n;l++){let h=e.x0+l*e.run,u=l*e.rise;t.box("stone",h,h+e.run+.001,u-.02,u+e.rise,e.z0,e.z1,l%2?14865338:14470064,"bens"),t.box("stone",h-.012,h+.05,u+e.rise-.03,u+e.rise+.002,e.z0,e.z1,11770488,"bens")}t.flat("pave",Wi.x0,Wi.x1,Wi.z0,Wi.z1,Wi.y),t.quad("pave",[cn.x0,1.5,cn.z1],[cn.x1,0,cn.z1],[cn.x1,0,cn.z0],[cn.x0,1.5,cn.z0],15787734);let c=15787215;t.box("wall",14,24,-.1,2.35,2.75,3.4,c),t.box("wall",14,24,-.1,2.35,-5.6,-4.75,c);for(let[l,h]of[[-3.75,-3.4],[1.4,1.75]])for(let[u,f,d,m]of[[10.2,.62,14,2.2],[24,2.2,36.2,.62]]){let x=[[u,0,h],[d,0,h],[d,m,h],[u,f,h]],g=x.map(p=>[p[0],p[1],l]);t.quad("wall",...x,c),t.quad("wall",g[1],g[0],g[3],g[2],c),t.quad("stone",x[3],x[2],g[2],g[3],14206630),t.quad("wall",g[0],x[0],x[3],g[3],c),t.quad("wall",x[1],g[1],g[2],x[2],c)}for(let l of[14,23.75])for(let[h,u]of[[-4.75,-3.4],[1.4,2.75]])t.box("wall",l,l+.25,-.1,2.35,h,u,c);t.box("stone",13.9,24.1,2.35,2.45,2.68,3.47,14206630,"b"),t.box("stone",13.9,24.1,2.35,2.45,-5.67,-4.68,14206630,"b");for(let[l,h]of[[Kn,Pe.x0],[Pe.x1,pi]]){t.box("stone",l,h,-2.6,.46,-5.95,-5.4,14272681);for(let u=l+.5;u<h;u+=2.5)t.geo("metal",new ke(.024,.03,.62,6),3752522,jt(u,.77,-5.68));for(let u of[.78,1.08])t.geo("metal",new ke(.022,.022,h-l,6).rotateZ(Math.PI/2),3752522,jt((l+h)/2,u,-5.68))}for(let l=Pe.x0;l<Pe.x1;l+=1)t.box("stone",l+.01,l+.99,-.6,.015,-5.62,-5.1,l&1?14272681:13482904,"bsew");{let u=Pe.x1-Pe.x0,f=38,d=new an(u+6,f,82,26).rotateX(-Math.PI/2),m=d.attributes.position,x=d.attributes.uv;for(let g=0;g<m.count;g++){let p=m.getX(g)+(Pe.x0+Pe.x1)/2,_=(m.getZ(g)+f/2)/f,v=-5.5-f*(1-_)**1.5;m.setXYZ(g,p,p<Pe.x0||p>Pe.x1?-3:Ht(Math.min(Pe.x1,Math.max(Pe.x0,p)),v)-(v>-5.7?.05:0),v),x.setXY(g,p,v)}d.computeVertexNormals(),t.geo("sand",d,16777215)}t.done(i.scene,i.m,{cell:120,cast:!1}),i.scene.add(i.town=new ve)}var tM=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return(e-Math.floor(e))*Math.PI*2},Rf=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=(l,h)=>{let u=tM(e+l,n+h);return Math.cos(u)*(s-l)+Math.sin(u)*(r-h)},a=s*s*s*(s*(s*6-15)+10),c=r*r*r*(r*(r*6-15)+10);return(o(0,0)*(1-a)+o(1,0)*a)*(1-c)+(o(0,1)*(1-a)+o(1,1)*a)*c},eM=(i,t,e=5)=>{let n=i+Rf(i*.7+9,t*.7)*.9,s=t+Rf(i*.7,t*.7+5)*.9,r=.5,o=1,a=0,c=1;for(let l=0;l<e;l++){let h=Rf(n*o+l*7.3,s*o-l*3.1)*1.5,u=1-Math.sqrt(h*h+.004);a+=u*u*r*c,c=.25+u*.75,r*=.47,o*=2.13}return a};function Cf(i,t,e,n,s,r,o,a,c,l,h=.22){let u=new an(n,s,o,a).rotateX(-Math.PI/2),f=u.attributes.position,d=u.attributes.uv,m=new Uint8Array(f.count*3),x=(v,y)=>{let M=Math.min(1,Math.max(0,(1-Math.abs(v))/y));return M*M*(3-2*M)};for(let v=0;v<f.count;v++){let y=f.getX(v),M=f.getZ(v),S=x(y/n*2,h)*x(M/s*2,h*1.6),E=(eM(y/150+c,M/150-c,6)*.85+.22)*S*r;f.setY(v,E-2.5),d.setXY(v,y+M*.35,E*1.7+M*.5)}u.computeVertexNormals();let g=u.attributes.normal,p=new Nt(l);for(let v=0;v<f.count;v++){let y=g.getY(v),M=f.getY(v)/r,S=.72+.34*y+.12*M;[p.r,p.g,p.b].forEach((E,C)=>{m[v*3+C]=255*Math.sqrt(Math.min(1,E*S))})}u.setAttribute("color",new Bt(m,3,!0));let _=new Zt(u,i.m.rock);return _.position.set(t,0,e),_.receiveShadow=!1,_.updateMatrix(),_.matrixAutoUpdate=!1,i.town.add(_),_}var Pf=[],nM={home:[16183524,14726788,"wood"],cafe:[15918800,15127474,"tile"],mart:[16052972,14999768,"tile"],fuelshop:[15790056,14605266,"tile"]};function Xm(i,t,e=18){let n=new ve,s=new Ai,r=t.h,[o,a,c]=nM[t.kind],{x0:l,x1:h,z0:u,z1:f}=t;s.flat(c,l,h,u,f,.012,a),s.quad("plain",[l,r,u],[h,r,u],[h,r,f],[l,r,f],16184042),s.quad("plain",[l,0,f],[l,0,u],[l,r,u],[l,r,f],o),s.quad("plain",[h,0,u],[h,0,f],[h,r,f],[h,r,u],o),s.quad("plain",[h,0,f],[l,0,f],[l,r,f],[h,r,f],t.kind==="home"?14206892:o);for(let y of t.walls||[])s.box("plain",l+y[0],l+y[1],0,r,u+y[2],u+y[3],o,"tb");for(let[y,M,S]of[[l,h,f-.02]])s.box("wood",y,M,0,.1,S,f,15788250,"bs");let d=[...t.doors.map(y=>[...y,0,2.35]),...t.wins.map(y=>[...y,t.kind==="home"?.8:.42,t.kind==="home"?2.3:2.55])].sort((y,M)=>y[0]-M[0]),m=u-.2,x=t.kind==="home"?15129803:t.kind==="cafe"?3104090:15921126,g=l-.2,p=(y,M,S,E)=>{M-y<.01||(s.box(t.kind==="cafe"?"wood":"stone",y,M,S,E,m,u,x,"s"),s.quad("plain",[y,S,u+.001],[M,S,u+.001],[M,E,u+.001],[y,E,u+.001],o))};for(let[y,M,S,E]of d)if(p(g,y,0,r+.3),S&&p(y,M,0,S),p(y,M,E,r+.3),g=M,S){s.quad("glass",[M,S,m+.1],[y,S,m+.1],[y,E,m+.1],[M,E,m+.1]);let C=Math.max(1,Math.round((M-y)/1.3));for(let b=0;b<=C;b++){let w=y+(M-y)*b/C;s.box("metal",w-.03,w+.03,S,E,m+.06,m+.14,2959910,"tb")}if(s.box("stone",y-.05,M+.05,S-.06,S,m-.06,u+.08,15260868),s.box("metal",y,M,E-.05,E,m+.06,m+.14,2959910),t.kind==="home")for(let[b,w]of[[y-.18,y+.32],[M-.32,M+.18]])for(let A=b;A<w;A+=.1)s.box("fabric",A,A+.075,.12,E+.25,u+.06+(Math.round(A*10)&1)*.03,u+.1+(Math.round(A*10)&1)*.03,15327180,"tb")}else s.box("metal",y,M,0,.015,m,u,9277328,"b");p(g,h+.2,0,r+.3),Dm(s,t);let _=Math.max(2,Math.round((h-l)/3)),v=Math.max(2,Math.round((f-u)/3));for(let y=0;y<_;y++)for(let M=0;M<v;M++){let S=l+(h-l)*(y+.5)/_,E=u+(f-u)*(M+.5)/v;t.kind==="cafe"?(s.cyl("metal",S,2.45,E,.008,.008,r-2.45,4,2236962),s.cyl("metal",S,2.25,E,.19,.05,.2,14,12092986),s.cyl("neon",S,2.22,E,.15,.15,.03,14,16767392)):t.kind==="home"?s.cyl("neon",S,r-.012,E,.08,.08,.012,14,16769720):s.box("neon",S-.6,S+.6,r-.04,r-.01,E-.09,E+.09,16777215,"t")}if(t.kind==="home"&&(s.box("wood",l+7.2,l+7.26,0,2.15,u+4.25,u+4.47,9067060),s.box("wood",l+8.24,l+8.3,0,2.15,u+4.25,u+4.47,9067060),s.box("wood",l+7.2,l+8.3,2.1,2.16,u+4.25,u+4.47,9067060),s.box("plain",l+7.2,l+8.3,2.16,r,u+4.3,u+4.42,o),If(s,l+.02,1.25,u+5.4,1),If(s,l+5.88,1.3,u+6.6,-1)),t.kind==="cafe"){s.quad("tile",[l+.01,0,f],[l+.01,0,u],[l+.01,1.1,u],[l+.01,1.1,f],4161404),s.box("wood",l,l+.05,1.1,1.16,u,f,5912608);for(let y of[2.4,5.2])If(s,l+.03,1.45,u+y,1)}s.done(n,i.m,{cast:!0});for(let[y,M]of t.doors){let S=t.kind==="home",E=new Ai;if(S){E.box("wood",0,M-y-.04,.01,2.32,-.03,.03,7029799);for(let[b,w,A]of[[.12,.2,1],[.12,1.15,2.15]])E.box("wood",b,M-y-.16,w,A,-.042,.042,5912608);E.cyl("metal",M-y-.12,1.02,-.07,.02,.02,.12,8,13214282);let C=new ve;E.done(C,i.m),C.position.set(y+.02,0,u-.1),n.add(C),Pf.push({x:(y+M)/2,z:u-.1,k:0,set:b=>{C.rotation.y=-b*1.75}})}else{let C=(M-y)/2,b=[0,1].map(w=>{let A=new Ai;A.quad("glass",[C,.06,0],[0,.06,0],[0,2.28,0],[C,2.28,0]),A.box("metal",0,.05,.02,2.32,-.025,.025,2959910),A.box("metal",C-.05,C,.02,2.32,-.025,.025,2959910),A.box("metal",0,C,.02,.1,-.025,.025,2959910),A.box("metal",0,C,2.26,2.32,-.025,.025,2959910);let I=new ve;return A.done(I,i.m),I.position.set(y+w*C,0,u-.06),n.add(I),I});Pf.push({x:(y+M)/2,z:u-.1,k:0,set:w=>{b[0].position.x=y-w*C*.94,b[1].position.x=y+C+w*C*.94}})}}return n.userData.at=[(l+h)/2,(u+f)/2],(i.rooms||=[]).push(n),i.scene.add(n),n}var If=(i,t,e,n,s)=>{let r=(o,a,c,l,h,u)=>i.quad("plain",...s>0?[[t+o,a,h],[t+o,a,l],[t+o,c,l],[t+o,c,h]]:[[t-o,a,l],[t-o,a,h],[t-o,c,h],[t-o,c,l]],u);r(.01,e,e+.8,n,n+1.2,2826520),r(.015,e+.05,e+.75,n+.05,n+1.15,15317386),r(.018,e+.05,e+.34,n+.05,n+1.15,3107448),r(.02,e+.3,e+.46,n+.15,n+.75,9071194),r(.022,e+.5,e+.62,n+.8,n+.93,16773328)};function Zm(i,t,e){for(let s of Pf){let r=9;for(let a of e)r=Math.min(r,Math.hypot(a.x-s.x,a.z-s.z));let o=r<2.1?1:0;(s.k!==o||!s.done)&&(s.k+=Math.sign(o-s.k)*Math.min(Math.abs(o-s.k),t*1.9),s.set(s.k*s.k*(3-2*s.k)),s.done=s.k===o)}let n=e[0];for(let s of i.rooms||[]){let r=s.userData.at;s.visible=Math.hypot(n.x-r[0],n.z-r[1])<75}}function*$m(i,t){i.m.sign.map=Lm(),i.m.sign.emissiveMap=i.m.sign.map,i.m.sign.needsUpdate=!0;let e=i.town,n=new Ai,s=(o,a)=>Math.abs((o.x0+o.x1)/2+10)-Math.abs((a.x0+a.x1)/2+10);for(let o of Cn.filter(a=>a.id==="home"))Xm(i,o),yield;{let o=[];for(let[a,c]of ba)Fm(n,a,c,c<8?1:-1),o.push([a,5.8,c+(c<8?.8:-.8),7]);for(let[a,c]of Ti)Nm(n,a,c);Ti.forEach(([a,c],l)=>l%3===0&&zm(n,a+1.7,c));for(let a of Cn)for(let c of[.3,.72])o.push([(a.x0+a.x1)/2+(a.kind==="home"?-2:0),2.5,a.z0+(a.z1-a.z0)*c,0,1]);for(let[a]of Je.pumps)o.push([a,5,26,8]);i.lamps(o)}for(let[o,a]of wa)n.box("stone",o-.62,o+.62,0,.12,a-.62,a+.62,13350802,"b"),n.box("plain",o-.5,o+.5,.12,.14,a-.5,a+.5,5126954,"b");n.done(e,i.m,{cell:110}),yield,e.add(Om(wa,i.m,t)),yield;{let[o,a]=Sm;n.at(jt(o+23,0,a-2.5)),n.box("wall",-24.2,-21.8,0,1.05,1.6,3.4,14995368,"b"),n.box("wood",-24.35,-21.65,1.05,1.13,1.45,3.5,5912608);for(let c of[-24.15,-21.91])for(let l of[1.65,3.28])n.box("wood",c,c+.08,1.1,2.5,l,l+.08,5912608,"bt");for(let c=0;c<6;c++){let l=-24.6+c*.533;n.quad("fabric",[l,2.62,3.6],[l+.533,2.62,3.6],[l+.533,2.4,1.2],[l,2.4,1.2],c%2?15260868:9187106)}n.box("glow",-23.1,-22.9,2.1,2.3,2.4,2.6),n.at(null);for(let c of[16.6,21.4])for(let l of[-4.45,2.45])n.cyl("wall",c,1.95,l,.16,.13,3.3,14,16050905);n.box("wall",16.3,21.7,5.2,5.5,-4.75,2.75,16050905);for(let c=0;c<9;c++)n.box("wood",16.05+c*.68,16.2+c*.68,5.02,5.2,-5.05,3.05,5912608);n.done(e,i.m),yield}for(let o of jr.filter(a=>a.kind!=="fuel").sort(s)){let a=jt(o.x0,0,Ee),c=Cn.find(u=>u.id===o.room),l=o.x1-o.x0,h=o.kind==="gate"?18:12;if(c){let u=c.h+.3;Af(n,o,a,l,h,u);let f=o.kind==="flats"?15920870:15326406;if(n.box("stone",o.x0,c.x0-.2,0,u,Ee,Ee+.3,f,"bst"),n.box("stone",c.x1+.2,o.x1,0,u,Ee,Ee+.3,f,"bst"),c.id==="cafe"){Ri(n,0,109,2.95,Ee-.14,4.6,.56);for(let d=0;d<14;d++)n.quad("fabric",[104+(d+1)*.43,2.45,Ee-1.5],[104+d*.43,2.45,Ee-1.5],[104+d*.43,2.88,Ee-.02],[104+(d+1)*.43,2.88,Ee-.02],d%2?2054738:15853784)}if(c.id==="mart"&&Ri(n,1,18.4,2.85,Ee-.14,5,.56),c.id==="home"){n.box("stone",-27.1,-25,2.55,2.7,Ee-.9,Ee,15920870,"s"),n.box("glow",-26.2,-25.9,2.5,2.55,Ee-.6,Ee-.3,0);for(let d of[-27.3,-24.9])n.at(jt(d,0,Ee-.4)),Ra.plant(n,{},d*7|0),n.at(null)}}else Af(n,o,a,l,h);n.done(e,i.m,{cell:0}),yield}for(let[o,a]of Sf){n.at(jt(o,0,a)),Ra.round(n);for(let[c,l]of[[-.78,Math.PI/2],[.78,-Math.PI/2]])n.at(jt(o+c,0,a,l)),Ra.chair(n);n.at(null),n.cyl("metal",o,.74,a,.02,.02,1.7,6,5917236),n.geo("fabric",new qo(1.35,.5,8,1,!0),15853784,jt(o,2.55,a))}n.done(e,i.m),yield;for(let o of Cn)o.id!=="home"&&(Xm(i,o),yield);iM(n),n.done(e,i.m),yield,Cf(i,10,150,470,176,t?74:70,t?150:96,t?56:36,3.1,10193015),yield,Cf(i,-40,1650,3600,500,300,t?190:110,22,8.4,9405570,.3),yield,Cf(i,420,-1500,1300,300,95,t?120:70,16,5.7,9275020,.7);{n.cyl("stone",27,36,118,5.6,4.7,18,22,14270102),n.cyl("stone",27,54,118,4.8,5.2,1.2,22,14270102);for(let h=0;h<14;h++){let u=h/14*qm;n.geo("stone",new Nn(1.1,1.3,.7),14270102,jt(27+Math.sin(u)*4.8,44+11.8,118+Math.cos(u)*4.8,u))}for(let h=0;h<6;h++){let u=h/6*qm+.4;n.geo("dark",new Nn(.5,1.2,.2),2762274,jt(27+Math.sin(u)*4.85,49,118+Math.cos(u)*4.85,u))}}let r=(o,a,c,l,h=1)=>{let u=new ke(1,.25,1.5,18,6).toNonIndexed(),f=u.attributes.position;for(let m=0;m<f.count;m++){let x=f.getX(m)*7,g=f.getY(m);f.setXYZ(m,x,g+(x/7)**2*(x>0?1.7:1.1),f.getZ(m)*1.8*(1-Math.abs(x/7)**3*.75))}if(u.computeVertexNormals(),n.geo("wood",u,9067060,jt(o,-.8,a,l,c)),n.at(jt(o,-.8,a,l,c)),n.box("wood",-6.2,-3.4,1.4,2.6,-.9,.9,7029543),n.box("plain",-6.3,-3.3,2.6,2.7,-1,1,15325628),n.at(null),n.geo("wood",new ke(.09,.13,10,7),8016432,jt(o,4*c,a,l,c)),!h)return;let d=new fs;d.moveTo(-4.5,0),d.quadraticCurveTo(1,1.2,4.6,1.2),d.quadraticCurveTo(2.4,5.4,.4,8.6),d.quadraticCurveTo(-2.4,4.4,-4.5,0),n.geo("fabric",new Ws(d,8),15325628,jt(o,1.7*c,a+.2,l,c))};r(-24,-46,1,.35),r(40,-78,1.15,-.5),r(4,-150,1.3,.2),r(-120,-60,1.1,2.4,0),r(-150,-34,.9,.1,0),r(-190,-95,1.2,.8),n.done(e,i.m),yield;{let o=new Zt(new an(2600,1500).rotateX(-Math.PI/2),new ue({color:10521196,roughness:1}));o.position.set(0,-.45,770),e.add(o)}}function iM(i){let t=Je,[e,n,s,r,o]=t.canopy,a=1010524;i.flat("stone",t.x0,t.x1,18,38,.004,12170152);for(let[c,l]of t.pumps)i.at(jt(c,0,l)),Um(i),i.at(null),i.cyl("stone",c,.16,l,.22,.22,o-.16,14,15921386);i.box("plain",e,n,o,o+.75,s,r,16184558),i.box("plain",e-.05,n+.05,o+.15,o+.55,s-.05,r+.05,a,"tb"),Ri(i,2,(e+n)/2,o+.12,s-.22,5,.5);for(let c=e+3;c<n;c+=4.5)for(let l of[23.4,28.6])i.box("neon",c-.7,c+.7,o-.02,o,l-.16,l+.16,16777215,"t");i.box("stone",t.x0-.3,t.x0,0,1.6,13,46,15326406,"b"),i.box("stone",t.x1,t.x1+.3,0,1.6,18,46,15326406,"b"),i.box("stone",t.x0,-243.2,0,1.6,38,38.4,15326406,"b"),i.box("stone",-234.8,t.x1,0,1.6,38,38.4,15326406,"b"),i.box("plain",-243.4,-234.6,3.5,4.2,37.8,45,16184558),i.box("plain",-243.45,-234.55,3.7,4,37.7,38,a),i.quad("wall",[-243.2,0,38],[-243.2,0,44.8],[-243.2,3.5,44.8],[-243.2,3.5,38],15921126),i.quad("wall",[-234.8,0,44.8],[-234.8,0,38],[-234.8,3.5,38],[-234.8,3.5,44.8],15921126),i.box("plain",-233,-231.4,0,6.4,18.6,19.1,a),i.box("plain",-232.9,-231.5,4.7,6.2,18.55,18.6,16184558),["M91","M95"].forEach((c,l)=>i.box("neon",-232.7,-231.7,3.9-l*.7,4.3-l*.7,18.55,18.6,[16767392,10551248][l])),i.box("paint",-247,-240,.008,.01,18.1,18.3,15131352,"b")}var Df={m:2600,iz:5400,ip:5e3,ir:1250,h:.74,R:.42,zf:1.7,zr:-1.36,tr:.86,k:6e4,c:4600,bar:21e3,rest:.11,power:32e4,max:11500,brake:27500,gears:[4.7,3,2.15,1.77,1.52,1.28,1,.85],final:3.4,top:52,hw:1.03,hl:2.7,lock:.62,mu:1.02},Lf=1/240,sh=class{constructor(t=Df){this.s=t,this.w=[[1,1],[-1,1],[1,0],[-1,0]].map(([e,n])=>({x:e*t.tr,z:n?t.zf:t.zr,f:n,c:t.rest,cv:0,g:0,load:0,spin:0,slip:0})),this.body={x:0,z:0,yaw:0,hw:t.hw,hl:t.hl},this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,yaw:n,u:0,v:0,r:0,y:Ht(t,e),vy:0,pitch:0,vp:0,roll:0,vr:0,steer:0,thr:0,brk:0,rear:0,gear:1,rpm:700,ax:0,ay:0,hit:0,acc:0,skid:0,hold:!0});for(let s of this.w)Object.assign(s,{c:this.s.rest,spin:0,slip:0,g:this.env(s)});this.y=this.w.reduce((s,r)=>s+r.g,0)/4,this.sync()}sync(){Object.assign(this.body,{x:this.x,z:this.z,yaw:this.yaw})}env(t){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),s=this.s.R,r=-9;for(let o=-.32;o<=.33;o+=.16){let a=this.x+n*t.x+e*(t.z+o),c=this.z-e*t.x+n*(t.z+o);r=Math.max(r,Ht(a,c)-(s-Math.sqrt(s*s-o*o)))}return r}update(t,e){for(this.acc+=Math.min(t,.1),this.hit=0;this.acc>=Lf;)this.acc-=Lf,this.step(Lf,e);this.sync()}step(t,e){let n=this.s,s=9.81,{u:r,v:o,r:a}=this,c=Math.abs(r),l=(U,W,$)=>U+(W-U)*(1-Math.exp(-t*$)),h=e.gas||0,u=e.brake||0;e.still&&(this.rear=0),this.rest0=u>.1&&!h&&c<.4?(this.rest0||0)+t:0,this.rest0>.45&&!this.rear&&!e.still&&(this.rear=1),h>.05&&this.rear&&r>-.6&&(this.rear=0),this.rear&&([h,u]=[u,r<-.3?h:0]),this.rear&&!h&&r>-.3&&e.gas&&(this.rear=0),this.thr=l(this.thr,h,h>this.thr?7:14),this.brk=l(this.brk,u,u>this.brk?16:24),this.hold=!h&&c<.35;let f=Math.min(n.lock,Math.atan((n.zf-n.zr)*7.6/Math.max(1,r*r))*1.12),d=Q(e.steer||0,-1,1)*f,m=(Math.abs(d)<Math.abs(this.steer)||d*this.steer<0?2.6:1.5)*(1-.45*Q(c/35,0,1));this.steer+=Q(d-this.steer,-m*t,m*t);let x=c/n.R*9.55*n.final,g=n.gears;if(this.rear)this.gear=1;else{let U=2100+3700*this.thr,W=1150+1500*this.thr;(this.shift=Math.max(0,(this.shift||0)-t))===0&&(this.gear<8&&x*g[this.gear-1]>U?(this.gear++,this.shift=.45):this.gear>1&&x*g[this.gear-1]<W&&(this.gear--,this.shift=.35))}this.rpm=l(this.rpm,Math.max(680+900*this.thr*Q(1-c/3,0,1),x*g[this.gear-1]),9);let p=this.shift>.3?.55:1,_=this.thr*Math.min(n.max,n.power/Math.max(4,c))*p*(this.rear?-.55:1);this.rear&&r<-7&&(_=0),c>n.top&&(_=0),h||(_-=Math.sign(r)*Math.min(1,c)*520),!h&&!u&&!this.hold&&r>-.1&&r<1.6&&!this.rear&&(_+=700);let v=[0,0,0,0],y=Math.cos(this.yaw),M=Math.sin(this.yaw),S=0,E=0,C=0,b=0,w=0,A=0,I=0;this.w.forEach((U,W)=>{U.g=this.env(U);let $=n.rest-(this.y+this.pitch*U.z+this.roll*U.x-U.g),et=Q(($-U.c)/t,-3,3);U.c=$,v[W]=$,U.cv=et,U.load=Math.max(0,n.k*$+n.c*et+($>.2?($-.2)*4e5:0)),$<-.09&&(U.load=0)});for(let U of[0,2]){let W=(this.w[U].c-this.w[U+1].c)*n.bar*(U?.7:1);this.w[U].load=Math.max(0,this.w[U].load+W),this.w[U+1].load=Math.max(0,this.w[U+1].load-W)}let F=(this.w[0].g+this.w[1].g-this.w[2].g-this.w[3].g)/2/(n.zf-n.zr),N=(this.w[0].g+this.w[2].g-this.w[1].g-this.w[3].g)/4/n.tr;for(let U of this.w){let W=U.f?this.steer:0,$=Math.cos(W),et=Math.sin(W),Ct=r-a*U.x,Qt=o+a*U.z,vt=Ct*$+Qt*et,pt=-Ct*et+Qt*$,Y=n.mu*(this.dry??1)*U.load*(1-.06*(U.load/6400-1)),J=e.hand&&!U.f,ot=_*(U.f?.4:.6)/2,Rt=this.brk*n.brake*(U.f?.31:.19)+(J?5200:0)+(this.hold?6e3:0);ot-=Q(vt*n.m/4/t*.5,-Rt,Rt)+vt*9;let mt=Y*(J&&Math.abs(vt)>2?.8:.95);ot=Q(ot,-mt,mt);let qt=Math.atan2(pt,Math.abs(vt)+.6),Fe=Math.sqrt(Math.max(.04,1-(ot/Math.max(1,Y))**2))*(J?.5:1),D=-Y*Fe*Math.sin(1.45*Math.atan(9.5*qt)),ce=Math.abs(pt)*n.m/4/t*.4;D=Q(D,-ce,ce),U.slip=Q((Math.abs(qt)-.13)*6,0,1)*Q(Math.hypot(vt,pt)/4,0,1)+(J?Q(Math.abs(vt)/8,0,1)*.8:0),U.load>500&&(I=Math.max(I,U.slip)),U.spin+=(J&&Math.abs(vt)>.5?0:vt/n.R)*t;let Vt=ot*$-D*et,Dt=ot*et+D*$;b+=Vt,w+=Dt,A+=U.z*Dt-U.x*Vt,S+=U.load,E+=U.load*U.z,C+=U.load*U.x}this.skid=I;let k=n.m*s;b-=.62*r*c+k*F*(this.hold&&Math.abs(F)<.25?0:1),w-=k*N*(c<.5?0:1);let O=b/n.m,G=w/n.m;if(this.ax=l(this.ax,O,12),this.ay=l(this.ay,G,12),this.u+=(O+a*o)*t,this.v+=(G-r*a)*t,this.r+=A/n.iz*t,this.hold&&!e.gas){let U=Math.exp(-t*14);this.u*=U,this.v*=U,this.r*=U}this.vy+=(S/n.m-s)*t,this.vp+=((E+b*n.h*.8)/n.ip-this.vp*1.2)*t,this.vr+=((C+w*n.h*.62)/n.ir-this.vr*1.5)*t,this.y+=this.vy*t,this.pitch=Q(this.pitch+this.vp*t,-.35,.35),this.roll=Q(this.roll+this.vr*t,-.25,.25),this.yaw=se(this.yaw+this.r*t),this.x+=(M*this.u+y*this.v)*t,this.z+=(y*this.u-M*this.v)*t,this.touch(t)}touch(){let t=this.s,e=t.hw;for(let n of[t.hl-e,0,e-t.hl]){let s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=this.x+s*n,a=this.z+r*n,[c,l]=dn(o,a,e,this.body),h=c-o,u=l-a,f=Math.hypot(h,u);if(f<1e-5)continue;h/=f,u/=f,f=Math.min(f,.25),this.x+=h*f,this.z+=u*f;let d=s*this.u+r*(this.v+this.r*n),m=r*this.u-s*(this.v+this.r*n),x=d*h+m*u;if(x>=0)continue;let g=h*r-u*s,p=h*s+u*r,_=n*g,v=-1.12*x/(1/t.m+_*_/t.iz);this.u+=v*p/t.m,this.v+=v*g/t.m,this.r+=v*_/t.iz,this.hit=Math.max(this.hit,-x);let y=1-Math.min(.3,-x*.02);this.u*=y}}get kmh(){return Math.abs(this.u)*3.6}};var lr=[.935,0,1.105],In={c:[.45,1.295,.624],r:.182,tilt:.4153};function Km(i,t){let e=[];for(let n of i.head.parts){let s=n.v,r=i.i16(s,3),o=i.i8(s,3),a=i.i8(s,5),c=i.raw(n.i*2),l=new Float32Array(s*3),h=new Int8Array(s*3),u=new Float32Array(s*3),f=new Uint8Array(s*2),d=s>65535?new Uint32Array(n.i):new Uint16Array(n.i);for(let g=0;g<s;g++){for(let p=0;p<3;p++){l[g*3+p]=n.lo[p]+(r[g*3+p]&65535)/65535*(n.hi[p]-n.lo[p]),h[g*3+p]=o[g*3+p];let _=(a[g*5+p]&255)/255;u[g*3+p]=_*_}f[g*2]=a[g*5+3],f[g*2+1]=a[g*5+4]}for(let g=0,p=0;g<n.i;g++){let _=c[g]|c[n.i+g]<<8;d[g]=p-_,_||p++}let m=new de;if(m.setAttribute("position",new Bt(l,3)),m.setAttribute("normal",new Bt(h,3,!0)),m.setAttribute("color",new Bt(u,3)),m.setAttribute("rm",new Bt(f,2,!0)),n.k>=6){let g=new Float32Array(s*2);for(let p=0;p<s;p++)g[p*2]=u[p*3],g[p*2+1]=u[p*3+1];m.setAttribute("uv",new Bt(g,2))}m.setIndex(new Bt(d,1));let x=new Zt(m,t[n.k]);x.castShadow=n.k<2,x.receiveShadow=n.k!==2,n.k===2&&(x.renderOrder=3),x.userData.g=n.g,x.userData.k=n.k,e.push(x)}return e}function sM(i,t){let e=o=>(o.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm; varying vec2 vRm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRm = rm;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRm;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRm.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vRm.y;")},o.customProgramCacheKey=()=>"rm",o),n=new ue({vertexColors:!0,roughness:.18}),s=n.userData.on={value:new ee(0,.25,0,0)};return n.onBeforeCompile=o=>{o.uniforms.on=s,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm; varying float vK, vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK = rm.y; vS = position.x;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vK, vS; uniform vec4 on;`).replace("#include <emissivemap_fragment>","if ( vK < .4 ) totalEmissiveRadiance = vec3( 1., .95, .86 ) * on.x * 7.; else if ( vK < .8 ) totalEmissiveRadiance = vec3( 1., .03, .02 ) * on.y * 4.; else totalEmissiveRadiance = vec3( 1., .36, .02 ) * ( vS > 0. ? on.z : on.w ) * 5.;")},{0:t?new na({color:i,metalness:.55,roughness:.38,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.35}):new ue({color:i,metalness:.5,roughness:.22,envMapIntensity:1.35}),1:e(new ue({vertexColors:!0})),2:new ue({color:725268,transparent:!0,opacity:.4,roughness:.03,metalness:.1,envMapIntensity:1.6,depthWrite:!1}),3:n}}var rh=class{constructor(t,e=1055276){this.tier=t,this.root=new ve,this.frame=new ve,this.root.add(this.frame),this.mats=sM(e,t),this.open=0,this.wheels=[],this.shown=-1}async far(){this.low=this.build(Km(await fi("assets/suv-far.bin"),this.mats),1)}async near(){let t=this.dial=document.createElement("canvas");t.width=512,t.height=160;let e=this.dialT=new bi(t);e.colorSpace=ze;let n=document.createElement("canvas");n.width=512,n.height=128,this.mapC=n;let s=this.mapT=new bi(n);s.colorSpace=ze;let r=a=>new on({map:a,color:13421772});this.mats[6]=r(e),this.mats[7]=r(s);let o=await fi("assets/suv.bin");this.high=this.build(Km(o,this.mats),0),this.low&&(this.frame.remove(this.low.body),this.low.wheels.forEach(a=>this.frame.remove(a))),this.instruments({kmh:0,gear:"P",rpm:700},9)}build(t,e){let n={body:new ve,door:new ve,steer:new ve,wheels:[]};n.door.position.set(...lr),n.steer.position.set(...In.c),n.body.add(n.door,n.steer);let s=new wt().makeTranslation(-In.c[0],-In.c[1],-In.c[2]);for(let r of t){let o=r.userData.g;if(o==="door")r.geometry.translate(-lr[0],-lr[1],-lr[2]),n.door.add(r);else if(o==="steer")r.geometry.applyMatrix4(s),n.steer.add(r);else if(o==="wheel"){r.geometry.translate(-.86,-.42,-1.7);for(let[a,c]of[[.86,1.7],[-.86,1.7],[.86,-1.36],[-.86,-1.36]]){let l=new ve,h=new ve,u=new Zt(r.geometry,r.material);u.castShadow=!0,u.receiveShadow=!0,a<0&&(u.rotation.y=Math.PI),h.add(u),l.add(h),l.position.set(a,.42,c),l.userData={s:h,x:a,z:c},this.frame.add(l),n.wheels.push(l)}}else n.body.add(r)}return this.frame.add(n.body),this.high||(this.parts=n),e||(this.parts=n),n}setDoor(t){this.open=t,this.parts&&(this.parts.door.rotation.y=-t)}update(t){this.root.position.set(t.x,0,t.z),this.root.rotation.y=t.yaw;let e=this.parts;if(!e)return;let n=e.body;n.position.y=t.y,n.rotation.set(-t.pitch,0,t.roll),n.updateMatrix(),e.wheels.forEach((r,o)=>{let a=t.w[o];r.position.y=Math.min(a.g+.42+Math.max(0,-a.c-.09),t.y+.6),r.rotation.y=o<2?t.steer:0,r.userData.s.rotation.x=a.spin}),e.steer&&(e.steer.rotation.set(-In.tilt*0,0,0),e.steer.quaternion.setFromAxisAngle(rM,-t.steer*8.2));let s=this.mats[3].userData.on.value;s.y=t.brk>.05||t.lights===0?t.brk>.05?1:0:.28,s.x=t.lights||0,this.inst=(this.inst||0)+1}instruments(t,e){let n=Math.round(t.kmh);if(!this.dial||!e&&n===this.shown&&t.gear===this.gearShown)return;this.shown=n,this.gearShown=t.gear;let s=this.dial.getContext("2d"),r=512,o=160;if(s.setTransform(1,0,0,1,0,0),s.fillStyle="#04070c",s.fillRect(0,0,r,o),s.textAlign="center",s.fillStyle="#eef4ff",s.font="700 74px system-ui,sans-serif",s.fillText(n,r/2,92),s.font="600 20px system-ui,sans-serif",s.fillStyle="#8fa3bd",s.fillText("km/h",r/2,118),s.lineWidth=9,s.strokeStyle="#1b2738",s.beginPath(),s.arc(r/2,84,74,2.5,6.92),s.stroke(),s.strokeStyle=n>120?"#ff6b4a":"#59c7ff",s.beginPath(),s.arc(r/2,84,74,2.5,2.5+4.42*Math.min(1,n/200)),s.stroke(),s.fillStyle="#eef4ff",s.font="700 40px system-ui,sans-serif",s.fillText(t.gear,420,96),s.font="600 24px system-ui,sans-serif",s.fillStyle="#8fa3bd",s.fillText(t.clock||"17:42",92,82),s.fillText(t.fuel||"",92,114),this.dialT.needsUpdate=!0,e){let a=this.mapC.getContext("2d");a.setTransform(1,0,0,1,0,0),a.fillStyle="#08101a",a.fillRect(0,0,512,128),a.fillStyle="#dfe8f5",a.font="600 24px system-ui,sans-serif",a.fillText("Muttrah Corniche",24,48),a.fillStyle="#8fa3bd",a.font="500 19px system-ui,sans-serif",a.fillText("31\xB0",24,88),this.mapT.needsUpdate=!0}}},rM=new L(0,-Math.sin(In.tilt),Math.cos(In.tilt)).normalize();var Ia=[1,0,0],Uf=[0,1,0],Pa=[0,0,1],Pn=(i,t,e)=>i+(t-i)*e,no=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],mi=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Da=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},oM=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],jm=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],aM=(i,t)=>{let e=Da(i),n=Da(mi(t,e,-jm(t,e))),s=oM(e,n),r=[e[0],n[0],s[0],e[1],n[1],s[1],e[2],n[2],s[2]],o=r[0]+r[4]+r[8],a;if(o>0){let c=Math.sqrt(o+1)*2;a=[(r[7]-r[5])/c,(r[2]-r[6])/c,(r[3]-r[1])/c,c/4]}else if(r[0]>r[4]&&r[0]>r[8]){let c=Math.sqrt(1+r[0]-r[4]-r[8])*2;a=[c/4,(r[1]+r[3])/c,(r[2]+r[6])/c,(r[7]-r[5])/c]}else if(r[4]>r[8]){let c=Math.sqrt(1+r[4]-r[0]-r[8])*2;a=[(r[1]+r[3])/c,c/4,(r[5]+r[7])/c,(r[2]-r[6])/c]}else{let c=Math.sqrt(1+r[8]-r[0]-r[4])*2;a=[(r[2]+r[6])/c,(r[5]+r[7])/c,c/4,(r[3]-r[1])/c]}return a},Ff="px py pz yaw pitch roll bend side twist hy hp Lx Ly Lz La Lp Rx Ry Rz Ra Rp lx ly lz lw ld lfx lfy lfz lnx lny lnz rx ry rz rw rd rfx rfy rfz rnx rny rnz door grip".split(" "),Pt=Object.fromEntries(Ff.map((i,t)=>[i,t])),Ye=(i,t)=>{let e=i.slice();for(let n in t)e[Pt[n]]=t[n];return e},Ki=(i,t)=>i[Pt[t]],oh=class{constructor(t){this.mv=t;let e=this.n=t.n,n=t.clips.idle;Object.assign(this,{B:t.B,par:t.par,off:t.off,ix:t.ix,legs:t.legs,speed:0,yaw:0}),this.base=new Float32Array(e*4),this.pel=[0,0,0],t.sample(n,0,this.base,this.pel),this.from=this.base.slice(),this.w0=1,this.wq=[],this.wp=[],this.lq=this.B.map(()=>[0,0,0,1]);let s=t.rig,r=[];s.bones.forEach((o,a)=>{r[a]=s.par[a]<0?s.rot[a]:Yt(r[s.par[a]],s.rot[a])}),this.rest=Object.fromEntries(["LFoot","RFoot"].map(o=>[o,r[s.bones.indexOf(o)]])),this.toe=Object.fromEntries(["LToe0","RToe0"].map(o=>[o,s.rot[s.bones.indexOf(o)]])),this.arms=["L","R"].map((o,a)=>({s:o,up:this.ix[o+"UpperArm"],fo:this.ix[o+"Forearm"],ha:this.ix[o+"Hand"],l1:Math.hypot(...this.off[this.ix[o+"Forearm"]]),l2:Math.hypot(...this.off[this.ix[o+"Hand"]]),side:a?-1:1}))}stand(t,e,n,s){this.q=this.base;let r=new Array(Ff.length).fill(0),o=Xi(s);this.fk([t,e+this.pel[1],n],o,{});let a=me(o,this.pel);r[0]=t+a[0],r[1]=e+a[1],r[2]=n+a[2],r[3]=s,this.fk(r.slice(0,3),o,{});for(let[c,l,h]of[["L",this.legs[0],1],["R",this.legs[1],-1]]){let u=this.wp[l.ft];r[Pt[c+"x"]]=u[0],r[Pt[c+"y"]]=e+.102,r[Pt[c+"z"]]=u[2],r[Pt[c+"a"]]=s+h*.1}return r[Pt.lfz]=r[Pt.rfz]=1,r[Pt.lnx]=-1,r[Pt.rnx]=1,r}grab(t){let e=this.mv,n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=h=>{let u=h[0]-t.x,f=h[2]-t.z;return[u*s-f*n,h[1]-t.y,u*n+f*s]},o=Math.atan2(Math.sin(e.yaw-t.yaw),Math.cos(e.yaw-t.yaw)),a=r(e.wp[0]),c=this.stand(0,0,0,o);[c[0],c[1],c[2]]=a;for(let[h,u]of[["L",e.legs[0]],["R",e.legs[1]]]){let f=r(e.wp[u.ft]);c[Pt[h+"x"]]=f[0],c[Pt[h+"y"]]=f[1],c[Pt[h+"z"]]=f[2]}this.from=Float32Array.from(e.lq.flat());let l=di(Xi(e.yaw));return this.from.set(Yt(l,e.wq[0]),0),this.w0=0,c}play(t,e){this.keys=t,this.t=0,this.done=e;let n=t.length;this.tan=t.map((s,r)=>{if(!r||r===n-1)return new Array(Ff.length).fill(0);let o=t[r-1],a=t[r+1],c=s.t-o.t,l=a.t-s.t;return s.p.map((h,u)=>{let f=(h-o.p[u])/c,d=(a.p[u]-h)/l;if(f*d<=0)return 0;let m=(f*l+d*c)/(c+l),x=3*Math.min(Math.abs(f),Math.abs(d));return Q(m,-x,x)})})}at(t){let e=this.keys,n=e.length;if(t>=e[n-1].t)return e[n-1].p;let s=0;for(;t>e[s+1].t;)s++;let r=e[s],o=e[s+1],a=o.t-r.t,c=(t-r.t)/a,l=c*c,h=l*c,u=this.tan[s],f=this.tan[s+1];return r.p.map((d,m)=>d*(2*h-3*l+1)+u[m]*a*(h-2*l+c)+o.p[m]*(3*l-2*h)+f[m]*a*(h-l))}update(t,e=1){if(!this.keys)return;this.t+=t*e;let n=this.at(this.t);if(this.solve(n,t),this.t>=this.keys[this.keys.length-1].t&&this.done){let s=this.done;this.done=null,s()}return n}fk(t,e,n){for(let s=0;s<this.n;s++){let r=this.par[s],o=s*4,a=[this.q[o],this.q[o+1],this.q[o+2],this.q[o+3]],c;if(r<0)c=Yt(e,a),this.wp[s]=t.slice();else{c=Yt(this.wq[r],a);let h=me(this.wq[r],this.off[s]);this.wp[s]=mi(this.wp[r],h)}let l=n[s];l&&(c=Yt(Yt(e,Yt(l,di(e))),c)),this.wq[s]=c}}solve(t,e=1/60){let n=d=>t[Pt[d]];if(this.pose=t,this.w0=Math.min(1,this.w0+e/.45),this.q=this.base,this.w0<1){let d=this.mix||(this.mix=new Float32Array(this.n*4)),m=An(this.w0);for(let x=0;x<this.n;x++)Kr(d,x*4,this.from,x*4,this.base,x*4,m);this.q=d}let s=this.ix,r={},o=(d,m,x)=>{if(Math.abs(x)<1e-5)return;let g=s[d],p=Yi(m,x);r[g]=r[g]?Yt(p,r[g]):p},a=n("bend"),c=n("side"),l=n("twist"),h=Math.sin(this.br=(this.br||0)+e*1.6)*.012;for(let[d,m]of[["Spine1",.42],["Spine2",.58]])o(d,Uf,l*m),o(d,Pa,-c*m),o(d,Ia,a*m-(d==="Spine2"?h:0));o("Neck",Ia,n("hp")*.45-a*.35),o("Head",Ia,n("hp")*.55-a*.3+h*.5),o("Neck",Uf,n("hy")*.4-l*.3),o("Head",Uf,n("hy")*.6-l*.4),o("Neck",Pa,c*.4),o("Head",Pa,c*.4);let u=Yt(Xi(n("yaw")),Yt(Yi(Ia,n("pitch")),Yi(Pa,-n("roll"))));this.fk(t.slice(0,3),u,r);for(let[d,m,x]of[["L",this.legs[0],"LFoot"],["R",this.legs[1],"RFoot"]]){let g=Yt(Yt(Xi(n(d+"a")),Yi(Ia,n(d+"p"))),this.rest[x]);this.limb(m.th,m.ca,m.ft,m.l1,m.l2,[n(d+"x"),n(d+"y"),n(d+"z")],mi(me(u,[d==="L"?.16:-.16,.25,1]),me(Xi(n(d+"a")),[0,0,.6]))),this.wq[m.ft]=g,this.wq[m.to]=Yt(g,Yt(this.toe[d+"Toe0"],Yi(Pa,0))),this.wp[m.to]=mi(this.wp[m.ft],me(g,this.off[m.to]))}let f=Xi(-n("door"));this.arms.forEach((d,m)=>{let x=m?"r":"l",g=Q(n(x+"w"),0,1);if(g<.003)return;let p=Q(n(x+"d"),0,1),_=[n(x+"x"),n(x+"y"),n(x+"z")],v=[n(x+"fx"),n(x+"fy"),n(x+"fz")],y=[n(x+"nx"),n(x+"ny"),n(x+"nz")],M=mi(me(f,no(_,lr)),lr),S=me(f,v),E=me(f,y),C=_.map((G,U)=>Pn(G,M[U],p)),b=Da(v.map((G,U)=>Pn(G,S[U],p))),w=Da(y.map((G,U)=>Pn(G,E[U],p))),A=mi(mi(C,b,-.088),w,-.026),I=this.wp[d.ha].slice(),F=this.wq[d.ha],N=this.wp[d.up],k=I.map((G,U)=>Pn(G,A[U],g));this.limb(d.up,d.fo,d.ha,d.l1,d.l2,k,me(u,[d.side*.55,-1,-.35]));let O=[0,0,0,1];Kr(O,0,this.wq[d.ha],0,aM(b,w),0,An(g)),this.wq[d.ha]=O});for(let d=0;d<this.n;d++)this.lq[d]=this.par[d]<0?this.wq[d]:Yt(di(this.wq[this.par[d]]),this.wq[d]);this.yaw=n("yaw"),this.grip=n("grip"),this.x=t[0],this.z=t[2]}limb(t,e,n,s,r,o,a){let c=this.wp[t],l=this.wp[e],h=this.wp[n],u=no(o,c),f=Math.hypot(...u),d=(s+r)*.995;this.miss=Math.max(this.miss||0,f-d),f>d&&(u=u.map(S=>S*d/f),f=d);let m=u.map(S=>S/f),x=Da(mi(a,m,-jm(a,m))),g=(s*s-r*r+f*f)/(2*f),p=Math.sqrt(Math.max(0,s*s-g*g)),_=mi(mi(c,m,g),x,p),v=mi(c,u),y=ys(no(l,c),no(_,c)),M=ys(me(y,no(h,l)),no(v,_));this.wq[t]=Yt(y,this.wq[t]),this.wq[e]=Yt(M,Yt(y,this.wq[e])),this.wq[n]=Yt(M,Yt(y,this.wq[n])),this.wp[e]=_,this.wp[n]=v}},Jm=i=>{let t=Math.sin(i),e=Math.cos(i),n=In.r,s=e*n;return[In.c[0]-t*n,In.c[1]+s*Math.cos(In.tilt),In.c[2]+s*Math.sin(In.tilt)]},ah=.712;function lh(i,t){let e=Q(t.steer*8.2,-1.05,1.05),n=Jm(-1.42-e),s=Jm(1.42-e),r=Q(t.ay*-.012,-.1,.1),o=Q(-t.ax*.009,-.05,.06),a=Math.max(t.gas,t.brake),c=t.t||0;return Ye(i.stand(0,0,0,0),{px:.45,py:.985,pz:.235,yaw:0,pitch:-.3,roll:0,bend:.1+o,side:r*.5,twist:0,hy:Q(t.steer*.9,-.5,.5)+Math.sin(c*.37)*.05,hp:.13+o*.4,Lx:.6,Ly:ah+.03,Lz:.9,La:.12,Lp:-.28,Rx:.37-0+(t.brake>.05?.05:0),Ry:ah+.035,Rz:.885+a*.02,Ra:-.04,Rp:-.42+a*.2,lx:n[0],ly:n[1],lz:n[2],lw:1,lfx:-.1,lfy:.45,lfz:.9,lnx:-.75,lny:-.1,lnz:.3,rx:s[0],ry:s[1],rz:s[2],rw:1,rfx:.1,rfy:.45,rfz:.9,rnx:.75,rny:-.1,rnz:.3,grip:2})}var La=1.12;function Nf(i,t,e){let n={lfx:-.5,lfy:.1,lfz:.6,lnx:-.7,lny:0,lnz:-.6},s=i.stand(1.52,e,-.2,-.75),r=i.stand(1.5,e,-.16,-.45),o=Math.hypot(t[0]-s[0],t[2]-s[2]),a=Math.max(.45,o/1.1),c=[{t:0,p:t}];if(o>.12){let p=t.map((y,M)=>(y+s[M])/2);p[Pt.Lx]=Pn(t[Pt.Lx],s[Pt.Lx],.92),p[Pt.Lz]=Pn(t[Pt.Lz],s[Pt.Lz],.92),p[Pt.Ly]=s[Pt.Ly]+.03,p[Pt.Rx]=Pn(t[Pt.Rx],s[Pt.Rx],.08),p[Pt.Rz]=Pn(t[Pt.Rz],s[Pt.Rz],.08);let _=t.map((y,M)=>Pn(y,s[M],.3));_[Pt.Lx]=Pn(t[Pt.Lx],s[Pt.Lx],.5),_[Pt.Lz]=Pn(t[Pt.Lz],s[Pt.Lz],.5),_[Pt.Ly]=s[Pt.Ly]+.09,_[Pt.Rx]=t[Pt.Rx],_[Pt.Ry]=t[Pt.Ry],_[Pt.Rz]=t[Pt.Rz],c.push({t:a*.28,p:_},{t:a*.55,p});let v=s.slice();v[Pt.Ry]+=.09,v[Pt.Rx]=Pn(p[Pt.Rx],s[Pt.Rx],.6),v[Pt.Rz]=Pn(p[Pt.Rz],s[Pt.Rz],.6);for(let y of["px","py","pz","yaw"])v[Pt[y]]=Pn(p[Pt[y]],s[Pt[y]],.6);c.push({t:a*.8,p:v})}let l={lx:1.035,ly:1.165,lz:.1,ld:1,...n},h=(p,_,v)=>c.push({t:a+p,p:Ye(_,v)});h(0,s,{...l,lw:.15,hy:-.2,hp:.3}),h(.38,s,{...l,lw:1,bend:.1,hy:-.3,hp:.35,grip:1.4}),h(.62,s,{...l,lw:1,door:.1,bend:.08,hp:.3,grip:2}),h(1.1,r,{...l,lw:1,door:.72,twist:.1,hp:.2,grip:1.6});let u={lx:.92,ly:1.24,lz:.32,ld:1,lfx:0,lfy:-.2,lfz:1,lnx:.6,lny:-.8,lnz:0},f=i.stand(1.26,e,.16,-.12),d={px:1.16,py:.955,pz:.16,yaw:-.1};h(1.55,f,{...u,lw:.9,door:La,px:1.36,pz:.06,Lx:1.38,Lz:.1,Rx:1.18,Ry:e+.2,Rz:.12,Rp:.3,hy:-.2,hp:.2,rx:.6,ry:1.36,rz:.56,rw:.3,rfz:.9,rfy:.3,rnx:0,rny:-1,grip:1.2}),h(2,f,{...u,lw:.8,door:La,...d,roll:.08,Lx:1.3,Lz:.16,Rx:.93,Ry:.87,Rz:.48,Rp:.15,Ra:-.1,bend:.18,side:-.06,hp:.22,rx:.6,ry:1.38,rz:.6,rw:.9,rfz:.9,rfy:.3,rnx:.4,rny:-.9,grip:1.5}),h(2.4,f,{...u,lw:.55,door:La,px:.93,py:1.035,pz:.2,yaw:-.02,pitch:-.02,roll:.1,Lx:1.27,Ly:e+.135,Lz:.19,Lp:.28,Rx:.55,Ry:.8,Rz:.7,Rp:0,bend:.46,side:-.16,hp:.3,rx:.58,ry:1.36,rz:.66,rw:1,rfz:.9,rfy:.4,rnx:.6,rny:-.6,grip:1.8});let m=lh(i,{steer:0,gas:0,brake:0,ax:0,ay:0}),x={rx:Ki(m,"rx"),ry:Ki(m,"ry"),rz:Ki(m,"rz"),rfx:Ki(m,"rfx"),rfy:Ki(m,"rfy"),rfz:Ki(m,"rfz"),rnx:Ki(m,"rnx"),rny:Ki(m,"rny"),rnz:Ki(m,"rnz"),rw:1};h(2.85,f,{...u,lw:.1,door:La,px:.6,py:1.005,pz:.225,yaw:.16,pitch:-.12,Lx:1.16,Ly:.55,Lz:.38,Lp:.35,La:.15,Rx:.38,Ry:ah+.03,Rz:.86,Rp:-.2,bend:.4,side:-.1,hp:.22,...x,grip:1.8});let g={lx:.775,ly:1.02,lz:.44,ld:1,lfx:-.1,lfy:.1,lfz:1,lnx:.9,lny:-.3,lnz:0};return h(3.25,m,{...g,lw:.15,door:La-.05,px:.47,pitch:-.22,yaw:.05,Lx:.88,Ly:.86,Lz:.62,Lp:.1,bend:.22,side:.05,hy:.5,grip:1.6}),h(3.62,m,{...g,lw:.7,door:.8,Lx:.64,Ly:ah+.06,Lz:.84,Lp:-.1,side:.16,twist:.16,hy:.5,hp:.2,grip:1.6}),h(4.05,m,{...g,lw:1,door:.16,side:.06,twist:.06,hy:.3,grip:2}),h(4.28,m,{...g,lw:1,door:0,hy:.1}),h(4.75,m,{}),c}function Qm(i,t){let e=i.stand(1.52,t,-.2,-.75),n=Nf(i,e,t),s=n[n.length-1].t,r=lh(i,{steer:0,gas:0,brake:0,ax:0,ay:0});return n.map(o=>({t:s-o.t,p:o.p})).reverse().filter((o,a,c)=>!a||o.t>c[a-1].t+.01)}var e0=(i,t,e,n)=>{let[s,r]=dn(i,t,e,n);return Math.hypot(s-i,r-t)<.012};function t0(i,t,e,n,s=.25,r){let o=Math.ceil(Math.hypot(e-i,n-t)/.12),a=Ht(i,t);for(let c=1;c<=o;c++){let l=i+(e-i)*c/o,h=t+(n-t)*c/o,u=Ht(l,h);if(Math.abs(u-a)>.3||!e0(l,h,s,r))return!1;a=u}return!0}function n0(i,t,e,n,{r:s=.25,reach:r=5,step:o=.2,self:a}={}){if(t0(i,t,e,n,s,a))return[[e,n]];let c=Math.min(i,e)-r,l=Math.min(t,n)-r,h=Math.ceil((Math.abs(i-e)+r*2)/o),u=Math.ceil((Math.abs(t-n)+r*2)/o);if(h*u>9e4)return null;let f=(N,k)=>Math.round((k-l)/o)*h+Math.round((N-c)/o),d=N=>c+N%h*o,m=N=>l+Math.floor(N/h)*o,x=f(i,t),g=f(e,n),p=new Float32Array(h*u).fill(1e9),_=new Int32Array(h*u).fill(-1),v=new Int8Array(h*u),y=new Uint8Array(h*u),M=[],S=(N,k)=>{let O=M.push([N,k])-1;for(;O;){let G=O-1>>1;if(M[G][0]<=N)break;M[O]=M[G],O=G}M[O]=[N,k]},E=()=>{let N=M[0],k=M.pop();if(M.length){let O=0;for(;;){let G=O*2+1;if(G>=M.length||(G+1<M.length&&M[G+1][0]<M[G][0]&&G++,M[G][0]>=k[0]))break;M[O]=M[G],O=G}M[O]=k}return N};for(p[x]=0,v[x]=v[g]=1,S(0,x);M.length;){let[,N]=E();if(y[N])continue;if(y[N]=1,N===g)break;let k=N%h,O=Math.floor(N/h);for(let G=-1;G<2;G++)for(let U=-1;U<2;U++){if(!U&&!G)continue;let W=k+U,$=O+G;if(W<0||$<0||W>=h||$>=u)continue;let et=$*h+W;if(y[et]||(v[et]||(v[et]=e0(d(et),m(et),s,a)?1:-1),v[et]<0))continue;let Ct=p[N]+(U&&G?1.414:1);Ct<p[et]&&(p[et]=Ct,_[et]=N,S(Ct+Math.hypot(W-g%h,$-Math.floor(g/h)),et))}}if(!y[g])return null;let C=[[e,n]],b=_[g];for(;b>=0&&b!==x;)C.unshift([d(b),m(b)]),b=_[b];let w=[],A=i,I=t,F=0;for(;F<C.length;){let N=F;for(let k=C.length-1;k>F;k--)if(t0(A,I,...C[k],s,a)){N=k;break}w.push(C[N]),[A,I]=C[N],F=N+1}return w}var i0=(i,t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw),r=t-i.x,o=e-i.z;return[r*s-o*n,r*n+o*s]},Ss=(i,t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);return[i.x+t*s+e*n,i.z-t*n+e*s]},Ji=[1.52,-.2,-.75],s0=new tn(0,0,0,"YXZ"),ch=class{constructor(t,e){this.mover=t,this.hero=e,this.act=new oh(t),this.mode="foot",this.ride=null,this.want=0,this.on={}}get x(){return this.mode==="foot"?this.mover.x:this.mode==="use"?this.use.at3[0]:this.ride?this.ride.drive.x:this.act.x}get z(){return this.mode==="foot"?this.mover.z:this.mode==="use"?this.use.at3[1]:this.ride?this.ride.drive.z:this.act.z}get y(){return this.mode==="use"?this.use.f.y:this.mode==="foot"?this.mover.y:this.ride?this.ride.drive.y:this.mover.y}get yaw(){return this.mode==="use"?this.use.f.yaw:this.mode==="foot"?this.mover.yaw:this.ride?this.ride.drive.yaw:this.mover.yaw}get speed(){return this.mode==="foot"?this.mover.speed:this.ride?Math.abs(this.ride.drive.u):0}near(t){if(this.mode!=="foot")return null;let e=null,n=3.4;for(let s of t){if(!s.ready||s.drive.kmh>2)continue;let[r,o]=i0(s.drive,this.mover.x,this.mover.z),a=Math.hypot(Math.max(0,Math.abs(r)-1),Math.max(0,Math.abs(o)-2.7));a<n&&(n=a,e=s)}return e}approach(t){this.ride2=t,this.mode="foot",this.auto={r:t,t:0,path:this.route(t)}}route(t){let[e,n]=i0(t.drive,this.mover.x,this.mover.z),s=[],r=1.62,o=3.25;if(e<1.25){let a=n>0?1:-1;Math.abs(n)<2.7&&s.push([-r,a*o]),s.push([r,a*o])}else Math.abs(n)>2.9&&e<1.5&&s.push([r,Math.sign(n)*o]);return s.push([Ji[0]+.06,Ji[1]]),s}walkTo(t,e,n,s,r=1.35){let o=n0(this.mover.x,this.mover.z,t,e,{r:.24});return o?(this.auto={go:s,t:0,path:o,yaw:n,pace:r,far:o.reduce((a,c,l)=>a+Math.hypot(c[0]-(l?o[l-1][0]:this.mover.x),c[1]-(l?o[l-1][1]:this.mover.z)),0)},!0):!1}cancel(){this.auto=null}steer(t,e){let n=this.auto;if(!n)return e;if(e.mag)return this.auto=null,e;if(n.t+=t,n.go)return this.stroll(n,e);if(n.t>14||n.r.drive.kmh>3)return this.auto=null,e;let s=this.mover,r=n.r.drive,[o,a]=Ss(r,...n.path[0]),c=o-s.x,l=a-s.z,h=Math.hypot(c,l);if(n.path.length>1?h<.45:h<.32)if(n.path.length>1)n.path.shift();else return this.auto=null,this.enter(n.r),{mag:0,look:e.look};return{mag:1,dir:Math.atan2(c,l),pace:n.path.length>1&&h>2?2.2:1.25,look:e.look}}stroll(t,e){let n=this.mover,[s,r]=t.path[0],o=s-n.x,a=r-n.z,c=Math.hypot(o,a),l=t.path.length===1;return t.t>4+t.far*1.6?(this.auto=null,this.on.lost?.(),{mag:0,look:e.look}):c<(l?.16:.3)||l&&c<.34&&t.near!==void 0&&c>t.near?(l?(this.auto=null,t.go()):(t.path.shift(),t.near=void 0),{mag:l?0:1,dir:Math.atan2(o,a),pace:t.pace,look:e.look}):(l&&(t.near=c),{mag:1,dir:Math.atan2(o,a),pace:l&&c<.7?.9:t.pace>2&&c<2&&l?1.35:t.pace,look:e.look})}frame(t){let e=t.drive;return{x:e.x,y:e.y,z:e.z,yaw:e.yaw}}enter(t){this.mode="enter",this.ride=t;let e=t.drive,n=this.frame(t),[s,r]=Ss(e,Ji[0],Ji[1]),o=Ht(s,r)-e.y,a=this.act.grab(n);this.act.play(Nf(this.act,a,o),()=>{this.mode="drive",t.car.setDoor(0),this.on.drive?.(t)}),this.on.enter?.(t),this.thunk=0}room(t){let[e,n]=Ss(t.drive,1.6,-.1),[s,r]=dn(e,n,.28,t.drive.body);return Math.hypot(s-e,r-n)<.22}exit(){let t=this.ride;if(this.mode!=="drive"||!t)return!1;if(t.drive.kmh>1.5)return this.stopping=!0,!0;if(this.stopping=!1,!this.room(t))return this.on.blocked?.(),!1;let e=t.drive,[n,s]=Ss(e,Ji[0],Ji[1]),r=Ht(n,s)-e.y;return this.mode="exit",this.on.exit?.(t),this.act.play(Qm(this.act,r),()=>{let[o,a]=Ss(e,Ji[0],Ji[1]);this.root(null),this.mover.reset(o,a,se(e.yaw+Ji[2])),this.mode="foot",this.ride=null,t.car.setDoor(0),this.on.foot?.(t)}),!0}root(t,e=1){let n=this.hero.root;if(!t){n.position.set(0,0,0),n.rotation.set(0,0,0);return}let s=t.drive;n.position.set(s.x,s.y,s.z),s0.set(-s.pitch*e,s.yaw,s.roll*e),n.quaternion.setFromEuler(s0)}update(t,e,n){let s=this.hero,r=this.act;if(this.mode==="foot"){let c=this.steer(t,e),l=Math.max(1,Math.ceil(t/.021));for(let h=0;h<l&&this.mode==="foot";h++)this.mover.update(t/l,c);if(this.mode==="foot"){s.pose(this.use?this.use.carry(this.mover):this.mover,this.motion,t);return}}if(this.mode==="use"){this.use.update(t),this.mode==="foot"&&(this.mover.update(t,{mag:0,look:this.mover.yaw}),s.pose(this.mover,this.motion,t));return}let o=this.ride,a=o.drive;if(this.mode==="enter"||this.mode==="exit"){let c=r.update(t);if(this.mode==="foot"){this.mover.update(t,{mag:0,look:this.mover.yaw}),s.pose(this.mover,this.motion,t);return}let l=c?c[c.length-2]:0,h=o.car.open;o.car.setDoor(Math.max(0,l)),h<.02&&l>=.02&&this.on.latch?.(1),h>.03&&l<=.03&&this.on.latch?.(0);let u=Q((1.3-c[0])/.8,0,1);this.root(o,u),this.seat=u}else{this.seat=1;let c=Math.max(0,n.gas||0),l=n.brake||0;r.solve(lh(r,{steer:a.steer,gas:a.thr,brake:a.brk,ax:a.ax,ay:a.ay,t:this.clock=(this.clock||0)+t}),t),this.root(o),this.stopping&&a.kmh<1&&this.exit()}s.pose(r,this.motion,t)}};var gn=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-n*e)),hh=class{constructor(t,e){Object.assign(this,{camera:t,yaw:Math.PI/2,pitch:.13,dist:e||3.7,carDist:6.6,d:3.7,idle:9,tx:0,ty:1.3,tz:0,vy:0,vp:0,drag:!1,k:0,inside:0,lookY:0,lookP:0,view:0,side:.3})}snap(t){this.tx=t.x,this.tz=t.z,this.ty=t.y+1.28,this.hit=void 0}orbit(t,e,n){let s=2.6/Math.min(700,n+260);if(this.inside){this.lookY=Q(this.lookY-t*s,-2.2,2.2),this.lookP=Q(this.lookP-e*s*.75,-.7,.6),this.idle=0;return}this.vy=-t*s,this.vp=e*s*.75,this.yaw+=this.vy,this.pitch=Q(this.pitch+this.vp,-.32,1.15),this.idle=0}zoom(t,e){e?this.carDist=Q(this.carDist*t,4.4,13):this.dist=Q(this.dist*t,1.15,7)}update(t,e,n=0){let s=this.camera,r=e.ride&&e.mode!=="foot"?e.ride.drive:null,o=e.mode==="drive";if(n&&(this.yaw+=n*t*1.9,this.idle=0),this.idle+=t,this.inside=o&&this.view?1:0,e.hero.mats[1].visible=e.hero.mats[2].visible=!this.inside,this.inside){!this.drag&&this.idle>1.4&&(this.lookY=gn(this.lookY,0,3,t),this.lookP=gn(this.lookP,0,3,t));let A=e.hero.root,I=A.quaternion.toArray(),F=[.45+Q(-r.ay*.003,-.03,.03),1.545,.19-Q(r.ax*.003,-.02,.03)],N=me(I,F),k=this.lookY+Q(r.steer*.5,-.25,.25),O=this.lookP-.07,G=me(I,[Math.sin(k)*Math.cos(O),Math.sin(O),Math.cos(k)*Math.cos(O)]),U=me(I,[0,1,0]);s.up.set(U[0]*.7,1,U[2]*.7).normalize(),s.position.set(A.position.x+N[0],A.position.y+N[1],A.position.z+N[2]),s.lookAt(s.position.x+G[0],s.position.y+G[1],s.position.z+G[2]),this.fov(s.aspect<1?74:60,t,1),this.yaw=r.yaw,this.pitch=.16,this.hit=void 0,this.tx=r.x,this.tz=r.z,this.ty=r.y+1.35;return}s.up.set(0,1,0);let a=this.k=gn(this.k,o?1:0,o?1.6:2.4,t),c=r?Math.abs(r.u):e.speed;if(this.drag||(this.vy*=Math.exp(-t*9),this.idle>0&&this.idle<.6&&(this.yaw+=this.vy*t*14)),!this.drag&&this.idle>(o?.9:1.6)){if(o){let A=r.u<-1.2?Math.PI:0,I=se(r.yaw+A+Q(Math.atan2(r.v,Math.max(3,c)),-.4,.4)-this.yaw);this.yaw+=I*(1-Math.exp(-t*Q(c*.35,.25,3.6))),this.pitch=gn(this.pitch,.15,.9*Q(c/4,0,1),t)}else if(e.mode==="foot"&&e.mover.mode==="move"){let A=se(e.mover.yaw-this.yaw);Math.abs(A)<2.2&&(this.yaw+=A*(1-Math.exp(-t*.9*Q(e.mover.speed/3,.3,1.2))))}}r&&!o&&!this.drag&&this.idle>.8&&(this.yaw+=se(r.yaw-.95-this.yaw)*(1-Math.exp(-t*1.9)),this.pitch=gn(this.pitch,.13,1.5,t));let l,h,u;if(o){let A=Math.sin(r.yaw),I=Math.cos(r.yaw);l=r.x+A*.1,h=r.z+I*.1,u=r.y+1.42}else if(r){let A=e.act.pose,I=Math.sin(r.yaw),F=Math.cos(r.yaw),N=A?A[0]:1.4,k=A?A[2]:0;l=r.x+N*F+k*I,h=r.z-N*I+k*F,u=r.y+1.25}else e.mode==="use"?(l=e.x,h=e.z,u=e.y+(e.use.s?.do==="sleep"?.8:1.02+.26*(1-Math.min(1,e.use.t/1.5))*(e.use.phase==="in")),e.use.s?.do!=="sit"&&e.use.s?.do!=="sleep"&&(u=e.y+1.28)):(l=e.mover.x,h=e.mover.z,u=e.mover.y+1.28);if(o){let A=30-18*(1-a);this.tx=gn(this.tx,l,A,t),this.tz=gn(this.tz,h,A,t),this.ty=gn(this.ty,u,8,t)}else this.tx=gn(this.tx,l,14,t),this.tz=gn(this.tz,h,14,t),this.ty=gn(this.ty,u,6,t);let f=this.dist*(1-a)+this.carDist*a,d=Q((f-1.15)/2,0,1),m=f+(o?Q(c*.045,0,1.8):Q(c-2.8,0,3)*.16)+(r&&!o?.7:0);this.d=gn(this.d,e.mode==="use"?Math.min(m,2.6):m,e.mode==="use"?2:5,t);let x=Math.sin(this.yaw),g=Math.cos(this.yaw),p=Math.cos(this.pitch),_=Math.sin(this.pitch),v=this.side*d*(1-a),y=this.tx-g*v,M=this.tz+x*v,S=this.ty+(1-d)*.25,E=this.d,C=Math.ceil(this.d/.3);for(let A=1;A<=C;A++){let I=this.d*A/C;if(Em(y-x*p*I,S+_*I,M-g*p*I)){E=Math.max(.7,this.d*(A-1)/C);break}}this.hit=this.hit===void 0?E:E<this.hit?gn(this.hit,E,18,t):gn(this.hit,E,4,t),E=Math.min(this.hit,this.d);let b=y-x*p*E,w=M-g*p*E;s.position.set(b,Math.max(S+_*E,Ht(b,w)+.14),w),s.lookAt(y,S,M),this.fov((s.aspect<1?54:44)+a*(8+Q(c*.22,0,9)),t)}fov(t,e,n){let s=this.camera;s.fov=n?t:gn(s.fov,t,5,e),s.updateProjectionMatrix()}};var Jn=22,zf=Jn*3,BS=new Float32Array(16);function a0(i,t){let e={};for(let[n,s]of Object.entries(i.head.clips)){let r=Jn*4+3,o=i.i16(s.n,r),a=new Float32Array(s.n*Jn*4),c=new Float32Array(s.n*3);for(let l=0;l<s.n;l++){for(let h=0;h<Jn*4;h++)a[l*Jn*4+h]=o[l*r+h]/32767;for(let h=0;h<3;h++)c[l*3+h]=o[l*r+Jn*4+h]/1e4}e[n]={n:s.n,dur:s.dur,stride:s.stride||0,q:a,p:c}}if(t)for(let n of["jog","walk"]){let s=t.clips[n];s&&(e[n==="jog"?"jog":"hWalk"]={n:s.n,dur:(s.n-1)/30,stride:s.stride,q:s.q,p:s.pel})}return e}function lM(i,t){let e=i.i16(t.v,3),n=i.i8(t.v,3),s=i.i16(t.v,2),r=i.i8(t.v,4),o=i.i8(t.v,4),a=i.i8(t.v,1),c=i.i16(t.i0,1),l=i.i16(t.i1,1),h=new Float32Array(t.v*3);for(let f=0;f<t.v*3;f++)h[f]=t.lo[f%3]+(e[f]&65535)/65535*(t.hi[f%3]-t.lo[f%3]);let u={position:new Bt(h,3),normal:new Bt(Int8Array.from(n,f=>f<<24>>24),3,!0),uv:new Bt(Uint16Array.from(s,f=>f&65535),2,!0),si:new Bt(Uint8Array.from(r),4),sw:new Bt(Uint8Array.from(o,f=>f&255),4,!0),cloth:new Bt(Uint8Array.from(a,f=>f&255),1,!0)};return[c,l].map(f=>{let d=new Zs;for(let[m,x]of Object.entries(u))d.setAttribute(m,x);return d.setIndex(new Bt(Uint16Array.from(f,m=>m&65535),1)),d.instanceCount=0,d})}var r0=`#include <common>
uniform highp sampler2D bones; attribute vec4 si; attribute vec4 sw; attribute float row;
mat4 bone( float i ) { int x = int( i ) * 3, y = int( row ); vec4 a = texelFetch( bones, ivec2( x, y ), 0 ), b = texelFetch( bones, ivec2( x + 1, y ), 0 ), c = texelFetch( bones, ivec2( x + 2, y ), 0 ); return mat4( a.x, b.x, c.x, 0., a.y, b.y, c.y, 0., a.z, b.z, c.z, 0., a.w, b.w, c.w, 1. ); }`,o0="mat4 sk = bone( si.x ) * sw.x + bone( si.y ) * sw.y + bone( si.z ) * sw.z + bone( si.w ) * sw.w;",uh=class{constructor(t,e,n,s,r,o){let a=e.head;this.par=a.par,this.pos=a.pos,this.clips=n,this.max=r,this.free=Array.from({length:r},(d,m)=>r-1-m),this.people=[],this.near=o?15:8,this.frame=0,this.inv=a.rest.map(d=>{let m=new wt().compose(new L(d[4],d[5],d[6]),new ye(d[0],d[1],d[2],d[3]).normalize(),new L(1,1,1)).invert();return Float32Array.from(m.elements)}),this.data=new Float32Array(zf*r*4);let c=this.tex=new Hs(this.data,zf,r,fn,Sn);c.needsUpdate=!0,this.world=Array.from({length:r},()=>new Float32Array(Jn*7)),this.lq=new Float32Array(Jn*4);let l={value:c},h=this.mat=new ue({map:s,roughness:.86,metalness:0,alphaTest:.4,side:Ie});h.onBeforeCompile=d=>{d.uniforms.bones=l,d.vertexShader=d.vertexShader.replace("#include <common>",r0+"attribute float cloth; attribute vec3 dye; varying vec3 vDye;").replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${o0} objectNormal = mat3( sk ) * objectNormal; vDye = mix( vec3( 1. ), dye, cloth );`).replace("#include <begin_vertex>","vec3 transformed = ( sk * vec4( position, 1. ) ).xyz;"),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDye;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= vDye;`)},h.customProgramCacheKey=()=>"crowd";let u=new ds({depthPacking:Hr,map:s,alphaTest:.4,side:Ie});u.onBeforeCompile=d=>{d.uniforms.bones=l,d.vertexShader=d.vertexShader.replace("#include <common>",r0).replace("#include <begin_vertex>",`${o0} vec3 transformed = ( sk * vec4( position, 1. ) ).xyz;`)},u.customProgramCacheKey=()=>"crowdD",this.types=a.cast.map(d=>({name:d.name,male:d.male,lod:lM(e,d).map((m,x)=>{let g=new Mi(new Float32Array(r),1).setUsage(Vr),p=new Mi(new Float32Array(r*3),3).setUsage(Vr);m.setAttribute("row",g),m.setAttribute("dye",p);let _=new Zt(m,h);return _.customDepthMaterial=u,_.frustumCulled=!1,_.castShadow=!0,_.receiveShadow=!x,_.visible=!1,_.matrixAutoUpdate=!1,t.add(_),{g:m,row:g,dye:p,o:_,n:0}})}));let f=(d,m,x)=>{let g=new wn(d,new ue({color:m,roughness:x}),r);return g.frustumCulled=!1,g.count=0,t.add(g),g};this.props={phone:f(new Nn(.072,.15,.009),1382170,.25),cup:f(new ke(.04,.03,.1,10),15986662,.5)},this.fr=new Wn,this.pv=new wt,this.ball=new Ve(new L,1.15),this.mm=new wt}add(t){return this.free.length?(t.row=this.free.pop(),t.t=Math.random(),t.clip||=t.male===!1?"fStand":"mStand",t.fade=1,t.rate=1,t.scale||=1,this.people.push(t),t):null}remove(t){let e=this.people.indexOf(t);e>=0&&(this.people.splice(e,1),this.free.push(t.row))}play(t,e,n=.3,s){t.clip!==e&&(t.was=t.clip,t.wasT=t.t,t.wasRate=t.rate,t.fade=0,t.fadeT=n,t.clip=e,t.t=s===void 0?this.clips[e].stride&&this.clips[t.was].stride?t.t:Math.random():s)}update(t,e){this.frame++,this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let n=e.position;for(let o of this.types)for(let a of o.lod)a.n=0;let s=0,r=0;for(let o of this.people){let a=this.clips[o.clip];if(o.t+=t*o.rate/a.dur,o.t-=Math.floor(o.t),o.fade<1){o.fade=Math.min(1,o.fade+t/o.fadeT);let d=this.clips[o.was];o.wasT+=t*o.wasRate/d.dur,o.wasT-=Math.floor(o.wasT)}let c=Math.hypot(o.x-n.x,o.z-n.z);if(o.far=c,this.ball.center.set(o.x,o.y+.9,o.z),!this.fr.intersectsSphere(this.ball)&&c>9||c>190){o.seen=0;continue}(!o.seen||c<26||(this.frame+o.row)%(c<60?2:4)===0)&&this.pose(o),o.seen=1;let h=this.types[o.type],u=h.lod[c<this.near?0:1],f=u.n++;u.row.array[f]=o.row,u.dye.array.set(o.dye,f*3),c<30&&(o.hold==="phone"?this.grip(this.props.phone,s++,o):o.hold==="cup"&&this.grip(this.props.cup,r++,o))}for(let o of this.types)for(let a of o.lod)a.o.visible=a.n>0,a.g.instanceCount=a.n,a.n&&(a.row.needsUpdate=a.dye.needsUpdate=!0);this.props.phone.count=s,this.props.cup.count=r,this.props.phone.instanceMatrix.needsUpdate=this.props.cup.instanceMatrix.needsUpdate=!0,this.tex.needsUpdate=!0}grip(t,e,n){let s=this.world[n.row],r=(n.left?9:13)*7,o=this.mm.compose(hM.set(s[r+4],s[r+5],s[r+6]),uM.set(s[r],s[r+1],s[r+2],s[r+3]),fM);t.setMatrixAt(e,o.multiply(t===this.props.phone?dM:pM))}sample(t,e,n,s,r){let o=e*(t.n-1),a=Math.floor(o),c=Math.min(t.n-1,a+1),l=o-a,h=t.q,u=a*Jn*4,f=c*Jn*4;for(let d=0;d<Jn*4;d+=4){let m=h[u+d]*h[f+d]+h[u+d+1]*h[f+d+1]+h[u+d+2]*h[f+d+2]+h[u+d+3]*h[f+d+3]<0?-l:l,x=1-l,g=h[u+d]*x+h[f+d]*m,p=h[u+d+1]*x+h[f+d+1]*m,_=h[u+d+2]*x+h[f+d+2]*m,v=h[u+d+3]*x+h[f+d+3]*m;if(r){let M=g*n[d]+p*n[d+1]+_*n[d+2]+v*n[d+3]<0?-r:r,S=1-r;g=g*S+n[d]*M,p=p*S+n[d+1]*M,_=_*S+n[d+2]*M,v=v*S+n[d+3]*M}let y=1/Math.sqrt(g*g+p*p+_*_+v*v);n[d]=g*y,n[d+1]=p*y,n[d+2]=_*y,n[d+3]=v*y}for(let d=0;d<3;d++){let m=t.p[a*3+d]*(1-l)+t.p[c*3+d]*l;s[d]=r?s[d]*r+m*(1-r):m}}pose(t){let e=this.lq,n=cM;if(t.fade<1){this.sample(this.clips[t.was],t.wasT,e,n,0);let u=t.fade;this.sample(this.clips[t.clip],t.t,e,n,1-u*u*(3-2*u))}else this.sample(this.clips[t.clip],t.t,e,n,0);if(t.look){let u=Math.sin(t.look*.3),f=Math.cos(t.look*.3);for(let d of[4,5])mM(e,d*4,u,f)}let s=this.world[t.row],r=Math.sin(t.yaw/2),o=Math.cos(t.yaw/2),a=t.scale,c=Math.sin(t.yaw),l=Math.cos(t.yaw),h=this.data;for(let u=0;u<Jn;u++){let f=u*7,d=u*4,m,x,g,p,_,v,y;if(u){let vt=this.par[u]*7;m=s[vt],x=s[vt+1],g=s[vt+2],p=s[vt+3];let pt=this.pos[u],Y=pt[0]*a,J=pt[1]*a,ot=pt[2]*a,Rt=2*(x*ot-g*J),mt=2*(g*Y-m*ot),qt=2*(m*J-x*Y);_=s[vt+4]+Y+p*Rt+x*qt-g*mt,v=s[vt+5]+J+p*mt+g*Rt-m*qt,y=s[vt+6]+ot+p*qt+m*mt-x*Rt}else{m=0,x=r,g=0,p=o;let vt=n[0]*a,pt=n[2]*a;_=t.x+vt*l+pt*c,v=t.y+n[1]*a+(t.lift||0),y=t.z-vt*c+pt*l}let M=e[d],S=e[d+1],E=e[d+2],C=e[d+3],b=p*M+m*C+x*E-g*S,w=p*S-m*E+x*C+g*M,A=p*E+m*S-x*M+g*C,I=p*C-m*M-x*S-g*E;s[f]=b,s[f+1]=w,s[f+2]=A,s[f+3]=I,s[f+4]=_,s[f+5]=v,s[f+6]=y;let F=(1-2*(w*w+A*A))*a,N=2*(b*w+A*I)*a,k=2*(b*A-w*I)*a,O=2*(b*w-A*I)*a,G=(1-2*(b*b+A*A))*a,U=2*(w*A+b*I)*a,W=2*(b*A+w*I)*a,$=2*(w*A-b*I)*a,et=(1-2*(b*b+w*w))*a,Ct=this.inv[u],Qt=(t.row*zf+u*3)*4;for(let vt=0;vt<4;vt++){let pt=Ct[vt*4],Y=Ct[vt*4+1],J=Ct[vt*4+2],ot=vt===3?1:0;h[Qt+vt]=F*pt+O*Y+W*J+_*ot,h[Qt+4+vt]=N*pt+G*Y+$*J+v*ot,h[Qt+8+vt]=k*pt+U*Y+et*J+y*ot}}}},cM=[0,0,0],hM=new L,uM=new ye,fM=new L(1,1,1),dM=new wt().makeTranslation(.09,-.03,0),pM=new wt().makeTranslation(.09,-.04,0);function mM(i,t,e,n){let s=i[t],r=i[t+1],o=i[t+2],a=i[t+3];i[t]=a*e+s*n,i[t+1]=r*n+o*e,i[t+2]=o*n-r*e,i[t+3]=a*n-s*e}var l0=`#include <common>
attribute float kind; attribute vec4 at; attribute vec4 mv; attribute vec3 col; attribute vec4 lit; uniform vec4 axle; varying vec3 vCol; varying vec4 vLit; varying float vKind; varying float vSide;
void rig( inout vec3 p, inout vec3 n ) {
  if ( kind > 3.5 && kind < 4.5 ) { vec3 c = vec3( sign( p.x ) * axle.z, axle.w, p.z > 0. ? axle.x : axle.y ); float s = sin( mv.z ), k = cos( mv.z ); mat3 r = mat3( 1., 0., 0., 0., k, s, 0., -s, k ); if ( p.z > 0. ) { s = sin( mv.w ); k = cos( mv.w ); r = mat3( k, 0., -s, 0., 1., 0., s, 0., k ) * r; } p = r * ( p - c ) + c; n = r * n; }
  else { float s = sin( mv.x ), k = cos( mv.x ), t = sin( mv.y ), q = cos( mv.y ); mat3 r = mat3( q, t, 0., -t, q, 0., 0., 0., 1. ) * mat3( 1., 0., 0., 0., k, s, 0., -s, k ); p = r * ( p - vec3( 0., .4, 0. ) ) + vec3( 0., .4, 0. ); n = r * n; }
  float s = sin( at.w ), k = cos( at.w ); mat3 y = mat3( k, 0., -s, 0., 1., 0., s, 0., k ); p = y * p + at.xyz; n = y * n; }`,fh=class{constructor(t,e,n,s,r){this.near=r?34:18,this.cars=[],this.fr=new Wn,this.pv=new wt,this.ball=new Ve(new L,3.4),this.types=e.head.types.map(h=>{let u=e.i16(h.v,3),f=e.i8(h.v,3),d=e.i16(h.v,2),m=e.i8(h.v,1),x=e.i16(h.i0,1),g=e.i16(h.i1,1),p=new Float32Array(h.v*3);for(let E=0;E<h.v*3;E++)p[E]=h.lo[E%3]+(u[E]&65535)/65535*(h.hi[E%3]-h.lo[E%3]);let _={position:new Bt(p,3),normal:new Bt(Int8Array.from(f,E=>E<<24>>24),3,!0),uv:new Bt(Uint16Array.from(d,E=>E&65535),2,!0),kind:new Bt(Uint8Array.from(m),1)},v={value:new ee(h.zf,h.zr,h.wx,h.rad)},y=new ue({map:n,roughness:.3,metalness:0});y.onBeforeCompile=E=>{E.uniforms.axle=v,E.vertexShader=E.vertexShader.replace("#include <common>",l0).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal, transformed = position; vSide = position.x; rig( transformed, objectNormal ); vCol = col; vLit = lit; vKind = kind;").replace("#include <begin_vertex>",""),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCol; varying vec4 vLit; varying float vKind; varying float vSide; float paint = 0.;`).replace("#include <map_fragment>","vec4 tx = texture2D( map, vMapUv ); float kd = floor( vKind + .5 ); paint = kd < .5 ? 1. - tx.a : 0.; diffuseColor.rgb = tx.rgb * mix( vec3( 1. ), vCol, paint ); if ( kd == 1. ) diffuseColor.rgb = vec3( .012, .016, .018 ); if ( kd == 4. ) diffuseColor.rgb = max( diffuseColor.rgb, vec3( .012 ) );").replace("#include <roughnessmap_fragment>","float roughnessFactor = kd == 1. ? .06 : kd < .5 ? mix( .7, .26, paint ) : kd == 4. ? .62 : .3;").replace("#include <emissivemap_fragment>","float turn = vSide > 0. ? vLit.z : vLit.w; if ( kd == 2. ) totalEmissiveRadiance += ( tx.rgb + .12 ) * vec3( 1., .93, .8 ) * vLit.x * 2.2 + vec3( 1., .42, .04 ) * turn * step( .55, abs( vSide ) ) * 1.6; if ( kd == 3. ) totalEmissiveRadiance += ( tx.rgb + vec3( .10, .004, 0. ) ) * vec3( 1., .05, .03 ) * ( vLit.y * 1.9 + vLit.x * .45 ) + vec3( 1., .36, .02 ) * turn * 1.1; if ( kd == 6. ) totalEmissiveRadiance += vec3( 1., .36, .02 ) * turn * 1.6;")},y.customProgramCacheKey=()=>"fleet";let M=new ds({depthPacking:Hr});M.onBeforeCompile=E=>{E.uniforms.axle=v,E.vertexShader=E.vertexShader.replace("#include <common>",l0).replace("#include <begin_vertex>","vec3 transformed = position, nn = normal; rig( transformed, nn );")},M.customProgramCacheKey=()=>"fleetD";let S=[x,g].map((E,C)=>{let b=new Zs;for(let[I,F]of Object.entries(_))b.setAttribute(I,F);b.setIndex(new Bt(Uint16Array.from(E,I=>I&65535),1)),b.instanceCount=0;let w={};for(let[I,F]of[["at",4],["mv",4],["col",3],["lit",4]])b.setAttribute(I,w[I]=new Mi(new Float32Array(s*F),F).setUsage(Vr));let A=new Zt(b,y);return A.customDepthMaterial=M,A.frustumCulled=!1,A.castShadow=!0,A.receiveShadow=!0,A.matrixAutoUpdate=!1,A.visible=!1,t.add(A),{g:b,o:A,A:w,n:0}});return{...h,len:h.hi[2]-h.lo[2],hw:Math.min(h.hi[0],h.wx+.14),lod:S}});let o=new an(1,1).rotateX(-Math.PI/2),a=document.createElement("canvas");a.width=32,a.height=64;let c=a.getContext("2d"),l=c.createImageData(32,64);for(let h=0;h<64;h++)for(let u=0;u<32;u++){let f=Math.max(0,Math.abs(u-15.5)/15.5-.62)/.38,d=Math.max(0,Math.abs(h-31.5)/31.5-.78)/.22;l.data[(h*32+u)*4+3]=200*Math.max(0,1-Math.hypot(f,d))**1.4}c.putImageData(l,0,0),this.slab=new wn(o,new on({map:new bi(a),transparent:!0,depthWrite:!1,color:0}),s),this.slab.frustumCulled=!1,this.slab.count=0,this.slab.renderOrder=1,t.add(this.slab)}type(t){return this.types.findIndex(e=>e.name===t)}draw(t,e){this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let n=e.position;for(let r of this.types)for(let o of r.lod)o.n=0;let s=0;for(let r of t){let o=Math.hypot(r.x-n.x,r.z-n.z),a=this.types[r.type];if(this.ball.center.set(r.x,r.y+.8,r.z),this.ball.radius=a.len/2+.8,r.seen=this.fr.intersectsSphere(this.ball),!r.seen&&o>16||o>520)continue;let c=a.lod[o<this.near?0:1],l=c.n++,h=c.A;h.at.setXYZW(l,r.x,r.y,r.z,r.yaw),h.mv.setXYZW(l,r.pitch||0,r.roll||0,r.spin||0,r.steer||0),h.col.array.set(r.col,l*3),h.lit.array.set(r.lit,l*4),o<120&&(c0.compose(gM.set(r.x,r.y+.03,r.z),xM.setFromAxisAngle(_M,r.yaw),yM.set(a.hw*2.5,1,a.len*1.12)),this.slab.setMatrixAt(s++,c0))}for(let r of this.types)for(let o of r.lod)if(o.o.visible=o.n>0,o.g.instanceCount=o.n,o.n)for(let a of Object.values(o.A))a.needsUpdate=!0;this.slab.count=s,this.slab.instanceMatrix.needsUpdate=!0}},c0=new wt,gM=new L,xM=new ye,yM=new L,_M=new L(0,1,0);var vM=1.75,MM=2,ji=Math.hypot,Ua=(i,t)=>{let e=ji(t[0]-i[0],t[1]-i[1])||1;return[(t[0]-i[0])/e,(t[1]-i[1])/e]};function dh(i,t,e=0,n=0){let s=i.map((h,u)=>{let f=i[u-1]||h,d=i[u+1]||h,m=u?Ua(f,h):Ua(h,d),x=u<i.length-1?Ua(h,d):m,g=-(m[1]+x[1]),p=m[0]+x[0],_=ji(g,p)||1;g/=_,p/=_;let v=Math.max(.6,g*-m[1]+p*m[0]);return[h[0]+g*t/v,h[1]+p*t/v]}),r=[0];for(let h=1;h<s.length;h++)r.push(r[h-1]+ji(s[h][0]-s[h-1][0],s[h][1]-s[h-1][1]));let o=r[r.length-1]-e-n,a=Math.max(2,Math.round(o/MM)+1),c=[],l=0;for(let h=0;h<a;h++){let u=e+o*h/(a-1);for(;l<r.length-2&&r[l+1]<u;)l++;let f=(u-r[l])/(r[l+1]-r[l]||1);c.push([s[l][0]+(s[l+1][0]-s[l][0])*f,s[l][1]+(s[l+1][1]-s[l][1])*f])}return bM(c,o)}var bM=(i,t)=>({p:i,len:t,step:t/(i.length-1)});function Es(i,t,e){let n=Math.max(0,Math.min(i.p.length-1.0001,t/i.step)),s=Math.floor(n),r=n-s,o=i.p[s],a=i.p[s+1];return e[0]=o[0]+(a[0]-o[0])*r,e[1]=o[1]+(a[1]-o[1])*r,e}var ph=(i,t)=>{let e=Math.max(0,Math.min(i.p.length-2,Math.floor(t/i.step))),n=i.p[e],s=i.p[e+1];return Math.atan2(s[0]-n[0],s[1]-n[1])};function wM(i,t,e,n){let s=ji(e[0]-i[0],e[1]-i[1]),r=s*.42,o=[],a=14,c=[i[0]+t[0]*r,i[1]+t[1]*r],l=[e[0]-n[0]*r,e[1]-n[1]*r],h=[];for(let f=0;f<=40;f++){let d=f/40,m=1-d,x=m*m*m,g=3*m*m*d,p=3*m*d*d,_=d*d*d;h.push([i[0]*x+c[0]*g+l[0]*p+e[0]*_,i[1]*x+c[1]*g+l[1]*p+e[1]*_])}return dh(h,0)}var mh=class{constructor(){this.nodes=new Map,this.roads=[],this.lanes=[],this.turns=[],this.crossings=[],this.walk=[],this.edges=[]}node(t,e,n,s={}){let r={id:t,x:e,z:n,r:12,in:[],out:[],turns:[],held:new Set,...s};return this.nodes.set(t,r),r}road(t,e,n,s=[],r={}){let o=this.nodes.get(e),a=this.nodes.get(n),c={id:t,a:o,b:a,pts:[[o.x,o.z],...s,[a.x,a.z]],w:3.5,v:13.9,name:t,y:-.14,...r};return this.roads.push(c),c}build(){for(let t of this.roads){t.len=t.pts.reduce((s,r,o)=>o?s+ji(r[0]-t.pts[o-1][0],r[1]-t.pts[o-1][1]):0,0);let e=t.a.r,n=t.b.r;t.lanes=[0,1].map(s=>{let r=Object.assign(dh(s?[...t.pts].reverse():t.pts,vM,s?n:e,s?e:n),{road:t,dir:s?-1:1,from:s?t.b:t.a,to:s?t.a:t.b,trim:s?n:e,v:t.v,cars:[],stops:[],id:this.lanes.length,next:[]});return this.lanes.push(r),r.from.out.push(r),r.to.in.push(r),r})}for(let t of this.nodes.values())for(let e of t.in)for(let n of t.out){if(n.road===e.road&&t.in.length>1)continue;let s=e.p[e.p.length-1],r=n.p[0],o=Ua(e.p[e.p.length-2],s),a=Ua(r,n.p[1]),c=n.road===e.road?dh(SM(s,o,r,t.turn||6),0):wM(s,o,r,a),l=o[0]*a[1]-o[1]*a[0],h=o[0]*a[0]+o[1]*a[1];Object.assign(c,{turn:1,node:t,a:e,b:n,next:[n],cars:[],stops:[],way:n.road===e.road?"u":h>.8?"s":l>0?"r":"l",id:1e5+this.turns.length}),c.v=c.way==="s"?Math.min(e.v,n.v):c.way==="u"?3.6:c.way==="r"?4.6:6.2,e.next.push(c),t.turns.push(c),this.turns.push(c)}for(let t of this.nodes.values())for(let e of t.turns)e.hits=new Set(t.turns.filter(n=>n!==e&&n.a!==e.a&&(n.b===e.b||h0(e,n,2.9)))),e.wide=new Set(t.turns.filter(n=>n!==e&&n.a!==e.a&&(n.b===e.b||h0(e,n,4.6))));return this}crossing(t,e,n="zebra"){let s=dh(t.pts,0),r=[0,0];Es(s,e,r);let o=ph(s,e),a={id:this.crossings.length,road:t,s:e,x:r[0],z:r[1],yaw:o,kind:n,on:0,wait:0,w:t.w,state:"go",t:0,press:0};this.crossings.push(a);for(let c of t.lanes){let l=c.dir>0?e-c.trim:t.len-e-c.trim;l>4&&l<c.len&&c.stops.push({s:l-3.7,x:a}),c.stops.sort((h,u)=>h.s-u.s)}return a}spot(t,e,n){let s={x:t,z:e,e:[],...n};return this.walk.push(s),s}link(t,e,n){let s={a:t,b:e,x:n,len:ji(t.x-e.x,t.z-e.z)};return t.e.push(s),e.e.push(s),this.edges.push(s),s}lights(t){for(let e of this.crossings)e.kind==="signal"&&(e.t+=t,e.state==="go"&&e.press&&e.t>9?(e.state="amber",e.t=0):e.state==="amber"&&e.t>3?(e.state="stop",e.t=0):e.state==="stop"&&e.t>1.2&&!e.walk?(e.walk=1,e.press=0):e.state==="stop"&&e.t>9&&e.walk===1?e.walk=2:(e.state==="stop"&&e.t>12&&!e.on||e.t>26&&e.state==="stop")&&(e.state="go",e.walk=0,e.t=0));for(let e of this.nodes.values())if(e.signal){e.t=(e.t||0)+t;let n=e.phases||=u0(e),s=13,r=Math.floor(e.t/(s+4.5))%n.length,o=e.t%(s+4.5);e.phase=r,e.show=o<s?"go":o<s+3?"amber":"stop"}}allowed(t){let e=t.to;return e.signal?(e.phases||(e.phases=u0(e)))[e.phase||0].includes(t)?e.show==="go"?1:e.show==="amber"?.5:0:0:1}nearest(t,e,n){let s=null,r=1e9;for(let o of this.lanes){let a=Math.max(1,Math.round(6/o.step));for(let c=0;c<o.p.length;c+=a){let l=ji(o.p[c][0]-t,o.p[c][1]-e)+(n===void 0?0:(1-Math.cos(ph(o,c*o.step)-n))*6);l<r&&(r=l,s={lane:o,s:c*o.step,d:l})}}return s}route(t,e,n){let s=this.nearest(...t,n),r=this.nearest(...e);if(!s||!r)return null;let o=r.lane.road.lanes;if(o.includes(s.lane)&&s.lane===r.lane&&r.s>s.s)return{path:[s.lane],s0:s.s,s1:r.s,end:r};let a=new Map([[s.lane,s.lane.len-s.s]]),c=new Map,l=[s.lane],h=new Set;for(;l.length;){let u=0;for(let d=1;d<l.length;d++)a.get(l[d])<a.get(l[u])&&(u=d);let f=l.splice(u,1)[0];if(o.includes(f)&&(f!==s.lane||h.has(f))){let d=[f],m=f;for(;c.has(m);){let x=c.get(m);if(d.unshift(x.a,x),m=x.a,m===s.lane)break}return{path:d,s0:s.s,s1:f===r.lane?r.s:Math.max(0,f.len-(r.s+0)),end:r}}h.add(f);for(let d of f.next){let m=d.b,x=a.get(f)+d.len+m.len+(d.way==="u"?60:0);if(!(x>=(a.get(m)??1e9))){if(m===s.lane)continue;a.set(m,x),c.set(m,d),l.includes(m)||l.push(m)}}}return null}},SM=(i,t,e,n)=>{let s=[(i[0]+e[0])/2,(i[1]+e[1])/2],r=ji(i[0]-e[0],i[1]-e[1])/2,o=(i[0]-s[0])/r,a=(i[1]-s[1])/r,c=[i],l=Math.max(r,n);for(let h=1;h<24;h++){let u=Math.PI*h/24,f=Math.cos(u),d=Math.sin(u),m=r+(l-r)*Math.sin(u)**2;c.push([s[0]+o*m*f+t[0]*l*1.3*d,s[1]+a*m*f+t[1]*l*1.3*d])}return c.push(e),c},h0=(i,t,e)=>{for(let n=0;n<i.p.length;n++)for(let s=0;s<t.p.length;s++)if(ji(i.p[n][0]-t.p[s][0],i.p[n][1]-t.p[s][1])<e)return!0;return!1},u0=i=>{let t=[];for(let e of i.in){let n=ph(e,e.len),s=t.find(r=>Math.abs(Math.cos(ph(r[0],r[0].len)-n))>.8);s?s.push(e):t.push([e])}return t};var f0=[[.86,.87,.87],[.86,.87,.87],[.78,.77,.74],[.55,.57,.59],[.3,.32,.34],[.03,.033,.037],[.03,.033,.037],[.42,.05,.045],[.06,.11,.24],[.62,.55,.42],[.1,.16,.15]],Of=1.7,EM=2.4,kf=2.2,TM=1.35,Ue=[0,0],Bf=[0,0],d0=["sedan","sedan","suv","suv","suv","hatch","pickup","pickup","wagon","van"],gh=class{constructor(t,e,n,s=Math.random){this.net=t,this.fleet=e,this.max=n,this.rand=s,this.cars=[],this.wait=0,this.horn=0,this.near=150,this.density=1}pick(){let t=this.rand;return!this.cars.some(e=>e.type===6)&&t()<.12?6:this.fleet.type(d0[Math.floor(t()*d0.length)])}put(t,e,n){let s=this.fleet.types[n],r=this.rand,o=s.len,a={type:n,lane:t,s:e,v:t.v*.8,a:0,x:0,y:0,z:0,yaw:0,pitch:0,vp:0,roll:0,spin:0,steer:0,col:n===6?[.93,.94,.94]:n===this.fleet.type("van")?[.88,.88,.87]:f0[Math.floor(r()*f0.length)],lit:[0,0,0,0],len:o,L:s.zf-s.zr,zf:s.zf,zr:s.zr,front:s.hi[2]-s.zf,tail:s.zf-s.lo[2],hw:s.hw,keen:.84+r()*.3,id:Math.floor(r()*1e6),stuck:0,body:null};Es(t,e,Ue),Es(t,Math.max(0,e-1),Bf);let c=Ue[0]-Bf[0],l=Ue[1]-Bf[1],h=Math.hypot(c,l)||1;return c/=h,l/=h,a.fx=Ue[0],a.fz=Ue[1],a.rx=Ue[0]-c*a.L,a.rz=Ue[1]-l*a.L,a.body={x:0,z:0,yaw:0,hw:s.hw,hl:o/2,car:a,v:0},this.place(a,0),a.next=this.choose(t,a),this.cars.push(a),t.cars.push(a),t.cars.sort((u,f)=>u.s-f.s),Yn.add(a.body),a}drop(t){this.cars.splice(this.cars.indexOf(t),1);let e=t.lane.cars;e.splice(e.indexOf(t),1),t.lane.turn&&t.lane.node.held.delete(t);for(let n of this.net.nodes.values())n.held.delete(t);Yn.delete(t.body)}clear(){for(let t of[...this.cars])this.drop(t)}choose(t,e){if(t.turn)return t.b;let n=t.next;if(!n.length)return null;let s=e.type===6?n.filter(c=>c.way==="s"):n,r=s.length?s:n,o=r.map(c=>c.way==="s"?3:c.way==="u"?.1:1),a=o.reduce((c,l)=>c+l,0)*this.rand();for(let c=0;c<r.length;c++)if((a-=o[c])<=0)return r[c];return r[0]}stock(t,e,n){this.wait-=t;for(let r of[...this.cars]){let o=Math.hypot(r.x-e.x,r.z-e.z);(o>330||o>230&&!n(r.x,r.z))&&this.drop(r)}if(this.wait>0)return;this.wait=.35;let s=Math.round(this.max*this.density);if(this.cars.length>s+3){let r=this.cars.find(o=>!n(o.x,o.z)&&Math.hypot(o.x-e.x,o.z-e.z)>60);r&&this.drop(r);return}if(!(this.cars.length>=s))for(let r=0;r<14;r++){let o=this.net.lanes[Math.floor(this.rand()*this.net.lanes.length)],a=8+this.rand()*(o.len-16);if(o.len<24)continue;Es(o,a,Ue);let c=Math.hypot(Ue[0]-e.x,Ue[1]-e.z);if(c>225||c<40||c<170&&n(Ue[0],Ue[1])||o.cars.some(h=>Math.abs(h.s-a)<22)||o.stops.some(h=>Math.abs(h.s-a)<9))continue;let l=this.pick();this.put(o,a,l);return}}fill(t,e){for(let n=0;n<400&&this.cars.length<e;n++){let s=this.net.lanes[Math.floor(this.rand()*this.net.lanes.length)],r=8+this.rand()*(s.len-16);Es(s,r,Ue);let o=Math.hypot(Ue[0]-t.x,Ue[1]-t.z);o>230||o<26||s.cars.some(a=>Math.abs(a.s-r)<16)||s.stops.some(a=>Math.abs(a.s-r)<9)||this.put(s,r,this.pick())}}update(t,e,n){let s=this.net;for(let r of this.cars){let o=r.lane,a=(y,M)=>{let S=r.v*TM+r.v*(r.v-M)/(2*Math.sqrt(Of*EM)),E=(kf+Math.max(0,S))/Math.max(.3,y);return E*E},c=0,l=Math.min(o.v,r.type===6?11:99)*r.keen;o.turn&&(l=Math.min(l,o.v));let h=1e9,u=-r.s,f=o,d=r.next,m=null,x=14+r.v*3.4;for(let y=0;y<4&&f;y++){let M=f.cars;for(let S of M){if(S===r||y===0&&S.s<=r.s)continue;let E=u+S.s-S.tail-r.front;(!m||E<m.g)&&(m={g:E,v:S.v})}if(m||(u+=f.len,u>x))break;if(y===0)f=d;else if(f.turn)f=f.b;else break}m&&(c=Math.max(c,a(m.g,m.v))),m&&m.g<1&&(h=Math.min(h,m.g));{let y=o.turn?o.a:o,M=o.turn?o.a.len+r.s:r.s;for(let S of y.next)if(S!==d&&S!==o)for(let E of S.cars){let C=y.len+E.s-E.tail-M-r.front;E.s<E.tail+3.2&&C>-3&&y.len+E.s>M&&(c=Math.max(c,a(Math.max(.3,C),E.v))),C<.6&&(h=Math.min(h,Math.max(0,C)))}}if(!o.turn&&d){let y=Math.max(0,o.len-r.s-1);l=Math.min(l,Math.sqrt(d.v*d.v+2*1.5*y))}for(let y of o.stops){let M=y.s-r.s-r.front;if(M<-1.2||M>x)continue;let S=y.x,E=r.v*r.v/(2*Math.max(.4,M+.8))<3.6,C=0;S.kind==="signal"?C=S.state==="stop"||S.state==="amber"&&E&&(M>1||r.v<4):C=S.on>0||S.wait>0&&(E||r.yield===S),S.kind!=="signal"&&(r.yield=C?S:r.yield===S?null:r.yield),C&&(E||S.on>0)&&(c=Math.max(c,a(Math.max(.25,M+kf-.5),0)),h=Math.min(h,Math.max(0,M))),M<34&&S.kind!=="signal"&&(l=Math.min(l,10.5));break}if(!o.turn&&d?.turn){let y=d.node,M=o.len-r.s-r.front,S=r.v*r.v/5+7;if(M<S){let E=y.held.has(r);if(!E){let C=s.allowed(o),b=C===1||C===.5&&r.v*r.v/(2*Math.max(.4,M))>3;if(b){for(let w of y.held)if((r.len>7||w.len>7?d.wide:d.hits).has(w.lane.turn?w.lane:w.next)){b=!1;break}}if(b){let w=d.b.cars[0];w&&w.s-w.tail<r.len*.6&&w.v<1.5&&(b=!1)}b&&(y.in.length<3||M<14)&&(y.held.add(r),E=!0)}E||(c=Math.max(c,a(Math.max(.25,M+kf-.8),0)),M<.8&&(h=Math.min(h,Math.max(0,M))))}}let g=r.fx,p=r.fz,_=0;for(let y of e){let M=y.x-g,S=y.z-p;if(M*M+S*S>(x+6)**2)continue;let E=Math.sin(r.yaw),C=Math.cos(r.yaw);if(M*E+S*C<-1.5)continue;let b=r.hw+.45+(y.r||0),w=r.s,A=o,I=0;for(let F=0;F<24;F++){let N=1+F*1.7;if(N>x)break;let k=r.s+N,O=o;if(k>O.len&&(k-=O.len,O=d,!O||k>O.len&&(k-=O.len,O=O.turn?O.b:null,!O)))break;if(Es(O,k,Ue),AM(y,Ue[0],Ue[1])<b){let G=y.v?Math.max(0,y.v*Math.cos(y.yaw-r.yaw)):0,U=Math.max(.25,N-r.front-1);c=Math.max(c,a(U,G)),U<1.2&&(h=0),_=1;break}}}let v=Of*(1-(r.v/Math.max(.5,l))**4-c);v=Q(v,-8.5,Of),r.v>l&&(v=Math.min(v,Q((l-r.v)*1.4,-4,0))),h<.35&&r.v<1.2&&(v=-6),r.v=Math.max(0,r.v+v*t),r.a+=(v-r.a)*Math.min(1,t*6),r.v<.02&&v<=0&&(r.v=0,r.a*=.9),_&&r.v<.3?(r.stuck+=t,r.stuck>4.5&&r.stuck-t<=4.5&&(this.horn=r),r.stuck>14&&(r.stuck=0)):r.v>1&&(r.stuck=0),this.move(r,t,n)}}move(t,e,n){for(t.s+=t.v*e;t.s>t.lane.len;){let c=t.lane,l=t.next;if(!l){this.leave=t,t.s=c.len,t.v=0,t.gone=1;break}t.s-=c.len,c.cars.splice(c.cars.indexOf(t),1),t.lane=l,l.cars.push(t),c.turn&&(t.from=c.node),t.next=this.choose(l,t)}t.from&&!t.lane.turn&&t.s>t.tail+.5&&(t.from.held.delete(t),t.from=null),this.place(t,e);let s=t.next?.turn?t.next:t.lane.turn?t.lane:null,r=s&&(t.lane.turn||t.lane.len-t.s<34)?s.way:"",o=((this.clock||0)+t.id%7*.1)%.72<.38?1:0,a=t.lit;a[0]=n,a[1]+=((t.a<-.7||t.v<.1?1:0)-a[1])*Math.min(1,e*14),a[2]=r==="l"||r==="u"?o:0,a[3]=r==="r"?o:0}place(t,e){Es(t.lane,t.s,Ue);let n=t.fx,s=t.fz;t.fx=Ue[0],t.fz=Ue[1];let r=t.fx-t.rx,o=t.fz-t.rz,a=Math.hypot(r,o)||1;r/=a,o/=a,t.rx=t.fx-r*t.L,t.rz=t.fz-o*t.L,t.yaw=Math.atan2(r,o),t.x=t.fx-r*t.zf,t.z=t.fz-o*t.zf;let c=Ht(t.fx,t.fz),l=Ht(t.rx,t.rz),h=c+(l-c)*(t.zf/t.L);if(t.y=e?t.y+(h-t.y)*Math.min(1,e*12):h,e){let m=t.fx-n,x=t.fz-s;t.v>.2&&(t.steer+=(Q(se(Math.atan2(m,x)-t.yaw),-.6,.6)-t.steer)*Math.min(1,e*9)),t.spin=(t.spin+t.v*e/.33)%6.2832;let g=-t.a*.0085-Math.atan2(c-l,t.L);t.vp+=((g-t.pitch)*90-t.vp*11)*e,t.pitch+=t.vp*e;let p=t.v*t.v*Math.tan(t.steer)/t.L;t.roll+=(Q(p*.011,-.05,.05)-t.roll)*Math.min(1,e*5)}let u=t.body,f=t.zf-(t.tail-t.front)/2-0,d=t.zf+t.front-t.len/2;u.x=t.x+r*d,u.z=t.z+o*d,u.yaw=t.yaw,u.v=t.v}};function AM(i,t,e){if(i.r!==void 0)return Math.hypot(t-i.x,e-i.z);let n=Math.sin(i.yaw),s=Math.cos(i.yaw),r=t-i.x,o=e-i.z,a=Math.abs(r*s-o*n)-i.hw,c=Math.abs(r*n+o*s)-i.hl;return Math.hypot(Math.max(0,a),Math.max(0,c))}var cr=(i,t)=>t[Math.floor(i()*t.length)],kn=Math.hypot,xh=.25,RM=[[1,1,1],[1,1,1],[1,1,1],[.95,.93,.88],[.86,.84,.78],[.72,.79,.86],[.66,.58,.46],[.8,.86,.82]],CM=[[.95,.9,.84],[.62,.52,.5],[.35,.45,.5],[.75,.55,.5],[.86,.82,.74],[.3,.26,.3],[.5,.56,.45]],IM=[0,0,0,1,1,2,2,2,3,3,3,4,4,5,5,6],Hf=[1,1,1,0,0,1,0],yh=class{constructor(t,e,n,s=Math.random){this.net=t,this.crowd=e,this.max=n,this.rand=s,this.list=[],this.scenes=[],this.wait=0,this.density=1,this.near=120,this.clips=e.clips}someone(t,e,n,s={}){let r=this.rand,o=s.type??cr(r,IM);s.male!==void 0&&!!Hf[o]!=!!s.male&&(o=s.male?cr(r,[0,0,1,2,5]):cr(r,[3,3,4,6])),s.type===void 0&&s.not?.includes(o)&&(o=Hf[o]?[0,1,2,5].find(h=>!s.not.includes(h))??o:[3,4,6].find(h=>!s.not.includes(h))??o);let a=!!Hf[o],c=this.crowd.add({type:o,male:a,dye:o===3?[1,1,1]:o===4?cr(r,CM):cr(r,RM),x:t,y:Ht(t,e),z:e,yaw:n,scale:(a?.97:.95)+r()*.07});if(!c)return null;let l={p:c,m:a,kind:"stand",v:0,body:{x:t,z:e,r:.24,yaw:0,v:0,who:null},look:0,seed:r()};return l.body.who=l,this.list.push(l),Yn.add(l.body),l}drop(t){this.list.splice(this.list.indexOf(t),1),this.crowd.remove(t.p),Yn.delete(t.body),t.scene&&(t.scene.live=t.scene.live.filter(e=>e!==t)),t.spot&&(t.spot.busy=0)}clear(){for(let t of[...this.list])this.drop(t);for(let t of this.scenes)t.live=[]}scene(t,e,n,s={}){let r={x:t,z:e,who:n,live:[],chance:.7,on:null,from:0,to:24,...s};return this.scenes.push(r),r}stage(t){for(let e of t.who){if(e.maybe&&this.rand()>e.maybe||e.spot?.busy)continue;let n=t.x+(e.dx||0),s=t.z+(e.dz||0),r=this.someone(n,s,e.yaw,{...e,not:t.live.map(o=>o.p.type)});if(!r)return;r.scene=t,r.kind="still",r.act=e.act,r.home=[n,s,e.yaw],r.p.lift=e.lift||0,r.p.hold=e.hold,r.p.left=e.left,(e.act==="sit"||e.act==="table")&&(r.p.scale=1,Yn.delete(r.body)),e.y!==void 0&&(r.p.y=e.y),e.spot&&(r.spot=e.spot,e.spot.busy=1),this.pose(r,1),t.live.push(r)}}pose(t,e){let n=t.m?"m":"f",s=this.rand,r={sit:n+"Sit",table:n+"Table",serve:"mServe",text:n+"Text",call:"mCall",stand:n+"Stand"}[t.act]||(t.act==="talk"?s()<.5?n+"Listen":t.m&&s()<.5?"mTalk2":n+"Talk":n+"Stand");t.turn=3+s()*7,e?(t.p.clip=r,t.p.t=s()):this.crowd.play(t.p,r,.7),t.p.hold=t.act==="text"||t.act==="call"?"phone":t.p.hold}walker(t,e,n,s){let r=this.net.edges,o=this.rand;for(let a=0;a<24;a++){let c=cr(o,r);if(c.x)continue;let l=o(),h=c.a.x+(c.b.x-c.a.x)*l,u=c.a.z+(c.b.z-c.a.z)*l,f=kn(h-t.x,u-t.z);if(f<n||f>s||f<85&&e(h,u)||this.list.some(x=>kn(x.p.x-h,x.p.z-u)<1.4))continue;let d=o()<.5,m=this.someone(h,u,0);if(!m)return null;if(Object.assign(m,{kind:"walk",e:c,to:d?c.a:c.b,from:d?c.b:c.a,off:(o()-.5)*1.7,pace:(m.m?.98:1.02)+o()*.42,sp:1}),o()<.22&&(m.pace=.82),m.p.yaw=Math.atan2(m.to.x-m.from.x,m.to.z-m.from.z),m.v=m.pace,this.gait(m),o()<.13&&(m.p.hold="phone",m.txt=1,m.pace=.8),o()<.3){let x=this.someone(h,u+.6,m.p.yaw);x&&(Object.assign(x,{kind:"walk",e:c,to:m.to,from:m.from,off:m.off+(m.off>0?-.72:.72),pace:m.pace,sp:1,mate:m,v:m.pace}),m.mate=x,this.gait(x))}return m}return null}gait(t){let e=t.m?"m":"f",n=t.p,s=t.v,r=s<.12?e+"Stand":s>2.1?"jog":s<.9?e+"Stroll":e+"Walk",o=this.clips[r];this.crowd.play(n,r,s<.12?.35:.22),n.rate=o.stride?Q(s/(o.stride*n.scale/o.dur),.55,1.6):1}stock(t,e,n,s){if(this.wait-=t,this.wait>0)return;this.wait=.3,this.hour=s;let r=l=>kn(l.p.x-e.x,l.p.z-e.z);for(let l of[...this.list]){if(l.scene)continue;let h=r(l);(h>this.near+40||h>70&&!n(l.p.x,l.p.z)&&this.rand()<.3)&&this.drop(l)}for(let l of[...this.scenes].sort((h,u)=>kn(h.x-e.x,h.z-e.z)-kn(u.x-e.x,u.z-e.z))){let h=kn(l.x-e.x,l.z-e.z),u=l.from<=l.to?s>=l.from&&s<l.to:s>=l.from||s<l.to;if(l.on===null&&h<82)l.on=u&&(l.always||this.rand()<l.chance*this.density),l.on&&this.stage(l);else if(l.on!==null&&h>105&&!(h<160&&n(l.x,l.z))){for(let f of[...l.live])this.drop(f);l.on=null}}let o=this.list.filter(l=>l.kind==="walk").length,a=this.list.length-o,c=Math.min(this.max-a-2,Math.round(this.max*.55*this.density));o<c&&this.walker(e,n,30,this.near)}fill(t,e){this.wait=0,this.stock(0,t,()=>!1,this.hour??17);for(let n=0;n<e*2&&this.list.filter(s=>s.kind==="walk").length<Math.min(e,this.max-4);n++)this.walker(t,()=>!1,7,90)}update(t,e,n){for(let s of this.net.crossings)s.on=s.wait=0;e.foot&&this.mind(e),this.time=(this.time||0)+t;for(let s of[...this.list]){let r=s.p;if(s.kind==="still"){if(s.act!=="sit"&&s.act!=="table"&&s.act!=="serve"){if(s.turn-=t,s.turn<0&&this.pose(s),this.dodge(s,t,n),s.kind==="still"){let o=kn(e.x-r.x,e.z-r.z),a=se(Math.atan2(e.x-r.x,e.z-r.z)-r.yaw);this.glance(s,t,o<2.6&&Math.abs(a)<1.3?a:0)}}else{let o=kn(e.x-r.x,e.z-r.z),a=se(Math.atan2(e.x-r.x,e.z-r.z)-r.yaw);this.glance(s,t,o<3.2&&e.foot&&Math.abs(a)<1.2?a:0)}continue}this.dodge(s,t,n)||s.kind==="walk"&&this.go(s,t,e,n)}}glance(t,e,n){t.look+=(Q(n,-1.1,1.1)-t.look)*Math.min(1,e*4),t.p.look=Math.abs(t.look)<.02?0:t.look}mind(t){for(let e of this.net.crossings){let n=t.x-e.x,s=t.z-e.z;if(n*n+s*s>100)continue;let r=Math.sin(e.yaw),o=Math.cos(e.yaw),a=Math.abs(n*r+s*o),c=Math.abs(n*o-s*r);a>2.2||(c<e.w?e.on++:c<e.w+1.7&&(e.wait++,e.press=1))}}safe(t,e,n){let s=(t.w*2+.6)/n+.8,r=Math.sin(t.yaw),o=Math.cos(t.yaw);for(let a of e){let c=a.x-t.x,l=a.z-t.z,h=c*r+l*o,u=c*o-l*r;if(Math.abs(u)>t.w+1||Math.abs(h)>70)continue;let f=Math.sin(a.yaw)*r+Math.cos(a.yaw)*o,d=h*f<0,m=Math.abs(h)-a.hl-1.8;if(m<0&&Math.abs(a.v)>.3||m<0&&Math.abs(h)<a.hl+1.4||d&&a.v>.6&&m/a.v<s&&a.v*a.v/(2*Math.max(.3,m-1))>.9)return!1}return!0}dodge(t,e,n){let s=t.p,r=null;for(let c of n){let l=s.x-c.x,h=s.z-c.z;if(l*l+h*h>400)continue;let u=Math.sin(c.yaw),f=Math.cos(c.yaw),d=(l*u+h*f)*(c.v<0?-1:1),m=l*f-h*u,x=Math.abs(c.v);x>1.4&&d>-c.hl&&d<c.hl+x*1.15+.6&&Math.abs(m)<c.hw+.5&&(r={b:c,side:Math.sign(m||t.seed-.5),s:u,c:f,v:x});let[g,p]=Yc(c,s.x,s.z,xh);(g!==s.x||p!==s.z)&&(s.x=g,s.z=p,t.body.x=g,t.body.z=p)}if(r&&r.b.car&&t.kind==="walk"&&t.e.x&&(r=null),r&&r.b.car&&r.v<4&&(r=null),r&&!(t.flee>0)&&(this.gasp=t),r&&(t.flee=.55,t.fx=r.c*r.side,t.fz=-r.s*r.side),!(t.flee>0))return!1;t.flee-=e,t.v=Math.min(4.2,t.v+14*e);let[o,a]=dn(s.x+t.fx*t.v*e,s.z+t.fz*t.v*e,xh,t.body);return s.x=o,s.z=a,s.y+=(Ht(o,a)-s.y)*Math.min(1,e*12),s.yaw=se(s.yaw+se(Math.atan2(t.fx,t.fz)-s.yaw)*Math.min(1,e*9)),t.body.x=o,t.body.z=a,this.crowd.play(s,"jog",.1),s.rate=t.v/(this.clips.jog.stride/this.clips.jog.dur),s.hold=t.txt||t.act==="text"?"phone":s.hold,t.flee<=0&&(t.v=0,t.kind==="still"&&(t.kind="still",this.pose(t))),!0}next(t){let e=t.to,n=this.rand,s=e.e.filter(a=>a!==t.e&&!a.shut),r=t.mate;if(r&&r.from===e&&r.e!==t.e&&this.list.includes(r)){t.e=r.e,t.from=e,t.to=r.to,t.held=t.e.x?1:0;return}let o=s.length?cr(n,s.length>1&&n()<.45&&s.filter(a=>!a.x).length?s.filter(a=>!a.x):s):t.e;t.e=o,t.from=e,t.to=o.a===e?o.b:o.a,t.held=o.x?1:0}go(t,e,n,s){let r=t.p,o=t.from,a=t.to,c=a.x-o.x,l=a.z-o.z,h=kn(c,l)||1;c/=h,l/=h;let u=t.e.x,f=t.pace;if(t.held){let E=o.x-c*.2,C=o.z-l*.2,b=kn(E-r.x,C-r.z);if(u.wait++,u.kind==="signal"&&(u.press=1),(u.kind==="signal"?u.walk===1:this.safe(u,s,t.pace))&&(!t.mate||!t.mate.held||t.t0>.3))t.held=0,t.t0=0;else{if(t.t0=(t.t0||0)+e,b<.8||t.t0>1&&b<1.6){t.v=Math.max(0,t.v-3*e),r.yaw=se(r.yaw+se(Math.atan2(c,l)-r.yaw)*Math.min(1,e*4)),this.gait(t),this.glance(t,e,Math.sin(this.time*.9+t.seed*9)*1);return}c=(E-r.x)/b,l=(C-r.z)/b,this.stepTo(t,c,l,Math.min(f,.3+b),e,n);return}}u&&!t.held&&(u.on++,f=Math.max(1.25,t.pace));let d=(r.x-o.x)*c+(r.z-o.z)*l,m=-l,x=c;if(d>h-.7){this.next(t);return}let g=u?Q(t.off,-1.1,1.1):t.off*(a.tight||o.tight?.5:1),p=Math.min(h,d+2.2),_=o.x+c*p+m*g,v=o.z+l*p+x*g,y=_-r.x,M=v-r.z,S=kn(y,M)||1;if(t.mate&&!this.list.includes(t.mate)&&(t.mate=null),t.mate&&!u){let E=t.mate.p,C=(r.x-E.x)*c+(r.z-E.z)*l;t.mate.e===t.e&&t.mate.to===t.to?f*=Q(1-C*.35,.55,1.3):t.mate.v<.1&&(f*=.5)}this.stepTo(t,y/S,M/S,f,e,n)}stepTo(t,e,n,s,r,o){let a=t.p,c=0,l=1,h=(E,C,b,w,A)=>{let I=E-a.x,F=C-a.z,N=I*e+F*n,k=I*-n+F*e;if(N<-.1||N>3.4||Math.abs(k)>A)return;let O=b>.1?Math.cos(w-a.yaw):0,G=(1-N/3.4)*(1-Math.abs(k)/A);c+=(k>.04||Math.abs(k)<=.04&&t.seed>.3?-1:1)*G*1.5,N<1&&Math.abs(k)<.42&&(l=Math.min(l,O>.4?.7:Q((N-.35)*1.6,.12,1)))};for(let E of this.list)E!==t&&Math.abs(E.p.x-a.x)<3.5&&Math.abs(E.p.z-a.z)<3.5&&E!==t.mate&&h(E.p.x,E.p.z,E.v,E.p.yaw,.78);o.foot&&Math.abs(o.x-a.x)<4&&Math.abs(o.z-a.z)<4&&h(o.x,o.z,o.v,o.yaw,.9);let u=e-n*c,f=n+e*c,d=Math.atan2(u,f),m=se(d-a.yaw);a.yaw=se(a.yaw+Q(m*5,-3.6,3.6)*r);let x=s*l*Q(1.15-Math.abs(m)*.5,.25,1);t.v+=Q(x-t.v,-3.2*r,1.8*r);let g=a.x+Math.sin(a.yaw)*t.v*r,p=a.z+Math.cos(a.yaw)*t.v*r,[_,v]=dn(g,p,xh,t.body);o.foot&&([_,v]=Yc({x:o.x,z:o.z,r:.24},_,v,xh)),kn(_-a.x,v-a.z)<t.v*r*.4?(t.jam=(t.jam||0)+r,t.jam>2.5&&(t.jam=0,t.off=(this.rand()-.5)*1.6,this.rand()<.5&&!t.e.x&&([t.from,t.to]=[t.to,t.from]))):t.jam=0,a.x=_,a.z=v,a.y+=(Ht(_,v)-a.y)*Math.min(1,r*9),t.body.x=_,t.body.z=v,t.body.yaw=a.yaw,t.body.v=t.v,this.gait(t);let M=kn(o.x-_,o.z-v),S=se(Math.atan2(o.x-_,o.z-v)-a.yaw);this.glance(t,r,M<3.4&&t.seed>.45&&Math.abs(S)<1.1?S*.8:0)}onRoad(){let t=[];for(let e of this.list)(e.kind==="walk"&&e.e?.x&&!e.held||e.flee>0)&&t.push(e.body);return t}};var PM=[-48,44,204];function p0(){let i=new mh;i.node("W",-262,8.5,{r:0}),i.node("E",262,8.5,{r:0});let t=i.road("Al Mina Corniche","W","E",[],{v:13.2});i.build();let e=Xn.map(a=>i.crossing(t,a+262,PM.includes(a)?"signal":"zebra")),n=[-258,-200,-140,-95,-48,-30,-14,6,9,37,40,44,82,122,165,204,256],s=n.map(a=>i.spot(a,a===9||a===37?4:Xn.includes(a)?3.2:a===6||a===40?2.6:-1.6,{tight:a===9||a===37}));for(let a=1;a<s.length;a++)i.link(s[a-1],s[a]);let r=[-258,-190,-140,-100,-48,-10,44,84,122,160,204,256],o=r.map(a=>i.spot(a,Xn.includes(a)?14.2:15.9));for(let a=1;a<o.length;a++)i.link(o[a-1],o[a]);return Xn.forEach((a,c)=>{let l=i.spot(a,4.5),h=i.spot(a,12.5);i.link(s[n.indexOf(a)],l),i.link(l,h,e[c]),i.link(h,o[r.indexOf(a)])}),i}var jn=Math.PI;function m0(i){let t=(n,s,r,o)=>{let a=r>2?.82:.7,c=[];for(let l=0;l<r;l++){let h=l/r*jn*2+n;c.push({dx:Math.sin(h)*a,dz:Math.cos(h)*a,yaw:h+jn,act:"talk"})}i.scene(n,s,c,{chance:.75,from:7,to:1,...o})};for(let[n,s,r]of[[-232,-2.6,2],[-178,-3,3],[-122,15.2,2],[-88,17,4],[-61,-3.2,2],[-3,-3.6,3],[19,16.6,2],[52,-3.2,2],[76,15.8,3],[93,-1,2],[138,-2.8,3],[176,16.4,2],[212,16.2,3],[236,-2.4,2]])t(n,s,r);Ti.forEach(([n,s],r)=>{let o=r%3!==1,a=o?jn:0;i.scene(n,s,[{dx:-.42,dz:0,yaw:a,act:"sit",bench:1},{dx:.42,dz:0,yaw:a,act:"sit",maybe:.5,bench:1}],{chance:.42,from:7,to:24,bench:1})});for(let[n,s,r,o]of[[-200,16.8,jn,"text"],[-150,-3.6,jn,"call"],[-66,16.9,jn,"text"],[31,16.9,jn,"text"],[62,-4.2,jn,"call"],[118,16.7,jn,"text"],[150,-3.9,jn,"text"]])i.scene(n,s,[{yaw:r,act:o,male:o==="call"?1:void 0}],{chance:.7});Ms.filter(n=>n.room==="cafe"&&n.do==="sit").forEach((n,s)=>{s%3!==2&&i.scene(n.x,n.z,[{yaw:n.yaw,act:"table",spot:n}],{chance:.62,from:7,to:24})});for(let n of Cn){let s=Ms.find(a=>a.room===n.id&&a.do==="buy");if(!s)continue;let r=s.x+Math.sin(s.yaw)*1.45,o=s.z+Math.cos(s.yaw)*1.45;i.scene(r,o,[{yaw:s.yaw+jn,act:"stand",male:1,type:n.id==="cafe"?2:0}],{always:1})}i.scene(-232,27.6,[{yaw:jn/2,act:"stand",male:1,type:5}],{always:1})}var le,Ci,Vf=!0,_h,we={},He={get on(){return Vf},set on(i){Vf=i,Ci&&Ci.gain.setTargetAtTime(i?.8:0,le.currentTime,.05)},start(){if(le){le.state==="suspended"&&le.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{le=new i}catch{return}Ci=le.createGain(),Ci.gain.value=Vf?.8:0;let t=le.createDynamicsCompressor();Ci.connect(t).connect(le.destination),_h=le.createBuffer(1,le.sampleRate*2,le.sampleRate);let e=_h.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let n=(o,a,c)=>{let l=le.createBufferSource();l.buffer=_h,l.loop=!0;let h=le.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=c;let u=le.createGain();return u.gain.value=0,l.connect(h).connect(u).connect(Ci),l.start(),{b:h,g:u}},s=le.createBiquadFilter();s.type="lowpass",s.frequency.value=300;let r=le.createGain();r.gain.value=0,s.connect(r).connect(Ci),we.osc=[1,.5,1.503,2.01].map((o,a)=>{let c=le.createOscillator();c.type=a===1?"triangle":"sawtooth";let l=le.createGain();return l.gain.value=[.34,.55,.13,.08][a],c.connect(l).connect(s),c.start(),{o:c,k:o}}),we.lp=s,we.eng=r,we.road=n("bandpass",420,.5),we.wind=n("bandpass",900,.6),we.skid=n("bandpass",1500,5),we.sea=n("lowpass",520,.3),we.rain=n("highpass",2600,.3),we.city=n("bandpass",180,.8)},update(i){if(!le)return;let t=le.currentTime,e=(s,r,o=.06)=>s.setTargetAtTime(r,t,o),n=i.rpm/60*4/2;for(let{o:s,k:r}of we.osc)e(s.frequency,Math.max(20,n*r),.03);e(we.lp.frequency,170+i.rpm*.16+i.thr*900-(i.cabin?200:0)*i.thr,.05),e(we.eng.gain,i.car?.05+.13*i.thr+i.rpm/6e3*.05:0,.08),e(we.road.g.gain,i.car?Math.min(.16,i.v*.0055):0),e(we.road.b.frequency,260+i.v*9),e(we.wind.g.gain,i.car?Math.min(.1,i.v*i.v*9e-5):0),e(we.skid.g.gain,i.car?i.skid*.22:0,.04),this.w=(this.w||0)+.016,e(we.sea.g.gain,(i.sea||0)*(.05+.035*Math.sin(this.w*.62))*(i.cabin?.25:1),.3),e(we.rain.g.gain,(i.rain||0)*(i.inside||i.cabin?.035:.09),.3),e(we.city.g.gain,(i.city||0)*.035+(i.hum||0)*(i.cabin?.05:.16),.2),e(we.city.b.frequency,180+(i.hum||0)*260,.2)},burst(i,t,e,n,s="lowpass"){if(!le)return;let r=le.createBufferSource(),o=le.createBiquadFilter(),a=le.createGain(),c=le.currentTime;r.buffer=_h,o.type=s,o.frequency.value=i,o.Q.value=t,a.gain.setValueAtTime(n,c),a.gain.exponentialRampToValueAtTime(8e-4,c+e),r.connect(o).connect(a).connect(Ci),r.start(c,Math.random()),r.stop(c+e)},tone(i,t,e,n="sine",s=0){if(!le)return;let r=le.createOscillator(),o=le.createGain(),a=le.currentTime+s;r.type=n,r.frequency.value=i,o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(e,a+.012),o.gain.exponentialRampToValueAtTime(8e-4,a+t),r.connect(o).connect(Ci),r.start(a),r.stop(a+t)},door(i){this.burst(i?1400:260,1,i?.07:.22,i?.25:.8),i||this.burst(1900,2,.05,.2)},step(i){this.burst(700+Math.random()*300,1,.07,.05*i)},crash(i){this.burst(420,.7,.35,Math.min(1,i*.12)),this.burst(2600,1,.25,Math.min(.5,i*.05),"bandpass")},beep(i){for(let t of[370,466])this.tone(t,.45,.05*i,"square")},chime(){this.tone(660,.16,.1),this.tone(990,.28,.1,"sine",.11)},tick(){this.burst(2500,4,.03,.12,"bandpass")},horn(i){le&&(i&&!we.horn?we.horn=[392,494].map(t=>{let e=le.createOscillator(),n=le.createGain();return e.type="square",e.frequency.value=t,n.gain.value=.045,e.connect(n).connect(Ci),e.start(),{o:e,g:n}}):!i&&we.horn&&(we.horn.forEach(({o:t})=>t.stop()),we.horn=null))}};var vh=class{constructor(t,e){this.world=t,this.tier=e,this.net=p0(),this.heads=[],this.fr=new Wn,this.pv=new wt,this.ball=new Ve(new L,2),this.on=1}async load(t){let e=this.tier,n=this.world.scene,[s,r,o]=await Promise.all([fi("assets/people.bin"),fi("assets/crowd.bin"),qn(e?"people.webp":"people-1024.webp",1,4)]);this.crowd=new uh(n,s,a0(r,t),o,e?38:22,e),this.people=new yh(this.net,this.crowd,e?38:22),m0(this.people);let[a,c]=await Promise.all([fi("assets/traffic.bin"),qn("traffic.webp",1,4,"none")]);this.fleet=new fh(n,a,c,40,e),this.traffic=new gh(this.net,this.fleet,e?20:13),this.signals(),this.ready=1}signals(){let t=new Ai,e=[],n=this.world,s=(o,a,c,l,h)=>{let u=jt(o,0,a,c);t.at(u);let f=h?2.1:2.55,d=h?.52:.86;t.box("metal",-.15,.15,f,f+d,-.02,.16,1382684),t.at(null);for(let m=0;m<(h?2:3);m++){let x=new L(0,f+d-.15-m*(h?.23:.27),.168).applyMatrix4(u);e.push({m:jt(x.x,x.y,x.z,c,h?.085:.1),c:l,ped:h,i:m})}};for(let o of this.net.crossings)if(o.kind==="signal"){let a=Math.sin(o.yaw),c=Math.cos(o.yaw),l=(h,u)=>[o.x+a*h+c*u,o.z+c*h-a*u];for(let h of[1,-1]){let[u,f]=l(-2.7*h,-(o.w+.55)*h);t.cyl("metal",u,0,f,.07,.06,3.5,8,2896696),t.box("metal",u-.07,u+.07,1,1.22,f-.09,f+.09,13081130),s(u,f,o.yaw+(h>0?Math.PI:0),o,0);let[d,m]=l(2.7*h,-(o.w+.55)*h);t.cyl("metal",d,0,m,.055,.05,2.75,8,2896696),s(d,m,o.yaw+(h>0?Math.PI/2:-Math.PI/2),o,1)}}t.done(n.scene,n.m,{cell:160});let r=this.lamps=new wn(new Vs(1,14),new on({toneMapped:!1}),e.length);e.forEach((o,a)=>{r.setMatrixAt(a,o.m),r.setColorAt(a,g0[0])}),r.frustumCulled=!1,n.scene.add(r),this.heads=e}shine(){let t=0;this.heads.forEach((e,n)=>{let s=e.c,r=s.walk===1||s.walk===2&&s.t*2.4%1<.5,o=e.ped?e.i===1==!!r&&!(s.walk===2&&!r):s.state==="stop"?e.i===0:s.state==="amber"?e.i===1:e.i===2;if(e.was===o)return;e.was=o,t=1;let a=e.ped?e.i*2:e.i;this.lamps.setColorAt(n,o?LM[a]:g0[a])}),t&&(this.lamps.instanceColor.needsUpdate=!0)}update(t,e,n,s,r){if(!this.ready||!this.on)return;this.fr.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let o=(g,p)=>(this.ball.center.set(g,1,p),this.fr.intersectsSphere(this.ball)),a=this.world,c=a.hour,l=c>1&&c<5.5?.25:c<7||c>23?.55:1,h={x:n.x,z:n.z,r:.26,v:n.speed,yaw:n.yaw,foot:n.mode==="foot"},u=this.traffic,f=this.people;u.density=l,f.density=l*(1-.55*a.w.rain),this.begun||(this.begun=1,u.fill(h,u.max*.7),f.hour=c,f.fill(h,this.tier?14:8));let d=f.onRoad();h.foot&&d.push(h);for(let g of s)g.drive.body.v=g.drive.u,d.push(g.drive.body);let m=[];for(let g of Yn)g.hl&&m.push(g);this.net.lights(t),u.clock=(u.clock||0)+t,u.stock(t,h,o),u.update(t,d,a.lit>.35?1:0);for(let g of u.cars.filter(p=>p.gone))u.drop(g);if(f.stock(t,h,o,c),f.update(t,h,m),this.shine(),u.horn){let g=Math.hypot(u.horn.x-h.x,u.horn.z-h.z);g<60&&He.beep(1-g/60),u.horn=0}let x=0;for(let g of u.cars){let p=Math.hypot(g.x-e.position.x,g.z-e.position.z);x+=g.v/13/(1+(p/7)**2)}this.hum=Math.min(1.4,x)}draw(t,e){this.ready&&(this.crowd.update(t,e),this.fleet.draw(this.traffic.cars,e))}},io=(i,t,e)=>new Nt(i,t,e),LM=[io(1.6,.06,.03),io(1.6,.75,.05),io(.05,1.3,.45)],g0=[io(.05,.008,.006),io(.05,.028,.005),io(.004,.04,.018)];var DM=()=>({v:1,money:45,energy:78,day:1,hour:16.9,sky:"clear",bag:{},look:0,legs:0,paint:0,fuel:46,done:{},own:{home:1,suv:1},jobs:0,earned:0,spent:0,km:0,at:null}),Mh=85,Fa=.239,Qi={karak:{n:"Karak tea",p:.3,e:8,k:"cup"},qahwa:{n:"Omani coffee and dates",p:.8,e:12,k:"cup"},juice:{n:"Lemon and mint",p:1.2,e:10,k:"cup"},omelette:{n:"Chips Oman omelette wrap",p:.7,e:24,k:"wrap"},shuwa:{n:"Shuwa rice plate",p:3.4,e:46,k:"wrap"},water:{n:"Water",p:.1,e:5,k:"cup"},laban:{n:"Laban",p:.25,e:9,k:"cup"},dates:{n:"Box of dates",p:2.5,e:30,k:"wrap"},chips:{n:"Chips Oman",p:.1,e:7,k:"wrap"},bukhoor:{n:"Frankincense",p:4,gift:1},halwa:{n:"Omani halwa",p:3,e:26,gift:1,k:"wrap"}},x0={cafe:["karak","qahwa","juice","omelette","shuwa"],mart:["water","laban","chips","dates","halwa","bukhoor"]},Ts=i=>i.toFixed(3).replace(/0$/,"")+" OMR",Gf=[["White linen",null],["Navy","#27324c"],["Olive","#5d6344"],["Terracotta","#a5553a"],["Sea blue","#3f6d8c"],["Charcoal","#33353b"]],Wf=[["Denim",null],["Stone","#a79a83"],["Black","#22242a"],["Olive","#50543c"]];function wh(i,t){let e=Math.floor(t/3),n=i*8+e;if(n<16)return n===15?"haze":"clear";let s=Math.abs(Math.sin(n*127.1+3.7)*43758.5453)%1;return s<.56?"clear":s<.76?"haze":s<.87?"dust":"rain"}var bh=class{constructor(t){this.store=t,this.s=DM(),this.on={},this.dirty=0;try{let n=JSON.parse(t?.get("save")||"null");if(n&&n.v===1)for(let s in this.s)(typeof n[s]==typeof this.s[s]||this.s[s]===null)&&(this.s[s]=n[s])}catch{}let e=(n,s,r,o)=>{this.s[n]=Number.isFinite(this.s[n])?Q(this.s[n],s,r):o};e("money",0,1e7,45),e("energy",0,100,78),e("fuel",0,Mh,46),e("hour",0,24,16.9),e("day",1,1e6,1)}save(){this.dirty=0,this.store?.set("save",JSON.stringify(this.s))}touch(){this.dirty||=2}pay(t){return this.s.money+1e-9<t?!1:(this.s.money=Math.round((this.s.money-t)*1e3)/1e3,this.s.spent+=t,this.touch(),!0)}earn(t){this.s.money=Math.round((this.s.money+t)*1e3)/1e3,this.s.earned+=t,this.touch()}buy(t){let e=Qi[t];return!e||!this.pay(e.p)?!1:(this.s.bag[t]=(this.s.bag[t]||0)+1,!0)}use(t){let e=Qi[t];return!e||!e.e||!(this.s.bag[t]>0)?!1:(--this.s.bag[t]||delete this.s.bag[t],this.s.energy=Q(this.s.energy+e.e,0,100),this.touch(),!0)}snack(){return Object.keys(this.s.bag).find(t=>Qi[t]?.e&&!Qi[t].gift)}fill(t){let e=Math.min(t,Mh-this.s.fuel,this.s.money/Fa);return e<=1e-4?0:(this.s.fuel+=e,this.s.money=Math.max(0,this.s.money-e*Fa),this.s.spent+=e*Fa,this.touch(),e)}burn(t,e,n){this.s.km+=t/1e3,this.s.fuel=Math.max(0,this.s.fuel-t*14.5/1e5*6-e*n*.004)}pass(t,e,n){this.s.energy=Q(this.s.energy-e*2.6-n*t*.1,0,100),this.dirty&&(this.dirty-=t)<=0&&this.save()}clock(t){t<this.s.hour-12&&this.s.day++,this.s.hour=t}sleep(t=7){this.s.day+=this.s.hour>=t?1:0,this.s.hour=t,this.s.energy=100,this.save()}};var Qn=Math.PI,UM=[...Ms,...Ti.flatMap(([i,t],e)=>[-.42,.42].map(n=>({do:"sit",x:i+n,z:t,yaw:e%3!==1?Qn:0,h:.46,label:"Sit on the bench",bench:1})))],so=(i,t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);return[i.x+t*s+e*n,i.z-t*n+e*s]},FM=(i,t)=>{let[e,n]=dn(i,t,.22);return Math.hypot(e-i,n-t)<.05};function v0(i,t,e,n=1.8){let s=null,r=n,o=Cn.find(a=>i>a.x0&&i<a.x1&&t>a.z0&&t<a.z1)?.id;for(let a of UM){if(a.car||a.busy)continue;let c=a.x-i,l=a.z-t,h=Math.hypot(c,l);if(h>n||Cn.find(d=>a.x>d.x0&&a.x<d.x1&&a.z>d.z0&&a.z<d.z1)?.id!==o)continue;let f=h+(h>.6?.5*(1-Math.cos(se(Math.atan2(c,l)-e))):0)-(a.do==="sit"?0:.35);f<r&&(r=f,s=a)}return s}function Xf(i){let t=null,e=9;for(let[n,s]of Je.pumps){let r=Math.hypot(Math.max(0,Math.abs(i.x-n)-1.9),Math.max(0,Math.abs(i.z-s)-.55));r<e&&Math.abs(i.x-n)<4.2&&(e=r,t=[n,s])}return e<3?t:null}function M0(i,t,e=0,n={}){let s=t+.095,r=Math.sin(e*.5)*.03;return Ye(i.stand(0,0,0,0),{px:0,py:s,pz:-.05,pitch:-.16,bend:.1,hp:.06+r,hy:Math.sin(e*.31)*.22+Math.sin(e*.13)*.15,Lx:.15,Ly:.102,Lz:.43,La:.16,Lp:0,Rx:-.14,Ry:.102,Rz:.38,Ra:-.12,Rp:0,lx:.13,ly:s+.115,lz:.33,lw:1,lfx:-.25,lfy:-.12,lfz:1,lnx:-.1,lny:-1,lnz:-.1,rx:-.13,ry:s+.115,rz:.3,rw:1,rfx:.25,rfy:-.12,rfz:1,rnx:.1,rny:-1,rnz:-.1,grip:.5,...n})}var Yf={rx:-.16,rw:1,rfx:.35,rfy:.05,rfz:1,rnx:1,rny:0,rnz:-.35,grip:1.15},NM=i=>({...Yf,ry:i+.22,rz:.3}),y0=(i,t=0)=>({...Yf,rx:-.045,ry:i+.645,rz:t+.135,rfx:.75,rfy:.35,rfz:.75,rnx:.75,rny:-.15,rnz:-.7,hp:-.06,bend:.06});function zM(i,t,e,n){let s=n+.095,r=M0(i,n),[o,a]=e,c=Math.abs(o)>.3,l=c?Math.sign(o):0,h=i.stand(o,0,a,0),u=[{t:0,p:t}],f=Math.hypot(t[0]-h[0],t[2]-h[2]),d=.35+f*.7+Math.abs(t[3])*.22;{let x=t.map((p,_)=>(p+h[_])/2),g={};for(let[p,_]of[["L",.9],["R",.1]])for(let v of"xz"){let y=11+(p==="R"?5:0)+(v==="z"?2:0);g[p+v]=t[y]+(h[y]-t[y])*_}g.Ly=.17,g.Ry=.11,u.push({t:d*.5,p:Ye(x,g)})}u.push({t:d,p:h});let m=d;if(c){let x=Ye(h,{px:o*.55,pz:.1,py:h[1]-.06,bend:.22,hp:.2,[l>0?"Rx":"Lx"]:l>0?-.12:.12,[l>0?"Rz":"Lz"]:.36,[l>0?"Ry":"Ly"]:.102,[l>0?"lx":"rx"]:o*.2}),g=Ye(x,{px:o*.85,[l>0?"Rx":"Lx"]:o*.35,[l>0?"Rz":"Lz"]:.32,[l>0?"Ry":"Ly"]:.2});u.push({t:m+=.32,p:g},{t:m+=.34,p:x}),u.push({t:m+=.45,p:Ye(r,{px:o*.12,py:s+.16,pz:.04,pitch:.12,bend:.42,hp:.15,lw:.5,rw:.5,[l>0?"Lx":"Rx"]:l*.24,[l>0?"Lz":"Rz"]:.34,[l>0?"Ly":"Ry"]:.16})})}else{let x=(p,_,v,y)=>Ye(h,{px:0,py:p,pz:_,pitch:.16,bend:v,hp:-.05,lx:.14,ly:p+.02,lz:_+.36,lw:y,lfx:-.2,lfy:-.5,lfz:1,lny:-1,lnz:-.3,lnx:0,rx:-.14,ry:p+.02,rz:_+.36,rw:y,rfx:.2,rfy:-.5,rfz:1,rny:-1,rnz:-.3,rnx:0}),g=h[1];u.push({t:m+=.4,p:x(g-.16,a*.62,.42,.5)},{t:m+=.38,p:x((g+s)/2-.04,a*.24,.58,1)},{t:m+=.32,p:Ye(x(s+.085,a*.32,.46,1),{pitch:0,Lz:a*.9,Rz:a*.84})})}return u.push({t:m+=.55,p:r}),u}var OM=i=>{let t=i[i.length-1].t;return i.map(e=>({t:t-e.t,p:e.p})).reverse()};function kM(i,t,e){let n=e+.1,s=i.stand(1.24,0,.12,Qn/2),r=[{t:0,p:t}],o=.5+Math.abs(se(t[3]-Qn/2))*.28;t[3]<-Qn/2&&(t[3]+=Qn*2),r.push({t:o*.5,p:Ye(t.map((c,l)=>(c+s[l])/2),{Ly:.18,Ry:.11})},{t:o,p:s});let a=Ye(s,{px:.7,py:n+.02,pz:.1,yaw:Qn/2,pitch:-.05,bend:.3,Lx:1.14,Lz:-.02,Rx:1.12,Rz:.28,lx:.98,ly:n+.14,lz:-.04,lw:1,lfx:1,lfy:-.2,lfz:.2,lny:-1,lnx:0,rx:.98,ry:n+.14,rz:.28,rw:1,rfx:1,rfy:-.2,rfz:-.2,rny:-1,rnx:0});return r.push({t:o+.45,p:Ye(a,{px:.92,py:s[1]-.24,bend:.55,pitch:.15,lw:.5,rw:.5})},{t:o+1,p:a}),r.push({t:o+1.9,p:Ye(a,{px:.5,pz:-.04,yaw:.55,pitch:-.75,bend:.2,Lx:.78,Ly:e+.22,Lz:.62,Lp:-.6,La:.5,Rx:.58,Ry:e+.34,Rz:.66,Rp:-.6,Ra:.4,lx:.62,ly:e+.06,lz:-.42,lfz:-.6,lfx:.6,rw:.3})}),r.push({t:o+2.9,p:Ye(a,{px:.38,py:e+.045,pz:-.11,yaw:0,pitch:-1.46,bend:.16,hp:.22,side:0,Lx:.5,Ly:e+.045,Lz:.77,La:.16,Lp:-1.15,Rx:.25,Ry:e+.045,Rz:.77,Ra:-.16,Rp:-1.15,lx:.47,ly:e+.2,lz:-.26,lfx:-1,lfy:0,lfz:.1,lnx:0,lny:-1,lnz:0,rx:.02,ry:e+.015,rz:.02,rw:1,rfx:0,rfy:0,rfz:1,rnx:.2,rny:-1,rnz:0})}),r}var Sh=class{constructor(t,e){Object.assign(this,{p:t,A:t.act,scene:e,s:null,f:null,phase:"",t:0,item:null,sip:0}),t.use=this,this.props={}}go(t,e){let n=this.p,s=n.mover,r={x:t.x,z:t.z,yaw:t.yaw,y:Ht(t.x,t.z)},o;if(t.do==="sit"){if(o=[[0,t.h<.45?.68:.52],[.56,.06],[-.56,.06]].filter(([u,f])=>FM(...so(r,u,f))).sort((u,f)=>_0(s,so(r,...u))-_0(s,so(r,...f)))[0],!o)return!1}else t.do==="sleep"?(r.x=t.x+1.2,r.z=t.z+.75,r.yaw=Qn,o=[1.24,.12]):o=[0,0];let[a,c]=so(r,...o);return n.walkTo(a,c,t.do==="sit"||t.do==="sleep"?null:t.yaw,()=>{this.s=t,this.f=r,this.at=o,t.do==="sit"?this.sit():t.do==="sleep"?this.lie():this.stand(t),e?.(t)})}get at3(){let t=this.A.pose,[e,n]=so(this.f,t[0],t[2]);return[e,n]}begin(t){let e=this.p;return e.mode="use",this.phase=t,this.t=0,e.on.use?.(this.s),this.A.grab(this.f)}sit(){let t=this.begin("in");this.s.busy=1,t[3]>Qn&&(t[3]-=Qn*2),this.keys=zM(this.A,t,this.at,this.s.h),this.A.play(this.keys,()=>{this.phase="on",this.t=0,this.p.on.seated?.(this.s)})}lie(){let t=this.begin("in");this.keys=kM(this.A,t,.55),this.A.play(this.keys,()=>{this.phase="on",this.t=0,this.p.on.asleep?.()})}stand(t){let e=this.begin("on");this.base=e}up(){if(this.phase!=="on"||this.busy)return!1;if(this.s.do!=="sit"&&this.s.do!=="sleep")return this.end(this.A.pose),!0;this.phase="out";let t=OM(this.keys),e=this.s.do==="sit"?this.at:[1.24,.12];t.pop(),t.pop();let n=this.A.stand(e[0],0,e[1],this.s.do==="sit"?0:Qn/2);return t[t.length-1]={t:t[t.length-1].t,p:n},t[0].p=this.A.pose.slice(),this.A.play(t,()=>this.end(n)),!0}end(t){let[e,n]=so(this.f,t[0],t[2]),s=se(this.f.yaw+t[3]);this.p.root(null),this.p.mover.reset(e,n,s),this.p.mode="foot",this.phase="",this.busy=0,this.s.do==="sit"&&(this.s.busy=0);let r=this.s;this.s=null,this.p.on.foot?.(r)}hold(t,e){this.item=t,this.id=e;for(let s in this.props)this.props[s].visible=!1;if(!t)return;let n=this.props[t]||=BM(t,this.p.hero);n.visible=!0}consume(t){return this.sip||!this.item?!1:(this.sip=1e-6,this.sipped=t,!0)}lift(){let t=this.sip;if(!t)return 0;let e=t%2.6;return Q(Math.min(e/.7,(2.2-e)/.7),0,1)}tip(t){let e=this.props[this.item];e&&(e.rotation.x=Qn/2-(this.item==="cup"?.55:.9)*t)}tick(t){if(this.sip&&(this.sip+=t,this.sip>7.4)){this.sip=0,this.hold(null);let e=this.sipped;this.sipped=null,e?.()}}update(t){let e=this.A,n=this.p.hero;this.t+=t;let s;if(this.phase==="on")if(this.s.do==="sit"){let o=this.s.h+.095,a=qf(this.lift()),c=e.wp[e.ix.Head].slice();if(s=M0(e,this.s.h,this.t),this.item){let l=Ye(s,NM(o)),h=Ye(s,{...y0(o),rx:c[0]-.03,ry:c[1]-.005,rz:c[2]+.135});this.tip(a),s=l.map((u,f)=>u+(h[f]-u)*a)}this.w=Math.min(1,this.t/.8),e.solve(this.w<1&&this.last?this.last.map((l,h)=>l+(s[h]-l)*this.w):s,t),this.w>=1&&(this.last=null)}else this.s.do==="sleep"?(s=e.pose,e.solve(s,t)):(s=this.work(this.t),e.solve(s,t));else s=e.update(t),(this.phase==="in"||this.phase==="out")&&(this.last=e.pose?.slice());if(this.p.mode!=="use")return;let r=n.root;r.position.set(this.f.x,this.f.y,this.f.z),r.rotation.set(0,this.f.yaw,0),n.pose(e,this.p.motion,t)}work(t){let e=this.s,n=this.A.stand(0,0,0,0),s=Q(t/.5,0,1)*(this.until?Q((this.until-t)/.5,0,1):1),r=Math.sin(t*2.1),o=Math.sin(t*1.3+1);n[3]=0;let a=e.do==="eat"?{bend:.16,hp:.32,lx:.16+o*.03,ly:1.04,lz:.4,lw:s,lfx:-.3,lfz:1,lnx:-1,lnz:-.3,rx:-.14+r*.04,ry:1.1+Math.max(0,o)*.14,rz:.42,rw:s,rfx:.3,rfz:1,rnx:1,rnz:-.3,grip:1.2}:e.do==="save"?{bend:.2,hp:.3,lx:.12,ly:.84+Math.max(0,r)*.02,lz:.44,lw:s,lfx:-.15,lfz:1,lny:-1,rx:-.12,ry:.84+Math.max(0,-r)*.02,rz:.44,rw:s,rfx:.15,rfz:1,rny:-1,grip:.6}:e.do==="wardrobe"?{hp:.05+o*.05,hy:r*.2,lx:.2,ly:1.36,lz:.42,lw:s,lfx:0,lfy:.3,lfz:1,lnx:-1,rx:-.2+r*.1,ry:1.4,rz:.44,rw:s,rfy:.3,rfz:1,rnx:1,grip:1.3}:{hp:.06,hy:o*.05,rx:-.12,ry:1.1,rz:.46,rw:s*Q(Math.sin(t*1.1),0,1),rfz:1,rny:-1,rnx:.3,grip:.8},c=Ye(n,a);return t<.6&&this.base?this.base.map((l,h)=>l+(c[h]-l)*qf(t/.6)):c}carry(t){let e=qf(this.lift());if(this.item)this.arm=Math.min(1,(this.arm||0)+.05);else if(this.arm=Math.max(0,(this.arm||0)-.04),!this.arm)return t;this.tip(e);let n=this.A;if(!this.hang){let a=n.w0;n.w0=1;let c=n.stand(0,0,0,0),l=c[1],h=u=>(n.solve(Ye(c,u),0),["RUpperArm","RForearm","RHand"].map(f=>n.lq[n.ix[f]].slice()));this.hang=[h({...Yf,rx:-.2,ry:l+.16,rz:.3}),(n.solve(c,0),h({...y0(l),rx:n.wp[n.ix.Head][0]-.03,ry:n.wp[n.ix.Head][1]-.005,rz:n.wp[n.ix.Head][2]+.135}))],n.w0=a}let s=t.lq.slice(),r=this.q||=new ye,o=this.r||=new ye;return["RUpperArm","RForearm","RHand"].forEach((a,c)=>{let l=n.ix[a];r.fromArray(this.hang[0][c]).slerp(o.fromArray(this.hang[1][c]),e),o.fromArray(t.lq[l]),s[l]=o.slerp(r,this.arm*.92).toArray()}),{B:t.B,n:t.n,wp:t.wp,lq:s,speed:t.speed,grip:this.item?1.15:void 0}}},qf=i=>i*i*(3-2*i),_0=(i,[t,e])=>Math.hypot(i.x-t,i.z-e);function BM(i,t){let e=new ve,n=(s,r=.6)=>new ue({color:s,roughness:r});if(i==="cup"){let s=new Zt(new ke(.036,.026,.088,20,1,!1),n(15789024,.5)),r=new Zt(new ke(.0345,.0345,.002,20),n(9065e3,.25)),o=new Zt(new ke(.0365,.0335,.034,20,1,!0),n(8204066,.7));r.position.y=.0445,o.position.y=.008,e.add(s,r,o)}else{let s=new Zt(new Wo(.024,.1,6,14),n(14199654,.85)),r=new Zt(new ke(.0265,.0255,.085,16,1,!0),new ue({color:15328212,roughness:.8,side:Ie}));r.position.y=-.035,e.add(s,r)}return e.rotation.x=Qn/2,e.position.set(.082,.04,.012),e.traverse(s=>{s.castShadow=!0}),t.bones[t.at.RHand].add(e),e}var Na=i=>document.getElementById(i),ti=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n},Eh=null,Zf=null,xn={get open(){return!Na("sheet").hidden},show(i){let t=Na("sheet"),e=!t.hidden;e||(Eh=document.activeElement),Zf=i.onclose,t.replaceChildren();let n=ti("div","head"),s=ti("h2","",i.title),r=ti("button","x","Close");s.id="sheet-t",r.onclick=()=>xn.close(),n.append(s,r),t.append(n),i.note&&t.append(ti("p","note",i.note)),i.body&&t.append(i.body);let o=ti("div",i.grid?"grid":"list");for(let a of i.rows||[]){if(a.head){o.append(ti("h3","",a.head));continue}let c=ti("button"),l=ti("span","m");if(a.swatch){let h=ti("i","sw");h.style.background=a.swatch,c.append(h)}l.append(ti("b","",a.label)),a.note&&l.append(ti("small","",a.note)),c.append(l),a.side&&c.append(ti("span","side",a.side)),a.off&&(c.disabled=!0),a.pressed!==void 0&&c.setAttribute("aria-pressed",!!a.pressed),c.onclick=()=>{let h=a.on?.();if(h&&h.title){let u=[...t.querySelectorAll(".list button,.grid button")].indexOf(c);xn.show(h),t.querySelectorAll(".list button,.grid button")[u]?.focus()}else h!==!0&&xn.close()},o.append(c)}t.append(o),t.hidden=!1,document.documentElement.classList.add("paper"),e||(t.querySelector(".list button:not(:disabled),.grid button:not(:disabled)")||r).focus({preventScroll:!0}),t.scrollTop=0},close(){let i=Na("sheet");if(i.hidden)return;i.hidden=!0,document.documentElement.classList.remove("paper");let t=Zf;Zf=null,t?.(),Eh?.isConnected&&Eh!==document.body?Eh.focus({preventScroll:!0}):Na("view").focus({preventScroll:!0})}};function b0(i,t,e=1100){let n=Na("veil");return n.textContent=i,n.classList.add("on"),new Promise(s=>setTimeout(()=>{t?.(),setTimeout(()=>{n.classList.remove("on"),s()},e)},520))}var Th=class{constructor(t){Object.assign(this,t),this.spot=null,this.scan=0,this.pumping=0,this.dress(),this.world.weather(wh(this.game.s.day,this.game.s.hour),1),this.world.time(this.game.s.hour,1),this.sky=1}reset(){xn.close();let t=this.use;t.s&&(t.s.busy=0),Object.assign(t,{s:null,phase:"",busy:0,sip:0,last:null,until:0}),t.hold(null),this.stop()}near(){return this.spot?this.spot.label:""}left(){this.scan=0}canRise(){return this.use.phase==="on"&&!this.use.busy&&!this.use.sip}rise(){this.canRise()&&this.use.up()}go(){let t=this.spot;t&&(this.use.go(t,()=>this.arrive(t))||this.say("There is no way through to that just now."))}arrive(t){let e=this.use,n=(s,r)=>{e.busy=1,e.until=s,this.later=[s,()=>{e.busy=0,e.until=0,r()}]};t.do==="buy"?(e.busy=1,this.audio.chime(),this.shop(t.shop)):t.do==="eat"?n(4.2,()=>{e.up(),e.hold("cup","home"),this.say("Fresh karak. Drink it here or take it with you."),this.audio.chime()}):t.do==="wardrobe"?n(1.3,()=>{e.busy=1,this.wardrobe()}):t.do==="save"&&n(1.4,()=>{e.busy=1,this.desk()})}done(){this.use.busy=0,this.use.up()}shop(t){let e=this.game,n=()=>({title:t==="cafe"?"Qahwa Bahr":"Al Mina Market",note:`You have ${Ts(e.s.money)}`,onclose:()=>this.done(),rows:x0[t].map(s=>{let r=Qi[s],o=e.s.bag[s];return{label:r.n,note:[r.e&&`${r.e} energy`,o&&`${o} in your bag`].filter(Boolean).join(", ")||"A gift",side:Ts(r.p),off:e.s.money<r.p,on:()=>(e.buy(s)&&(this.audio.chime(),r.k&&!this.use.sip&&this.use.hold(r.k,s)),n())}})});xn.show(n())}wardrobe(){let t=this.game.s,e=()=>({title:"Wardrobe",grid:1,onclose:()=>{this.game.save(),this.done()},rows:[{head:"Shirt"},...Gf.map(([n,s],r)=>({label:n,swatch:s||"#e4dfd3",pressed:t.look===r,on:()=>(t.look=r,this.dress(),e())})),{head:"Trousers"},...Wf.map(([n,s],r)=>({label:n,swatch:s||"#3c4a63",pressed:t.legs===r,on:()=>(t.legs=r,this.dress(),e())}))]});xn.show(e())}dress(){this.hero.wear(Gf[this.game.s.look]?.[1],Wf[this.game.s.legs]?.[1])}desk(){let t=this.game.s;this.game.save(),xn.show({title:"Your desk",note:"Everything is saved on this device.",onclose:()=>this.done(),rows:[{label:`Day ${t.day}`,note:`${Ts(t.earned)} earned, ${Ts(t.spent)} spent, ${t.km.toFixed(1)} km driven`,on:()=>!0},...this.extra?.()||[]]})}night(){let t=this.use;t.busy=1,b0("Good morning",()=>{let e=this.game;e.sleep(7),this.world.weather(wh(e.s.day,7),1),this.world.time(7,1),this.onmorning?.()}).then(()=>{t.busy=0,t.t=0,this.say(`Day ${this.game.s.day}. You feel rested.`),t.up()})}item(){let t=this.player,e=this.use;if(t.mode==="drive"){let s=t.ride.drive,r=s.kmh<1&&Xf(s);return this.pumping?"Stop filling":r&&this.game.s.fuel<Mh-.5?"Fill up":this.more?.()||""}if(e.sip||t.auto||t.mode==="use"&&(e.phase!=="on"||e.busy||e.s.do!=="sit")||t.mode!=="use"&&t.mode!=="foot")return"";let n=e.item?e.id:this.game.snack();return n?this.kind(n)==="cup"?"Drink":"Eat":""}kind(t){return t==="home"?"cup":Qi[t].k}second(){let t=this.player,e=this.use,n=this.item();if(!n||xn.open)return;if(n==="Fill up"){this.startFuel(Xf(t.ride.drive));return}if(n==="Stop filling"){this.stop();return}if(t.mode==="drive"){this.onmore?.();return}let s=e.item?e.id:this.game.snack();e.item||e.hold(this.kind(s),s),e.consume(()=>{let r=s==="home"?9:Qi[s].e;s==="home"?(this.game.s.energy=Math.min(100,this.game.s.energy+9),this.game.touch()):this.game.use(s),this.say(`${s==="home"?"Karak tea":Qi[s].n}. ${r} energy.`)})}startFuel([t,e]){let n=this.player.ride.drive;this.pumping=1,this.took=0,this.audio.tick();let s=Math.sin(n.yaw),r=Math.cos(n.yaw),o=(t-n.x)*r-(e-n.z)*s>0?1:-1,a=new L(t+Math.max(-1.2,Math.min(1.2,n.x-t)),1.15,e+Math.sign(n.z-e)*.4),c=new L(n.x+r*o*.98-s*1.75,Ht(n.x,n.z)+1.12,n.z-s*o*.98-r*1.75),l=a.clone().lerp(c,.5);l.y=.32;let h=new ea(new Ur([a,a.clone().lerp(l,.5).setY(.62),l,c.clone().lerp(l,.4).setY(.7),c]),28,.017,8),u=this.hose=new Zt(h,new ue({color:1382171,roughness:.5}));u.castShadow=!0,this.use.scene.add(u),this.say("The attendant is filling the tank.")}stop(){this.pumping&&(this.pumping=0,this.hose&&(this.hose.removeFromParent(),this.hose.geometry.dispose(),this.hose.material.dispose(),this.hose=null),this.took&&this.say(`${this.took.toFixed(1)} litres, ${Ts(this.took*Fa)}`),this.audio.chime(),this.game.save())}limit(t,e){let n=this.game.s;return this.pumping?(e.gas>.3&&this.stop(),e={...e,gas:0,hand:1}):n.fuel<=0&&e.gas&&(e={...e,gas:this.player.ride&&this.player.ride.drive.kmh<25?e.gas*.3:0}),t.pace>4.5&&n.energy<8&&(t={...t,pace:3}),[t,e]}tick(t){let e=this.player,n=this.game,s=this.use;if(this.later&&(this.later[0]-=t)<=0){let a=this.later[1];this.later=null,a()}if(s.tick(t),(this.scan-=t)<=0&&(this.scan=.15,this.spot=e.mode==="foot"&&!e.auto&&!s.sip?v0(e.x,e.z,e.yaw):null),this.pumping){let a=n.fill(t*4.2);this.took+=a,(a<1e-4||e.mode!=="drive")&&this.stop()}else if(e.mode==="drive"){let a=e.ride.drive,c=n.s.fuel;n.burn(Math.abs(a.u)*t,a.thr,t),c>8&&n.s.fuel<=8&&this.say("Fuel is low. The station is at the west end of the corniche."),c>0&&n.s.fuel<=0&&this.say("The tank is empty. The car will only crawl.")}let r=this.world.hour,o=this.h0===void 0?0:(r-this.h0+24)%24;if(this.h0=r,this.sky&&this.world.rate){let a=wh(n.s.day,r);a!==this.world.goal&&(this.world.weather(a),this.say({clear:"The sky is clearing.",haze:"Humid haze is coming in from the sea.",dust:"Dust is blowing in from the desert.",rain:"It is starting to rain. The road will be slippery."}[a]))}e.mode==="drive"&&(e.ride.drive.dry=1-.22*this.world.w.wet),n.pass(t,o<1?o:0,e.mode==="foot"&&e.speed>4.5?1:0)}};var re=i=>document.getElementById(i),Cs=new URLSearchParams(location.search),P0=matchMedia("(pointer:coarse)").matches||Cs.has("touch"),Fh=document.documentElement,Ba={get:i=>{try{return localStorage.getItem("afterdark:p1:"+i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem("afterdark:p1:"+i,t)}catch{}}},hr=Cs.get("q")?+(Cs.get("q")!=="low"):P0||(navigator.hardwareConcurrency||8)<5?0:1;P0&&Fh.classList.add("touch");var Ii=re("view"),Bn=new Bc({canvas:Ii,antialias:!0,powerPreference:"high-performance"});Bn.toneMapping=Jl;Bn.toneMappingExposure=.92;Bn.shadowMap.enabled=!0;Bn.shadowMap.type=hr?Gl:fa;var ei=new Bs,xi=new Ke(44,1,.08,2600),je=new hh(xi,+Ba.get("zoom")),oo=Math.min(devicePixelRatio||1,hr?2:1.6),Oa=0,ao=0,ed=()=>{Oa=innerWidth,ao=innerHeight,Bn.setPixelRatio(oo),Bn.setSize(Oa,ao,!1),xi.aspect=Oa/ao,xi.updateProjectionMatrix()};addEventListener("resize",ed);ed();var Ha=new Set,Le={sx:0,sy:0,sprint:!1,gas:0,brake:0},Nh=Ba.get("pace")==="walk",w0=!1,Ut,Ih=0,L0=1,lo=(i,t)=>re(i).setAttribute("aria-pressed",t),zh=i=>{Nh=i,Ba.set("pace",i?"walk":"jog"),lo("b-walk",i),lo("b-jog",!i)};zh(Nh);re("b-walk").onclick=()=>zh(!0);re("b-jog").onclick=()=>zh(!1);var nd=i=>{Le.sprint=i,lo("b-sprint",i)},D0=()=>{je.view^=1,lo("b-view",!!je.view)},U0=()=>{He.on=!He.on,lo("b-sound",He.on)},F0=()=>{L0=0,Ih=Ih?0:1,lo("b-lights",!!Ih),He.tick()},co,jf,_n,HM={KeyC:()=>zh(!Nh),KeyR:()=>kh(),KeyF:()=>rd(),KeyE:()=>sd(),KeyX:()=>_n?.second(),KeyV:()=>Ut.mode==="drive"&&D0(),KeyL:()=>Ut.mode==="drive"&&F0(),KeyM:U0,KeyH:()=>Ut.mode==="drive"&&He.horn(1)};addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;if(xn.open){i.code==="Escape"&&xn.close();return}let t=i.target.closest?.("button,a");/^(Arrow|Space)/.test(i.code)&&!t&&i.preventDefault(),!i.repeat&&(He.start(),!(i.code==="Space"&&t)&&(Ha.add(i.code),Ut&&HM[i.code]?.()))});addEventListener("keyup",i=>{Ha.delete(i.code),i.code==="KeyH"&&He.horn(0)});var Oh=()=>{Ha.clear(),Le.sx=Le.sy=Le.gas=Le.brake=0,ho=null,es.clear(),nd(!1),id(0,0),He.horn(0)};addEventListener("blur",()=>Oh());document.addEventListener("visibilitychange",()=>document.hidden&&Oh());var es=new Map,Ph=0,ho=null,ka=[0,0],id=(i,t)=>{re("nub").style.transform=`translate(${i}px,${t}px)`},N0=i=>{let t=Ut?.mode==="drive";je.zoom(i,t),t||Ba.set("zoom",je.dist.toFixed(2))};Ii.addEventListener("pointerdown",i=>{if(He.start(),Ii.setPointerCapture(i.pointerId),i.pointerType==="touch"&&ho===null&&i.clientX<Oa*.45&&i.clientY>ao*.35){ho=i.pointerId,ka=[i.clientX,i.clientY];let t=re("stick");t.style.left=ka[0]+"px",t.style.top=ka[1]+"px",t.classList.add("on");return}es.set(i.pointerId,[i.clientX,i.clientY]),Ii.classList.add("drag")});Ii.addEventListener("pointermove",i=>{if(i.pointerId===ho){let s=i.clientX-ka[0],r=i.clientY-ka[1],o=Math.hypot(s,r),a=52;o>a&&(s*=a/o,r*=a/o),id(s,r),Le.sx=s/a,Le.sy=-r/a;return}let t=es.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,es.size>1){let[s,r]=[...es.values()],o=Math.hypot(s[0]-r[0],s[1]-r[1]);Ph&&N0(Ph/o),Ph=o}else je.orbit(e,n,ao)});var z0=i=>{i.pointerId===ho&&(ho=null,Le.sx=Le.sy=0,id(0,0),re("stick").classList.remove("on"),re("stick").style.left=re("stick").style.top=""),es.delete(i.pointerId),es.size<2&&(Ph=0),es.size||Ii.classList.remove("drag")};Ii.addEventListener("pointerup",z0);Ii.addEventListener("pointercancel",z0);Ii.addEventListener("wheel",i=>{i.preventDefault(),N0(Math.exp(Q(i.deltaY,-120,120)*.0012))},{passive:!1});Ii.addEventListener("contextmenu",i=>i.preventDefault());var uo=(i,t)=>{re(i).addEventListener("pointerdown",e=>{e.preventDefault(),He.start(),t()}),re(i).addEventListener("keydown",e=>{(e.code==="Enter"||e.code==="Space")&&(e.preventDefault(),t())})};uo("b-sprint",()=>nd(!Le.sprint));uo("b-act",()=>sd());uo("b-item",()=>_n?.second());uo("b-view",D0);uo("b-lights",F0);uo("b-sound",U0);for(let[i,t]of[["b-gas","gas"],["b-brake","brake"]]){let e=re(i),n=s=>r=>{r.preventDefault(),Le[t]=s,e.classList.toggle("on",!!s)};e.addEventListener("pointerdown",s=>{He.start(),e.setPointerCapture(s.pointerId),n(1)(s)});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,n(0))}var ni=(...i)=>i.some(t=>Ha.has(t))?1:0;function VM(){let i=ni("KeyD","ArrowRight")-ni("KeyA","ArrowLeft")+Le.sx,t=ni("KeyW","ArrowUp")-ni("KeyS","ArrowDown")+Le.sy,e=Math.hypot(i,t);if(e<.16)return Le.sprint&&!Le.sx&&!Le.sy&&nd(!1),{mag:0,look:je.yaw};let n=Math.min(1,e),s=Le.sprint||ni("ShiftLeft","ShiftRight")?$c.sprint:Nh||n<.62?$c.walk*Q(n*1.7,.62,1):$c.jog;return{mag:n,dir:se(je.yaw-Math.atan2(i,t)),pace:s,look:je.yaw}}var GM=()=>({steer:Q(ni("KeyA","ArrowLeft")-ni("KeyD","ArrowRight")-Math.sign(Le.sx)*Math.abs(Le.sx)**1.4,-1,1),gas:Math.max(ni("KeyW","ArrowUp"),Le.gas),brake:Math.max(ni("KeyS","ArrowDown"),Le.brake),hand:ni("Space")}),As,ts,Rs,Lh,yn,Dh,O0=0,$f=0,Qf=Cs.has("step"),gi=[],ii={control:0,sharp:0,kb:0,fps:0},S0=[-14,15.9,Math.PI/2],k0=()=>performance.getEntriesByType("resource").concat(performance.getEntriesByType("navigation")).reduce((i,t)=>i+(t.encodedBodySize||0),0)/1024,kh=()=>{_n.reset(),Ut.act.done=null,Ut.root(null),Ut.mode="foot",Ut.ride=Ut.auto=null,Rs.reset(...S0);for(let i of gi)i.home&&(i.drive.reset(...i.home),i.car.setDoor(0));je.yaw=S0[2],je.pitch=.13,je.snap(Ut),za()},ro=new aa(16773336,0,60,.52,.7,1.1);ei.add(ro,ro.target);function WM(){let i=new sh(Df),t=new rh(hr),e=[-9,13.32,Math.PI/2],n={ready:!1,drive:i,car:t,home:e,slab:Dh.slab(ei,2.5,5.7)};return i.reset(...e),ei.add(t.root),Yn.add(i.body),gi.push(n),n}async function qM(){let i=[_m(),fi("assets/motion.bin"),vm()];yn=new Jc(ei,Bn,hr),Ym(yn),As=new vh(yn,hr);let[t,e,n]=await Promise.all(i);Lh=Am(e),ts=new Gc(t,n),Rs=new Zc(Lh,ts.rig),ei.add(ts.root),Dh=new jc(ei),Ut=new ch(Rs,ts),Ut.motion=Lh,co=new bh(Ba),jf=new Sh(Ut,ei),_n=new Th({game:co,use:jf,player:Ut,world:yn,hero:ts,audio:He,say:s=>Kf(s),rides:gi,cam:je}),Ut.on={use:()=>Oh(),seated:()=>{},asleep:()=>_n.night(),lost:()=>Kf("Something is in the way."),latch:s=>He.door(s),enter:za,drive:za,exit:za,foot:s=>{za(),_n.left(s)},blocked:()=>Kf("There is something right beside the door. Move the car a little.")},WM(),kh(),Qf||(yn.rate=40),Uh(1/60),Bn.render(ei,xi),ii.control=performance.now(),performance.mark("p1-control"),ii.kb=k0(),Fh.classList.add("ready"),Qf||requestAnimationFrame(H0),XM().catch(s=>console.error(s))}var Ah=()=>new Promise(i=>setTimeout(i,Qf?0:40));async function XM(){let i=gi[0];await i.car.far(),i.ready=!0;for(let t of $m(yn,hr))await Ah();await ts.folds(),await Ah(),ts.round(),await Ah(),Cs.has("light")||(await i.car.near(),await Ah(),await ts.sharp(hr?8:4)),Cs.has("empty")||await As.load(Lh),ii.sharp=performance.now(),performance.mark("p1-detail"),ii.kbAll=k0(),KM.detail=!0,od()}var E0="",T0="",td=0,A0=0,R0="",YM=i=>{if((A0-=i)>0)return;A0=.3;let t=co.s,e=`${B0()}, day ${t.day}
${Ts(t.money)}
Energy ${Math.round(t.energy)}`;e!==R0&&(re("hud").textContent=R0=e)},Kf=i=>{re("say").textContent=i,re("say").classList.add("on"),document.documentElement.classList.add("saying"),td=3.2};function ZM(){return Ut.mode==="drive"?Ut.stopping?"":"Get out":Ut.mode==="use"?_n.canRise()?"Get up":"":Ut.mode!=="foot"||Ut.auto?"":_n.near()||(Ut.near(gi)?"Get in":"")}function sd(){if(xn.open)return;if(Ut.mode==="drive"){Ut.exit();return}if(Ut.mode==="use"){_n.rise();return}if(Ut.mode!=="foot")return;if(Ut.auto){Ut.cancel();return}if(_n.near()){_n.go();return}let i=Ut.near(gi);i&&Ut.approach(i)}function za(){let i=Ut.mode;Fh.classList.toggle("drive",i==="drive"),Oh()}var C0=0,I0=[0,0];function Uh(i,t=VM(),e=GM()){let n=Ut.mode==="drive";xn.open&&(t={mag:0,look:je.yaw},e={steer:0,gas:0,brake:n?1:0,hand:1}),[t,e]=_n.limit(t,e);for(let c of gi){let l=c===Ut.ride&&n;c.drive.update(i,l?Ut.stopping?{steer:e.steer,gas:0,brake:.7,hand:0,still:1}:e:{steer:0,gas:0,brake:0,hand:1,still:1}),c.drive.lights=l||c===Ut.ride?L0?+(yn.lit>.35):Ih:0}(t.mag||e.gas)&&!w0&&(w0=!0,Fh.classList.add("moved")),Ut.update(i,t,e);for(let c of gi){c.car.update(c.drive);let l=c.drive;c.slab.position.set(l.x,Ht(l.x,l.z)+.006,l.z),c.slab.rotation.y=l.yaw,c===Ut.ride&&c.car.instruments({kmh:l.kmh,gear:Ut.mode==="drive"?l.gear<0?"R":"D":"P",clock:B0(),fuel:Math.round(co.s.fuel)+" L"})}As.update(i,xi,Ut,gi,n),je.drag=es.size>0,je.update(i,Ut,ni("KeyQ","Comma")-ni("Period"));let s=Ut.mode==="foot";Dh.show(s);for(let c of gi)c.car.mats[2].opacity=c===Ut.ride&&je.inside?.1:.4;s&&Dh.update(Rs),yn.shadowSize(n?15:7.5);let r={x:Ut.x,y:Ut.y,z:Ut.z};yn.indoors=Cn.some(c=>r.x>c.x0-.2&&r.x<c.x1+.2&&r.z>c.z0-.3&&r.z<c.z1),Zm(yn,i,As.ready?[r,...As.people.list.map(c=>c.p)]:[r]),yn.update(i,r,xi.position),As.draw(i,xi),$M(i,n,e),_n.tick(i),co.clock(yn.hour);let o=ZM();o!==E0&&(E0=o,re("b-act").hidden=!o,re("b-act").firstChild.textContent=o);let a=_n.item();if(a!==T0&&(T0=a,re("b-item").hidden=!a,re("b-item").firstChild.textContent=a),YM(i),td>0&&(td-=i)<=0&&(re("say").classList.remove("on"),document.documentElement.classList.remove("saying")),n){let c=String(Math.round(Ut.ride.drive.kmh));re("v").textContent!==c&&(re("v").textContent=c)}}var B0=()=>{let i=yn.hour,t=Math.floor(i%1*60);return`${Math.floor(i)}:${String(t).padStart(2,"0")}`};function $M(i,t){let e=Ut.ride,n=e?.drive;if(n){let[s,r]=Ss(n,0,2.6),[o,a]=Ss(n,0,18);ro.position.set(s,n.y+.95,r),ro.target.position.set(o,n.y-.2,a),ro.intensity=n.lights?60:0,n.hit>1.2&&C0<.1&&He.crash(n.hit),C0=n.hit}else ro.intensity=0;Ut.mode==="foot"&&Rs.feet.forEach((s,r)=>{let o=+s.lock;o&&!I0[r]&&Rs.speed>.4&&He.step(Q(Rs.speed/2.5,.4,1.6)),I0[r]=o}),He.update({rpm:n?n.rpm:0,thr:n?n.thr:0,v:n?Math.abs(n.u):0,skid:n?Q(n.skid||0,0,1):0,car:t,cabin:t&&je.view,sea:Q(1-(Ut.z+5)/40,0,1),rain:yn.w.rain,city:1,hum:As.hum||0})}var Rh=0,Ch=0,Jf=0;function H0(i){requestAnimationFrame(H0);let t=$f?(i-$f)/1e3:1/60;$f=i,Uh(Q(t,.001,.1)),Bn.render(ei,xi),O0++,Rh+=t,Jf++,Rh>.5&&(ii.fps=Jf/Rh,Rh=Jf=0,od(),Ch=ii.fps<45?Ch+1:0,Ch>3&&oo>.8&&!Cs.has("q")&&(oo=Math.max(.75,oo*.85),Ch=0,ed()))}var rd=()=>{let i=re("stats");i.hidden=!i.hidden,re("b-stats").setAttribute("aria-expanded",!i.hidden),od()};re("b-stats").onclick=rd;re("b-reset").onclick=()=>kh();function od(){if(re("stats").hidden)return;let i=Bn.info.render;re("s-ctl").textContent=(ii.control/1e3).toFixed(2)+" s",re("s-kb").textContent=Math.round(ii.kb)+" KB",re("s-all").textContent=ii.kbAll?Math.round(ii.kbAll)+" KB":"arriving",re("s-fps").textContent=Math.round(ii.fps)+" fps",re("s-tri").textContent=Math.round(i.triangles/1e3)+"k in "+i.calls+" draws",re("s-res").textContent=Math.round(Oa*oo)+" \xD7 "+Math.round(ao*oo)}Cs.has("stats")&&rd();var KM=window.__p1={stat:ii,cam:je,camera:xi,scene:ei,renderer:Bn,keys:Ha,inp:Le,rides:gi,audio:He,action:sd,spawn:kh,step:(i,t,e)=>{Uh(i,t,e),Bn.render(ei,xi)},draw:()=>Bn.render(ei,xi),sim:(i,t,e)=>{for(let n=0;n<i;n++)Uh(1/60,t,e)},get player(){return Ut},get world(){return yn},get mover(){return Rs},get hero(){return ts},get life(){return As},get game(){return co},get use(){return jf},get deeds(){return _n},sheet:xn,get frames(){return O0},collide:dn,detail:!1};qM().catch(i=>{console.error(i),re("fail").hidden=!1});
