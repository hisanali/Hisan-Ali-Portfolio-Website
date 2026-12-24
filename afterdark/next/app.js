/* three.js: MIT, copyright three.js authors. Built from src/ by build.mjs */
var Wf=0,kh=1,qf=2;var Oo=1,pl=2,ei=3,pi=0,Ye=1,Ze=2,xi=0,ps=1,Bo=2,Hh=3,Vh=4,Xf=5,Vi=100,Yf=101,Zf=102,Jf=103,$f=104,Kf=200,Qf=201,jf=202,td=203,Ba=204,za=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,ml=0,gl=1,xl=2,ms=3,_l=4,yl=5,vl=6,Ml=7,Gh=0,hd=1,ud=2,_i=0,fd=1,dd=2,pd=3,Sl=4,md=5,gd=6,xd=7,Ah="attached",_d="detached",Wh=300,bs=301,ws=302,bl=303,wl=304,zo=306,Gi=1e3,Hi=1001,ka=1002,un=1003,yd=1004;var ko=1005;var Vn=1006,El=1007;var ni=1008;var Xn=1009,qh=1010,Xh=1011,fr=1012,Tl=1013,Ji=1014,Ln=1015,dr=1016,Al=1017,Rl=1018,pr=1020,Yh=35902,Zh=35899,Jh=1021,$h=1022,Tn=1023,nr=1026,mr=1027,Cl=1028,Il=1029,Kh=1030,Pl=1031;var Ll=1033,Ho=33776,Vo=33777,Go=33778,Wo=33779,Dl=35840,Ul=35841,Fl=35842,Nl=35843,Ol=36196,Bl=37492,zl=37496,kl=37808,Hl=37809,Vl=37810,Gl=37811,Wl=37812,ql=37813,Xl=37814,Yl=37815,Zl=37816,Jl=37817,$l=37818,Kl=37819,Ql=37820,jl=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,rc=36285,oc=36286;var Kr=2300,Ha=2301,Oa=2302,Rh=2400,Ch=2401,Ih=2402;var vd=3200,Md=3201;var Qh=0,Sd=1,yi="",Le="srgb",gs="srgb-linear",Qr="linear",he="srgb";var ds=7680;var Ph=519,bd=512,wd=513,Ed=514,jh=515,Td=516,Ad=517,Rd=518,Cd=519,Lh=35044;var tu="300 es",Hn=2e3,jr=2001;var mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,to=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function bm(i,t){return(i%t+t)%t}function $c(i,t,e){return(1-e)*i+e*t}function Br(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),T=Math.atan2(M,p*y);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}let _=a*y;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kc.copy(this).projectOnVector(t),this.sub(Kc)}reflect(t){return this.sub(Kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new D,af=new Ne,zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],M=s[2],T=s[5],R=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*m+a*v+c*T,r[6]=o*p+a*_+c*R,r[1]=l*x+h*y+u*M,r[4]=l*m+h*v+u*T,r[7]=l*p+h*_+u*R,r[2]=f*x+d*y+g*M,r[5]=f*m+d*v+g*T,r[8]=f*p+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qc.makeScale(t,e)),this}rotate(t){return this.premultiply(Qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new zt;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=eo("canvas");return i.style.display="block",i}var lf={};function ir(i){i in lf||(lf[i]=!0,console.warn(i))}function Pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cf=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:he,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var ee=wm();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=eo("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Em=0,sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jc(s[o].image)):r.push(jc(s[o]))}else r=jc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tm=0,th=new D,qe=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hi,s=Hi,r=Vn,o=ni,a=Tn,c=Xn,l=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Es(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(th).x}get height(){return this.source.getSize(th).y}get depth(){return this.source.getSize(th).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Wh;qe.DEFAULT_ANISOTROPY=1;var te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(d+1)/2,M=(p+1)/2,T=(h+f)/4,R=(u+x)/4,P=(g+m)/4;return v>_&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=R/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=P/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=R/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},no=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),da.subVectors(this.max,zr),Vs.subVectors(t.a,zr),Gs.subVectors(t.b,zr),Ws.subVectors(t.c,zr),Ui.subVectors(Gs,Vs),Fi.subVectors(Ws,Gs),cs.subVectors(Vs,Ws);let e=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-cs.z,cs.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,cs.z,0,-cs.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-cs.y,cs.x,0];return!eh(e,Vs,Gs,Ws,da)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,Vs,Gs,Ws,da))?!1:(pa.crossVectors(Ui,Fi),e=[pa.x,pa.y,pa.z],eh(e,Vs,Gs,Ws,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,fa=new Gn,Vs=new D,Gs=new D,Ws=new D,Ui=new D,Fi=new D,cs=new D,zr=new D,da=new D,pa=new D,hs=new D;function eh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hs.fromArray(i,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),c=t.dot(hs),l=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Am=new Gn,kr=new D,nh=new D,Sn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(nh)),this.expandByPoint(kr.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ci=new D,ih=new D,ma=new D,Ni=new D,sh=new D,ga=new D,rh=new D,rr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ih.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),a=Ni.dot(this.direction),c=-Ni.dot(ma),l=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ih).addScaledVector(ma,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){sh.subVectors(e,t),ga.subVectors(n,t),rh.crossVectors(sh,ga);let o=this.direction.dot(rh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);let c=a*this.direction.dot(ga.crossVectors(Ni,ga));if(c<0)return null;let l=a*this.direction.dot(sh.cross(Ni));if(l<0||c+l>o)return null;let h=-a*Ni.dot(rh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rm,t,Cm)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Oi.crossVectors(n,vn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Oi.crossVectors(n,vn)),Oi.normalize(),xa.crossVectors(vn,Oi),s[0]=Oi.x,s[4]=xa.x,s[8]=vn.x,s[1]=Oi.y,s[5]=xa.y,s[9]=vn.y,s[2]=Oi.z,s[6]=xa.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],M=n[15],T=s[0],R=s[4],P=s[8],w=s[12],b=s[1],A=s[5],I=s[9],N=s[13],B=s[2],V=s[6],k=s[10],X=s[14],U=s[3],W=s[7],$=s[11],st=s[15];return r[0]=o*T+a*b+c*B+l*U,r[4]=o*R+a*A+c*V+l*W,r[8]=o*P+a*I+c*k+l*$,r[12]=o*w+a*N+c*X+l*st,r[1]=h*T+u*b+f*B+d*U,r[5]=h*R+u*A+f*V+d*W,r[9]=h*P+u*I+f*k+d*$,r[13]=h*w+u*N+f*X+d*st,r[2]=g*T+x*b+m*B+p*U,r[6]=g*R+x*A+m*V+p*W,r[10]=g*P+x*I+m*k+p*$,r[14]=g*w+x*N+m*X+p*st,r[3]=y*T+v*b+_*B+M*U,r[7]=y*R+v*A+_*V+M*W,r[11]=y*P+v*I+_*k+M*$,r[15]=y*w+v*N+_*X+M*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,v=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,M=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,T=e*y+n*v+s*_+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=y*R,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*R,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*R,t[4]=v*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=_*R,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*R,t[12]=M*R,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=c*l,v=c*h,_=c*u,M=n.x,T=n.y,R=n.z;return s[0]=(1-(x+p))*M,s[1]=(d+_)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(m-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),a=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Hn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===jr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Hn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===jr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qs=new D,zn=new Dt,Rm=new D(0,0,0),Cm=new D(1,1,1),Oi=new D,xa=new D,vn=new D,uf=new Dt,ff=new Ne,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,df=new D,Xs=new Ne,hi=new Dt,_a=new D,Hr=new D,Pm=new D,Lm=new Ne,pf=new D(1,0,0),mf=new D(0,1,0),gf=new D(0,0,1),xf={type:"added"},Dm={type:"removed"},Ys={type:"childadded",child:null},oh={type:"childremoved",child:null},De=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Xe,n=new Ne,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new zt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Hr,_a,this.up):hi.lookAt(_a,Hr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(hi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,Pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new D(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new D,ui=new D,ah=new D,fi=new D,Zs=new D,Js=new D,_f=new D,lh=new D,ch=new D,hh=new D,uh=new te,fh=new te,dh=new te,ki=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ui.subVectors(n,e),ah.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(ui),c=kn.dot(ah),l=ui.dot(ui),h=ui.dot(ah),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(t,e),fh.fromBufferAttribute(t,n),dh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ui.subVectors(t,e),kn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),kn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),Js.subVectors(r,n),lh.subVectors(t,n);let c=Zs.dot(lh),l=Js.dot(lh);if(c<=0&&l<=0)return e.copy(n);ch.subVectors(t,s);let h=Zs.dot(ch),u=Js.dot(ch);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Zs,o);hh.subVectors(t,r);let d=Zs.dot(hh),g=Js.dot(hh);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Js,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return _f.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(_f,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=bm(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ee.workingToColorSpace(Qe.copy(this),t),Math.round(Zt(Qe.r*255,0,255))*65536+Math.round(Zt(Qe.g*255,0,255))*256+Math.round(Zt(Qe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Le){ee.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(ya);let n=$c(Bi.h,ya.h,e),s=$c(Bi.s,ya.s,e),r=$c(Bi.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ft;Ft.NAMES=Ld;var Um=0,gi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ps,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=za,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new D,va=new dt,Fm=0,ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)va.fromBufferAttribute(this,e),va.applyMatrix3(t),this.setXY(e,va.x,va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Br(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Br(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Br(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Br(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Br(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}};var so=class extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ro=class extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nm=0,In=new Dt,mh=new De,$s=new D,Mn=new Gn,Vr=new Gn,Ve=new D,ge=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?ro:so)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(Mn.min,Vr.min),Mn.expandByPoint(Ve),Ve.addVectors(Mn.max,Vr.max),Mn.expandByPoint(Ve)):(Mn.expandByPoint(Vr.min),Mn.expandByPoint(Vr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ve.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(t,l),Ve.add($s)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new D,c[P]=new D;let l=new D,h=new D,u=new D,f=new dt,d=new dt,g=new dt,x=new D,m=new D;function p(P,w,b){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(x),a[w].add(x),a[b].add(x),c[P].add(m),c[w].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){let b=y[P],A=b.start,I=b.count;for(let N=A,B=A+I;N<B;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new D,_=new D,M=new D,T=new D;function R(P){M.fromBufferAttribute(s,P),T.copy(M);let w=a[P];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(T,w);let A=_.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,A)}for(let P=0,w=y.length;P<w;++P){let b=y[P],A=b.start,I=b.count;for(let N=A,B=A+I;N<B;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new Dt,us=new rr,Ma=new Sn,vf=new D,Sa=new D,ba=new D,wa=new D,gh=new D,Ea=new D,Mf=new D,Ta=new D,ce=class extends De{constructor(t=new ge,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(gh.fromBufferAttribute(u,t),o?Ea.addScaledVector(gh,h):Ea.addScaledVector(gh.sub(e),h))}e.add(Ea)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Ma.containsPoint(us.origin)===!1&&(us.intersectSphere(Ma,vf)===null||us.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),us.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let T=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);s=Aa(this,p,t,n,l,h,u,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Aa(this,o,t,n,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,M=v;_<M;_+=3){let T=_,R=_+1,P=_+2;s=Aa(this,p,t,n,l,h,u,T,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;s=Aa(this,o,t,n,l,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Om(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===pi,a),c===null)return null;Ta.copy(a),Ta.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ta);return l<e.near||l>e.far?null:{distance:l,point:Ta.clone(),object:i}}function Aa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Sa),i.getVertexPosition(c,ba),i.getVertexPosition(l,wa);let h=Om(i,t,e,n,Sa,ba,wa,Mf);if(h){let u=new D;ki.getBarycoord(Mf,Sa,ba,wa,u),s&&(h.uv=ki.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};ki.getNormal(Sa,ba,wa,f.normal),h.face=f,h.barycoord=u}return h}var Wn=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(x,m,p,y,v,_,M,T,R,P,w){let b=_/R,A=M/P,I=_/2,N=M/2,B=T/2,V=R+1,k=P+1,X=0,U=0,W=new D;for(let $=0;$<k;$++){let st=$*A-N;for(let Nt=0;Nt<V;Nt++){let Qt=Nt*b-I;W[x]=Qt*y,W[m]=st*v,W[p]=B,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(Nt/R),u.push(1-$/P),X+=1}}for(let $=0;$<P;$++)for(let st=0;st<R;st++){let Nt=f+st+V*$,Qt=f+st+V*($+1),Jt=f+(st+1)+V*($+1),Mt=f+(st+1)+V*$;c.push(Nt,Qt,Mt),c.push(Qt,Jt,Mt),U+=6}a.addGroup(d,U,w),d+=U,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Bm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var ac={clone:Ts,merge:je},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Bm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oo=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new D,Sf=new dt,bf=new dt,Ge=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,bf),e.subVectors(bf,Sf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,Qs=1,qa=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Ks,Qs,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Ks,Qs,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let c=new Ge(Ks,Qs,t,e);c.layers=this.layers,this.add(c);let l=new Ge(Ks,Qs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ao=class extends qe{constructor(t=[],e=bs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xa=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:xi});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=Vn),new qa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ve=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hm={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var lo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xs=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var wf=new D,Ef=new te,Tf=new te,Vm=new D,Af=new Dt,Ra=new D,xh=new Sn,Rf=new Dt,_h=new rr,co=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Dt,this.bindMatrixInverse=new Dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(s),t.ray.intersectsSphere(xh)!==!1&&(Rf.copy(s).invert(),_h.copy(t.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_h)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new te,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_d?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ef.fromBufferAttribute(s.attributes.skinIndex,t),Tf.fromBufferAttribute(s.attributes.skinWeight,t),wf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Tf.getComponent(r);if(o!==0){let a=Ef.getComponent(r);Af.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vm.copy(wf).applyMatrix4(Af),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ar=class extends De{constructor(){super(),this.isBone=!0,this.type="Bone"}},ho=class extends qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=un,h=un,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cf=new Dt,Gm=new Dt,uo=class i{constructor(t=[],e=[]){this.uuid=Es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Dt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Dt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Gm;Cf.multiplyMatrices(a,e[r]),Cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ho(e,t,t,Tn,Ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ar),this.bones.push(o),this.boneInverses.push(new Dt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},fo=class extends ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new Dt,If=new Dt,Ca=[],Pf=new Gn,Wm=new Dt,Gr=new ce,Wr=new Sn,Wi=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Pf.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Wr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),If.multiplyMatrices(n,js),Gr.matrixWorld=If,Gr.raycast(t,Ca);for(let o=0,a=Ca.length;o<a;o++){let c=Ca[o];c.instanceId=r,c.object=this,e.push(c)}Ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,Cl,Ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yh=new D,qm=new D,Xm=new zt,jn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yh.subVectors(n,e).cross(qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xm.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new Sn,Ym=new dt(.5,.5),Ia=new D,lr=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,p-g,M-y).normalize(),s[1].setComponents(l+o,d+h,p+g,M+y).normalize(),s[2].setComponents(l+a,d+u,p+x,M+v).normalize(),s[3].setComponents(l-a,d-u,p-x,M-v).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,M-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,M-_).normalize(),e===Hn)s[5].setComponents(l+c,d+f,p+m,M+_).normalize();else if(e===jr)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Ym.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ya=class extends gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Za=new D,Ja=new D,Lf=new Dt,qr=new rr,Pa=new Sn,vh=new D,Df=new D,$a=class extends De{constructor(t=new ge,e=new Ya){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Za.fromBufferAttribute(e,s-1),Ja.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Za.distanceTo(Ja);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Lf.copy(s).invert(),qr.copy(t.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),y=h.getX(x+1),v=La(this,t,qr,c,p,y,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=La(this,t,qr,c,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=La(this,t,qr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=La(this,t,qr,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Za.fromBufferAttribute(a,s),Ja.fromBufferAttribute(a,r),e.distanceSqToSegment(Za,Ja,vh,Df)>n)return;vh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(vh);if(!(l<t.near||l>t.far))return{distance:l,point:Df.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Uf=new D,Ff=new D,po=class extends $a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Uf.fromBufferAttribute(e,s),Ff.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uf.distanceTo(Ff);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qi=class extends qe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},mo=class extends qe{constructor(t,e,n=Ji,s,r,o,a=un,c=un,l,h=nr,u=1){if(h!==nr&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},go=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var xo=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function y(){let _=new D,M=new D,T=0,R=(e-t)/n;for(let P=0;P<=r;P++){let w=[],b=P/r,A=b*(e-t)+t;for(let I=0;I<=s;I++){let N=I/s,B=N*c+a,V=Math.sin(B),k=Math.cos(B);M.x=A*V,M.y=-b*n+m,M.z=A*k,u.push(M.x,M.y,M.z),_.set(V,R,k).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-b),w.push(g++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let b=x[w][P],A=x[w+1][P],I=x[w+1][P+1],N=x[w][P+1];(t>0||w!==0)&&(h.push(b,A,N),T+=3),(e>0||w!==r-1)&&(h.push(A,I,N),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){let M=g,T=new dt,R=new D,P=0,w=_===!0?t:e,b=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let B=I/s*c+a,V=Math.cos(B),k=Math.sin(B);R.x=w*k,R.y=m*b,R.z=w*V,u.push(R.x,R.y,R.z),f.push(0,b,0),T.x=V*.5+.5,T.y=k*.5*b+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){let N=M+I,B=A+I;_===!0?h.push(B,B+1,N):h.push(B+1,B,N),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class i extends bn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new Dt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},cr=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ka=class extends cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Da=new D,Mh=new iu,Sh=new iu,bh=new iu,Qa=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Da.subVectors(s[0],s[1]).add(s[0]),l=Da);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Da.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Mh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Sh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),bh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Sh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),bh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Mh.calc(c),Sh.calc(c),bh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Zm(i,t){let e=1-i;return e*e*t}function Jm(i,t){return 2*(1-i)*i*t}function $m(i,t){return i*i*t}function Jr(i,t,e,n){return Zm(i,t)+Jm(i,e)+$m(i,n)}function Km(i,t){let e=1-i;return e*e*e*t}function Qm(i,t){let e=1-i;return 3*e*e*i*t}function jm(i,t){return 3*(1-i)*i*i*t}function t0(i,t){return i*i*i*t}function $r(i,t,e,n,s){return Km(i,t)+Qm(i,e)+jm(i,n)+t0(i,s)}var yo=class extends wn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends wn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($r(t,s.x,r.x,o.x,a.x),$r(t,s.y,r.y,o.y,a.y),$r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends wn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends wn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends wn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends wn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y),Jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,c.x,l.x,h.x,u.x),Nf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Of=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:Qa,CubicBezierCurve:yo,CubicBezierCurve3:ja,EllipseCurve:cr,LineCurve:vo,LineCurve3:tl,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:el,SplineCurve:So}),nl=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Of[s.type]().fromJSON(s))}return this}},bo=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Mo(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new yo(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new So(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new cr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xi=class extends bo{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bo().fromJSON(s))}return this}};function e0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Dd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=o0(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return wo(r,o,e,a,c,l,0),o}function Dd(i,t,e,n,s){let r;if(s===x0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bf(o/n|0,i[o],i[o+1],r);return r&&hr(r,r.next)&&(To(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(hr(e,e.next)||Ee(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&u0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?i0(i,n,s,r):n0(i)){t.push(c.i,i.i,l.i),To(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=s0(_s(i),t),wo(i,t,e,n,s,r,2)):o===2&&r0(i,t,e,n,s,r):wo(_s(i),t,e,n,s,r,1);break}}}function n0(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Yr(s,a,r,c,o,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function i0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Dh(d,g,t,e,n),y=Dh(x,m,t,e,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yr(a,h,c,u,l,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Yr(a,h,c,u,l,f,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Yr(a,h,c,u,l,f,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Yr(a,h,c,u,l,f,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function s0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!hr(n,s)&&Fd(n,e,e.next,s)&&Eo(n,s)&&Eo(s,n)&&(t.push(n.i,e.i,s.i),To(e),To(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function r0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&p0(o,a)){let c=Nd(o,a);o=_s(o,o.next),c=_s(c,c.next),wo(o,t,e,n,s,r,0),wo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function o0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Dd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(d0(l))}s.sort(a0);for(let r=0;r<s.length;r++)e=l0(s[r],e);return e}function a0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function l0(i,t){let e=c0(i,t);if(!e)return t;let n=Nd(e,i);return _s(n,n.next),_s(e,e.next)}function c0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(hr(i,e))return e;do{if(hr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ud(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Eo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&h0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function h0(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function u0(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,f0(s)}function f0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function d0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ud(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Yr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ud(i,t,e,n,s,r,o,a)}function p0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!m0(i,t)&&(Eo(i,t)&&Eo(t,i)&&g0(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||hr(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function hr(i,t){return i.x===t.x&&i.y===t.y}function Fd(i,t,e,n){let s=Fa(Ee(i,t,e)),r=Fa(Ee(i,t,n)),o=Fa(Ee(e,n,i)),a=Fa(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Ua(i,e,t)||r===0&&Ua(i,n,t)||o===0&&Ua(e,i,n)||a===0&&Ua(e,t,n))}function Ua(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fa(i){return i>0?1:i<0?-1:0}function m0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Eo(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function g0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nd(i,t){let e=Uh(i.i,i.x,i.y),n=Uh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bf(i,t,e,n){let s=Uh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function x0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fh=class{static triangulate(t,e,n=2){return e0(t,e,n)}},er=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zf(t),kf(n,t);let o=t.length;e.forEach(zf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,kf(n,e[c]);let a=Fh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function zf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ur=class i extends ge{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new dt,d=new D,g=new D,x=new D,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=e;y++){let v=n+y*h*s,_=Math.sin(v),M=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*M,o.push(u.x,u.y,u.z),f.x=y/e,f.y=T/(t.length-1),a.push(f.x,f.y);let R=c[3*T+0]*_,P=c[3*T+1],w=c[3*T+0]*M;l.push(R,P,w)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,M=_,T=_+t.length,R=_+t.length+1,P=_+1;r.push(M,T,P),r.push(R,P,T)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var fn=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),M=y+1+l*(p+1),T=y+1+l*p;d.push(v,_,T),d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ys=class i extends ge{constructor(t=new Xi([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(r,3)),this.setAttribute("uv",new Gt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;er.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];er.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=er.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],v=y[0]+u,_=y[1]+u,M=y[2]+u;n.push(v,_,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function _0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var qn=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let T=M/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=h[p][y+1],_=h[p][y],M=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,T),(p!==n-1||c<Math.PI)&&d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vs=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ue=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ao=class extends Ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var il=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Na(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,a=2*e-n;break;case Ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ch:o=t,c=2*n-e;break;case Ih:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+v*o[c+M]+_*o[u+M];return r}},ol=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},al=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Na(e,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Na(t.times,Array),values:Na(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&y0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ha;var Yi=class extends En{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Kr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ne.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ro=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends En{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Kr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Od=new fl,Co=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Io=class extends Ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wh=new Dt,Hf=new D,Vf=new D,Po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nh=class extends Po{constructor(){super(new Ge(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=to*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Lo=class extends Ss{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Gf=new Dt,Xr=new D,Eh=new D,Oh=class extends Po{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),Eh.copy(n.position),Eh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Eh),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf,n.coordinateSystem,n.reversedDepth)}},Do=class extends Ss{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Uo=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bh=class extends Po{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends Ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Th=new WeakMap,No=class extends Co{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Zr.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{if(Th.has(o)===!0)s&&s(Th.get(o)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(l),r.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zr.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Th.set(c,l),Zr.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});Zr.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dl=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var su="\\[\\]\\.:\\/",v0=new RegExp("["+su+"]","g"),ru="[^"+su+"]",M0="[^"+su.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",ru),b0=/(WCOD+)?/.source.replace("WCOD",M0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),T0=new RegExp("^"+S0+b0+w0+E0+"$"),A0=["material","materials","bones","map"],zh=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(t){let e=T0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=zh;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);function ou(i,t,e,n){let s=R0(n);switch(e){case Jh:return i*t;case Cl:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case Kh:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case $h:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Ll:return i*t*4/s.components*s.byteLength;case Ho:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Dl:case Fl:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function R0(i){switch(i){case Xn:case qh:return{byteLength:1,components:1};case fr:case Xh:case dr:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Ji:case Tl:case Ln:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ap(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,q0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`struct PhysicalMaterial {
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
}`,Ig=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,Bx=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,qx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,Qx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,e_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:N0,aomap_fragment:O0,aomap_pars_fragment:B0,batching_pars_vertex:z0,batching_vertex:k0,begin_vertex:H0,beginnormal_vertex:V0,bsdfs:G0,iridescence_fragment:W0,bumpmap_pars_fragment:q0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:J0,color_fragment:$0,color_pars_fragment:K0,color_pars_vertex:Q0,color_vertex:j0,common:tg,cube_uv_reflection_fragment:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:ag,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:fg,envmap_physical_pars_fragment:bg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:yg,lights_lambert_fragment:vg,lights_lambert_pars_fragment:Mg,lights_pars_begin:Sg,lights_toon_fragment:wg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Ig,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Ng,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:zg,map_particle_pars_fragment:kg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Gg,morphcolor_vertex:Wg,morphnormal_vertex:qg,morphtarget_pars_vertex:Xg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:$g,normal_pars_vertex:Kg,normal_vertex:Qg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:rx,premultiplied_alpha_fragment:ox,project_vertex:ax,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:dx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:xx,skinning_vertex:_x,skinnormal_vertex:yx,specularmap_fragment:vx,specularmap_pars_fragment:Mx,tonemapping_fragment:Sx,tonemapping_pars_fragment:bx,transmission_fragment:wx,transmission_pars_fragment:Ex,uv_pars_fragment:Tx,uv_pars_vertex:Ax,uv_vertex:Rx,worldpos_vertex:Cx,background_vert:Ix,background_frag:Px,backgroundCube_vert:Lx,backgroundCube_frag:Dx,cube_vert:Ux,cube_frag:Fx,depth_vert:Nx,depth_frag:Ox,distanceRGBA_vert:Bx,distanceRGBA_frag:zx,equirect_vert:kx,equirect_frag:Hx,linedashed_vert:Vx,linedashed_frag:Gx,meshbasic_vert:Wx,meshbasic_frag:qx,meshlambert_vert:Xx,meshlambert_frag:Yx,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:$x,meshnormal_frag:Kx,meshphong_vert:Qx,meshphong_frag:jx,meshphysical_vert:t_,meshphysical_frag:e_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:r_,shadow_vert:o_,shadow_frag:a_,sprite_vert:l_,sprite_frag:c_},lt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},ii={basic:{uniforms:je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:je([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:je([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:je([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:je([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:je([lt.points,lt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:je([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:je([lt.common,lt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:je([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:je([lt.sprite,lt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:je([lt.common,lt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:je([lt.lights,lt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};ii.physical={uniforms:je([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var lc={r:0,b:0,g:0},As=new Xe,h_=new Dt;function u_(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===zo)?(h===void 0&&(h=new ce(new Wn(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ts(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(_.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(As)),h.material.toneMapped=ee.getTransfer(M.colorSpace)!==he,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ce(new fn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ts(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ee.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(lc,nu(i)),n.buffers.color.setClear(lc.r,lc.g,lc.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function f_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,A,I,N,B){let V=!1,k=u(N,I,A);r!==k&&(r=k,l(r.object)),V=d(b,N,I,B),V&&g(b,N,I,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(b,A,I,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,A,I){let N=I.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let V=B[A.id];V===void 0&&(V={},B[A.id]=V);let k=V[N];return k===void 0&&(k=f(c()),V[N]=k),k}function f(b){let A=[],I=[],N=[];for(let B=0;B<e;B++)A[B]=0,I[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:N,object:b,attributes:{},index:null}}function d(b,A,I,N){let B=r.attributes,V=A.attributes,k=0,X=I.getAttributes();for(let U in X)if(X[U].location>=0){let $=B[U],st=V[U];if(st===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),$===void 0||$.attribute!==st||st&&$.data!==st.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function g(b,A,I,N){let B={},V=A.attributes,k=0,X=I.getAttributes();for(let U in X)if(X[U].location>=0){let $=V[U];$===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let st={};st.attribute=$,$&&$.data&&(st.data=$.data),B[U]=st,k++}r.attributes=B,r.attributesNum=k,r.index=N}function x(){let b=r.newAttributes;for(let A=0,I=b.length;A<I;A++)b[A]=0}function m(b){p(b,0)}function p(b,A){let I=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;I[b]=1,N[b]===0&&(i.enableVertexAttribArray(b),N[b]=1),B[b]!==A&&(i.vertexAttribDivisor(b,A),B[b]=A)}function y(){let b=r.newAttributes,A=r.enabledAttributes;for(let I=0,N=A.length;I<N;I++)A[I]!==b[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function v(b,A,I,N,B,V,k){k===!0?i.vertexAttribIPointer(b,A,I,B,V):i.vertexAttribPointer(b,A,I,N,B,V)}function _(b,A,I,N){x();let B=N.attributes,V=I.getAttributes(),k=A.defaultAttributeValues;for(let X in V){let U=V[X];if(U.location>=0){let W=B[X];if(W===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){let $=W.normalized,st=W.itemSize,Nt=t.get(W);if(Nt===void 0)continue;let Qt=Nt.buffer,Jt=Nt.type,Mt=Nt.bytesPerElement,Z=Jt===i.INT||Jt===i.UNSIGNED_INT||W.gpuType===Tl;if(W.isInterleavedBufferAttribute){let Q=W.data,ct=Q.stride,Ct=W.offset;if(Q.isInstancedInterleavedBuffer){for(let gt=0;gt<U.locationSize;gt++)p(U.location+gt,Q.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let gt=0;gt<U.locationSize;gt++)m(U.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let gt=0;gt<U.locationSize;gt++)v(U.location+gt,st/U.locationSize,Jt,$,ct*Mt,(Ct+st/U.locationSize*gt)*Mt,Z)}else{if(W.isInstancedBufferAttribute){for(let Q=0;Q<U.locationSize;Q++)p(U.location+Q,W.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Q=0;Q<U.locationSize;Q++)m(U.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Q=0;Q<U.locationSize;Q++)v(U.location+Q,st/U.locationSize,Jt,$,st*Mt,st/U.locationSize*Q*Mt,Z)}}else if(k!==void 0){let $=k[X];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(U.location,$);break;case 3:i.vertexAttrib3fv(U.location,$);break;case 4:i.vertexAttrib4fv(U.location,$);break;default:i.vertexAttrib1fv(U.location,$)}}}}y()}function M(){P();for(let b in n){let A=n[b];for(let I in A){let N=A[I];for(let B in N)h(N[B].object),delete N[B];delete A[I]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let I in A){let N=A[I];for(let B in N)h(N[B].object),delete N[B];delete A[I]}delete n[b.id]}function R(b){for(let A in n){let I=n[A];if(I[b.id]===void 0)continue;let N=I[b.id];for(let B in N)h(N[B].object),delete N[B];delete I[b.id]}}function P(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function d_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function p_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Tn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ln&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:M,maxSamples:T}}function m_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let M=0;M!==v;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function g_(i){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=bs:a===wl&&(o.mapping=ws),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===wl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xr=4,Bd=[.125,.215,.35,.446,.526,.582],Is=20,au=new Uo,zd=new Ft,lu=null,cu=0,hu=0,uu=!1,Cs=(1+Math.sqrt(5))/2,gr=1/Cs,kd=[new D(-Cs,gr,0),new D(Cs,gr,0),new D(-gr,0,Cs),new D(gr,0,Cs),new D(0,Cs,-gr),new D(0,Cs,gr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],x_=new D,yr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=x_}=r;lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lu,cu,hu),this._renderer.xr.enabled=uu,t.scissorTest=!1,cc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lu=this._renderer.getRenderTarget(),cu=this._renderer.getActiveCubeFace(),hu=this._renderer.getActiveMipmapLevel(),uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:dr,format:Tn,colorSpace:gs,depthBuffer:!1},s=Hd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=__(r)),this._blurMaterial=y_(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,au)}_sceneToCubeUV(t,e,n,s,r){let c=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(zd),u.toneMapping=_i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Pn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new ce(new Wn,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(zd),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;cc(s,_*M,v>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===bs||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;cc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,au)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kd[(s-r-1)%kd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let p=[],y=0;for(let R=0;R<Is;++R){let P=R/x,w=Math.exp(-P*P/2);p.push(w),R===0?y+=w:R<m&&(y+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[s],M=3*_*(s>v-xr?s-v+xr:0),T=4*(this._cubeSize-_);cc(e,M,T,3*_,2*_),c.setRenderTarget(e),c.render(u,au)}};function __(i){let t=[],e=[],n=[],s=i,r=i-xr+1+Bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-xr?c=Bd[o-i+xr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,P=T>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(w,x*g*T),v.set(f,m*g*T);let b=[T,T,T,T,T,T];_.set(b,p*g*T)}let M=new ge;M.setAttribute("position",new ie(y,x)),M.setAttribute("uv",new ie(v,m)),M.setAttribute("faceIndex",new ie(_,p)),t.push(M),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hd(i,t,e){let n=new ti(i,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function y_(i,t,e){let n=new Float32Array(Is),s=new D(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Vd(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Gd(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function v_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===bl||c===wl,h=c===bs||c===ws;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new yr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new yr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function M_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let M=y[v+0],T=y[v+1],R=y[v+2];f.push(M,T,T,R,R,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let M=v+0,T=v+1,R=v+2;f.push(M,T,T,R,R,M)}}else return;let m=new(eu(f)?ro:so)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function b_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function w_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function E_(i,t,e){let n=new WeakMap,s=new te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*M*4*u),R=new no(T,_,M,u);R.type=Ln,R.needsUpdate=!0;let P=v*4;for(let b=0;b<u;b++){let A=m[b],I=p[b],N=y[b],B=_*M*4*b;for(let V=0;V<A.count;V++){let k=V*P;d===!0&&(s.fromBufferAttribute(A,V),T[B+k+0]=s.x,T[B+k+1]=s.y,T[B+k+2]=s.z,T[B+k+3]=0),g===!0&&(s.fromBufferAttribute(I,V),T[B+k+4]=s.x,T[B+k+5]=s.y,T[B+k+6]=s.z,T[B+k+7]=0),x===!0&&(s.fromBufferAttribute(N,V),T[B+k+8]=s.x,T[B+k+9]=s.y,T[B+k+10]=s.z,T[B+k+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new dt(_,M)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function T_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var lp=new qe,Wd=new mo(1,1),cp=new no,hp=new Wa,up=new ao,qd=[],Xd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fc(i,t){let e=Xd[t];e===void 0&&(e=new Int32Array(t),Xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function A_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Be(e,n)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),Be(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Be(e,n)}}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wd.compareFunction=jh,r=Wd):r=lp,e.setTexture2D(t||r,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hp,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||up,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cp,s)}function X_(i){switch(i){case 5126:return A_;case 35664:return R_;case 35665:return C_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return N_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return q_}}function Y_(i,t){i.uniform1fv(this.addr,t)}function Z_(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function J_(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function $_(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function K_(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q_(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function j_(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t1(i,t){i.uniform1iv(this.addr,t)}function e1(i,t){i.uniform2iv(this.addr,t)}function n1(i,t){i.uniform3iv(this.addr,t)}function i1(i,t){i.uniform4iv(this.addr,t)}function s1(i,t){i.uniform1uiv(this.addr,t)}function r1(i,t){i.uniform2uiv(this.addr,t)}function o1(i,t){i.uniform3uiv(this.addr,t)}function a1(i,t){i.uniform4uiv(this.addr,t)}function l1(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lp,r[o])}function c1(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hp,r[o])}function h1(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||up,r[o])}function u1(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cp,r[o])}function f1(i){switch(i){case 5126:return Y_;case 35664:return Z_;case 35665:return J_;case 35666:return $_;case 35674:return K_;case 35675:return Q_;case 35676:return j_;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}var du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=X_(e.type)}},pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f1(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function $d(i,t){i.seq.push(t),i.map[t.id]=t}function d1(i,t,e){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),o=fu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$d(e,l===void 0?new du(a,i,t):new pu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new mu(a),$d(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var p1=37297,m1=0;function g1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qd=new zt;function x1(i){ee._getMatrix(Qd,ee.workingColorSpace,i);let t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+g1(i.getShaderSource(t),a)}else return r}function _1(i,t){let e=x1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y1(i,t){let e;switch(t){case fd:e="Linear";break;case dd:e="Reinhard";break;case pd:e="Cineon";break;case Sl:e="ACESFilmic";break;case gd:e="AgX";break;case xd:e="Neutral";break;case md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new D;function v1(){ee.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function S1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qo(i){return i!==""}function tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(i){return i.replace(w1,T1)}var E1=new Map;function T1(i,t){let e=Xt[t];if(e===void 0){let n=E1.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gu(e)}var A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(A1,R1)}function R1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function C1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function I1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case ws:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function L1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gh:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function D1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=C1(e),l=I1(e),h=P1(e),u=L1(e),f=D1(e),d=M1(e),g=S1(r),x=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(m=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Xt.tonemapping_pars_fragment:"",e.toneMapping!==_i?y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,_1("linearToOutputTexel",e.outputColorSpace),v1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=gu(o),o=tp(o,e),o=ep(o,e),a=gu(a),a=tp(a,e),a=ep(a,e),o=np(o),a=np(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,M=Kd(s,s.VERTEX_SHADER,v),T=Kd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(T)||"",V=I.trim(),k=N.trim(),X=B.trim(),U=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,T);else{let $=jd(s,M,"vertex"),st=jd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+$+`
`+st)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||X==="")&&(W=!1);W&&(A.diagnostics={runnable:U,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(M),s.deleteShader(T),P=new _r(s,x),w=b1(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,p1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var F1=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=F1++,this.code=t,this.usedTimes=0}};function N1(i,t,e,n,s,r,o){let a=new io,c=new xu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,A,I,N){let B=I.fog,V=N.geometry,k=w.isMeshStandardMaterial?I.environment:null,X=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),U=X&&X.mapping===zo?X.image.height:null,W=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let $=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=$!==void 0?$.length:0,Nt=0;V.morphAttributes.position!==void 0&&(Nt=1),V.morphAttributes.normal!==void 0&&(Nt=2),V.morphAttributes.color!==void 0&&(Nt=3);let Qt,Jt,Mt,Z;if(W){let le=ii[W];Qt=le.vertexShader,Jt=le.fragmentShader}else Qt=w.vertexShader,Jt=w.fragmentShader,c.update(w),Mt=c.getVertexShaderID(w),Z=c.getFragmentShaderID(w);let Q=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Ct=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,Yt=!!w.map,Ie=!!w.matcap,L=!!X,re=!!w.aoMap,Ot=!!w.lightMap,It=!!w.bumpMap,yt=!!w.normalMap,ye=!!w.displacementMap,vt=!!w.emissiveMap,qt=!!w.metalnessMap,He=!!w.roughnessMap,Ce=w.anisotropy>0,C=w.clearcoat>0,S=w.dispersion>0,H=w.iridescence>0,J=w.sheen>0,j=w.transmission>0,Y=Ce&&!!w.anisotropyMap,Et=C&&!!w.clearcoatMap,rt=C&&!!w.clearcoatNormalMap,St=C&&!!w.clearcoatRoughnessMap,bt=H&&!!w.iridescenceMap,nt=H&&!!w.iridescenceThicknessMap,ft=J&&!!w.sheenColorMap,Lt=J&&!!w.sheenRoughnessMap,wt=!!w.specularMap,ht=!!w.specularColorMap,Wt=!!w.specularIntensityMap,F=j&&!!w.transmissionMap,it=j&&!!w.thicknessMap,at=!!w.gradientMap,mt=!!w.alphaMap,tt=w.alphaTest>0,K=!!w.alphaHash,_t=!!w.extensions,Ht=_i;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let me={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:Qt,fragmentShader:Jt,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&N.instanceColor!==null,instancingMorph:Ct&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:gs,alphaToCoverage:!!w.alphaToCoverage,map:Yt,matcap:Ie,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:U,aoMap:re,lightMap:Ot,bumpMap:It,normalMap:yt,displacementMap:f&&ye,emissiveMap:vt,normalMapObjectSpace:yt&&w.normalMapType===Sd,normalMapTangentSpace:yt&&w.normalMapType===Qh,metalnessMap:qt,roughnessMap:He,anisotropy:Ce,anisotropyMap:Y,clearcoat:C,clearcoatMap:Et,clearcoatNormalMap:rt,clearcoatRoughnessMap:St,dispersion:S,iridescence:H,iridescenceMap:bt,iridescenceThicknessMap:nt,sheen:J,sheenColorMap:ft,sheenRoughnessMap:Lt,specularMap:wt,specularColorMap:ht,specularIntensityMap:Wt,transmission:j,transmissionMap:F,thicknessMap:it,gradientMap:at,opaque:w.transparent===!1&&w.blending===ps&&w.alphaToCoverage===!1,alphaMap:mt,alphaTest:tt,alphaHash:K,combine:w.combine,mapUv:Yt&&x(w.map.channel),aoMapUv:re&&x(w.aoMap.channel),lightMapUv:Ot&&x(w.lightMap.channel),bumpMapUv:It&&x(w.bumpMap.channel),normalMapUv:yt&&x(w.normalMap.channel),displacementMapUv:ye&&x(w.displacementMap.channel),emissiveMapUv:vt&&x(w.emissiveMap.channel),metalnessMapUv:qt&&x(w.metalnessMap.channel),roughnessMapUv:He&&x(w.roughnessMap.channel),anisotropyMapUv:Y&&x(w.anisotropyMap.channel),clearcoatMapUv:Et&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(w.sheenRoughnessMap.channel),specularMapUv:wt&&x(w.specularMap.channel),specularColorMapUv:ht&&x(w.specularColorMap.channel),specularIntensityMapUv:Wt&&x(w.specularIntensityMap.channel),transmissionMapUv:F&&x(w.transmissionMap.channel),thicknessMapUv:it&&x(w.thicknessMap.channel),alphaMapUv:mt&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(yt||Ce),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Yt||mt),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Yt&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:vt&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ze,flipSided:w.side===Ye,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_t&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&w.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)b.push(A),b.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(y(b,w),v(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let b=g[w.type],A;if(b){let I=ii[b];A=ac.clone(I.uniforms)}else A=w.uniforms;return A}function M(w,b){let A;for(let I=0,N=h.length;I<N;I++){let B=h[I];if(B.cacheKey===b){A=B,++A.usedTimes;break}}return A===void 0&&(A=new U1(i,b,w,r),h.push(A)),A}function T(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function O1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function B1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||B1),n.length>1&&n.sort(f||sp),s.length>1&&s.sort(f||sp)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function z1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rp,i.set(n,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function k1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ft};break;case"SpotLight":e={position:new D,direction:new D,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function H1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V1=0;function G1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W1(i){let t=new k1,e=H1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new Dt,o=new Dt;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,M=0,T=0,R=0;l.sort(G1);for(let w=0,b=l.length;w<b;w++){let A=l[w],I=A.color,N=A.intensity,B=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*N,u+=I.g*N,f+=I.b*N;else if(A.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(A.sh.coefficients[k],N);R++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,U=e.get(A);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=k,d++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(I).multiplyScalar(N),k.distance=B,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[x]=k;let X=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,X.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=X.matrix,A.castShadow){let U=e.get(A);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=V,_++}x++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(I).multiplyScalar(N),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=k,m++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let X=A.shadow,U=e.get(A);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,U.shadowCameraNear=X.camera.near,U.shadowCameraFar=X.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=k,g++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(N),k.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=R,n.version=V1++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function op(i){let t=new W1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function q1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new op(i),t.set(s,[a])):r>=o.length?(a=new op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function Z1(i,t,e){let n=new lr,s=new dt,r=new dt,o=new te,a=new il({depthPacking:Md}),c=new sl,l={},h=e.maxTextureSize,u={[pi]:Ye,[Ye]:pi,[Ze]:Ze},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:X1,fragmentShader:Y1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let p=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==ei&&this.type===ei,B=p===ei&&this.type!==ei;for(let V=0,k=T.length;V<k;V++){let X=T[V],U=X.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();if(s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y)),U.map===null||N===!0||B===!0){let st=this.type!==ei?{minFilter:un,magFilter:un}:{};U.map!==null&&U.map.dispose(),U.map=new ti(s.x,s.y,st),U.map.texture.name=X.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let $=U.getViewportCount();for(let st=0;st<$;st++){let Nt=U.getViewport(st);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),I.viewport(o),U.updateMatrices(X,st),n=U.getFrustum(),_(R,P,U.camera,X,this.type)}U.isPointLightShadow!==!0&&this.type===ei&&y(U,P),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,A)};function y(T,R){let P=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ti(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,P,d,x,null)}function v(T,R,P,w){let b=null,A=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)b=A;else if(b=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let I=b.uuid,N=R.uuid,B=l[I];B===void 0&&(B={},l[I]=B);let V=B[N];V===void 0&&(V=b.clone(),B[N]=V,R.addEventListener("dispose",M)),b=V}if(b.visible=R.visible,b.wireframe=R.wireframe,w===ei?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=i.properties.get(b);I.light=P}return b}function _(T,R,P,w,b){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let N=t.update(T),B=T.material;if(Array.isArray(B)){let V=N.groups;for(let k=0,X=V.length;k<X;k++){let U=V[k],W=B[U.materialIndex];if(W&&W.visible){let $=v(T,W,w,b);T.onBeforeShadow(i,T,R,P,N,$,U),i.renderBufferDirect(P,null,N,$,T,U),T.onAfterShadow(i,T,R,P,N,$,U)}}}else if(B.visible){let V=v(T,B,w,b);T.onBeforeShadow(i,T,R,P,N,V,null),i.renderBufferDirect(P,null,N,V,T,null),T.onAfterShadow(i,T,R,P,N,V,null)}}let I=T.children;for(let N=0,B=I.length;N<B;N++)_(I[N],R,P,w,b)}function M(T){T.target.removeEventListener("dispose",M);for(let P in l){let w=l[P],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var J1={[ml]:gl,[xl]:vl,[_l]:Ml,[ms]:yl,[gl]:ml,[vl]:xl,[Ml]:_l,[yl]:ms};function $1(i,t){function e(){let F=!1,it=new te,at=null,mt=new te(0,0,0,0);return{setMask:function(tt){at!==tt&&!F&&(i.colorMask(tt,tt,tt,tt),at=tt)},setLocked:function(tt){F=tt},setClear:function(tt,K,_t,Ht,me){me===!0&&(tt*=Ht,K*=Ht,_t*=Ht),it.set(tt,K,_t,Ht),mt.equals(it)===!1&&(i.clearColor(tt,K,_t,Ht),mt.copy(it))},reset:function(){F=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,at=null,mt=null,tt=null;return{setReversed:function(K){if(it!==K){let _t=t.get("EXT_clip_control");K?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),it=K;let Ht=tt;tt=null,this.setClear(Ht)}},getReversed:function(){return it},setTest:function(K){K?Q(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(K){at!==K&&!F&&(i.depthMask(K),at=K)},setFunc:function(K){if(it&&(K=J1[K]),mt!==K){switch(K){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=K}},setLocked:function(K){F=K},setClear:function(K){tt!==K&&(it&&(K=1-K),i.clearDepth(K),tt=K)},reset:function(){F=!1,at=null,mt=null,tt=null,it=!1}}}function s(){let F=!1,it=null,at=null,mt=null,tt=null,K=null,_t=null,Ht=null,me=null;return{setTest:function(le){F||(le?Q(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(le){it!==le&&!F&&(i.stencilMask(le),it=le)},setFunc:function(le,ai,Qn){(at!==le||mt!==ai||tt!==Qn)&&(i.stencilFunc(le,ai,Qn),at=le,mt=ai,tt=Qn)},setOp:function(le,ai,Qn){(K!==le||_t!==ai||Ht!==Qn)&&(i.stencilOp(le,ai,Qn),K=le,_t=ai,Ht=Qn)},setLocked:function(le){F=le},setClear:function(le){me!==le&&(i.clearStencil(le),me=le)},reset:function(){F=!1,it=null,at=null,mt=null,tt=null,K=null,_t=null,Ht=null,me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,T=null,R=new Ft(0,0,0),P=0,w=!1,b=null,A=null,I=null,N=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),k=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),k=X>=2);let W=null,$={},st=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Qt=new te().fromArray(st),Jt=new te().fromArray(Nt);function Mt(F,it,at,mt){let tt=new Uint8Array(4),K=i.createTexture();i.bindTexture(F,K),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<at;_t++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(it+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return K}let Z={};Z[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(ms),It(!1),yt(kh),Q(i.CULL_FACE),re(xi);function Q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ct(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ct(F,it){return u[F]!==it?(i.bindFramebuffer(F,it),u[F]=it,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function gt(F,it){let at=d,mt=!1;if(F){at=f.get(it),at===void 0&&(at=[],f.set(it,at));let tt=F.textures;if(at.length!==tt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let K=0,_t=tt.length;K<_t;K++)at[K]=i.COLOR_ATTACHMENT0+K;at.length=tt.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Yt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let Ie={[Vi]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};Ie[Jf]=i.MIN,Ie[$f]=i.MAX;let L={[Kf]:i.ZERO,[Qf]:i.ONE,[jf]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[ed]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function re(F,it,at,mt,tt,K,_t,Ht,me,le){if(F===xi){x===!0&&(ct(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),F!==Xf){if(F!==m||le!==w){if((p!==Vi||_!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,_=Vi),le)switch(F){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,v=null,M=null,T=null,R.set(0,0,0),P=0,m=F,w=le}return}tt=tt||it,K=K||at,_t=_t||mt,(it!==p||tt!==_)&&(i.blendEquationSeparate(Ie[it],Ie[tt]),p=it,_=tt),(at!==y||mt!==v||K!==M||_t!==T)&&(i.blendFuncSeparate(L[at],L[mt],L[K],L[_t]),y=at,v=mt,M=K,T=_t),(Ht.equals(R)===!1||me!==P)&&(i.blendColor(Ht.r,Ht.g,Ht.b,me),R.copy(Ht),P=me),m=F,w=!1}function Ot(F,it){F.side===Ze?ct(i.CULL_FACE):Q(i.CULL_FACE);let at=F.side===Ye;it&&(at=!at),It(at),F.blending===ps&&F.transparent===!1?re(xi):re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;a.setTest(mt),mt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function yt(F){F!==Wf?(Q(i.CULL_FACE),F!==A&&(F===kh?i.cullFace(i.BACK):F===qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),A=F}function ye(F){F!==I&&(k&&i.lineWidth(F),I=F)}function vt(F,it,at){F?(Q(i.POLYGON_OFFSET_FILL),(N!==it||B!==at)&&(i.polygonOffset(it,at),N=it,B=at)):ct(i.POLYGON_OFFSET_FILL)}function qt(F){F?Q(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function He(F){F===void 0&&(F=i.TEXTURE0+V-1),W!==F&&(i.activeTexture(F),W=F)}function Ce(F,it,at){at===void 0&&(W===null?at=i.TEXTURE0+V-1:at=W);let mt=$[at];mt===void 0&&(mt={type:void 0,texture:void 0},$[at]=mt),(mt.type!==F||mt.texture!==it)&&(W!==at&&(i.activeTexture(at),W=at),i.bindTexture(F,it||Z[F]),mt.type=F,mt.texture=it)}function C(){let F=$[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(F){Qt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Qt.copy(F))}function Lt(F){Jt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Jt.copy(F))}function wt(F,it){let at=l.get(it);at===void 0&&(at=new WeakMap,l.set(it,at));let mt=at.get(F);mt===void 0&&(mt=i.getUniformBlockIndex(it,F.name),at.set(F,mt))}function ht(F,it){let mt=l.get(it).get(F);c.get(it)!==mt&&(i.uniformBlockBinding(it,mt,F.__bindingPointIndex),c.set(it,mt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,$={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,M=null,T=null,R=new Ft(0,0,0),P=0,w=!1,b=null,A=null,I=null,N=null,B=null,Qt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ct,bindFramebuffer:Ct,drawBuffers:gt,useProgram:Yt,setBlending:re,setMaterial:Ot,setFlipSided:It,setCullFace:yt,setLineWidth:ye,setPolygonOffset:vt,setScissorTest:qt,activeTexture:He,bindTexture:Ce,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:bt,texImage3D:nt,updateUBOMapping:wt,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:St,texSubImage2D:J,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:Et,scissor:ft,viewport:Lt,reset:Wt}}function K1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):eo("canvas")}function x(C,S,H){let J=1,j=Ce(C);if((j.width>H||j.height>H)&&(J=H/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(J*j.width),Et=Math.floor(J*j.height);u===void 0&&(u=g(Y,Et));let rt=S?g(Y,Et):u;return rt.width=Y,rt.height=Et,rt.getContext("2d").drawImage(C,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Et+")."),rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,S,H,J,j=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=S;if(S===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),S===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){let Et=j?Qr:ee.getTransfer(J);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=Et===he?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(C,S){let H;return C?S===null||S===Ji||S===pr?H=i.DEPTH24_STENCIL8:S===Ln?H=i.DEPTH32F_STENCIL8:S===fr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ji||S===pr?H=i.DEPTH_COMPONENT24:S===Ln?H=i.DEPTH_COMPONENT32F:S===fr&&(H=i.DEPTH_COMPONENT16),H}function M(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function T(C){let S=C.target;S.removeEventListener("dispose",T),P(S),S.isVideoTexture&&h.delete(S)}function R(C){let S=C.target;S.removeEventListener("dispose",R),b(S)}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let H=C.source,J=f.get(H);if(J){let j=J[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(C),Object.keys(J).length===0&&f.delete(H)}n.remove(C)}function w(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let H=C.source,J=f.get(H);delete J[S.__cacheKey],o.memory.textures--}function b(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let j=0;j<S.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[J][j]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=C.textures;for(let J=0,j=H.length;J<j;J++){let Y=n.get(H[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(C)}let A=0;function I(){A=0}function N(){let C=A;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function B(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){let H=n.get(C);if(C.isVideoTexture&&qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,C,S);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function k(C,S){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Z(H,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function X(C,S){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Z(H,C,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function U(C,S){let H=n.get(C);if(C.version>0&&H.__version!==C.version){Q(H,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let W={[Gi]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},$={[un]:i.NEAREST,[yd]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},st={[bd]:i.NEVER,[Cd]:i.ALWAYS,[wd]:i.LESS,[jh]:i.LEQUAL,[Ed]:i.EQUAL,[Rd]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function Nt(C,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===El||S.magFilter===ko||S.magFilter===ni||S.minFilter===Vn||S.minFilter===El||S.minFilter===ko||S.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,W[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,W[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,W[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===un||S.minFilter!==ko&&S.minFilter!==ni||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",T));let J=S.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let Y=B(S);if(Y!==C.__cacheKey){j[Y]===void 0&&(j[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[Y].usedTimes++;let Et=j[C.__cacheKey];Et!==void 0&&(j[C.__cacheKey].usedTimes--,Et.usedTimes===0&&w(S)),C.__cacheKey=Y,C.__webglTexture=j[Y].texture}return H}function Jt(C,S,H){return Math.floor(Math.floor(C/H)/S)}function Mt(C,S,H,J){let Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,J,S.data);else{Y.sort((nt,ft)=>nt.start-ft.start);let Et=0;for(let nt=1;nt<Y.length;nt++){let ft=Y[Et],Lt=Y[nt],wt=ft.start+ft.count,ht=Jt(Lt.start,S.width,4),Wt=Jt(ft.start,S.width,4);Lt.start<=wt+1&&ht===Wt&&Jt(Lt.start+Lt.count-1,S.width,4)===ht?ft.count=Math.max(ft.count,Lt.start+Lt.count-ft.start):(++Et,Y[Et]=Lt)}Y.length=Et+1;let rt=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let nt=0,ft=Y.length;nt<ft;nt++){let Lt=Y[nt],wt=Math.floor(Lt.start/4),ht=Math.ceil(Lt.count/4),Wt=wt%S.width,F=Math.floor(wt/S.width),it=ht,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Wt,F,it,at,H,J,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Z(C,S,H){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let j=Qt(C,S),Y=S.source;e.bindTexture(J,C.__webglTexture,i.TEXTURE0+H);let Et=n.get(Y);if(Y.version!==Et.__version||j===!0){e.activeTexture(i.TEXTURE0+H);let rt=ee.getPrimaries(ee.workingColorSpace),St=S.colorSpace===yi?null:ee.getPrimaries(S.colorSpace),bt=S.colorSpace===yi||rt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let nt=x(S.image,!1,s.maxTextureSize);nt=He(S,nt);let ft=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),wt=v(S.internalFormat,ft,Lt,S.colorSpace,S.isVideoTexture);Nt(J,S);let ht,Wt=S.mipmaps,F=S.isVideoTexture!==!0,it=Et.__version===void 0||j===!0,at=Y.dataReady,mt=M(S,nt);if(S.isDepthTexture)wt=_(S.format===mr,S.type),it&&(F?e.texStorage2D(i.TEXTURE_2D,1,wt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,wt,nt.width,nt.height,0,ft,Lt,null));else if(S.isDataTexture)if(Wt.length>0){F&&it&&e.texStorage2D(i.TEXTURE_2D,mt,wt,Wt[0].width,Wt[0].height);for(let tt=0,K=Wt.length;tt<K;tt++)ht=Wt[tt],F?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,Lt,ht.data):e.texImage2D(i.TEXTURE_2D,tt,wt,ht.width,ht.height,0,ft,Lt,ht.data);S.generateMipmaps=!1}else F?(it&&e.texStorage2D(i.TEXTURE_2D,mt,wt,nt.width,nt.height),at&&Mt(S,nt,ft,Lt)):e.texImage2D(i.TEXTURE_2D,0,wt,nt.width,nt.height,0,ft,Lt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){F&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,wt,Wt[0].width,Wt[0].height,nt.depth);for(let tt=0,K=Wt.length;tt<K;tt++)if(ht=Wt[tt],S.format!==Tn)if(ft!==null)if(F){if(at)if(S.layerUpdates.size>0){let _t=ou(ht.width,ht.height,S.format,S.type);for(let Ht of S.layerUpdates){let me=ht.data.subarray(Ht*_t/ht.data.BYTES_PER_ELEMENT,(Ht+1)*_t/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Ht,ht.width,ht.height,1,ft,me)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,nt.depth,ft,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,wt,ht.width,ht.height,nt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,nt.depth,ft,Lt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,wt,ht.width,ht.height,nt.depth,0,ft,Lt,ht.data)}else{F&&it&&e.texStorage2D(i.TEXTURE_2D,mt,wt,Wt[0].width,Wt[0].height);for(let tt=0,K=Wt.length;tt<K;tt++)ht=Wt[tt],S.format!==Tn?ft!==null?F?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,wt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,ft,Lt,ht.data):e.texImage2D(i.TEXTURE_2D,tt,wt,ht.width,ht.height,0,ft,Lt,ht.data)}else if(S.isDataArrayTexture)if(F){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,wt,nt.width,nt.height,nt.depth),at)if(S.layerUpdates.size>0){let tt=ou(nt.width,nt.height,S.format,S.type);for(let K of S.layerUpdates){let _t=nt.data.subarray(K*tt/nt.data.BYTES_PER_ELEMENT,(K+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,ft,Lt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(S.isData3DTexture)F?(it&&e.texStorage3D(i.TEXTURE_3D,mt,wt,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(S.isFramebufferTexture){if(it)if(F)e.texStorage2D(i.TEXTURE_2D,mt,wt,nt.width,nt.height);else{let tt=nt.width,K=nt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,wt,tt,K,0,ft,Lt,null),tt>>=1,K>>=1}}else if(Wt.length>0){if(F&&it){let tt=Ce(Wt[0]);e.texStorage2D(i.TEXTURE_2D,mt,wt,tt.width,tt.height)}for(let tt=0,K=Wt.length;tt<K;tt++)ht=Wt[tt],F?at&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ft,Lt,ht):e.texImage2D(i.TEXTURE_2D,tt,wt,ft,Lt,ht);S.generateMipmaps=!1}else if(F){if(it){let tt=Ce(nt);e.texStorage2D(i.TEXTURE_2D,mt,wt,tt.width,tt.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Lt,nt)}else e.texImage2D(i.TEXTURE_2D,0,wt,ft,Lt,nt);m(S)&&p(J),Et.__version=Y.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Q(C,S,H){if(S.image.length!==6)return;let J=Qt(C,S),j=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let Y=n.get(j);if(j.version!==Y.__version||J===!0){e.activeTexture(i.TEXTURE0+H);let Et=ee.getPrimaries(ee.workingColorSpace),rt=S.colorSpace===yi?null:ee.getPrimaries(S.colorSpace),St=S.colorSpace===yi||Et===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!bt&&!nt?ft[K]=x(S.image[K],!0,s.maxCubemapSize):ft[K]=nt?S.image[K].image:S.image[K],ft[K]=He(S,ft[K]);let Lt=ft[0],wt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),Wt=v(S.internalFormat,wt,ht,S.colorSpace),F=S.isVideoTexture!==!0,it=Y.__version===void 0||J===!0,at=j.dataReady,mt=M(S,Lt);Nt(i.TEXTURE_CUBE_MAP,S);let tt;if(bt){F&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Wt,Lt.width,Lt.height);for(let K=0;K<6;K++){tt=ft[K].mipmaps;for(let _t=0;_t<tt.length;_t++){let Ht=tt[_t];S.format!==Tn?wt!==null?F?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ht.width,Ht.height,wt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Wt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ht.width,Ht.height,wt,ht,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Wt,Ht.width,Ht.height,0,wt,ht,Ht.data)}}}else{if(tt=S.mipmaps,F&&it){tt.length>0&&mt++;let K=Ce(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Wt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){F?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,wt,ht,ft[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,ft[K].width,ft[K].height,0,wt,ht,ft[K].data);for(let _t=0;_t<tt.length;_t++){let me=tt[_t].image[K].image;F?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,me.width,me.height,wt,ht,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Wt,me.width,me.height,0,wt,ht,me.data)}}else{F?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,ht,ft[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,wt,ht,ft[K]);for(let _t=0;_t<tt.length;_t++){let Ht=tt[_t];F?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,wt,ht,Ht.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Wt,wt,ht,Ht.image[K])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Y.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ct(C,S,H,J,j,Y){let Et=r.convert(H.format,H.colorSpace),rt=r.convert(H.type),St=v(H.internalFormat,Et,rt,H.colorSpace),bt=n.get(S),nt=n.get(H);if(nt.__renderTarget=S,!bt.__hasExternalTextures){let ft=Math.max(1,S.width>>Y),Lt=Math.max(1,S.height>>Y);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,St,ft,Lt,S.depth,0,Et,rt,null):e.texImage2D(j,Y,St,ft,Lt,0,Et,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,nt.__webglTexture,0,ye(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,nt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(C,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let J=S.depthTexture,j=J&&J.isDepthTexture?J.type:null,Y=_(S.stencilBuffer,j),Et=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=ye(S);vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Y,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,C)}else{let J=S.textures;for(let j=0;j<J.length;j++){let Y=J[j],Et=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),St=v(Y.internalFormat,Et,rt,Y.colorSpace),bt=ye(S);H&&vt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,St,S.width,S.height):vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let j=J.__webglTexture,Y=ye(S);if(S.depthTexture.format===nr)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===mr)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Yt(C){let S=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=J}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?gt(S.__webglFramebuffer[0],C):gt(S.__webglFramebuffer,C)}else if(H){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),Ct(S.__webglDepthbuffer[J],C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Y)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ct(S.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,S,H){let J=n.get(C);S!==void 0&&ct(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Yt(C)}function L(C){let S=C.texture,H=n.get(C),J=n.get(S);C.addEventListener("dispose",R);let j=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Et=j.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[rt]=[];for(let St=0;St<S.mipmaps.length;St++)H.__webglFramebuffer[rt][St]=i.createFramebuffer()}else H.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)H.__webglFramebuffer[rt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Et)for(let rt=0,St=j.length;rt<St;rt++){let bt=n.get(j[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&vt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let rt=0;rt<j.length;rt++){let St=j[rt];H.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[rt]);let bt=r.convert(St.format,St.colorSpace),nt=r.convert(St.type),ft=v(St.internalFormat,bt,nt,St.colorSpace,C.isXRRenderTarget===!0),Lt=ye(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,H.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ct(H.__webglFramebuffer[rt][St],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St);else ct(H.__webglFramebuffer[rt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let rt=0,St=j.length;rt<St;rt++){let bt=j[rt],nt=n.get(bt),ft=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),Nt(ft,bt),ct(H.__webglFramebuffer,C,bt,i.COLOR_ATTACHMENT0+rt,ft,0),m(bt)&&p(ft)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,J.__webglTexture),Nt(rt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)ct(H.__webglFramebuffer[St],C,S,i.COLOR_ATTACHMENT0,rt,St);else ct(H.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,rt,0);m(S)&&p(rt),e.unbindTexture()}C.depthBuffer&&Yt(C)}function re(C){let S=C.textures;for(let H=0,J=S.length;H<J;H++){let j=S[H];if(m(j)){let Y=y(C),Et=n.get(j).__webglTexture;e.bindTexture(Y,Et),p(Y),e.unbindTexture()}}}let Ot=[],It=[];function yt(C){if(C.samples>0){if(vt(C)===!1){let S=C.textures,H=C.width,J=C.height,j=i.COLOR_BUFFER_BIT,Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(C),rt=S.length>1;if(rt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let St=C.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);let nt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,j,i.NEAREST),c===!0&&(Ot.length=0,It.length=0,Ot.push(i.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ot.push(Y),It.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,It)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);let nt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function vt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function He(C,S){let H=C.colorSpace,J=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==gs&&H!==yi&&(ee.getTransfer(H)===he?(J!==Tn||j!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Ce(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=U,this.rebindTextures=Ie,this.setupRenderTarget=L,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=vt}function Q1(i,t){function e(n,s=yi){let r,o=ee.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===dr)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Tn)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===Kh)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Ll)return i.RGBA_INTEGER;if(n===Ho||n===Vo||n===Go||n===Wo)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ul||n===Fl||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:j1,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new yu,p={},y=e.getContextAttributes(),v=null,_=null,M=[],T=[],R=new dt,P=null,w=new Ge;w.viewport=new te;let b=new Ge;b.viewport=new te;let A=[w,b],I=new dl,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=M[Z];return Q===void 0&&(Q=new or,M[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=M[Z];return Q===void 0&&(Q=new or,M[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=M[Z];return Q===void 0&&(Q=new or,M[Z]=Q),Q.getHandSpace()};function V(Z){let Q=T.indexOf(Z.inputSource);if(Q===-1)return;let ct=M[Q];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,l||o),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<M.length;Z++){let Q=T[Z];Q!==null&&(T[Z]=null,M[Z].disconnect(Q))}N=null,B=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Ct=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?mr:nr,Ct=y.stencil?pr:Ji);let Yt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ti(f.textureWidth,f.textureHeight,{format:Tn,type:Xn,depthTexture:new mo(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ti(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let Q=0;Q<Z.removed.length;Q++){let ct=Z.removed[Q],Ct=T.indexOf(ct);Ct>=0&&(T[Ct]=null,M[Ct].disconnect(ct))}for(let Q=0;Q<Z.added.length;Q++){let ct=Z.added[Q],Ct=T.indexOf(ct);if(Ct===-1){for(let Yt=0;Yt<M.length;Yt++)if(Yt>=T.length){T.push(ct),Ct=Yt;break}else if(T[Yt]===null){T[Yt]=ct,Ct=Yt;break}if(Ct===-1)break}let gt=M[Ct];gt&&gt.connect(ct)}}let U=new D,W=new D;function $(Z,Q,ct){U.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(ct.matrixWorld);let Ct=U.distanceTo(W),gt=Q.projectionMatrix.elements,Yt=ct.projectionMatrix.elements,Ie=gt[14]/(gt[10]-1),L=gt[14]/(gt[10]+1),re=(gt[9]+1)/gt[5],Ot=(gt[9]-1)/gt[5],It=(gt[8]-1)/gt[0],yt=(Yt[8]+1)/Yt[0],ye=Ie*It,vt=Ie*yt,qt=Ct/(-It+yt),He=qt*-It;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(He),Z.translateZ(qt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),gt[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ce=Ie+qt,C=L+qt,S=ye-He,H=vt+(Ct-He),J=re*L/C*Ce,j=Ot*L/C*Ce;Z.projectionMatrix.makePerspective(S,H,J,j,Ce,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function st(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,ct=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),I.near=b.near=w.near=Q,I.far=b.far=w.far=ct,(N!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,B=I.far),I.layers.mask=Z.layers.mask|6,w.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;let Ct=Z.parent,gt=I.cameras;st(I,Ct);for(let Yt=0;Yt<gt.length;Yt++)st(gt[Yt],Ct);gt.length===2?$(I,w,b):I.projectionMatrix.copy(w.projectionMatrix),Nt(Z,I,Ct)};function Nt(Z,Q,ct){ct===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=to*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Z){return p[Z]};let Qt=null;function Jt(Z,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ct=!1;ct.length!==I.cameras.length&&(I.cameras.length=0,Ct=!0);for(let L=0;L<ct.length;L++){let re=ct[L],Ot=null;if(d!==null)Ot=d.getViewport(re);else{let yt=u.getViewSubImage(f,re);Ot=yt.viewport,L===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let It=A[L];It===void 0&&(It=new Ge,It.layers.enable(L),It.viewport=new te,A[L]=It),It.matrix.fromArray(re.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(re.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),L===0&&(I.matrix.copy(It.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ct===!0&&I.cameras.push(It)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(ct[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ct.length;L++){let re=ct[L].camera;if(re){let Ot=p[re];Ot||(Ot=new go,p[re]=Ot);let It=u.getCameraImage(re);Ot.sourceTexture=It}}}}for(let ct=0;ct<M.length;ct++){let Ct=T[ct],gt=M[ct];Ct!==null&&gt!==void 0&&gt.update(Ct,Q,l||o)}Qt&&Qt(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Mt=new ap;Mt.setAnimationLoop(Jt),this.setAnimationLoop=function(Z){Qt=Z},this.dispose=function(){}}},Rs=new Xe,ey=new Dt;function ny(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Rs.copy(_),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(Rs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(y,M);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let v=u();y.__bindingPointIndex=v;let _=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=_.length;T<R;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,b=P.length;w<b;w++){let A=P[w];if(d(A,T,w,M)===!0){let I=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],B=0;for(let V=0;V<N.length;V++){let k=N[V],X=x(k);typeof k=="number"||typeof k=="boolean"?(A.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+B,A.__data)):k.isMatrix3?(A.__data[0]=k.elements[0],A.__data[1]=k.elements[1],A.__data[2]=k.elements[2],A.__data[3]=0,A.__data[4]=k.elements[3],A.__data[5]=k.elements[4],A.__data[6]=k.elements[5],A.__data[7]=0,A.__data[8]=k.elements[6],A.__data[9]=k.elements[7],A.__data[10]=k.elements[8],A.__data[11]=0):(k.toArray(A.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,M){let T=y.value,R=v+"_"+_;if(M[R]===void 0)return typeof T=="number"||typeof T=="boolean"?M[R]=T:M[R]=T.clone(),!0;{let P=M[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return M[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(y){let v=y.uniforms,_=0,M=16;for(let R=0,P=v.length;R<P;R++){let w=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,A=w.length;b<A;b++){let I=w[b],N=Array.isArray(I.value)?I.value:[I.value];for(let B=0,V=N.length;B<V;B++){let k=N[B],X=x(k),U=_%M,W=U%X.boundary,$=U+W;_+=W,$!==0&&M-$<X.storage&&(_+=M-$),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=X.storage}}}let T=_%M;return T>0&&(_+=M-T),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var uc=class{constructor(t={}){let{canvas:e=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Le;let T=0,R=0,P=null,w=-1,b=null,A=new te,I=new te,N=null,B=new Ft(0),V=0,k=e.width,X=e.height,U=1,W=null,$=null,st=new te(0,0,k,X),Nt=new te(0,0,k,X),Qt=!1,Jt=new lr,Mt=!1,Z=!1,Q=new Dt,ct=new D,Ct=new te,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Ie(){return P===null?U:1}let L=n;function re(E,O){return e.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){let O="webgl2";if(L=re(O,E),L===null)throw re(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ot,It,yt,ye,vt,qt,He,Ce,C,S,H,J,j,Y,Et,rt,St,bt,nt,ft,Lt,wt,ht,Wt;function F(){Ot=new M_(L),Ot.init(),wt=new Q1(L,Ot),It=new p_(L,Ot,t,wt),yt=new $1(L,Ot),It.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),ye=new w_(L),vt=new O1,qt=new K1(L,Ot,yt,vt,It,wt,ye),He=new g_(_),Ce=new v_(_),C=new I0(L),ht=new f_(L,C),S=new S_(L,C,ye,ht),H=new T_(L,S,C,ye),nt=new E_(L,It,qt),rt=new m_(vt),J=new N1(_,He,Ce,Ot,It,ht,rt),j=new ny(_,vt),Y=new z1,Et=new q1(Ot),bt=new u_(_,He,Ce,yt,H,d,c),St=new Z1(_,H,It),Wt=new iy(L,ye,It,yt),ft=new d_(L,Ot,ye),Lt=new b_(L,Ot,ye),ye.programs=J.programs,_.capabilities=It,_.extensions=Ot,_.properties=vt,_.renderLists=Y,_.shadowMap=St,_.state=yt,_.info=ye}F();let it=new vu(_,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(k,X,!1))},this.getSize=function(E){return E.set(k,X)},this.setSize=function(E,O,G=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,X=O,e.width=Math.floor(E*U),e.height=Math.floor(O*U),G===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(k*U,X*U).floor()},this.setDrawingBufferSize=function(E,O,G){k=E,X=O,U=G,e.width=Math.floor(E*G),e.height=Math.floor(O*G),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,O,G,q){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,O,G,q),yt.viewport(A.copy(st).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,O,G,q){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,O,G,q),yt.scissor(I.copy(Nt).multiplyScalar(U).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(E){yt.setScissorTest(Qt=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,G=!0){let q=0;if(E){let z=!1;if(P!==null){let et=P.texture.format;z=et===Ll||et===Pl||et===Il}if(z){let et=P.texture.type,ut=et===Xn||et===Ji||et===fr||et===pr||et===Al||et===Rl,xt=bt.getClearColor(),pt=bt.getClearAlpha(),Pt=xt.r,Ut=xt.g,Tt=xt.b;ut?(g[0]=Pt,g[1]=Ut,g[2]=Tt,g[3]=pt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Pt,x[1]=Ut,x[2]=Tt,x[3]=pt,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),G&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),bt.dispose(),Y.dispose(),Et.dispose(),vt.dispose(),He.dispose(),Ce.dispose(),H.dispose(),ht.dispose(),Wt.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",Qn),it.removeEventListener("sessionend",tf),as.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=ye.autoReset,O=St.enabled,G=St.autoUpdate,q=St.needsUpdate,z=St.type;F(),ye.autoReset=E,St.enabled=O,St.autoUpdate=G,St.needsUpdate=q,St.type=z}function tt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){let O=E.target;O.removeEventListener("dispose",K),_t(O)}function _t(E){Ht(E),vt.remove(E)}function Ht(E){let O=vt.get(E).programs;O!==void 0&&(O.forEach(function(G){J.releaseProgram(G)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,G,q,z,et){O===null&&(O=gt);let ut=z.isMesh&&z.matrixWorld.determinant()<0,xt=xm(E,O,G,q,z);yt.setMaterial(q,ut);let pt=G.index,Pt=1;if(q.wireframe===!0){if(pt=S.getWireframeAttribute(G),pt===void 0)return;Pt=2}let Ut=G.drawRange,Tt=G.attributes.position,Kt=Ut.start*Pt,ue=(Ut.start+Ut.count)*Pt;et!==null&&(Kt=Math.max(Kt,et.start*Pt),ue=Math.min(ue,(et.start+et.count)*Pt)),pt!==null?(Kt=Math.max(Kt,0),ue=Math.min(ue,pt.count)):Tt!=null&&(Kt=Math.max(Kt,0),ue=Math.min(ue,Tt.count));let Te=ue-Kt;if(Te<0||Te===1/0)return;ht.setup(z,q,xt,G,pt);let xe,pe=ft;if(pt!==null&&(xe=C.get(pt),pe=Lt,pe.setIndex(xe)),z.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*Ie()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(z.isLine){let Rt=q.linewidth;Rt===void 0&&(Rt=1),yt.setLineWidth(Rt*Ie()),z.isLineSegments?pe.setMode(L.LINES):z.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else z.isPoints?pe.setMode(L.POINTS):z.isSprite&&pe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))pe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Rt=z._multiDrawStarts,be=z._multiDrawCounts,ne=z._multiDrawCount,_n=pt?C.get(pt).bytesPerElement:1,ks=vt.get(q).currentProgram.getUniforms();for(let yn=0;yn<ne;yn++)ks.setValue(L,"_gl_DrawID",yn),pe.render(Rt[yn]/_n,be[yn])}else if(z.isInstancedMesh)pe.renderInstances(Kt,Te,z.count);else if(G.isInstancedBufferGeometry){let Rt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,be=Math.min(G.instanceCount,Rt);pe.renderInstances(Kt,Te,be)}else pe.render(Kt,Te)};function me(E,O,G){E.transparent===!0&&E.side===Ze&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,ua(E,O,G),E.side=pi,E.needsUpdate=!0,ua(E,O,G),E.side=Ze):ua(E,O,G)}this.compile=function(E,O,G=null){G===null&&(G=E),p=Et.get(G),p.init(O),v.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==G&&E.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let et=z.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let xt=et[ut];me(xt,G,z),q.add(xt)}else me(et,G,z),q.add(et)}),p=v.pop(),q},this.compileAsync=function(E,O,G=null){let q=this.compile(E,O,G);return new Promise(z=>{function et(){if(q.forEach(function(ut){vt.get(ut).currentProgram.isReady()&&q.delete(ut)}),q.size===0){z(E);return}setTimeout(et,10)}Ot.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let le=null;function ai(E){le&&le(E)}function Qn(){as.stop()}function tf(){as.start()}let as=new ap;as.setAnimationLoop(ai),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(E){le=E,it.setAnimationLoop(E),E===null?as.stop():as.start()},it.addEventListener("sessionstart",Qn),it.addEventListener("sessionend",tf),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,P),p=Et.get(E,v.length),p.init(O),v.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Jt.setFromProjectionMatrix(Q,Hn,O.reversedDepth),Z=this.localClippingEnabled,Mt=rt.init(this.clippingPlanes,Z),m=Y.get(E,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){let et=_.xr.getDepthSensingMesh();et!==null&&Yc(et,O,-1/0,_.sortObjects)}Yc(E,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,$),Yt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Yt&&bt.addToRenderList(m,E),this.info.render.frame++,Mt===!0&&rt.beginShadows();let G=p.state.shadowsArray;St.render(G,E,O),Mt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){let et=O.cameras;if(z.length>0)for(let ut=0,xt=et.length;ut<xt;ut++){let pt=et[ut];nf(q,z,E,pt)}Yt&&bt.render(E);for(let ut=0,xt=et.length;ut<xt;ut++){let pt=et[ut];ef(m,E,pt,pt.viewport)}}else z.length>0&&nf(q,z,E,O),Yt&&bt.render(E),ef(m,E,O);P!==null&&R===0&&(qt.updateMultisampleRenderTarget(P),qt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,O),ht.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Mt===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Yc(E,O,G,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Jt.intersectsSprite(E)){q&&Ct.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);let ut=H.update(E),xt=E.material;xt.visible&&m.push(E,ut,xt,G,Ct.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Jt.intersectsObject(E))){let ut=H.update(E),xt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ct.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ct.copy(ut.boundingSphere.center)),Ct.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(xt)){let pt=ut.groups;for(let Pt=0,Ut=pt.length;Pt<Ut;Pt++){let Tt=pt[Pt],Kt=xt[Tt.materialIndex];Kt&&Kt.visible&&m.push(E,ut,Kt,G,Ct.z,Tt)}}else xt.visible&&m.push(E,ut,xt,G,Ct.z,null)}}let et=E.children;for(let ut=0,xt=et.length;ut<xt;ut++)Yc(et[ut],O,G,q)}function ef(E,O,G,q){let z=E.opaque,et=E.transmissive,ut=E.transparent;p.setupLightsView(G),Mt===!0&&rt.setGlobalState(_.clippingPlanes,G),q&&yt.viewport(A.copy(q)),z.length>0&&ha(z,O,G),et.length>0&&ha(et,O,G),ut.length>0&&ha(ut,O,G),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function nf(E,O,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ti(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?dr:Xn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let et=p.state.transmissionRenderTarget[q.id],ut=q.viewport||A;et.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);let xt=_.getRenderTarget(),pt=_.getActiveCubeFace(),Pt=_.getActiveMipmapLevel();_.setRenderTarget(et),_.getClearColor(B),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&bt.render(G);let Ut=_.toneMapping;_.toneMapping=_i;let Tt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Mt===!0&&rt.setGlobalState(_.clippingPlanes,q),ha(E,G,q),qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ue=0,Te=O.length;ue<Te;ue++){let xe=O[ue],pe=xe.object,Rt=xe.geometry,be=xe.material,ne=xe.group;if(be.side===Ze&&pe.layers.test(q.layers)){let _n=be.side;be.side=Ye,be.needsUpdate=!0,sf(pe,G,q,Rt,be,ne),be.side=_n,be.needsUpdate=!0,Kt=!0}}Kt===!0&&(qt.updateMultisampleRenderTarget(et),qt.updateRenderTargetMipmap(et))}_.setRenderTarget(xt,pt,Pt),_.setClearColor(B,V),Tt!==void 0&&(q.viewport=Tt),_.toneMapping=Ut}function ha(E,O,G){let q=O.isScene===!0?O.overrideMaterial:null;for(let z=0,et=E.length;z<et;z++){let ut=E[z],xt=ut.object,pt=ut.geometry,Pt=ut.group,Ut=ut.material;Ut.allowOverride===!0&&q!==null&&(Ut=q),xt.layers.test(G.layers)&&sf(xt,O,G,pt,Ut,Pt)}}function sf(E,O,G,q,z,et){E.onBeforeRender(_,O,G,q,z,et),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,O,G,q,E,et),z.transparent===!0&&z.side===Ze&&z.forceSinglePass===!1?(z.side=Ye,z.needsUpdate=!0,_.renderBufferDirect(G,O,q,z,E,et),z.side=pi,z.needsUpdate=!0,_.renderBufferDirect(G,O,q,z,E,et),z.side=Ze):_.renderBufferDirect(G,O,q,z,E,et),E.onAfterRender(_,O,G,q,z,et)}function ua(E,O,G){O.isScene!==!0&&(O=gt);let q=vt.get(E),z=p.state.lights,et=p.state.shadowsArray,ut=z.state.version,xt=J.getParameters(E,z.state,et,O,G),pt=J.getProgramCacheKey(xt),Pt=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?Ce:He).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",K),Pt=new Map,q.programs=Pt);let Ut=Pt.get(pt);if(Ut!==void 0){if(q.currentProgram===Ut&&q.lightsStateVersion===ut)return of(E,xt),Ut}else xt.uniforms=J.getUniforms(E),E.onBeforeCompile(xt,_),Ut=J.acquireProgram(xt,pt),Pt.set(pt,Ut),q.uniforms=xt.uniforms;let Tt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=rt.uniform),of(E,xt),q.needsLights=ym(E),q.lightsStateVersion=ut,q.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.directionalShadowMap.value=z.state.directionalShadowMap,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotShadowMap.value=z.state.spotShadowMap,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMap.value=z.state.pointShadowMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Ut,q.uniformsList=null,Ut}function rf(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function of(E,O){let G=vt.get(E);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function xm(E,O,G,q,z){O.isScene!==!0&&(O=gt),qt.resetTextureUnits();let et=O.fog,ut=q.isMeshStandardMaterial?O.environment:null,xt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gs,pt=(q.isMeshStandardMaterial?Ce:He).get(q.envMap||ut),Pt=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ut=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Tt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color,Te=_i;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=_.toneMapping);let xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pe=xe!==void 0?xe.length:0,Rt=vt.get(q),be=p.state.lights;if(Mt===!0&&(Z===!0||E!==b)){let sn=E===b&&q.id===w;rt.setState(q,E,sn)}let ne=!1;q.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==be.state.version||Rt.outputColorSpace!==xt||z.isBatchedMesh&&Rt.batching===!1||!z.isBatchedMesh&&Rt.batching===!0||z.isBatchedMesh&&Rt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Rt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Rt.instancing===!1||!z.isInstancedMesh&&Rt.instancing===!0||z.isSkinnedMesh&&Rt.skinning===!1||!z.isSkinnedMesh&&Rt.skinning===!0||z.isInstancedMesh&&Rt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Rt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Rt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Rt.instancingMorph===!1&&z.morphTexture!==null||Rt.envMap!==pt||q.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==Pt||Rt.vertexTangents!==Ut||Rt.morphTargets!==Tt||Rt.morphNormals!==Kt||Rt.morphColors!==ue||Rt.toneMapping!==Te||Rt.morphTargetsCount!==pe)&&(ne=!0):(ne=!0,Rt.__version=q.version);let _n=Rt.currentProgram;ne===!0&&(_n=ua(q,O,z));let ks=!1,yn=!1,Or=!1,we=_n.getUniforms(),Rn=Rt.uniforms;if(yt.useProgram(_n.program)&&(ks=!0,yn=!0,Or=!0),q.id!==w&&(w=q.id,yn=!0),ks||b!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),we.setValue(L,"projectionMatrix",E.projectionMatrix),we.setValue(L,"viewMatrix",E.matrixWorldInverse);let cn=we.map.cameraPosition;cn!==void 0&&cn.setValue(L,ct.setFromMatrixPosition(E.matrixWorld)),It.logarithmicDepthBuffer&&we.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,yn=!0,Or=!0)}if(z.isSkinnedMesh){we.setOptional(L,z,"bindMatrix"),we.setOptional(L,z,"bindMatrixInverse");let sn=z.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),we.setValue(L,"boneTexture",sn.boneTexture,qt))}z.isBatchedMesh&&(we.setOptional(L,z,"batchingTexture"),we.setValue(L,"batchingTexture",z._matricesTexture,qt),we.setOptional(L,z,"batchingIdTexture"),we.setValue(L,"batchingIdTexture",z._indirectTexture,qt),we.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&we.setValue(L,"batchingColorTexture",z._colorsTexture,qt));let Cn=G.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&nt.update(z,G,_n),(yn||Rt.receiveShadow!==z.receiveShadow)&&(Rt.receiveShadow=z.receiveShadow,we.setValue(L,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Rn.envMap.value=pt,Rn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Rn.envMapIntensity.value=O.environmentIntensity),yn&&(we.setValue(L,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&_m(Rn,Or),et&&q.fog===!0&&j.refreshFogUniforms(Rn,et),j.refreshMaterialUniforms(Rn,q,U,X,p.state.transmissionRenderTarget[E.id]),_r.upload(L,rf(Rt),Rn,qt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(_r.upload(L,rf(Rt),Rn,qt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(L,"center",z.center),we.setValue(L,"modelViewMatrix",z.modelViewMatrix),we.setValue(L,"normalMatrix",z.normalMatrix),we.setValue(L,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let sn=q.uniformsGroups;for(let cn=0,Zc=sn.length;cn<Zc;cn++){let ls=sn[cn];Wt.update(ls,_n),Wt.bind(ls,_n)}}return _n}function _m(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function ym(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,O,G){let q=vt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),vt.get(E.texture).__webglTexture=O,vt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:G,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let G=vt.get(E);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};let vm=L.createFramebuffer();this.setRenderTarget=function(E,O=0,G=0){P=E,T=O,R=G;let q=!0,z=null,et=!1,ut=!1;if(E){let pt=vt.get(E);if(pt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(pt.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(pt.__hasExternalTextures)qt.rebindTextures(E,vt.get(E.texture).__webglTexture,vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Tt=E.depthTexture;if(pt.__boundDepthTexture!==Tt){if(Tt!==null&&vt.has(Tt)&&(E.width!==Tt.image.width||E.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(ut=!0);let Ut=vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[O])?z=Ut[O][G]:z=Ut[O],et=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?z=vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?z=Ut[G]:z=Ut,A.copy(E.viewport),I.copy(E.scissor),N=E.scissorTest}else A.copy(st).multiplyScalar(U).floor(),I.copy(Nt).multiplyScalar(U).floor(),N=Qt;if(G!==0&&(z=vm),yt.bindFramebuffer(L.FRAMEBUFFER,z)&&q&&yt.drawBuffers(E,z),yt.viewport(A),yt.scissor(I),yt.setScissorTest(N),et){let pt=vt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,G)}else if(ut){let pt=O;for(let Pt=0;Pt<E.textures.length;Pt++){let Ut=vt.get(E.textures[Pt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Pt,Ut.__webglTexture,G,pt)}}else if(E!==null&&G!==0){let pt=vt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pt.__webglTexture,G)}w=-1},this.readRenderTargetPixels=function(E,O,G,q,z,et,ut,xt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){yt.bindFramebuffer(L.FRAMEBUFFER,pt);try{let Pt=E.textures[xt],Ut=Pt.format,Tt=Pt.type;if(!It.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&G>=0&&G<=E.height-z&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xt),L.readPixels(O,G,q,z,wt.convert(Ut),wt.convert(Tt),et))}finally{let Pt=P!==null?vt.get(P).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,O,G,q,z,et,ut,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(O>=0&&O<=E.width-q&&G>=0&&G<=E.height-z){yt.bindFramebuffer(L.FRAMEBUFFER,pt);let Pt=E.textures[xt],Ut=Pt.format,Tt=Pt.type;if(!It.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xt),L.readPixels(O,G,q,z,wt.convert(Ut),wt.convert(Tt),0);let ue=P!==null?vt.get(P).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ue);let Te=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Pd(L,Te,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Kt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Kt),L.deleteSync(Te),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,G=0){let q=Math.pow(2,-G),z=Math.floor(E.image.width*q),et=Math.floor(E.image.height*q),ut=O!==null?O.x:0,xt=O!==null?O.y:0;qt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ut,xt,z,et),yt.unbindTexture()};let Mm=L.createFramebuffer(),Sm=L.createFramebuffer();this.copyTextureToTexture=function(E,O,G=null,q=null,z=0,et=null){et===null&&(z!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=z,z=0):et=0);let ut,xt,pt,Pt,Ut,Tt,Kt,ue,Te,xe=E.isCompressedTexture?E.mipmaps[et]:E.image;if(G!==null)ut=G.max.x-G.min.x,xt=G.max.y-G.min.y,pt=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,Ut=G.min.y,Tt=G.isBox3?G.min.z:0;else{let Cn=Math.pow(2,-z);ut=Math.floor(xe.width*Cn),xt=Math.floor(xe.height*Cn),E.isDataArrayTexture?pt=xe.depth:E.isData3DTexture?pt=Math.floor(xe.depth*Cn):pt=1,Pt=0,Ut=0,Tt=0}q!==null?(Kt=q.x,ue=q.y,Te=q.z):(Kt=0,ue=0,Te=0);let pe=wt.convert(O.format),Rt=wt.convert(O.type),be;O.isData3DTexture?(qt.setTexture3D(O,0),be=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qt.setTexture2DArray(O,0),be=L.TEXTURE_2D_ARRAY):(qt.setTexture2D(O,0),be=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let ne=L.getParameter(L.UNPACK_ROW_LENGTH),_n=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ks=L.getParameter(L.UNPACK_SKIP_PIXELS),yn=L.getParameter(L.UNPACK_SKIP_ROWS),Or=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tt);let we=E.isDataArrayTexture||E.isData3DTexture,Rn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let Cn=vt.get(E),sn=vt.get(O),cn=vt.get(Cn.__renderTarget),Zc=vt.get(sn.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,cn.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let ls=0;ls<pt;ls++)we&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(E).__webglTexture,z,Tt+ls),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,et,Te+ls)),L.blitFramebuffer(Pt,Ut,ut,xt,Kt,ue,ut,xt,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||vt.has(E)){let Cn=vt.get(E),sn=vt.get(O);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Mm),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Sm);for(let cn=0;cn<pt;cn++)we?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Cn.__webglTexture,z,Tt+cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Cn.__webglTexture,z),Rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,et,Te+cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,et),z!==0?L.blitFramebuffer(Pt,Ut,ut,xt,Kt,ue,ut,xt,L.COLOR_BUFFER_BIT,L.NEAREST):Rn?L.copyTexSubImage3D(be,et,Kt,ue,Te+cn,Pt,Ut,ut,xt):L.copyTexSubImage2D(be,et,Kt,ue,Pt,Ut,ut,xt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Rn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(be,et,Kt,ue,Te,ut,xt,pt,pe,Rt,xe.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(be,et,Kt,ue,Te,ut,xt,pt,pe,xe.data):L.texSubImage3D(be,et,Kt,ue,Te,ut,xt,pt,pe,Rt,xe):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,Kt,ue,ut,xt,pe,Rt,xe.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,Kt,ue,xe.width,xe.height,pe,xe.data):L.texSubImage2D(L.TEXTURE_2D,et,Kt,ue,ut,xt,pe,Rt,xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,ne),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_n),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ks),L.pixelStorei(L.UNPACK_SKIP_ROWS,yn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Or),et===0&&O.generateMipmaps&&L.generateMipmap(be),yt.unbindTexture()},this.initRenderTarget=function(E){vt.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};async function Ps(i){let t=await fetch(i);if(!t.ok)throw new Error(i+" "+t.status);let e=new Uint8Array(await t.arrayBuffer());return e[0]===31&&e[1]===139&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),sy(e)}function sy(i){let t=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),n=4+t;return{head:e,i16(s,r){let o=s*r,a=new Int32Array(o);for(let c=0,l=0;c<r;c++)for(let h=0,u=0;h<s;h++,l++){let f=i[n+l]|i[n+o+l]<<8;u+=f>>>1^-(f&1),a[h*r+c]=u}return n+=o*2,a},i8(s,r){let o=s*r,a=new Int16Array(o);for(let c=0,l=0;c<r;c++)for(let h=0,u=0;h<s;h++,l++){let f=i[n+l];u+=f>>>1^-(f&1),a[h*r+c]=u}return n+=o,a},raw(s){let r=i.slice(n,n+s);return n+=s,r}}}var pp="assets/";async function mp(){return await Ps(pp+"hero.bin")}var Mi=(i,t,e=4)=>new Promise((n,s)=>new No().setOptions({imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}).load(pp+i,r=>{let o=new qe(r);o.flipY=!1,t&&(o.colorSpace=Le),o.generateMipmaps=!0,o.minFilter=ni,o.anisotropy=e,o.wrapS=o.wrapT=Gi,o.needsUpdate=!0,n(o)},void 0,s)),gp=()=>Promise.all([Mi("body-1024.webp",1),Mi("head-1024.webp",1),Mi("hair-512.webp",1)]);function ry(i){let t=i.head,e=t.v,n=i.i16(e,3),s=i.i8(e,3),r=i.i16(e,2),o=i.i8(e,4),a=i.i8(e,4),c=i.raw(e),l=i.raw(t.i*2),h=new Float32Array(e*3),u=new Float32Array(e*3),f=new Float32Array(e*2),d=new Uint8Array(e*4),g=new Uint8Array(e*4),x=new Uint16Array(t.i);for(let m=0;m<e;m++){for(let p=0;p<3;p++)h[m*3+p]=t.lo[p]+(n[m*3+p]&65535)/65535*(t.hi[p]-t.lo[p]),u[m*3+p]=(s[m*3+p]<<24>>24)/127;for(let p=0;p<2;p++)f[m*2+p]=(r[m*2+p]&65535)/65535;for(let p=0;p<4;p++)d[m*4+p]=o[m*4+p],g[m*4+p]=a[m*4+p]}for(let m=0,p=0;m<t.i;m++){let y=l[m*2]|l[m*2+1]<<8,v=p-y;x[m]=v,y||p++}return oy(h,u,c,e),{pos:h,nor:u,uv:f,si:d,sw:g,kind:Float32Array.from(c),ix:x,groups:t.groups}}function oy(i,t,e,n){let o=new Map,a=(h,u,f)=>(h+512)*1048576+(u+512)*1024+(f+512),c=h=>[0,1,2].map(u=>Math.floor(i[h*3+u]/.004)),l=new Uint8Array(n);for(let h=0;h<n;h++)if(e[h]<4){let u=a(...c(h));(o.get(u)||o.set(u,[]).get(u)).push(h)}for(let h=0;h<n;h++)if(e[h]<4&&!l[h]){let[u,f,d]=c(h),g=[];for(let y=-1;y<2;y++)for(let v=-1;v<2;v++)for(let _=-1;_<2;_++)for(let M of o.get(a(u+y,f+v,d+_))||[])e[M]===e[h]&&!l[M]&&Math.hypot(i[M*3]-i[h*3],i[M*3+1]-i[h*3+1],i[M*3+2]-i[h*3+2])<.0012&&t[M*3]*t[h*3]+t[M*3+1]*t[h*3+1]+t[M*3+2]*t[h*3+2]>.3&&g.push(M);if(g.length<2)continue;let x=[0,0,0],m=[0,0,0];for(let y of g)for(let v=0;v<3;v++)x[v]+=i[y*3+v]/g.length,m[v]+=t[y*3+v];let p=Math.hypot(...m)||1;for(let y of g){l[y]=1;for(let v=0;v<3;v++)i[y*3+v]=x[v],t[y*3+v]=m[v]/p}}}function fp(i){let t=new ge,e=(s,r,o,a)=>t.setAttribute(s,new ie(r,o,a));e("position",i.pos,3),e("normal",i.nor,3),e("uv",i.uv,2),e("skinIndex",i.si,4),e("skinWeight",i.sw,4,!0),e("kind",i.kind,1),t.setIndex(new ie(i.ix,1));let n=0;return i.groups.forEach((s,r)=>{t.addGroup(n,s,r),n+=s}),t.boundingSphere=new Sn(new D(0,.9,0),1.6),t}function ay(i){let t=i.pos.length/3,e=new Map,n=new Float32Array(t*3),s=new Int32Array(t),r=[];for(let y=0;y<t;y++){let v=`${Math.round(i.pos[y*3]*2e4)},${Math.round(i.pos[y*3+1]*2e4)},${Math.round(i.pos[y*3+2]*2e4)}`,_=e.get(v);_===void 0&&(_=r.length,e.set(v,_),r.push([0,0,0])),s[y]=_;for(let M=0;M<3;M++)r[_][M]+=i.nor[y*3+M]}for(let y=0;y<t;y++){let v=r[s[y]],_=Math.hypot(...v)||1;for(let M=0;M<3;M++)n[y*3+M]=v[M]/_}let o=Array.from(i.pos),a=Array.from(i.nor),c=Array.from(i.uv),l=Array.from(i.si),h=Array.from(i.sw),u=Array.from(i.kind),f=[],d=new Map,g=t,x=i.groups[0]+i.groups[1],m=[i.groups[0]*4,i.groups[1]*4,i.groups[2]],p=(y,v)=>{y>v&&([y,v]=[v,y]);let _=y*65536+v,M=d.get(_);if(M!==void 0)return M;let T=0,R=0,P=[0,1,2].map(W=>i.pos[v*3+W]-i.pos[y*3+W]);for(let W=0;W<3;W++)T+=P[W]*n[y*3+W],R-=P[W]*n[v*3+W];let w=u[y]===5||u[y]===6?0:1,b=[],I=.16*Math.hypot(...P);T=Math.max(-I,Math.min(I,T)),R=Math.max(-I,Math.min(I,R));for(let W=0;W<3;W++)o.push((i.pos[y*3+W]+i.pos[v*3+W])/2-w*(T*n[y*3+W]+R*n[v*3+W])/8),b.push(i.nor[y*3+W]+i.nor[v*3+W]);let N=Math.hypot(...b)||1;a.push(b[0]/N,b[1]/N,b[2]/N),c.push((i.uv[y*2]+i.uv[v*2])/2,(i.uv[y*2+1]+i.uv[v*2+1])/2),u.push(i.kind[y]);let B={};for(let W of[y,v])for(let $=0;$<4;$++)i.sw[W*4+$]&&(B[i.si[W*4+$]]=(B[i.si[W*4+$]]||0)+i.sw[W*4+$]);let V=Object.entries(B).sort((W,$)=>$[1]-W[1]||W[0]-$[0]).slice(0,4),k=V.reduce((W,$)=>W+$[1],0),X=255,U=V.map(W=>{let $=Math.round(W[1]/k*255);return X-=$,$});U[0]+=X;for(let W=0;W<4;W++)l.push(V[W]?+V[W][0]:0),h.push(U[W]||0);return d.set(_,g),g++};for(let y=0;y<x;y+=3){let v=i.ix[y],_=i.ix[y+1],M=i.ix[y+2],T=p(v,_),R=p(_,M),P=p(M,v);f.push(v,T,P,T,_,R,P,R,M,T,R,P)}for(let y=x;y<i.ix.length;y++)f.push(i.ix[y]);return{pos:new Float32Array(o),nor:new Float32Array(a),uv:new Float32Array(c),si:new Uint8Array(l),sw:new Uint8Array(h),kind:new Float32Array(u),ix:new Uint32Array(f),groups:m}}var ly=`
  #if NUM_DIR_LIGHTS > 0
  { vec3 sunD = directionalLights[ 0 ].direction, sunC = directionalLights[ 0 ].color; float nl = dot( normal, sunD ), rim = pow( 1. - saturate( dot( normal, normalize( vViewPosition ) ) ), 4. );
    if ( isSkin > .5 ) { float wr = smoothstep( -.32, .3, nl ) * .20 - max( nl, 0. ) * .10; reflectedLight.directDiffuse += max( wr, 0. ) * sunC * vec3( .50, .22, .14 ) * diffuseColor.rgb; }
    else if ( isCloth > .5 ) reflectedLight.indirectDiffuse += rim * diffuseColor.rgb * ( .35 + .25 * sunC ); }
  #endif`;function dp(i,t){return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float kind; varying float vKind; varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKind = kind; vP = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vKind; varying vec3 vP; float isSkin, isCloth;
      float hs( float n ) { return fract( sin( n * 91.17 ) * 4375.85 ); } float strand( float x, float y ) { float i = floor( x ), f = x - i, a = hs( i + floor( y ) * 17. ), b = hs( i + 1. + floor( y ) * 17. ); return mix( a, b, f * f * ( 3. - 2. * f ) ); }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float k = floor( vKind + .5 ), lum = dot( diffuseColor.rgb, vec3( .33 ) ); isSkin = float( k == 3. ); isCloth = float( k < 1.5 || k == 5. );
        ${t?`roughnessFactor = k < .5 ? .84 : k < 1.5 ? .88 : k < 2.5 ? .58 : k < 3.5 ? .56 : .9;
        if ( isCloth > .5 ) { vec2 w = vMapUv * ( k < .5 ? 620. : 760. ); float fade = 1. - smoothstep( .25, .8, max( fwidth( w.x ), fwidth( w.y ) ) ); vec2 t = sin( w * 6.2831 ); diffuseColor.rgb *= 1. + fade * ( k < .5 ? .07 * t.x * t.y : .10 * sin( ( w.x + w.y ) * 6.2831 ) ); }`:`roughnessFactor = k == 4. ? .07 : k == 6. ? .5 : mix( .78, .50, smoothstep( .015, .09, lum ) ); float hair = ( 1. - smoothstep( .012, .05, lum ) ) * float( k == 3. ); isSkin *= 1. - hair;
        if ( hair > .01 ) { vec3 c = vP - vec3( 0., 1.62, .0 ); float an = atan( c.x, -c.z ) + .02 * sin( c.y * 60. ), up = 1. - smoothstep( .06, .15, c.y ), y = c.y * 26. + hs( floor( an * 60. ) ), fy = fract( y ); float s1 = mix( strand( an * 210., y ), strand( an * 210., y + 1. ), fy * fy ), s2 = strand( an * 74. + 9., y * .4 ); float fd = 1. - smoothstep( .4, 1.6, fwidth( an * 210. ) ); s1 = mix( .5, s1, fd ); diffuseColor.rgb = mix( diffuseColor.rgb, ( diffuseColor.rgb * .8 + vec3( .0075, .0058, .0048 ) ) * ( .30 + 1.5 * s1 * ( .55 + .9 * s2 ) ), hair ); roughnessFactor = mix( roughnessFactor, .42 + .4 * s1, hair ); }`}`).replace("#include <lights_fragment_end>","#include <lights_fragment_end>"+ly)},i.customProgramCacheKey=()=>"hero"+t,i}var dc=class{constructor(t,[e,n,s]){let r=t.head;this.rig=r,this.data=ry(t),this.mats=[dp(new Ue({map:e,metalness:0}),1),dp(new Ue({map:n,metalness:0}),0),new Ue({map:s,alphaTest:.32,alphaToCoverage:!0,side:Ze,color:new Ft(1.7,1.45,1.25),roughness:.5,metalness:0})],this.bones=r.bones.map((o,a)=>{let c=new ar;return c.name=o,c.position.fromArray(r.pos[a]),c.quaternion.fromArray(r.rot[a]),c}),this.root=new ve,r.par.forEach((o,a)=>(o<0?this.root:this.bones[o]).add(this.bones[a])),this.root.updateMatrixWorld(!0),this.skeleton=new uo(this.bones),this.mesh=new co(fp(this.data),this.mats),this.mesh.bind(this.skeleton,new Dt),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.root.add(this.mesh),this.at=Object.fromEntries(r.bones.map((o,a)=>[o,a])),this.rest=r.rot.map(o=>new Ne(...o)),this.blink=2,this.eye=[0,0,0,0],this.eyeT=1,this.q=new Ne,this.e=new Xe,this.hands=null,this.lid=Object.fromEntries(["L","R"].map(o=>{let a=new Ne;return this.bones[this.at[o+"EyeBlinkTop"]].getWorldQuaternion(a),[o,new D(1,0,0).applyQuaternion(a.invert())]})),this.eyeAx=Object.fromEntries(["L","R"].map(o=>{let a=new Ne;return this.bones[this.at[o+"Eye"]].getWorldQuaternion(a).invert(),[o,[new D(0,1,0).applyQuaternion(a),new D(1,0,0).applyQuaternion(a)]]}))}async folds(){let[t,e]=await Promise.all([Mi("body-n-1024.webp"),Mi("head-n-1024.webp")]);this.normals(t,e)}normals(t,e){this.mats[0].normalMap=t,this.mats[1].normalMap=e,this.mats[0].normalScale.set(1,1),this.mats[1].normalScale.set(.9,.9),this.mats.forEach(n=>{n.needsUpdate=!0})}round(){let t=fp(ay(this.data)),e=this.mesh.geometry;this.mesh.geometry=t,e.dispose(),this.fine=!0}async sharp(t){let[e,n]=await Promise.all([Mi("body-2048.webp",1,t),Mi("head-2048.webp",1,t)]);[this.mats[0].map,e].forEach((o,a)=>a||o.dispose()),this.mats[1].map.dispose(),this.mats[0].map=e,this.mats[1].map=n;let[s,r]=await Promise.all([Mi("body-n-2048.webp",0,t),Mi("head-n-2048.webp",0,t)]);this.mats[0].normalMap?.dispose(),this.mats[1].normalMap?.dispose(),this.normals(s,r),this.crisp=!0}pose(t,e,n){this.map||(this.map=t.B.map(h=>this.bones[this.at[h]]));for(let h=0;h<t.n;h++)this.map[h].quaternion.fromArray(t.lq[h]);this.map[0].position.fromArray(t.wp[0]);let s=t.speed,r=t.grip!==void 0?Math.max(0,Math.min(2,t.grip)):s<.2?0:s<1.4?s/1.4:1+Math.min(1,(s-1.4)/1.4);this.grip=this.grip===void 0?r:this.grip+(r-this.grip)*(1-Math.exp(-n*5));let o=Math.min(1,Math.floor(this.grip)),a=this.grip-o;e.fingers.forEach((h,u)=>{this.bones[this.at[h]].quaternion.fromArray(e.hands[o][u]).slerp(this.q.fromArray(e.hands[o+1][u]),a)}),(this.blink-=n)<-.18&&(this.blink=1.2+Math.random()*3.8);let c=-this.blink,l=c<0?0:c<.06?c/.06:1-(c-.06)/.12;(this.eyeT-=n)<0&&(this.eyeT=.5+Math.random()*2.2,this.eye[2]=(Math.random()-.5)*.3,this.eye[3]=(Math.random()-.5)*.1);for(let h=0;h<2;h++)this.eye[h]+=(this.eye[h+2]-this.eye[h])*(1-Math.exp(-n*30));for(let h of["L","R"]){let u=this.at[h+"EyeBlinkTop"],f=this.at[h+"Eye"];this.bones[u].quaternion.copy(this.rest[u]).multiply(this.q.setFromAxisAngle(this.lid[h],.05+Math.max(0,l)*.48)),this.bones[f].quaternion.copy(this.rest[f]).multiply(this.q.setFromAxisAngle(this.eyeAx[h][0],this.eye[0])).multiply(this.q.setFromAxisAngle(this.eyeAx[h][1],this.eye[1]))}}};var dn={x0:10.4,x1:14,z0:-3.4,z1:1.4,n:10,run:.36,rise:.15},Si={x0:14,x1:24,z0:-5,z1:3,y:1.5},tn={x0:24,x1:36,z0:-3.4,z1:1.4},Fe={z0:5,z1:12,y:-.14};var Me=18,Ae={x0:84,x1:246,z0:-44,z1:-5.4},Mr={x0:-262,x1:262,z0:-36,z1:60},Xo=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,cy=24,bu=new Map,xp=(i,t)=>i*4096+t,Sr=i=>Math.floor(i/cy)+2048,hy={flat:[],box:[],post:[]},pc=(i,t)=>bu.get(xp(Sr(i),Sr(t)))||hy,Su=new Map;function wu(i,t,e,n,s,r,o){for(let a=Sr(e);a<=Sr(n);a++)for(let c=Sr(s);c<=Sr(r);c++){let l=xp(a,c),h=bu.get(l);h||bu.set(l,h={flat:[],box:[],post:[]}),h[i].push(t)}return o&&(Su.has(o)||Su.set(o,new Set),Su.get(o).add(t)),t}var $i=(i,t)=>wu("flat",i,i.x0,i.x1,i.z0,i.z1,t),_p=(i,t,e,n,s,r=Fe.y)=>$i({x0:i,x1:t,z0:e,z1:n,y:r,road:1},s),jt=(i,t,e,n,s=9,r,o=0)=>wu("box",{x0:i,x1:t,z0:e,z1:n,h:s,y:o},i-1.4,t+1.4,e-1.4,n+1.4,r),mc=(i,t,e,n)=>wu("post",{x:i,z:t,r:e},i-e-1.4,i+e+1.4,t-e-1.4,t+e+1.4,n);var Eu=new Set,uy=[{...Ae,y:(i,t)=>{let e=-5.4-t;return Math.min(1,Math.max(0,Math.min(i-Ae.x0,Ae.x1-i)/3))*(-.02-Math.max(0,e-.5)*.048+.035*Math.sin(i*.31+t*.2)*Math.min(1,e/4))},sand:1}],fy=(i,t,e)=>i.axis==="x"?i.y+(i.y1-i.y)*(t-i.x0)/(i.x1-i.x0):i.axis==="z"?i.y+(i.y1-i.y)*(e-i.z0)/(i.z1-i.z0):i.y;function oe(i,t){if(i>10&&i<37&&t<3.2){if(Xo(dn,i,t))return Math.min(dn.n,Math.floor((i-dn.x0)/dn.run+1e-6)+1)*dn.rise;if(Xo(Si,i,t))return Si.y;if(Xo(tn,i,t))return Si.y*(tn.x1-i)/(tn.x1-tn.x0)}let e=pc(i,t).flat;for(let n=e.length-1;n>=0;n--)if(Xo(e[n],i,t))return fy(e[n],i,t);for(let n of uy)if(Xo(n,i,t))return n.y(i,t);return 0}function Tu(i,t){if(gc(i,t))return[0,1,0];let e=oe(i,t),n=.12,s=oe(i+n,t),r=oe(i-n,t),o=oe(i,t+n),a=oe(i,t-n),c=Math.abs(s-e)>Math.abs(r-e)?(e-r)/n:(s-e)/n,l=Math.abs(o-e)>Math.abs(a-e)?(e-a)/n:(o-e)/n;Math.abs(c)>.7&&(c=0),Math.abs(l)>.7&&(l=0);let h=Math.hypot(c,1,l);return[-c/h,1/h,-l/h]}var gc=(i,t,e=0)=>i>dn.x0-e&&i<dn.x1+e&&t>dn.z0&&t<dn.z1;function yp(i,t,e,n){let s=dn;if(t>s.z0&&t<s.z1&&i>s.x0-.3&&i<s.x1+.3&&Math.abs(e)>.35){let r=Math.floor((i-s.x0)/s.run),o=s.x0+r*s.run;return r>=0&&r<s.n?[o+s.run*.5+(e>0?.06:-.08),t]:r<0?[e>0?Math.min(i,s.x0-.12):Math.min(i,s.x0-.24),t]:[e>0?Math.max(i,s.x1+.2):Math.max(i,s.x1+.1),t]}for(let r of pc(i,t).flat)if(!(i<r.x0-.3||i>r.x1+.3||t<r.z0-.3||t>r.z1+.3))for(let[o,a,c]of[[1,r.z0,1],[1,r.z1,-1],[0,r.x0,1],[0,r.x1,-1]]){let l=o?t:i,h=o?n:e,u=l-a;if(Math.abs(u)>.2)continue;let f=o?oe(i,a-.05):oe(a-.05,t),d=o?oe(i,a+.05):oe(a+.05,t);if(Math.abs(f-d)<.05)continue;let g=f<d?-1:1,x=m=>o?[i,m]:[m,t];if(Math.abs(h)>.4){let m=Math.sign(h);if(u*m>-.11&&u*m<.19)return x(a+m*(u*m<.04?-.11:.19))}else if(Math.abs(u)<.1)return x(a-g*.1)}return[i,t]}var dy=(...i)=>jt(...i);for(let[i,t,e,n]of[[14,24,-5.6,-4.75],[14,24,2.75,3.4],[10.2,14,-3.75,-3.3],[10.2,14,1.3,1.75],[24,36.2,-3.75,-3.3],[24,36.2,1.3,1.75],[13.75,14.3,-5,-3.3],[13.75,14.3,1.3,3],[23.7,24.25,-5,-3.3],[23.7,24.25,1.3,3]])dy(i,t,e,n,2.3);_p(-262,262,Fe.z0,Fe.z1);var bi=[[-206,-164],[-118,-76],[-34,8],[58,100],[142,184]];for(let[i,t]of bi)_p(i,t,Fe.z1,Fe.z1+2.6);var Ls=[-140,-48,44,122,204];for(let i of Ls)$i({x0:i-1.8,x1:i+1.8,z0:Fe.z0-1.3,z1:Fe.z0,y:0,y1:Fe.y+.015,axis:"z",kind:"pave"}),$i({x0:i-1.8,x1:i+1.8,z0:Fe.z1,z1:Fe.z1+1.3,y:Fe.y+.015,y1:0,axis:"z",kind:"pave"});jt(Mr.x0-2,Ae.x0,-6.4,-5.4,.46,0,-9);jt(Ae.x1,Mr.x1,-6.4,-5.4,.46,0,-9);var br=[],Yo=[],Zo=[[-23,-3.2],[7.2,-4],[39,-3.4]],vp=[-23,2.5];for(let i=-246;i<250;i+=16){if(i>6&&i<38)continue;let t=i+8;Ls.some(e=>Math.abs(e-i)<3)||Yo.push([i,4.1]),Ls.some(e=>Math.abs(e-t)<3)||Zo.push([t,3.4]),t<Ae.x0?br.push([i+3,-4.05]):br.push([i+3,-3.9])}for(let i=-238;i<250;i+=16)!Ls.some(t=>Math.abs(t-i)<3)&&!bi.some(([t,e])=>i>t-1&&i<e+1)&&Yo.push([i,12.9]);for(let[i,t]of Yo)mc(i,t,.13);for(let[i,t]of Zo)mc(i,t,.3);for(let[i,t]of br)jt(i-.95,i+.95,t-.3,t+.3,.5);jt(-24.2,-21.8,1.6,3.4,2.6);function Ki(i,t,e=.27,n,s=0){i=Math.min(Mr.x1,Math.max(Mr.x0,i)),t=Math.min(Mr.z1,Math.max(Mr.z0,t));for(let r=0;r<2;r++){let o=pc(i,t);for(let a of o.box){if(a.y>1.9)continue;let c=Math.min(a.x1,Math.max(a.x0,i)),l=Math.min(a.z1,Math.max(a.z0,t)),h=i-c,u=t-l,f=Math.hypot(h,u);if(!(f>=e))if(f>1e-5)i=c+h/f*e,t=l+u/f*e;else{let d=[i-a.x0,a.x1-i,t-a.z0,a.z1-t],g=d.indexOf(Math.min(...d));g===0?i=a.x0-e:g===1?i=a.x1+e:g===2?t=a.z0-e:t=a.z1+e}}for(let a of o.post){let c=i-a.x,l=t-a.z,h=Math.hypot(c,l)||1e-4;h<e+a.r&&(i=a.x+c/h*(e+a.r),t=a.z+l/h*(e+a.r))}for(let a of Eu)a!==n&&Math.abs(a.x-i)<5&&Math.abs(a.z-t)<5&&([i,t]=py(a,i,t,e))}return[i,t]}function py(i,t,e,n){if(i.r){let d=t-i.x,g=e-i.z,x=Math.hypot(d,g)||1e-4,m=n+i.r;return x<m?[i.x+d/x*m,i.z+g/x*m]:[t,e]}let s=Math.sin(i.yaw),r=Math.cos(i.yaw),o=t-i.x,a=e-i.z,c=o*r-a*s,l=o*s+a*r,h=Math.min(i.hw,Math.max(-i.hw,c)),u=Math.min(i.hl,Math.max(-i.hl,l)),f=Math.hypot(c-h,l-u);return f>=n?[t,e]:(f>1e-5?(c=h+(c-h)/f*n,l=u+(l-u)/f*n):i.hw-Math.abs(c)<i.hl-Math.abs(l)?c=Math.sign(c||1)*(i.hw+n):l=Math.sign(l||1)*(i.hl+n),[i.x+c*r+l*s,i.z-c*s+l*r])}function Mp(i,t,e){for(let n of pc(i,e).box)if(t<n.h&&t>n.y-.1&&i>n.x0-.12&&i<n.x1+.12&&e>n.z0-.12&&e<n.z1+.12)return!0;return t<oe(i,e)+.14}var ot=(i,t,e)=>i<t?t:i>e?e:i,pn=i=>i*i*(3-2*i),We=i=>i-Math.PI*2*Math.round(i/(Math.PI*2)),Vt=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],Yn=i=>[-i[0],-i[1],-i[2],i[3]],wi=i=>[0,Math.sin(i/2),0,Math.cos(i/2)],Ei=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},fe=(i,t)=>{let[e,n,s,r]=i,o=2*(n*t[2]-s*t[1]),a=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*o+n*c-s*a,t[1]+r*a+s*o-e*c,t[2]+r*c+e*a-n*o]},Qi=(i,t)=>{let e=Math.hypot(...i),n=Math.hypot(...t),s=e*n+i[0]*t[0]+i[1]*t[1]+i[2]*t[2],r=[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0],s],o=Math.hypot(...r)||1;return r.map(a=>a/o)},Au=i=>{let t=i[3]<0?-1:1,e=Math.hypot(i[0],i[1],i[2]),n=e<1e-7?2*t:2*Math.atan2(e,t*i[3])/e*t;return[i[0]*n,i[1]*n,i[2]*n]},Sp=i=>{let t=Math.hypot(...i);if(t<1e-7)return[i[0]/2,i[1]/2,i[2]/2,1];let e=Math.sin(t/2)/t;return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},wr=(i,t,e,n,s,r,o)=>{let a=e[n]*s[r]+e[n+1]*s[r+1]+e[n+2]*s[r+2]+e[n+3]*s[r+3],c=a<0?-o:o,l=1-o,h=e[n]*l+s[r]*c,u=e[n+1]*l+s[r+1]*c,f=e[n+2]*l+s[r+2]*c,d=e[n+3]*l+s[r+3]*c,g=1/Math.hypot(h,u,f,d);i[t]=h*g,i[t+1]=u*g,i[t+2]=f*g,i[t+3]=d*g};var _c={walk:1.4,jog:2.75,sprint:5.7},my=["walkSlow","walk","walkFast","jog","run","sprint"];function bp(i){let t=i.head,e=t.bones.length,n={};for(let[s,r]of Object.entries(t.clips)){let o=e*4+6,a=i.i16(r.n,o),c=new Float32Array(r.n*e*4),l=new Float32Array(r.n*3),h=new Float32Array(r.n*3);for(let u=0;u<r.n;u++){for(let f=0;f<e*4;f++)c[u*e*4+f]=a[u*o+f]/32767;for(let f=0;f<3;f++)l[u*3+f]=a[u*o+e*4+f]/1e4,h[u*3+f]=a[u*o+e*4+3+f]/(f<2?5e3:1e4)}n[s]={...r,name:s,q:c,pel:l,root:h,ct:r.ct&&Array.from(r.ct,u=>+u)},r.kind==="loop"&&(n[s].speed=r.stride/(r.n-1)*30)}return{bones:t.bones,fingers:t.fingers,hands:t.hands,clips:n}}var xc=class{constructor(t,e){this.m=t,this.clips=t.clips,this.rig=e;let n=this.B=t.bones,s=this.ix=Object.fromEntries(n.map((o,a)=>[o,a]));this.par=n.map(o=>{let a=e.par[e.bones.indexOf(o)];return a<0?-1:s[e.bones[a]]}),this.off=n.map(o=>e.pos[e.bones.indexOf(o)]),this.legs=["L","R"].map(o=>({th:s[o+"Thigh"],ca:s[o+"Calf"],ft:s[o+"Foot"],to:s[o+"Toe0"],l1:Math.hypot(...this.off[s[o+"Calf"]]),l2:Math.hypot(...this.off[s[o+"Foot"]])}));{let o=[];e.bones.forEach((a,c)=>{o[c]=e.par[c]<0?e.rot[c]:Vt(o[e.par[c]],e.rot[c])});for(let a of this.legs){let c=Yn(o[e.bones.indexOf(n[a.ft])]),l=Yn(o[e.bones.indexOf(n[a.to])]),h=a===this.legs[0]?1:-1;a.heel=[-.022,.022].map(u=>fe(c,[h*.008+u,-.103,-.073])),a.tip=[-.03,.03].map(u=>fe(l,[h*-.004+u,.004,.078]))}for(let a of this.legs)a.front=Math.sign(fe(o[e.bones.indexOf(n[a.th])],[0,1,0])[2])}let r=n.length;this.n=r,this.q=new Float32Array(r*4),this.pel=new Float32Array(3),this.prevQ=new Float32Array(r*4),this.prevP=new Float32Array(3),this.lastQ=new Float32Array(r*4),this.lastP=new Float32Array(3),this.oq=new Float32Array(r*3),this.vq=new Float32Array(r*3),this.op=new Float32Array(3),this.vp=new Float32Array(3),this.tq=new Float32Array(r*4),this.tp=new Float32Array(3),this.wq=n.map(()=>[0,0,0,1]),this.wp=n.map(()=>[0,0,0]),this.lq=n.map(()=>[0,0,0,1]),this.feet=[0,1].map(()=>({lock:!1,x:0,z:0,yaw:0,ox:0,oz:0,h:0,h0:0,h1:0,sx:0,sz:0,T:.3,cx:0,cz:0,out:[0,0,0],tilt:[0,0,0,1],slip:0,w:1})),this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,yaw:n,y:oe(t,e),vy:0,speed:0,yawRate:0,phase:.69,mode:"idle",clip:this.clips.idle,f:0,rate:1,warp:1,lean:0,pitch:0,drop:0,effort:0,breath:0,t:0,still:0,look:0,lookPitch:0,vx:0,vz:0,stairK:0,acc:0,fresh:!0}),this.oq.fill(0),this.vq.fill(0),this.op.fill(0),this.vp.fill(0);for(let s of this.feet)Object.assign(s,{lock:!1,ox:0,oz:0,h:this.y,h0:this.y,h1:this.y,cx:0,cz:0,gx:0,gz:0,pick:null,w:1});this.update(1/60,null),this.fresh=!1}sample(t,e,n,s){let r=t.n-1;e=t.kind==="loop"||t.kind==="idle"?(e%r+r)%r:ot(e,0,r);let a=Math.min(Math.floor(e),r-1),c=e-a,l=this.n*4,h=a*l,u=h+l;for(let f=0;f<this.n;f++){let d=f*4;wr(n,d,t.q,h+d,t.q,u+d,c)}for(let f=0;f<3;f++)s[f]=t.pel[a*3+f]*(1-c)+t.pel[a*3+3+f]*c}contact(t,e,n){if(!t.ct)return 1;let s=t.n-1;e=t.kind==="loop"?(e%s+s)%s:ot(e,0,s);let r=Math.floor(e),o=t.kind==="loop"?(r+1)%s:Math.min(r+1,s),a=e-r,c=l=>t.ct[l]>>n&1;return c(r)*(1-a)+c(o)*a}frame(t,e){let n=t.n-1,s=((t.R-t.L)%n+n)%n;return e-=Math.floor(e),t.L+(e<.5?e*2*s:s+(e*2-1)*(n-s))}gait(t){let e=my.map(r=>this.clips[r]);if(t<=e[0].speed)return[e[0],e[0],0,e[0].stride*ot(t/e[0].speed,.72,1)];let n=0;for(;n<e.length-2&&t>e[n+1].speed;)n++;let s=ot((t-e[n].speed)/(e[n+1].speed-e[n].speed),0,1);return[e[n],e[n+1],s,e[n].stride+(e[n+1].stride-e[n].stride)*s]}pose(t,e){if(this.mode!=="move")return this.sample(this.clip,this.f,t,e);let[n,s,r]=this.gait(this.gv);if(this.sample(n,this.frame(n,this.phase),t,e),r<.001)return;let o=this.tq2||(this.tq2=new Float32Array(this.n*4)),a=this.tp2||(this.tp2=[0,0,0]);this.sample(s,this.frame(s,this.phase),o,a);for(let c=0;c<this.n;c++)wr(t,c*4,t,c*4,o,c*4,r);for(let c=0;c<3;c++)e[c]+=(a[c]-e[c])*r}go(t,e,n,s=1,r=1){let o=this.dt||.016666666666666666;Object.assign(this,{mode:t,clip:e,f:n,rate:s,warp:r}),t==="move"&&(this.gv=this.speed,this.freq=this.speed/this.gait(this.speed)[3]),this.pose(this.tq,this.tp);for(let a=0;a<this.n;a++){let c=a*4,l=this.lastQ.subarray(c,c+4),h=this.prevQ.subarray(c,c+4),u=this.tq.subarray(c,c+4),f=Au(Vt(l,Yn(u))),d=Au(Vt(h,Yn(u)));for(let g=0;g<3;g++)this.oq[a*3+g]=f[g],this.vq[a*3+g]=ot((f[g]-d[g])/o,-9,9)*.5}for(let a=0;a<3;a++)this.op[a]=this.lastP[a]-this.tp[a],this.vp[a]=ot((this.lastP[a]-this.prevP[a])/o,-2,2)*.5}begin(t,e){let n=We(t-this.yaw),s=Math.abs(n);if(this.dir0=t,s<.5){let a=e>2;this.go("start",this.clips[a?"runStart":"walkStart"],a?2:5,a?1.3:1.5),this.turnTo=n;return}let r=s<1.55?60:s<2.6?120:180,o=this.clips["turn"+(n>0?"L":"R")+r];this.go("start",o,2,{60:1.45,120:1.6,180:1.7}[r],s/(r*Math.PI/180)),this.turnTo=0}halt(){let t=this.speed>2.1,e=[9];for(let o of["","M"]){let a=this.clips[(t?"runStop":"walkStop")+o];for(let c=0;c<=(t?3:9);c++){let l=Math.abs((a.ph[c]-this.phase+1.5)%1-.5)+c*.004;l<e[0]&&(e=[l,a,c])}}let[,n,s]=e,r=Math.max(.6,(n.root[s*3+4]-n.root[s*3+1])*30);this.go("stop",n,s,ot(this.speed/r,.95,1.5))}update(t,e){this.dt=t,this.t+=t;let n=e&&e.mag>.08,s=n?e.dir:this.yaw,r=n?e.pace:0,o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=gc(this.x+o*.35,this.z+a*.35,.25)||gc(this.x,this.z,.15),l=Math.abs(o);this.stairK+=((c&&l>.5?1:0)-this.stairK)*(1-Math.exp(-t*9));let h=c&&l>.5;h&&(r=r>2?Math.min(r,2.45):Math.min(r,.92));let u=Tu(this.x,this.z),f=-(u[0]*o+u[2]*a);h||(r*=1-ot(f,-.5,.5)*.9);let d=0,g=0;if(this.mode==="idle")this.speed=0,this.f+=t*this.clip.fps,this.still+=t,this.clip.name==="look"&&this.f>this.clip.n-6?this.go("idle",this.clips.idle,0):this.clip.name==="idle"&&this.still>14&&(this.still=0,this.go("idle",this.clips.look,0)),n&&(this.still=0,this.begin(s,r));else if(this.mode==="start"||this.mode==="stop"){let M=this.clip,T=this.f,R=Math.min(M.n-1,T+t*30*this.rate);this.f=R;let P=(U,W)=>{let $=Math.min(Math.floor(U),M.n-2),st=U-$;return M.root[$*3+W]*(1-st)+M.root[$*3+3+W]*st},w=P(T,2),b=P(R,0)-P(T,0),A=P(R,1)-P(T,1),I=b*Math.cos(w)-A*Math.sin(w),N=b*Math.sin(w)+A*Math.cos(w),B=Math.sin(this.yaw),V=Math.cos(this.yaw);d=I*V+N*B,g=-I*B+N*V,this.speed=Math.hypot(b,A)/t;let k=(P(R,2)-w)*this.warp,X=R/(M.n-1);if(this.mode==="start"){if(this.turnTo){let U=this.turnTo*(1-Math.exp(-t*6));this.turnTo-=U,k+=U}if(n&&X>.35){let U=(M.root[(M.n-1)*3+2]-P(R,2))*this.warp+(this.turnTo||0),W=We(s-this.yaw-k-U);k+=ot(W*5,-2.6,2.6)*t}this.yaw=We(this.yaw+k),!n&&(X<.45||this.speed<.35)?this.go("idle",this.clips.idle,0):n?X>=.97&&(this.phase=M.ph[M.n-1],this.speed=ot(this.speed,.85,2.6),this.acc=0,this.go("move",null,0)):(this.phase=M.ph[Math.round(R)],this.speed<1&&(this.speed=1),this.halt())}else{this.yaw=We(this.yaw+k);let U=M.name.startsWith("run")?27:38;n?this.speed>.75&&R<U*.55?(this.phase=M.ph[Math.round(R)],this.acc=0,this.go("move",null,0)):(this.speed<.45||R>U*.7)&&this.begin(s,r):R>=U&&(this.still=0,this.go("idle",this.clips.idle,0))}}else{let M=We(s-this.yaw),T=Math.abs(M),R=r||0;n&&(T>1.7&&this.speed>1?R=Math.min(R,1.15):T>.8&&(R=Math.min(R,1.2+2.4*(1.7-T))),R=Math.max(R,.8));let P=n?R>this.speed?this.speed<2.2?3.4:4.6:h?8:7:9,b=ot(((n?R:2.7)-this.speed)*6,-P,P);this.acc+=(b-this.acc)*(1-Math.exp(-t*14)),this.speed=Math.max(.7,this.speed+this.acc*t);let A=ot(4.4-this.speed*.38,2.1,4.2);this.yawRate+=(ot(M*7,-A,A)-this.yawRate)*(1-Math.exp(-t*11)),this.yaw=We(this.yaw+this.yawRate*t),this.gv=this.speed;let[,,,I]=this.gait(this.speed);if(this.stairK>.01){let N=2*dn.run*(this.speed>1.35?2:1)/Math.max(.5,l);I+=(N-I)*this.stairK,this.speed<1.35&&(this.gv=Math.max(this.gv,1.1))}this.phase+=t*this.speed/I,this.freq=this.speed/I,d=Math.sin(this.yaw)*this.speed*t,g=Math.cos(this.yaw)*this.speed*t,!n&&(this.speed<3.15||h)&&this.halt()}this.mode!=="move"&&(this.yawRate*=Math.exp(-t*9),this.acc*=Math.exp(-t*9));let[x,m]=Ki(this.x+d,this.z+g),p=Math.hypot(x-this.x,m-this.z),y=Math.hypot(d,g);this.mode==="move"&&y>1e-5&&p<y*.5&&(this.speed=Math.max(.7,this.speed*Math.exp(-t*8))),this.vx=(x-this.x)/t,this.vz=(m-this.z)/t,this.x=x,this.z=m,this.pose(this.q,this.pel);let v=15,_=Math.exp(-v*t);for(let M=0;M<this.n;M++){let T=[0,0,0];for(let w=0;w<3;w++){let b=M*3+w,A=this.oq[b],I=this.vq[b]+v*A;T[w]=this.oq[b]=(A+I*t)*_,this.vq[b]=(this.vq[b]-v*I*t)*_}let R=M*4,P=Vt(Sp(T),this.q.subarray(R,R+4));this.q[R]=P[0],this.q[R+1]=P[1],this.q[R+2]=P[2],this.q[R+3]=P[3]}for(let M=0;M<3;M++){let T=this.op[M],R=this.vp[M]+v*T;this.op[M]=(T+R*t)*_,this.vp[M]=(this.vp[M]-v*R*t)*_,this.pel[M]+=this.op[M]}this.prevQ.set(this.lastQ),this.prevP.set(this.lastP),this.lastQ.set(this.q),this.lastP.set(this.pel),this.fresh&&(this.prevQ.set(this.q),this.prevP.set(this.pel)),this.layers(t,e,f,h),this.plant(t,h)}layers(t,e,n,s){let r=(g,x,m)=>g+(x-g)*(1-Math.exp(-t*m)),o=this.speed,a=Math.sin(this.yaw)>0?1:-1;this.lean=r(this.lean,ot(o*this.yawRate/9.8*.8,-.24,.24),8),this.pitch=r(this.pitch,ot(this.acc*.012,-.07,.07)+ot(n,-.3,.3)*.5+this.stairK*(a>0?.11:-.02),7),this.effort=r(this.effort,ot(o/5.7,0,1),o>3?.16:.07),this.breath+=t*(1.5+this.effort*3.2);let c=e&&e.look!=null?We(e.look-this.yaw):0,l=Math.abs(c)<1.9?ot(c,-.95,.95)*(this.mode==="idle"?.75:.4):0;this.look=r(this.look,ot(l+this.yawRate*.1,-.9,.9),4.5);let h=this.ix,u=Math.sin(this.breath),f=.01+this.effort*.03,d=(g,x,m)=>{let p=h[g];this.extra[p]=this.extra[p]?Vt(Ei(x,m),this.extra[p]):Ei(x,m)};this.extra={},d("Pelvis",[0,0,1],-this.lean*.75),d("Pelvis",[1,0,0],this.pitch*.35),d("Spine1",[1,0,0],this.pitch*.65),d("Spine1",[0,0,1],-this.lean*.15),d("Spine2",[1,0,0],-u*f),d("Neck",[1,0,0],u*f*.8-this.pitch*.6),d("LClavicle",[0,0,1],u*f*.9),d("RClavicle",[0,0,1],-u*f*.9),d("Spine2",[0,1,0],this.look*.18),d("Neck",[0,1,0],this.look*.34),d("Head",[0,1,0],this.look*.48),d("Head",[0,0,1],this.lean*.5)}fk(t){let e=wi(this.yaw),n=Yn(e);for(let s=0;s<this.n;s++){let r=this.par[s],o=s*4,a=[this.q[o],this.q[o+1],this.q[o+2],this.q[o+3]],c;if(r<0){c=Vt(e,a);let h=fe(e,this.pel);this.wp[s]=[this.x+h[0],t+h[1],this.z+h[2]]}else{c=Vt(this.wq[r],a);let h=fe(this.wq[r],this.off[s]),u=this.wp[r];this.wp[s]=[u[0]+h[0],u[1]+h[1],u[2]+h[2]]}let l=this.extra[s];l&&(c=Vt(Vt(e,Vt(l,n)),c)),this.wq[s]=c}}plant(t,e){let n=this.feet,s=Math.sin(this.yaw),r=Math.cos(this.yaw);this.fk(0);let o=this.legs.map(m=>[this.wp[m.to].slice()]);o.forEach((m,p)=>this.sole(p,m[0][1]));for(let m=0;m<2;m++){let p=n[m],[y]=o[m],v,_=.25,M=.3;if(this.mode==="move"){let[N,B,V]=this.gait(this.gv);v=this.contact(N,this.frame(N,this.phase),m)*(1-V)+this.contact(B,this.frame(B,this.phase),m)*V,_=(((m?.5:0)-this.phase)%1+1)%1/Math.max(.3,this.freq),M=_}else{if(v=this.contact(this.clip,this.f,m),this.clip.ct&&v<.5){let N=Math.floor(this.f);for(;N<this.clip.n-1&&!(this.clip.ct[N]>>m&1);)N++;_=Math.max(.01,(N-this.f)/30/this.rate)}M=_}let T=v>.5,R=y[0]+p.ox,P=y[2]+p.oz;if(T||(p.wait=!1),T&&!p.lock&&!p.wait&&(p.lock=!0,p.x=R,p.z=P,p.h1=oe(R,P),p.yaw=this.yaw),p.lock){let N=p.x-y[0],B=p.z-y[2],V=Math.hypot(N,B);!T||V>.3+.22*this.stairK||p.far&&!(e&&this.speed<1.35&&p.h1<p.h0-.02)?(p.lock=!1,p.wait=T,p.h0=p.h,p.T=Math.max(.12,M),p.sx=p.x,p.sz=p.z,p.cx=p.cz=p.gx=p.gz=0,p.pick=null):(p.ox=N,p.oz=B,p.h+=(p.h1-p.h)*(1-Math.exp(-t*40)))}if(!p.lock){let N=ot(1-_/p.T,0,1),B=Math.exp(-t*(6+10*N));p.ox=(p.ox-p.cx)*B+p.cx,p.oz=(p.oz-p.cz)*B+p.cz;let V=y[0]+this.vx*_,k=y[2]+this.vz*_,X=this.mode==="move"?this.reach(m):null,U=N*N,W=X?(this.x+this.vx*_+X[0])*(1-U)+V*U:V,$=X?(this.z+this.vz*_+X[1])*(1-U)+k*U:k,st=this.mode==="move";if(st&&(!p.pick||Math.hypot(p.pick[0]-W,p.pick[1]-$)>.27)){let re=yp(W,$,s,r);p.pick=Math.hypot(re[0]-W,re[1]-$)>.002?re:null}let Nt=st&&p.pick?p.pick[0]-W:0,Qt=st&&p.pick?p.pick[1]-$:0,Jt=1-Math.exp(-t*16);p.gx+=(Nt-p.gx)*Jt,p.gz+=(Qt-p.gz)*Jt,p.h1=oe(W+Nt,$+Qt);let Mt=pn(N),Z=p.gx*Mt,Q=p.gz*Mt;p.ox+=Z-p.cx,p.oz+=Q-p.cz,p.cx=Z,p.cz=Q;let ct=p.h1-p.h0,Ct=ct>0?pn(ot(N*1.75,0,1)):pn(ot(N*1.15-.05,0,1)),gt=p.h0+ct*Ct+(ct>0?.28:-.1)*ct*Math.sin(Math.PI*N)*ot(1-p.sole/.12,0,1)-Math.max(0,p.sole-.05)*.8*ot(Math.abs(ct)/.3,0,1),Yt=y[0]+p.ox,Ie=y[2]+p.oz,L=this.clear(Yt,Ie,s,r);gt=Math.max(gt,L-Math.max(0,Math.min(y[1],p.sole)-.012)),p.h+=(gt-p.h)*(1-Math.exp(-t*45)),p.h=Math.max(p.h,L-Math.max(0,Math.min(y[1],p.sole))-.004)}p.w+=((T?1:0)-p.w)*(1-Math.exp(-t*26));let w=Math.max(.007,y[1]),b=w+(Math.min(w,.016)-w)*p.w;this.sole(m,b),p.out=[y[0]+p.ox,b+p.h,y[2]+p.oz];let A=Tu(p.out[0],p.out[2]),I=Qi([0,1,0],A);p.tilt=p.tilt.map((N,B)=>N+(I[B]-N)*(1-Math.exp(-t*16)))}let a=Math.min(n[0].h,n[1].h),c=(n[0].h+n[1].h)/2,l=a+(c-a)*(e?.75:.9);this.fresh&&(this.y=l,this.vy=0);let h=e?11:14,u=this.vy+h*(this.y-l),f=Math.exp(-h*t),d=this.y-l;this.y=l+(d+u*t)*f,this.vy=(this.vy-h*u*t)*f;let g=0,x=[];for(let m=0;m<2;m++){let p=this.legs[m],y=n[m],v=fe(Vt(y.tilt,y.fq),this.off[p.to].map(b=>-b)),_=[y.out[0]+v[0],y.out[1]+v[1],y.out[2]+v[2]],M=this.wp[p.th];x.push(_);let T=(p.l1+p.l2)*.985,R=(M[0]-_[0])**2+(M[2]-_[2])**2,P=_[1]+Math.sqrt(Math.max(.02,T*T-R)),w=M[1]+this.y;w>P&&(g=Math.max(g,(w-P)*(y.lock?1:e&&this.speed<1.35?.85:.6)))}this.drop+=(Math.min(g,.22)-this.drop)*(1-Math.exp(-t*(g>this.drop?40:9))),this.fk(this.y-this.drop);for(let m=0;m<2;m++)this.leg(this.legs[m],x[m],n[m]);for(let m=0;m<this.n;m++)this.lq[m]=this.par[m]<0?this.wq[m]:Vt(Yn(this.wq[this.par[m]]),this.wq[m])}reach(t){let[e,,,n]=this.gait(this.gv),s=e.name+t;if(this.rc||={},!this.rc[s]){let l=new Float32Array(this.n*4),h=[0,0,0];this.sample(e,this.frame(e,t?.5:0),l,h);let u=[],f=[];for(let d=0;d<this.n;d++){let g=this.par[d],x=l.subarray(d*4,d*4+4);if(g<0)u[d]=x,f[d]=h;else{u[d]=Vt(u[g],x);let m=fe(u[g],this.off[d]);f[d]=m.map((p,y)=>p+f[g][y])}}this.rc[s]=f[this.legs[t].to]}let r=this.rc[s],o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=r[2];return[r[0]*a+c*o,-r[0]*o+c*a]}clear(t,e,n,s){let r=-9;for(let o=-.41;o<=.37;o+=.04)r=Math.max(r,oe(t+n*o,e+s*o)-Math.max(0,o-.1,-.17-o)*2.2);return r}sole(t,e){let n=this.legs[t],s=this.feet[t],r=this.wq[n.ft],o=this.wq[n.to],a=this.off[n.to],c=e,l=(h,u)=>{let f=null;for(let m of h){let p=u(m);(!f||p[1]<f[1])&&(f=p)}let d=Math.hypot(...f);if(e+f[1]>=0)return c=Math.min(c,e+f[1]),null;let g=-e,x=Math.sqrt(Math.max(.01,d*d-g*g))/(Math.hypot(f[0],f[2])||1);return c=Math.min(c,0),Qi(f,[f[0]*x,g,f[2]*x])};for(let h=0;h<2;h++){let u=l(n.heel,f=>fe(r,[f[0]-a[0],f[1]-a[1],f[2]-a[2]]));if(!u)break;r=Vt(u,r),o=Vt(u,o)}for(let h=0;h<2;h++){let u=l(n.tip,f=>fe(o,f));if(!u)break;o=Vt(u,o)}s.fq=r,s.tq=o,s.sole=c}leg(t,e,n){let s=this.wp[t.th],r=this.wp[t.ca],o=this.wp[t.ft],a=(A,I)=>[A[0]-I[0],A[1]-I[1],A[2]-I[2]],c=(A,I)=>A[0]*I[0]+A[1]*I[1]+A[2]*I[2],l=a(e,s),h=Math.hypot(...l);n.far=h>(t.l1+t.l2)*1.012;let u=(t.l1+t.l2)*.9985,f=.014,d=u-f;if(h>d){let A=d+f*(1-Math.exp(-(h-d)/f));l=l.map(I=>I*A/h),h=A}let g=l.map(A=>A/h),x=a(r,s),m=fe(this.wq[t.th],[0,t.front,0]),p=c(m,g),y=m.map((A,I)=>A-g[I]*p),v=Math.hypot(...y)||1,_=(t.l1*t.l1-t.l2*t.l2+h*h)/(2*h),M=Math.sqrt(Math.max(0,t.l1*t.l1-_*_)),T=s.map((A,I)=>A+g[I]*_+y[I]/v*M),R=s.map((A,I)=>A+l[I]),P=Qi(x,a(T,s)),w=Qi(fe(P,a(o,r)),a(R,T));this.wq[t.th]=Vt(P,this.wq[t.th]),this.wq[t.ca]=Vt(w,Vt(P,this.wq[t.ca])),this.wq[t.ft]=Vt(n.tilt,n.fq),this.wq[t.to]=Vt(n.tilt,n.tq),this.wp[t.ca]=T,this.wp[t.ft]=R;let b=fe(this.wq[t.ft],this.off[t.to]);this.wp[t.to]=R.map((A,I)=>A+b[I])}};var Je=i=>{i=(i*7919+13)%2147483647||1;let t=()=>(i=i*16807%2147483647)/2147483647;return t(),t(),t.pick=e=>e[Math.floor(t()*e.length)],t.r=(e,n)=>e+t()*(n-e),t};var ts=D,Jo=new ts,ji=new Ft,gy=new ts,$o=new ts,xy=new ts,$t=(i,t,e,n=0,s=1)=>new Dt().compose(new ts(i,t,e),new Ne().setFromAxisAngle(new ts(0,1,0),n),Array.isArray(s)?new ts(...s):new ts(s,s,s)),_y=[[0,0],[1,0],[1,1],[0,1]],es=class{constructor(){this.b={},this.M=null,this.R=null}at(t){return this.M=t,this.R=t?new zt().getNormalMatrix(t):null,this}bin(t){return this.b[t]||={p:[],n:[],u:[],c:[],i:[]}}quad(t,e,n,s,r,o=16777215,a){let c=this.bin(t),l=c.p.length/3,h=[e,n,s,r];Jo.crossVectors($o.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),xy.set(r[0]-e[0],r[1]-e[1],r[2]-e[2])).normalize(),ji.set(o);let u=Math.abs(Jo.x),f=Math.abs(Jo.y),d=this.R?gy.copy(Jo).applyMatrix3(this.R).normalize():Jo,g=d.x,x=d.y,m=d.z;for(let p=0;p<4;p++){let y=h[p];a?c.u.push(...(a===1?_y:a)[p]):f>.7?c.u.push(y[0],-y[2]):u>.7?c.u.push(y[2],y[1]):c.u.push(y[0],y[1]),this.M?($o.set(y[0],y[1],y[2]).applyMatrix4(this.M),c.p.push($o.x,$o.y,$o.z)):c.p.push(y[0],y[1],y[2]),c.n.push(g,x,m),c.c.push(ji.r,ji.g,ji.b)}c.i.push(l,l+1,l+2,l,l+2,l+3)}box(t,e,n,s,r,o,a,c,l=""){let h=(u,f,d,g,x)=>{l.includes(u)||this.quad(t,f,d,g,x,c)};h("t",[e,r,a],[n,r,a],[n,r,o],[e,r,o]),h("b",[e,s,o],[n,s,o],[n,s,a],[e,s,a]),h("s",[e,s,a],[n,s,a],[n,r,a],[e,r,a]),h("n",[n,s,o],[e,s,o],[e,r,o],[n,r,o]),h("e",[n,s,a],[n,s,o],[n,r,o],[n,r,a]),h("w",[e,s,o],[e,s,a],[e,r,a],[e,r,o])}flat(t,e,n,s,r,o,a,c){this.quad(t,[e,o,r],[n,o,r],[n,o,s],[e,o,s],a,c)}face(t,e,n,s,r,o,a,c){this.quad(t,[n,s,o],[e,s,o],[e,r,o],[n,r,o],a,c)}geo(t,e,n=16777215,s){s&&e.applyMatrix4(s),this.M&&e.applyMatrix4(this.M);let r=this.bin(t),o=r.p.length/3,a=e.attributes.position,c=e.attributes.normal,l=e.attributes.uv;ji.set(n);for(let h=0;h<a.count;h++)r.p.push(a.getX(h),a.getY(h),a.getZ(h)),r.n.push(c.getX(h),c.getY(h),c.getZ(h)),r.u.push(l?l.getX(h):0,l?l.getY(h):0),r.c.push(ji.r,ji.g,ji.b);if(e.index)for(let h of e.index.array)r.i.push(o+h);else for(let h=0;h<a.count;h++)r.i.push(o+h)}cyl(t,e,n,s,r,o,a,c,l){this.geo(t,new bn(o,r,a,c,1),l,$t(e,n+a/2,s))}done(t,e,{cast:n=!0,cell:s=0}={}){let r=[];for(let[o,a]of Object.entries(this.b)){let c=new Map;if(s)for(let l=0;l<a.i.length;l+=3){let h=a.i[l]*3,u=Math.floor(a.p[h]/s)*1e3+Math.floor(a.p[h+2]/s),f=c.get(u);f||c.set(u,f=[]),f.push(a.i[l],a.i[l+1],a.i[l+2])}else c.set(0,a.i);for(let l of c.values()){let h=new ge,u=a.p,f=a.n,d=a.u,g=a.c,x=l;if(c.size>1){let _=new Map;u=[],f=[],d=[],g=[],x=l.map(M=>{let T=_.get(M);return T===void 0&&(T=_.size,_.set(M,T),u.push(a.p[M*3],a.p[M*3+1],a.p[M*3+2]),f.push(a.n[M*3],a.n[M*3+1],a.n[M*3+2]),d.push(a.u[M*2],a.u[M*2+1]),g.push(a.c[M*3],a.c[M*3+1],a.c[M*3+2])),T})}let m=u.length/3,p=new Int8Array(m*3),y=new Uint8Array(m*3);for(let _=0;_<m*3;_++)p[_]=Math.round(f[_]*127),y[_]=Math.round(Math.sqrt(Math.min(1,g[_]))*255);h.setAttribute("position",new Gt(u,3)),h.setAttribute("normal",new ie(p,3,!0)),h.setAttribute("uv",new Gt(d,2)),h.setAttribute("color",new ie(y,3,!0)),h.setIndex(x);let v=new ce(h,e[o]);v.receiveShadow=!0,v.castShadow=n&&!e[o].userData.noCast,v.matrixAutoUpdate=!1,t.add(v),r.push(v)}}return this.b={},r}};var Ti=D,kt=Je(7),ze=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),yc=new Ti(-.62,.44,-.52).normalize(),mn=(i,t,e=!0,n=!0,s=i)=>{let r=document.createElement("canvas");r.width=i,r.height=s,t(r.getContext("2d"),i,s);let o=new qi(r);return e&&(o.colorSpace=Le),n&&(o.wrapS=o.wrapT=Gi),o.anisotropy=8,o},Er=(i,t,e,n)=>{for(let s=0;s<e;s++){let r=kt()<.5?0:255;i.fillStyle=`rgba(${r},${r},${r},${n*kt()})`;let o=1+kt()*2;i.fillRect(kt()*t,kt()*t,o,o)}},wp={value:0},Ep=`uniform vec3 sun, zen, mid, hor, warm; uniform float night, cloud;
  vec3 sky(vec3 d){ float y=max(d.y,0.), s=max(dot(d,sun),0.), side=pow(max(dot(normalize(vec3(d.x,.0001,d.z)),normalize(vec3(sun.x,.0001,sun.z)))*.5+.5,0.),2.5); vec3 lo=mix(hor,warm,side); vec3 c=mix(lo,mid,smoothstep(0.,.32,y)); c=mix(c,zen,smoothstep(.22,.95,y)); float up=smoothstep(-.08,.06,sun.y); c+=up*(1.-cloud*.8)*(mix(warm,vec3(1.),.35)*pow(s,10.)*.25+mix(vec3(1.,.6,.3),vec3(1.,.95,.85),smoothstep(.1,.5,sun.y))*(pow(s,180.)*1.2+smoothstep(.99955,.9998,s)*9.)); return c; }`,Tp={clear:{cloud:.25,far:1500,near:90,wet:0,rain:0,dust:0,name:"Clear"},haze:{cloud:.4,far:620,near:30,wet:0,rain:0,dust:.25,name:"Humid haze"},dust:{cloud:.5,far:210,near:8,wet:0,rain:0,dust:1,name:"Dust in the air"},rain:{cloud:1,far:420,near:15,wet:1,rain:1,dust:0,name:"Rain"}},vc=class{constructor(t,e,n){this.scene=t,this.renderer=e,this.tier=n,this.t=0,this.hour=16.9,this.w={...Tp.clear},this.goal="clear",t.fog=new lo(11898748,45,900),this.u={sun:{value:new Ti},zen:{value:new Ti},mid:{value:new Ti},hor:{value:new Ti},warm:{value:new Ti},night:{value:0},cloud:{value:.25},t:{value:0}};let s=this.sky=new ce(new qn(2e3,32,20),new rn({side:Ye,depthWrite:!1,fog:!1,uniforms:this.u,vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww; }",fragmentShader:`varying vec3 d; uniform float t; ${Ep}
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec3 v=normalize(d); vec3 c=sky(v); if(v.y>.015){
        if(night>.01){ vec3 q=floor(v*170.); float k=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.5); vec3 f=fract(v*170.)-.5; c+=night*(1.-cloud)*step(.9965,k)*smoothstep(.45,.05,length(f))*(.35+.65*fract(k*917.))*smoothstep(.02,.25,v.y); }
        vec2 p=v.xz/(v.y+.12)*vec2(.9,2.2)+t*.0016; float q=n(p)*.55+n(p*2.3)*.28+n(p*5.1)*.17; float k=smoothstep(.74-cloud*.62,1.02-cloud*.45,q)*smoothstep(.015,.16,v.y)*(.45+.5*cloud); vec3 cc=mix(mix(hor,vec3(1.),.25)*(.75+.5*max(dot(v,sun),0.)),hor*.8,cloud); c=mix(c,cc,k); } gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}));s.renderOrder=5,s.frustumCulled=!1,t.add(s),this.probe=new xs;{let a=new ce(new qn(900,24,14),s.material);this.probe.add(a),this.gr=new ce(new xo(60,24).rotateX(-Math.PI/2),new Pn({color:7034436})),this.gr.position.y=-3,this.probe.add(this.gr)}this.pm=new yr(e);let r=this.sun=new Fo(16761994,3.5);r.castShadow=!0,this.r=7.5;let o=r.shadow;Object.assign(o.camera,{near:1,far:90}),o.mapSize.setScalar(n?2048:1024),o.bias=-4e-4,o.radius=2.2,t.add(r,r.target),this.hemi=new Io(9414360,9071180,.75),t.add(this.hemi),this.lampAt=[],this.spots=[0,1,2].slice(0,n?3:2).map(()=>{let a=new Do(16757865,0,15,1.6);return a.position.set(0,-50,0),t.add(a),a}),this.materials(),this.shadowSize(7.5),this.time(this.hour,1),this.sea()}shadowSize(t){if(Math.abs(t-this.r)<.5&&this.sized)return;this.sized=1,this.r=t;let e=this.sun.shadow.camera;Object.assign(e,{left:-t,right:t,top:t,bottom:-t}),e.updateProjectionMatrix(),this.sun.shadow.normalBias=.018*t/7.5}time(t,e){this.hour=t=(t%24+24)%24;let n=(t-6)/12*Math.PI,s=Math.sin(n),r=this.u,o=this.w;yc.set(Math.cos(n),s*.9,-.5+.82*Math.max(0,s)).normalize(),r.sun.value.copy(yc);let a=yc.y,c=pn(ot((a-.12)/.36,0,1)),l=1-pn(ot((a+.22)/.24,0,1));this.night=l,this.lit=1-pn(ot((a+.04)/.16,0,1));let h=ze(ze([.1,.17,.36],[.085,.22,.55],c),[.006,.01,.026],l),u=ze(ze([.34,.42,.6],[.26,.46,.76],c),[.012,.02,.046],l),f=ze(ze([.62,.46,.42],[.6,.72,.82],c),[.04,.04,.055],l),d=ze(ze([1,.6,.3],[.74,.78,.8],c),[.05,.044,.05],l),g=ze(ze([.4,.38,.38],[.5,.53,.56],c),[.018,.02,.026],l),x=ze(ze([.7,.48,.3],[.72,.6,.44],c),[.045,.034,.024],l),m=ot((o.cloud-.4)*1.4,0,1);[h,u,f,d]=[h,u,f,d].map((w,b)=>ze(ze(w,g,m*[.9,.85,.8,.75][b]),x,o.dust*[.75,.85,.92,.9][b])),r.zen.value.fromArray(h),r.mid.value.fromArray(u),r.hor.value.fromArray(f),r.warm.value.fromArray(d),r.night.value=l,r.cloud.value=o.cloud;let p=ze(f,d,.35),y=this.scene.fog;y.color.setRGB(p[0]*.95,p[1]*.95,p[2]*.95),y.near=o.near,y.far=o.far;let v=(1-m*.92)*(1-o.dust*.6),_=this.sun,M=pn(ot((a+.01)/.14,0,1)),T=M<.02;this.dir=(this.dir||new Ti).copy(T?new Ti(-.35,.72,-.45).normalize():yc),T||(this.dir.y=Math.max(.1,this.dir.y)),this.dir.normalize();let R=ze([1,.52,.24],[1,.93,.82],pn(ot(a/.5,0,1)));T?(_.color.setRGB(.42,.55,.95),_.intensity=.42*l*v):(_.color.setRGB(...R),_.intensity=(2.3+1.7*c)*M*v),this.hemi.color.setRGB(...ze(u,[.4,.5,.85],l*.6)),this.hemi.groundColor.setRGB(...ze([.3,.21,.13],[.07,.055,.05],l)),this.hemi.intensity=.85+.35*m*(1-l)+l*1.6,this.gr.material.color.setRGB(...ze([.15,.1,.065].map(w=>w*(1+c)),[.02,.016,.012],l)),this.renderer.toneMappingExposure=.92+.1*l-.08*c;let P=this.m;if(P&&(P.glow.emissiveIntensity=.25+2.6*this.lit,P.win.emissiveIntensity=.04+1.15*this.lit,P.sign.emissiveIntensity=.15+1.1*this.lit,P.neon.emissiveIntensity=.5+2.2*this.lit,this.pools&&(this.pools.material.opacity=.55*this.lit)),e||Math.abs(t-(this.envH??99))>.22||Math.abs(o.cloud-this.envC)>.12){this.envH=t,this.envC=o.cloud;let w=this.scene.environment,b=r.night.value;r.night.value=0,this.scene.environment=this.pm.fromScene(this.probe,.02,.1,1e3).texture,r.night.value=b,w&&w.dispose(),this.scene.environmentIntensity=.62+l*.5}}weather(t){this.goal=t}materials(){let t=mn(512,(h,u)=>{h.fillStyle="#a89a86",h.fillRect(0,0,u,u);let f=u/8;for(let d=0;d<8;d++)for(let g=-1;g<8;g++){let x=g*f+d%2*f/2,m=kt()*26-13;h.fillStyle=`rgb(${190+m},${174+m},${150+m})`,h.fillRect(x+1.6,d*f+1.6,f-3.2,f-3.2),h.fillStyle="rgba(255,240,214,.16)",h.fillRect(x+1.6,d*f+1.6,f-3.2,2),h.fillStyle="rgba(40,26,16,.18)",h.fillRect(x+1.6,d*f+f-3.6,f-3.2,2)}Er(h,u,5e3,.13)}),e=mn(512,(h,u)=>{h.fillStyle="#f4f0e8",h.fillRect(0,0,u,u);for(let f=0;f<90;f++)h.fillStyle=`rgba(${kt()<.5?"120,96,70":"255,255,255"},.022)`,h.beginPath(),h.ellipse(kt()*u,kt()*u,20+kt()*88,12+kt()*52,kt()*3,0,7),h.fill();for(let f=0;f<26;f++){let d=kt()*u,g=40+kt()*160,x=h.createLinearGradient(0,0,0,g);x.addColorStop(0,"rgba(110,86,60,.10)"),x.addColorStop(1,"rgba(110,86,60,0)"),h.save(),h.translate(d,kt()*u),h.fillStyle=x,h.fillRect(0,0,2+kt()*7,g),h.restore()}Er(h,u,7e3,.08)}),n=mn(512,(h,u)=>{h.fillStyle="#676360",h.fillRect(0,0,u,u),Er(h,u,26e3,.2);for(let f=0;f<5;f++){h.strokeStyle="rgba(22,20,20,.35)",h.lineWidth=1.2,h.beginPath();let d=kt()*u,g=kt()*u;h.moveTo(d,g);for(let x=0;x<12;x++)d+=kt()*34-17,g+=kt()*26,h.lineTo(d,g);h.stroke()}}),s=mn(512,(h,u)=>{h.fillStyle="#a08a76",h.fillRect(0,0,u,u);for(let f=0;f<520;f++){h.strokeStyle=`rgba(${kt()<.55?"52,38,30":"226,200,172"},.13)`,h.lineWidth=.8+kt()*5,h.beginPath();let d=kt()*u,g=kt()*u;h.moveTo(d,g),h.lineTo(d+kt()*90-20,g+kt()*40-10),h.stroke()}Er(h,u,9e3,.2)}),r=mn(512,(h,u)=>{h.fillStyle="#d9c19a",h.fillRect(0,0,u,u);for(let f=0;f<160;f++){h.strokeStyle=`rgba(${kt()<.5?"140,108,70":"255,240,214"},.12)`,h.lineWidth=2+kt()*4,h.beginPath();let d=kt()*u,g=kt()*u;h.moveTo(g,d),h.quadraticCurveTo(g+40,d+kt()*16-8,g+90,d+kt()*10-5),h.stroke()}Er(h,u,16e3,.14)}),o=mn(256,(h,u)=>{h.fillStyle="#d8d0c4",h.fillRect(0,0,u,u),h.strokeStyle="rgba(80,66,50,.35)",h.lineWidth=2;for(let f of[0,u/2])h.strokeRect(f,0,u/2,u/2),h.strokeRect(f,u/2,u/2,u/2);Er(h,u,900,.06)}),a=mn(256,(h,u)=>{h.fillStyle="#ffffff",h.fillRect(0,0,u,u);for(let f=0;f<220;f++){h.strokeStyle=`rgba(60,34,14,${.04+kt()*.13})`,h.lineWidth=.6+kt()*2;let d=kt()*u;h.beginPath(),h.moveTo(d,0),h.bezierCurveTo(d+kt()*10-5,u*.3,d+kt()*10-5,u*.7,d,u),h.stroke()}});t.repeat.setScalar(1/3.2),e.repeat.setScalar(1/5),n.repeat.setScalar(1/4.5),s.repeat.setScalar(1/34),r.repeat.setScalar(1/4),o.repeat.setScalar(1/1.2),a.repeat.setScalar(1/1.1);let c=(h,u={})=>{let f=new Ue({vertexColors:!0,metalness:0,roughness:.9,...h});return Object.assign(f.userData,u),f.onBeforeCompile=d=>{d.uniforms.wet=wp,d.vertexShader=d.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_COLOR
vColor.rgb*=vColor.rgb;
#endif`),u.wet&&(d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform float wet;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{ float up=smoothstep(.75,.95,(vec4(normalize(vNormal),0.)*viewMatrix).y), pud=smoothstep(.45,.75,fract(sin(dot(floor(vMapUv*.7),vec2(12.9,78.2)))*43758.5)*.0+.62); float k=wet*mix(.35,1.,up); diffuseColor.rgb*=1.-.45*k; roughnessFactor=mix(roughnessFactor,.12,k*.85*pud); }`))},f.customProgramCacheKey=()=>"w"+(u.wet?1:0),f};this.m={pave:c({map:t,bumpMap:t,bumpScale:1.4,roughness:.82},{wet:1}),wall:c({map:e}),road:c({map:n,roughness:.93},{wet:1}),stone:c({map:e,roughness:.86},{wet:1}),rock:c({map:s,bumpMap:s,bumpScale:5,roughness:1},{noCast:1}),sand:c({map:r,bumpMap:r,bumpScale:1.2,roughness:1},{wet:1}),tile:c({map:o,roughness:.32}),wood:c({map:a,roughness:.55}),plain:c({}),fabric:c({roughness:1,side:Ze}),metal:c({roughness:.38,metalness:.8}),leaf:c({side:Ze,roughness:.7}),dark:c({roughness:.1,metalness:.25,envMapIntensity:1.3}),win:c({color:4868684,roughness:.12,metalness:.2,envMapIntensity:1.2,emissive:16754784,emissiveIntensity:.1},{noCast:1}),glow:c({emissive:16752704,emissiveIntensity:2.4,vertexColors:!1,color:2758664},{noCast:1}),neon:c({roughness:.4,emissive:16777215,emissiveIntensity:1},{noCast:1}),sign:c({roughness:.5,vertexColors:!1,emissive:16777215},{noCast:1}),paint:c({roughness:.75},{noCast:1}),glass:new Ue({color:10466488,transparent:!0,opacity:.16,roughness:.03,metalness:.1,envMapIntensity:1.8,depthWrite:!1})},this.m.glass.userData.noCast=1;let l=this.m.neon;l.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb*=vColor.rgb;`),h.fragmentShader=h.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=vColor.rgb;")},l.customProgramCacheKey=()=>"neon",this.m.paint.polygonOffset=!0,this.m.paint.polygonOffsetFactor=-1,this.m.paint.polygonOffsetUnits=-4}sea(){let t=mn(256,(r,o)=>{let a=r.createImageData(o,o),c=[];for(let h=0;h<26;h++)c.push([Math.round(kt()*14-7),Math.round(kt()*18-9),kt()*6.28,.3+kt()]);let l=Array.from({length:256},(h,u)=>Math.cos(u/256*6.2832));for(let h=0;h<o;h++)for(let u=0;u<o;u++){let f=0,d=0;for(let[x,m,p,y]of c){let v=l[(x*u+m*h+p*40.7|0)&255]*y;f+=v*x,d+=v*m}let g=(h*o+u)*4;a.data[g]=128+f*1.5,a.data[g+1]=128+d*1.5,a.data[g+2]=255,a.data[g+3]=255}r.putImageData(a,0,0)},!1),e=ac.clone(lt.fog),n=this.water=new rn({fog:!0,uniforms:{...e,...this.u,n:{value:t},bx:{value:new dt(Ae.x0,Ae.x1)}},vertexShader:`varying vec3 w;
      #include <fog_pars_vertex>
      void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; vec4 mvPosition=viewMatrix*p; gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`varying vec3 w; uniform float t; uniform sampler2D n; uniform vec2 bx;
      #include <fog_pars_fragment>
      ${Ep} void main(){ vec3 V=normalize(cameraPosition-w); float D=length(cameraPosition-w); vec2 a=texture2D(n,w.xz*.045+vec2(t*.010,t*.014)).xy-.5, b=texture2D(n,w.zx*.13+vec2(-t*.021,t*.012)).xy-.5; float f=1./(1.+D*.012); vec3 N=normalize(vec3((a.x+b.x*.7)*1.1*f,1.,(a.y+b.y*.7)*1.1*f)); vec3 R=reflect(-V,N); R.y=abs(R.y); float F=.03+.97*pow(1.-max(dot(N,V),0.),5.); float lum=dot(mid,vec3(.33)); vec3 deep=mix(vec3(.010,.085,.105),vec3(.018,.075,.095),.5)*(.12+lum*2.2);
      float e=min(1.,max(0.,min(w.x-bx.x,bx.y-w.x)/6.)), dep=clamp((-w.z-5.9)*.048,0.,3.)*e+(1.-e)*3.-1.45; vec3 sh=vec3(.10,.34,.32)*(.10+lum*1.6); deep=mix(sh,deep,smoothstep(0.,1.3,dep)); vec3 c=mix(deep,sky(R)*.9,F); c+=mix(vec3(1.,.66,.34),vec3(1.,.95,.88),smoothstep(.1,.6,sun.y))*pow(max(dot(R,sun),0.),260.)*5.*smoothstep(-.03,.05,sun.y)*(1.-cloud*.8);
      float wave=dep*7.+a.x*2.6+sin(w.x*.11+t*.22)*.7-t*.55, foam=e*smoothstep(1.1,.0,dep)*smoothstep(.62,.95,sin(wave)*.5+.5+b.x*.7)+e*smoothstep(.10,.0,abs(dep+.02+.05*sin(t*.55+w.x*.05)))*.9; c=mix(c,vec3(.85,.88,.88)*(.06+lum*1.5),clamp(foam,0.,.9)); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
      }`}),s=this.seaMesh=new ce(new fn(4e3,1800,1,1).rotateX(-Math.PI/2),n);s.position.set(0,-1.5,-905.6),this.scene.add(s)}lamps(t){this.lampAt=t,t=t.filter(s=>s[3]),this.pools&&(this.scene.remove(this.pools),this.pools.geometry.dispose()),this.poolM||(this.poolM=new Pn({map:mn(128,(s,r)=>{let o=s.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);o.addColorStop(0,"#fff"),o.addColorStop(.25,"#8a8a8a"),o.addColorStop(.6,"#242424"),o.addColorStop(1,"#000"),s.fillStyle=o,s.fillRect(0,0,r,r)},!0,!1),color:16756832,blending:Bo,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8,fog:!1}));let e=new Wi(new fn(1,1).rotateX(-Math.PI/2),this.poolM,t.length),n=new Dt;t.forEach(([s,r,o,a],c)=>e.setMatrixAt(c,n.makeScale(a*2,1,a*2).setPosition(s,oe(s,o)+.02,o))),e.computeBoundingSphere(),e.renderOrder=1,e.material.opacity=.55*this.lit,this.pools=e,this.scene.add(e)}rainfall(){let t=this.tier?2600:1100,e=new Float32Array(t*6),n=new Float32Array(t*2);for(let a=0;a<t;a++){let c=kt()*24-12,l=kt()*12,h=kt()*24-12;e.set([c,l,h,c,l,h],a*6),n[a*2+1]=1}let s=new ge;s.setAttribute("position",new ie(e,3)),s.setAttribute("k",new ie(n,1));let r=new rn({transparent:!0,depthWrite:!1,uniforms:{t:this.u.t,a:{value:0},c:{value:new Ti},col:this.u.hor},vertexShader:"attribute float k; uniform float t; uniform vec3 c; varying float v; void main(){ vec3 p=position; p.y=mod(p.y-t*9.,12.); p.x=mod(p.x-c.x+12.,24.)-12.; p.z=mod(p.z-c.z+12.,24.)-12.; v=1.-k; p.y+=k*.42; p.x+=k*.03; vec3 w=vec3(c.x+p.x,c.y-4.+p.y,c.z+p.z); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"uniform float a; uniform vec3 col; varying float v; void main(){ gl_FragColor=vec4(col+.12,a*(.12+.30*v)); }"}),o=new po(s,r);o.frustumCulled=!1,o.renderOrder=6,this.drops=o,this.scene.add(o)}update(t,e,n){this.t+=t,this.u.t.value=this.t,this.sky.position.set(e.x,0,e.z),this.seaMesh.position.x=Math.round(e.x/50)*50;let s=Tp[this.goal],r=this.w,o=0;for(let l of["cloud","far","near","rain","dust"]){let h=s[l]-r[l];Math.abs(h)>.002&&(r[l]+=h*(1-Math.exp(-t*.35)),o=1)}r.wet+=(s.wet-r.wet)*(1-Math.exp(-t*(s.wet>r.wet?.25:.05))),wp.value=r.wet,(o||this.rate)&&this.time(this.hour+t*(this.rate||0)/3600),r.rain>.02&&!this.drops&&this.rainfall(),this.drops&&(this.drops.visible=r.rain>.02&&!this.indoors,this.drops.material.uniforms.a.value=r.rain,n&&this.drops.material.uniforms.c.value.copy(n));let a=this.sun,c=this.r*2/a.shadow.mapSize.x;a.target.position.set(Math.round(e.x/c)*c,e.y+.6,Math.round(e.z/c)*c),a.position.copy(a.target.position).addScaledVector(this.dir,40),this.lampAt.length&&((this.scan=(this.scan||0)-t)<=0&&(this.scan=.25,this.close=this.lampAt.map(l=>[Math.hypot(l[0]-e.x,l[2]-e.z)+(l[4]?this.indoors?-40:6:this.lit>.02?0:900),l]).sort((l,h)=>l[0]-h[0]).slice(0,this.spots.length).map(l=>l[1])),this.spots.forEach((l,h)=>{let u=this.close[h];if(!u){l.intensity=0;return}(l.position.x!==u[0]||l.position.z!==u[2])&&(l.position.set(u[0],u[1],u[2]),l.k=0),l.k=Math.min(1,(l.k||0)+t*2.5),l.intensity=(u[4]?7:16*this.lit)*l.k}))}},Mc=class{constructor(t){let e=mn(64,(s,r)=>{let o=s.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);o.addColorStop(0,"rgba(0,0,0,.95)"),o.addColorStop(.45,"rgba(0,0,0,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,r,r)},!1,!1);this.tex=e;let n=()=>new Pn({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:!1});this.o=[0,1,2].map(s=>{let r=new ce(new fn(1,1).rotateX(-Math.PI/2),n());return r.scale.set(...s<2?[.17,1,.4]:[.62,1,.62]),r.renderOrder=1,t.add(r),r})}slab(t,e,n,s=.8){let r=this.box||=mn(64,(a,c)=>{let l=a.createImageData(c,c);for(let h=0;h<c;h++)for(let u=0;u<c;u++){let f=d=>pn(ot((1-Math.abs(d/c*2-1))/.32,0,1));l.data[(h*c+u)*4+3]=255*f(u)*f(h)}a.putImageData(l,0,0)},!1,!1),o=new ce(new fn(e,n).rotateX(-Math.PI/2),new Pn({map:r,transparent:!0,opacity:s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,toneMapped:!1}));return o.renderOrder=1,t.add(o),o}show(t){this.o.forEach(e=>{e.visible=t})}update(t){t.legs.forEach((n,s)=>{let r=t.wp[n.ft],o=t.wp[n.to],a=(r[0]+o[0])/2+Math.sin(t.yaw)*.02,c=(r[2]+o[2])/2+Math.cos(t.yaw)*.02,l=oe(a,c),h=Math.max(0,Math.min(o[1]-.01,r[1]-.105)-l),u=this.o[s];u.position.set(a,l+.004,c),u.rotation.y=Math.atan2(o[0]-r[0],o[2]-r[2]),u.material.opacity=.62*Math.max(0,1-h/.16)});let e=oe(t.x,t.z);this.o[2].position.set(t.x,e+.003,t.z),this.o[2].material.opacity=.22}};var Ai=[],Ru=[],Tr=[],yy={chair:[.24,.25,.86,1],stool:[.17,.17,.74,1],table:[.38,.38,.75,1],round:[.36,.36,.74,1],sofa:[1,.43,.8,1],arm:[.45,.43,.8,1],coffee:[.55,.3,.4,1],bed:[.85,1.03,.55,1],night:[.23,.2,.5,1],robe:[.95,.3,2.2,1],tv:[.9,.2,1.4,1],kitchen:[1.4,.31,.92,1],island:[.95,.35,.92,1],fridge:[.36,.36,1.9,1],counter:[1.5,.36,1.08,1],case:[.8,.38,1.3,1],shelf:[1.35,.28,1.9,1],cooler:[1.25,.37,2.1,1],till:[.75,.32,1,1],plant:[.2,.2,1.5,1],rug:[1.4,.95,.01,0],lampF:[.16,.16,1.6,1],desk:[.7,.32,.75,1],backbar:[1.7,.26,2.3,1]},vy=i=>Math.abs(Math.sin(i))>.7;function My(i){for(let t of i.items){let e=yy[t.k];if(!e||!e[3])continue;let n=i.x0+t.x,s=i.z0+t.z,[r,o]=vy(t.r||0)?[e[1],e[0]]:[e[0],e[1]];jt(n-r,n+r,s-o,s+o,e[2])}}function Sc(i){let e=i.h||3.1,{x0:n,x1:s,z0:r,z1:o}=i;Ai.push(i);let a=[...i.doors].sort((l,h)=>l[0]-h[0]),c=n;for(let[l,h]of a)jt(c-.22,l,r-.22,r,9),c=h;jt(c,s+.22,r-.22,r,9);for(let[l,h]of a)jt(l,h,r-.22,r,9,0,2.35);jt(n-.22,n,r-.22,o+.22,9),jt(s,s+.22,r-.22,o+.22,9),jt(n-.22,s+.22,o,o+.22,9),jt(n-.22,s+.22,r-.22,o+.22,9,0,e);for(let l of i.walls||[])jt(n+l[0],n+l[1],r+l[2],r+l[3],9);$i({x0:n-.22,x1:s+.22,z0:r-.22,z1:o+.22,y:0,kind:"tile"}),My(i);for(let l of i.spots)Ru.push({...l,x:n+l.x,z:r+l.z,room:i.id})}var Sy=(i,t)=>t.map(([e,n,s])=>({k:i,x:e,z:n,r:s})),Ap=(i,t,e="Sit down")=>i.map(([n,s,r])=>({do:"sit",x:n,z:s,yaw:r,h:t,label:e})),ke=Math.PI,Dn=Math.PI/2;{let i=[[1.3,5.2,ke]];Sc({id:"home",name:"Your flat",kind:"home",x0:-31,x1:-21,z0:18.2,z1:27.2,h:3,doors:[[-26.6,-25.5]],wins:[[-30.2,-27.9],[-24.2,-21.9]],walls:[[5.9,6.02,4.3,9],[5.9,7.2,4.3,4.42],[8.3,10,4.3,4.42]],items:[{k:"rug",x:1.9,z:2.6,r:0},{k:"sofa",x:1.9,z:3.9,r:ke},{k:"coffee",x:1.9,z:2.65,r:0},{k:"tv",x:1.9,z:.35,r:0},{k:"arm",x:.55,z:2.4,r:Dn},{k:"kitchen",x:1.6,z:8.65,r:ke},{k:"fridge",x:3.45,z:8.6,r:ke},{k:"island",x:1.9,z:6.9,r:0},{k:"stool",x:1.45,z:6.2,r:0},{k:"stool",x:2.3,z:6.2,r:0},{k:"plant",x:9.6,z:.45,r:0},{k:"desk",x:8.3,z:.4,r:0},{k:"bed",x:8.75,z:7.75,r:ke},{k:"night",x:7.5,z:8.65,r:ke},{k:"robe",x:9.6,z:5.5,r:-Dn},{k:"lampF",x:3.3,z:.4,r:0}],spots:[...Ap([[1.4,3.86,ke],[2.35,3.86,ke]],.44,"Sit on the sofa"),{do:"sleep",x:7.55,z:7,yaw:Dn,label:"Sleep until morning"},{do:"wardrobe",x:8.9,z:5.5,yaw:Dn,label:"Change clothes"},{do:"eat",x:2.7,z:7.95,yaw:0,label:"Make karak tea"},{do:"save",x:8.3,z:1.1,yaw:ke,label:"Use the desk"}]})}{let i=[[1.4,1.6],[1.4,4],[1.4,6.4],[4.3,1.6]],t=i.flatMap(([e,n])=>[[e,n+.74,ke],[e,n-.74,0]]);Sc({id:"cafe",name:"Qahwa Bahr",kind:"cafe",x0:104,x1:114,z0:18.2,z1:27.4,h:3.3,doors:[[110.2,111.7]],wins:[[104.5,109.6],[112.1,113.6]],items:[...i.map(([e,n])=>({k:"round",x:e,z:n,r:0})),...Sy("chair",t),{k:"counter",x:7.4,z:6.3,r:ke},{k:"case",x:5.05,z:6.3,r:ke},{k:"backbar",x:6.6,z:8.9,r:ke},{k:"plant",x:9.6,z:.5,r:0},{k:"plant",x:.4,z:8.7,r:0},{k:"sofa",x:9.5,z:3.4,r:-Dn}],spots:[...Ap(t,.45),{do:"buy",shop:"cafe",x:7.4,z:5.45,yaw:0,label:"Order at the counter"}]})}var Cu=[[104.9,15.6],[107.3,15.6],[109.4,15.6]];for(let[i,t]of Cu){jt(i-.36,i+.36,t-.36,t+.36,.74);for(let[e,n]of[[-.78,Dn],[.78,-Dn]])jt(i+e-.24,i+e+.24,t-.24,t+.24,.86),Ru.push({do:"sit",x:i+e,z:t,yaw:n,h:.45,label:"Sit outside",room:"cafe"})}Sc({id:"mart",name:"Al Mina Market",kind:"mart",x0:14,x1:23,z0:18.2,z1:27.6,h:3.2,doors:[[17.6,19.1]],wins:[[14.4,17.2],[19.5,22.6]],items:[{k:"shelf",x:2.2,z:3.1,r:0},{k:"shelf",x:2.2,z:3.66,r:ke},{k:"shelf",x:2.2,z:5.9,r:0},{k:"shelf",x:2.2,z:6.46,r:ke},{k:"cooler",x:1.9,z:9,r:ke},{k:"cooler",x:4.6,z:9,r:ke},{k:"shelf",x:8.7,z:5.9,r:-Dn},{k:"till",x:7.4,z:2.2,r:-Dn},{k:"plant",x:.4,z:.4,r:0}],spots:[{do:"buy",shop:"mart",x:6.55,z:2.2,yaw:Dn,label:"Pay at the till"}]});var en={x0:-250,x1:-214,z0:18,z1:38,pumps:[[-238,26],[-226,26]],canopy:[-244,-220,21,31,5.2]};for(let[i,t]of[[-247,-240],[-224,-217]])$i({x0:i,x1:t,z0:Fe.z1,z1:Fe.z1+1.8,y:Fe.y,y1:0,axis:"z",kind:"forecourt"}),$i({x0:i,x1:t,z0:Fe.z1+1.8,z1:Me,y:0,kind:"forecourt"});$i({x0:en.x0,x1:en.x1,z0:en.z0,z1:en.z1,y:0,kind:"forecourt"});for(let[i,t]of en.pumps){jt(i-1.9,i+1.9,t-.55,t+.55,2);for(let e of[-1,1])Ru.push({do:"fuel",x:i,z:t+e*.95,yaw:e>0?ke:0,label:"Fill up",car:1})}Sc({id:"fuelshop",name:"Station shop",kind:"fuelshop",x0:-243,x1:-235,z0:38.2,z1:44.6,h:3.2,doors:[[-239.8,-238.3]],wins:[[-242.6,-240.2],[-237.9,-235.4]],items:[{k:"shelf",x:1.8,z:3,r:0},{k:"cooler",x:2.2,z:6,r:ke},{k:"till",x:6.4,z:2.2,r:-Dn}],spots:[{do:"buy",shop:"mart",x:5.55,z:2.2,yaw:Dn,label:"Pay at the till"}]});jt(en.x0-.3,en.x0,13,46,2);jt(en.x1,en.x1+.3,18,46,2);jt(en.x0,-243.2,38,38.4,2);jt(-234.8,en.x1,38,38.4,2);var Ds=Je(41),Rp=[{x0:en.x0,x1:en.x1,kind:"fuel"},{x0:-104,x1:-74,kind:"mosque"},{x0:-34,x1:-18,kind:"flats",room:"home",floors:4},{x0:11,x1:26,kind:"house",room:"mart",floors:3},{x0:102,x1:116,kind:"house",room:"cafe",floors:3},{x0:192,x1:226,kind:"hotel",floors:6},{x0:38.6,x1:49.4,kind:"gate"}];Rp.sort((i,t)=>i.x0-t.x0);var Us=-212,Cp=i=>{for(;i-Us>5;){let t=Ds.r(7.5,13.5);i-Us-t<6&&(t=i-Us),t>16&&(t/=2),Tr.push({x0:Us,x1:Us+t,kind:Ds()<.24?"flats":Ds()<.5?"house":"merchant",floors:Ds()<.25?4:Ds()<.6?3:2,seed:Math.floor(Ds()*1e6)}),Us+=t+.02}};for(let i of Rp){if(i.kind==="fuel"){Tr.push(i);continue}Cp(i.x0-.02),Tr.push({...i,seed:Math.floor(Ds()*1e6)}),Us=i.x1+.02}Cp(252);for(let i of Tr){if(i.kind==="fuel")continue;if(i.kind==="mosque"){jt(i.x0,i.x1,26,48,12),jt(i.x0,i.x0+.3,18,26,1),jt(i.x1-.3,i.x1,18,26,1),jt(i.x0,i.x0+11,18,18.3,1),jt(i.x1-11,i.x1,18,18.3,1),mc(i.x1-3.4,23,1.5);continue}if(i.kind==="gate"){jt(i.x0,i.x0+3.6,18,21,9),jt(i.x1-3.6,i.x1,18,21,9),jt(i.x0,i.x1,36,37,9),jt(i.x0,i.x0+2.4,21,36,9),jt(i.x1-2.4,i.x1,21,36,9);continue}let t=Ai.find(e=>e.id===i.room);t?(jt(i.x0,t.x0-.2,Me,30,9),jt(t.x1+.2,i.x1,Me,30,9)):jt(i.x0,i.x1,Me,30,9)}var Ko=new D;function Un(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ko.copy(t),Ko[n]=0,Ko.normalize();let l=.5*o/(o+a),h=1-Ko.angleTo(i)/c;return Math.sign(Ko[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ar=class i extends Wn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new D,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[y+0]=Un(x,l,"z","y",r,n),d[y+1]=1-Un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-Un(x,l,"z","y",r,n),d[y+1]=1-Un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-Un(x,l,"x","z",r,t),d[y+1]=Un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-Un(x,l,"x","z",r,t),d[y+1]=1-Un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-Un(x,l,"x","y",r,t),d[y+1]=1-Un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=Un(x,l,"x","y",r,t),d[y+1]=1-Un(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var by=Math.PI*2,de=(i,t,e,n,s,r,o,a,c,l=.06,h=2)=>i.geo(t,new Ar(r,o,a,h,Math.min(l,r/2.01,o/2.01,a/2.01)),c,$t(e,n,s)),bc=(i,t,e,n,s,r,o,a,c=8)=>i.cyl(t,e,n,s,r,r,o,c,a),wy=["\u0642\u0647\u0648\u0629 \u0628\u062D\u0631|Qahwa Bahr","\u0645\u064A\u0646\u0627\u0621 \u0645\u0627\u0631\u0643\u062A|Al Mina Market","\u0645\u062D\u0637\u0629 \u0627\u0644\u062E\u0644\u064A\u062C|Gulf Fuel","\u0645\u062E\u0628\u0632 \u0627\u0644\u0635\u0628\u0627\u062D|Morning Bakery","\u062E\u064A\u0627\u0637 \u0645\u0633\u0642\u0637|Muscat Tailor","\u062D\u0644\u0648\u0649 \u0639\u0645\u0627\u0646\u064A\u0629|Omani Halwa","\u0644\u0628\u0627\u0646 \u0638\u0641\u0627\u0631|Dhofar Frankincense","\u0635\u064A\u062F\u0644\u064A\u0629|Pharmacy","\u0641\u0636\u064A\u0627\u062A \u0645\u0637\u0631\u062D|Muttrah Silver","\u0623\u0642\u0645\u0634\u0629 \u0627\u0644\u0646\u0648\u0631|Al Noor Textiles","\u0645\u0637\u0639\u0645 \u0627\u0644\u0645\u0631\u0633\u0627\u0629|Anchor Grill","\u0639\u0635\u0627\u0626\u0631|Fresh Juice","\u0645\u0643\u062A\u0628\u0629|Bookshop","\u0628\u0647\u0627\u0631\u0627\u062A|Spice House","\u0641\u0646\u062F\u0642 \u0627\u0644\u0643\u0648\u0631\u0646\u064A\u0634|Corniche Hotel","\u0633\u0648\u0642 \u0645\u0637\u0631\u062D|Muttrah Souq","\u062D\u0644\u0627\u0642|Barber","\u0647\u0648\u0627\u062A\u0641|Mobiles","\u0623\u0633\u0645\u0627\u0643|Fish Market","\u0633\u062C\u0627\u062F|Carpets","\u0645\u0633\u0642\u0637|Muscat 12","\u0627\u0644\u0645\u0637\u0627\u0631|Airport 38","\u0627\u0644\u0645\u0627\u0631\u064A\u0646\u0627|Marina","\u0648\u0633\u0637 \u0627\u0644\u0645\u062F\u064A\u0646\u0629|Downtown","\u0627\u0644\u0628\u0644\u062F\u0629 \u0627\u0644\u0642\u062F\u064A\u0645\u0629|Old Town","\u0627\u0644\u062C\u0628\u0644|Mountain Road","\u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0635\u0646\u0627\u0639\u064A\u0629|Industrial","\u0627\u0644\u0634\u0627\u0637\u0626|Beach","\u0627\u0644\u0641\u0644\u0644|Villas","\u0645\u0648\u0627\u0642\u0641|Parking","\u0643\u0631\u0627\u062C|Garage","\u0645\u0643\u0627\u062A\u0628|Offices","\u062A\u0623\u062C\u064A\u0631 \u0642\u0648\u0627\u0631\u0628|Boat Hire","\u0645\u063A\u0627\u062F\u0631\u0648\u0646|Departures","\u0645\u063A\u0633\u0644\u0629 \u0633\u064A\u0627\u0631\u0627\u062A|Car Wash","\u062A\u0648\u0635\u064A\u0644|Deliveries","\u0634\u0642\u0642 \u0644\u0644\u0628\u064A\u0639|Homes for Sale","\u0632\u0647\u0648\u0631|Flowers","\u0628\u0646\u0643|Bank","\u0643\u0631\u0643|Karak"],Ip=()=>mn(1024,(i,t,e)=>{let n=e/20;wy.forEach((s,r)=>{let o=r%2*t/2,a=Math.floor(r/2)*n,[c,l]=s.split("|"),h=["#17464a","#7a2a1e","#1d3557","#5a3b1c","#23402c","#3a2148"][r*7%6],u=r>=20&&r<29;i.fillStyle=u?"#0d4a86":h,i.fillRect(o,a,t/2,n),i.fillStyle="#fff4dd",i.textBaseline="middle",i.font=`700 ${n*.46}px "Noto Naskh Arabic","Geeza Pro","Segoe UI",Tahoma,sans-serif`,i.textAlign="right",i.fillText(c,o+t/2-18,a+n*.5,t*.22),i.font=`700 ${n*.4}px "Segoe UI",system-ui,-apple-system,sans-serif`,i.textAlign="left",i.fillText(l,o+18,a+n*.52,t*.245)})},!0,!1,1280),Ey=i=>{let t=i%2/2,e=1-Math.floor(i/2)/20,n=.002;return[[t+.5-n,e-.05+n],[t+n,e-.05+n],[t+n,e-n],[t+.5-n,e-n]].reverse().map((s,r,o)=>o[[3,2,1,0][r]])},si=(i,t,e,n,s,r,o)=>{let[a,c,l,h]=Ey(t);i.quad("sign",[e+r/2,n,s],[e-r/2,n,s],[e-r/2,n+o,s],[e+r/2,n+o,s],16777215,[c,a,h,l]),i.box("plain",e-r/2-.04,e+r/2+.04,n-.04,n+o+.04,s+.005,s+.1,2827810,"s")},Rr=9067060,Fs=4861724,Qo=13081192,Iu=[13777711,15249978,3112271,2908062,15788760,9190006,14710061,3843744,2106412],jo={chair(i){for(let t of[-.18,.18])i.box("wood",t-.018,t+.018,0,.44,.16,.196,Fs,"bt"),i.box("wood",t-.018,t+.018,0,.86,-.2,-.164,Fs,"b");de(i,"wood",0,.45,0,.42,.045,.42,Rr,.02,1);for(let t of[.6,.71,.82])i.box("wood",-.17,.17,t-.028,t+.028,-.196,-.172,Rr)},stool(i){i.cyl("metal",0,0,0,.17,.16,.02,14,2763308),bc(i,"metal",0,.02,0,.022,.66,2763308),i.cyl("fabric",0,.67,0,.17,.16,.07,16,8207142)},table(i){de(i,"wood",0,.735,0,.78,.035,.78,Qo,.015,1);for(let t of[-.33,.33])for(let e of[-.33,.33])i.box("wood",t-.025,t+.025,0,.72,e-.025,e+.025,Fs,"bt")},round(i){i.cyl("stone",0,.71,0,.36,.36,.03,24,15920354),bc(i,"metal",0,.02,0,.03,.69,2763308),i.cyl("metal",0,0,0,.24,.22,.02,18,2763308),i.cyl("plain",.12,.74,.1,.032,.04,.075,12,16052198),i.cyl("plain",.12,.738,.1,.07,.075,.01,14,16052198),i.cyl("plain",-.1,.74,-.12,.03,.03,.1,10,10251055)},sofa(i,t={}){let e=t.c||11116687;de(i,"fabric",0,.22,0,2,.26,.84,e,.05);for(let n of[-.44,.44])de(i,"fabric",n,.4,.06,.87,.17,.68,e,.07),de(i,"fabric",n,.64,-.27,.87,.44,.22,e,.09);for(let n of[-.93,.93])de(i,"fabric",n,.38,0,.17,.46,.84,e,.07);de(i,"fabric",-.62,.6,-.1,.4,.36,.14,12080943,.06),de(i,"fabric",.6,.6,-.1,.38,.34,.14,3104098,.06);for(let n of[-.85,.85])for(let s of[-.32,.32])i.box("wood",n-.025,n+.025,0,.1,s-.025,s+.025,Fs,"bt")},arm(i){de(i,"fabric",0,.24,0,.88,.26,.82,10115640,.05),de(i,"fabric",0,.42,.05,.6,.16,.66,10115640,.07),de(i,"fabric",0,.66,-.28,.66,.46,.2,10115640,.09);for(let e of[-.36,.36])de(i,"fabric",e,.42,0,.16,.4,.82,10115640,.07)},coffee(i){de(i,"wood",0,.37,0,1.1,.05,.58,Qo,.02,1),i.box("wood",-.46,-.42,0,.35,-.22,.22,Fs,"bt"),i.box("wood",.42,.46,0,.35,-.22,.22,Fs,"bt"),i.cyl("metal",-.2,.395,.02,.08,.05,.17,14,13214282),i.cyl("metal",-.2,.56,.02,.05,.012,.07,12,13214282);for(let t of[.05,.17])i.cyl("plain",t,.395,.1,.02,.03,.045,10,16183784);i.box("plain",.2,.42,.395,.425,-.2,-.02,2051679)},bed(i){de(i,"wood",0,.16,0,1.7,.22,2.04,Rr,.02,1),de(i,"fabric",0,.36,.02,1.62,.24,1.96,15986663,.07),de(i,"fabric",0,.43,.3,1.68,.18,1.42,3498090,.08),de(i,"fabric",0,.5,-.36,1.66,.08,.22,15261904,.04);for(let t of[-.4,.4])de(i,"fabric",t,.56,-.76,.64,.16,.4,16777215,.07,3);de(i,"wood",0,.62,-1,1.8,1,.07,Rr,.02,1)},night(i){de(i,"wood",0,.25,0,.46,.5,.4,Rr,.015,1),i.box("metal",-.05,.05,.33,.345,.2,.215,13214282),i.cyl("plain",0,.5,0,.06,.02,.2,12,14273976),i.cyl("neon",0,.68,0,.12,.08,.16,16,16763018)},robe(i){i.box("wood",-.95,.95,0,2.2,-.3,.28,Qo,"b");for(let t of[-.63,0,.63])i.box("wood",t-.305,t+.305,.06,2.14,.28,.3,12159578,"n"),i.box("metal",t+.24,t+.255,.95,1.25,.3,.325,5917236)},tv(i){de(i,"wood",0,.27,0,1.8,.34,.38,Rr,.015,1),i.box("dark",-.62,.62,.62,1.33,-.06,-.02,790034),i.quad("neon",[-.6,.64,-.018],[.6,.64,-.018],[.6,1.31,-.018],[-.6,1.31,-.018],1851224),i.box("metal",-.2,.2,.44,.62,-.06,-.03,1842206)},kitchen(i){i.box("wood",-1.4,1.4,.08,.87,-.3,.28,15130061,"b"),i.box("plain",-1.4,1.4,0,.08,-.3,.22,2762274,"b"),i.box("stone",-1.42,1.42,.87,.91,-.3,.32,5065286);for(let t=-1.4;t<1.39;t+=.7)i.box("wood",t+.012,t+.688,.1,.85,.28,.298,14207924,"n"),i.box("metal",t+.28,t+.42,.77,.785,.298,.32,3815994),i.box("wood",t+.012,t+.688,1.45,2.2,-.3,.02,15130061);i.box("dark",-.3,.3,.912,.918,-.2,.22,1052948),i.box("metal",.55,1.05,.905,.915,-.18,.18,12106944),i.geo("metal",new vs(.09,.012,6,12,Math.PI),13159632,$t(.8,1.12,-.2)),bc(i,"metal",.71,.91,-.2,.012,.21,13159632),i.cyl("metal",-.18,.92,0,.075,.06,.13,14,12171709),i.box("tile",-1.42,1.42,.91,1.45,-.31,-.3,15789024,"n")},island(i){i.box("wood",-.9,.9,0,.87,-.24,.28,12159578,"b"),de(i,"stone",0,.895,0,1.9,.05,.7,15722973,.015,1),i.cyl("plain",.5,.92,.05,.11,.16,.07,18,3104098);for(let t=0;t<6;t++)i.geo("plain",new qn(.042,8,6),[14187046,14916140,8034874][t%3],$t(.5+Math.cos(t)*.07,.985+t%2*.02,.05+Math.sin(t)*.07))},fridge(i){de(i,"metal",0,.95,0,.72,1.88,.7,13225166,.02,1),i.box("metal",-.3,-.28,1.05,1.6,.35,.385,7829883),i.box("metal",-.3,-.28,.35,.85,.35,.385,7829883),i.box("dark",-.352,.352,.945,.955,.3,.352,2105376)},counter(i){i.box("wood",-1.5,1.5,0,1.02,-.32,.3,8014892,"b");for(let t=-1.46;t<1.45;t+=.09)i.box("wood",t,t+.055,.08,1,.3,.325,10513472,"n");de(i,"stone",0,1.05,0,3.06,.06,.74,15788767,.02,1),de(i,"metal",-.75,1.28,-.05,.72,.4,.46,11844285,.04),i.box("dark",-1.06,-.44,1.17,1.24,.17,.2,1382426);for(let t of[-.92,-.58])i.cyl("metal",t,1.15,.22,.03,.035,.05,10,2763306),i.box("plain",t-.015,t+.015,1.17,1.19,.24,.38,1840660);for(let t=0;t<6;t++)i.cyl("plain",-1.02+t*.11,1.48,-.05,.032,.042,.07,10,16183784);i.box("dark",.55,.85,1.12,1.36,-.05,-.02,1119256),i.box("metal",.66,.74,1.08,1.14,-.08,.06,2763306)},case(i){i.box("wood",-.8,.8,0,.5,-.36,.36,8014892,"b");for(let t of[.62,.92]){i.box("plain",-.76,.76,t-.015,t,-.3,.3,15722973);let e=Je(Math.round(t*100));for(let n=0;n<9;n++)for(let s of[-.14,.12]){let r=e.pick([13208126,9062946,15123332,14263130,5909530]);i.geo("plain",e()<.5?new bn(.055,.06,.06,12):new Ar(.12,.05,.09,1,.015),r,$t(-.68+n*.17,t+.03,s,e()*3))}}i.box("glass",-.8,.8,.5,1.28,-.36,.36,16777215,"b"),i.box("metal",-.82,.82,1.27,1.3,-.38,.38,9211794),i.box("neon",-.76,.76,1.245,1.265,.28,.32,16769720)},backbar(i){i.box("wood",-1.7,1.7,0,.9,-.26,.24,5912608,"b"),i.box("stone",-1.72,1.72,.9,.94,-.26,.27,15788767),i.box("tile",-1.7,1.7,.94,2.9,-.26,-.24,4161404);for(let t of[1.45,1.9]){i.box("wood",-1.6,1.6,t-.03,t,-.24,.02,Qo);let e=Je(t*10|0);for(let n=-1.5;n<1.5;n+=.13)e()<.85&&i.cyl("plain",n,t,-.1,.035,e()<.5?.035:.02,.1+e()*.16,10,e.pick([16052198,10251055,3104098,13214282,5909530]))}for(let t=0;t<3;t++){i.box("plain",-1.5+t*1.03,-.56+t*1.03,2.18,2.78,-.24,-.225,1907223);let e=Je(t+3);for(let n=0;n<6;n++)i.box("neon",-1.42+t*1.03,-1.42+t*1.03+.3+e()*.3,2.66-n*.08,2.68-n*.08,-.224,-.22,14208954)}},shelf(i,t,e=1){i.box("metal",-1.35,1.35,0,1.9,-.28,-.25,14210252),i.box("metal",-1.35,1.35,0,.12,-.26,.26,12235944,"b");let n=Je(e);for(let s of[.12,.55,.98,1.41]){i.box("metal",-1.35,1.35,s-.02,s,-.26,.24,15262940),i.box("plain",-1.35,1.35,s-.035,s+.01,.24,.25,11549226);for(let r=-1.3;r<1.22;){let o=.07+n()*.12,a=.14+n()*.2,c=n.pick(Iu),l=2+Math.floor(n()*3);for(let h=0;h<l&&r<1.26;h++,r+=o+.008)n()<.5?i.box("plain",r,r+o,s,s+a,-.1,.2,c,"bn"):(i.cyl("plain",r+o/2,s,.1,o/2,o/2,a*.8,9,c),i.cyl("plain",r+o/2,s+a*.8,.1,o/2,o/5,a*.2,9,15788760))}}for(let s of[-1.35,1.32])i.box("metal",s,s+.03,0,1.9,-.28,.25,13157046)},cooler(i,t,e=1){i.box("metal",-1.25,1.25,0,2.1,-.36,-.2,2764080,"b"),i.box("metal",-1.25,1.25,0,.2,-.2,.34,2764080,"b"),i.box("metal",-1.25,1.25,1.95,2.1,-.2,.34,2764080),i.quad("neon",[-1.2,1.98,.345],[1.2,1.98,.345],[1.2,2.07,.345],[-1.2,2.07,.345],7324896),i.box("neon",-1.2,1.2,.22,1.94,-.2,-.19,10467005);let n=Je(e+5);for(let s of[.22,.62,1.02,1.42]){i.box("metal",-1.22,1.22,s-.015,s,-.18,.28,14343390);for(let r=-1.15;r<1.15;){let o=n.pick(Iu),a=3+Math.floor(n()*4);for(let c=0;c<a&&r<1.16;c++,r+=.085)i.cyl("plain",r,s,.14,.036,.036,.17,8,o),i.cyl("plain",r,s+.17,.14,.036,.013,.07,8,o)}}for(let s of[-1.25,-.42,.42,1.22])i.box("metal",s,s+.03,.2,1.95,.28,.34,2764080);i.quad("glass",[-1.22,.2,.335],[1.22,.2,.335],[1.22,1.95,.335],[-1.22,1.95,.335])},till(i){i.box("wood",-.75,.75,0,.96,-.3,.3,10120002,"b"),de(i,"stone",0,.98,0,1.56,.05,.68,3815996,.015,1),i.box("dark",-.18,.18,1.1,1.36,-.06,-.03,1053720),i.box("metal",-.2,.2,1,1.08,-.16,.06,2764080);let t=Je(9);for(let e=0;e<8;e++)i.box("plain",.3+e%4*.1,.38+e%4*.1,1,1.1,.02+(e>>2)*.14,.13+(e>>2)*.14,t.pick(Iu))},plant(i,t,e=1){i.cyl("stone",0,0,0,.15,.19,.36,14,14271648),i.cyl("plain",0,.33,0,.17,.17,.02,12,3811868);let n=Je(e+2);for(let s=0;s<22;s++){let r=s*2.4,o=.55+n()*.45,a=.9+n()*.5,c=.055,l=[Math.cos(r),Math.sin(r)],h=u=>[l[0]*o*u*.75,.35+a*o*(u*1.55-u*u*.75),l[1]*o*u*.75];for(let u=0;u<4;u++){let f=u/4,d=(u+1)/4,g=h(f),x=h(d),m=c*Math.sin(Math.PI*(.12+f*.88)),p=c*Math.sin(Math.PI*Math.min(1,.12+d*.88));i.quad("leaf",[g[0]-l[1]*m,g[1],g[2]+l[0]*m],[g[0]+l[1]*m,g[1],g[2]-l[0]*m],[x[0]+l[1]*p,x[1],x[2]-l[0]*p],[x[0]-l[1]*p,x[1],x[2]+l[0]*p],s%3?4156210:5799740)}}},rug(i){i.flat("fabric",-1.4,1.4,-.95,.95,.006,8007202),i.flat("fabric",-1.3,1.3,-.85,.85,.009,14268810),i.flat("fabric",-1.2,1.2,-.75,.75,.012,8007202);for(let t=-1;t<=1;t+=.5)i.quad("fabric",[t,.015,.45],[t+.22,.015,0],[t,.015,-.45],[t-.22,.015,0],2047826),i.quad("fabric",[t,.018,.24],[t+.12,.018,0],[t,.018,-.24],[t-.12,.018,0],14268810)},lampF(i){i.cyl("metal",0,0,0,.15,.14,.025,18,2762274),bc(i,"metal",0,.02,0,.013,1.3,2762274),i.cyl("neon",0,1.28,0,.19,.13,.28,18,16763018)},desk(i){de(i,"wood",0,.735,0,1.4,.035,.62,Qo,.012,1);for(let t of[-.64,.64])i.box("wood",t-.025,t+.025,0,.72,-.28,.28,Fs,"bt");i.box("dark",-.22,.22,.77,1.08,-.14,-.125,1119256),i.quad("neon",[-.2,.79,-.123],[.2,.79,-.123],[.2,1.06,-.123],[-.2,1.06,-.123],3104098),i.box("metal",-.2,.2,.753,.768,-.1,.14,12172480),i.box("plain",.36,.6,.755,.8,-.1,.1,8007202),i.box("plain",.37,.59,.8,.83,-.09,.1,15130061)}};function Pp(i,t){t.items.forEach((e,n)=>{i.at($t(t.x0+e.x,0,t.z0+e.z,e.r||0)),jo[e.k](i,e,n*13+t.x0*3|0)}),i.at(null)}function Lp(i){i.box("stone",-1.9,1.9,0,.16,-.55,.55,14209734,"b");for(let t of[-.75,.75]){de(i,"plain",t,.98,0,.62,1.64,.46,15921386,.05),i.box("plain",t-.312,t+.312,1.5,1.72,-.235,.235,1010524);for(let e of[-1,1])i.box("dark",t-.2,t+.2,1.18,1.42,e>0?.225:-.24,e>0?.24:-.225,856082),i.box("plain",t+.19,t+.26,.75,1.05,e>0?.23:-.29,e>0?.29:-.23,1842206),i.geo("plain",new vs(.2,.016,6,14,Math.PI),1381653,$t(t+.12,.62,e*.26,0,[1,-1.2,1]))}for(let t of[-1.7,1.7])i.cyl("metal",t,.16,0,.05,.05,.85,10,15249978)}function Dp(i,t,e,n){i.cyl("metal",t,0,e,.11,.085,.5,10,2896696),i.cyl("metal",t,.5,e,.06,.045,5,10,2896696),i.geo("metal",new vs(.55,.032,6,10,Math.PI/2),2896696,$t(t,5.45,e+n*.55,n>0?Math.PI/2:-Math.PI/2)),i.geo("metal",new Ar(.22,.1,.52,1,.03),2896696,$t(t,5.98,e+n*.78)),i.box("glow",t-.08,t+.08,5.915,5.932,e+n*.78-.2,e+n*.78+.2,16777215)}function Up(i,t,e){for(let n=0;n<4;n++)i.box("wood",t-.95,t+.95,.43,.465,e-.27+n*.14,e-.16+n*.14,10120002);for(let n of[-.72,.6])i.box("stone",t+n,t+n+.12,0,.43,e-.25,e+.25,13284752,"bt")}function Fp(i,t,e){i.cyl("metal",t,0,e,.2,.22,.8,14,2375996),i.cyl("metal",t,.8,e,.23,.16,.08,14,1780777)}function Np(i,t,e){let n=[],s=mn(256,(A,I)=>{A.clearRect(0,0,I,I),A.lineCap="round";for(let N=0;N<38;N++){let B=4+N*6.3,V=Math.sin(Math.min(1,(N+5)/44)*Math.PI)**.6*I*.48;for(let k of[-1,1])A.strokeStyle=["#66803f","#7b9550","#56723a","#8fa05c"][(N+(k>0?2:0))%4],A.lineWidth=3.3,A.beginPath(),A.moveTo(B,I/2),A.quadraticCurveTo(B+V*.32,I/2+k*V*.5,B+V*.62,I/2+k*V),A.stroke()}A.strokeStyle="#8b8a4e",A.lineWidth=5,A.beginPath(),A.moveTo(0,I/2),A.lineTo(I-4,I/2),A.stroke()},!0,!1),r=new Ue({map:s,alphaTest:.3,side:Ze,roughness:.75,vertexColors:!0});e&&(r.alphaToCoverage=!0);let o=Je(5),a=new ve,c=[],l=[],h=[],u=[],f=[],d=e?46:32;for(let A=0;A<d;A++){let I=A*2.399,N=1.35-A/d*2.05,B=2.7+o()*.7,V=Math.cos(I),k=Math.sin(I),X=6,U=.4,W=A>d-5;for(let $=0;$<=X;$++){let st=$/X,Nt=N*st*1.7-st*st*1.95+.05,Qt=B*(st-.1*st*st),Jt=.16*Math.sin(Math.PI*st);for(let Mt of[-1,0,1]){c.push(V*Qt-k*Mt*U,Nt-Math.abs(Mt)*Jt-Math.abs(Mt)*.12,k*Qt+V*Mt*U),l.push(V*.25-k*Mt*.5,.8,k*.25+V*Mt*.5),h.push(st,.5+Mt*.5);let Z=W?[1,.72,.45]:[.8+st*.35,.85+st*.25,.7];u.push(...Z)}if($){let Mt=c.length/3-6;f.push(Mt,Mt+1,Mt+3,Mt+1,Mt+4,Mt+3,Mt+1,Mt+2,Mt+4,Mt+2,Mt+5,Mt+4)}}}let g=new ge;g.setAttribute("position",new Gt(c,3)),g.setAttribute("normal",new Gt(l,3)),g.setAttribute("uv",new Gt(h,2)),g.setAttribute("color",new Gt(u,3)),g.setIndex(f);let x=[],m=[],p=[],y=[],v=22,_=9;for(let A=0;A<=v;A++)for(let I=0;I<_;I++){let N=A/v,B=I/_*by,V=(.17-.05*N+(N<.08?(.08-N)*1.1:0))*(A%2?1.1:.94);x.push(Math.cos(B)*V,N,Math.sin(B)*V),m.push(Math.cos(B),A%2?.3:-.3,Math.sin(B));let k=(A%2?.52:.4)*(.9+.2*Math.sin(I*5+A*3));if(p.push(k,k*.86,k*.7),A){let X=(A-1)*_,U=(I+1)%_;y.push(X+I,X+_+I,X+U,X+U,X+_+I,X+_+U)}}let M=new ge;M.setAttribute("position",new Gt(x,3)),M.setAttribute("normal",new Gt(m,3)),M.setAttribute("color",new Gt(p,3)),M.setAttribute("uv",new Gt(new Float32Array(x.length/3*2),2)),M.setIndex(y);let T=new Map;for(let A of i){let I=Math.floor(A[0]/90)*1e3+Math.floor(A[1]/90);(T.get(I)||T.set(I,[]).get(I)).push(A)}let R=new Dt,P=new Xe,w=new Ne,b=D;for(let A of T.values()){let I=new Wi(g,r,A.length),N=new Wi(M,t.plain,A.length);A.forEach(([B,V,k=0],X)=>{let U=5.4+o()*2.6,W=o()*.1-.05,$=o()*.1-.05;w.setFromEuler(P.set($,0,-W)),N.setMatrixAt(X,R.compose(new b(B,k,V),w,new b(1,U,1)));let st=new b(0,U,0).applyQuaternion(w);I.setMatrixAt(X,R.compose(new b(B+st.x,k+st.y-.05,V+st.z),new Ne().setFromEuler(P.set(0,o()*6.3,0)),new b(1,1,1).multiplyScalar(.95+o()*.3)))});for(let B of[I,N])B.castShadow=B.receiveShadow=!0,B.computeBoundingSphere(),a.add(B)}return a.userData.mat=r,a}var Ty=[16051424,15721164,15325114,16183784,15127485,15391947],Ec=[5912608,7029799,4926488,4151890,3100003],Op=new Map,Vp=(i,t,e)=>{let n=`${i.toFixed(2)} ${t.toFixed(2)} ${e}`,s=Op.get(n);if(!s){let r=new Xi,o=i/2,a=t-o*(e?1.15:1);r.moveTo(-o,0),r.lineTo(o,0),r.lineTo(o,a),e?(r.quadraticCurveTo(o*.96,t-o*.3,0,t),r.quadraticCurveTo(-o*.96,t-o*.3,-o,a)):r.absarc(0,a,o,0,Math.PI,!1),s=new ys(r,6).rotateY(Math.PI),Op.set(n,s)}return s.clone()},on=(i,t,e,n,s,r,o,a,c=1)=>i.geo(t,Vp(r,o,c),a,$t(e,n,s)),Bp=(i,t,e,n,s,r,o,a,c)=>{let h=(e+n)/2,u=(n-e)/2,f=d=>c+(r-.35-c)*Math.sqrt(Math.max(0,1-d*d))**.85;for(let d=0;d<10;d++){let g=-1+d*2/10,x=g+2/10,m=f(g),p=f(x);i.quad(t,[h+x*u,p,o],[h+g*u,m,o],[h+g*u,r,o],[h+x*u,r,o],a),i.quad(t,[h+g*u,m,o],[h+x*u,p,o],[h+x*u,p,o+.5],[h+g*u,m,o+.5],a)}},ns=(i,t,e,n,s,r,o,a)=>{i.face(o?"win":"dark",t-n/2,t+n/2,e,e+s,r,o?14268810:a||2569276)};function zp(i,t,e,n,s,r,o,a){let c=r()<.4;i.box("stone",t-n/2-.12,t-n/2,e-.02,e+s+.12,-.07,0,a,"bs"),i.box("stone",t+n/2,t+n/2+.12,e-.02,e+s+.12,-.07,0,a,"bs"),i.box("stone",t-n/2,t+n/2,e+s,e+s+.12,-.07,0,a,"sew"),i.box("stone",t-n/2-.18,t+n/2+.18,e-.12,e,-.13,0,a,"s"),ns(i,t,e,n,s,-.012,c),i.box("plain",t-.025,t+.025,e,e+s,-.04,-.012,o,"stb"),i.box("plain",t-n/2,t+n/2,e+s*.66,e+s*.66+.05,-.038,-.012,o,"sew")}var Ay=(i,t,e)=>{i.box("plain",t-.38,t+.38,e,e+.52,-.34,-.04,14605010,"s"),i.box("dark",t-.28,t+.12,e+.08,e+.44,-.345,-.34,4869198,"tbsew")};function Tc(i,t,e,n,s,r,o=.95,a=.115){i.box("plain",t,e,n+o-.06,n+o,s-.03,s+.03,r),i.box("plain",t,e,n+.06,n+.11,s-.02,s+.02,r);for(let c=t+.04;c<e;c+=a)i.box("plain",c-.016,c+.016,n+.1,n+o-.05,s-.014,s+.014,r,"tbs")}function kp(i,t,e,n,s,r,o){i.box("plain",t-n/2,t+n/2,e-.14,e,-s,0,r,"s");for(let a of[-n/2+.1,n/2-.22])i.box("plain",t+a,t+a+.12,e-.5,e-.14,-s*.7,0,r,"ts");Tc(i,t-n/2,t+n/2,e,-s+.04,r);for(let a of[t-n/2+.03,t+n/2-.03]){i.box("plain",a-.03,a+.03,e+.89,e+.95,-s,0,r,"s"),i.box("plain",a-.03,a+.03,e,e+.95,-s,-s+.06,r,"b");for(let c=-s+.16;c<-.04;c+=.13)i.box("plain",a-.014,a+.014,e+.1,e+.9,c-.014,c+.014,r,"tb")}if(o){for(let a of[t-n/2+.05,t+n/2-.05,t])i.box("plain",a-.045,a+.045,e+.95,e+2.35,-s,-s+.09,r,"tb");i.box("plain",t-n/2-.1,t+n/2+.1,e+2.35,e+2.45,-s-.12,0,r,"s");for(let a=t-n/2;a<t+n/2-.1;a+=.24)i.box("plain",a,a+.13,e+2.2,e+2.35,-s+.01,-s+.05,r,"t")}}var Ns=(i,t,e,n,s,r=0)=>{let o=Math.max(2,Math.round((e-t)/.72)),a=(e-t)/o;for(let c=0;c<o;c++){let l=t+(c+.5)*a;i.quad("wall",[l+a*.32,n,r],[l-a*.32,n,r],[l-a*.32,n+.34,r],[l+a*.32,n+.34,r],s),i.quad("wall",[l-a*.32,n,r+.22],[l+a*.32,n,r+.22],[l+a*.32,n+.34,r+.22],[l-a*.32,n+.34,r+.22],s),i.quad("wall",[l+a*.32,n+.34,r],[l-a*.32,n+.34,r],[l,n+.62,r+.11],[l,n+.62,r+.11],s),i.quad("wall",[l-a*.32,n+.34,r+.22],[l+a*.32,n+.34,r+.22],[l,n+.62,r+.11],[l,n+.62,r+.11],s),i.quad("wall",[l+a*.32,n,r+.22],[l+a*.32,n,r],[l+a*.32,n+.34,r],[l+a*.32,n+.34,r+.22],s),i.quad("wall",[l-a*.32,n,r],[l-a*.32,n,r+.22],[l-a*.32,n+.34,r+.22],[l-a*.32,n+.34,r],s)}},Pu=(i,t,e,n,s)=>{if(s()<.8){let r=s.r(1,t-1),o=s.r(3,e-2);i.cyl("plain",r,n+.5,o,.6,.6,1.1,14,15328991),i.cyl("plain",r,n+1.6,o,.6,.1,.2,14,15328991);for(let a of[-.4,.4])i.box("metal",r+a-.03,r+a+.03,n,n+.5,o-.4,o+.4,7829367)}if(s()<.6){let r=s.r(1,Math.max(1.2,t-3.2));i.box("wall",r,r+2.4,n,n+2.3,e*.45,e*.45+2.6,15326923,"b")}if(s()<.5){let r=s.r(1,t-1);i.cyl("metal",r,n,2.5,.025,.02,2.2,5,8947848),i.geo("plain",new qn(.42,12,5,0,6.3,0,1.1).rotateX(-1.9),14474456,$t(r,n+1.1,2.5))}};function Ry(i,t,e,n,s,r=1.25){let o=s.pick([10170146,2054738,2377579,11893034,6958917]),a=Math.max(3,Math.round((e-t)/.42)),c=(e-t)/a;for(let l=0;l<a;l++){let h=t+l*c,u=h+c,f=l%2?o:15853784;i.quad("fabric",[u,n-.42,-r],[h,n-.42,-r],[h,n,-.03],[u,n,-.03],f),i.quad("fabric",[u,n-.64,-r-.01],[h,n-.64,-r-.01],[h,n-.42,-r],[u,n-.42,-r],f)}}function Hp(i,t,e,n,s,r){let o=e-t,a=n.pick(Ec);i.box("stone",t,t+.22,0,3.05,-.1,0,13615270,"bs"),i.box("stone",e-.22,e,0,3.05,-.1,0,13615270,"bs");let c=t+.22,l=e-.22,h=c+(l-c)*(n()<.5?.22:.78);i.face("win",c,l,.45,2.45,-.004,9269068),i.face("dark",c,l,.45,2.45,-.012,4608602);for(let u=0,f=Math.max(2,Math.round((l-c)/1.5));u<=f;u++){let d=c+(l-c)*u/f;i.box("plain",d-.035,d+.035,0,2.5,-.07,0,a,"bs")}i.box("plain",c,l,0,.45,-.06,0,a,"bs"),i.box("plain",c,l,2.45,2.55,-.08,0,a,"s"),i.box("plain",h-.5,h+.5,0,2.4,-.09,-.02,a,"bs"),i.face("dark",h-.38,h+.38,.5,2.25,-.095,4016206),i.box("metal",h+.28,h+.31,1,1.4,-.14,-.095,13214282),s>=0&&si(i,s,(t+e)/2,2.62,-.13,Math.min(o-.5,3.9),.46),n()<.55&&Ry(i,c,l,2.55,n)}var Cr=(i,t,e,n,s,r=0)=>{i.face("wall",0,t,r,e,0,s),i.quad("wall",[t,0,n],[t,0,0],[t,e,0],[t,e,n],s),i.quad("wall",[0,0,0],[0,0,n],[0,e,n],[0,e,0],s),i.quad("wall",[0,0,n],[t,0,n],[t,e,n],[0,e,n],s),i.flat("stone",0,t,0,n,e,13287342)},wc=(i,t)=>Math.max(1,Math.floor((i-.6)/t)),Os=(i,t,e)=>i*(e+.5)/t,Cy={merchant(i,t,e,n,s,r){let o=wc(e,2.35),a=t.floors,c=3.5,l=3.7+(a-1)*c+.7,h=s.pick(Ty),u=s.pick(Ec),f=s.pick([14206112,16050905,13481875]);if(Cr(i,e,l,n,h,r),!r){i.box("stone",0,e,0,.62,-.06,0,12166792,"bs");let g=Math.floor(o/2);for(let x=0;x<o;x++){let m=Os(e,o,x);if(x===g){on(i,"stone",m,0,-.045,2,3.1,f),on(i,"plain",m,0,-.055,1.55,2.75,u);for(let p=-3;p<=3;p++)i.box("metal",m+p*.22-.02,m+p*.22+.02,.5,.54,-.09,-.055,13214282);i.box("plain",m-.02,m+.02,.05,2.2,-.085,-.055,2824720,"bs")}else{on(i,"stone",m,.8,-.04,1.42,2.15,f),on(i,s()<.3?"win":"dark",m,.92,-.05,1.15,1.9,3358794);for(let p=-3;p<=3;p++)i.box("metal",m+p*.16-.012,m+p*.16+.012,.95,2.45,-.08,-.056,3159610,"bts")}}}i.box("stone",-.05,e+.05,3.62,3.8,-.12,0,f,"s");let d=Math.floor(s()*3);for(let g=1;g<a;g++){let x=3.8+(g-1)*c;for(let m=0;m<o;m++){let p=Os(e,o,m),y=d===0?m%2===0:d===1?m===Math.floor(o/2):g===1;if(on(i,"stone",p,x+(y?0:.55),-.04,1.32,y?2.7:2.15,f),on(i,s()<.4?"win":"dark",p,x+(y?0:.66),-.05,1.02,y?2.5:1.9,3819086),y)kp(i,p,x+.02,1.75,.85,u,s()<.6||d===1);else if(i.box("stone",p-.7,p+.7,x+.45,x+.57,-.14,0,f,"s"),s()<.4)for(let v of[-1,1])i.box("plain",p+v*.82-.27,p+v*.82+.27,x+.66,x+2.05,-.07,-.02,u,"s")}g<a-1&&i.box("stone",-.03,e+.03,x+c-.22,x+c-.08,-.07,0,f,"s")}i.box("stone",-.08,e+.08,l-.24,l,-.16,0,f,"s"),i.box("wall",0,e,l,l+.5,0,.22,h,"b"),Ns(i,0,e,l+.5,h),Pu(i,e,n,l,s)},house(i,t,e,n,s,r){let o=t.floors,a=3.25,c=3.4+(o-1)*a+.3,l=s.pick([15326406,15854301,14268826,14928302,13620164,15391160]),h=wc(e,2.6),u=15919835,f=s.pick(Ec);if(Cr(i,e,c,n,l,r),!r){let d=Math.max(1,Math.round(e/5));for(let g=0;g<d;g++)Hp(i,.3+(e-.6)*g/d+.1,.3+(e-.6)*(g+1)/d-.1,s,Math.floor(s.r(3,20)))}i.box("stone",-.06,e+.06,3.2,3.38,-.1,0,u,"s");for(let d=1;d<o;d++){let g=3.4+(d-1)*a;for(let x=0;x<h;x++){let m=Os(e,h,x);t.seed%3===0&&(x+d)%2===0?(ns(i,m,g+.05,1.5,2.2,-.012,s()<.4),i.box("plain",m-.02,m+.02,g,g+2.25,-.04,-.012,f,"s"),kp(i,m,g+.02,2.1,.95,f)):(zp(i,m,g+.85,1.15,1.45,s,f,u),s()<.45&&Ay(i,m+(s()<.5?-.95:.95),g+.35))}}i.box("stone",-.07,e+.07,c-.2,c+.02,-.14,0,u,"s"),i.box("wall",0,e,c,c+.85,0,.2,l,"b"),i.cyl("metal",e-.15,3.4,-.08,.05,.05,c-3.4,6,12168861),Pu(i,e,n,c,s)},flats(i,t,e,n,s,r){let o=t.floors,a=3.2,c=3.6+(o-1)*a,l=s.pick([14469028,15129803,13810848]),h=15920870,u=wc(e,3.3),f=e/u,d=s()<.6,g=9067060;if(i.face("stone",0,e,r,c,0,h),i.quad("wall",[e,0,n],[e,0,0],[e,c,0],[e,c,n],h),i.quad("wall",[0,0,0],[0,0,n],[0,c,n],[0,c,0],h),i.quad("wall",[0,0,n],[e,0,n],[e,c,n],[0,c,n],h),i.flat("stone",0,e,0,n,c,13287342),!r){i.box("stone",0,e,0,3.3,-.06,0,l,"bs");for(let x=0;x<u;x++){let m=Os(e,u,x);x===u>>1?(i.box("stone",m-1.4,m+1.4,2.75,2.95,-1.3,0,h,"s"),ns(i,m,.02,2,2.6,-.075,1),i.box("metal",m-.03,m+.03,0,2.62,-.11,-.07,2961974)):(ns(i,m,.7,2.3,1.9,-.075,s()<.4),i.box("metal",m-.02,m+.02,.7,2.6,-.1,-.07,2961974))}}for(let x=1;x<o;x++){let m=3.6+(x-1)*a;i.box("stone",0,e,m-.3,m,-.05,0,h,"s");for(let p=0;p<u;p++){let y=Os(e,u,p),v=f-.9;if((p+(t.seed&1))%2===0){i.box("stone",y-v/2,y+v/2,m-.18,m,-1.25,0,h,"s"),ns(i,y,m+.02,v-.3,2.35,-.012,s()<.42);for(let _=1;_<3;_++)i.box("metal",y-v/2+.15+(v-.3)*_/3-.02,y-v/2+.15+(v-.3)*_/3+.02,m,m+2.4,-.05,-.012,2961974,"s");d?(i.quad("glass",[y+v/2,m,-1.22],[y-v/2,m,-1.22],[y-v/2,m+.95,-1.22],[y+v/2,m+.95,-1.22]),i.box("metal",y-v/2,y+v/2,m+.95,m+1,-1.25,-1.19,10132895)):Tc(i,y-v/2,y+v/2,m,-1.22,4869970,1,.16),i.box("stone",y-v/2-.12,y-v/2,m-.18,m+a-.3,-1.25,0,l,"s"),s()<.4&&i.cyl("leaf",y+v*.3,m,-.9,.2,.34,.8,8,5206072)}else i.box("stone",y-1.1,y+1.1,m,m+a-.3,-.09,0,l,"bs"),ns(i,y,m+.7,1.7,1.6,-.1,s()<.42),i.box("wood",y-.85,y-.45,m+.7,m+2.3,-.14,-.1,g,"s")}}i.box("stone",-.1,e+.1,c-.1,c+.9,-.14,.16,h,"b"),Pu(i,e,n,c,s)},hotel(i,t,e,n,s){let r=t.floors,o=3.3,a=5+(r-1)*o,c=15259318,l=16183524,h=Math.floor(e/3.4),u=e/h;Cr(i,e,a,n,c),i.face("win",0,e,.4,4.2,-.01,11569754);for(let f=0;f<=h;f++){let d=f*u;i.box("stone",d-.32,d+.32,0,4.4,-.5,0,l,"bs"),i.box("stone",d-.4,d+.4,0,.5,-.58,0,13219218,"bs"),f<h&&Bp(i,"stone",d+.32,d+u-.32,0,4.75,-.45,l,3)}i.box("stone",-.1,e+.1,4.7,5,-.6,0,l,"s");for(let f=1;f<r;f++){let d=5+(f-1)*o;for(let g=0;g<h;g++){let x=(g+.5)*u;ns(i,x,d+.05,1.7,2.35,-.012,s()<.5),i.box("stone",x-1.02,x-.85,d,d+2.6,-.1,0,l,"bs"),i.box("stone",x+.85,x+1.02,d,d+2.6,-.1,0,l,"bs"),i.box("stone",x-1.02,x+1.02,d+2.4,d+2.6,-.12,0,l,"s"),i.box("stone",x-1.1,x+1.1,d-.12,d+.03,-.7,0,l,"s"),Tc(i,x-1.08,x+1.08,d+.02,-.66,3813928,.95,.15)}i.box("stone",-.04,e+.04,d+o-.22,d+o-.1,-.1,0,l,"s")}i.box("stone",-.15,e+.15,a-.1,a+.3,-.35,0,l,"s"),i.box("wall",0,e,a+.3,a+1.1,0,.3,l,"b");for(let f of[e*.12,e*.88])i.box("wall",f-1.8,f+1.8,a,a+2.6,.4,4,l,"b"),i.geo("stone",new qn(1.7,18,9,0,6.3,0,1.6),14203e3,$t(f,a+2.6,2.2));si(i,14,e/2,a+1.25,-.05,9,1.05);for(let f of[e/2-2.6,e/2+2.6])i.cyl("metal",f,0,-3.2,.08,.08,3.4,10,13214282);i.box("stone",e/2-3.2,e/2+3.2,3.4,3.62,-3.6,0,l,"s"),i.box("glow",e/2-2.6,e/2+2.6,3.37,3.4,-3.3,-.5,0,"tnsew")},mosque(i,t,e,n,s){i.flat("tile",0,e,0,8,.02,15919833);for(let[g,x]of[[0,11],[e-11,e]])i.box("wall",g,x,0,1,0,.3,16249834,"b"),Ns(i,g,x,1,16249834,.04);for(let g of[0,e-.3])i.box("wall",g,g+.3,0,1,0,8,16249834,"b");let a=8,c=7.4;i.at(i.M0.clone().multiply($t(0,0,a))),Cr(i,e,c,20,16249834);let l=7,h=e/l;for(let g=0;g<l;g++){let x=(g+.5)*h;on(i,"stone",x,0,-.05,2.9,5.4,14470576),on(i,g===3?"plain":"dark",x,0,-.07,2.3,4.9,g===3?5912608:3491150);for(let m=-2;m<=2;m++)i.box("plain",x+m*.42-.025,x+m*.42+.025,0,3.6,-.11,-.07,g===3?8014890:14470576,"bs");i.box("stone",x-h/2-.16,x-h/2+.16,0,6.6,-.14,0,16249834,"bs")}i.box("stone",-.1,e+.1,6.6,6.85,-.2,0,14470576,"s"),i.box("wall",0,e,c,c+.5,0,.25,16249834,"b"),Ns(i,0,e,c+.5,16249834),i.cyl("wall",e/2,c,10,5.4,5.4,2.4,28,16249834);for(let g=0;g<14;g++){let x=g/14*6.283;i.geo("win",Vp(.7,1.5,1),11569754,new Dt().makeRotationY(x+Math.PI).setPosition(e/2+Math.sin(x)*5.43,c+.5,10+Math.cos(x)*5.43))}let u=[];for(let g=0;g<=14;g++){let x=g/14;u.push(new dt(5.3*Math.max(0,Math.cos(x*1.5708))**.72*(1+.05*Math.sin(x*3.14)),6.6*Math.sin(x*1.5708)**1.08))}i.geo("metal",new ur(u,32),13215318,$t(e/2,c+2.4,10)),i.cyl("metal",e/2,c+8.9,10,.08,.03,1.5,8,14267994),i.at(i.M0);let f=e-3.4,d=5;i.box("wall",f-1.5,f+1.5,0,9,d-1.5,d+1.5,16249834,"b");for(let g of[2.4,5.4])on(i,"dark",f,g,d-1.52,.7,2,3491150);i.box("stone",f-1.7,f+1.7,9,9.35,d-1.7,d+1.7,14470576),i.cyl("wall",f,9.35,d,1.2,1.05,11,16,16249834);for(let g of[13,17])i.cyl("stone",f,g,d,1.2,1.2,.22,16,14470576);i.cyl("stone",f,20.3,d,1.15,1.75,.8,16,14470576),i.cyl("stone",f,21.1,d,1.8,1.8,.16,16,16249834);for(let g=0;g<16;g++){let x=g/16*6.283;i.box("stone",f+Math.sin(x)*1.68-.05,f+Math.sin(x)*1.68+.05,21.2,22,d+Math.cos(x)*1.68-.05,d+Math.cos(x)*1.68+.05,16249834,"b")}i.cyl("stone",f,22,d,1.75,1.75,.1,16,16249834),i.cyl("wall",f,21.2,d,.75,.7,4,12,16249834),i.cyl("neon",f,24.9,d,.78,.78,.12,12,7332e3),i.geo("metal",new ur(u.map(g=>g.clone().multiplyScalar(.17)),14),13215318,$t(f,25.1,d)),i.cyl("metal",f,26.1,d,.05,.02,1.1,6,14267994)},gate(i,t,e,n,s){for(let[a,c]of[[0,3.6],[e-3.6,e]])i.box("wall",a,c,0,9.5,0,3,15324592,"b"),on(i,"stone",(a+c)/2,1,-.03,1.9,4.4,16116436),on(i,"dark",(a+c)/2,1.2,-.05,1.5,4,3815992),on(i,"stone",(a+c)/2,6.2,-.03,1.2,2.2,16116436),on(i,"win",(a+c)/2,6.3,-.05,.9,1.95,11569754),i.box("stone",a-.1,c+.1,5.6,5.85,-.14,0,16116436,"s"),Ns(i,a,c,9.5,15324592),Ns(i,a,c,9.5,15324592,2.78);Bp(i,"wall",3.6,e-3.6,0,8.2,0,15324592,3.4),i.box("wall",3.6,e-3.6,8.2,8.4,0,3,15324592,"b"),Ns(i,3.6,e-3.6,8.4,15324592),si(i,15,e/2,7.35,-.1,3.4,.55),i.flat("tile",2.4,e-2.4,0,18,.012,14271648);for(let a of[0,1])for(let c=3;c<18;c+=3){i.at(i.M0.clone().multiply($t(a?e-2.4:2.4,0,a?c:c+3,a?-Math.PI/2:Math.PI/2))),i.face("wall",0,3,0,4.2,0,15324592),i.at(i.M0.clone().multiply($t(a?e-2.4:2.4,0,a?c+3:c,a?Math.PI/2:-Math.PI/2)));let l=Je(c*7+a);Hp(i,.1,2.9,l,Math.floor(l.r(4,20)))}i.at(i.M0);for(let a=3.2;a<18;a+=.9)i.box("wood",2.4,e-2.4,4.2,4.36,a,a+.12,5912608);for(let a=4;a<18;a+=3.2)i.cyl("metal",e/2,3.5,a,.02,.02,.7,5,2827810),i.cyl("neon",e/2,3.1,a,.1,.16,.4,8,16757865);i.face("wall",2.4,e-2.4,0,4.4,17.98,15324592),on(i,"plain",e/2,0,17.95,2.2,3.2,5912608)},tower(i,t,e,n,s){let r=t.floors,o=r*3.7+1.5,a=s.pick([4876920,5926762,4151408,7628890]),c=s.pick([15327956,13616304,10134696]),l=t.seed%3;for(let[h,u,f,d]of[[0,0,0,e],[e,n,-Math.PI/2,n],[e,n,Math.PI,e],[0,n,Math.PI/2,n]].map((g,x)=>[[0,0],[e,0],[e,n],[0,n]][x].concat(g.slice(2)))){i.at(i.M0.clone().multiply($t(h,0,u,f))),i.face("dark",0,d,0,o,0,a);let g=l?1.6:3.2;for(let x=1;x<=r;x++){i.box("stone",0,d,x*3.7-.35,x*3.7,l===2?-.5:-.12,0,c,"s");for(let m=.2;m<d-1;m+=1.6)s()<.3&&i.face("win",m,m+1.4,x*3.7+.1,Math.min(o,x*3.7+3.2),-.02,12165756)}if(l!==2)for(let x=0;x<=d;x+=g)i.box("stone",x-.09,x+.09,0,o,l?-.34:-.22,0,c,"bs")}i.at(i.M0),i.flat("stone",0,e,0,n,o,12169378),i.box("stone",e*.25,e*.75,o,o+3,n*.25,n*.75,c,"b"),l===1&&i.cyl("metal",e/2,o+3,n/2,.25,.05,12,8,13421772),i.box("stone",e/2-3.4,e/2+3.4,3.4,3.8,-2.4,0,c,"s"),i.box("glow",e/2-3,e/2+3,3.36,3.4,-2.2,-.2,0,"tnsew"),t.sign>=0&&si(i,t.sign,e/2,3.95,-2.3,5,.7)},villa(i,t,e,n,s){let r=s.pick([16051938,15391165,15852752]),o=s.pick([14140320,12163698,16249576]),a=s.pick(Ec),c=7,l=e-4;for(let[f,d]of[[0,e*.32],[e*.32+4.4,e]])i.box("wall",f,d,0,2.1,0,.25,r,"b"),i.box("stone",f-.05,d+.05,2.1,2.22,-.06,.31,o,"b");for(let f of[e*.32-.3,e*.32+4.1])i.box("stone",f,f+.6,0,2.7,-.1,.5,o,"b"),i.box("glow",f+.18,f+.42,2.7,2.95,.08,.32,0);for(let f of[0,e-.25])i.box("wall",f,f+.25,0,2.1,0,n,r,"b");i.box("wall",0,e,0,2.1,n-.25,n,r,"b"),i.flat("tile",e*.32,e*.32+4.4,0,c,.012,14865336),i.flat("leaf",.3,e*.32-.1,.3,c,.02,6258752),i.flat("leaf",e*.32+4.5,e-.3,.3,c,.02,6258752),i.at(i.M0.clone().multiply($t(2,0,c)));let h=7.2;Cr(i,l,h,n-c-2,r);let u=wc(l,3.2);for(let f=0;f<2;f++)for(let d=0;d<u;d++){let g=Os(l,u,d),x=f*3.5;if(!f&&d===u>>1){i.box("stone",g-1.7,g+1.7,3.1,3.4,-2,0,o,"s");for(let m of[-1.45,1.45])i.cyl("stone",g+m,0,-1.75,.2,.17,3.1,12,o);on(i,"plain",g,0,-.03,1.7,2.7,a)}else f&&d===u>>1?(ns(i,g,x+.1,2,2.3,-.012,1),Tc(i,g-1.6,g+1.6,3.4,-1.95,a)):zp(i,g,x+.85,1.5,1.6,s,a,o)}i.box("stone",-.25,l+.25,h,h+.2,-.35,n-c-1.7,o),t.seed%2?Ns(i,0,l,h+.2,r):i.box("wall",0,l,h+.2,h+.8,0,.2,r,"b"),i.at(i.M0);for(let f of[e*.15,e*.85])i.cyl("leaf",f,0,1.6,.9,.3,1.7,9,5008696)},shed(i,t,e,n,s){let r=s.pick([12170408,10465461,13352863,11053214]),o=s.r(7,9.5),a=s.pick([2776970,11026476,3107410,13209388]);Cr(i,e,o,n,r);for(let h=.25;h<e;h+=.5)i.box("metal",h-.05,h+.05,0,o,-.05,0,r,"tbs");i.box("plain",0,e,o-1.2,o-.3,-.08,0,a,"s");let c=Math.max(1,Math.floor(e/7));for(let h=0;h<c;h++){let u=Os(e,c,h);i.box("metal",u-2.1,u+2.1,0,4.6,-.1,-.06,h===0?3817026:13683904,"bs");for(let f=.3;f<4.5;f+=.3)i.box("metal",u-2.05,u+2.05,f,f+.03,-.125,-.1,9079428,"s");i.box("plain",u-2.3,u-2.1,0,4.8,-.14,0,15249978,"bs"),i.box("plain",u+2.1,u+2.3,0,4.8,-.14,0,15249978,"bs"),i.box("glow",u-.4,u+.4,5,5.15,-.5,0,0)}si(i,t.sign??30,e/2,o-1.15,-.12,5.4,.76);let l=4;for(let h=0;h<l;h++){let u=n*(h+.5)/l;i.box("metal",e*.3,e*.3+1.4,o,o+.7,u-.7,u+.7,12172480,"b")}}};function Lu(i,t,e,n,s,r=0){i.M0=e,i.at(e),Cy[t.kind](i,t,n,s,Je(t.seed||1),r),i.at(null)}var Fn=-262,Zn=262,an=Fe.y,Gp=Math.PI*2,is=(i,t,e)=>{let n=[],s=i;for(let[r,o]of[...e].sort((a,c)=>a[0]-c[0]))o<=s||r>=t||(r>s&&n.push([s,r]),s=Math.max(s,o));return s<t&&n.push([s,t]),n},Ri=Ls.map(i=>[i-1.8,i+1.8]),ta=[[-247,-240],[-224,-217]];function qp(i){let t=new es,e=dn,n=Fe.z0,s=Fe.z1,r=(l,h,u,f,d="pave",g)=>t.flat(d,l,h,u,f,0,g);for(let[l,h]of is(Fn,Zn,[[e.x0,tn.x1]]))r(l,h,-5.4,n-1.3);r(e.x0,tn.x1,e.z1,n-1.3),r(e.x0,tn.x1,-5.4,e.z0);for(let[l,h]of is(Fn,Zn,Ri))r(l,h,n-1.3,n-.28);for(let[l,h]of is(Fn,Zn,[...Ri,...bi,...ta]))r(l,h,s+.28,s+1.8);for(let[l,h]of is(Fn,Zn,[...Ri,...bi,...ta]))r(l,h,s+1.8,s+2.88);for(let[l,h]of is(Fn,Zn,ta))r(l,h,s+2.88,Me);for(let[l,h]of Ri)r(l,h,s+1.3,s+2.88);t.flat("road",Fn,Zn,n,s,an);for(let[l,h]of bi)t.flat("road",l,h,s,s+2.6,an,14210252);for(let[l,h]of Ri){t.quad("stone",[l,an+.015,n],[h,an+.015,n],[h,0,n-1.3],[l,0,n-1.3],15260084),t.quad("stone",[l,0,s+1.3],[h,0,s+1.3],[h,an+.015,s],[l,an+.015,s],15260084);for(let[u,f]of[[l,1],[h,-1]])for(let[d,g]of[[n,n-1.3],[s,s+1.3]]){let x=[[u,an,d],[u,0,g],[u,0,d],[u,0,d]];t.quad("stone",...x,13616304),t.quad("stone",x[2],x[1],x[0],x[0],13616304)}for(let u=0;u<9;u++)for(let f=0;f<2;f++)t.box("plain",l+.2+u*.4,l+.34+u*.4,0,.008,n-1.55-f*.16,n-1.45-f*.16,14264378,"b"),t.box("plain",l+.2+u*.4,l+.34+u*.4,0,.008,s+1.45+f*.16,s+1.55+f*.16,14264378,"b")}let o=(l,h,u,f)=>{for(let d=l;d<h-.01;d+=2){let g=Math.min(h,d+2),x=Math.round((d-Fn)/2)&1?14867147:10129796;t.box("stone",d+.008,g-.008,an-.05,0,f>0?u-.28:u,f>0?u:u+.28,x,f>0?"bnew":"bsew")}};for(let[l,h]of is(Fn,Zn,Ri))o(l,h,n,1);for(let[l,h]of is(Fn,Zn,[...Ri,...bi,...ta]))o(l,h,s,-1);for(let[l,h]of bi)o(l,h,s+2.6,-1),t.quad("stone",[l,an,s],[l,an,s+2.6],[l,0,s+2.6],[l,0,s],13616304),t.quad("stone",[h,an,s+2.6],[h,an,s],[h,0,s],[h,0,s+2.6],13616304);for(let[l,h]of ta)t.quad("stone",[l,0,s+1.8],[h,0,s+1.8],[h,an,s],[l,an,s],14208180),t.flat("stone",l,h,s+1.8,Me,0,14208180);let a=(l,h,u,f)=>t.flat("paint",l,h,u,f,an+.006,15131352);for(let l=Fn;l<Zn;l+=6)Ri.some(([h,u])=>l+3>h-3&&l<u+3)||a(l,l+3,8.44,8.56);for(let l of[n+.32,s-.42])for(let[h,u]of is(Fn,Zn,Ri))a(h,u,l,l+.1);for(let l of Ls){for(let h=n+.35;h<s-.3;h+=.92)a(l-1.5,l+1.5,h,h+.48);a(l-3.4,l-3.05,8.6,s-.5),a(l+3.05,l+3.4,n+.5,8.4)}for(let[l,h]of bi)for(let u=l;u<=h+.01;u+=6)a(u-.05,u+.05,s+.05,s+2.55);for(let l=0;l<e.n;l++){let h=e.x0+l*e.run,u=l*e.rise;t.box("stone",h,h+e.run+.001,u-.02,u+e.rise,e.z0,e.z1,l%2?14865338:14470064,"bens"),t.box("stone",h-.012,h+.05,u+e.rise-.03,u+e.rise+.002,e.z0,e.z1,11770488,"bens")}t.flat("pave",Si.x0,Si.x1,Si.z0,Si.z1,Si.y),t.quad("pave",[tn.x0,1.5,tn.z1],[tn.x1,0,tn.z1],[tn.x1,0,tn.z0],[tn.x0,1.5,tn.z0],15787734);let c=15787215;t.box("wall",14,24,-.1,2.35,2.75,3.4,c),t.box("wall",14,24,-.1,2.35,-5.6,-4.75,c);for(let[l,h]of[[-3.75,-3.4],[1.4,1.75]])for(let[u,f,d,g]of[[10.2,.62,14,2.2],[24,2.2,36.2,.62]]){let x=[[u,0,h],[d,0,h],[d,g,h],[u,f,h]],m=x.map(p=>[p[0],p[1],l]);t.quad("wall",...x,c),t.quad("wall",m[1],m[0],m[3],m[2],c),t.quad("stone",x[3],x[2],m[2],m[3],14206630),t.quad("wall",m[0],x[0],x[3],m[3],c),t.quad("wall",x[1],m[1],m[2],x[2],c)}for(let l of[14,23.75])for(let[h,u]of[[-4.75,-3.4],[1.4,2.75]])t.box("wall",l,l+.25,-.1,2.35,h,u,c);t.box("stone",13.9,24.1,2.35,2.45,2.68,3.47,14206630,"b"),t.box("stone",13.9,24.1,2.35,2.45,-5.67,-4.68,14206630,"b");for(let[l,h]of[[Fn,Ae.x0],[Ae.x1,Zn]]){t.box("stone",l,h,-2.6,.46,-5.95,-5.4,14272681);for(let u=l+.5;u<h;u+=2.5)t.geo("metal",new bn(.024,.03,.62,6),3752522,$t(u,.77,-5.68));for(let u of[.78,1.08])t.geo("metal",new bn(.022,.022,h-l,6).rotateZ(Math.PI/2),3752522,$t((l+h)/2,u,-5.68))}for(let l=Ae.x0;l<Ae.x1;l+=1)t.box("stone",l+.01,l+.99,-.6,.015,-5.62,-5.1,l&1?14272681:13482904,"bsew");{let u=Ae.x1-Ae.x0,f=38,d=new fn(u+6,f,82,26).rotateX(-Math.PI/2),g=d.attributes.position,x=d.attributes.uv;for(let m=0;m<g.count;m++){let p=g.getX(m)+(Ae.x0+Ae.x1)/2,y=(g.getZ(m)+f/2)/f,v=-5.5-f*(1-y)**1.5;g.setXYZ(m,p,p<Ae.x0||p>Ae.x1?-3:oe(Math.min(Ae.x1,Math.max(Ae.x0,p)),v)-(v>-5.7?.05:0),v),x.setXY(m,p,v)}d.computeVertexNormals(),t.geo("sand",d,16777215)}t.done(i.scene,i.m,{cell:120,cast:!1}),i.scene.add(i.town=new ve)}var Iy=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return(e-Math.floor(e))*Math.PI*2},Du=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=(l,h)=>{let u=Iy(e+l,n+h);return Math.cos(u)*(s-l)+Math.sin(u)*(r-h)},a=s*s*s*(s*(s*6-15)+10),c=r*r*r*(r*(r*6-15)+10);return(o(0,0)*(1-a)+o(1,0)*a)*(1-c)+(o(0,1)*(1-a)+o(1,1)*a)*c},Py=(i,t,e=5)=>{let n=i+Du(i*.7+9,t*.7)*.9,s=t+Du(i*.7,t*.7+5)*.9,r=.5,o=1,a=0,c=1;for(let l=0;l<e;l++){let h=Du(n*o+l*7.3,s*o-l*3.1)*1.5,u=1-Math.sqrt(h*h+.004);a+=u*u*r*c,c=.25+u*.75,r*=.47,o*=2.13}return a};function Uu(i,t,e,n,s,r,o,a,c,l,h=.22){let u=new fn(n,s,o,a).rotateX(-Math.PI/2),f=u.attributes.position,d=u.attributes.uv,g=new Uint8Array(f.count*3),x=(v,_)=>{let M=Math.min(1,Math.max(0,(1-Math.abs(v))/_));return M*M*(3-2*M)};for(let v=0;v<f.count;v++){let _=f.getX(v),M=f.getZ(v),T=x(_/n*2,h)*x(M/s*2,h*1.6),R=(Py(_/150+c,M/150-c,6)*.85+.22)*T*r;f.setY(v,R-2.5),d.setXY(v,_+M*.35,R*1.7+M*.5)}u.computeVertexNormals();let m=u.attributes.normal,p=new Ft(l);for(let v=0;v<f.count;v++){let _=m.getY(v),M=f.getY(v)/r,T=.72+.34*_+.12*M;[p.r,p.g,p.b].forEach((R,P)=>{g[v*3+P]=255*Math.sqrt(Math.min(1,R*T))})}u.setAttribute("color",new ie(g,3,!0));let y=new ce(u,i.m.rock);return y.position.set(t,0,e),y.receiveShadow=!1,y.updateMatrix(),y.matrixAutoUpdate=!1,i.town.add(y),y}var Nu=[],Ly={home:[16183524,14726788,"wood"],cafe:[15918800,15127474,"tile"],mart:[16052972,14999768,"tile"],fuelshop:[15790056,14605266,"tile"]};function Wp(i,t,e=18){let n=new ve,s=new es,r=t.h,[o,a,c]=Ly[t.kind],{x0:l,x1:h,z0:u,z1:f}=t;s.flat(c,l,h,u,f,.012,a),s.quad("plain",[l,r,u],[h,r,u],[h,r,f],[l,r,f],16184042),s.quad("plain",[l,0,f],[l,0,u],[l,r,u],[l,r,f],o),s.quad("plain",[h,0,u],[h,0,f],[h,r,f],[h,r,u],o),s.quad("plain",[h,0,f],[l,0,f],[l,r,f],[h,r,f],t.kind==="home"?14206892:o);for(let _ of t.walls||[])s.box("plain",l+_[0],l+_[1],0,r,u+_[2],u+_[3],o,"tb");for(let[_,M,T]of[[l,h,f-.02]])s.box("wood",_,M,0,.1,T,f,15788250,"bs");let d=[...t.doors.map(_=>[..._,0,2.35]),...t.wins.map(_=>[..._,t.kind==="home"?.8:.42,t.kind==="home"?2.3:2.55])].sort((_,M)=>_[0]-M[0]),g=u-.2,x=t.kind==="home"?15129803:t.kind==="cafe"?3104090:15921126,m=l-.2,p=(_,M,T,R)=>{M-_<.01||(s.box(t.kind==="cafe"?"wood":"stone",_,M,T,R,g,u,x,"s"),s.quad("plain",[_,T,u+.001],[M,T,u+.001],[M,R,u+.001],[_,R,u+.001],o))};for(let[_,M,T,R]of d)if(p(m,_,0,r+.3),T&&p(_,M,0,T),p(_,M,R,r+.3),m=M,T){s.quad("glass",[M,T,g+.1],[_,T,g+.1],[_,R,g+.1],[M,R,g+.1]);let P=Math.max(1,Math.round((M-_)/1.3));for(let w=0;w<=P;w++){let b=_+(M-_)*w/P;s.box("metal",b-.03,b+.03,T,R,g+.06,g+.14,2959910,"tb")}if(s.box("stone",_-.05,M+.05,T-.06,T,g-.06,u+.08,15260868),s.box("metal",_,M,R-.05,R,g+.06,g+.14,2959910),t.kind==="home")for(let[w,b]of[[_-.18,_+.32],[M-.32,M+.18]])for(let A=w;A<b;A+=.1)s.box("fabric",A,A+.075,.12,R+.25,u+.06+(Math.round(A*10)&1)*.03,u+.1+(Math.round(A*10)&1)*.03,15327180,"tb")}else s.box("metal",_,M,0,.015,g,u,9277328,"b");p(m,h+.2,0,r+.3),Pp(s,t);let y=Math.max(2,Math.round((h-l)/3)),v=Math.max(2,Math.round((f-u)/3));for(let _=0;_<y;_++)for(let M=0;M<v;M++){let T=l+(h-l)*(_+.5)/y,R=u+(f-u)*(M+.5)/v;t.kind==="cafe"?(s.cyl("metal",T,2.45,R,.008,.008,r-2.45,4,2236962),s.cyl("metal",T,2.25,R,.19,.05,.2,14,12092986),s.cyl("neon",T,2.22,R,.15,.15,.03,14,16767392)):t.kind==="home"?s.cyl("neon",T,r-.012,R,.08,.08,.012,14,16769720):s.box("neon",T-.6,T+.6,r-.04,r-.01,R-.09,R+.09,16777215,"t")}if(t.kind==="home"&&(s.box("wood",l+7.2,l+7.26,0,2.15,u+4.25,u+4.47,9067060),s.box("wood",l+8.24,l+8.3,0,2.15,u+4.25,u+4.47,9067060),s.box("wood",l+7.2,l+8.3,2.1,2.16,u+4.25,u+4.47,9067060),s.box("plain",l+7.2,l+8.3,2.16,r,u+4.3,u+4.42,o),Fu(s,l+.02,1.25,u+5.4,1),Fu(s,l+5.88,1.3,u+6.6,-1)),t.kind==="cafe"){s.quad("tile",[l+.01,0,f],[l+.01,0,u],[l+.01,1.1,u],[l+.01,1.1,f],4161404),s.box("wood",l,l+.05,1.1,1.16,u,f,5912608);for(let _ of[2.4,5.2])Fu(s,l+.03,1.45,u+_,1)}s.done(n,i.m,{cast:!0});for(let[_,M]of t.doors){let T=t.kind==="home",R=new es;if(T){R.box("wood",0,M-_-.04,.01,2.32,-.03,.03,7029799);for(let[w,b,A]of[[.12,.2,1],[.12,1.15,2.15]])R.box("wood",w,M-_-.16,b,A,-.042,.042,5912608);R.cyl("metal",M-_-.12,1.02,-.07,.02,.02,.12,8,13214282);let P=new ve;R.done(P,i.m),P.position.set(_+.02,0,u-.1),n.add(P),Nu.push({x:(_+M)/2,z:u-.1,k:0,set:w=>{P.rotation.y=-w*1.75}})}else{let P=(M-_)/2,w=[0,1].map(b=>{let A=new es;A.quad("glass",[P,.06,0],[0,.06,0],[0,2.28,0],[P,2.28,0]),A.box("metal",0,.05,.02,2.32,-.025,.025,2959910),A.box("metal",P-.05,P,.02,2.32,-.025,.025,2959910),A.box("metal",0,P,.02,.1,-.025,.025,2959910),A.box("metal",0,P,2.26,2.32,-.025,.025,2959910);let I=new ve;return A.done(I,i.m),I.position.set(_+b*P,0,u-.06),n.add(I),I});Nu.push({x:(_+M)/2,z:u-.1,k:0,set:b=>{w[0].position.x=_-b*P*.94,w[1].position.x=_+P+b*P*.94}})}}return n.userData.at=[(l+h)/2,(u+f)/2],(i.rooms||=[]).push(n),i.scene.add(n),n}var Fu=(i,t,e,n,s)=>{let r=(o,a,c,l,h,u)=>i.quad("plain",...s>0?[[t+o,a,h],[t+o,a,l],[t+o,c,l],[t+o,c,h]]:[[t-o,a,l],[t-o,a,h],[t-o,c,h],[t-o,c,l]],u);r(.01,e,e+.8,n,n+1.2,2826520),r(.015,e+.05,e+.75,n+.05,n+1.15,15317386),r(.018,e+.05,e+.34,n+.05,n+1.15,3107448),r(.02,e+.3,e+.46,n+.15,n+.75,9071194),r(.022,e+.5,e+.62,n+.8,n+.93,16773328)};function Xp(i,t,e){for(let s of Nu){let r=9;for(let a of e)r=Math.min(r,Math.hypot(a.x-s.x,a.z-s.z));let o=r<2.1?1:0;(s.k!==o||!s.done)&&(s.k+=Math.sign(o-s.k)*Math.min(Math.abs(o-s.k),t*1.9),s.set(s.k*s.k*(3-2*s.k)),s.done=s.k===o)}let n=e[0];for(let s of i.rooms||[]){let r=s.userData.at;s.visible=Math.hypot(n.x-r[0],n.z-r[1])<75}}function*Yp(i,t){i.m.sign.map=Ip(),i.m.sign.emissiveMap=i.m.sign.map,i.m.sign.needsUpdate=!0;let e=i.town,n=new es,s=(o,a)=>Math.abs((o.x0+o.x1)/2+10)-Math.abs((a.x0+a.x1)/2+10);for(let o of Ai.filter(a=>a.id==="home"))Wp(i,o),yield;{let o=[];for(let[a,c]of Yo)Dp(n,a,c,c<8?1:-1),o.push([a,5.8,c+(c<8?.8:-.8),7]);for(let[a,c]of br)Up(n,a,c);br.forEach(([a,c],l)=>l%3===0&&Fp(n,a+1.7,c));for(let a of Ai)for(let c of[.3,.72])o.push([(a.x0+a.x1)/2+(a.kind==="home"?-2:0),2.5,a.z0+(a.z1-a.z0)*c,0,1]);for(let[a]of en.pumps)o.push([a,5,26,8]);i.lamps(o)}for(let[o,a]of Zo)n.box("stone",o-.62,o+.62,0,.12,a-.62,a+.62,13350802,"b"),n.box("plain",o-.5,o+.5,.12,.14,a-.5,a+.5,5126954,"b");n.done(e,i.m,{cell:110}),yield,e.add(Np(Zo,i.m,t)),yield;{let[o,a]=vp;n.at($t(o+23,0,a-2.5)),n.box("wall",-24.2,-21.8,0,1.05,1.6,3.4,14995368,"b"),n.box("wood",-24.35,-21.65,1.05,1.13,1.45,3.5,5912608);for(let c of[-24.15,-21.91])for(let l of[1.65,3.28])n.box("wood",c,c+.08,1.1,2.5,l,l+.08,5912608,"bt");for(let c=0;c<6;c++){let l=-24.6+c*.533;n.quad("fabric",[l,2.62,3.6],[l+.533,2.62,3.6],[l+.533,2.4,1.2],[l,2.4,1.2],c%2?15260868:9187106)}n.box("glow",-23.1,-22.9,2.1,2.3,2.4,2.6),n.at(null);for(let c of[16.6,21.4])for(let l of[-4.45,2.45])n.cyl("wall",c,1.95,l,.16,.13,3.3,14,16050905);n.box("wall",16.3,21.7,5.2,5.5,-4.75,2.75,16050905);for(let c=0;c<9;c++)n.box("wood",16.05+c*.68,16.2+c*.68,5.02,5.2,-5.05,3.05,5912608);n.done(e,i.m),yield}for(let o of Tr.filter(a=>a.kind!=="fuel").sort(s)){let a=$t(o.x0,0,Me),c=Ai.find(u=>u.id===o.room),l=o.x1-o.x0,h=o.kind==="gate"?18:12;if(c){let u=c.h+.3;Lu(n,o,a,l,h,u);let f=o.kind==="flats"?15920870:15326406;if(n.box("stone",o.x0,c.x0-.2,0,u,Me,Me+.3,f,"bst"),n.box("stone",c.x1+.2,o.x1,0,u,Me,Me+.3,f,"bst"),c.id==="cafe"){si(n,0,109,2.95,Me-.14,4.6,.56);for(let d=0;d<14;d++)n.quad("fabric",[104+(d+1)*.43,2.45,Me-1.5],[104+d*.43,2.45,Me-1.5],[104+d*.43,2.88,Me-.02],[104+(d+1)*.43,2.88,Me-.02],d%2?2054738:15853784)}if(c.id==="mart"&&si(n,1,18.4,2.85,Me-.14,5,.56),c.id==="home"){n.box("stone",-27.1,-25,2.55,2.7,Me-.9,Me,15920870,"s"),n.box("glow",-26.2,-25.9,2.5,2.55,Me-.6,Me-.3,0);for(let d of[-27.3,-24.9])n.at($t(d,0,Me-.4)),jo.plant(n,{},d*7|0),n.at(null)}}else Lu(n,o,a,l,h);n.done(e,i.m,{cell:0}),yield}for(let[o,a]of Cu){n.at($t(o,0,a)),jo.round(n);for(let[c,l]of[[-.78,Math.PI/2],[.78,-Math.PI/2]])n.at($t(o+c,0,a,l)),jo.chair(n);n.at(null),n.cyl("metal",o,.74,a,.02,.02,1.7,6,5917236),n.geo("fabric",new _o(1.35,.5,8,1,!0),15853784,$t(o,2.55,a))}n.done(e,i.m),yield;for(let o of Ai)o.id!=="home"&&(Wp(i,o),yield);Dy(n),n.done(e,i.m),yield,Uu(i,10,150,470,176,t?74:70,t?150:96,t?56:36,3.1,10193015),yield,Uu(i,-40,1650,3600,500,300,t?190:110,22,8.4,9405570,.3),yield,Uu(i,420,-1500,1300,300,95,t?120:70,16,5.7,9275020,.7);{n.cyl("stone",27,36,118,5.6,4.7,18,22,14270102),n.cyl("stone",27,54,118,4.8,5.2,1.2,22,14270102);for(let h=0;h<14;h++){let u=h/14*Gp;n.geo("stone",new Wn(1.1,1.3,.7),14270102,$t(27+Math.sin(u)*4.8,44+11.8,118+Math.cos(u)*4.8,u))}for(let h=0;h<6;h++){let u=h/6*Gp+.4;n.geo("dark",new Wn(.5,1.2,.2),2762274,$t(27+Math.sin(u)*4.85,49,118+Math.cos(u)*4.85,u))}}let r=(o,a,c,l,h=1)=>{let u=new bn(1,.25,1.5,18,6).toNonIndexed(),f=u.attributes.position;for(let g=0;g<f.count;g++){let x=f.getX(g)*7,m=f.getY(g);f.setXYZ(g,x,m+(x/7)**2*(x>0?1.7:1.1),f.getZ(g)*1.8*(1-Math.abs(x/7)**3*.75))}if(u.computeVertexNormals(),n.geo("wood",u,9067060,$t(o,-.8,a,l,c)),n.at($t(o,-.8,a,l,c)),n.box("wood",-6.2,-3.4,1.4,2.6,-.9,.9,7029543),n.box("plain",-6.3,-3.3,2.6,2.7,-1,1,15325628),n.at(null),n.geo("wood",new bn(.09,.13,10,7),8016432,$t(o,4*c,a,l,c)),!h)return;let d=new Xi;d.moveTo(-4.5,0),d.quadraticCurveTo(1,1.2,4.6,1.2),d.quadraticCurveTo(2.4,5.4,.4,8.6),d.quadraticCurveTo(-2.4,4.4,-4.5,0),n.geo("fabric",new ys(d,8),15325628,$t(o,1.7*c,a+.2,l,c))};r(-24,-46,1,.35),r(40,-78,1.15,-.5),r(4,-150,1.3,.2),r(-120,-60,1.1,2.4,0),r(-150,-34,.9,.1,0),r(-190,-95,1.2,.8),n.done(e,i.m),yield;{let o=new ce(new fn(2600,1500).rotateX(-Math.PI/2),new Ue({color:10521196,roughness:1}));o.position.set(0,-.45,770),e.add(o)}}function Dy(i){let t=en,[e,n,s,r,o]=t.canopy,a=1010524;i.flat("stone",t.x0,t.x1,18,38,.004,12170152);for(let[c,l]of t.pumps)i.at($t(c,0,l)),Lp(i),i.at(null),i.cyl("stone",c,.16,l,.22,.22,o-.16,14,15921386);i.box("plain",e,n,o,o+.75,s,r,16184558),i.box("plain",e-.05,n+.05,o+.15,o+.55,s-.05,r+.05,a,"tb"),si(i,2,(e+n)/2,o+.12,s-.22,5,.5);for(let c=e+3;c<n;c+=4.5)for(let l of[23.4,28.6])i.box("neon",c-.7,c+.7,o-.02,o,l-.16,l+.16,16777215,"t");i.box("stone",t.x0-.3,t.x0,0,1.6,13,46,15326406,"b"),i.box("stone",t.x1,t.x1+.3,0,1.6,18,46,15326406,"b"),i.box("stone",t.x0,-243.2,0,1.6,38,38.4,15326406,"b"),i.box("stone",-234.8,t.x1,0,1.6,38,38.4,15326406,"b"),i.box("plain",-243.4,-234.6,3.5,4.2,37.8,45,16184558),i.box("plain",-243.45,-234.55,3.7,4,37.7,38,a),i.quad("wall",[-243.2,0,38],[-243.2,0,44.8],[-243.2,3.5,44.8],[-243.2,3.5,38],15921126),i.quad("wall",[-234.8,0,44.8],[-234.8,0,38],[-234.8,3.5,38],[-234.8,3.5,44.8],15921126),i.box("plain",-233,-231.4,0,6.4,18.6,19.1,a),i.box("plain",-232.9,-231.5,4.7,6.2,18.55,18.6,16184558),["M91","M95"].forEach((c,l)=>i.box("neon",-232.7,-231.7,3.9-l*.7,4.3-l*.7,18.55,18.6,[16767392,10551248][l])),i.box("paint",-247,-240,.008,.01,18.1,18.3,15131352,"b")}var Bu={m:2600,iz:5400,ip:5e3,ir:1250,h:.74,R:.42,zf:1.7,zr:-1.36,tr:.86,k:6e4,c:4600,bar:21e3,rest:.11,power:32e4,max:11500,brake:27500,gears:[4.7,3,2.15,1.77,1.52,1.28,1,.85],final:3.4,top:52,hw:1.03,hl:2.7,lock:.62,mu:1.02},Ou=1/240,Ac=class{constructor(t=Bu){this.s=t,this.w=[[1,1],[-1,1],[1,0],[-1,0]].map(([e,n])=>({x:e*t.tr,z:n?t.zf:t.zr,f:n,c:t.rest,cv:0,g:0,load:0,spin:0,slip:0})),this.body={x:0,z:0,yaw:0,hw:t.hw,hl:t.hl},this.reset(0,0,0)}reset(t,e,n){Object.assign(this,{x:t,z:e,yaw:n,u:0,v:0,r:0,y:oe(t,e),vy:0,pitch:0,vp:0,roll:0,vr:0,steer:0,thr:0,brk:0,rear:0,gear:1,rpm:700,ax:0,ay:0,hit:0,acc:0,skid:0,hold:!0});for(let s of this.w)Object.assign(s,{c:this.s.rest,spin:0,slip:0,g:this.env(s)});this.y=this.w.reduce((s,r)=>s+r.g,0)/4,this.sync()}sync(){Object.assign(this.body,{x:this.x,z:this.z,yaw:this.yaw})}env(t){let e=Math.sin(this.yaw),n=Math.cos(this.yaw),s=this.s.R,r=-9;for(let o=-.32;o<=.33;o+=.16){let a=this.x+n*t.x+e*(t.z+o),c=this.z-e*t.x+n*(t.z+o);r=Math.max(r,oe(a,c)-(s-Math.sqrt(s*s-o*o)))}return r}update(t,e){for(this.acc+=Math.min(t,.1),this.hit=0;this.acc>=Ou;)this.acc-=Ou,this.step(Ou,e);this.sync()}step(t,e){let n=this.s,s=9.81,{u:r,v:o,r:a}=this,c=Math.abs(r),l=(U,W,$)=>U+(W-U)*(1-Math.exp(-t*$)),h=e.gas||0,u=e.brake||0;e.still&&(this.rear=0),this.rest0=u>.1&&!h&&c<.4?(this.rest0||0)+t:0,this.rest0>.45&&!this.rear&&!e.still&&(this.rear=1),h>.05&&this.rear&&r>-.6&&(this.rear=0),this.rear&&([h,u]=[u,r<-.3?h:0]),this.rear&&!h&&r>-.3&&e.gas&&(this.rear=0),this.thr=l(this.thr,h,h>this.thr?7:14),this.brk=l(this.brk,u,u>this.brk?16:24),this.hold=!h&&c<.35;let f=Math.min(n.lock,Math.atan((n.zf-n.zr)*7.6/Math.max(1,r*r))*1.12),d=ot(e.steer||0,-1,1)*f,g=(Math.abs(d)<Math.abs(this.steer)||d*this.steer<0?2.6:1.5)*(1-.45*ot(c/35,0,1));this.steer+=ot(d-this.steer,-g*t,g*t);let x=c/n.R*9.55*n.final,m=n.gears;if(this.rear)this.gear=1;else{let U=2100+3700*this.thr,W=1150+1500*this.thr;(this.shift=Math.max(0,(this.shift||0)-t))===0&&(this.gear<8&&x*m[this.gear-1]>U?(this.gear++,this.shift=.45):this.gear>1&&x*m[this.gear-1]<W&&(this.gear--,this.shift=.35))}this.rpm=l(this.rpm,Math.max(680+900*this.thr*ot(1-c/3,0,1),x*m[this.gear-1]),9);let p=this.shift>.3?.55:1,y=this.thr*Math.min(n.max,n.power/Math.max(4,c))*p*(this.rear?-.55:1);this.rear&&r<-7&&(y=0),c>n.top&&(y=0),h||(y-=Math.sign(r)*Math.min(1,c)*520),!h&&!u&&!this.hold&&r>-.1&&r<1.6&&!this.rear&&(y+=700);let v=[0,0,0,0],_=Math.cos(this.yaw),M=Math.sin(this.yaw),T=0,R=0,P=0,w=0,b=0,A=0,I=0;this.w.forEach((U,W)=>{U.g=this.env(U);let $=n.rest-(this.y+this.pitch*U.z+this.roll*U.x-U.g),st=ot(($-U.c)/t,-3,3);U.c=$,v[W]=$,U.cv=st,U.load=Math.max(0,n.k*$+n.c*st+($>.2?($-.2)*4e5:0)),$<-.09&&(U.load=0)});for(let U of[0,2]){let W=(this.w[U].c-this.w[U+1].c)*n.bar*(U?.7:1);this.w[U].load=Math.max(0,this.w[U].load+W),this.w[U+1].load=Math.max(0,this.w[U+1].load-W)}let N=(this.w[0].g+this.w[1].g-this.w[2].g-this.w[3].g)/2/(n.zf-n.zr),B=(this.w[0].g+this.w[2].g-this.w[1].g-this.w[3].g)/4/n.tr;for(let U of this.w){let W=U.f?this.steer:0,$=Math.cos(W),st=Math.sin(W),Nt=r-a*U.x,Qt=o+a*U.z,Jt=Nt*$+Qt*st,Mt=-Nt*st+Qt*$,Z=n.mu*U.load*(1-.06*(U.load/6400-1)),Q=e.hand&&!U.f,ct=y*(U.f?.4:.6)/2,Ct=this.brk*n.brake*(U.f?.31:.19)+(Q?5200:0)+(this.hold?6e3:0);ct-=ot(Jt*n.m/4/t*.5,-Ct,Ct)+Jt*9;let gt=Z*(Q&&Math.abs(Jt)>2?.8:.95);ct=ot(ct,-gt,gt);let Yt=Math.atan2(Mt,Math.abs(Jt)+.6),Ie=Math.sqrt(Math.max(.04,1-(ct/Math.max(1,Z))**2))*(Q?.5:1),L=-Z*Ie*Math.sin(1.45*Math.atan(9.5*Yt)),re=Math.abs(Mt)*n.m/4/t*.4;L=ot(L,-re,re),U.slip=ot((Math.abs(Yt)-.13)*6,0,1)*ot(Math.hypot(Jt,Mt)/4,0,1)+(Q?ot(Math.abs(Jt)/8,0,1)*.8:0),U.load>500&&(I=Math.max(I,U.slip)),U.spin+=(Q&&Math.abs(Jt)>.5?0:Jt/n.R)*t;let Ot=ct*$-L*st,It=ct*st+L*$;w+=Ot,b+=It,A+=U.z*It-U.x*Ot,T+=U.load,R+=U.load*U.z,P+=U.load*U.x}this.skid=I;let V=n.m*s;w-=.62*r*c+V*N*(this.hold&&Math.abs(N)<.25?0:1),b-=V*B*(c<.5?0:1);let k=w/n.m,X=b/n.m;if(this.ax=l(this.ax,k,12),this.ay=l(this.ay,X,12),this.u+=(k+a*o)*t,this.v+=(X-r*a)*t,this.r+=A/n.iz*t,this.hold&&!e.gas){let U=Math.exp(-t*14);this.u*=U,this.v*=U,this.r*=U}this.vy+=(T/n.m-s)*t,this.vp+=((R+w*n.h*.8)/n.ip-this.vp*1.2)*t,this.vr+=((P+b*n.h*.62)/n.ir-this.vr*1.5)*t,this.y+=this.vy*t,this.pitch=ot(this.pitch+this.vp*t,-.35,.35),this.roll=ot(this.roll+this.vr*t,-.25,.25),this.yaw=We(this.yaw+this.r*t),this.x+=(M*this.u+_*this.v)*t,this.z+=(_*this.u-M*this.v)*t,this.touch(t)}touch(){let t=this.s,e=t.hw;for(let n of[t.hl-e,0,e-t.hl]){let s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=this.x+s*n,a=this.z+r*n,[c,l]=Ki(o,a,e,this.body),h=c-o,u=l-a,f=Math.hypot(h,u);if(f<1e-5)continue;h/=f,u/=f,f=Math.min(f,.25),this.x+=h*f,this.z+=u*f;let d=s*this.u+r*(this.v+this.r*n),g=r*this.u-s*(this.v+this.r*n),x=d*h+g*u;if(x>=0)continue;let m=h*r-u*s,p=h*s+u*r,y=n*m,v=-1.12*x/(1/t.m+y*y/t.iz);this.u+=v*p/t.m,this.v+=v*m/t.m,this.r+=v*y/t.iz,this.hit=Math.max(this.hit,-x);let _=1-Math.min(.3,-x*.02);this.u*=_}}get kmh(){return Math.abs(this.u)*3.6}};var Bs=[.935,0,1.105],gn={c:[.45,1.295,.624],r:.182,tilt:.4153};function Zp(i,t){let e=[];for(let n of i.head.parts){let s=n.v,r=i.i16(s,3),o=i.i8(s,3),a=i.i8(s,5),c=i.raw(n.i*2),l=new Float32Array(s*3),h=new Int8Array(s*3),u=new Float32Array(s*3),f=new Uint8Array(s*2),d=s>65535?new Uint32Array(n.i):new Uint16Array(n.i);for(let m=0;m<s;m++){for(let p=0;p<3;p++){l[m*3+p]=n.lo[p]+(r[m*3+p]&65535)/65535*(n.hi[p]-n.lo[p]),h[m*3+p]=o[m*3+p];let y=(a[m*5+p]&255)/255;u[m*3+p]=y*y}f[m*2]=a[m*5+3],f[m*2+1]=a[m*5+4]}for(let m=0,p=0;m<n.i;m++){let y=c[m]|c[n.i+m]<<8;d[m]=p-y,y||p++}let g=new ge;if(g.setAttribute("position",new ie(l,3)),g.setAttribute("normal",new ie(h,3,!0)),g.setAttribute("color",new ie(u,3)),g.setAttribute("rm",new ie(f,2,!0)),n.k>=6){let m=new Float32Array(s*2);for(let p=0;p<s;p++)m[p*2]=u[p*3],m[p*2+1]=u[p*3+1];g.setAttribute("uv",new ie(m,2))}g.setIndex(new ie(d,1));let x=new ce(g,t[n.k]);x.castShadow=n.k<2,x.receiveShadow=n.k!==2,n.k===2&&(x.renderOrder=3),x.userData.g=n.g,x.userData.k=n.k,e.push(x)}return e}function Uy(i,t){let e=o=>(o.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm; varying vec2 vRm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRm = rm;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRm;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vRm.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vRm.y;")},o.customProgramCacheKey=()=>"rm",o),n=new Ue({vertexColors:!0,roughness:.18}),s=n.userData.on={value:new te(0,.25,0,0)};return n.onBeforeCompile=o=>{o.uniforms.on=s,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm; varying float vK, vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK = rm.y; vS = position.x;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying float vK, vS; uniform vec4 on;`).replace("#include <emissivemap_fragment>","if ( vK < .4 ) totalEmissiveRadiance = vec3( 1., .95, .86 ) * on.x * 7.; else if ( vK < .8 ) totalEmissiveRadiance = vec3( 1., .03, .02 ) * on.y * 4.; else totalEmissiveRadiance = vec3( 1., .36, .02 ) * ( vS > 0. ? on.z : on.w ) * 5.;")},{0:t?new Ao({color:i,metalness:.55,roughness:.38,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.35}):new Ue({color:i,metalness:.5,roughness:.22,envMapIntensity:1.35}),1:e(new Ue({vertexColors:!0})),2:new Ue({color:725268,transparent:!0,opacity:.4,roughness:.03,metalness:.1,envMapIntensity:1.6,depthWrite:!1}),3:n}}var Rc=class{constructor(t,e=1055276){this.tier=t,this.root=new ve,this.frame=new ve,this.root.add(this.frame),this.mats=Uy(e,t),this.open=0,this.wheels=[],this.shown=-1}async far(){this.low=this.build(Zp(await Ps("assets/suv-far.bin"),this.mats),1)}async near(){let t=this.dial=document.createElement("canvas");t.width=512,t.height=160;let e=this.dialT=new qi(t);e.colorSpace=Le;let n=document.createElement("canvas");n.width=512,n.height=128,this.mapC=n;let s=this.mapT=new qi(n);s.colorSpace=Le;let r=a=>new Pn({map:a,color:13421772});this.mats[6]=r(e),this.mats[7]=r(s);let o=await Ps("assets/suv.bin");this.high=this.build(Zp(o,this.mats),0),this.low&&(this.frame.remove(this.low.body),this.low.wheels.forEach(a=>this.frame.remove(a))),this.instruments({kmh:0,gear:"P",rpm:700},9)}build(t,e){let n={body:new ve,door:new ve,steer:new ve,wheels:[]};n.door.position.set(...Bs),n.steer.position.set(...gn.c),n.body.add(n.door,n.steer);let s=new Dt().makeTranslation(-gn.c[0],-gn.c[1],-gn.c[2]);for(let r of t){let o=r.userData.g;if(o==="door")r.geometry.translate(-Bs[0],-Bs[1],-Bs[2]),n.door.add(r);else if(o==="steer")r.geometry.applyMatrix4(s),n.steer.add(r);else if(o==="wheel"){r.geometry.translate(-.86,-.42,-1.7);for(let[a,c]of[[.86,1.7],[-.86,1.7],[.86,-1.36],[-.86,-1.36]]){let l=new ve,h=new ve,u=new ce(r.geometry,r.material);u.castShadow=!0,u.receiveShadow=!0,a<0&&(u.rotation.y=Math.PI),h.add(u),l.add(h),l.position.set(a,.42,c),l.userData={s:h,x:a,z:c},this.frame.add(l),n.wheels.push(l)}}else n.body.add(r)}return this.frame.add(n.body),this.high||(this.parts=n),e||(this.parts=n),n}setDoor(t){this.open=t,this.parts&&(this.parts.door.rotation.y=-t)}update(t){this.root.position.set(t.x,0,t.z),this.root.rotation.y=t.yaw;let e=this.parts;if(!e)return;let n=e.body;n.position.y=t.y,n.rotation.set(-t.pitch,0,t.roll),n.updateMatrix(),e.wheels.forEach((r,o)=>{let a=t.w[o];r.position.y=Math.min(a.g+.42+Math.max(0,-a.c-.09),t.y+.6),r.rotation.y=o<2?t.steer:0,r.userData.s.rotation.x=a.spin}),e.steer&&(e.steer.rotation.set(-gn.tilt*0,0,0),e.steer.quaternion.setFromAxisAngle(Fy,-t.steer*8.2));let s=this.mats[3].userData.on.value;s.y=t.brk>.05||t.lights===0?t.brk>.05?1:0:.28,s.x=t.lights||0,this.inst=(this.inst||0)+1}instruments(t,e){let n=Math.round(t.kmh);if(!this.dial||!e&&n===this.shown&&t.gear===this.gearShown)return;this.shown=n,this.gearShown=t.gear;let s=this.dial.getContext("2d"),r=512,o=160;if(s.setTransform(1,0,0,1,0,0),s.fillStyle="#04070c",s.fillRect(0,0,r,o),s.textAlign="center",s.fillStyle="#eef4ff",s.font="700 74px system-ui,sans-serif",s.fillText(n,r/2,92),s.font="600 20px system-ui,sans-serif",s.fillStyle="#8fa3bd",s.fillText("km/h",r/2,118),s.lineWidth=9,s.strokeStyle="#1b2738",s.beginPath(),s.arc(r/2,84,74,2.5,6.92),s.stroke(),s.strokeStyle=n>120?"#ff6b4a":"#59c7ff",s.beginPath(),s.arc(r/2,84,74,2.5,2.5+4.42*Math.min(1,n/200)),s.stroke(),s.fillStyle="#eef4ff",s.font="700 40px system-ui,sans-serif",s.fillText(t.gear,420,96),s.font="600 24px system-ui,sans-serif",s.fillStyle="#8fa3bd",s.fillText(t.clock||"17:42",92,82),s.fillText(t.fuel||"",92,114),this.dialT.needsUpdate=!0,e){let a=this.mapC.getContext("2d");a.setTransform(1,0,0,1,0,0),a.fillStyle="#08101a",a.fillRect(0,0,512,128),a.fillStyle="#dfe8f5",a.font="600 24px system-ui,sans-serif",a.fillText("Muttrah Corniche",24,48),a.fillStyle="#8fa3bd",a.font="500 19px system-ui,sans-serif",a.fillText("31\xB0",24,88),this.mapT.needsUpdate=!0}}},Fy=new D(0,-Math.sin(gn.tilt),Math.cos(gn.tilt)).normalize();var ea=[1,0,0],zu=[0,1,0],na=[0,0,1],xn=(i,t,e)=>i+(t-i)*e,Ir=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Jn=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],sa=i=>{let t=Math.hypot(...i)||1;return i.map(e=>e/t)},Ny=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],$p=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Oy=(i,t)=>{let e=sa(i),n=sa(Jn(t,e,-$p(t,e))),s=Ny(e,n),r=[e[0],n[0],s[0],e[1],n[1],s[1],e[2],n[2],s[2]],o=r[0]+r[4]+r[8],a;if(o>0){let c=Math.sqrt(o+1)*2;a=[(r[7]-r[5])/c,(r[2]-r[6])/c,(r[3]-r[1])/c,c/4]}else if(r[0]>r[4]&&r[0]>r[8]){let c=Math.sqrt(1+r[0]-r[4]-r[8])*2;a=[c/4,(r[1]+r[3])/c,(r[2]+r[6])/c,(r[7]-r[5])/c]}else if(r[4]>r[8]){let c=Math.sqrt(1+r[4]-r[0]-r[8])*2;a=[(r[1]+r[3])/c,c/4,(r[5]+r[7])/c,(r[2]-r[6])/c]}else{let c=Math.sqrt(1+r[8]-r[0]-r[4])*2;a=[(r[2]+r[6])/c,(r[5]+r[7])/c,c/4,(r[3]-r[1])/c]}return a},ku="px py pz yaw pitch roll bend side twist hy hp Lx Ly Lz La Lp Rx Ry Rz Ra Rp lx ly lz lw ld lfx lfy lfz lnx lny lnz rx ry rz rw rd rfx rfy rfz rnx rny rnz door grip".split(" "),At=Object.fromEntries(ku.map((i,t)=>[i,t])),Kp=(i,t)=>{let e=i.slice();for(let n in t)e[At[n]]=t[n];return e},Ci=(i,t)=>i[At[t]],Cc=class{constructor(t){this.mv=t;let e=this.n=t.n,n=t.clips.idle;Object.assign(this,{B:t.B,par:t.par,off:t.off,ix:t.ix,legs:t.legs,speed:0,yaw:0}),this.base=new Float32Array(e*4),this.pel=[0,0,0],t.sample(n,0,this.base,this.pel),this.from=this.base.slice(),this.w0=1,this.wq=[],this.wp=[],this.lq=this.B.map(()=>[0,0,0,1]);let s=t.rig,r=[];s.bones.forEach((o,a)=>{r[a]=s.par[a]<0?s.rot[a]:Vt(r[s.par[a]],s.rot[a])}),this.rest=Object.fromEntries(["LFoot","RFoot"].map(o=>[o,r[s.bones.indexOf(o)]])),this.toe=Object.fromEntries(["LToe0","RToe0"].map(o=>[o,s.rot[s.bones.indexOf(o)]])),this.arms=["L","R"].map((o,a)=>({s:o,up:this.ix[o+"UpperArm"],fo:this.ix[o+"Forearm"],ha:this.ix[o+"Hand"],l1:Math.hypot(...this.off[this.ix[o+"Forearm"]]),l2:Math.hypot(...this.off[this.ix[o+"Hand"]]),side:a?-1:1}))}stand(t,e,n,s){this.q=this.base;let r=new Array(ku.length).fill(0),o=wi(s);this.fk([t,e+this.pel[1],n],o,{});let a=fe(o,this.pel);r[0]=t+a[0],r[1]=e+a[1],r[2]=n+a[2],r[3]=s,this.fk(r.slice(0,3),o,{});for(let[c,l,h]of[["L",this.legs[0],1],["R",this.legs[1],-1]]){let u=this.wp[l.ft];r[At[c+"x"]]=u[0],r[At[c+"y"]]=e+.102,r[At[c+"z"]]=u[2],r[At[c+"a"]]=s+h*.1}return r[At.lfz]=r[At.rfz]=1,r[At.lnx]=-1,r[At.rnx]=1,r}grab(t){let e=this.mv,n=Math.sin(t.yaw),s=Math.cos(t.yaw),r=h=>{let u=h[0]-t.x,f=h[2]-t.z;return[u*s-f*n,h[1]-t.y,u*n+f*s]},o=Math.atan2(Math.sin(e.yaw-t.yaw),Math.cos(e.yaw-t.yaw)),a=r(e.wp[0]),c=this.stand(0,0,0,o);[c[0],c[1],c[2]]=a;for(let[h,u]of[["L",e.legs[0]],["R",e.legs[1]]]){let f=r(e.wp[u.ft]);c[At[h+"x"]]=f[0],c[At[h+"y"]]=f[1],c[At[h+"z"]]=f[2]}this.from=Float32Array.from(e.lq.flat());let l=Yn(wi(e.yaw));return this.from.set(Vt(l,e.wq[0]),0),this.w0=0,c}play(t,e){this.keys=t,this.t=0,this.done=e;let n=t.length;this.tan=t.map((s,r)=>{if(!r||r===n-1)return new Array(ku.length).fill(0);let o=t[r-1],a=t[r+1],c=s.t-o.t,l=a.t-s.t;return s.p.map((h,u)=>{let f=(h-o.p[u])/c,d=(a.p[u]-h)/l;if(f*d<=0)return 0;let g=(f*l+d*c)/(c+l),x=3*Math.min(Math.abs(f),Math.abs(d));return ot(g,-x,x)})})}at(t){let e=this.keys,n=e.length;if(t>=e[n-1].t)return e[n-1].p;let s=0;for(;t>e[s+1].t;)s++;let r=e[s],o=e[s+1],a=o.t-r.t,c=(t-r.t)/a,l=c*c,h=l*c,u=this.tan[s],f=this.tan[s+1];return r.p.map((d,g)=>d*(2*h-3*l+1)+u[g]*a*(h-2*l+c)+o.p[g]*(3*l-2*h)+f[g]*a*(h-l))}update(t,e=1){if(!this.keys)return;this.t+=t*e;let n=this.at(this.t);if(this.solve(n,t),this.t>=this.keys[this.keys.length-1].t&&this.done){let s=this.done;this.done=null,s()}return n}fk(t,e,n){for(let s=0;s<this.n;s++){let r=this.par[s],o=s*4,a=[this.q[o],this.q[o+1],this.q[o+2],this.q[o+3]],c;if(r<0)c=Vt(e,a),this.wp[s]=t.slice();else{c=Vt(this.wq[r],a);let h=fe(this.wq[r],this.off[s]);this.wp[s]=Jn(this.wp[r],h)}let l=n[s];l&&(c=Vt(Vt(e,Vt(l,Yn(e))),c)),this.wq[s]=c}}solve(t,e=1/60){let n=d=>t[At[d]];if(this.pose=t,this.w0=Math.min(1,this.w0+e/.45),this.q=this.base,this.w0<1){let d=this.mix||(this.mix=new Float32Array(this.n*4)),g=pn(this.w0);for(let x=0;x<this.n;x++)wr(d,x*4,this.from,x*4,this.base,x*4,g);this.q=d}let s=this.ix,r={},o=(d,g,x)=>{if(Math.abs(x)<1e-5)return;let m=s[d],p=Ei(g,x);r[m]=r[m]?Vt(p,r[m]):p},a=n("bend"),c=n("side"),l=n("twist"),h=Math.sin(this.br=(this.br||0)+e*1.6)*.012;for(let[d,g]of[["Spine1",.42],["Spine2",.58]])o(d,zu,l*g),o(d,na,-c*g),o(d,ea,a*g-(d==="Spine2"?h:0));o("Neck",ea,n("hp")*.45-a*.35),o("Head",ea,n("hp")*.55-a*.3+h*.5),o("Neck",zu,n("hy")*.4-l*.3),o("Head",zu,n("hy")*.6-l*.4),o("Neck",na,c*.4),o("Head",na,c*.4);let u=Vt(wi(n("yaw")),Vt(Ei(ea,n("pitch")),Ei(na,-n("roll"))));this.fk(t.slice(0,3),u,r);for(let[d,g,x]of[["L",this.legs[0],"LFoot"],["R",this.legs[1],"RFoot"]]){let m=Vt(Vt(wi(n(d+"a")),Ei(ea,n(d+"p"))),this.rest[x]);this.limb(g.th,g.ca,g.ft,g.l1,g.l2,[n(d+"x"),n(d+"y"),n(d+"z")],Jn(fe(u,[d==="L"?.16:-.16,.25,1]),fe(wi(n(d+"a")),[0,0,.6]))),this.wq[g.ft]=m,this.wq[g.to]=Vt(m,Vt(this.toe[d+"Toe0"],Ei(na,0))),this.wp[g.to]=Jn(this.wp[g.ft],fe(m,this.off[g.to]))}let f=wi(-n("door"));this.arms.forEach((d,g)=>{let x=g?"r":"l",m=ot(n(x+"w"),0,1);if(m<.003)return;let p=ot(n(x+"d"),0,1),y=[n(x+"x"),n(x+"y"),n(x+"z")],v=[n(x+"fx"),n(x+"fy"),n(x+"fz")],_=[n(x+"nx"),n(x+"ny"),n(x+"nz")],M=Jn(fe(f,Ir(y,Bs)),Bs),T=fe(f,v),R=fe(f,_),P=y.map((X,U)=>xn(X,M[U],p)),w=sa(v.map((X,U)=>xn(X,T[U],p))),b=sa(_.map((X,U)=>xn(X,R[U],p))),A=Jn(Jn(P,w,-.088),b,-.026),I=this.wp[d.ha].slice(),N=this.wq[d.ha],B=this.wp[d.up],V=I.map((X,U)=>xn(X,A[U],m));this.limb(d.up,d.fo,d.ha,d.l1,d.l2,V,fe(u,[d.side*.55,-1,-.35]));let k=[0,0,0,1];wr(k,0,this.wq[d.ha],0,Oy(w,b),0,pn(m)),this.wq[d.ha]=k});for(let d=0;d<this.n;d++)this.lq[d]=this.par[d]<0?this.wq[d]:Vt(Yn(this.wq[this.par[d]]),this.wq[d]);this.yaw=n("yaw"),this.grip=n("grip"),this.x=t[0],this.z=t[2]}limb(t,e,n,s,r,o,a){let c=this.wp[t],l=this.wp[e],h=this.wp[n],u=Ir(o,c),f=Math.hypot(...u),d=(s+r)*.995;this.miss=Math.max(this.miss||0,f-d),f>d&&(u=u.map(T=>T*d/f),f=d);let g=u.map(T=>T/f),x=sa(Jn(a,g,-$p(a,g))),m=(s*s-r*r+f*f)/(2*f),p=Math.sqrt(Math.max(0,s*s-m*m)),y=Jn(Jn(c,g,m),x,p),v=Jn(c,u),_=Qi(Ir(l,c),Ir(y,c)),M=Qi(fe(_,Ir(h,l)),Ir(v,y));this.wq[t]=Vt(_,this.wq[t]),this.wq[e]=Vt(M,Vt(_,this.wq[e])),this.wq[n]=Vt(M,Vt(_,this.wq[n])),this.wp[e]=y,this.wp[n]=v}},Jp=i=>{let t=Math.sin(i),e=Math.cos(i),n=gn.r,s=e*n;return[gn.c[0]-t*n,gn.c[1]+s*Math.cos(gn.tilt),gn.c[2]+s*Math.sin(gn.tilt)]},Ic=.712;function Pc(i,t){let e=ot(t.steer*8.2,-1.05,1.05),n=Jp(-1.42-e),s=Jp(1.42-e),r=ot(t.ay*-.012,-.1,.1),o=ot(-t.ax*.009,-.05,.06),a=Math.max(t.gas,t.brake),c=t.t||0;return Kp(i.stand(0,0,0,0),{px:.45,py:.985,pz:.235,yaw:0,pitch:-.3,roll:0,bend:.1+o,side:r*.5,twist:0,hy:ot(t.steer*.9,-.5,.5)+Math.sin(c*.37)*.05,hp:.13+o*.4,Lx:.6,Ly:Ic+.03,Lz:.9,La:.12,Lp:-.28,Rx:.37-0+(t.brake>.05?.05:0),Ry:Ic+.035,Rz:.885+a*.02,Ra:-.04,Rp:-.42+a*.2,lx:n[0],ly:n[1],lz:n[2],lw:1,lfx:-.1,lfy:.45,lfz:.9,lnx:-.75,lny:-.1,lnz:.3,rx:s[0],ry:s[1],rz:s[2],rw:1,rfx:.1,rfy:.45,rfz:.9,rnx:.75,rny:-.1,rnz:.3,grip:2})}var ia=1.12;function Hu(i,t,e){let n={lfx:-.5,lfy:.1,lfz:.6,lnx:-.7,lny:0,lnz:-.6},s=i.stand(1.52,e,-.2,-.75),r=i.stand(1.5,e,-.16,-.45),o=Math.hypot(t[0]-s[0],t[2]-s[2]),a=Math.max(.45,o/1.1),c=[{t:0,p:t}];if(o>.12){let p=t.map((_,M)=>(_+s[M])/2);p[At.Lx]=xn(t[At.Lx],s[At.Lx],.92),p[At.Lz]=xn(t[At.Lz],s[At.Lz],.92),p[At.Ly]=s[At.Ly]+.03,p[At.Rx]=xn(t[At.Rx],s[At.Rx],.08),p[At.Rz]=xn(t[At.Rz],s[At.Rz],.08);let y=t.map((_,M)=>xn(_,s[M],.3));y[At.Lx]=xn(t[At.Lx],s[At.Lx],.5),y[At.Lz]=xn(t[At.Lz],s[At.Lz],.5),y[At.Ly]=s[At.Ly]+.09,y[At.Rx]=t[At.Rx],y[At.Ry]=t[At.Ry],y[At.Rz]=t[At.Rz],c.push({t:a*.28,p:y},{t:a*.55,p});let v=s.slice();v[At.Ry]+=.09,v[At.Rx]=xn(p[At.Rx],s[At.Rx],.6),v[At.Rz]=xn(p[At.Rz],s[At.Rz],.6);for(let _ of["px","py","pz","yaw"])v[At[_]]=xn(p[At[_]],s[At[_]],.6);c.push({t:a*.8,p:v})}let l={lx:1.035,ly:1.165,lz:.1,ld:1,...n},h=(p,y,v)=>c.push({t:a+p,p:Kp(y,v)});h(0,s,{...l,lw:.15,hy:-.2,hp:.3}),h(.38,s,{...l,lw:1,bend:.1,hy:-.3,hp:.35,grip:1.4}),h(.62,s,{...l,lw:1,door:.1,bend:.08,hp:.3,grip:2}),h(1.1,r,{...l,lw:1,door:.72,twist:.1,hp:.2,grip:1.6});let u={lx:.92,ly:1.24,lz:.32,ld:1,lfx:0,lfy:-.2,lfz:1,lnx:.6,lny:-.8,lnz:0},f=i.stand(1.26,e,.16,-.12),d={px:1.16,py:.955,pz:.16,yaw:-.1};h(1.55,f,{...u,lw:.9,door:ia,px:1.36,pz:.06,Lx:1.38,Lz:.1,Rx:1.18,Ry:e+.2,Rz:.12,Rp:.3,hy:-.2,hp:.2,rx:.6,ry:1.36,rz:.56,rw:.3,rfz:.9,rfy:.3,rnx:0,rny:-1,grip:1.2}),h(2,f,{...u,lw:.8,door:ia,...d,roll:.08,Lx:1.3,Lz:.16,Rx:.93,Ry:.87,Rz:.48,Rp:.15,Ra:-.1,bend:.18,side:-.06,hp:.22,rx:.6,ry:1.38,rz:.6,rw:.9,rfz:.9,rfy:.3,rnx:.4,rny:-.9,grip:1.5}),h(2.4,f,{...u,lw:.55,door:ia,px:.93,py:1.035,pz:.2,yaw:-.02,pitch:-.02,roll:.1,Lx:1.27,Ly:e+.135,Lz:.19,Lp:.28,Rx:.55,Ry:.8,Rz:.7,Rp:0,bend:.46,side:-.16,hp:.3,rx:.58,ry:1.36,rz:.66,rw:1,rfz:.9,rfy:.4,rnx:.6,rny:-.6,grip:1.8});let g=Pc(i,{steer:0,gas:0,brake:0,ax:0,ay:0}),x={rx:Ci(g,"rx"),ry:Ci(g,"ry"),rz:Ci(g,"rz"),rfx:Ci(g,"rfx"),rfy:Ci(g,"rfy"),rfz:Ci(g,"rfz"),rnx:Ci(g,"rnx"),rny:Ci(g,"rny"),rnz:Ci(g,"rnz"),rw:1};h(2.85,f,{...u,lw:.1,door:ia,px:.6,py:1.005,pz:.225,yaw:.16,pitch:-.12,Lx:1.16,Ly:.55,Lz:.38,Lp:.35,La:.15,Rx:.38,Ry:Ic+.03,Rz:.86,Rp:-.2,bend:.4,side:-.1,hp:.22,...x,grip:1.8});let m={lx:.775,ly:1.02,lz:.44,ld:1,lfx:-.1,lfy:.1,lfz:1,lnx:.9,lny:-.3,lnz:0};return h(3.25,g,{...m,lw:.15,door:ia-.05,px:.47,pitch:-.22,yaw:.05,Lx:.88,Ly:.86,Lz:.62,Lp:.1,bend:.22,side:.05,hy:.5,grip:1.6}),h(3.62,g,{...m,lw:.7,door:.8,Lx:.64,Ly:Ic+.06,Lz:.84,Lp:-.1,side:.16,twist:.16,hy:.5,hp:.2,grip:1.6}),h(4.05,g,{...m,lw:1,door:.16,side:.06,twist:.06,hy:.3,grip:2}),h(4.28,g,{...m,lw:1,door:0,hy:.1}),h(4.75,g,{}),c}function Qp(i,t){let e=i.stand(1.52,t,-.2,-.75),n=Hu(i,e,t),s=n[n.length-1].t,r=Pc(i,{steer:0,gas:0,brake:0,ax:0,ay:0});return n.map(o=>({t:s-o.t,p:o.p})).reverse().filter((o,a,c)=>!a||o.t>c[a-1].t+.01)}var jp=(i,t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw),r=t-i.x,o=e-i.z;return[r*s-o*n,r*n+o*s]},ss=(i,t,e)=>{let n=Math.sin(i.yaw),s=Math.cos(i.yaw);return[i.x+t*s+e*n,i.z-t*n+e*s]},Ii=[1.52,-.2,-.75],tm=new Xe(0,0,0,"YXZ"),Lc=class{constructor(t,e){this.mover=t,this.hero=e,this.act=new Cc(t),this.mode="foot",this.ride=null,this.want=0,this.on={}}get x(){return this.mode==="foot"?this.mover.x:this.ride?this.ride.drive.x:this.act.x}get z(){return this.mode==="foot"?this.mover.z:this.ride?this.ride.drive.z:this.act.z}get y(){return this.mode==="foot"?this.mover.y:this.ride?this.ride.drive.y:this.mover.y}get yaw(){return this.mode==="foot"?this.mover.yaw:this.ride?this.ride.drive.yaw:this.mover.yaw}get speed(){return this.mode==="foot"?this.mover.speed:this.ride?Math.abs(this.ride.drive.u):0}near(t){if(this.mode!=="foot")return null;let e=null,n=3.4;for(let s of t){if(!s.ready||s.drive.kmh>2)continue;let[r,o]=jp(s.drive,this.mover.x,this.mover.z),a=Math.hypot(Math.max(0,Math.abs(r)-1),Math.max(0,Math.abs(o)-2.7));a<n&&(n=a,e=s)}return e}approach(t){this.ride2=t,this.mode="foot",this.auto={r:t,t:0,path:this.route(t)}}route(t){let[e,n]=jp(t.drive,this.mover.x,this.mover.z),s=[],r=1.62,o=3.25;if(e<1.25){let a=n>0?1:-1;Math.abs(n)<2.7&&s.push([-r,a*o]),s.push([r,a*o])}else Math.abs(n)>2.9&&e<1.5&&s.push([r,Math.sign(n)*o]);return s.push([Ii[0]+.06,Ii[1]]),s}cancel(){this.auto=null}steer(t,e){let n=this.auto;if(!n)return e;if(e.mag)return this.auto=null,e;if(n.t+=t,n.t>14||n.r.drive.kmh>3)return this.auto=null,e;let s=this.mover,r=n.r.drive,[o,a]=ss(r,...n.path[0]),c=o-s.x,l=a-s.z,h=Math.hypot(c,l);if(n.path.length>1?h<.45:h<.32)if(n.path.length>1)n.path.shift();else return this.auto=null,this.enter(n.r),{mag:0,look:e.look};return{mag:1,dir:Math.atan2(c,l),pace:n.path.length>1&&h>2?2.2:1.25,look:e.look}}frame(t){let e=t.drive;return{x:e.x,y:e.y,z:e.z,yaw:e.yaw}}enter(t){this.mode="enter",this.ride=t;let e=t.drive,n=this.frame(t),[s,r]=ss(e,Ii[0],Ii[1]),o=oe(s,r)-e.y,a=this.act.grab(n);this.act.play(Hu(this.act,a,o),()=>{this.mode="drive",t.car.setDoor(0),this.on.drive?.(t)}),this.on.enter?.(t),this.thunk=0}room(t){let[e,n]=ss(t.drive,1.6,-.1),[s,r]=Ki(e,n,.28,t.drive.body);return Math.hypot(s-e,r-n)<.22}exit(){let t=this.ride;if(this.mode!=="drive"||!t)return!1;if(t.drive.kmh>1.5)return this.stopping=!0,!0;if(this.stopping=!1,!this.room(t))return this.on.blocked?.(),!1;let e=t.drive,[n,s]=ss(e,Ii[0],Ii[1]),r=oe(n,s)-e.y;return this.mode="exit",this.on.exit?.(t),this.act.play(Qp(this.act,r),()=>{let[o,a]=ss(e,Ii[0],Ii[1]);this.root(null),this.mover.reset(o,a,We(e.yaw+Ii[2])),this.mode="foot",this.ride=null,t.car.setDoor(0),this.on.foot?.(t)}),!0}root(t,e=1){let n=this.hero.root;if(!t){n.position.set(0,0,0),n.rotation.set(0,0,0);return}let s=t.drive;n.position.set(s.x,s.y,s.z),tm.set(-s.pitch*e,s.yaw,s.roll*e),n.quaternion.setFromEuler(tm)}update(t,e,n){let s=this.hero,r=this.act;if(this.mode==="foot"){let c=this.steer(t,e),l=Math.max(1,Math.ceil(t/.021));for(let h=0;h<l&&this.mode==="foot";h++)this.mover.update(t/l,c);if(this.mode==="foot"){s.pose(this.mover,this.motion,t);return}}let o=this.ride,a=o.drive;if(this.mode==="enter"||this.mode==="exit"){let c=r.update(t);if(this.mode==="foot"){this.mover.update(t,{mag:0,look:this.mover.yaw}),s.pose(this.mover,this.motion,t);return}let l=c?c[c.length-2]:0,h=o.car.open;o.car.setDoor(Math.max(0,l)),h<.02&&l>=.02&&this.on.latch?.(1),h>.03&&l<=.03&&this.on.latch?.(0);let u=ot((1.3-c[0])/.8,0,1);this.root(o,u),this.seat=u}else{this.seat=1;let c=Math.max(0,n.gas||0),l=n.brake||0;r.solve(Pc(r,{steer:a.steer,gas:a.thr,brake:a.brk,ax:a.ax,ay:a.ay,t:this.clock=(this.clock||0)+t}),t),this.root(o),this.stopping&&a.kmh<1&&this.exit()}s.pose(r,this.motion,t)}};var ln=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-n*e)),Dc=class{constructor(t,e){Object.assign(this,{camera:t,yaw:Math.PI/2,pitch:.13,dist:e||3.7,carDist:6.6,d:3.7,idle:9,tx:0,ty:1.3,tz:0,vy:0,vp:0,drag:!1,k:0,inside:0,lookY:0,lookP:0,view:0,side:.3})}snap(t){this.tx=t.x,this.tz=t.z,this.ty=t.y+1.28,this.hit=void 0}orbit(t,e,n){let s=2.6/Math.min(700,n+260);if(this.inside){this.lookY=ot(this.lookY-t*s,-2.2,2.2),this.lookP=ot(this.lookP-e*s*.75,-.7,.6),this.idle=0;return}this.vy=-t*s,this.vp=e*s*.75,this.yaw+=this.vy,this.pitch=ot(this.pitch+this.vp,-.32,1.15),this.idle=0}zoom(t,e){e?this.carDist=ot(this.carDist*t,4.4,13):this.dist=ot(this.dist*t,1.15,7)}update(t,e,n=0){let s=this.camera,r=e.ride&&e.mode!=="foot"?e.ride.drive:null,o=e.mode==="drive";if(n&&(this.yaw+=n*t*1.9,this.idle=0),this.idle+=t,this.inside=o&&this.view?1:0,e.hero.mats[1].visible=e.hero.mats[2].visible=!this.inside,this.inside){!this.drag&&this.idle>1.4&&(this.lookY=ln(this.lookY,0,3,t),this.lookP=ln(this.lookP,0,3,t));let A=e.hero.root,I=A.quaternion.toArray(),N=[.45+ot(-r.ay*.003,-.03,.03),1.545,.19-ot(r.ax*.003,-.02,.03)],B=fe(I,N),V=this.lookY+ot(r.steer*.5,-.25,.25),k=this.lookP-.07,X=fe(I,[Math.sin(V)*Math.cos(k),Math.sin(k),Math.cos(V)*Math.cos(k)]),U=fe(I,[0,1,0]);s.up.set(U[0]*.7,1,U[2]*.7).normalize(),s.position.set(A.position.x+B[0],A.position.y+B[1],A.position.z+B[2]),s.lookAt(s.position.x+X[0],s.position.y+X[1],s.position.z+X[2]),this.fov(s.aspect<1?74:60,t,1),this.yaw=r.yaw,this.pitch=.16,this.hit=void 0,this.tx=r.x,this.tz=r.z,this.ty=r.y+1.35;return}s.up.set(0,1,0);let a=this.k=ln(this.k,o?1:0,o?1.6:2.4,t),c=r?Math.abs(r.u):e.speed;if(this.drag||(this.vy*=Math.exp(-t*9),this.idle>0&&this.idle<.6&&(this.yaw+=this.vy*t*14)),!this.drag&&this.idle>(o?.9:1.6)){if(o){let A=r.u<-1.2?Math.PI:0,I=We(r.yaw+A+ot(Math.atan2(r.v,Math.max(3,c)),-.4,.4)-this.yaw);this.yaw+=I*(1-Math.exp(-t*ot(c*.35,.25,3.6))),this.pitch=ln(this.pitch,.15,.9*ot(c/4,0,1),t)}else if(e.mode==="foot"&&e.mover.mode==="move"){let A=We(e.mover.yaw-this.yaw);Math.abs(A)<2.2&&(this.yaw+=A*(1-Math.exp(-t*.9*ot(e.mover.speed/3,.3,1.2))))}}r&&!o&&!this.drag&&this.idle>.8&&(this.yaw+=We(r.yaw-.95-this.yaw)*(1-Math.exp(-t*1.9)),this.pitch=ln(this.pitch,.13,1.5,t));let l,h,u;if(o){let A=Math.sin(r.yaw),I=Math.cos(r.yaw);l=r.x+A*.1,h=r.z+I*.1,u=r.y+1.42}else if(r){let A=e.act.pose,I=Math.sin(r.yaw),N=Math.cos(r.yaw),B=A?A[0]:1.4,V=A?A[2]:0;l=r.x+B*N+V*I,h=r.z-B*I+V*N,u=r.y+1.25}else e.mode==="sit"?(l=e.sx,h=e.sz,u=e.sy+1.05):(l=e.mover.x,h=e.mover.z,u=e.mover.y+1.28);if(o){let A=30-18*(1-a);this.tx=ln(this.tx,l,A,t),this.tz=ln(this.tz,h,A,t),this.ty=ln(this.ty,u,8,t)}else this.tx=ln(this.tx,l,14,t),this.tz=ln(this.tz,h,14,t),this.ty=ln(this.ty,u,6,t);let f=this.dist*(1-a)+this.carDist*a,d=ot((f-1.15)/2,0,1),g=f+(o?ot(c*.045,0,1.8):ot(c-2.8,0,3)*.16)+(r&&!o?.7:0);this.d=ln(this.d,g,5,t);let x=Math.sin(this.yaw),m=Math.cos(this.yaw),p=Math.cos(this.pitch),y=Math.sin(this.pitch),v=this.side*d*(1-a),_=this.tx-m*v,M=this.tz+x*v,T=this.ty+(1-d)*.25,R=this.d,P=Math.ceil(this.d/.3);for(let A=1;A<=P;A++){let I=this.d*A/P;if(Mp(_-x*p*I,T+y*I,M-m*p*I)){R=Math.max(.7,this.d*(A-1)/P);break}}this.hit=this.hit===void 0?R:R<this.hit?ln(this.hit,R,18,t):ln(this.hit,R,4,t),R=Math.min(this.hit,this.d);let w=_-x*p*R,b=M-m*p*R;s.position.set(w,Math.max(T+y*R,oe(w,b)+.14),b),s.lookAt(_,T,M),this.fov((s.aspect<1?54:44)+a*(8+ot(c*.22,0,9)),t)}fov(t,e,n){let s=this.camera;s.fov=n?t:ln(s.fov,t,5,e),s.updateProjectionMatrix()}};var se,ri,Vu=!0,Uc,Se={},$e={get on(){return Vu},set on(i){Vu=i,ri&&ri.gain.setTargetAtTime(i?.8:0,se.currentTime,.05)},start(){if(se){se.state==="suspended"&&se.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{se=new i}catch{return}ri=se.createGain(),ri.gain.value=Vu?.8:0;let t=se.createDynamicsCompressor();ri.connect(t).connect(se.destination),Uc=se.createBuffer(1,se.sampleRate*2,se.sampleRate);let e=Uc.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let n=(o,a,c)=>{let l=se.createBufferSource();l.buffer=Uc,l.loop=!0;let h=se.createBiquadFilter();h.type=o,h.frequency.value=a,h.Q.value=c;let u=se.createGain();return u.gain.value=0,l.connect(h).connect(u).connect(ri),l.start(),{b:h,g:u}},s=se.createBiquadFilter();s.type="lowpass",s.frequency.value=300;let r=se.createGain();r.gain.value=0,s.connect(r).connect(ri),Se.osc=[1,.5,1.503,2.01].map((o,a)=>{let c=se.createOscillator();c.type=a===1?"triangle":"sawtooth";let l=se.createGain();return l.gain.value=[.34,.55,.13,.08][a],c.connect(l).connect(s),c.start(),{o:c,k:o}}),Se.lp=s,Se.eng=r,Se.road=n("bandpass",420,.5),Se.wind=n("bandpass",900,.6),Se.skid=n("bandpass",1500,5),Se.sea=n("lowpass",520,.3),Se.rain=n("highpass",2600,.3),Se.city=n("bandpass",180,.8)},update(i){if(!se)return;let t=se.currentTime,e=(s,r,o=.06)=>s.setTargetAtTime(r,t,o),n=i.rpm/60*4/2;for(let{o:s,k:r}of Se.osc)e(s.frequency,Math.max(20,n*r),.03);e(Se.lp.frequency,170+i.rpm*.16+i.thr*900-(i.cabin?200:0)*i.thr,.05),e(Se.eng.gain,i.car?.05+.13*i.thr+i.rpm/6e3*.05:0,.08),e(Se.road.g.gain,i.car?Math.min(.16,i.v*.0055):0),e(Se.road.b.frequency,260+i.v*9),e(Se.wind.g.gain,i.car?Math.min(.1,i.v*i.v*9e-5):0),e(Se.skid.g.gain,i.car?i.skid*.22:0,.04),this.w=(this.w||0)+.016,e(Se.sea.g.gain,(i.sea||0)*(.05+.035*Math.sin(this.w*.62))*(i.cabin?.25:1),.3),e(Se.rain.g.gain,(i.rain||0)*(i.inside||i.cabin?.035:.09),.3),e(Se.city.g.gain,(i.city||0)*.05,.4)},burst(i,t,e,n,s="lowpass"){if(!se)return;let r=se.createBufferSource(),o=se.createBiquadFilter(),a=se.createGain(),c=se.currentTime;r.buffer=Uc,o.type=s,o.frequency.value=i,o.Q.value=t,a.gain.setValueAtTime(n,c),a.gain.exponentialRampToValueAtTime(8e-4,c+e),r.connect(o).connect(a).connect(ri),r.start(c,Math.random()),r.stop(c+e)},tone(i,t,e,n="sine",s=0){if(!se)return;let r=se.createOscillator(),o=se.createGain(),a=se.currentTime+s;r.type=n,r.frequency.value=i,o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(e,a+.012),o.gain.exponentialRampToValueAtTime(8e-4,a+t),r.connect(o).connect(ri),r.start(a),r.stop(a+t)},door(i){this.burst(i?1400:260,1,i?.07:.22,i?.25:.8),i||this.burst(1900,2,.05,.2)},step(i){this.burst(700+Math.random()*300,1,.07,.05*i)},crash(i){this.burst(420,.7,.35,Math.min(1,i*.12)),this.burst(2600,1,.25,Math.min(.5,i*.05),"bandpass")},chime(){this.tone(660,.16,.1),this.tone(990,.28,.1,"sine",.11)},tick(){this.burst(2500,4,.03,.12,"bandpass")},horn(i){se&&(i&&!Se.horn?Se.horn=[392,494].map(t=>{let e=se.createOscillator(),n=se.createGain();return e.type="square",e.frequency.value=t,n.gain.value=.045,e.connect(n).connect(ri),e.start(),{o:e,g:n}}):!i&&Se.horn&&(Se.horn.forEach(({o:t})=>t.stop()),Se.horn=null))}};var ae=i=>document.getElementById(i),zs=new URLSearchParams(location.search),om=matchMedia("(pointer:coarse)").matches||zs.has("touch"),Vc=document.documentElement,Gc={get:i=>{try{return localStorage.getItem("afterdark:p1:"+i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem("afterdark:p1:"+i,t)}catch{}}},Ur=zs.get("q")?+(zs.get("q")!=="low"):om||(navigator.hardwareConcurrency||8)<5?0:1;om&&Vc.classList.add("touch");var oi=ae("view"),An=new uc({canvas:oi,antialias:!0,powerPreference:"high-performance"});An.toneMapping=Sl;An.toneMappingExposure=.92;An.shadowMap.enabled=!0;An.shadowMap.type=Ur?pl:Oo;var Kn=new xs,Pi=new Ge(44,1,.08,2600),nn=new Dc(Pi,+Gc.get("zoom")),Lr=Math.min(devicePixelRatio||1,Ur?2:1.6),oa=0,Dr=0,Yu=()=>{oa=innerWidth,Dr=innerHeight,An.setPixelRatio(Lr),An.setSize(oa,Dr,!1),Pi.aspect=oa/Dr,Pi.updateProjectionMatrix()};addEventListener("resize",Yu);Yu();var la=new Set,Re={sx:0,sy:0,sprint:!1,gas:0,brake:0},Wc=Gc.get("pace")==="walk",em=!1,Bt,Bc=0,am=1,Fr=(i,t)=>ae(i).setAttribute("aria-pressed",t),qc=i=>{Wc=i,Gc.set("pace",i?"walk":"jog"),Fr("b-walk",i),Fr("b-jog",!i)};qc(Wc);ae("b-walk").onclick=()=>qc(!0);ae("b-jog").onclick=()=>qc(!1);var Zu=i=>{Re.sprint=i,Fr("b-sprint",i)},lm=()=>{nn.view^=1,Fr("b-view",!!nn.view)},cm=()=>{$e.on=!$e.on,Fr("b-sound",$e.on)},hm=()=>{am=0,Bc=Bc?0:1,Fr("b-lights",!!Bc),$e.tick()},By={KeyC:()=>qc(!Wc),KeyR:()=>Xc(),KeyF:()=>Qu(),KeyE:()=>Ku(),KeyV:()=>Bt.mode==="drive"&&lm(),KeyL:()=>Bt.mode==="drive"&&hm(),KeyM:cm,KeyH:()=>Bt.mode==="drive"&&$e.horn(1)};addEventListener("keydown",i=>{if(i.metaKey||i.ctrlKey||i.altKey)return;let t=i.target.closest?.("button,a");/^(Arrow|Space)/.test(i.code)&&!t&&i.preventDefault(),!i.repeat&&($e.start(),!(i.code==="Space"&&t)&&(la.add(i.code),Bt&&By[i.code]?.()))});addEventListener("keyup",i=>{la.delete(i.code),i.code==="KeyH"&&$e.horn(0)});var Ju=()=>{la.clear(),Re.sx=Re.sy=Re.gas=Re.brake=0,Nr=null,Li.clear(),Zu(!1),$u(0,0),$e.horn(0)};addEventListener("blur",()=>Ju());document.addEventListener("visibilitychange",()=>document.hidden&&Ju());var Li=new Map,zc=0,Nr=null,aa=[0,0],$u=(i,t)=>{ae("nub").style.transform=`translate(${i}px,${t}px)`},um=i=>{let t=Bt?.mode==="drive";nn.zoom(i,t),t||Gc.set("zoom",nn.dist.toFixed(2))};oi.addEventListener("pointerdown",i=>{if($e.start(),oi.setPointerCapture(i.pointerId),i.pointerType==="touch"&&Nr===null&&i.clientX<oa*.45&&i.clientY>Dr*.35){Nr=i.pointerId,aa=[i.clientX,i.clientY];let t=ae("stick");t.style.left=aa[0]+"px",t.style.top=aa[1]+"px",t.classList.add("on");return}Li.set(i.pointerId,[i.clientX,i.clientY]),oi.classList.add("drag")});oi.addEventListener("pointermove",i=>{if(i.pointerId===Nr){let s=i.clientX-aa[0],r=i.clientY-aa[1],o=Math.hypot(s,r),a=52;o>a&&(s*=a/o,r*=a/o),$u(s,r),Re.sx=s/a,Re.sy=-r/a;return}let t=Li.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,Li.size>1){let[s,r]=[...Li.values()],o=Math.hypot(s[0]-r[0],s[1]-r[1]);zc&&um(zc/o),zc=o}else nn.orbit(e,n,Dr)});var fm=i=>{i.pointerId===Nr&&(Nr=null,Re.sx=Re.sy=0,$u(0,0),ae("stick").classList.remove("on"),ae("stick").style.left=ae("stick").style.top=""),Li.delete(i.pointerId),Li.size<2&&(zc=0),Li.size||oi.classList.remove("drag")};oi.addEventListener("pointerup",fm);oi.addEventListener("pointercancel",fm);oi.addEventListener("wheel",i=>{i.preventDefault(),um(Math.exp(ot(i.deltaY,-120,120)*.0012))},{passive:!1});oi.addEventListener("contextmenu",i=>i.preventDefault());var ca=(i,t)=>{ae(i).addEventListener("pointerdown",e=>{e.preventDefault(),$e.start(),t()}),ae(i).addEventListener("keydown",e=>{(e.code==="Enter"||e.code==="Space")&&(e.preventDefault(),t())})};ca("b-sprint",()=>Zu(!Re.sprint));ca("b-act",()=>Ku());ca("b-view",lm);ca("b-lights",hm);ca("b-sound",cm);for(let[i,t]of[["b-gas","gas"],["b-brake","brake"]]){let e=ae(i),n=s=>r=>{r.preventDefault(),Re[t]=s,e.classList.toggle("on",!!s)};e.addEventListener("pointerdown",s=>{$e.start(),e.setPointerCapture(s.pointerId),n(1)(s)});for(let s of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(s,n(0))}var Nn=(...i)=>i.some(t=>la.has(t))?1:0;function zy(){let i=Nn("KeyD","ArrowRight")-Nn("KeyA","ArrowLeft")+Re.sx,t=Nn("KeyW","ArrowUp")-Nn("KeyS","ArrowDown")+Re.sy,e=Math.hypot(i,t);if(e<.16)return Re.sprint&&!Re.sx&&!Re.sy&&Zu(!1),{mag:0,look:nn.yaw};let n=Math.min(1,e),s=Re.sprint||Nn("ShiftLeft","ShiftRight")?_c.sprint:Wc||n<.62?_c.walk*ot(n*1.7,.62,1):_c.jog;return{mag:n,dir:We(nn.yaw-Math.atan2(i,t)),pace:s,look:nn.yaw}}var ky=()=>({steer:ot(Nn("KeyA","ArrowLeft")-Nn("KeyD","ArrowRight")-Math.sign(Re.sx)*Math.abs(Re.sx)**1.4,-1,1),gas:Math.max(Nn("KeyW","ArrowUp"),Re.gas),brake:Math.max(Nn("KeyS","ArrowDown"),Re.brake),hand:Nn("Space")}),rs,os,Gu,$n,kc,dm=0,Wu=0,pm=zs.has("step"),Di=[],On={control:0,sharp:0,kb:0,fps:0},nm=[-14,15.9,Math.PI/2],mm=()=>performance.getEntriesByType("resource").concat(performance.getEntriesByType("navigation")).reduce((i,t)=>i+(t.encodedBodySize||0),0)/1024,Xc=()=>{Bt.act.done=null,Bt.root(null),Bt.mode="foot",Bt.ride=Bt.auto=null,os.reset(...nm);for(let i of Di)i.home&&(i.drive.reset(...i.home),i.car.setDoor(0));nn.yaw=nm[2],nn.pitch=.13,nn.snap(Bt),ra()},Pr=new Lo(16773336,0,60,.52,.7,1.1);Kn.add(Pr,Pr.target);function Hy(){let i=new Ac(Bu),t=new Rc(Ur),e=[-9,13.32,Math.PI/2],n={ready:!1,drive:i,car:t,home:e,slab:kc.slab(Kn,2.5,5.7)};return i.reset(...e),Kn.add(t.root),Eu.add(i.body),Di.push(n),n}async function Vy(){let i=[mp(),Ps("assets/motion.bin"),gp()];$n=new vc(Kn,An,Ur),qp($n);let[t,e,n]=await Promise.all(i);Gu=bp(e),rs=new dc(t,n),os=new xc(Gu,rs.rig),Kn.add(rs.root),kc=new Mc(Kn),Bt=new Lc(os,rs),Bt.motion=Gu,Bt.on={latch:s=>$e.door(s),enter:ra,drive:ra,exit:ra,foot:ra,blocked:()=>Wy("There is something right beside the door. Move the car a little.")},Hy(),Xc(),Hc(1/60),An.render(Kn,Pi),On.control=performance.now(),performance.mark("p1-control"),On.kb=mm(),Vc.classList.add("ready"),pm||requestAnimationFrame(gm),Gy().catch(s=>console.error(s))}var Fc=()=>new Promise(i=>setTimeout(i,pm?0:40));async function Gy(){let i=Di[0];await i.car.far(),i.ready=!0;for(let t of Yp($n,Ur))await Fc();await rs.folds(),await Fc(),rs.round(),await Fc(),zs.has("light")||(await i.car.near(),await Fc(),await rs.sharp(Ur?8:4)),On.sharp=performance.now(),performance.mark("p1-detail"),On.kbAll=mm(),Zy.detail=!0,ju()}var im="",Xu=0,Wy=i=>{ae("say").textContent=i,ae("say").classList.add("on"),Xu=3.2};function qy(){return Bt.mode==="drive"?Bt.stopping?"":"Get out":Bt.mode!=="foot"||Bt.auto?"":Bt.near(Di)?"Get in":""}function Ku(){if(Bt.mode==="drive"){Bt.exit();return}if(Bt.mode!=="foot")return;let i=Bt.near(Di);i&&(Bt.auto?Bt.cancel():Bt.approach(i))}function ra(){let i=Bt.mode;Vc.classList.toggle("drive",i==="drive"),Ju()}var sm=0,rm=[0,0];function Hc(i,t=zy(),e=ky()){let n=Bt.mode==="drive";for(let a of Di){let c=a===Bt.ride&&n;a.drive.update(i,c?Bt.stopping?{steer:e.steer,gas:0,brake:.7,hand:0,still:1}:e:{steer:0,gas:0,brake:0,hand:1,still:1}),a.drive.lights=c||a===Bt.ride?am?+($n.lit>.35):Bc:0}(t.mag||e.gas)&&!em&&(em=!0,Vc.classList.add("moved")),Bt.update(i,t,e);for(let a of Di){a.car.update(a.drive);let c=a.drive;a.slab.position.set(c.x,oe(c.x,c.z)+.006,c.z),a.slab.rotation.y=c.yaw,a===Bt.ride&&a.car.instruments({kmh:c.kmh,gear:Bt.mode==="drive"?c.gear<0?"R":"D":"P",clock:Xy()})}nn.drag=Li.size>0,nn.update(i,Bt,Nn("KeyQ","Comma")-Nn("Period"));let s=Bt.mode==="foot";kc.show(s);for(let a of Di)a.car.mats[2].opacity=a===Bt.ride&&nn.inside?.1:.4;s&&kc.update(os),$n.shadowSize(n?15:7.5);let r={x:Bt.x,y:Bt.y,z:Bt.z};$n.indoors=Ai.some(a=>r.x>a.x0-.2&&r.x<a.x1+.2&&r.z>a.z0-.3&&r.z<a.z1),Xp($n,i,[r]),$n.update(i,r,Pi.position),Yy(i,n,e);let o=qy();if(o!==im&&(im=o,ae("b-act").hidden=!o,ae("b-act").firstChild.textContent=o),Xu>0&&(Xu-=i)<=0&&ae("say").classList.remove("on"),n){let a=String(Math.round(Bt.ride.drive.kmh));ae("v").textContent!==a&&(ae("v").textContent=a)}}var Xy=()=>{let i=$n.hour,t=Math.floor(i%1*60);return`${Math.floor(i)}:${String(t).padStart(2,"0")}`};function Yy(i,t){let e=Bt.ride,n=e?.drive;if(n){let[s,r]=ss(n,0,2.6),[o,a]=ss(n,0,18);Pr.position.set(s,n.y+.95,r),Pr.target.position.set(o,n.y-.2,a),Pr.intensity=n.lights?60:0,n.hit>1.2&&sm<.1&&$e.crash(n.hit),sm=n.hit}else Pr.intensity=0;Bt.mode==="foot"&&os.feet.forEach((s,r)=>{let o=+s.lock;o&&!rm[r]&&os.speed>.4&&$e.step(ot(os.speed/2.5,.4,1.6)),rm[r]=o}),$e.update({rpm:n?n.rpm:0,thr:n?n.thr:0,v:n?Math.abs(n.u):0,skid:n?ot(n.skid||0,0,1):0,car:t,cabin:t&&nn.view,sea:ot(1-(Bt.z+5)/40,0,1),rain:$n.w.rain,city:1})}var Nc=0,Oc=0,qu=0;function gm(i){requestAnimationFrame(gm);let t=Wu?(i-Wu)/1e3:1/60;Wu=i,Hc(ot(t,.001,.1)),An.render(Kn,Pi),dm++,Nc+=t,qu++,Nc>.5&&(On.fps=qu/Nc,Nc=qu=0,ju(),Oc=On.fps<45?Oc+1:0,Oc>3&&Lr>.8&&!zs.has("q")&&(Lr=Math.max(.75,Lr*.85),Oc=0,Yu()))}var Qu=()=>{let i=ae("stats");i.hidden=!i.hidden,ae("b-stats").setAttribute("aria-expanded",!i.hidden),ju()};ae("b-stats").onclick=Qu;ae("b-reset").onclick=()=>Xc();function ju(){if(ae("stats").hidden)return;let i=An.info.render;ae("s-ctl").textContent=(On.control/1e3).toFixed(2)+" s",ae("s-kb").textContent=Math.round(On.kb)+" KB",ae("s-all").textContent=On.kbAll?Math.round(On.kbAll)+" KB":"arriving",ae("s-fps").textContent=Math.round(On.fps)+" fps",ae("s-tri").textContent=Math.round(i.triangles/1e3)+"k in "+i.calls+" draws",ae("s-res").textContent=Math.round(oa*Lr)+" \xD7 "+Math.round(Dr*Lr)}zs.has("stats")&&Qu();var Zy=window.__p1={stat:On,cam:nn,camera:Pi,scene:Kn,renderer:An,keys:la,inp:Re,rides:Di,audio:$e,action:Ku,spawn:Xc,step:(i,t,e)=>{Hc(i,t,e),An.render(Kn,Pi)},draw:()=>An.render(Kn,Pi),sim:(i,t,e)=>{for(let n=0;n<i;n++)Hc(1/60,t,e)},get player(){return Bt},get world(){return $n},get mover(){return os},get hero(){return rs},get frames(){return dm},collide:Ki,detail:!1};Vy().catch(i=>{console.error(i),ae("fail").hidden=!1});
