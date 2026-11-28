(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ld="modulepreload",cd=function(n,e){return new URL(n,e).href},fc={},Ro=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(f){return Promise.all(f.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=o(t.map(f=>{if(f=cd(f,i),f in fc)return;fc[f]=!0;const h=f.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(i)for(let u=a.length-1;u>=0;u--){const v=a[u];if(v.href===f&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":ld,h||(p.as="script"),p.crossOrigin="",p.href=f,c&&p.setAttribute("nonce",c),document.head.appendChild(p),h)return new Promise((u,v)=>{p.addEventListener("load",u),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};const ql="187",ud=0,dc=1,fd=2,Cr=1,dd=2,Er=3,Es=0,Ln=1,zi=2,Qs=0,Pr=1,hc=2,pc=3,mc=4,hd=5,Ys=100,pd=101,md=102,gd=103,xd=104,vd=200,_d=201,yd=202,Md=203,nf=204,sf=205,bd=206,Sd=207,wd=208,Ed=209,Td=210,Ad=211,Rd=212,Cd=213,Pd=214,$a=0,Ya=1,Ka=2,zr=3,Ja=4,Za=5,ja=6,Qa=7,$l=0,Ld=1,Id=2,Ei=0,rf=1,of=2,af=3,lf=4,cf=5,uf=6,ff=7,df=300,tr=301,Fr=302,sa=303,ra=304,kr=1e3,Bi=1001,el=1002,xn=1003,Dd=1004,qr=1005,Fn=1006,oa=1007,Hi=1008,zn=1009,hf=1010,pf=1011,Or=1012,Yl=1013,di=1014,Wn=1015,hi=1016,Kl=1017,Jl=1018,nr=1020,mf=35902,gf=35899,xf=1021,vf=1022,Zn=1023,as=1026,rs=1027,Zl=1028,Qo=1029,Ts=1030,jl=1031,Ql=1033,Co=33776,Po=33777,Lo=33778,Io=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37488,cl=37489,Ho=37490,ul=37491,fl=37808,dl=37809,hl=37810,pl=37811,ml=37812,gl=37813,xl=37814,vl=37815,_l=37816,yl=37817,Ml=37818,bl=37819,Sl=37820,wl=37821,El=36492,Tl=36494,Al=36495,Rl=36283,Cl=36284,Go=36285,Pl=36286,Nd=3200,Vo=0,Ud=1,Fi="",Un="srgb",Wo="srgb-linear",Xo="linear",Wt="srgb",aa=7680,zd=519,Fd=512,kd=513,Od=514,_f=515,Bd=516,Hd=517,yf=518,Mf=519,Gd=35044,gc="300 es",ci=2e3,Br=2001;function Vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wd(){const n=qo("canvas");return n.style.display="block",n}const xc={};function vc(...n){const e="THREE."+n.shift();console.log(e,...n)}function bf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xt(...n){n=bf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ot(...n){n=bf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Do(...n){const e=n.join(" ");e in xc||(xc[e]=!0,xt(...n))}function Xd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const qd={[$a]:$a,[Ka]:ja,[Ja]:Ja,[zr]:Za,[Ya]:Ya,[ja]:Ka,[Qa]:Qa,[Za]:zr};class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],la=Math.PI/180,$o=180/Math.PI;function Gr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function $d(n,e){return(n%e+e)%e}function ca(n,e,t){return(1-t)*n+t*e}function Yd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ec(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kd(n,e){if(e.constructor===Float32Array)return n;const t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jd(n,e){if(e.constructor===Float32Array)return n;const t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class ft{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let c=i[s+0],o=i[s+1],f=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],u=r[a+2],v=r[a+3];if(h!==v||c!==d||o!==p||f!==u){let g=c*d+o*p+f*u+h*v;g<0&&(d=-d,p=-p,u=-u,v=-v,g=-g);let m=1-l;if(g<.9995){const M=Math.acos(g),A=Math.sin(M);m=Math.sin(m*M)/A,l=Math.sin(l*M)/A,c=c*m+d*l,o=o*m+p*l,f=f*m+u*l,h=h*m+v*l}else{c=c*m+d*l,o=o*m+p*l,f=f*m+u*l,h=h*m+v*l;const M=1/Math.sqrt(c*c+o*o+f*f+h*h);c*=M,o*=M,f*=M,h*=M}}e[t]=c,e[t+1]=o,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){const l=i[s],c=i[s+1],o=i[s+2],f=i[s+3],h=r[a],d=r[a+1],p=r[a+2],u=r[a+3];return e[t]=l*u+f*h+c*p-o*d,e[t+1]=c*u+f*d+o*h-l*p,e[t+2]=o*u+f*p+l*d-c*h,e[t+3]=f*u-l*h-c*d-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(i/2),f=l(s/2),h=l(r/2),d=c(i/2),p=c(s/2),u=c(r/2);switch(a){case"XYZ":this._x=d*f*h+o*p*u,this._y=o*p*h-d*f*u,this._z=o*f*u+d*p*h,this._w=o*f*h-d*p*u;break;case"YXZ":this._x=d*f*h+o*p*u,this._y=o*p*h-d*f*u,this._z=o*f*u-d*p*h,this._w=o*f*h+d*p*u;break;case"ZXY":this._x=d*f*h-o*p*u,this._y=o*p*h+d*f*u,this._z=o*f*u+d*p*h,this._w=o*f*h-d*p*u;break;case"ZYX":this._x=d*f*h-o*p*u,this._y=o*p*h+d*f*u,this._z=o*f*u-d*p*h,this._w=o*f*h+d*p*u;break;case"YZX":this._x=d*f*h+o*p*u,this._y=o*p*h+d*f*u,this._z=o*f*u-d*p*h,this._w=o*f*h-d*p*u;break;case"XZY":this._x=d*f*h-o*p*u,this._y=o*p*h-d*f*u,this._z=o*f*u+d*p*h,this._w=o*f*h+d*p*u;break;default:xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],f=t[6],h=t[10],d=i+l+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(i>l&&i>h){const p=2*Math.sqrt(1+i-l-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>h){const p=2*Math.sqrt(1+l-i-h);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+h-i-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,f=t._w;return this._x=i*f+a*l+s*o-r*c,this._y=s*f+a*c+r*l-i*o,this._z=r*f+a*o+i*c-s*l,this._w=a*f-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){const o=Math.acos(l),f=Math.sin(o);c=Math.sin(c*o)/f,t=Math.sin(t*o)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_c.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*i),f=2*(l*t-r*s),h=2*(r*i-a*t);return this.x=t+c*o+a*h-l*f,this.y=i+c*f+l*o-r*h,this.z=s+c*h+r*f-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new le,_c=new dn;class St{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o)}set(e,t,i,s,r,a,l,c,o){const f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],f=i[4],h=i[7],d=i[2],p=i[5],u=i[8],v=s[0],g=s[3],m=s[6],M=s[1],A=s[4],y=s[7],T=s[2],R=s[5],b=s[8];return r[0]=a*v+l*M+c*T,r[3]=a*g+l*A+c*R,r[6]=a*m+l*y+c*b,r[1]=o*v+f*M+h*T,r[4]=o*g+f*A+h*R,r[7]=o*m+f*y+h*b,r[2]=d*v+p*M+u*T,r[5]=d*g+p*A+u*R,r[8]=d*m+p*y+u*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8];return t*a*f-t*l*o-i*r*f+i*l*c+s*r*o-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8],h=f*a-l*o,d=l*c-f*r,p=o*r-a*c,u=t*h+i*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/u;return e[0]=h*v,e[1]=(s*o-f*i)*v,e[2]=(l*i-s*a)*v,e[3]=d*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-l*t)*v,e[6]=p*v,e[7]=(i*c-o*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){const c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return Do("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fa.makeScale(e,t)),this}rotate(e){return Do("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return Do("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new St,yc=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){const n={enabled:!0,workingColorSpace:Wo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Wt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Wt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wo]:{primaries:e,whitePoint:i,transfer:Xo,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:Wt,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}const Lt=Zd();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ps;class jd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=qo("canvas")),Ps.width=e.width,Ps.height=e.height;const s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qd=0;class tc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(da(s[a].image)):r.push(da(s[a]))}else r=da(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function da(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xt("Texture: Unable to serialize Texture."),{})}let eh=0;const ha=new le;class Tn extends Rs{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,i=Bi,s=Bi,r=Fn,a=Hi,l=Zn,c=zn,o=Tn.DEFAULT_ANISOTROPY,f=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Gr(),this.name="",this.source=new tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){xt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=df;Tn.DEFAULT_ANISOTROPY=1;class Qt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,o=c[0],f=c[4],h=c[8],d=c[1],p=c[5],u=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-v)<.01&&Math.abs(u-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+v)<.1&&Math.abs(u+g)<.1&&Math.abs(o+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(o+1)/2,y=(p+1)/2,T=(m+1)/2,R=(f+d)/4,b=(h+v)/4,L=(u+g)/4;return A>y&&A>T?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=R/i,r=b/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=L/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=b/r,s=L/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-u)*(g-u)+(h-v)*(h-v)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(g-u)/M,this.y=(h-v)/M,this.z=(d-f)/M,this.w=Math.acos((o+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class th extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends th{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Sf extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nh extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class zt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,c,o,f,h,d,p,u,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o,f,h,d,p,u,v,g)}set(e,t,i,s,r,a,l,c,o,f,h,d,p,u,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=f,m[10]=h,m[14]=d,m[3]=p,m[7]=u,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*f,p=a*h,u=l*f,v=l*h;t[0]=c*f,t[4]=-c*h,t[8]=o,t[1]=p+u*o,t[5]=d-v*o,t[9]=-l*c,t[2]=v-d*o,t[6]=u+p*o,t[10]=a*c}else if(e.order==="YXZ"){const d=c*f,p=c*h,u=o*f,v=o*h;t[0]=d+v*l,t[4]=u*l-p,t[8]=a*o,t[1]=a*h,t[5]=a*f,t[9]=-l,t[2]=p*l-u,t[6]=v+d*l,t[10]=a*c}else if(e.order==="ZXY"){const d=c*f,p=c*h,u=o*f,v=o*h;t[0]=d-v*l,t[4]=-a*h,t[8]=u+p*l,t[1]=p+u*l,t[5]=a*f,t[9]=v-d*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const d=a*f,p=a*h,u=l*f,v=l*h;t[0]=c*f,t[4]=u*o-p,t[8]=d*o+v,t[1]=c*h,t[5]=v*o+d,t[9]=p*o-u,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,p=a*o,u=l*c,v=l*o;t[0]=c*f,t[4]=v-d*h,t[8]=u*h+p,t[1]=h,t[5]=a*f,t[9]=-l*f,t[2]=-o*f,t[6]=p*h+u,t[10]=d-v*h}else if(e.order==="XZY"){const d=a*c,p=a*o,u=l*c,v=l*o;t[0]=c*f,t[4]=-h,t[8]=o*f,t[1]=d*h+v,t[5]=a*f,t[9]=p*h-u,t[2]=u*h-p,t[6]=l*f,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ih,e,sh)}lookAt(e,t,i){const s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Yi.crossVectors(i,On),Yi.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Yi.crossVectors(i,On)),Yi.normalize(),$r.crossVectors(On,Yi),s[0]=Yi.x,s[4]=$r.x,s[8]=On.x,s[1]=Yi.y,s[5]=$r.y,s[9]=On.y,s[2]=Yi.z,s[6]=$r.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],f=i[1],h=i[5],d=i[9],p=i[13],u=i[2],v=i[6],g=i[10],m=i[14],M=i[3],A=i[7],y=i[11],T=i[15],R=s[0],b=s[4],L=s[8],O=s[12],z=s[1],V=s[5],H=s[9],Q=s[13],G=s[2],j=s[6],de=s[10],te=s[14],Ce=s[3],ae=s[7],Me=s[11],ge=s[15];return r[0]=a*R+l*z+c*G+o*Ce,r[4]=a*b+l*V+c*j+o*ae,r[8]=a*L+l*H+c*de+o*Me,r[12]=a*O+l*Q+c*te+o*ge,r[1]=f*R+h*z+d*G+p*Ce,r[5]=f*b+h*V+d*j+p*ae,r[9]=f*L+h*H+d*de+p*Me,r[13]=f*O+h*Q+d*te+p*ge,r[2]=u*R+v*z+g*G+m*Ce,r[6]=u*b+v*V+g*j+m*ae,r[10]=u*L+v*H+g*de+m*Me,r[14]=u*O+v*Q+g*te+m*ge,r[3]=M*R+A*z+y*G+T*Ce,r[7]=M*b+A*V+y*j+T*ae,r[11]=M*L+A*H+y*de+T*Me,r[15]=M*O+A*Q+y*te+T*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],f=e[2],h=e[6],d=e[10],p=e[14],u=e[3],v=e[7],g=e[11],m=e[15],M=c*p-o*d,A=l*p-o*h,y=l*d-c*h,T=a*p-o*f,R=a*d-c*f,b=a*h-l*f;return t*(v*M-g*A+m*y)-i*(u*M-g*T+m*R)+s*(u*A-v*T+m*b)-r*(u*y-v*R+g*b)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],f=e[10];return t*(a*f-l*o)-i*(r*f-l*c)+s*(r*o-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8],h=e[9],d=e[10],p=e[11],u=e[12],v=e[13],g=e[14],m=e[15],M=t*l-i*a,A=t*c-s*a,y=t*o-r*a,T=i*c-s*l,R=i*o-r*l,b=s*o-r*c,L=f*v-h*u,O=f*g-d*u,z=f*m-p*u,V=h*g-d*v,H=h*m-p*v,Q=d*m-p*g,G=M*Q-A*H+y*V+T*z-R*O+b*L;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/G;return e[0]=(l*Q-c*H+o*V)*j,e[1]=(s*H-i*Q-r*V)*j,e[2]=(v*b-g*R+m*T)*j,e[3]=(d*R-h*b-p*T)*j,e[4]=(c*z-a*Q-o*O)*j,e[5]=(t*Q-s*z+r*O)*j,e[6]=(g*y-u*b-m*A)*j,e[7]=(f*b-d*y+p*A)*j,e[8]=(a*H-l*z+o*L)*j,e[9]=(i*z-t*H-r*L)*j,e[10]=(u*R-v*y+m*M)*j,e[11]=(h*y-f*R-p*M)*j,e[12]=(l*O-a*V-c*L)*j,e[13]=(t*V-i*O+s*L)*j,e[14]=(v*A-u*T-g*M)*j,e[15]=(f*T-h*A+d*M)*j,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,c=e.z,o=r*a,f=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,f*l+i,f*c-s*a,0,o*c-s*l,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,f=a+a,h=l+l,d=r*o,p=r*f,u=r*h,v=a*f,g=a*h,m=l*h,M=c*o,A=c*f,y=c*h,T=i.x,R=i.y,b=i.z;return s[0]=(1-(v+m))*T,s[1]=(p+y)*T,s[2]=(u-A)*T,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(d+m))*R,s[6]=(g+M)*R,s[7]=0,s[8]=(u+A)*b,s[9]=(g-M)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length();const l=Ls.set(s[4],s[5],s[6]).length(),c=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);const o=1/a,f=1/l,h=1/c;return Qn.elements[0]*=o,Qn.elements[1]*=o,Qn.elements[2]*=o,Qn.elements[4]*=f,Qn.elements[5]*=f,Qn.elements[6]*=f,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,s,r,a,l=ci,c=!1){const o=this.elements,f=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let u,v;if(c)u=r/(a-r),v=a*r/(a-r);else if(l===ci)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Br)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=f,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=h,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=ci,c=!1){const o=this.elements,f=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let u,v;if(c)u=1/(a-r),v=a/(a-r);else if(l===ci)u=-2/(a-r),v=-(a+r)/(a-r);else if(l===Br)u=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=f,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=h,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=u,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ls=new le,Qn=new zt,ih=new le(0,0,0),sh=new le(1,1,1),Yi=new le,$r=new le,On=new le,bc=new zt,Sc=new dn;class En{constructor(e=0,t=0,i=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],f=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class wf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let rh=0;const wc=new le,Is=new dn,Pi=new zt,Yr=new le,fr=new le,oh=new le,ah=new dn,Ec=new le(1,0,0),Tc=new le(0,1,0),Ac=new le(0,0,1),Rc={type:"added"},lh={type:"removed"},Ds={type:"childadded",child:null},pa={type:"childremoved",child:null};class on extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new le,t=new En,i=new dn,s=new le(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new St}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(fr,Yr,this.up):Pi.lookAt(Yr,fr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(Pi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lh),pa.child=e,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,ah,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let o=0,f=c.length;o<f;o++){const h=c[o];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),o=a(e.textures),f=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),u=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function a(l){const c=[];for(const o in l){const f=l[o];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new le(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Js extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ch={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Js,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Js,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Js,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),m=this._getHandJoint(o,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,u=.005;o.inputState.pinching&&d>p+u?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=p-u&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ch)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Js;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function ga(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class vt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Lt.workingColorSpace){if(e=$d(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ga(a,r,e+1/3),this.g=ga(a,r,e),this.b=ga(a,r,e-1/3)}return Lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function i(r){r!==void 0&&parseFloat(r)<1&&xt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);xt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){const i=Ef[e.toLowerCase()];return i!==void 0?this.setHex(i,t):xt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Lt.workingToColorSpace(bn.copy(this),e),Math.round(Ct(bn.r*255,0,255))*65536+Math.round(Ct(bn.g*255,0,255))*256+Math.round(Ct(bn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(bn.copy(this),t);const i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let c,o;const f=(l+a)/2;if(l===a)c=0,o=0;else{const h=a-l;switch(o=f<=.5?h/(a+l):h/(2-a-l),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=o,e.l=f,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Un){Lt.workingToColorSpace(bn.copy(this),e);const t=bn.r,i=bn.g,s=bn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Kr);const i=ca(Ki.h,Kr.h,t),s=ca(Ki.s,Kr.s,t),r=ca(Ki.l,Kr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new vt;vt.NAMES=Ef;class nc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(e),this.density=t}clone(){return new nc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Tf extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new le,Li=new le,xa=new le,Ii=new le,Ns=new le,Us=new le,Cc=new le,va=new le,_a=new le,ya=new le,Ma=new Qt,ba=new Qt,Sa=new Qt;class oi{constructor(e=new le,t=new le,i=new le){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Li.subVectors(i,t),xa.subVectors(e,t);const a=ei.dot(ei),l=ei.dot(Li),c=ei.dot(xa),o=Li.dot(Li),f=Li.dot(xa),h=a*o-l*l;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(o*c-l*f)*d,u=(a*f-l*c)*d;return r.set(1-p-u,u,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,s,r,a,l,c){return this.getBarycoord(e,t,i,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(l,Ii.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ma.setScalar(0),ba.setScalar(0),Sa.setScalar(0),Ma.fromBufferAttribute(e,t),ba.fromBufferAttribute(e,i),Sa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ma,r.x),a.addScaledVector(ba,r.y),a.addScaledVector(Sa,r.z),a}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Li.subVectors(e,t),ei.cross(Li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return oi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,l;Ns.subVectors(s,i),Us.subVectors(r,i),va.subVectors(e,i);const c=Ns.dot(va),o=Us.dot(va);if(c<=0&&o<=0)return t.copy(i);_a.subVectors(e,s);const f=Ns.dot(_a),h=Us.dot(_a);if(f>=0&&h<=f)return t.copy(s);const d=c*h-f*o;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(i).addScaledVector(Ns,a);ya.subVectors(e,r);const p=Ns.dot(ya),u=Us.dot(ya);if(u>=0&&p<=u)return t.copy(r);const v=p*o-c*u;if(v<=0&&o>=0&&u<=0)return l=o/(o-u),t.copy(i).addScaledVector(Us,l);const g=f*u-p*h;if(g<=0&&h-f>=0&&p-u>=0)return Cc.subVectors(r,s),l=(h-f)/(h-f+(p-u)),t.copy(s).addScaledVector(Cc,l);const m=1/(g+v+d);return a=v*m,l=d*m,t.copy(i).addScaledVector(Ns,a).addScaledVector(Us,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jr.copy(i.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Zr.subVectors(this.max,dr),zs.subVectors(e.a,dr),Fs.subVectors(e.b,dr),ks.subVectors(e.c,dr),Ji.subVectors(Fs,zs),Zi.subVectors(ks,Fs),cs.subVectors(zs,ks);let t=[0,-Ji.z,Ji.y,0,-Zi.z,Zi.y,0,-cs.z,cs.y,Ji.z,0,-Ji.x,Zi.z,0,-Zi.x,cs.z,0,-cs.x,-Ji.y,Ji.x,0,-Zi.y,Zi.x,0,-cs.y,cs.x,0];return!wa(t,zs,Fs,ks,Zr)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,zs,Fs,ks,Zr))?!1:(jr.crossVectors(Ji,Zi),t=[jr.x,jr.y,jr.z],wa(t,zs,Fs,ks,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Di=[new le,new le,new le,new le,new le,new le,new le,new le],ti=new le,Jr=new fi,zs=new le,Fs=new le,ks=new le,Ji=new le,Zi=new le,cs=new le,dr=new le,Zr=new le,jr=new le,us=new le;function wa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);const l=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=e.dot(us),o=t.dot(us),f=i.dot(us);if(Math.max(-Math.max(c,o,f),Math.min(c,o,f))>l)return!1}return!0}const nn=new le,Qr=new ft;let uh=0;class vn extends Rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}}class Af extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Rf extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const fh=new fi,hr=new le,Ea=new le;class Vi{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):fh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(hr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Ea)),this.expandByPoint(hr.copy(e.center).sub(Ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dh=0;const Xn=new zt,Ta=new on,Os=new le,Bn=new fi,pr=new fi,un=new le;class rn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Rf:Af)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new St().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];pr.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(Bn.min,pr.min),Bn.expandByPoint(un),un.addVectors(Bn.max,pr.max),Bn.expandByPoint(un)):(Bn.expandByPoint(pr.min),Bn.expandByPoint(pr.max))}Bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],c=this.morphTargetsRelative;for(let o=0,f=l.count;o<f;o++)un.fromBufferAttribute(l,o),c&&(Os.fromBufferAttribute(e,o),un.add(Os)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[],o=new Uint8Array(i.count);for(let O=0;O<i.count;O++)l[O]=new le,c[O]=new le;const f=new le,h=new le,d=new le,p=new ft,u=new ft,v=new ft,g=new le,m=new le;function M(O,z,V){o[O]=o[z]=o[V]=1,f.fromBufferAttribute(i,O),h.fromBufferAttribute(i,z),d.fromBufferAttribute(i,V),p.fromBufferAttribute(r,O),u.fromBufferAttribute(r,z),v.fromBufferAttribute(r,V),h.sub(f),d.sub(f),u.sub(p),v.sub(p);const H=1/(u.x*v.y-v.x*u.y);isFinite(H)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(d,-u.y).multiplyScalar(H),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-v.x).multiplyScalar(H),l[O].add(g),l[z].add(g),l[V].add(g),c[O].add(m),c[z].add(m),c[V].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let O=0,z=A.length;O<z;++O){const V=A[O],H=V.start,Q=V.count;for(let G=H,j=H+Q;G<j;G+=3)M(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const y=new le,T=new le,R=new le,b=new le;function L(O){R.fromBufferAttribute(s,O),b.copy(R);const z=l[O];y.copy(z),y.sub(R.multiplyScalar(R.dot(z))).normalize(),T.crossVectors(b,z);const H=T.dot(c[O])<0?-1:1;a.setXYZW(O,y.x,y.y,y.z,H)}for(let O=0,z=i.count;O<z;++O)o[O]&&L(O);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new le,r=new le,a=new le,l=new le,c=new le,o=new le,f=new le,h=new le;if(e)for(let d=0,p=e.count;d<p;d+=3){const u=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),l.fromBufferAttribute(i,u),c.fromBufferAttribute(i,v),o.fromBufferAttribute(i,g),l.add(f),c.add(f),o.add(f),i.setXYZ(u,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(l,c){const o=l.array,f=l.itemSize,h=l.normalized,d=new o.constructor(c.length*f);let p=0,u=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?p=c[v]*l.data.stride+l.offset:p=c[v]*f;for(let m=0;m<f;m++)d[u++]=o[p++]}return new vn(d,f,h)}if(this.index===null)return xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],o=e(c,i);t.setAttribute(l,o)}const r=this.morphAttributes;for(const l in r){const c=[],o=r[l];for(let f=0,h=o.length;f<h;f++){const d=o[f],p=e(d,i);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const o=i[c];e.data.attributes[c]=o.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const o=this.morphAttributes[c],f=[];for(let h=0,d=o.length;h<d;h++){const p=o[h];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const o in s){const f=s[o];this.setAttribute(o,f.clone(t))}const r=e.morphAttributes;for(const o in r){const f=[],h=r[o];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(t));this.morphAttributes[o]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,f=a.length;o<f;o++){const h=a[o];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Aa=new le,hh=new le,ph=new St;class is{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Aa.subVectors(i,t).cross(hh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Aa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ph.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mh=0;class ar extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Pr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){xt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){xt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new is().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ni=new le,Ra=new le,eo=new le,to=new le;class gh{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ra.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),to.copy(this.origin).sub(Ra);const r=e.distanceTo(t)*.5,a=-this.direction.dot(eo),l=to.dot(this.direction),c=-to.dot(eo),o=to.lengthSq(),f=Math.abs(1-a*a);let h,d,p,u;if(f>0)if(h=a*c-l,d=a*l-c,u=r*f,h>=0)if(d>=-u)if(d<=u){const v=1/f;h*=v,d*=v,p=h*(h+a*d+2*l)+d*(a*h+d+2*c)+o}else d=r,h=Math.max(0,-(a*d+l)),p=-h*h+d*(d+2*c)+o;else d=-r,h=Math.max(0,-(a*d+l)),p=-h*h+d*(d+2*c)+o;else d<=-u?(h=Math.max(0,-(-a*r+l)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+o):d<=u?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+o):(h=Math.max(0,-(a*r+l)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+o);else d=a>0?-r:r,h=Math.max(0,-(a*d+l)),p=-h*h+d*(d+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ra).addScaledVector(eo,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);const i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,c;const o=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return o>=0?(i=(e.min.x-d.x)*o,s=(e.max.x-d.x)*o):(i=(e.max.x-d.x)*o,s=(e.min.x-d.x)*o),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,l=this.direction,c=l.x,o=l.y,f=l.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,u=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=i.x-a.x,M=i.y-a.y,A=i.z-a.z,y=Math.abs(c),T=Math.abs(o),R=Math.abs(f);let b,L,O,z,V,H,Q,G,j,de,te,Ce;if(y>=T&&y>=R?(O=c,H=h,j=u,Ce=m,c>=0?(b=o,L=f,z=d,V=p,Q=v,G=g,de=M,te=A):(b=f,L=o,z=p,V=d,Q=g,G=v,de=A,te=M)):T>=R?(O=o,H=d,j=v,Ce=M,o>=0?(b=f,L=c,z=p,V=h,Q=g,G=u,de=A,te=m):(b=c,L=f,z=h,V=p,Q=u,G=g,de=m,te=A)):(O=f,H=p,j=g,Ce=A,f>=0?(b=c,L=o,z=h,V=d,Q=u,G=v,de=m,te=M):(b=o,L=c,z=d,V=h,Q=v,G=u,de=M,te=m)),O===0)return null;const ae=b/O,Me=L/O,ge=1/O,De=z-ae*H,Xe=V-Me*H,_e=Q-ae*j,Ne=G-Me*j,Fe=de-ae*Ce,Ge=te-Me*Ce,Ue=Fe*Ne-Ge*_e,Ye=De*Ge-Xe*Fe,dt=_e*Xe-Ne*De;if(s){if(Ue<0||Ye<0||dt<0)return null}else if((Ue<0||Ye<0||dt<0)&&(Ue>0||Ye>0||dt>0))return null;const $e=Ue+Ye+dt;if($e===0)return null;const st=ge*(Ue*H+Ye*j+dt*Ce);return($e>0?st<0:st>0)?null:this.at(st/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bs extends ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pc=new zt,fs=new gh,no=new Vi,Lc=new le,io=new le,so=new le,ro=new le,Ca=new le,oo=new le,Ic=new le,ao=new le;class Et extends on{constructor(e=new rn,t=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){oo.set(0,0,0);for(let c=0,o=r.length;c<o;c++){const f=l[c],h=r[c];f!==0&&(Ca.fromBufferAttribute(h,e),a?oo.addScaledVector(Ca,f):oo.addScaledVector(Ca.sub(t),f))}t.add(oo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(no.containsPoint(fs.origin)===!1&&(fs.intersectSphere(no,Lc)===null||fs.origin.distanceToSquared(Lc)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Pc),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let u=0,v=d.length;u<v;u++){const g=d[u],m=a[g.materialIndex],M=Math.max(g.start,p.start),A=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=M,T=A;y<T;y+=3){const R=l.getX(y),b=l.getX(y+1),L=l.getX(y+2);s=lo(this,m,e,i,o,f,h,R,b,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=u,m=v;g<m;g+=3){const M=l.getX(g),A=l.getX(g+1),y=l.getX(g+2);s=lo(this,a,e,i,o,f,h,M,A,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,v=d.length;u<v;u++){const g=d[u],m=a[g.materialIndex],M=Math.max(g.start,p.start),A=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=M,T=A;y<T;y+=3){const R=y,b=y+1,L=y+2;s=lo(this,m,e,i,o,f,h,R,b,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=u,m=v;g<m;g+=3){const M=g,A=g+1,y=g+2;s=lo(this,a,e,i,o,f,h,M,A,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function xh(n,e,t,i,s,r,a,l){let c;if(e.side===Ln?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===Es,l),c===null)return null;ao.copy(l),ao.applyMatrix4(n.matrixWorld);const o=t.ray.origin.distanceTo(ao);return o<t.near||o>t.far?null:{distance:o,point:ao.clone(),object:n}}function lo(n,e,t,i,s,r,a,l,c,o){n.getVertexPosition(l,io),n.getVertexPosition(c,so),n.getVertexPosition(o,ro);const f=xh(n,e,t,i,io,so,ro,Ic);if(f){const h=new le;oi.getBarycoord(Ic,io,so,ro,h),s&&(f.uv=oi.getInterpolatedAttribute(s,l,c,o,h,new ft)),r&&(f.uv1=oi.getInterpolatedAttribute(r,l,c,o,h,new ft)),a&&(f.normal=oi.getInterpolatedAttribute(a,l,c,o,h,new le),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:l,b:c,c:o,normal:new le,materialIndex:0};oi.getNormal(io,so,ro,d.normal),f.face=d,f.barycoord=h}return f}class Lr extends Tn{constructor(e=null,t=1,i=1,s,r,a,l,c,o=xn,f=xn,h,d){super(null,a,l,c,o,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dc extends vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bs=new zt,Nc=new zt,co=[],Uc=new fi,vh=new zt,mr=new Et,gr=new Vi;class ni extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bs),Uc.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Uc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Bs),gr.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),e.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Nc.multiplyMatrices(i,Bs),mr.matrixWorld=Nc,mr.raycast(e,co);for(let a=0,l=co.length;a<l;a++){const c=co[a];c.instanceId=r,c.object=this,t.push(c)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Zl,Wn));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<i.length;o++)a+=i[o];const l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ds=new Vi,_h=new ft(.5,.5),uo=new le;class ir{constructor(e=new is,t=new is,i=new is,s=new is,r=new is,a=new is){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],f=r[4],h=r[5],d=r[6],p=r[7],u=r[8],v=r[9],g=r[10],m=r[11],M=r[12],A=r[13],y=r[14],T=r[15];if(s[0].setComponents(o-a,p-f,m-u,T-M).normalize(),s[1].setComponents(o+a,p+f,m+u,T+M).normalize(),s[2].setComponents(o+l,p+h,m+v,T+A).normalize(),s[3].setComponents(o-l,p-h,m-v,T-A).normalize(),i)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(o-c,p-d,m-g,T-y).normalize();else if(s[4].setComponents(o-c,p-d,m-g,T-y).normalize(),t===ci)s[5].setComponents(o+c,p+d,m+g,T+y).normalize();else if(t===Br)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);const t=_h.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(uo.x=s.normal.x>0?e.max.x:e.min.x,uo.y=s.normal.y>0?e.max.y:e.min.y,uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const zc=new zt;class ea{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ir),i[s].setFromProjectionMatrix(zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ir),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new ea().copy(this)}}function Pa(n,e){return n-e}function yh(n,e){return n.z-e.z}function Mh(n,e){return e.z-n.z}class bh{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const l=r[this.index];a.push(l),this.index++,l.start=e,l.count=t,l.z=i,l.index=s}reset(){this.list.length=0,this.index=0}}const Nn=new zt,Sh=new vt(1,1,1),wh=new ir,Eh=new ea,fo=new fi,hs=new Vi,La=new le,Fc=new le,kc=new le,Th=new le,Ia=new bh,Sn=new Et,ho=[];function Ah(n,e,t=0){const i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,n.getComponent(r,a))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function mi(n,e){if(n.constructor!==e.constructor){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{const t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}class Rh extends Et{constructor(e,t,i=t*2,s){super(new rn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),i=new Lr(t,e,e,Zn,Wn);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),i=new Lr(t,e,e,Qo,di);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),i=new Lr(t,e,e,Zn,Wn);i.colorSpace=Lt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){const t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const a=e.getAttribute(r),{array:l,itemSize:c,normalized:o}=a,f=new l.constructor(i*c),h=new vn(f,c,o);t.setAttribute(r,h)}if(e.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new vn(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Nn),this.getBoundingBoxAt(r,fo).applyMatrix4(Nn),e.union(fo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Nn),this.getBoundingSphereAt(r,hs).applyMatrix4(Nn),e.union(hs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:e};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Pa),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;Nn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(Sh.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?a.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Pa),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),l=this._geometryInfo[e];if(s&&a.count>l.reservedIndexCount||t.attributes.position.count>l.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=l.vertexStart,o=l.reservedVertexCount;l.vertexCount=t.getAttribute("position").count;for(const f in i.attributes){const h=t.getAttribute(f),d=i.getAttribute(f);Ah(h,d,c);const p=h.itemSize;for(let u=h.count,v=o;u<v;u++){const g=c+u;for(let m=0;m<p;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(c*p,o*p)}if(s){const f=l.indexStart,h=l.reservedIndexCount;l.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)r.setX(f+d,c+a.getX(d));for(let d=a.count,p=h;d<p;d++)r.setX(f+d,c);r.needsUpdate=!0,r.addUpdateRange(f,l.reservedIndexCount)}return l.start=s?l.indexStart:l.vertexStart,l.count=s?l.indexCount:l.vertexCount,l.boundingBox=null,t.boundingBox!==null&&(l.boundingBox=t.boundingBox.clone()),l.boundingSphere=null,t.boundingSphere!==null&&(l.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const i=this._geometryInfo,s=i.map((a,l)=>l).sort((a,l)=>i[a].vertexStart-i[l].vertexStart),r=this.geometry;for(let a=0,l=i.length;a<l;a++){const c=s[a],o=i[c];if(o.active!==!1){if(r.index!==null){if(o.indexStart!==t){const{indexStart:f,vertexStart:h,reservedIndexCount:d}=o,p=r.index,u=p.array,v=e-h;for(let g=f;g<f+d;g++)u[g]=u[g]+v;p.array.copyWithin(t,f,f+d),p.addUpdateRange(t,d),p.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){const{vertexStart:f,reservedVertexCount:h}=o,d=r.attributes;for(const p in d){const u=d[p],{array:v,itemSize:g}=u;v.copyWithin(e*g,f*g,(f+h)*g),u.addUpdateRange(e*g,h*g),u.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=r.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){const r=new fi,a=i.index,l=i.attributes.position;for(let c=s.start,o=s.start+s.count;c<o;c++){let f=c;a&&(f=a.getX(f)),r.expandByPoint(La.fromBufferAttribute(l,f))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){const r=new Vi;this.getBoundingBoxAt(e,fo),fo.getCenter(r.center);const a=i.index,l=i.attributes.position;let c=0;for(let o=s.start,f=s.start+s.count;o<f;o++){let h=o;a&&(h=a.getX(h)),La.fromBufferAttribute(l,h),c=Math.max(c,r.center.distanceToSquared(La))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){const t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Pa);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const s=new Int32Array(e),r=new Int32Array(e);mi(this._multiDrawCounts,s),mi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;const a=new Int32Array(e),l=new Int32Array(e),c=new Int32Array(e);mi(this._mergedDrawCounts,a),mi(this._mergedDrawStarts,l),mi(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=a,this._mergedDrawStarts=l,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;const o=this._indirectTexture,f=this._matricesTexture,h=this._colorsTexture;o.dispose(),this._initIndirectTexture(),mi(o.image.data,this._indirectTexture.image.data),f.dispose(),this._initMatricesTexture(),mi(f.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),mi(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){const i=[...this._geometryInfo].filter(l=>l.active);if(Math.max(...i.map(l=>l.vertexStart+l.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new rn,this._initializeGeometry(r));const a=this.geometry;r.index&&mi(r.index.array,a.index.array);for(const l in r.attributes)mi(r.attributes[l].array,a.attributes[l].array);this._visibilityChanged=!0}raycast(e,t){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Sn.material=this.material,Sn.geometry.index=a.index,Sn.geometry.attributes=a.attributes,Sn.geometry.boundingBox===null&&(Sn.geometry.boundingBox=new fi),Sn.geometry.boundingSphere===null&&(Sn.geometry.boundingSphere=new Vi);for(let l=0,c=i.length;l<c;l++){if(!i[l].visible||!i[l].active)continue;const o=i[l].geometryIndex,f=s[o];Sn.geometry.setDrawRange(f.start,f.count),this.getMatrixAt(l,Sn.matrixWorld).premultiply(r),this.getBoundingBoxAt(o,Sn.geometry.boundingBox),this.getBoundingSphereAt(o,Sn.geometry.boundingSphere),Sn.raycast(e,ho);for(let h=0,d=ho.length;h<d;h++){const p=ho[h];p.object=this,p.batchId=l,t.push(p)}ho.length=0}Sn.material=null,Sn.geometry.index=null,Sn.geometry.attributes={},Sn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=t.getIndex();let a=r===null?1:r.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,a=t.attributes.position.count>65535?4:2);const c=this._instanceInfo,o=this._multiDrawStarts,f=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,u=this._geometryInfo,v=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,M=e.isArrayCamera?Eh:wh;v&&(e.isArrayCamera?M.setFromArrayCamera(e):(Nn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(Nn,e.coordinateSystem,e.reversedDepth)));let A=0,y=0;if(this.sortObjects){Nn.copy(this.matrixWorld).invert(),Fc.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Nn),kc.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Nn);for(let b=0,L=c.length;b<L;b++)if(c[b].visible&&c[b].active){const O=c[b].geometryIndex;this.getMatrixAt(b,Nn),this.getBoundingSphereAt(O,hs).applyMatrix4(Nn);let z=!1;if(v&&(z=!M.intersectsSphere(hs)),!z){const V=u[O],H=Th.subVectors(hs.center,Fc).dot(kc);Ia.push(V.start,V.count,H,b)}}const T=Ia.list,R=this.customSort;R===null?T.sort(i.transparent?Mh:yh):R.call(this,T,e);for(let b=0,L=T.length;b<L;b++){const O=T[b],z=O.start*a*l,V=O.count*l;s==="merged"?y>0&&h[y-1]===z&&d[y-1]===V?p[y-1]++:(h[y]=z,d[y]=V,p[y]=1,y++):(o[A]=z,f[A]=V),m[A]=O.index,A++}Ia.reset()}else for(let T=0,R=c.length;T<R;T++)if(c[T].visible&&c[T].active){const b=c[T].geometryIndex;let L=!1;if(v&&(this.getMatrixAt(T,Nn),this.getBoundingSphereAt(b,hs).applyMatrix4(Nn),L=!M.intersectsSphere(hs)),!L){const O=u[b],z=O.start*a*l,V=O.count*l;s==="merged"?y>0&&h[y-1]===z&&d[y-1]===V?p[y-1]++:(h[y]=z,d[y]=V,p[y]=1,y++):(o[A]=z,f[A]=V),m[A]=T,A++}}g.needsUpdate=!0,this._multiDrawCount=A,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}}class Cf extends Tn{constructor(e=[],t=tr,i,s,r,a,l,c,o,f){super(e,t,i,s,r,a,l,c,o,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class No extends Tn{constructor(e,t,i,s,r,a,l,c,o){super(e,t,i,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sr extends Tn{constructor(e,t,i=di,s,r,a,l=xn,c=xn,o,f=as,h=1){if(f!==as&&f!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,l,c,f,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Pf extends sr{constructor(e,t=di,i=tr,s,r,a=xn,l=xn,c,o=as){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,l,c,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lf extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vt extends rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],o=[],f=[],h=[];let d=0,p=0;u("z","y","x",-1,-1,i,t,e,a,r,0),u("z","y","x",1,-1,i,t,-e,a,r,1),u("x","z","y",1,1,e,i,t,s,a,2),u("x","z","y",1,-1,e,i,-t,s,a,3),u("x","y","z",1,-1,e,t,i,s,r,4),u("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(h,2));function u(v,g,m,M,A,y,T,R,b,L,O){const z=y/b,V=T/L,H=y/2,Q=T/2,G=R/2,j=b+1,de=L+1;let te=0,Ce=0;const ae=new le;for(let Me=0;Me<de;Me++){const ge=Me*V-Q;for(let De=0;De<j;De++){const Xe=De*z-H;ae[v]=Xe*M,ae[g]=ge*A,ae[m]=G,o.push(ae.x,ae.y,ae.z),ae[v]=0,ae[g]=0,ae[m]=R>0?1:-1,f.push(ae.x,ae.y,ae.z),h.push(De/b),h.push(1-Me/L),te+=1}}for(let Me=0;Me<L;Me++)for(let ge=0;ge<b;ge++){const De=d+ge+j*Me,Xe=d+ge+j*(Me+1),_e=d+(ge+1)+j*(Me+1),Ne=d+(ge+1)+j*Me;c.push(De,Xe,Ne),c.push(Xe,_e,Ne),Ce+=6}l.addGroup(p,Ce,O),p+=Ce,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ic extends rn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],l=[],c=[],o=[],f=t/2,h=Math.PI/2*e,d=t,p=2*h+d,u=i*2+r,v=s+1,g=new le,m=new le;for(let M=0;M<=u;M++){let A=0,y=0,T=0,R=0;if(M<=i){const O=M/i,z=O*Math.PI/2;y=-f-e*Math.cos(z),T=e*Math.sin(z),R=-e*Math.cos(z),A=O*h}else if(M<=i+r){const O=(M-i)/r;y=-f+O*t,T=e,R=0,A=h+O*d}else{const O=(M-i-r)/i,z=O*Math.PI/2;y=f+e*Math.sin(z),T=e*Math.cos(z),R=e*Math.sin(z),A=h+d+O*h}const b=Math.max(0,Math.min(1,A/p));let L=0;M===0?L=.5/s:M===u&&(L=-.5/s);for(let O=0;O<=s;O++){const z=O/s,V=z*Math.PI*2,H=Math.sin(V),Q=Math.cos(V);m.x=-T*Q,m.y=y,m.z=T*H,l.push(m.x,m.y,m.z),g.set(-T*Q,R,T*H),g.normalize(),c.push(g.x,g.y,g.z),o.push(z+L,b)}if(M>0){const O=(M-1)*v;for(let z=0;z<s;z++){const V=O+z,H=O+z+1,Q=M*v+z,G=M*v+z+1;a.push(V,H,Q),a.push(H,G,Q)}}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class _i extends rn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};const o=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],d=[],p=[];let u=0;const v=[],g=i/2;let m=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(p,2));function M(){const y=new le,T=new le;let R=0;const b=(t-e)/i;for(let L=0;L<=r;L++){const O=[],z=L/r,V=z*(t-e)+e;for(let H=0;H<=s;H++){const Q=H/s,G=Q*c+l,j=Math.sin(G),de=Math.cos(G);T.x=V*j,T.y=-z*i+g,T.z=V*de,h.push(T.x,T.y,T.z),y.set(j,b,de).normalize(),d.push(y.x,y.y,y.z),p.push(Q,1-z),O.push(u++)}v.push(O)}for(let L=0;L<s;L++)for(let O=0;O<r;O++){const z=v[O][L],V=v[O+1][L],H=v[O+1][L+1],Q=v[O][L+1];(e>0||O!==0)&&(f.push(z,V,Q),R+=3),(t>0||O!==r-1)&&(f.push(V,H,Q),R+=3)}o.addGroup(m,R,0),m+=R}function A(y){const T=u,R=new ft,b=new le;let L=0;const O=y===!0?e:t,z=y===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,g*z,0),d.push(0,z,0),p.push(.5,.5),u++;const V=u;for(let H=0;H<=s;H++){const G=H/s*c+l,j=Math.cos(G),de=Math.sin(G);b.x=O*de,b.y=g*z,b.z=O*j,h.push(b.x,b.y,b.z),d.push(0,z,0),R.x=j*.5+.5,R.y=de*.5*z+.5,p.push(R.x,R.y),u++}for(let H=0;H<s;H++){const Q=T+H,G=V+H;y===!0?f.push(G,G+1,Q):f.push(G+1,G,Q),L+=3}o.addGroup(m,L,y===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const f=i[s],d=i[s+1]-f,p=(a-f)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new ft:new le);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new le,s=[],r=[],a=[],l=new le,c=new zt;for(let p=0;p<=e;p++){const u=p/e;s[p]=this.getTangentAt(u,new le)}r[0]=new le,a[0]=new le;let o=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=o&&(o=f,i.set(1,0,0)),h<=o&&(o=h,i.set(0,1,0)),d<=o&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const u=Math.acos(Ct(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,u))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ct(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let u=1;u<=e;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class If extends Wi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new ft){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=o-this.aY;c=d*f-p*h+this.aX,o=d*h+p*f+this.aY}return i.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ch extends If{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function sc(){let n=0,e=0,t=0,i=0;function s(r,a,l,c){n=r,e=l,t=-3*r+3*a-2*l-c,i=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,f,h){let d=(a-r)/o-(l-r)/(o+f)+(l-a)/f,p=(l-a)/f-(c-a)/(f+h)+(c-l)/h;d*=f,p*=f,s(a,l,d,p)},calc:function(r){const a=r*r,l=a*r;return n+e*r+t*a+i*l}}}const Oc=new le,Bc=new le,Da=new sc,Na=new sc,Ua=new sc;class Df extends Wi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new le){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,f;this.closed||l>0?o=s[(l-1)%r]:(Bc.subVectors(s[0],s[1]).add(s[0]),o=Bc);const h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(Oc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Oc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let u=Math.pow(o.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),u<1e-4&&(u=v),g<1e-4&&(g=v),Da.initNonuniformCatmullRom(o.x,h.x,d.x,f.x,u,v,g),Na.initNonuniformCatmullRom(o.y,h.y,d.y,f.y,u,v,g),Ua.initNonuniformCatmullRom(o.z,h.z,d.z,f.z,u,v,g)}else this.curveType==="catmullrom"&&(Da.initCatmullRom(o.x,h.x,d.x,f.x,this.tension),Na.initCatmullRom(o.y,h.y,d.y,f.y,this.tension),Ua.initCatmullRom(o.z,h.z,d.z,f.z,this.tension));return i.set(Da.calc(c),Na.calc(c),Ua.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hc(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,l=n*n,c=n*l;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*l+r*n+t}function Ph(n,e){const t=1-n;return t*t*e}function Lh(n,e){return 2*(1-n)*n*e}function Ih(n,e){return n*n*e}function Ir(n,e,t,i){return Ph(n,e)+Lh(n,t)+Ih(n,i)}function Dh(n,e){const t=1-n;return t*t*t*e}function Nh(n,e){const t=1-n;return 3*t*t*n*e}function Uh(n,e){return 3*(1-n)*n*n*e}function zh(n,e){return n*n*n*e}function Dr(n,e,t,i,s){return Dh(n,e)+Nh(n,t)+Uh(n,i)+zh(n,s)}class Fh extends Wi{constructor(e=new ft,t=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ft){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Dr(e,s.x,r.x,a.x,l.x),Dr(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kh extends Wi{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Dr(e,s.x,r.x,a.x,l.x),Dr(e,s.y,r.y,a.y,l.y),Dr(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Oh extends Wi{constructor(e=new ft,t=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ft){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ft){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bh extends Wi{constructor(e=new le,t=new le){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new le){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hh extends Wi{constructor(e=new ft,t=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ft){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nf extends Wi{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y),Ir(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gh extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ft){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Hc(l,c.x,o.x,f.x,h.x),Hc(l,c.y,o.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ft().fromArray(s))}return this}}var Vh=Object.freeze({__proto__:null,ArcCurve:Ch,CatmullRomCurve3:Df,CubicBezierCurve:Fh,CubicBezierCurve3:kh,EllipseCurve:If,LineCurve:Oh,LineCurve3:Bh,QuadraticBezierCurve:Hh,QuadraticBezierCurve3:Nf,SplineCurve:Gh});class ki extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(i),c=Math.floor(s),o=l+1,f=c+1,h=e/l,d=t/c,p=[],u=[],v=[],g=[];for(let m=0;m<f;m++){const M=m*d-a;for(let A=0;A<o;A++){const y=A*h-r;u.push(y,-M,0),v.push(0,0,1),g.push(A/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<l;M++){const A=M+o*m,y=M+o*(m+1),T=M+1+o*(m+1),R=M+1+o*m;p.push(A,y,R),p.push(y,T,R)}this.setIndex(p),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.width,e.height,e.widthSegments,e.heightSegments)}}class ss extends rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let o=0;const f=[],h=new le,d=new le,p=[],u=[],v=[],g=[];for(let m=0;m<=i;m++){const M=[],A=m/i,y=a+A*l,T=e*Math.cos(y),R=Math.sqrt(e*e-T*T);let b=0;m===0&&a===0?b=.5/t:m===i&&c===Math.PI&&(b=-.5/t);for(let L=0;L<=t;L++){const O=L/t,z=s+O*r;h.x=-R*Math.cos(z),h.y=T,h.z=R*Math.sin(z),u.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(O+b,1-A),M.push(o++)}f.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){const A=f[m][M+1],y=f[m][M],T=f[m+1][M],R=f[m+1][M+1];(m!==0||a>0)&&p.push(A,y,R),(m!==i-1||c<Math.PI)&&p.push(y,T,R)}this.setIndex(p),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rc extends rn{constructor(e=new Nf(new le(-1,-1,0),new le(-1,1,0),new le(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const l=new le,c=new le,o=new ft;let f=new le;const h=[],d=[],p=[],u=[];v(),this.setIndex(u),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(p,2));function v(){for(let A=0;A<t;A++)g(A);g(r===!1?t:0),M(),m()}function g(A){f=e.getPointAt(A/t,f);const y=a.normals[A],T=a.binormals[A];for(let R=0;R<=s;R++){const b=R/s*Math.PI*2,L=Math.sin(b),O=-Math.cos(b);c.x=O*y.x+L*T.x,c.y=O*y.y+L*T.y,c.z=O*y.z+L*T.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=f.x+i*c.x,l.y=f.y+i*c.y,l.z=f.z+i*c.z,h.push(l.x,l.y,l.z)}}function m(){for(let A=1;A<=t;A++)for(let y=1;y<=s;y++){const T=(s+1)*(A-1)+(y-1),R=(s+1)*A+(y-1),b=(s+1)*A+y,L=(s+1)*(A-1)+y;u.push(T,R,L),u.push(R,b,L)}}function M(){for(let A=0;A<=t;A++)for(let y=0;y<=s;y++)o.x=A/t,o.y=y/s,p.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rc(new Vh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function rr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Gc(s))s.isRenderTargetTexture?(xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gc(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Rn(n){const e={};for(let t=0;t<n.length;t++){const i=rr(n[t]);for(const s in i)e[s]=i[s]}return e}function Gc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const Xh={clone:rr,merge:Rn};var qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qh,this.fragmentShader=$h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=Wh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new vt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[i].value=new le().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new St().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Yh extends ls{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mn extends ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kh extends ar{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=$l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jh extends ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zh extends ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class oc extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class jh extends oc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const za=new zt,Vc=new le,Wc=new le;class zf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vc),Wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(za,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const po=new le,mo=new dn,gi=new le;class Ff extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(po,mo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(po,mo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ji=new le,Xc=new ft,qc=new ft;class Gn extends Ff{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Xc,qc),t.subVectors(qc,Xc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(la*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qh extends zf{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=$o*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ep extends oc{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class tp extends zf{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class kf extends oc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Of extends Ff{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Hs=-90,Gs=1;class Ll extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gn(Hs,Gs,e,t);s.layers=this.layers,this.add(s);const r=new Gn(Hs,Gs,e,t);r.layers=this.layers,this.add(r);const a=new Gn(Hs,Gs,e,t);a.layers=this.layers,this.add(a);const l=new Gn(Hs,Gs,e,t);l.layers=this.layers,this.add(l);const c=new Gn(Hs,Gs,e,t);c.layers=this.layers,this.add(c);const o=new Gn(Hs,Gs,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,c]=t;for(const o of t)this.remove(o);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,o,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,d,p),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class np extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function $c(n,e,t,i){const s=ip(i);switch(t){case xf:return n*e;case Zl:return n*e/s.components*s.byteLength;case Qo:return n*e/s.components*s.byteLength;case Ts:return n*e*2/s.components*s.byteLength;case jl:return n*e*2/s.components*s.byteLength;case vf:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case Ql:return n*e*4/s.components*s.byteLength;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(e,8)/4;case tl:case il:return Math.max(n,8)*Math.max(e,8)/2;case rl:case ol:case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:case Ho:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case El:case Tl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Go:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ip(n){switch(n){case zn:case hf:return{byteLength:1,components:1};case Or:case pf:case hi:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case di:case Yl:case Wn:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ql}}));typeof window<"u"&&(window.__THREE__?xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ql);function Bf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sp(n){const e=new WeakMap;function t(l,c){const o=l.array,f=l.usage,h=o.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,o,f),l.onUploadCallback();let p;if(o instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)p=n.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)p=n.SHORT;else if(o instanceof Uint32Array)p=n.UNSIGNED_INT;else if(o instanceof Int32Array)p=n.INT;else if(o instanceof Int8Array)p=n.BYTE;else if(o instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:p,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,o){const f=c.array,h=c.updateRanges;if(n.bindBuffer(o,l),h.length===0)n.bufferSubData(o,0,f);else{h.sort((p,u)=>p.start-u.start);let d=0;for(let p=1;p<h.length;p++){const u=h[d],v=h[p];v.start<=u.start+u.count+1?u.count=Math.max(u.count,v.start+v.count-u.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,u=h.length;p<u;p++){const v=h[p];n.bufferSubData(o,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Jp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,n0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,i0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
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
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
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
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rm=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,bm=`#define MATCAP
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
}`,Sm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Em=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Tm=`#define PHONG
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
}`,Am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Pm=`#define TOON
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
}`,Lm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Im=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Um=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,zm=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:rp,alphahash_pars_fragment:op,alphamap_fragment:ap,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:up,aomap_fragment:fp,aomap_pars_fragment:dp,batching_pars_vertex:hp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:vp,bumpmap_pars_fragment:_p,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Ep,color_pars_vertex:Tp,color_vertex:Ap,common:Rp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Lp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:zp,envmap_common_pars_fragment:Fp,envmap_pars_fragment:kp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Jp,envmap_vertex:Bp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Yp,lights_pars_begin:Kp,lights_toon_fragment:Zp,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:e0,lights_physical_fragment:t0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,lightprobes_pars_fragment:o0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:u0,map_fragment:f0,map_pars_fragment:d0,map_particle_fragment:h0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:v0,morphnormal_vertex:_0,morphtarget_pars_vertex:y0,morphtarget_vertex:M0,normal_fragment_begin:b0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:E0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:L0,opaque_fragment:I0,packing:D0,premultiplied_alpha_fragment:N0,project_vertex:U0,dithering_fragment:z0,dithering_pars_fragment:F0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:H0,shadowmap_vertex:G0,shadowmask_pars_fragment:V0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:$0,specularmap_fragment:Y0,specularmap_pars_fragment:K0,tonemapping_fragment:J0,tonemapping_pars_fragment:Z0,transmission_fragment:j0,transmission_pars_fragment:Q0,uv_pars_fragment:em,uv_pars_vertex:tm,uv_vertex:nm,worldpos_vertex:im,background_vert:sm,background_frag:rm,backgroundCube_vert:om,backgroundCube_frag:am,cube_vert:lm,cube_frag:cm,depth_vert:um,depth_frag:fm,distance_vert:dm,distance_frag:hm,equirect_vert:pm,equirect_frag:mm,linedashed_vert:gm,linedashed_frag:xm,meshbasic_vert:vm,meshbasic_frag:_m,meshlambert_vert:ym,meshlambert_frag:Mm,meshmatcap_vert:bm,meshmatcap_frag:Sm,meshnormal_vert:wm,meshnormal_frag:Em,meshphong_vert:Tm,meshphong_frag:Am,meshphysical_vert:Rm,meshphysical_frag:Cm,meshtoon_vert:Pm,meshtoon_frag:Lm,points_vert:Im,points_frag:Dm,shadow_vert:Nm,shadow_frag:Um,sprite_vert:zm,sprite_frag:Fm},Qe={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Mi={basic:{uniforms:Rn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Rn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Rn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Rn([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Rn([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new vt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Rn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Rn([Qe.points,Qe.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Rn([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Rn([Qe.common,Qe.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Rn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Rn([Qe.sprite,Qe.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Rn([Qe.common,Qe.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Rn([Qe.lights,Qe.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Mi.physical={uniforms:Rn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};const go={r:0,b:0,g:0},km=new zt,Hf=new St;Hf.set(-1,0,0,0,1,0,0,0,1);function Om(n,e,t,i,s,r){const a=new vt(0);let l=s===!0?0:1,c,o,f=null,h=0,d=null;function p(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){const y=M.backgroundBlurriness>0;A=e.get(A,y)}return A}function u(M){let A=!1;const y=p(M);y===null?g(a,l):y&&y.isColor&&(g(y,1),A=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,A){const y=p(A);y&&y.isCubeTexture?(o===void 0&&(o=new Et(new Vt(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:rr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(T,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=y,o.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Hf),o.material.toneMapped=Lt.getTransfer(y.colorSpace)!==Wt,(f!==y||h!==y.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Et(new ki(2,2),new ls({name:"BackgroundMaterial",uniforms:rr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(y.colorSpace)!==Wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,h=y.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,A){M.getRGB(go,Uf(n)),t.buffers.color.setClear(go.r,go.g,go.b,A,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),l=A,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:u,addToRenderList:v,dispose:m}}function Bm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function l(V,H,Q,G,j){let de=!1;const te=h(V,G,Q,H);r!==te&&(r=te,o(r.object)),de=p(V,G,Q,j),de&&u(V,G,Q,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(de||a)&&(a=!1,y(V,H,Q,G),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function o(V){return n.bindVertexArray(V)}function f(V){return n.deleteVertexArray(V)}function h(V,H,Q,G){const j=G.wireframe===!0;let de=i[H.id];de===void 0&&(de={},i[H.id]=de);const te=V.isInstancedMesh===!0?V.id:0;let Ce=de[te];Ce===void 0&&(Ce={},de[te]=Ce);let ae=Ce[Q.id];ae===void 0&&(ae={},Ce[Q.id]=ae);let Me=ae[j];return Me===void 0&&(Me=d(c()),ae[j]=Me),Me}function d(V){const H=[],Q=[],G=[];for(let j=0;j<t;j++)H[j]=0,Q[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Q,attributeDivisors:G,object:V,attributes:{},index:null}}function p(V,H,Q,G){const j=r.attributes,de=H.attributes;let te=0;const Ce=Q.getAttributes();for(const ae in Ce)if(Ce[ae].location>=0){const ge=j[ae];let De=de[ae];if(De===void 0&&(ae==="instanceMatrix"&&V.instanceMatrix&&(De=V.instanceMatrix),ae==="instanceColor"&&V.instanceColor&&(De=V.instanceColor)),ge===void 0||ge.attribute!==De||De&&ge.data!==De.data)return!0;te++}return r.attributesNum!==te||r.index!==G}function u(V,H,Q,G){const j={},de=H.attributes;let te=0;const Ce=Q.getAttributes();for(const ae in Ce)if(Ce[ae].location>=0){let ge=de[ae];ge===void 0&&(ae==="instanceMatrix"&&V.instanceMatrix&&(ge=V.instanceMatrix),ae==="instanceColor"&&V.instanceColor&&(ge=V.instanceColor));const De={};De.attribute=ge,ge&&ge.data&&(De.data=ge.data),j[ae]=De,te++}r.attributes=j,r.attributesNum=te,r.index=G}function v(){const V=r.newAttributes;for(let H=0,Q=V.length;H<Q;H++)V[H]=0}function g(V){m(V,0)}function m(V,H){const Q=r.newAttributes,G=r.enabledAttributes,j=r.attributeDivisors;Q[V]=1,G[V]===0&&(n.enableVertexAttribArray(V),G[V]=1),j[V]!==H&&(n.vertexAttribDivisor(V,H),j[V]=H)}function M(){const V=r.newAttributes,H=r.enabledAttributes;for(let Q=0,G=H.length;Q<G;Q++)H[Q]!==V[Q]&&(n.disableVertexAttribArray(Q),H[Q]=0)}function A(V,H,Q,G,j,de,te){te===!0?n.vertexAttribIPointer(V,H,Q,j,de):n.vertexAttribPointer(V,H,Q,G,j,de)}function y(V,H,Q,G){v();const j=G.attributes,de=Q.getAttributes(),te=H.defaultAttributeValues;for(const Ce in de){const ae=de[Ce];if(ae.location>=0){let Me=j[Ce];if(Me===void 0&&(Ce==="instanceMatrix"&&V.instanceMatrix&&(Me=V.instanceMatrix),Ce==="instanceColor"&&V.instanceColor&&(Me=V.instanceColor)),Me!==void 0){const ge=Me.normalized,De=Me.itemSize,Xe=e.get(Me);if(Xe===void 0)continue;const _e=Xe.buffer,Ne=Xe.type,Fe=Xe.bytesPerElement,Ge=Ne===n.INT||Ne===n.UNSIGNED_INT||Me.gpuType===Yl;if(Me.isInterleavedBufferAttribute){const Ue=Me.data,Ye=Ue.isInterleavedBuffer===!0?Ue.stride:Ue.itemSize,dt=Me.offset;if(Ue.isInstancedInterleavedBuffer||Ue.isInstancedBufferAttribute){for(let $e=0;$e<ae.locationSize;$e++)m(ae.location+$e,Ue.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let $e=0;$e<ae.locationSize;$e++)g(ae.location+$e);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let $e=0;$e<ae.locationSize;$e++)A(ae.location+$e,De/ae.locationSize,Ne,ge,Ye*Fe,(dt+De/ae.locationSize*$e)*Fe,Ge)}else{if(Me.isInstancedBufferAttribute){for(let Ue=0;Ue<ae.locationSize;Ue++)m(ae.location+Ue,Me.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ue=0;Ue<ae.locationSize;Ue++)g(ae.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Ue=0;Ue<ae.locationSize;Ue++)A(ae.location+Ue,De/ae.locationSize,Ne,ge,De*Fe,De/ae.locationSize*Ue*Fe,Ge)}}else if(te!==void 0){const ge=te[Ce];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(ae.location,ge);break;case 3:n.vertexAttrib3fv(ae.location,ge);break;case 4:n.vertexAttrib4fv(ae.location,ge);break;default:n.vertexAttrib1fv(ae.location,ge)}}}}M()}function T(){O();for(const V in i){const H=i[V];for(const Q in H){const G=H[Q];for(const j in G){const de=G[j];for(const te in de)f(de[te].object),delete de[te];delete G[j]}}delete i[V]}}function R(V){if(i[V.id]===void 0)return;const H=i[V.id];for(const Q in H){const G=H[Q];for(const j in G){const de=G[j];for(const te in de)f(de[te].object),delete de[te];delete G[j]}}delete i[V.id]}function b(V){for(const H in i){const Q=i[H];for(const G in Q){const j=Q[G];if(j[V.id]===void 0)continue;const de=j[V.id];for(const te in de)f(de[te].object),delete de[te];delete j[V.id]}}}function L(V){for(const H in i){const Q=i[H],G=V.isInstancedMesh===!0?V.id:0,j=Q[G];if(j!==void 0){for(const de in j){const te=j[de];for(const Ce in te)f(te[Ce].object),delete te[Ce];delete j[de]}delete Q[G],Object.keys(Q).length===0&&delete i[H]}}}function O(){z(),a=!0,r!==s&&(r=s,o(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:L,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function Hm(n,e,t){let i;function s(c){i=c}function r(c,o){n.drawArrays(i,c,o),t.update(o,i,1)}function a(c,o,f){f!==0&&(n.drawArraysInstanced(i,c,o,f),t.update(o,i,f))}function l(c,o,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,f);let d=0;for(let p=0;p<f;p++)d+=o[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Gm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Zn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(b){const L=b===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==zn&&b!==Wn&&!L&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const f=c(o);f!==o&&(xt("WebGLRenderer:",o,"not supported, using",f,"instead."),o=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:y,maxSamples:T,samples:R}}function Vm(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new is,l=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,p){const u=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||u===null||u.length===0||r&&!g)r?f(null):o();else{const M=r?0:i,A=M*4;let y=m.clippingState||null;c.value=y,y=f(u,d,A,p);for(let T=0;T!==A;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,p,u){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,u!==!0||g===null){const m=p+v*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,y=p;A!==v;++A,y+=4)a.copy(h[A]).applyMatrix4(M,l),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class ac extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vt(5,5,5),r=new ls({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Qs});r.uniforms.tEquirect.value=t;const a=new Et(s,r),l=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Fn),new Ll(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Yc=256,Wm=3,Xm=20,Gf=256,Vf=16,qm=3,$m=new le,Ym=new vt;class Hr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ll(1,10,null),this._boxMesh=new Et(new Vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:l=$m}=r,c=this._renderer;this._setSize(a);const o=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Ym));const g=new Ll(i,s,f);return g.position.copy(l),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=u,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yc,Yd(e))}_fromTexture(e,t){e.mapping===tr||e.mapping===Fr?this._setSize(e.image.length===0?Yc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Kc(e,!1,!1),i=Math.log2(e)-Wm;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===tr||e.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Km(),this._integrationMaterial=Jm());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vf);for(let a=0;a<=i;a++){const l=Hr.lodToRoughness(a,i);if(a>i-qm)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(Gf*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zm());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Kc(n,e,t){return new ac(n,{minFilter:Hi,generateMipmaps:e,type:hi,colorSpace:Wo,depthBuffer:t})}function Vr(n,e,t){return new ls({name:n,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Ln,blending:Qs,depthTest:!1,depthWrite:!1})}function Km(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jm(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zm(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jc(){return Vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zc(){return Vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jm(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===sa||p===ra)if(e.has(d)){const u=e.get(d).texture;return l(u,d.mapping)}else{const u=d.image;if(u&&u.height>0){const v=new ac(u.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",o),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,u=p===sa||p===ra,v=p===tr||p===Fr;if(u||v){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Hr(n)),g=u?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return u&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new Hr(n)),g=u?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function l(d,p){return p===sa?d.mapping=tr:p===ra&&(d.mapping=Fr),d}function c(d){let p=0;const u=6;for(let v=0;v<u;v++)d[v]!==void 0&&p++;return p===u}function o(d){const p=d.target;p.removeEventListener("dispose",o);const u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function f(d){const p=d.target;p.removeEventListener("dispose",f);const u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Qm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Do("WebGLRenderer: "+i+" extension not supported."),s}}}function eg(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function l(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",l),delete s[u.id],a.unregister(u);const v=r.get(u);v&&(e.remove(v),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(u,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function f(u){const v=u.attributes;for(const g in v)e.update(v[g],n.ARRAY_BUFFER)}function h(u){const v=u.index,g=u.attributes.position;let m=0;if(g===void 0)return;const M=v!==null?v.array.length:g.array.length/3-1,A=g.count>=65535?Rf:Af,y=new A(Math.ceil(M/3)*6,1),T=y.array;if(v!==null){const b=v.array;m=v.version;for(let L=0,O=0;L<M;L+=3){const z=b[L+0],V=b[L+1],H=b[L+2];T[O++]=z,T[O++]=V,T[O++]=V,T[O++]=H,T[O++]=H,T[O++]=z}}else{m=g.version;for(let b=0,L=0;b<M;b+=3){const O=b+0,z=b+1,V=b+2;T[L++]=O,T[L++]=z,T[L++]=z,T[L++]=V,T[L++]=V,T[L++]=O}}y.version=m;const R=r.get(u);R&&e.remove(R),r.set(u,y)}function d(u){const v=r.get(u);if(v){const g=u.index;g!==null&&v.version<g.version&&h(u)}else h(u);return r.get(u)}function p(){for(const u in s){const v=s[u].deref();v!==void 0&&c(v)}}return{get:o,update:f,getWireframeAttribute:d,dispose:p}}function tg(n,e,t){let i;function s(h){i=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function o(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),t.update(d,i,p))}function f(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];t.update(v,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=f}function ng(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ig(n,e,t){const i=new WeakMap,s=new Qt;function r(a,l,c){const o=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(l);if(d===void 0||d.count!==h){let O=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();const p=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let A=0;p===!0&&(A=1),u===!0&&(A=2),v===!0&&(A=3);let y=l.attributes.position.count*A,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*T*4*h),b=new Sf(R,y,T,h);b.type=Wn,b.needsUpdate=!0;const L=A*4;for(let z=0;z<h;z++){const V=g[z],H=m[z],Q=M[z],G=y*T*4*z;for(let j=0;j<V.count;j++){const de=j*L;p===!0&&(s.fromBufferAttribute(V,j),R[G+de+0]=s.x,R[G+de+1]=s.y,R[G+de+2]=s.z,R[G+de+3]=0),u===!0&&(s.fromBufferAttribute(H,j),R[G+de+4]=s.x,R[G+de+5]=s.y,R[G+de+6]=s.z,R[G+de+7]=0),v===!0&&(s.fromBufferAttribute(Q,j),R[G+de+8]=s.x,R[G+de+9]=s.y,R[G+de+10]=s.z,R[G+de+11]=Q.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new ft(y,T)},i.set(l,d),l.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<o.length;v++)p+=o[v];const u=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",u),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function sg(n,e,t,i,s){let r=new WeakMap;function a(o){const f=s.render.frame,h=o.geometry,d=e.get(o,h);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==f&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,f))),o.isSkinnedMesh){const p=o.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return d}function l(){r=new WeakMap}function c(o){const f=o.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}const rg={[rf]:"LINEAR_TONE_MAPPING",[of]:"REINHARD_TONE_MAPPING",[af]:"CINEON_TONE_MAPPING",[lf]:"ACES_FILMIC_TONE_MAPPING",[uf]:"AGX_TONE_MAPPING",[ff]:"NEUTRAL_TONE_MAPPING",[cf]:"CUSTOM_TONE_MAPPING"};function og(n,e,t,i,s,r){const a=new kn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,o=null;const f=new rn;f.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new wt([0,2,0,0,2,0],2));const h=new Yh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Et(f,h),p=new Of(-1,1,1,-1,0,1);let u=null,v=null,g=!1,m,M=null,A=[],y=!1;this.setSize=function(T,R){a.setSize(T,R),l!==null&&l.setSize(T,R),c!==null&&c.setSize(T,R);for(let b=0;b<A.length;b++){const L=A[b];L.setSize&&L.setSize(T,R)}},this.setEffects=function(T){A=T,y=A.length>0&&A[0].isRenderPass===!0;const R=a.width,b=a.height;A.length>0&&l===null&&(l=new kn(R,b,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new kn(R,b,{type:hi,depthBuffer:!1,stencilBuffer:!1}));const L=s===!0&&A.some(O=>O.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&o===null&&(o=new sr(R,b),r===!0&&(o.format=rs,o.type=nr)),a.dispose(),a.depthTexture=L?o:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let O=0;O<A.length;O++){const z=A[O];z.setSize&&z.setSize(R,b),L&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(o)}},this.begin=function(T,R){if(g||T.toneMapping===Ei&&A.length===0)return!1;if(M=R,R!==null){const b=R.width,L=R.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Ei,!0},this.hasRenderPass=function(){return y},this.end=function(T,R){T.toneMapping=m,g=!0;let b=a,L=l;for(let O=0;O<A.length;O++){const z=A[O];z.enabled!==!1&&(z.render(T,L,b,R),z.needsSwap!==!1&&(b=L,L=L===l?c:l))}if(u!==T.outputColorSpace||v!==T.toneMapping){u=T.outputColorSpace,v=T.toneMapping,h.defines={},Lt.getTransfer(u)===Wt&&(h.defines.SRGB_TRANSFER="");const O=rg[v];O&&(h.defines[O]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(M),T.render(d,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}const Wf=new Tn,Xf=new sr(1,1),qf=new Pf(1),$f=new Sf,Yf=new nh,Kf=new Cf,jc=[],Qc=[],eu=new Float32Array(16),tu=new Float32Array(9),nu=new Float32Array(4);function lr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=jc[s];if(r===void 0&&(r=new Float32Array(s),jc[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ta(n,e){let t=Qc[e];t===void 0&&(t=new Int32Array(e),Qc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ag(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function fg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;nu.set(i),n.uniformMatrix2fv(this.addr,!1,nu),cn(t,i)}}function dg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;tu.set(i),n.uniformMatrix3fv(this.addr,!1,tu),cn(t,i)}}function hg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;eu.set(i),n.uniformMatrix4fv(this.addr,!1,eu),cn(t,i)}}function pg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function vg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function Mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function na(n){return n.version===0&&(n.compareFunction=Mf,n.needsUpdate=!0),n}function bg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=na(Xf):r=Wf,t.setTexture2D(e||r,s)}function Sg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yf,s)}function wg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=na(qf):r=Kf,t.setTextureCube(e||r,s)}function Eg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$f,s)}function Tg(n){switch(n){case 5126:return ag;case 35664:return lg;case 35665:return cg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return hg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return _g;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Ag(n,e){n.uniform1fv(this.addr,e)}function Rg(n,e){const t=lr(e,this.size,2);n.uniform2fv(this.addr,t)}function Cg(n,e){const t=lr(e,this.size,3);n.uniform3fv(this.addr,t)}function Pg(n,e){const t=lr(e,this.size,4);n.uniform4fv(this.addr,t)}function Lg(n,e){const t=lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ig(n,e){const t=lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dg(n,e){const t=lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ng(n,e){n.uniform1iv(this.addr,e)}function Ug(n,e){n.uniform2iv(this.addr,e)}function zg(n,e){n.uniform3iv(this.addr,e)}function Fg(n,e){n.uniform4iv(this.addr,e)}function kg(n,e){n.uniform1uiv(this.addr,e)}function Og(n,e){n.uniform2uiv(this.addr,e)}function Bg(n,e){n.uniform3uiv(this.addr,e)}function Hg(n,e){n.uniform4uiv(this.addr,e)}function Gg(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=na(Xf):a=Wf;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Vg(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yf,r[a])}function Wg(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=na(qf):a=Kf;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Xg(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$f,r[a])}function qg(n){switch(n){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Pg;case 35674:return Lg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return zg;case 35669:case 35673:return Fg;case 5125:return kg;case 36294:return Og;case 36295:return Bg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}class $g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tg(t.type)}}class Yg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}}class Kg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const Fa=/(\w+)(\])?(\[|\.)?/g;function iu(n,e){n.seq.push(e),n.map[e.id]=e}function Jg(n,e,t){const i=n.name,s=i.length;for(Fa.lastIndex=0;;){const r=Fa.exec(i),a=Fa.lastIndex;let l=r[1];const c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){iu(t,o===void 0?new $g(l,n,e):new Yg(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new Kg(l),iu(t,h)),t=h}}}class Uo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);Jg(l,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function su(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Zg=37297;let jg=0;function Qg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const ru=new St;function ex(n){Lt._getMatrix(ru,Lt.workingColorSpace,n);const e=`mat3( ${ru.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(n)){case Xo:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return xt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ou(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Qg(n.getShaderSource(e),l)}else return r}function tx(n,e){const t=ex(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const nx={[rf]:"Linear",[of]:"Reinhard",[af]:"Cineon",[lf]:"ACESFilmic",[uf]:"AgX",[ff]:"Neutral",[cf]:"Custom"};function ix(n,e){const t=nx[e];return t===void 0?(xt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xo=new le;function sx(){Lt.getLuminanceCoefficients(xo);const n=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function ox(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ax(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Tr(n){return n!==""}function au(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(n){return n.replace(lx,cx)}function cx(n,e){const t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Il(t)}const ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cu(n){return n.replace(ux,fx)}function fx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const dx={[Cr]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function hx(n){return dx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const px={[Fr]:"ENVMAP_MODE_REFRACTION"};function mx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":px[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const gx={[$l]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function xx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":gx[n.combine]||"ENVMAP_BLENDING_NONE"}function vx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=hx(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=mx(t),h=xx(t),d=rx(t),p=ox(r),u=s.createProgram();let v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Tr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Tr).join(`
`),g.length>0&&(g+=`
`)):(v=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),g=[uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Tt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,tx("linearToOutputTexel",t.outputColorSpace),sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),a=Il(a),a=au(a,t),a=lu(a,t),l=Il(l),l=au(l,t),l=lu(l,t),a=cu(a),l=cu(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=m+v+a,A=m+g+l,y=su(s,s.VERTEX_SHADER,M),T=su(s,s.FRAGMENT_SHADER,A);s.attachShader(u,y),s.attachShader(u,T),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function R(z){if(n.debug.checkShaderErrors){const V=s.getProgramInfoLog(u)||"",H=s.getShaderInfoLog(y)||"",Q=s.getShaderInfoLog(T)||"",G=V.trim(),j=H.trim(),de=Q.trim();let te=!0,Ce=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,y,T);else{const ae=ou(s,y,"vertex"),Me=ou(s,T,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+ae+`
`+Me)}else G!==""?xt("WebGLProgram: Program Info Log:",G):(j===""||de==="")&&(Ce=!1);Ce&&(z.diagnostics={runnable:te,programLog:G,vertexShader:{log:j,prefix:v},fragmentShader:{log:de,prefix:g}})}s.deleteShader(y),s.deleteShader(T),b=new Uo(s,u),L=ax(s,u)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let L;this.getAttributes=function(){return L===void 0&&R(this),L};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(u,Zg)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=y,this.fragmentShader=T,this}let _x=0;class yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Mx(e),t.set(e,i)),i}}class Mx{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}}function bx(n){return n===Ts||n===Ho||n===Go}function Sx(n,e,t,i,s,r){const a=new wf,l=new yx,c=new Set,o=[],f=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function u(b,L,O,z,V,H){const Q=z.fog,G=V.geometry,j=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,de=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,te=e.get(b.envMap||j,de),Ce=d[b.type];let ae=i.precision;b.precision!==null&&(ae=i.getMaxPrecision(b.precision),ae!==b.precision&&xt("WebGLProgram.getParameters:",b.precision,"not supported, using",ae,"instead."));const Me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ge=Me!==void 0?Me.length:0;let De=0;G.morphAttributes.position!==void 0&&(De=1),G.morphAttributes.normal!==void 0&&(De=2),G.morphAttributes.color!==void 0&&(De=3);let Xe,_e,Ne,Fe;if(Ce){const ze=Mi[Ce];Xe=ze.vertexShader,_e=ze.fragmentShader}else{Xe=b.vertexShader,_e=b.fragmentShader;const ze=l.getVertexShaderStage(b),rt=l.getFragmentShaderStage(b);l.update(b,ze,rt),Ne=ze.id,Fe=rt.id}const Ge=n.getRenderTarget(),Ue=n.state.buffers.depth.getReversed(),Ye=V.isInstancedMesh===!0,dt=V.isBatchedMesh===!0,$e=!!b.map,st=!!b.matcap,gt=!!te,et=gt&&te.isPMREMTexture===!0,Pt=!!b.aoMap,Mt=!!b.lightMap,At=!!b.bumpMap&&b.wireframe===!1,_t=!!b.normalMap,Ht=!!b.displacementMap,He=!!b.emissiveMap,qe=!!b.metalnessMap,ot=!!b.roughnessMap,ut=b.anisotropy>0,ne=b.clearcoat>0,pt=b.diffuseRoughness>0,at=b.dispersion>0,J=b.retroreflectivity>0,X=b.iridescence>0,me=b.sheen>0,ye=b.transmission>0,be=ut&&!!b.anisotropyMap,F=ne&&!!b.clearcoatMap,P=ne&&!!b.clearcoatNormalMap,ee=ne&&!!b.clearcoatRoughnessMap,we=pt&&!!b.diffuseRoughnessMap,Te=X&&!!b.iridescenceMap,Be=X&&!!b.iridescenceThicknessMap,Pe=me&&!!b.sheenColorMap,re=me&&!!b.sheenRoughnessMap,w=!!b.specularMap,B=!!b.specularColorMap,I=!!b.specularIntensityMap,K=ye&&!!b.transmissionMap,$=ye&&!!b.thicknessMap,ce=!!b.gradientMap,xe=!!b.alphaMap,Z=b.alphaTest>0,Ee=!!b.alphaHash,Ve=!!b.extensions;let Re=Ei;b.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Re=n.toneMapping);const We=et?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,ke={shaderID:Ce,shaderType:b.type,shaderName:b.name,vertexShader:Xe,fragmentShader:_e,defines:b.defines,customVertexShaderID:Ne,customFragmentShaderID:Fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:ae,batching:dt,batchingColor:dt&&V._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&V.instanceColor!==null,instancingMorph:Ye&&V.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:$e,matcap:st,envMap:gt,envMapMode:gt&&te.mapping,envMapPMREM:et,envMapMaxLod:et?We.length-1:null,envMapSize:et?We[0].width:null,aoMap:Pt,lightMap:Mt,bumpMap:At,normalMap:_t,displacementMap:Ht,emissiveMap:He,normalMapObjectSpace:_t&&b.normalMapType===Ud,normalMapTangentSpace:_t&&b.normalMapType===Vo,packedNormalMap:_t&&b.normalMapType===Vo&&bx(b.normalMap.format),metalnessMap:qe,roughnessMap:ot,anisotropy:ut,anisotropyMap:be,clearcoat:ne,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:ee,diffuseRoughness:pt,diffuseRoughnessMap:we,dispersion:at,retroreflection:J,iridescence:X,iridescenceMap:Te,iridescenceThicknessMap:Be,sheen:me,sheenColorMap:Pe,sheenRoughnessMap:re,specularMap:w,specularColorMap:B,specularIntensityMap:I,transmission:ye,transmissionMap:K,thicknessMap:$,gradientMap:ce,opaque:b.transparent===!1&&b.blending===Pr&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:Z,alphaHash:Ee,combine:b.combine,mapUv:$e&&p(b.map.channel),aoMapUv:Pt&&p(b.aoMap.channel),lightMapUv:Mt&&p(b.lightMap.channel),bumpMapUv:At&&p(b.bumpMap.channel),normalMapUv:_t&&p(b.normalMap.channel),displacementMapUv:Ht&&p(b.displacementMap.channel),emissiveMapUv:He&&p(b.emissiveMap.channel),metalnessMapUv:qe&&p(b.metalnessMap.channel),roughnessMapUv:ot&&p(b.roughnessMap.channel),anisotropyMapUv:be&&p(b.anisotropyMap.channel),clearcoatMapUv:F&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(b.sheenRoughnessMap.channel),specularMapUv:w&&p(b.specularMap.channel),specularColorMapUv:B&&p(b.specularColorMap.channel),specularIntensityMapUv:I&&p(b.specularIntensityMap.channel),transmissionMapUv:K&&p(b.transmissionMap.channel),thicknessMapUv:$&&p(b.thicknessMap.channel),alphaMapUv:xe&&p(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(_t||ut),vertexNormals:!!G.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!G.attributes.uv&&($e||xe),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||G.attributes.normal===void 0&&_t===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ue,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:De,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:H.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:$e&&b.map.isVideoTexture===!0&&Lt.getTransfer(b.map.colorSpace)===Wt,decodeVideoTextureEmissive:He&&b.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(b.emissiveMap.colorSpace)===Wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zi,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function v(b){const L=[];if(b.shaderID?L.push(b.shaderID):(L.push(b.customVertexShaderID),L.push(b.customFragmentShaderID)),b.defines!==void 0)for(const O in b.defines)L.push(O),L.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(g(L,b),m(L,b),L.push(n.outputColorSpace)),L.push(b.customProgramCacheKey),L.join()}function g(b,L){b.push(L.precision),b.push(L.outputColorSpace),b.push(L.envMapMode),b.push(L.envMapPMREM),b.push(L.envMapMaxLod),b.push(L.envMapSize),b.push(L.mapUv),b.push(L.alphaMapUv),b.push(L.lightMapUv),b.push(L.aoMapUv),b.push(L.bumpMapUv),b.push(L.normalMapUv),b.push(L.displacementMapUv),b.push(L.emissiveMapUv),b.push(L.metalnessMapUv),b.push(L.roughnessMapUv),b.push(L.anisotropyMapUv),b.push(L.clearcoatMapUv),b.push(L.clearcoatNormalMapUv),b.push(L.clearcoatRoughnessMapUv),b.push(L.diffuseRoughnessMapUv),b.push(L.iridescenceMapUv),b.push(L.iridescenceThicknessMapUv),b.push(L.sheenColorMapUv),b.push(L.sheenRoughnessMapUv),b.push(L.specularMapUv),b.push(L.specularColorMapUv),b.push(L.specularIntensityMapUv),b.push(L.transmissionMapUv),b.push(L.thicknessMapUv),b.push(L.combine),b.push(L.fogExp2),b.push(L.sizeAttenuation),b.push(L.morphTargetsCount),b.push(L.numSunLights),b.push(L.numDirLights),b.push(L.numPointLights),b.push(L.numSpotLights),b.push(L.numSpotLightMaps),b.push(L.numHemiLights),b.push(L.numRectAreaLights),b.push(L.numSunLightShadows),b.push(L.numDirLightShadows),b.push(L.numPointLightShadows),b.push(L.numSpotLightShadows),b.push(L.numSpotLightShadowsWithMaps),b.push(L.numLightProbes),b.push(L.numLightProbeGrids),b.push(L.shadowMapType),b.push(L.toneMapping),b.push(L.numClippingPlanes),b.push(L.numClipIntersection),b.push(L.depthPacking)}function m(b,L){a.disableAll(),L.instancing&&a.enable(0),L.instancingColor&&a.enable(1),L.instancingMorph&&a.enable(2),L.matcap&&a.enable(3),L.envMap&&a.enable(4),L.normalMapObjectSpace&&a.enable(5),L.normalMapTangentSpace&&a.enable(6),L.clearcoat&&a.enable(7),L.iridescence&&a.enable(8),L.alphaTest&&a.enable(9),L.vertexColors&&a.enable(10),L.vertexAlphas&&a.enable(11),L.vertexUv1s&&a.enable(12),L.vertexUv2s&&a.enable(13),L.vertexUv3s&&a.enable(14),L.vertexTangents&&a.enable(15),L.anisotropy&&a.enable(16),L.alphaHash&&a.enable(17),L.batching&&a.enable(18),L.dispersion&&a.enable(19),L.retroreflection&&a.enable(24),L.diffuseRoughness&&a.enable(25),L.batchingColor&&a.enable(20),L.gradientMap&&a.enable(21),L.packedNormalMap&&a.enable(22),L.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),L.fog&&a.enable(0),L.useFog&&a.enable(1),L.flatShading&&a.enable(2),L.logarithmicDepthBuffer&&a.enable(3),L.reversedDepthBuffer&&a.enable(4),L.skinning&&a.enable(5),L.morphTargets&&a.enable(6),L.morphNormals&&a.enable(7),L.morphColors&&a.enable(8),L.premultipliedAlpha&&a.enable(9),L.shadowMapEnabled&&a.enable(10),L.doubleSided&&a.enable(11),L.flipSided&&a.enable(12),L.useDepthPacking&&a.enable(13),L.dithering&&a.enable(14),L.transmission&&a.enable(15),L.sheen&&a.enable(16),L.opaque&&a.enable(17),L.pointsUvs&&a.enable(18),L.decodeVideoTexture&&a.enable(19),L.decodeVideoTextureEmissive&&a.enable(20),L.alphaToCoverage&&a.enable(21),L.numLightProbeGrids>0&&a.enable(22),L.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function M(b){const L=d[b.type];let O;if(L){const z=Mi[L];O=Xh.clone(z.uniforms)}else O=b.uniforms;return O}function A(b,L){let O=f.get(L);return O!==void 0?++O.usedTimes:(O=new vx(n,L,b,s),o.push(O),f.set(L,O)),O}function y(b){if(--b.usedTimes===0){const L=o.indexOf(b);o[L]=o[o.length-1],o.pop(),f.delete(b.cacheKey),b.destroy()}}function T(b){l.remove(b)}function R(){l.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:M,acquireProgram:A,releaseProgram:y,releaseShaderCache:T,programs:o,dispose:R}}function wx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ex(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function fu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function du(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,u,v,g,m){let M=n[e];return M===void 0?(M={id:d.id,object:d,geometry:p,material:u,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[e]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=u,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=g,M.group=m),e++,M}function c(d,p,u,v,g,m,M){M.reversedDepth===!0&&(g=-g);const A=l(d,p,u,v,g,m);u.transmission>0?i.push(A):u.transparent===!0?s.push(A):t.push(A)}function o(d,p,u,v,g,m){const M=l(d,p,u,v,g,m);u.transmission>0?i.unshift(M):u.transparent===!0?s.unshift(M):t.unshift(M)}function f(d,p){t.length>1&&t.sort(d||Ex),i.length>1&&i.sort(p||fu),s.length>1&&s.sort(p||fu)}function h(){for(let d=e,p=n.length;d<p;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:h,sort:f}}function Tx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new du,n.set(i,[a])):s>=r.length?(a=new du,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ax(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new vt};break;case"SpotLight":t={position:new le,direction:new le,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new le,halfWidth:new le,halfHeight:new le};break}return n[e.id]=t,t}}}function Rx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Cx=0;function Px(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Lx(n){const e=new Ax,t=Rx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new le);const s=new le,r=new zt,a=new zt;function l(o){let f=0,h=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let p=0,u=0,v=0,g=0,m=0,M=0,A=0,y=0,T=0,R=0,b=0,L=0,O=0,z=0;o.sort(Px);for(let H=0,Q=o.length;H<Q;H++){const G=o[H],j=G.color,de=G.intensity,te=G.distance;let Ce=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Ts?Ce=G.shadow.map.texture:Ce=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)f+=j.r*de,h+=j.g*de,d+=j.b*de;else if(G.isLightProbe){for(let ae=0;ae<9;ae++)i.probe[ae].addScaledVector(G.sh.coefficients[ae],de);z++}else if(G.isSunLight){const ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const Me=G.shadow,ge=t.get(G);ge.shadowIntensity=Me.intensity,ge.shadowBias=Me.bias,ge.shadowNormalBias=Me.normalBias,ge.shadowRadius=Me.radius,ge.shadowMapSize.copy(Me.mapSize).multiply(Me.getFrameExtents()),i.sunShadow[u]=ge,i.sunShadowMap[u]=Ce;const De=Me.getViewportCount();for(let Xe=0;Xe<De;Xe++)i.sunShadowMatrix[v+Xe]=Me.getMatrix(Xe),i.sunShadowCascade[v+Xe]=Me._cascadeData[Xe];v+=De,u++}i.sun[p]=ae,p++}else if(G.isDirectionalLight){const ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const Me=G.shadow,ge=t.get(G);ge.shadowIntensity=Me.intensity,ge.shadowBias=Me.bias,ge.shadowNormalBias=Me.normalBias,ge.shadowRadius=Me.radius,ge.shadowMapSize=Me.mapSize,i.directionalShadow[g]=ge,i.directionalShadowMap[g]=Ce,i.directionalShadowMatrix[g]=G.shadow.matrix,T++}i.directional[g]=ae,g++}else if(G.isSpotLight){const ae=e.get(G);ae.position.setFromMatrixPosition(G.matrixWorld),ae.color.copy(j).multiplyScalar(de),ae.distance=te,ae.coneCos=Math.cos(G.angle),ae.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ae.decay=G.decay,i.spot[M]=ae;const Me=G.shadow;if(G.map&&(i.spotLightMap[L]=G.map,L++,Me.updateMatrices(G),G.castShadow&&O++),i.spotLightMatrix[M]=Me.matrix,G.castShadow){const ge=t.get(G);ge.shadowIntensity=Me.intensity,ge.shadowBias=Me.bias,ge.shadowNormalBias=Me.normalBias,ge.shadowRadius=Me.radius,ge.shadowMapSize=Me.mapSize,i.spotShadow[M]=ge,i.spotShadowMap[M]=Ce,b++}M++}else if(G.isRectAreaLight){const ae=e.get(G);ae.color.copy(j).multiplyScalar(de),ae.halfWidth.set(G.width*.5,0,0),ae.halfHeight.set(0,G.height*.5,0),i.rectArea[A]=ae,A++}else if(G.isPointLight){const ae=e.get(G);if(ae.color.copy(G.color).multiplyScalar(G.intensity),ae.distance=G.distance,ae.decay=G.decay,G.castShadow){const Me=G.shadow,ge=t.get(G);ge.shadowIntensity=Me.intensity,ge.shadowBias=Me.bias,ge.shadowNormalBias=Me.normalBias,ge.shadowRadius=Me.radius,ge.shadowMapSize=Me.mapSize,ge.shadowCameraNear=Me.camera.near,ge.shadowCameraFar=Me.camera.far,i.pointShadow[m]=ge,i.pointShadowMap[m]=Ce,i.pointShadowMatrix[m]=G.shadow.matrix,R++}i.point[m]=ae,m++}else if(G.isHemisphereLight){const ae=e.get(G);ae.skyColor.copy(G.color).multiplyScalar(de),ae.groundColor.copy(G.groundColor).multiplyScalar(de),i.hemi[y]=ae,y++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Qe.LTC_FLOAT_1,i.rectAreaLTC2=Qe.LTC_FLOAT_2):(i.rectAreaLTC1=Qe.LTC_HALF_1,i.rectAreaLTC2=Qe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const V=i.hash;(V.sunLength!==p||V.directionalLength!==g||V.pointLength!==m||V.spotLength!==M||V.rectAreaLength!==A||V.hemiLength!==y||V.numSunShadows!==u||V.numDirectionalShadows!==T||V.numPointShadows!==R||V.numSpotShadows!==b||V.numSpotMaps!==L||V.numLightProbes!==z)&&(i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=A,i.point.length=m,i.hemi.length=y,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+L-O,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=z,V.sunLength=p,V.directionalLength=g,V.pointLength=m,V.spotLength=M,V.rectAreaLength=A,V.hemiLength=y,V.numSunShadows=u,V.numDirectionalShadows=T,V.numPointShadows=R,V.numSpotShadows=b,V.numSpotMaps=L,V.numLightProbes=z,i.version=Cx++)}function c(o,f){let h=0,d=0,p=0,u=0,v=0,g=0;const m=f.matrixWorldInverse;for(let M=0,A=o.length;M<A;M++){const y=o[M];if(y.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),h++}else if(y.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(y.isSpotLight){const T=i.spot[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function hu(n){const e=new Lx(n),t=[],i=[],s=[];function r(h){f.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function o(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Ix(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new hu(n),e.set(s,[l])):r>=a.length?(l=new hu(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ux=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],zx=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],pu=new zt,xr=new le,ka=new le;function Fx(n,e,t){let i=new ir;const s=new ft,r=new ft,a=new Qt,l=new Jh,c=new Zh,o={},f=t.maxTextureSize,h={[Es]:Ln,[Ln]:Es,[zi]:zi},d=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Dx,fragmentShader:Nx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const u=new rn;u.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Et(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let m=this.type;this.render=function(R,b,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===dd&&(xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);const O=n.getRenderTarget(),z=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Qs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Q=m!==this.type;Q&&b.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(j=>j.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,j=R.length;G<j;G++){const de=R[G],te=de.shadow;if(te===void 0){xt("WebGLShadowMap:",de,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);const Ce=te.getFrameExtents();s.multiply(Ce),r.copy(te.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Ce.x),s.x=r.x*Ce.x,te.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Ce.y),s.y=r.y*Ce.y,te.mapSize.y=r.y));const ae=n.state.buffers.depth.getReversed();if(te.camera._reversedDepth=ae,te.map===null||Q===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===Er){if(de.isPointLight){xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new kn(s.x,s.y,{format:Ts,type:hi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),te.map.texture.name=de.name+".shadowMap",te.map.depthTexture=new sr(s.x,s.y,Wn),te.map.depthTexture.name=de.name+".shadowMapDepth",te.map.depthTexture.format=as,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=xn,te.map.depthTexture.magFilter=xn}else de.isPointLight?(te.map=new ac(s.x),te.map.depthTexture=new Pf(s.x,di)):(te.map=new kn(s.x,s.y),te.map.depthTexture=new sr(s.x,s.y,di)),te.map.depthTexture.name=de.name+".shadowMap",te.map.depthTexture.format=as,this.type===Cr?(te.map.depthTexture.compareFunction=ae?yf:_f,te.map.depthTexture.minFilter=Fn,te.map.depthTexture.magFilter=Fn):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=xn,te.map.depthTexture.magFilter=xn);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==s.x||te.map.height!==s.y)&&te.map.setSize(s.x,s.y);const Me=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();de.isPointLight!==!0&&te.updateMatrices(de,L);const ge=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:L.layers;for(let De=0;De<Me;De++){const Xe=te.getCamera(De);if(de.isPointLight){const _e=te.camera,Ne=te.matrix,Fe=de.distance||_e.far;Fe!==_e.far&&(_e.far=Fe,_e.updateProjectionMatrix()),xr.setFromMatrixPosition(de.matrixWorld),_e.position.copy(xr),ka.copy(_e.position),ka.add(Ux[De]),_e.up.copy(zx[De]),_e.lookAt(ka),_e.updateMatrixWorld(),Ne.makeTranslation(-xr.x,-xr.y,-xr.z),pu.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),te._frustum.setFromProjectionMatrix(pu,_e.coordinateSystem,_e.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)n.setRenderTarget(te.map,De),n.clear();else{De===0&&(n.setRenderTarget(te.map),n.clear());const _e=te.getViewport(De);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),H.viewport(a)}i=te.getFrustum(De),y(b,L,Xe,de,ge,this.type)}te.isPointLightShadow!==!0&&this.type===Er&&M(te,L),te.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,z,V)};function M(R,b){const L=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new kn(s.x,s.y,{format:Ts,type:hi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(b,null,L,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(b,null,L,p,v,null)}function A(R,b,L,O){let z=null;const V=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)z=V;else if(z=L.isPointLight===!0?c:l,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const H=z.uuid,Q=b.uuid;let G=o[H];G===void 0&&(G={},o[H]=G);let j=G[Q];j===void 0&&(j=z.clone(),G[Q]=j,b.addEventListener("dispose",T)),z=j}if(z.visible=b.visible,z.wireframe=b.wireframe,O===Er?z.side=b.shadowSide!==null?b.shadowSide:b.side:z.side=b.shadowSide!==null?b.shadowSide:h[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,L.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const H=n.properties.get(z);H.light=L}return z}function y(R,b,L,O,z,V){if(R.visible===!1)return;if(R.layers.test(z)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&V===Er)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const G=e.update(R),j=R.material;if(Array.isArray(j)){const de=G.groups;for(let te=0,Ce=de.length;te<Ce;te++){const ae=de[te],Me=j[ae.materialIndex];if(Me&&Me.visible){const ge=A(R,Me,O,V);R.onBeforeShadow(n,R,b,L,G,ge,ae),n.renderBufferDirect(L,null,G,ge,R,ae),R.onAfterShadow(n,R,b,L,G,ge,ae)}}}else if(j.visible){const de=A(R,j,O,V);R.onBeforeShadow(n,R,b,L,G,de,null),n.renderBufferDirect(L,null,G,de,R,null),R.onAfterShadow(n,R,b,L,G,de,null)}}const Q=R.children;for(let G=0,j=Q.length;G<j;G++)y(Q[G],b,L,O,z,V)}function T(R){R.target.removeEventListener("dispose",T);for(const L in o){const O=o[L],z=R.target.uuid;z in O&&(O[z].dispose(),delete O[z])}}}function kx(n,e){function t(){let I=!1;const K=new Qt;let $=null;const ce=new Qt(0,0,0,0);return{setMask:function(xe){$!==xe&&!I&&(n.colorMask(xe,xe,xe,xe),$=xe)},setLocked:function(xe){I=xe},setClear:function(xe,Z,Ee,Ve,Re){Re===!0&&(xe*=Ve,Z*=Ve,Ee*=Ve),K.set(xe,Z,Ee,Ve),ce.equals(K)===!1&&(n.clearColor(xe,Z,Ee,Ve),ce.copy(K))},reset:function(){I=!1,$=null,ce.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,$=null,ce=null,xe=null;return{setReversed:function(Z){if(K!==Z){const Ee=e.get("EXT_clip_control");Z?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),K=Z;const Ve=xe;xe=null,this.setClear(Ve)}},getReversed:function(){return K},setTest:function(Z){Z?Ue(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(Z){$!==Z&&!I&&(n.depthMask(Z),$=Z)},setFunc:function(Z){if(K&&(Z=qd[Z]),ce!==Z){switch(Z){case $a:n.depthFunc(n.NEVER);break;case Ya:n.depthFunc(n.ALWAYS);break;case Ka:n.depthFunc(n.LESS);break;case zr:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Z}},setLocked:function(Z){I=Z},setClear:function(Z){xe!==Z&&(xe=Z,K&&(Z=1-Z),n.clearDepth(Z))},reset:function(){I=!1,$=null,ce=null,xe=null,K=!1}}}function s(){let I=!1,K=null,$=null,ce=null,xe=null,Z=null,Ee=null,Ve=null,Re=null;return{setTest:function(We){I||(We?Ue(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(We){K!==We&&!I&&(n.stencilMask(We),K=We)},setFunc:function(We,ke,ze){($!==We||ce!==ke||xe!==ze)&&(n.stencilFunc(We,ke,ze),$=We,ce=ke,xe=ze)},setOp:function(We,ke,ze){(Z!==We||Ee!==ke||Ve!==ze)&&(n.stencilOp(We,ke,ze),Z=We,Ee=ke,Ve=ze)},setLocked:function(We){I=We},setClear:function(We){Re!==We&&(n.clearStencil(We),Re=We)},reset:function(){I=!1,K=null,$=null,ce=null,xe=null,Z=null,Ee=null,Ve=null,Re=null}}}const r=new t,a=new i,l=new s;let c={};const o=new WeakMap;let f={},h={},d={},p=new WeakMap,u=[],v=null,g=!1,m=null,M=null,A=null,y=null,T=null,R=null,b=null,L=new vt(0,0,0),O=0,z=!1,V=null,H=null,Q=null,G=null,j=null;const de=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let te=!1,Ce=0;const ae=n.getParameter(n.VERSION);ae.indexOf("WebGL")!==-1?(Ce=parseFloat(/^WebGL (\d)/.exec(ae)[1]),te=Ce>=1):ae.indexOf("OpenGL ES")!==-1&&(Ce=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),te=Ce>=2);let Me=null,ge={};const De=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),_e=new Qt().fromArray(De),Ne=new Qt().fromArray(Xe);function Fe(I,K,$,ce){const xe=new Uint8Array(4),Z=n.createTexture();n.bindTexture(I,Z),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ee=0;Ee<$;Ee++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(K+Ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Z}const Ge={};Ge[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ue(n.DEPTH_TEST),a.setFunc(zr),At(!1),_t(dc),Ue(n.CULL_FACE),Pt(Qs);function Ue(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function Ye(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function dt(I,K){return d[I]!==K?(n.bindFramebuffer(I,K),d[I]=K,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=K),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=K),!0):!1}function $e(I,K){let $=u,ce=!1;if(I){$=p.get(K),$===void 0&&($=[],p.set(K,$));const xe=I.textures;if($.length!==xe.length||$[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,Ee=xe.length;Z<Ee;Z++)$[Z]=n.COLOR_ATTACHMENT0+Z;$.length=xe.length,ce=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ce=!0);ce&&n.drawBuffers($)}function st(I){return v!==I?(n.useProgram(I),v=I,!0):!1}const gt={[Ys]:n.FUNC_ADD,[pd]:n.FUNC_SUBTRACT,[md]:n.FUNC_REVERSE_SUBTRACT};gt[gd]=n.MIN,gt[xd]=n.MAX;const et={[vd]:n.ZERO,[_d]:n.ONE,[yd]:n.SRC_COLOR,[nf]:n.SRC_ALPHA,[Td]:n.SRC_ALPHA_SATURATE,[wd]:n.DST_COLOR,[bd]:n.DST_ALPHA,[Md]:n.ONE_MINUS_SRC_COLOR,[sf]:n.ONE_MINUS_SRC_ALPHA,[Ed]:n.ONE_MINUS_DST_COLOR,[Sd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Pd]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(I,K,$,ce,xe,Z,Ee,Ve,Re,We){if(I===Qs){g===!0&&(Ye(n.BLEND),g=!1);return}if(g===!1&&(Ue(n.BLEND),g=!0),I!==hd){if(I!==m||We!==z){if((M!==Ys||T!==Ys)&&(n.blendEquation(n.FUNC_ADD),M=Ys,T=Ys),We)switch(I){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.ONE,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",I);break}else switch(I){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",I);break}A=null,y=null,R=null,b=null,L.set(0,0,0),O=0,m=I,z=We}return}xe=xe||K,Z=Z||$,Ee=Ee||ce,(K!==M||xe!==T)&&(n.blendEquationSeparate(gt[K],gt[xe]),M=K,T=xe),($!==A||ce!==y||Z!==R||Ee!==b)&&(n.blendFuncSeparate(et[$],et[ce],et[Z],et[Ee]),A=$,y=ce,R=Z,b=Ee),(Ve.equals(L)===!1||Re!==O)&&(n.blendColor(Ve.r,Ve.g,Ve.b,Re),L.copy(Ve),O=Re),m=I,z=!1}function Mt(I,K){I.side===zi?Ye(n.CULL_FACE):Ue(n.CULL_FACE);let $=I.side===Ln;K&&($=!$),At($),I.blending===Pr&&I.transparent===!1?Pt(Qs):Pt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const ce=I.stencilWrite;l.setTest(ce),ce&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),He(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(I){V!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),V=I)}function _t(I){I!==ud?(Ue(n.CULL_FACE),I!==H&&(I===dc?n.cullFace(n.BACK):I===fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),H=I}function Ht(I){I!==Q&&(te&&n.lineWidth(I),Q=I)}function He(I,K,$){I?(Ue(n.POLYGON_OFFSET_FILL),(G!==K||j!==$)&&(G=K,j=$,a.getReversed()&&(K=-K,$=-$),n.polygonOffset(K,$))):Ye(n.POLYGON_OFFSET_FILL)}function qe(I){I?Ue(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function ot(I){I===void 0&&(I=n.TEXTURE0+de-1),Me!==I&&(n.activeTexture(I),Me=I)}function ut(I,K,$){$===void 0&&(Me===null?$=n.TEXTURE0+de-1:$=Me);let ce=ge[$];ce===void 0&&(ce={type:void 0,texture:void 0},ge[$]=ce),(ce.type!==I||ce.texture!==K)&&(Me!==$&&(n.activeTexture($),Me=$),n.bindTexture(I,K||Ge[I]),ce.type=I,ce.texture=K)}function ne(){const I=ge[Me];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pt(){try{n.compressedTexImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function J(){try{n.texSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function X(){try{n.texSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function me(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ye(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function be(){try{n.texStorage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function F(){try{n.texStorage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function P(){try{n.texImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ee(){try{n.texImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function we(I){return h[I]!==void 0?h[I]:n.getParameter(I)}function Te(I,K){h[I]!==K&&(n.pixelStorei(I,K),h[I]=K)}function Be(I){_e.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),_e.copy(I))}function Pe(I){Ne.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ne.copy(I))}function re(I,K){let $=o.get(K);$===void 0&&($=new WeakMap,o.set(K,$));let ce=$.get(I);ce===void 0&&(ce=n.getUniformBlockIndex(K,I.name),n.uniformBlockBinding(K,ce,ce),$.set(I,ce))}function w(I,K,$){const xe=o.get(K).get(I);c[xe]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,$),c[xe]=$)}function B(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},Me=null,ge={},d={},c={},p=new WeakMap,u=[],v=null,g=!1,m=null,M=null,A=null,y=null,T=null,R=null,b=null,L=new vt(0,0,0),O=0,z=!1,V=null,H=null,Q=null,G=null,j=null,_e.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Ue,disable:Ye,bindFramebuffer:dt,drawBuffers:$e,useProgram:st,setBlending:Pt,setMaterial:Mt,setFlipSided:At,setCullFace:_t,setLineWidth:Ht,setPolygonOffset:He,setScissorTest:qe,activeTexture:ot,bindTexture:ut,unbindTexture:ne,compressedTexImage2D:pt,compressedTexImage3D:at,texImage2D:P,texImage3D:ee,pixelStorei:Te,getParameter:we,updateUBOMapping:re,uniformBlockBinding:w,texStorage2D:be,texStorage3D:F,texSubImage2D:J,texSubImage3D:X,compressedTexSubImage2D:me,compressedTexSubImage3D:ye,scissor:Be,viewport:Pe,reset:B}}function Ox(n,e,t,i,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new ft,f=new WeakMap,h=new Set;let d;const p=new WeakMap,u=new Set,v=new FinalizationRegistry(F=>u.delete(F));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,P){return g?new OffscreenCanvas(F,P):qo("canvas")}function M(F,P,ee){let we=1;const Te=be(F);if((Te.width>ee||Te.height>ee)&&(we=ee/Math.max(Te.width,Te.height)),we<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Be=Math.floor(we*Te.width),Pe=Math.floor(we*Te.height);d===void 0&&(d=m(Be,Pe));const re=P?m(Be,Pe):d;return re.width=Be,re.height=Pe,re.getContext("2d").drawImage(F,0,0,Be,Pe),xt("WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+Be+"x"+Pe+")."),re}else return"data"in F&&xt("WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),F;return F}function A(F){return F.generateMipmaps}function y(F){n.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(F,P,ee,we,Te,Be=!1){if(F!==null){if(n[F]!==void 0)return n[F];xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Pe;we&&(Pe=e.get("EXT_texture_norm16"),Pe||xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=P;if(P===n.RED&&(ee===n.FLOAT&&(re=n.R32F),ee===n.HALF_FLOAT&&(re=n.R16F),ee===n.UNSIGNED_BYTE&&(re=n.R8),ee===n.UNSIGNED_SHORT&&Pe&&(re=Pe.R16_EXT),ee===n.SHORT&&Pe&&(re=Pe.R16_SNORM_EXT)),P===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(re=n.R8UI),ee===n.UNSIGNED_SHORT&&(re=n.R16UI),ee===n.UNSIGNED_INT&&(re=n.R32UI),ee===n.BYTE&&(re=n.R8I),ee===n.SHORT&&(re=n.R16I),ee===n.INT&&(re=n.R32I)),P===n.RG&&(ee===n.FLOAT&&(re=n.RG32F),ee===n.HALF_FLOAT&&(re=n.RG16F),ee===n.UNSIGNED_BYTE&&(re=n.RG8),ee===n.UNSIGNED_SHORT&&Pe&&(re=Pe.RG16_EXT),ee===n.SHORT&&Pe&&(re=Pe.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(re=n.RG8UI),ee===n.UNSIGNED_SHORT&&(re=n.RG16UI),ee===n.UNSIGNED_INT&&(re=n.RG32UI),ee===n.BYTE&&(re=n.RG8I),ee===n.SHORT&&(re=n.RG16I),ee===n.INT&&(re=n.RG32I)),P===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(re=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(re=n.RGB16UI),ee===n.UNSIGNED_INT&&(re=n.RGB32UI),ee===n.BYTE&&(re=n.RGB8I),ee===n.SHORT&&(re=n.RGB16I),ee===n.INT&&(re=n.RGB32I)),P===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),ee===n.UNSIGNED_INT&&(re=n.RGBA32UI),ee===n.BYTE&&(re=n.RGBA8I),ee===n.SHORT&&(re=n.RGBA16I),ee===n.INT&&(re=n.RGBA32I)),P===n.RGB&&(ee===n.UNSIGNED_SHORT&&Pe&&(re=Pe.RGB16_EXT),ee===n.SHORT&&Pe&&(re=Pe.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),P===n.RGBA){const w=Be?Xo:Lt.getTransfer(Te);ee===n.FLOAT&&(re=n.RGBA32F),ee===n.HALF_FLOAT&&(re=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(re=w===Wt?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Pe&&(re=Pe.RGBA16_EXT),ee===n.SHORT&&Pe&&(re=Pe.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function b(F,P){let ee;return F?P===null||P===di||P===nr?ee=n.DEPTH24_STENCIL8:P===Wn?ee=n.DEPTH32F_STENCIL8:P===Or&&(ee=n.DEPTH24_STENCIL8,xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===di||P===nr?ee=n.DEPTH_COMPONENT24:P===Wn?ee=n.DEPTH_COMPONENT32F:P===Or&&(ee=n.DEPTH_COMPONENT16),ee}function L(F,P){return A(F)===!0||F.isFramebufferTexture&&F.minFilter!==xn&&F.minFilter!==Fn?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function O(F){const P=new WeakRef(F);i.get(F).__ref=P,u.add(P),v.register(F,P,P)}function z(F){const P=i.get(F).__ref;P!==void 0&&(u.delete(P),v.unregister(P))}function V(F){Q(F.target)}function H(F){G(F.target)}function Q(F){F.removeEventListener("dispose",V),z(F),de(F),F.isVideoTexture&&f.delete(F),F.isHTMLTexture&&h.delete(F)}function G(F){F.removeEventListener("dispose",H),z(F),Ce(F)}function j(){for(const F of u){const P=F.deref();P!==void 0&&(P.isRenderTarget===!0?G(P):Q(P))}u.clear(),h.clear()}function de(F){const P=i.get(F);if(P.__webglInit===void 0)return;const ee=F.source,we=p.get(ee);if(we){const Te=we[P.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&te(F),Object.keys(we).length===0&&p.delete(ee)}i.remove(F)}function te(F){const P=i.get(F);n.deleteTexture(P.__webglTexture);const ee=F.source,we=p.get(ee);delete we[P.__cacheKey],a.memory.textures--}function Ce(F){const P=i.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();const ee=F.depthTexture;if(ee&&ee.renderTarget===F&&Q(ee),F.isWebGLCubeRenderTarget)for(let Te=0;Te<6;Te++){if(Array.isArray(P.__webglFramebuffer[Te]))for(let Be=0;Be<P.__webglFramebuffer[Te].length;Be++)n.deleteFramebuffer(P.__webglFramebuffer[Te][Be]);else n.deleteFramebuffer(P.__webglFramebuffer[Te]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[Te])}else{if(Array.isArray(P.__webglFramebuffer))for(let Te=0;Te<P.__webglFramebuffer.length;Te++)n.deleteFramebuffer(P.__webglFramebuffer[Te]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Te=0;Te<P.__webglColorRenderbuffer.length;Te++)P.__webglColorRenderbuffer[Te]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[Te]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const we=F.textures;for(let Te=0,Be=we.length;Te<Be;Te++){const Pe=i.get(we[Te]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),a.memory.textures--),i.remove(we[Te])}i.remove(F)}let ae=0;function Me(){ae=0}function ge(){return ae}function De(F){ae=F}function Xe(){const F=ae;return F>=s.maxTextures&&xt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),ae+=1,F}function _e(F){const P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function Ne(F,P){const ee=i.get(F);if(F.isVideoTexture&&me(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){const we=F.image;if(we===null)xt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(ee,F,P);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+P)}function Fe(F,P){const ee=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){Mt(ee,F,P);return}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+P)}function Ge(F,P){const ee=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){Mt(ee,F,P);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+P)}function Ue(F,P){const ee=i.get(F);if(F.version>0&&ee.__version!==F.version){At(ee,F,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+P)}const Ye={[kr]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},dt={[xn]:n.NEAREST,[Dd]:n.NEAREST_MIPMAP_NEAREST,[qr]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[oa]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},$e={[Fd]:n.NEVER,[Mf]:n.ALWAYS,[kd]:n.LESS,[_f]:n.LEQUAL,[Od]:n.EQUAL,[yf]:n.GEQUAL,[Bd]:n.GREATER,[Hd]:n.NOTEQUAL};function st(F,P){if(P.type===Wn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Fn||P.magFilter===oa||P.magFilter===qr||P.magFilter===Hi||P.minFilter===Fn||P.minFilter===oa||P.minFilter===qr||P.minFilter===Hi)&&xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Ye[P.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Ye[P.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Ye[P.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,dt[P.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,dt[P.minFilter]),P.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,$e[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===xn||P.minFilter!==qr&&P.minFilter!==Hi||P.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function gt(F,P){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",V),O(P));const we=P.source;let Te=p.get(we);Te===void 0&&(Te={},p.set(we,Te));const Be=_e(P);if(Be!==F.__cacheKey){Te[Be]===void 0&&(Te[Be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),Te[Be].usedTimes++;const Pe=Te[F.__cacheKey];Pe!==void 0&&(Te[F.__cacheKey].usedTimes--,Pe.usedTimes===0&&te(P)),F.__cacheKey=Be,F.__webglTexture=Te[Be].texture}return ee}function et(F,P,ee){return Math.floor(Math.floor(F/ee)/P)}function Pt(F,P,ee,we){const Be=F.updateRanges;if(Be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,ee,we,P.data);else{Be.sort((I,K)=>I.start-K.start);let Pe=0;for(let I=1;I<Be.length;I++){const K=Be[Pe],$=Be[I],ce=K.start+K.count,xe=et($.start,P.width,4),Z=et(K.start,P.width,4);$.start<=ce+1&&xe===Z&&et($.start+$.count-1,P.width,4)===xe?K.count=Math.max(K.count,$.start+$.count-K.start):(++Pe,Be[Pe]=$)}Be.length=Pe+1;const re=t.getParameter(n.UNPACK_ROW_LENGTH),w=t.getParameter(n.UNPACK_SKIP_PIXELS),B=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let I=0,K=Be.length;I<K;I++){const $=Be[I],ce=Math.floor($.start/4),xe=Math.ceil($.count/4),Z=ce%P.width,Ee=Math.floor(ce/P.width),Ve=xe,Re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Z,Ee,Ve,Re,ee,we,P.data)}F.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,re),t.pixelStorei(n.UNPACK_SKIP_PIXELS,w),t.pixelStorei(n.UNPACK_SKIP_ROWS,B)}}function Mt(F,P,ee){let we=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(we=n.TEXTURE_3D);const Te=gt(F,P),Be=P.source;t.bindTexture(we,F.__webglTexture,n.TEXTURE0+ee);const Pe=i.get(Be);if(Be.version!==Pe.__version||Te===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){const Re=Lt.getPrimaries(Lt.workingColorSpace),We=P.colorSpace===Fi?null:Lt.getPrimaries(P.colorSpace),ke=P.colorSpace===Fi||Re===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let w=M(P.image,!1,s.maxTextureSize);w=ye(P,w);const B=r.convert(P.format,P.colorSpace),I=r.convert(P.type);let K=R(P.internalFormat,B,I,P.normalized,P.colorSpace,P.isVideoTexture);st(we,P);let $;const ce=P.mipmaps,xe=P.isVideoTexture!==!0,Z=Pe.__version===void 0||Te===!0,Ee=Be.dataReady,Ve=L(P,w);if(P.isDepthTexture)K=b(P.format===rs,P.type),Z&&(xe?t.texStorage2D(n.TEXTURE_2D,1,K,w.width,w.height):t.texImage2D(n.TEXTURE_2D,0,K,w.width,w.height,0,B,I,null));else if(P.isDataTexture)if(ce.length>0){xe&&Z&&t.texStorage2D(n.TEXTURE_2D,Ve,K,ce[0].width,ce[0].height);for(let Re=0,We=ce.length;Re<We;Re++)$=ce[Re],xe?Ee&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,$.width,$.height,B,I,$.data):t.texImage2D(n.TEXTURE_2D,Re,K,$.width,$.height,0,B,I,$.data);P.generateMipmaps=!1}else xe?(Z&&t.texStorage2D(n.TEXTURE_2D,Ve,K,w.width,w.height),Ee&&Pt(P,w,B,I)):t.texImage2D(n.TEXTURE_2D,0,K,w.width,w.height,0,B,I,w.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){xe&&Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,K,ce[0].width,ce[0].height,w.depth);for(let Re=0,We=ce.length;Re<We;Re++)if($=ce[Re],P.format!==Zn)if(B!==null)if(xe){if(Ee)if(P.layerUpdates.size>0){const ke=$c($.width,$.height,P.format,P.type);for(const ze of P.layerUpdates){const rt=$.data.subarray(ze*ke/$.data.BYTES_PER_ELEMENT,(ze+1)*ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,ze,$.width,$.height,1,B,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,$.width,$.height,w.depth,B,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Re,K,$.width,$.height,w.depth,0,$.data,0,0);else xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,$.width,$.height,w.depth,B,I,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Re,K,$.width,$.height,w.depth,0,B,I,$.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{xe&&Z&&t.texStorage2D(n.TEXTURE_2D,Ve,K,ce[0].width,ce[0].height);for(let Re=0,We=ce.length;Re<We;Re++)$=ce[Re],P.format!==Zn?B!==null?xe?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,Re,0,0,$.width,$.height,B,$.data):t.compressedTexImage2D(n.TEXTURE_2D,Re,K,$.width,$.height,0,$.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ee&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,$.width,$.height,B,I,$.data):t.texImage2D(n.TEXTURE_2D,Re,K,$.width,$.height,0,B,I,$.data)}else if(P.isDataArrayTexture)if(xe){if(Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,K,w.width,w.height,w.depth),Ee)if(P.layerUpdates.size>0){const Re=$c(w.width,w.height,P.format,P.type);for(const We of P.layerUpdates){const ke=w.data.subarray(We*Re/w.data.BYTES_PER_ELEMENT,(We+1)*Re/w.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,w.width,w.height,1,B,I,ke)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,B,I,w.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,w.width,w.height,w.depth,0,B,I,w.data);else if(P.isData3DTexture)xe?(Z&&t.texStorage3D(n.TEXTURE_3D,Ve,K,w.width,w.height,w.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,B,I,w.data)):t.texImage3D(n.TEXTURE_3D,0,K,w.width,w.height,w.depth,0,B,I,w.data);else if(P.isFramebufferTexture){if(Z)if(xe)t.texStorage2D(n.TEXTURE_2D,Ve,K,w.width,w.height);else{let Re=w.width,We=w.height;for(let ke=0;ke<Ve;ke++)t.texImage2D(n.TEXTURE_2D,ke,K,Re,We,0,B,I,null),Re>>=1,We>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){const Re=n.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),w.parentNode!==Re){Re.appendChild(w),h.add(P),Re.onpaint=We=>{const ke=We.changedElements;for(const ze of h)ke.includes(ze.image)&&(ze.needsUpdate=!0)},Re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,w);else{const ke=n.RGBA,ze=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ke,ze,rt,w)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(xe&&Z){const Re=be(ce[0]);t.texStorage2D(n.TEXTURE_2D,Ve,K,Re.width,Re.height)}for(let Re=0,We=ce.length;Re<We;Re++)$=ce[Re],xe?Ee&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,B,I,$):t.texImage2D(n.TEXTURE_2D,Re,K,B,I,$);P.generateMipmaps=!1}else if(xe){if(Z){const Re=be(w);t.texStorage2D(n.TEXTURE_2D,Ve,K,Re.width,Re.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,B,I,w)}else t.texImage2D(n.TEXTURE_2D,0,K,B,I,w);A(P)&&P.mipmapsAutoUpdate===!0&&y(we),Pe.__version=Be.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function At(F,P,ee){if(P.image.length!==6)return;const we=gt(F,P),Te=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+ee);const Be=i.get(Te);if(Te.version!==Be.__version||we===!0){t.activeTexture(n.TEXTURE0+ee);const Pe=Lt.getPrimaries(Lt.workingColorSpace),re=P.colorSpace===Fi?null:Lt.getPrimaries(P.colorSpace),w=P.colorSpace===Fi||Pe===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);const B=P.isCompressedTexture||P.image[0].isCompressedTexture,I=P.image[0]&&P.image[0].isDataTexture,K=[];for(let ze=0;ze<6;ze++)!B&&!I?K[ze]=M(P.image[ze],!0,s.maxCubemapSize):K[ze]=I?P.image[ze].image:P.image[ze],K[ze]=ye(P,K[ze]);const $=K[0],ce=r.convert(P.format,P.colorSpace),xe=r.convert(P.type);let Z=R(P.internalFormat,ce,xe,P.normalized,P.colorSpace);const Ee=P.isVideoTexture!==!0,Ve=Be.__version===void 0||we===!0,Re=Te.dataReady;let We=L(P,$);st(n.TEXTURE_CUBE_MAP,P);let ke;if(P.isDepthTexture){if(Z=b(P.format===rs,P.type),Ve)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Z,$.width,$.height);else for(let ze=0;ze<6;ze++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Z,$.width,$.height,0,ce,xe,null)}else if(B){Ee&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,Z,$.width,$.height);for(let ze=0;ze<6;ze++){ke=K[ze].mipmaps;for(let rt=0;rt<ke.length;rt++){const it=ke[rt];P.format!==Zn?ce!==null?Ee?Re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt,0,0,it.width,it.height,ce,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt,Z,it.width,it.height,0,it.data):xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt,0,0,it.width,it.height,ce,xe,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt,Z,it.width,it.height,0,ce,xe,it.data)}}}else{if(ke=P.mipmaps,Ee&&Ve){ke.length>0&&We++;const ze=be(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,Z,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(I){Ee?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,K[ze].width,K[ze].height,ce,xe,K[ze].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Z,K[ze].width,K[ze].height,0,ce,xe,K[ze].data);for(let rt=0;rt<ke.length;rt++){const Dt=ke[rt].image[ze].image;Ee?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt+1,0,0,Dt.width,Dt.height,ce,xe,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt+1,Z,Dt.width,Dt.height,0,ce,xe,Dt.data)}}else{Ee?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,ce,xe,K[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Z,ce,xe,K[ze]);for(let rt=0;rt<ke.length;rt++){const it=ke[rt];Ee?Re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt+1,0,0,ce,xe,it.image[ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ze,rt+1,Z,ce,xe,it.image[ze])}}}A(P)&&P.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Be.__version=Te.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function _t(F,P,ee,we,Te,Be){const Pe=r.convert(ee.format,ee.colorSpace),re=r.convert(ee.type),w=R(ee.internalFormat,Pe,re,ee.normalized,ee.colorSpace),B=i.get(P),I=i.get(ee);if(I.__renderTarget=P,!B.__hasExternalTextures){const K=Math.max(1,P.width>>Be),$=Math.max(1,P.height>>Be);Te===n.TEXTURE_3D||Te===n.TEXTURE_2D_ARRAY?t.texImage3D(Te,Be,w,K,$,P.depth,0,Pe,re,null):t.texImage2D(Te,Be,w,K,$,0,Pe,re,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),X(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,Te,I.__webglTexture,0,J(P)):(Te===n.TEXTURE_2D||Te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,Te,I.__webglTexture,Be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(F,P,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,F),P.depthBuffer){const we=P.depthTexture,Te=we&&we.isDepthTexture?we.type:null,Be=b(P.stencilBuffer,Te),Pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;X(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J(P),Be,P.width,P.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,J(P),Be,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Be,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,F)}else{const we=P.textures;for(let Te=0;Te<we.length;Te++){const Be=we[Te],Pe=r.convert(Be.format,Be.colorSpace),re=r.convert(Be.type),w=R(Be.internalFormat,Pe,re,Be.normalized,Be.colorSpace);X(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J(P),w,P.width,P.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,J(P),w,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,w,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(F,P,ee){const we=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Te=i.get(P.depthTexture);Te.__renderTarget=P;const Be=we?P.depthTexture.image[0]:P.depthTexture.image;(!Te.__webglTexture||Be.width!==P.width||Be.height!==P.height)&&(Be.width=P.width,Be.height=P.height,P.depthTexture.needsUpdate=!0),we?Ue(P.depthTexture,0):Ne(P.depthTexture,0);const Pe=Te.__webglTexture,re=J(P),w=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,B=P.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===as)X(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,w,Pe,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,B,w,Pe,0);else if(P.depthTexture.format===rs)X(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,w,Pe,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,B,w,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(F){const P=i.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){const we=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),we){const Te=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,we.removeEventListener("dispose",Te)};we.addEventListener("dispose",Te),P.__depthDisposeCallback=Te}P.__boundDepthTexture=we}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(ee)for(let we=0;we<6;we++)He(P.__webglFramebuffer[we],F,we);else F.texture.mipmaps.length>0?He(P.__webglFramebuffer[0],F,0):He(P.__webglFramebuffer,F,0);else if(ee){P.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[we]),P.__webglDepthbuffer[we]===void 0)P.__webglDepthbuffer[we]=n.createRenderbuffer(),Ht(P.__webglDepthbuffer[we],F,!1);else{const Te=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=P.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,Be),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,Be)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),Ht(P.__webglDepthbuffer,F,!1);else{const Te=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Be),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,Be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(F,P,ee){const we=i.get(F);P!==void 0&&_t(we.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&qe(F)}function ut(F){const P=F.texture,ee=i.get(F),we=i.get(P);F.addEventListener("dispose",H),O(F);const Te=F.textures,Be=F.isWebGLCubeRenderTarget===!0,Pe=Te.length>1;if(Pe||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=P.version,a.memory.textures++),Be){ee.__webglFramebuffer=[];for(let re=0;re<6;re++)if(P.mipmaps.length>0){ee.__webglFramebuffer[re]=[];for(let w=0;w<P.mipmaps.length;w++)ee.__webglFramebuffer[re][w]=n.createFramebuffer()}else ee.__webglFramebuffer[re]=n.createFramebuffer()}else{if(P.mipmaps.length>0){ee.__webglFramebuffer=[];for(let re=0;re<P.mipmaps.length;re++)ee.__webglFramebuffer[re]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let re=0,w=Te.length;re<w;re++){const B=i.get(Te[re]);B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&X(F)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let re=0;re<Te.length;re++){const w=Te[re];ee.__webglColorRenderbuffer[re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[re]);const B=r.convert(w.format,w.colorSpace),I=r.convert(w.type),K=R(w.internalFormat,B,I,w.normalized,w.colorSpace,F.isXRRenderTarget===!0),$=J(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,K,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ee.__webglColorRenderbuffer[re])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Be){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),st(n.TEXTURE_CUBE_MAP,P);for(let re=0;re<6;re++)if(P.mipmaps.length>0)for(let w=0;w<P.mipmaps.length;w++)_t(ee.__webglFramebuffer[re][w],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,w);else _t(ee.__webglFramebuffer[re],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);A(P)?y(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let re=0,w=Te.length;re<w;re++){const B=Te[re],I=i.get(B);let K=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(K=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,I.__webglTexture),st(K,B),_t(ee.__webglFramebuffer,F,B,n.COLOR_ATTACHMENT0+re,K,0),A(B)&&y(K)}t.unbindTexture()}else{let re=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(re=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,we.__webglTexture),st(re,P),P.mipmaps.length>0)for(let w=0;w<P.mipmaps.length;w++)_t(ee.__webglFramebuffer[w],F,P,n.COLOR_ATTACHMENT0,re,w);else _t(ee.__webglFramebuffer,F,P,n.COLOR_ATTACHMENT0,re,0);A(P)?y(re):P.mipmaps.length>0&&n.texParameteri(re,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&qe(F)}function ne(F){const P=F.textures;for(let ee=0,we=P.length;ee<we;ee++){const Te=P[ee];if(A(Te)&&Te.mipmapsAutoUpdate===!0){const Be=T(F),Pe=i.get(Te).__webglTexture;t.bindTexture(Be,Pe),y(Be),t.unbindTexture()}}}const pt=[];function at(F){if(F.samples>0){if(X(F)===!1){const P=F.textures,ee=F.width,we=F.height;let Te=n.COLOR_BUFFER_BIT;const Be=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(F),re=P.length>1;if(re)for(let B=0;B<P.length;B++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let B=0;B<P.length;B++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Te|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Te|=n.STENCIL_BUFFER_BIT)),re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[B]);const I=i.get(P[B]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,ee,we,0,0,ee,we,Te,n.NEAREST),c===!0&&(pt.length=0,pt.push(n.COLOR_ATTACHMENT0+B),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&pt.push(Be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),re)for(let B=0;B<P.length;B++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[B]);const I=i.get(P[B]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const P=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function J(F){return Math.min(s.maxSamples,F.samples)}function X(F){const P=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function me(F){const P=a.render.frame;f.get(F)!==P&&(f.set(F,P),F.update())}function ye(F,P){const ee=F.colorSpace,we=F.format,Te=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==Wo&&ee!==Fi&&(Lt.getTransfer(ee)===Wt?(we!==Zn||Te!==zn)&&xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",ee)),P}function be(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(o.width=F.naturalWidth||F.width,o.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(o.width=F.displayWidth,o.height=F.displayHeight):(o.width=F.width,o.height=F.height),o}this.allocateTextureUnit=Xe,this.resetTextureUnits=Me,this.getTextureUnits=ge,this.setTextureUnits=De,this.setTexture2D=Ne,this.setTexture2DArray=Fe,this.setTexture3D=Ge,this.setTextureCube=Ue,this.rebindTextures=ot,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=X,this.dispose=j}function Bx(n,e){function t(i,s=Fi){let r;const a=Lt.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hf)return n.BYTE;if(i===pf)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===vf)return n.RGB;if(i===Zn)return n.RGBA;if(i===as)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===Ql)return n.RGBA_INTEGER;if(i===Co||i===Po||i===Lo||i===Io)if(a===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===ol||i===al||i===ll||i===cl||i===Ho||i===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===ol)return a===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===al)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ll)return r.COMPRESSED_R11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ho)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fl||i===dl||i===hl||i===pl||i===ml||i===gl||i===xl||i===vl||i===_l||i===yl||i===Ml||i===bl||i===Sl||i===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wl)return a===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Tl||i===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return a===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rl||i===Cl||i===Go||i===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`;class Vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Lf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ls({vertexShader:Hx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wx extends Rs{constructor(e,t){super();const i=this;let s=null,r=1,a=null,l="local-floor",c=1,o=null,f=null,h=null,d=null,p=null,u=null;const v=typeof XRWebGLBinding<"u",g=new Vx,m={},M=t.getContextAttributes();let A=null,y=null;const T=[],R=[],b=new ft;let L=null,O=null;const z=new Gn;z.viewport=new Qt;const V=new Gn;V.viewport=new Qt;const H=[z,V],Q=new np;let G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_e){let Ne=T[_e];return Ne===void 0&&(Ne=new ma,T[_e]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(_e){let Ne=T[_e];return Ne===void 0&&(Ne=new ma,T[_e]=Ne),Ne.getGripSpace()},this.getHand=function(_e){let Ne=T[_e];return Ne===void 0&&(Ne=new ma,T[_e]=Ne),Ne.getHandSpace()};function de(_e){const Ne=R.indexOf(_e.inputSource);if(Ne===-1)return;const Fe=T[Ne];Fe!==void 0&&(Fe.update(_e.inputSource,_e.frame,o||a),Fe.dispatchEvent({type:_e.type,data:_e.inputSource}))}function te(){s.removeEventListener("select",de),s.removeEventListener("selectstart",de),s.removeEventListener("selectend",de),s.removeEventListener("squeeze",de),s.removeEventListener("squeezestart",de),s.removeEventListener("squeezeend",de),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",Ce);for(let _e=0;_e<T.length;_e++){const Ne=R[_e];Ne!==null&&(R[_e]=null,T[_e].disconnect(Ne))}G=null,j=null,g.reset();for(const _e in m)delete m[_e];if(e.setRenderTarget(A),p=null,d=null,h=null,s=null,y=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(b.width,b.height,!1),O!==null){const _e=O.camera;_e.fov=O.fov,_e.zoom=O.zoom,_e.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_e){r=_e,i.isPresenting===!0&&xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_e){l=_e,i.isPresenting===!0&&xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(_e){o=_e},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(_e){if(s=_e,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",de),s.addEventListener("selectstart",de),s.addEventListener("selectend",de),s.addEventListener("squeeze",de),s.addEventListener("squeezestart",de),s.addEventListener("squeezeend",de),s.addEventListener("end",te),s.addEventListener("inputsourceschange",Ce),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Ge=null,Ue=null;M.depth&&(Ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=M.stencil?rs:as,Ge=M.stencil?nr:di);const Ye={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new kn(d.textureWidth,d.textureHeight,{format:Zn,type:zn,depthTexture:new sr(d.textureWidth,d.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new kn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ce(_e){for(let Ne=0;Ne<_e.removed.length;Ne++){const Fe=_e.removed[Ne],Ge=R.indexOf(Fe);Ge>=0&&(R[Ge]=null,T[Ge].disconnect(Fe))}for(let Ne=0;Ne<_e.added.length;Ne++){const Fe=_e.added[Ne];let Ge=R.indexOf(Fe);if(Ge===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=R.length){R.push(Fe),Ge=Ye;break}else if(R[Ye]===null){R[Ye]=Fe,Ge=Ye;break}if(Ge===-1)break}const Ue=T[Ge];Ue&&Ue.connect(Fe)}}function ae(_e,Ne){Ne===null?_e.matrixWorld.copy(_e.matrix):_e.matrixWorld.multiplyMatrices(Ne.matrixWorld,_e.matrix),_e.matrixWorldInverse.copy(_e.matrixWorld).invert()}this.updateCamera=function(_e){if(s===null)return;let Ne=_e.near,Fe=_e.far;g.texture!==null&&(g.depthNear>0&&(Ne=g.depthNear),g.depthFar>0&&(Fe=g.depthFar)),Q.near=V.near=z.near=Ne,Q.far=V.far=z.far=Fe,(G!==Q.near||j!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),G=Q.near,j=Q.far),Q.layers.mask=_e.layers.mask|6,z.layers.mask=Q.layers.mask&-5,V.layers.mask=Q.layers.mask&-3;const Ge=_e.parent,Ue=Q.cameras;ae(Q,Ge);for(let Ye=0;Ye<Ue.length;Ye++)ae(Ue[Ye],Ge);Q.projectionMatrix.copy(z.projectionMatrix),Q.projectionMatrixInverse.copy(z.projectionMatrixInverse),O===null&&_e.isPerspectiveCamera&&(O={camera:_e,fov:_e.fov,zoom:_e.zoom}),Me(_e,Q,Ge)};function Me(_e,Ne,Fe){Fe===null?_e.matrix.copy(Ne.matrixWorld):(_e.matrix.copy(Fe.matrixWorld),_e.matrix.invert(),_e.matrix.multiply(Ne.matrixWorld)),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.updateMatrixWorld(!0),_e.projectionMatrix.copy(Ne.projectionMatrix),_e.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),_e.isPerspectiveCamera&&(_e.fov=$o*2*Math.atan(1/_e.projectionMatrix.elements[5]),_e.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(_e){c=_e,d!==null&&(d.fixedFoveation=_e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=_e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Q)},this.getCameraTexture=function(_e){return m[_e]};let ge=null;function De(_e,Ne){if(f=Ne.getViewerPose(o||a),u=Ne,f!==null){const Fe=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ge=!1;Fe.length!==Q.cameras.length&&(Q.cameras.length=0,Ge=!0);for(let $e=0;$e<Fe.length;$e++){const st=Fe[$e];let gt=null;if(p!==null)gt=p.getViewport(st);else{const Pt=h.getViewSubImage(d,st);gt=Pt.viewport,$e===0&&(e.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(y))}let et=H[$e];et===void 0&&(et=new Gn,et.layers.enable($e),et.viewport=new Qt,H[$e]=et),et.matrix.fromArray(st.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(st.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(gt.x,gt.y,gt.width,gt.height),$e===0&&(Q.matrix.copy(et.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Ge===!0&&Q.cameras.push(et)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const $e=h.getDepthInformation(Fe[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(Ue&&Ue.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let $e=0;$e<Fe.length;$e++){const st=Fe[$e].camera;if(st){let gt=m[st];gt||(gt=new Lf,m[st]=gt);const et=h.getCameraImage(st);gt.sourceTexture=et}}}}for(let Fe=0;Fe<T.length;Fe++){const Ge=R[Fe],Ue=T[Fe];Ge!==null&&Ue!==void 0&&Ue.update(Ge,Ne,o||a)}ge&&ge(_e,Ne),Ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ne}),u=null}const Xe=new Bf;Xe.setAnimationLoop(De),this.setAnimationLoop=function(_e){ge=_e},this.dispose=function(){}}}const Xx=new zt,Jf=new St;Jf.set(-1,0,0,0,1,0,0,0,1);function qx(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Uf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,A,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,M,A):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),A=M.envMap,y=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $x(n,e,t,i){let s={},r={};function a(M,A){const y=A.program;i.uniformBlockBinding(M,y,s[M.id])}function l(M,A){let y=s[M.id];y===void 0&&(u(M),y=c(M),s[M.id]=y,M.addEventListener("dispose",g));const T=A.program;i.updateUBOMapping(M,T);const R=e.render.frame;r[M.id]!==R&&(o(M),r[M.id]=R)}function c(M){const A=n.createBuffer(),y=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function o(M){const A=s[M.id],y=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let R=0,b=y.length;R<b;R++){const L=y[R];if(Array.isArray(L))for(let O=0,z=L.length;O<z;O++)f(L[O],R,O,T);else f(L,R,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,A,y,T){if(d(M,A,y,T)===!0){const R=M.__offset,b=M.value;if(Array.isArray(b)){let L=0;for(let O=0;O<b.length;O++){const z=b[O],V=v(z,!0);h(z,M.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,M.__data)}}function h(M,A,y){typeof M=="number"||typeof M=="boolean"?A[y]=M:M.isMatrix3?(A[y]=M.elements[0],A[y+1]=M.elements[1],A[y+2]=M.elements[2],A[y+3]=0,A[y+4]=M.elements[3],A[y+5]=M.elements[4],A[y+6]=M.elements[5],A[y+7]=0,A[y+8]=M.elements[6],A[y+9]=M.elements[7],A[y+10]=M.elements[8],A[y+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-y),y):M.toArray(A,y)}function d(M,A,y,T){const R=M.value,b=A+"_"+y;if(Array.isArray(R)){T[b]===void 0&&(T[b]=[]);const L=T[b];let O=!1;for(let z=0;z<R.length;z++)p(R[z],L,z)===!0&&(O=!0);return O}return p(R,T,b)}function p(M,A,y){if(A[y]===void 0)return typeof M=="number"||typeof M=="boolean"?A[y]=M:ArrayBuffer.isView(M)?A[y]=M.slice():A[y]=M.clone(),!0;{const T=A[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return A[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function u(M){const A=M.uniforms;let y=0;const T=16;for(let b=0,L=A.length;b<L;b++){const O=Array.isArray(A[b])?A[b]:[A[b]];for(let z=0,V=O.length;z<V;z++){const H=O[z],Q=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(A[b])||Array.isArray(H.value);let j=y;for(let te=0,Ce=Q.length;te<Ce;te++){const ae=Q[te],Me=v(ae,G),ge=y%T,De=ge%Me.boundary,Xe=ge+De;y+=De,Xe!==0&&T-Xe<Me.storage&&(y+=T-Xe),te===0&&(j=y),y+=Me.storage}const de=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new de((y-j)/Float32Array.BYTES_PER_ELEMENT),H.__offset=j}}const R=y%T;return R>0&&(y+=T-R),M.__size=y,M.__cache={},this}function v(M,A){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):xt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(M){const A=M.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:m}}const Yx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xi=null;function Kx(){return xi===null&&(xi=new Lr(Yx,16,16,Ts,hi),xi.name="DFG_LUT",xi.minFilter=Fn,xi.magFilter=Fn,xi.wrapS=Bi,xi.wrapT=Bi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}class Jx{constructor(e={}){const{canvas:t=Wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=zn}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const v=p,g=new Set([Ql,jl,Qo]),m=new Set([zn,di,Or,nr,Kl,Jl]),M=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,R=null;const b=[],L=[];let O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let V=!1,H=null,Q=null,G=null,j=null;this._outputColorSpace=Un;let de=0,te=0,Ce=null,ae=-1,Me=null;const ge=new Qt,De=new Qt;let Xe=null;const _e=new vt(0);let Ne=0,Fe=t.width,Ge=t.height,Ue=1,Ye=null,dt=null;const $e=new Qt(0,0,Fe,Ge),st=new Qt(0,0,Fe,Ge);let gt=!1;const et=new ir,Pt=new ea;let Mt=!1,At=!1;const _t=new zt,Ht=new le,He=new Qt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function ut(){return Ce===null?Ue:1}let ne=i;function pt(_,C){return t.getContext(_,C)}let at,J,X,me,ye,be,F,P,ee,we,Te,Be,Pe,re,w,B,I,K,$,ce,xe,Z,Ee;try{const _={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ql}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",ze,!1),ne===null){const C="webgl2";if(ne=pt(C,_),ne===null)throw pt(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(_){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Ot("WebGLRenderer: "+_.message),_}function Ve(){at=new Qm(ne),at.init(),xe=new Bx(ne,at),J=new Gm(ne,at,e,xe),X=new kx(ne,at),J.reversedDepthBuffer&&d&&X.buffers.depth.setReversed(!0),Q=ne.createFramebuffer(),G=ne.createFramebuffer(),j=ne.createFramebuffer(),me=new ng(ne),ye=new wx,be=new Ox(ne,at,X,ye,J,xe,me),F=new jm(z),P=new sp(ne),Z=new Bm(ne,P),ee=new eg(ne,P,me,Z),we=new sg(ne,ee,P,Z,me),K=new ig(ne,J,be),w=new Vm(ye),Te=new Sx(z,F,at,J,Z,w),Be=new qx(z,ye),Pe=new Tx,re=new Ix(at),I=new Om(z,F,X,we,u,c),B=new Fx(z,we,J),Ee=new $x(ne,me,J,X),$=new Hm(ne,at,me),ce=new tg(ne,at,me),me.programs=Te.programs,z.capabilities=J,z.extensions=at,z.properties=ye,z.renderLists=Pe,z.shadowMap=B,z.state=X,z.info=me}v!==zn&&(O=new og(v,t.width,t.height,l,s,r));const Re=new Wx(z,ne);this.xr=Re,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){const _=at.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){const _=at.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(_){_!==void 0&&(Ue=_,this.setSize(Fe,Ge,!1))},this.getSize=function(_){return _.set(Fe,Ge)},this.setSize=function(_,C,D=!0){if(Re.isPresenting){xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=_,Ge=C,t.width=Math.floor(_*Ue),t.height=Math.floor(C*Ue),D===!0&&(t.style.width=_+"px",t.style.height=C+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,_,C)},this.getDrawingBufferSize=function(_){return _.set(Fe*Ue,Ge*Ue).floor()},this.setDrawingBufferSize=function(_,C,D){Fe=_,Ge=C,Ue=D,t.width=Math.floor(_*D),t.height=Math.floor(C*D),this.setViewport(0,0,_,C)},this.setEffects=function(_){if(v===zn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let C=0;C<_.length;C++)if(_[C].isOutputPass===!0){xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ge)},this.getViewport=function(_){return _.copy($e)},this.setViewport=function(_,C,D,W){_.isVector4?$e.set(_.x,_.y,_.z,_.w):$e.set(_,C,D,W),X.viewport(ge.copy($e).multiplyScalar(ut()).round())},this.getScissor=function(_){return _.copy(st)},this.setScissor=function(_,C,D,W){_.isVector4?st.set(_.x,_.y,_.z,_.w):st.set(_,C,D,W),X.scissor(De.copy(st).multiplyScalar(ut()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(_){X.setScissorTest(gt=_)},this.setOpaqueSort=function(_){Ye=_},this.setTransparentSort=function(_){dt=_},this.getClearColor=function(_){return _.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(_=!0,C=!0,D=!0){let W=0;if(_){let N=!1;if(Ce!==null){const k=Ce.texture.format;N=g.has(k)}if(N){const k=Ce.texture.type,oe=m.has(k),Y=I.getClearColor(),Se=I.getClearAlpha(),Le=Y.r,Oe=Y.g,S=Y.b;oe?(M[0]=Le,M[1]=Oe,M[2]=S,M[3]=Se,ne.clearBufferuiv(ne.COLOR,0,M)):(A[0]=Le,A[1]=Oe,A[2]=S,A[3]=Se,ne.clearBufferiv(ne.COLOR,0,A))}else W|=ne.COLOR_BUFFER_BIT}C&&(W|=ne.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(W|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&ne.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),H=_},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),I.dispose(),Pe.dispose(),re.dispose(),be.dispose(),ye.dispose(),F.dispose(),we.dispose(),ee.dispose(),Z.dispose(),Ee.dispose(),Te.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Gt),Re.removeEventListener("sessionend",ct),lt.stop()};function We(_){_.preventDefault(),vc("WebGLRenderer: Context Lost."),V=!0}function ke(){vc("WebGLRenderer: Context Restored."),V=!1;const _=me.autoReset,C=B.enabled,D=B.autoUpdate,W=B.needsUpdate,N=B.type;Ve(),me.autoReset=_,B.enabled=C,B.autoUpdate=D,B.needsUpdate=W,B.type=N}function ze(_){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function rt(_){const C=_.target;C.removeEventListener("dispose",rt),it(C)}function it(_){Dt(_),ye.remove(_)}function Dt(_){const C=ye.get(_).programs;C!==void 0&&(C.forEach(function(D){Te.releaseProgram(D)}),_.isShaderMaterial&&Te.releaseShaderCache(_))}this.renderBufferDirect=function(_,C,D,W,N,k){C===null&&(C=qe);const oe=N.isMesh&&N.matrixWorld.determinantAffine()<0,Y=ur(_,C,D,W,N);X.setMaterial(W,oe);let Se=D.index,Le=1;if(W.wireframe===!0){if(Se=ee.getWireframeAttribute(D),Se===void 0)return;Le=2}const Oe=D.drawRange,S=D.attributes.position;let U=Oe.start*Le,q=(Oe.start+Oe.count)*Le;k!==null&&(U=Math.max(U,k.start*Le),q=Math.min(q,(k.start+k.count)*Le)),Se!==null?(U=Math.max(U,0),q=Math.min(q,Se.count)):S!=null&&(U=Math.max(U,0),q=Math.min(q,S.count));const ie=q-U;if(ie<0||ie===1/0)return;Z.setup(N,W,Y,D,Se);let pe,ue=$;if(Se!==null&&(pe=P.get(Se),ue=ce,ue.setIndex(pe)),N.isMesh)W.wireframe===!0?(X.setLineWidth(W.wireframeLinewidth*ut()),ue.setMode(ne.LINES)):ue.setMode(ne.TRIANGLES);else if(N.isLine){let ve=W.linewidth;ve===void 0&&(ve=1),X.setLineWidth(ve*ut()),N.isLineSegments?ue.setMode(ne.LINES):N.isLineLoop?ue.setMode(ne.LINE_LOOP):ue.setMode(ne.LINE_STRIP)}else N.isPoints?ue.setMode(ne.POINTS):N.isSprite&&ue.setMode(ne.TRIANGLES);if(N.isBatchedMesh)if(at.get("WEBGL_multi_draw"))ue.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const ve=N._multiDrawStarts,he=N._multiDrawCounts,Ae=N._multiDrawCount,se=Se?P.get(Se).bytesPerElement:1,fe=ye.get(W).currentProgram.getUniforms();for(let Ie=0;Ie<Ae;Ie++)fe.setValue(ne,"_gl_DrawID",Ie),ue.render(ve[Ie]/se,he[Ie])}else if(N.isInstancedMesh)ue.renderInstances(U,ie,N.count);else if(D.isInstancedBufferGeometry){const ve=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,he=Math.min(D.instanceCount,ve);ue.renderInstances(U,ie,he)}else ue.render(U,ie)};function qt(_,C,D,W){H!==null&&_.isNodeMaterial&&H.setObject(W,_),Mt===!0&&w.setState(_,D,!1),_.transparent===!0&&_.side===zi&&_.forceSinglePass===!1?(_.side=Ln,_.needsUpdate=!0,Dn(_,C,W),_.side=Es,_.needsUpdate=!0,Dn(_,C,W),_.side=zi):Dn(_,C,W)}this.compile=function(_,C,D=null){D===null&&(D=_),H!==null&&H.renderStart(_,C,D),R=re.get(D),R.init(C),L.push(R),D.traverseVisible(function(N){N.isLight&&N.layers.test(C.layers)&&(R.pushLight(N),N.castShadow&&R.pushShadow(N))}),_!==D&&_.traverseVisible(function(N){N.isLight&&N.layers.test(C.layers)&&(R.pushLight(N),N.castShadow&&R.pushShadow(N))}),R.setupLights(),H!==null&&H.updateLights(R.state.lightsArray),At=this.localClippingEnabled,Mt=w.init(this.clippingPlanes,At),Mt===!0&&w.setGlobalState(this.clippingPlanes,C),H!==null&&B.render(R.state.shadowsArray,D,C);const W=new Set;return _.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const k=N.material;if(k)if(Array.isArray(k))for(let oe=0;oe<k.length;oe++){const Y=k[oe];qt(Y,D,C,N),W.add(Y)}else qt(k,D,C,N),W.add(k)}),R=L.pop(),H!==null&&H.renderEnd(),W},this.compileAsync=function(_,C,D=null){const W=this.compile(_,C,D);return new Promise(N=>{function k(){if(W.forEach(function(oe){const Se=ye.get(oe).currentProgram;(Se===void 0||Se.isReady())&&W.delete(oe)}),W.size===0){N(_);return}setTimeout(k,10)}at.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let Ft=null;function Je(_){Ft&&Ft(_)}function Gt(){lt.stop()}function ct(){lt.start()}const lt=new Bf;lt.setAnimationLoop(Je),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(_){Ft=_,Re.setAnimationLoop(_),_===null?lt.stop():lt.start()},Re.addEventListener("sessionstart",Gt),Re.addEventListener("sessionend",ct),this.render=function(_,C){if(C!==void 0&&C.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;H!==null&&H.renderStart(_,C);const D=Re.enabled===!0&&Re.isPresenting===!0,W=O!==null&&(Ce===null||D)&&O.begin(z,Ce);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(C),C=Re.getCamera()),_.isScene===!0&&_.onBeforeRender(z,_,C,Ce),R=re.get(_,L.length),R.init(C),R.state.textureUnits=be.getTextureUnits(),L.push(R),_t.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?Pt.setFromArrayCamera(C):et.setFromProjectionMatrix(_t,ci,C.reversedDepth),At=this.localClippingEnabled,Mt=w.init(this.clippingPlanes,At),T=Pe.get(_,b.length),T.init(),b.push(T),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){const oe=z.xr.getDepthSensingMesh();oe!==null&&kt(oe,C,-1/0,z.sortObjects)}kt(_,C,0,z.sortObjects),T.finish(),H!==null&&H.updateLights(R.state.lightsArray),z.sortObjects===!0&&T.sort(Ye,dt),ot=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,ot&&I.addToRenderList(T,_),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&w.beginShadows();const N=R.state.shadowsArray;if(B.render(N,_,C),Mt===!0&&w.endShadows(),(W&&O.hasRenderPass())===!1){const oe=T.opaque,Y=T.transmissive;if(R.setupLights(),C.isArrayCamera){const Se=C.cameras;if(Y.length>0)for(let Le=0,Oe=Se.length;Le<Oe;Le++){const S=Se[Le];hn(oe,Y,_,S)}ot&&I.render(_);for(let Le=0,Oe=Se.length;Le<Oe;Le++){const S=Se[Le];$t(T,_,S,S.viewport)}}else Y.length>0&&hn(oe,Y,_,C),ot&&I.render(_),$t(T,_,C)}Ce!==null&&te===0&&(be.updateMultisampleRenderTarget(Ce),be.updateRenderTargetMipmap(Ce)),W&&O.end(z),_.isScene===!0&&_.onAfterRender(z,_,C),Z.resetDefaultState(),ae=-1,Me=null,L.pop(),L.length>0?(R=L[L.length-1],be.setTextureUnits(R.state.textureUnits),Mt===!0&&w.setGlobalState(z.clippingPlanes,R.state.camera)):R=null,b.pop(),b.length>0?T=b[b.length-1]:T=null,H!==null&&H.renderEnd()};function kt(_,C,D,W){if(_.visible===!1)return;if(_.layers.test(C.layers)){if(_.isGroup)D=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(C);else if(_.isLight)R.pushLight(_),_.castShadow&&R.pushShadow(_);else if(_.isSprite){const oe=C.isArrayCamera?Pt:et;if(!_.frustumCulled||_.intersectsFrustum(oe)){W&&He.setFromMatrixPosition(_.matrixWorld).applyMatrix4(_t);const Y=we.update(_),Se=_.material;Se.visible&&T.push(_,Y,Se,D,He.z,null,C)}}else if(_.isMesh||_.isLine||_.isPoints){const oe=C.isArrayCamera?Pt:et;if(!_.frustumCulled||_.intersectsFrustum(oe)){const Y=we.update(_),Se=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),He.copy(_.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),He.copy(Y.boundingSphere.center)),He.applyMatrix4(_.matrixWorld).applyMatrix4(_t)),Array.isArray(Se)){const Le=Y.groups;for(let Oe=0,S=Le.length;Oe<S;Oe++){const U=Le[Oe],q=Se[U.materialIndex];q&&q.visible&&T.push(_,Y,q,D,He.z,U,C)}}else Se.visible&&T.push(_,Y,Se,D,He.z,null,C)}}}const k=_.children;for(let oe=0,Y=k.length;oe<Y;oe++)kt(k[oe],C,D,W)}function $t(_,C,D,W){const{opaque:N,transmissive:k,transparent:oe}=_;R.setupLightsView(D),Mt===!0&&w.setGlobalState(z.clippingPlanes,D),W&&X.viewport(ge.copy(W)),N.length>0&&In(N,C,D),k.length>0&&In(k,C,D),oe.length>0&&In(oe,C,D),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function hn(_,C,D,W){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[W.id]===void 0){const U=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[W.id]=new kn(1,1,{generateMipmaps:!0,type:U?hi:zn,minFilter:Hi,samples:Math.max(4,J.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}const k=R.state.transmissionRenderTarget[W.id],oe=W.viewport||ge;k.setSize(oe.z*z.transmissionResolutionScale,oe.w*z.transmissionResolutionScale);const Y=z.getRenderTarget(),Se=z.getActiveCubeFace(),Le=z.getActiveMipmapLevel();z.setRenderTarget(k),z.getClearColor(_e),Ne=z.getClearAlpha(),Ne<1&&z.setClearColor(16777215,.5),z.clear(),ot&&I.render(D);const Oe=z.toneMapping;z.toneMapping=Ei;const S=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),R.setupLightsView(W),Mt===!0&&w.setGlobalState(z.clippingPlanes,W),In(_,D,W),be.updateMultisampleRenderTarget(k),be.updateRenderTargetMipmap(k),at.has("WEBGL_multisampled_render_to_texture")===!1){let U=!1;for(let q=0,ie=C.length;q<ie;q++){const pe=C[q],{object:ue,geometry:ve,material:he,group:Ae}=pe;if(he.side===zi&&ue.layers.test(W.layers)){const se=he.side;he.side=Ln,he.needsUpdate=!0,Ai(ue,D,W,ve,he,Ae),he.side=se,he.needsUpdate=!0,U=!0}}U===!0&&(be.updateMultisampleRenderTarget(k),be.updateRenderTargetMipmap(k))}z.setRenderTarget(Y,Se,Le),z.setClearColor(_e,Ne),S!==void 0&&(W.viewport=S),z.toneMapping=Oe}function In(_,C,D){const W=C.isScene===!0?C.overrideMaterial:null;for(let N=0,k=_.length;N<k;N++){const oe=_[N],{object:Y,geometry:Se,group:Le}=oe;let Oe=oe.material;Oe.allowOverride===!0&&W!==null&&(Oe=W),Y.layers.test(D.layers)&&Ai(Y,C,D,Se,Oe,Le)}}function Ai(_,C,D,W,N,k){H!==null&&N.isNodeMaterial&&H.setObject(_,N),_.onBeforeRender(z,C,D,W,N,k),_.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),N.onBeforeRender(z,C,D,W,_,k),N.transparent===!0&&N.side===zi&&N.forceSinglePass===!1?(N.side=Ln,N.needsUpdate=!0,z.renderBufferDirect(D,C,W,N,_,k),N.side=Es,N.needsUpdate=!0,z.renderBufferDirect(D,C,W,N,_,k),N.side=zi):z.renderBufferDirect(D,C,W,N,_,k),_.onAfterRender(z,C,D,W,N,k)}function pi(_){let C=0;for(const D of _)D.texture!==null&&C++;return C}function Dn(_,C,D){C.isScene!==!0&&(C=qe);const W=ye.get(_),N=R.state.lights,k=R.state.shadowsArray,oe=N.state.version,Y=Te.getParameters(_,N.state,k,C,D,R.state.lightProbeGridArray),Se=Te.getProgramCacheKey(Y);let Le=W.programs;W.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,W.fog=C.fog;const Oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;W.envMap=F.get(_.envMap||W.environment,Oe),W.envMapRotation=W.environment!==null&&_.envMap===null?C.environmentRotation:_.envMapRotation,Le===void 0&&(_.addEventListener("dispose",rt),Le=new Map,W.programs=Le,W.programVariants=new Map);let S=Le.get(Se);if(S!==void 0){if(W.currentProgram===S&&W.lightsStateVersion===oe)return Cs(_,Y),S}else Y.uniforms=Te.getUniforms(_),H!==null&&_.isNodeMaterial&&H.build(_,D,Y),_.onBeforeCompile(Y,z),S=Te.acquireProgram(Y,Se),Le.set(Se,S),W.uniforms=Y.uniforms;const U=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(U.clippingPlanes=w.uniform),Cs(_,Y),W.needsLights=x(_),W.lightsStateVersion=oe,W.needsLights&&(U.ambientLightColor.value=N.state.ambient,U.lightProbe.value=N.state.probe,U.sunLights.value=N.state.sun,U.sunLightShadows.value=N.state.sunShadow,U.directionalLights.value=N.state.directional,U.directionalLightShadows.value=N.state.directionalShadow,U.spotLights.value=N.state.spot,U.spotLightShadows.value=N.state.spotShadow,U.rectAreaLights.value=N.state.rectArea,U.ltc_1.value=N.state.rectAreaLTC1,U.ltc_2.value=N.state.rectAreaLTC2,U.pointLights.value=N.state.point,U.pointLightShadows.value=N.state.pointShadow,U.hemisphereLights.value=N.state.hemi,U.sunShadowMatrix.value=N.state.sunShadowMatrix,U.sunShadowCascade.value=N.state.sunShadowCascade,U.directionalShadowMatrix.value=N.state.directionalShadowMatrix,U.spotLightMatrix.value=N.state.spotLightMatrix,U.spotLightMap.value=N.state.spotLightMap,U.pointShadowMatrix.value=N.state.pointShadowMatrix),W.numLightProbeGrids=pi(R.state.lightProbeGridArray),W.currentProgram=S,W.uniformsList=null,S}function Xi(_,C,D,W,N){const k=ye.get(_),oe=k.currentProgram.id+","+W+","+N;let Y=k.programVariants.get(oe);return Y===void 0?(Y=Dn(_,C,D),k.programVariants.set(oe,Y)):(k.currentProgram=Y,k.uniformsList=null,k.outputColorSpace=W,k.toneMapping=N),Y}function pn(_){if(_.uniformsList===null){const C=_.currentProgram.getUniforms();_.uniformsList=Uo.seqWithValue(C.seq,_.uniforms)}return _.uniformsList}function Cs(_,C){const D=ye.get(_);D.outputColorSpace=C.outputColorSpace,D.batching=C.batching,D.batchingColor=C.batchingColor,D.instancing=C.instancing,D.instancingColor=C.instancingColor,D.instancingMorph=C.instancingMorph,D.skinning=C.skinning,D.morphTargets=C.morphTargets,D.morphNormals=C.morphNormals,D.morphColors=C.morphColors,D.morphTargetsCount=C.morphTargetsCount,D.numClippingPlanes=C.numClippingPlanes,D.numIntersection=C.numClipIntersection,D.vertexAlphas=C.vertexAlphas,D.vertexTangents=C.vertexTangents,D.toneMapping=C.toneMapping}function ur(_,C,D,W,N){C.isScene!==!0&&(C=qe),be.resetTextureUnits();const k=C.fog,oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?C.environment:null,Y=Ce===null?z.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Lt.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=F.get(W.envMap||oe,Se),Oe=W.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,S=!!D.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),U=!!D.morphAttributes.position,q=!!D.morphAttributes.normal,ie=!!D.morphAttributes.color;let pe=Ei;W.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(pe=z.toneMapping);const ue=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ve=ue!==void 0?ue.length:0,he=ye.get(W),Ae=R.state.lights;if(Mt===!0&&(At===!0||_!==Me)){const je=_===Me&&W.id===ae;w.setState(W,_,je)}let se=!1,fe=!1;W.version===he.__version?he.needsLights&&he.lightsStateVersion!==Ae.state.version||N.isBatchedMesh&&he.batching===!1||!N.isBatchedMesh&&he.batching===!0||N.isBatchedMesh&&he.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&he.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&he.instancing===!1||!N.isInstancedMesh&&he.instancing===!0||N.isSkinnedMesh&&he.skinning===!1||!N.isSkinnedMesh&&he.skinning===!0||N.isInstancedMesh&&he.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&he.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&he.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&he.instancingMorph===!1&&N.morphTexture!==null||he.envMap!==Le||W.fog===!0&&he.fog!==k||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==w.numPlanes||he.numIntersection!==w.numIntersection)||he.vertexAlphas!==Oe||he.vertexTangents!==S||he.morphTargets!==U||he.morphNormals!==q||he.morphColors!==ie||he.morphTargetsCount!==ve||he.numLightProbeGrids!==pi(R.state.lightProbeGridArray)?se=!0:(he.outputColorSpace!==Y||he.toneMapping!==pe)&&(fe=!0):(se=!0,he.__version=W.version);let Ie=he.currentProgram;(se===!0||fe===!0)&&(Ie=fe===!0?Xi(W,C,N,Y,pe):Dn(W,C,N),H&&W.isNodeMaterial&&H.onUpdateProgram(W,Ie,he));let Ze=!1,Ke=!1,ht=!1;const tt=Ie.getUniforms(),nt=he.uniforms;if(X.useProgram(Ie.program)&&(Ze=!0,Ke=!0,ht=!0),W.id!==ae&&(ae=W.id,Ke=!0),Ze||Me!==_){X.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),tt.setValue(ne,"projectionMatrix",_.projectionMatrix),tt.setValue(ne,"viewMatrix",_.matrixWorldInverse);const Rt=tt.map.cameraPosition;Rt!==void 0&&Rt.setValue(ne,Ht.setFromMatrixPosition(_.matrixWorld)),J.logarithmicDepthBuffer&&tt.setValue(ne,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&tt.setValue(ne,"isOrthographic",_.isOrthographicCamera===!0),Me!==_&&(Me=_,Ke=!0,ht=!0)}if(he.needsLights&&(Ae.state.sunShadowMap.length>0&&tt.setValue(ne,"sunShadowMap",Ae.state.sunShadowMap,be),Ae.state.directionalShadowMap.length>0&&tt.setValue(ne,"directionalShadowMap",Ae.state.directionalShadowMap,be),Ae.state.spotShadowMap.length>0&&tt.setValue(ne,"spotShadowMap",Ae.state.spotShadowMap,be),Ae.state.pointShadowMap.length>0&&tt.setValue(ne,"pointShadowMap",Ae.state.pointShadowMap,be)),N.isSkinnedMesh){tt.setOptional(ne,N,"bindMatrix"),tt.setOptional(ne,N,"bindMatrixInverse");const je=N.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),tt.setValue(ne,"boneTexture",je.boneTexture,be))}N.isBatchedMesh&&(tt.setOptional(ne,N,"batchingTexture"),tt.setValue(ne,"batchingTexture",N._matricesTexture,be),tt.setOptional(ne,N,"batchingIdTexture"),tt.setValue(ne,"batchingIdTexture",N._indirectTexture,be),tt.setOptional(ne,N,"batchingColorTexture"),N._colorsTexture!==null&&tt.setValue(ne,"batchingColorTexture",N._colorsTexture,be));const bt=D.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&K.update(N,D,Ie),(Ke||he.receiveShadow!==N.receiveShadow)&&(he.receiveShadow=N.receiveShadow,tt.setValue(ne,"receiveShadow",N.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&C.environment!==null&&(nt.envMapIntensity.value=C.environmentIntensity),nt.dfgLUT!==void 0&&(nt.dfgLUT.value=Kx()),Ke){if(tt.setValue(ne,"toneMappingExposure",z.toneMappingExposure),he.needsLights&&Ri(nt,ht),k&&W.fog===!0&&Be.refreshFogUniforms(nt,k),Be.refreshMaterialUniforms(nt,W,Ue,Ge,R.state.transmissionRenderTarget[_.id]),he.needsLights&&he.numLightProbeGrids>0){const je=y;let Rt=0;for(const Kt of R.state.lightProbeGridArray)Kt.texture!==null&&(je.textures[Rt]=Kt.texture,je.min[Rt]=Kt.boundingBox.min,je.max[Rt]=Kt.boundingBox.max,je.resolution[Rt]=Kt.resolution,Rt++);for(const Kt in je)je[Kt].length=Rt;nt.probesSH.value=je.textures,nt.probesMin.value=je.min,nt.probesMax.value=je.max,nt.probesResolution.value=je.resolution}Uo.upload(ne,pn(he),nt,be)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Uo.upload(ne,pn(he),nt,be),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&tt.setValue(ne,"center",N.center),tt.setValue(ne,"modelViewMatrix",N.modelViewMatrix),tt.setValue(ne,"normalMatrix",N.normalMatrix),tt.setValue(ne,"modelMatrix",N.matrixWorld),W.uniformsGroups!==void 0){const je=W.uniformsGroups;for(let Rt=0,Kt=je.length;Rt<Kt;Rt++){const Jt=je[Rt];Ee.update(Jt,Ie),Ee.bind(Jt,Ie)}}return Ie}function Ri(_,C){_.ambientLightColor.needsUpdate=C,_.lightProbe.needsUpdate=C,_.sunLights.needsUpdate=C,_.sunLightShadows.needsUpdate=C,_.directionalLights.needsUpdate=C,_.directionalLightShadows.needsUpdate=C,_.pointLights.needsUpdate=C,_.pointLightShadows.needsUpdate=C,_.spotLights.needsUpdate=C,_.spotLightShadows.needsUpdate=C,_.rectAreaLights.needsUpdate=C,_.hemisphereLights.needsUpdate=C}function x(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return Ce},this.setRenderTargetTextures=function(_,C,D){const W=ye.get(_);W.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ye.get(_.texture).__webglTexture=C,ye.get(_.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:D,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,C){const D=ye.get(_);D.__webglFramebuffer=C,D.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(_,C=0,D=0){Ce=_,de=C,te=D;let W=null,N=!1,k=!1;if(_){const Y=ye.get(_);if(Y.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(ne.FRAMEBUFFER,Y.__webglFramebuffer),ge.copy(_.viewport),De.copy(_.scissor),Xe=_.scissorTest,X.viewport(ge),X.scissor(De),X.setScissorTest(Xe),ae=-1;return}else if(Y.__webglFramebuffer===void 0)be.setupRenderTarget(_);else if(Y.__hasExternalTextures)be.rebindTextures(_,ye.get(_.texture).__webglTexture,ye.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){const Oe=_.depthTexture;if(Y.__boundDepthTexture!==Oe){if(Oe!==null&&ye.has(Oe)&&(_.width!==Oe.image.width||_.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(_)}}const Se=_.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(k=!0);const Le=ye.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Le[C])?W=Le[C][D]:W=Le[C],N=!0):_.samples>0&&be.useMultisampledRTT(_)===!1?W=ye.get(_).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[D]:W=Le,ge.copy(_.viewport),De.copy(_.scissor),Xe=_.scissorTest}else ge.copy($e).multiplyScalar(Ue).floor(),De.copy(st).multiplyScalar(Ue).floor(),Xe=gt;if(D!==0&&(W=Q),X.bindFramebuffer(ne.FRAMEBUFFER,W)&&X.drawBuffers(_,W),X.viewport(ge),X.scissor(De),X.setScissorTest(Xe),N){const Y=ye.get(_.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+C,Y.__webglTexture,D)}else if(k){const Y=C;for(let Se=0;Se<_.textures.length;Se++){const Le=ye.get(_.textures[Se]);ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0+Se,Le.__webglTexture,D,Y)}}else if(_!==null&&D!==0){const Y=ye.get(_.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,Y.__webglTexture,D)}ae=-1};function E(_){const C=ye.get(_);return(C.__readFormat!==_.format||C.__readType!==_.type)&&(C.__readFormat=_.format,C.__readType=_.type,C.__formatReadable=J.textureFormatReadable(_.format),C.__typeReadable=J.textureTypeReadable(_.type)),C}this.readRenderTargetPixels=function(_,C,D,W,N,k,oe,Y=0){if(!(_&&_.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ye.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&oe!==void 0&&(Se=Se[oe],Array.isArray(Se)&&(Se=Se[0])),Se){X.bindFramebuffer(ne.FRAMEBUFFER,Se);try{const Le=_.textures[Y],Oe=Le.format,S=Le.type;_.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+Y);const U=E(Le);if(U.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(U.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=_.width-W&&D>=0&&D<=_.height-N&&ne.readPixels(C,D,W,N,xe.convert(Oe),xe.convert(S),k)}finally{const Le=Ce!==null?ye.get(Ce).__webglFramebuffer:null;X.bindFramebuffer(ne.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(_,C,D,W,N,k,oe,Y=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ye.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&oe!==void 0&&(Se=Se[oe],Array.isArray(Se)&&(Se=Se[0])),Se)if(C>=0&&C<=_.width-W&&D>=0&&D<=_.height-N){X.bindFramebuffer(ne.FRAMEBUFFER,Se);const Le=_.textures[Y],Oe=Le.format,S=Le.type;_.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+Y);const U=E(Le);if(U.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(U.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const q=ne.createBuffer();ne.bindBuffer(ne.PIXEL_PACK_BUFFER,q),ne.bufferData(ne.PIXEL_PACK_BUFFER,k.byteLength,ne.STREAM_READ),ne.readPixels(C,D,W,N,xe.convert(Oe),xe.convert(S),0),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null);const ie=Ce!==null?ye.get(Ce).__webglFramebuffer:null;X.bindFramebuffer(ne.FRAMEBUFFER,ie);const pe=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);return ne.flush(),await Xd(ne,pe,4),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,q),ne.getBufferSubData(ne.PIXEL_PACK_BUFFER,0,k),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null),ne.deleteBuffer(q),ne.deleteSync(pe),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,C=null,D=0){const W=Math.pow(2,-D),N=Math.floor(_.image.width*W),k=Math.floor(_.image.height*W),oe=C!==null?C.x:0,Y=C!==null?C.y:0;be.setTexture2D(_,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,D,0,0,oe,Y,N,k),X.unbindTexture()},this.copyTextureToTexture=function(_,C,D=null,W=null,N=0,k=0){let oe,Y,Se,Le,Oe,S,U,q,ie;const pe=_.isCompressedTexture?_.mipmaps[k]:_.image;if(D!==null)oe=D.max.x-D.min.x,Y=D.max.y-D.min.y,Se=D.isBox3?D.max.z-D.min.z:1,Le=D.min.x,Oe=D.min.y,S=D.isBox3?D.min.z:0;else{const tt=Math.pow(2,-N);oe=Math.floor(pe.width*tt),Y=Math.floor(pe.height*tt),_.isDataArrayTexture?Se=pe.depth:_.isData3DTexture?Se=Math.floor(pe.depth*tt):Se=1,Le=0,Oe=0,S=0}W!==null?(U=W.x,q=W.y,ie=W.z):(U=0,q=0,ie=0);const ue=xe.convert(C.format),ve=xe.convert(C.type);let he;C.isData3DTexture?(be.setTexture3D(C,0),he=ne.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(be.setTexture2DArray(C,0),he=ne.TEXTURE_2D_ARRAY):(be.setTexture2D(C,0),he=ne.TEXTURE_2D),X.activeTexture(ne.TEXTURE0),X.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,C.flipY),X.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),X.pixelStorei(ne.UNPACK_ALIGNMENT,C.unpackAlignment);const Ae=X.getParameter(ne.UNPACK_ROW_LENGTH),se=X.getParameter(ne.UNPACK_IMAGE_HEIGHT),fe=X.getParameter(ne.UNPACK_SKIP_PIXELS),Ie=X.getParameter(ne.UNPACK_SKIP_ROWS),Ze=X.getParameter(ne.UNPACK_SKIP_IMAGES);X.pixelStorei(ne.UNPACK_ROW_LENGTH,pe.width),X.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,pe.height),X.pixelStorei(ne.UNPACK_SKIP_PIXELS,Le),X.pixelStorei(ne.UNPACK_SKIP_ROWS,Oe),X.pixelStorei(ne.UNPACK_SKIP_IMAGES,S);const Ke=_.isDataArrayTexture||_.isData3DTexture,ht=C.isDataArrayTexture||C.isData3DTexture;if(_.isDepthTexture){const tt=ye.get(_),nt=ye.get(C),bt=ye.get(tt.__renderTarget),je=ye.get(nt.__renderTarget);X.bindFramebuffer(ne.READ_FRAMEBUFFER,bt.__webglFramebuffer),X.bindFramebuffer(ne.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Rt=0;Rt<Se;Rt++)Ke&&(ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ye.get(_).__webglTexture,N,S+Rt),ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ye.get(C).__webglTexture,k,ie+Rt)),ne.blitFramebuffer(Le,Oe,Le+oe,Oe+Y,U,q,U+oe,q+Y,ne.DEPTH_BUFFER_BIT,ne.NEAREST);X.bindFramebuffer(ne.READ_FRAMEBUFFER,null),X.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else if(N!==0||_.isRenderTargetTexture||ye.has(_)){const tt=ye.get(_),nt=ye.get(C);X.bindFramebuffer(ne.READ_FRAMEBUFFER,G),X.bindFramebuffer(ne.DRAW_FRAMEBUFFER,j);for(let bt=0;bt<Se;bt++)Ke?ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,tt.__webglTexture,N,S+bt):ne.framebufferTexture2D(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,tt.__webglTexture,N),ht?ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,nt.__webglTexture,k,ie+bt):ne.framebufferTexture2D(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,nt.__webglTexture,k),N!==0?ne.blitFramebuffer(Le,Oe,Le+oe,Oe+Y,U,q,U+oe,q+Y,ne.COLOR_BUFFER_BIT,ne.NEAREST):ht?ne.copyTexSubImage3D(he,k,U,q,ie+bt,Le,Oe,oe,Y):ne.copyTexSubImage2D(he,k,U,q,Le,Oe,oe,Y);X.bindFramebuffer(ne.READ_FRAMEBUFFER,null),X.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else ht?_.isDataTexture||_.isData3DTexture?ne.texSubImage3D(he,k,U,q,ie,oe,Y,Se,ue,ve,pe.data):C.isCompressedArrayTexture?ne.compressedTexSubImage3D(he,k,U,q,ie,oe,Y,Se,ue,pe.data):ne.texSubImage3D(he,k,U,q,ie,oe,Y,Se,ue,ve,pe):_.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,k,U,q,oe,Y,ue,ve,pe.data):_.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,k,U,q,pe.width,pe.height,ue,pe.data):ne.texSubImage2D(ne.TEXTURE_2D,k,U,q,oe,Y,ue,ve,pe);X.pixelStorei(ne.UNPACK_ROW_LENGTH,Ae),X.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,se),X.pixelStorei(ne.UNPACK_SKIP_PIXELS,fe),X.pixelStorei(ne.UNPACK_SKIP_ROWS,Ie),X.pixelStorei(ne.UNPACK_SKIP_IMAGES,Ze),k===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&ne.generateMipmap(he),X.unbindTexture()},this.initRenderTarget=function(_){ye.get(_).__webglFramebuffer===void 0&&be.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?be.setTextureCube(_,0):_.isData3DTexture?be.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?be.setTexture2DArray(_,0):be.setTexture2D(_,0),X.unbindTexture()},this.resetState=function(){de=0,te=0,Ce=null,X.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}class Zx extends Tf{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Vt;e.deleteAttribute("uv");const t=new mn({side:Ln}),i=new mn,s=new kf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Et(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new ni(e,i,6),l=new on;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);const c=new Et(e,Vs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const o=new Et(e,Vs(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);const f=new Et(e,Vs(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const h=new Et(e,Vs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new Et(e,Vs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const p=new Et(e,Vs(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Vs(n){return new Kh({color:0,emissive:16777215,emissiveIntensity:n})}function jx(n){let e=n>>>0||2654435769;return function(){e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function Ws(n,e=n){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function Qx(n,e,t){const i=new Float32Array(t*t);for(let a=0;a<i.length;a++)i[a]=n();const s=new Float32Array(e*e),r=a=>a*a*(3-2*a);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=l/e*t,o=a/e*t,f=Math.floor(c),h=Math.floor(o),d=r(c-f),p=r(o-h),u=i[h%t*t+f%t],v=i[h%t*t+(f+1)%t],g=i[(h+1)%t*t+f%t],m=i[(h+1)%t*t+(f+1)%t];s[a*e+l]=(u*(1-d)+v*d)*(1-p)+(g*(1-d)+m*d)*p}return s}function mu(n,e,t=4,i=5){const s=new Float32Array(e*e);let r=.5,a=0;for(let l=0;l<i;l++){const c=Qx(n,e,t<<l);for(let o=0;o<s.length;o++)s[o]+=c[o]*r;a+=r,r*=.5}for(let l=0;l<s.length;l++)s[l]/=a;return s}function Oa(n,e,t=!0){return n.colorSpace=e?Un:Fi,t&&(n.wrapS=n.wrapT=kr),n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=Hi,n.needsUpdate=!0,n}function vr(n,e,t,{bump:i=2,grime:s=.35}={}){const r=jx(n),a=Ws(e),l=Ws(e),c=Ws(e),o=Ws(e),f=a.getContext("2d"),h=l.getContext("2d"),d=c.getContext("2d"),p=o.getContext("2d");h.fillStyle="#808080",h.fillRect(0,0,e,e),t(f,h,d,p,e,r);const u=f.getImageData(0,0,e,e),v=h.getImageData(0,0,e,e),g=d.getImageData(0,0,e,e),m=p.getImageData(0,0,e,e),M=mu(r,e,4,6),A=mu(r,e,32,3),y=new Float32Array(e*e);for(let z=0;z<e*e;z++){const V=1-s*Math.max(0,M[z]*1.6-.45);u.data[z*4]*=V,u.data[z*4+1]*=V,u.data[z*4+2]*=V*.98,y[z]=v.data[z*4]/255+(A[z]-.5)*.06,g.data[z*4]=Math.max(0,Math.min(255,g.data[z*4]+(M[z]-.5)*90+(A[z]-.5)*40))}f.putImageData(u,0,0);const T=new Uint8ClampedArray(e*e*4),R=new Uint8ClampedArray(e*e*4),b=(z,V)=>y[(V+e)%e*e+(z+e)%e];for(let z=0;z<e;z++)for(let V=0;V<e;V++){const H=(b(V+1,z)-b(V-1,z))*i*e/512*4,Q=(b(V,z+1)-b(V,z-1))*i*e/512*4,G=1/Math.hypot(H,Q,1),j=(z*e+V)*4;T[j]=(-H*G*.5+.5)*255,T[j+1]=(Q*G*.5+.5)*255,T[j+2]=(G*.5+.5)*255,T[j+3]=255,R[j]=255,R[j+1]=g.data[j],R[j+2]=m.data[j],R[j+3]=255}const L=Ws(e),O=Ws(e);return L.getContext("2d").putImageData(new ImageData(T,e,e),0,0),O.getContext("2d").putImageData(new ImageData(R,e,e),0,0),{map:Oa(new No(a),!0),normalMap:Oa(new No(L),!1),orm:Oa(new No(O),!1)}}const Xt=n=>{const e=Math.round(Math.max(0,Math.min(1,n))*255);return`rgb(${e},${e},${e})`};function As(n,e,t,i,s,r=.2,a=1){n.strokeStyle=s,n.lineCap="round";for(let l=0;l<i;l++){const c=e()*t,o=e()*t,f=e()*Math.PI,h=(.02+e()*r)*t;n.lineWidth=a*(.4+e()),n.globalAlpha=.15+e()*.5,n.beginPath(),n.moveTo(c,o),n.lineTo(c+Math.cos(f)*h,o+Math.sin(f)*h),n.stroke()}n.globalAlpha=1}function Dl(n,e,t,i,s){for(let r=0;r<i;r++){const a=e()*t,l=e()*t*.6,c=(.15+e()*.5)*t,o=2+e()*10,f=n.createLinearGradient(0,l,0,l+c);f.addColorStop(0,s),f.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.12+e()*.25,n.fillStyle=f,n.fillRect(a,l,o,c)}n.globalAlpha=1}function ev(n,e,t,i,s,r){n.fillStyle="#8f9690",n.fillRect(0,0,s,s),t.fillStyle=Xt(.62),t.fillRect(0,0,s,s),i.fillStyle=Xt(.25),i.fillRect(0,0,s,s);const a=s/2;for(let l=0;l<2;l++)for(let c=0;c<2;c++){const o=c*a,f=l*a,h=.88+r()*.2;n.fillStyle=`rgb(${132*h|0},${141*h|0},${136*h|0})`,n.fillRect(o+3,f+3,a-6,a-6);const d=a*.12;e.fillStyle=Xt(.56),e.fillRect(o+d,f+d,a-2*d,a-2*d),e.strokeStyle=Xt(.36),e.lineWidth=3,e.strokeRect(o+d,f+d,a-2*d,a-2*d),n.strokeStyle="rgba(30,34,36,0.5)",n.lineWidth=2,n.strokeRect(o+d,f+d,a-2*d,a-2*d),e.strokeStyle=Xt(.12),e.lineWidth=5,e.strokeRect(o,f,a,a),n.strokeStyle="#1a1d1f",n.lineWidth=4,n.strokeRect(o,f,a,a),t.strokeStyle=Xt(.9),t.lineWidth=6,t.strokeRect(o,f,a,a);for(let p=0;p<6;p++)for(const[u,v]of[[o+d*.5+(a-d)*p/6+6,f+d*.5],[o+d*.5+(a-d)*p/6+6,f+a-d*.5],[o+d*.5,f+d*.5+(a-d)*p/6+6],[o+a-d*.5,f+d*.5+(a-d)*p/6+6]])e.fillStyle=Xt(.85),e.beginPath(),e.arc(u,v,3.2,0,7),e.fill(),n.fillStyle="rgba(200,205,200,0.5)",n.beginPath(),n.arc(u-.6,v-.6,2.2,0,7),n.fill(),i.fillStyle=Xt(.9),i.beginPath(),i.arc(u,v,3.2,0,7),i.fill()}for(let l=0;l<260;l++){const c=r()<.5,o=Math.round(r()*2)*a+(r()-.5)*22,f=r()*s,h=1+r()*5,d=c?o:f,p=c?f:o;n.fillStyle=`rgba(${70+r()*40|0},${72+r()*30|0},${70+r()*30|0},0.9)`,n.beginPath(),n.ellipse(d,p,h,h*(.4+r()),r()*3,0,7),n.fill(),i.fillStyle=Xt(1),i.beginPath(),i.arc(d,p,h,0,7),i.fill(),t.fillStyle=Xt(.35),t.beginPath(),t.arc(d,p,h,0,7),t.fill()}Dl(n,r,s,46,"rgba(40,30,22,0.9)"),Dl(t,r,s,30,"rgba(255,255,255,0.8)"),As(n,r,s,150,"#cfd3cf",.12,1),As(e,r,s,80,"#606060",.12,1.4)}function tv(n,e,t,i,s,r){n.fillStyle="#3a3d40",n.fillRect(0,0,s,s),t.fillStyle=Xt(.5),t.fillRect(0,0,s,s),i.fillStyle=Xt(.85),i.fillRect(0,0,s,s);const a=s/2;for(let o=0;o<2;o++)for(let f=0;f<2;f++){const h=f*a,d=o*a,p=.8+r()*.35;n.fillStyle=`rgb(${58*p|0},${61*p|0},${64*p|0})`,n.fillRect(h+2,d+2,a-4,a-4);const u=a/14;for(let v=0;v<14;v++)for(let g=0;g<14;g++){const m=h+(v+.5)*u,M=d+(g+.5)*u,A=(v+g)%2?.785:-.785;e.fillStyle=Xt(.78),e.beginPath(),e.ellipse(m,M,u*.36,u*.11,A,0,7),e.fill(),n.fillStyle="rgba(120,124,128,0.35)",n.beginPath(),n.ellipse(m-.5,M-.5,u*.34,u*.09,A,0,7),n.fill(),t.fillStyle=Xt(.3),t.beginPath(),t.ellipse(m,M,u*.34,u*.1,A,0,7),t.fill()}e.strokeStyle=Xt(.1),e.lineWidth=6,e.strokeRect(h,d,a,a),n.strokeStyle="#0c0d0e",n.lineWidth=5,n.strokeRect(h,d,a,a);for(const[v,g]of[[h+14,d+14],[h+a-14,d+14],[h+14,d+a-14],[h+a-14,d+a-14]])e.fillStyle=Xt(.25),e.beginPath(),e.arc(v,g,5,0,7),e.fill(),n.fillStyle="#17181a",n.beginPath(),n.arc(v,g,5,0,7),n.fill()}const l=n.createLinearGradient(0,0,s,0);l.addColorStop(.2,"rgba(150,155,160,0)"),l.addColorStop(.5,"rgba(150,155,160,0.16)"),l.addColorStop(.8,"rgba(150,155,160,0)"),n.fillStyle=l,n.fillRect(0,0,s,s);const c=t.createLinearGradient(0,0,s,0);c.addColorStop(.2,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.35)"),c.addColorStop(.8,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(0,0,s,s),As(n,r,s,260,"#8d9196",.2,1.2),As(t,r,s,200,"#202020",.2,2);for(let o=0;o<26;o++){const f=r()*s,h=r()*s,d=6+r()*34,p=n.createRadialGradient(f,h,0,f,h,d);p.addColorStop(0,"rgba(8,8,10,0.55)"),p.addColorStop(1,"rgba(8,8,10,0)"),n.fillStyle=p,n.fillRect(f-d,h-d,2*d,2*d);const u=t.createRadialGradient(f,h,0,f,h,d);u.addColorStop(0,"rgba(0,0,0,0.6)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(f-d,h-d,2*d,2*d)}}function nv(n,e,t,i,s,r){n.fillStyle="#6c7074",n.fillRect(0,0,s,s),t.fillStyle=Xt(.42),t.fillRect(0,0,s,s),i.fillStyle=Xt(1),i.fillRect(0,0,s,s);for(let a=0;a<1400;a++){const l=r()*s,c=r()*s,o=20+r()*160,f=90+r()*70|0;n.strokeStyle=`rgba(${f},${f+3},${f+6},0.25)`,n.lineWidth=1,n.beginPath(),n.moveTo(c,l),n.lineTo(c+o,l+(r()-.5)*2),n.stroke()}for(let a=0;a<60;a++){const l=r()*s,c=r()*s,o=8+r()*46,f=n.createRadialGradient(l,c,0,l,c,o);f.addColorStop(0,r()<.5?"rgba(92,52,28,0.5)":"rgba(20,20,24,0.5)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-o,c-o,2*o,2*o);const h=t.createRadialGradient(l,c,0,l,c,o);h.addColorStop(0,"rgba(255,255,255,0.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(l-o,c-o,2*o,2*o)}As(n,r,s,200,"#c2c6ca",.15,1),As(e,r,s,120,"#555",.15,1.5)}function iv(n,e,t,i,s,r){n.fillStyle="#e4e4e0",n.fillRect(0,0,s,s),t.fillStyle=Xt(.55),t.fillRect(0,0,s,s),i.fillStyle=Xt(.1),i.fillRect(0,0,s,s);for(let a=0;a<300;a++){const l=r()*s,c=r()*s,o=.8+r()*r()*r()*9;n.fillStyle=`rgba(${100+r()*50|0},${100+r()*45|0},${104+r()*40|0},0.8)`,n.beginPath(),n.ellipse(l,c,o,o*(.3+r()*.8),r()*3,0,7),n.fill(),i.fillStyle=Xt(.5),i.beginPath(),i.arc(l,c,o,0,7),i.fill(),e.fillStyle=Xt(.42),e.beginPath(),e.arc(l,c,o,0,7),e.fill(),t.fillStyle=Xt(.3),t.beginPath(),t.arc(l,c,o,0,7),t.fill()}Dl(n,r,s,30,"rgba(50,38,28,0.8)"),As(n,r,s,200,"#70706c",.1,1)}function sv(n,e,t,i,s,r){n.fillStyle="#d8d6d0",n.fillRect(0,0,s,s),t.fillStyle=Xt(.92),t.fillRect(0,0,s,s),i.fillStyle=Xt(0),i.fillRect(0,0,s,s);for(let a=0;a<s;a+=4)e.fillStyle=Xt(.44),e.fillRect(0,a,s,2);for(let a=0;a<s;a+=4)e.fillStyle="rgba(160,160,160,0.5)",e.fillRect(a,0,2,s);for(let a=0;a<40;a++){const l=r()*s,c=6+r()*20,o=e.createLinearGradient(0,l,0,l+c);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.5)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,l,s,c),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,l+c*.6,s,c*.5)}for(let a=0;a<50;a++){const l=r()*s,c=r()*s,o=10+r()*50,f=n.createRadialGradient(l,c,0,l,c,o);f.addColorStop(0,"rgba(40,34,28,0.3)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-o,c-o,2*o,2*o)}}let vo=null;function Zf(){return vo||(vo={panel:vr(11,1024,ev,{bump:2.4}),floor:vr(23,1024,tv,{bump:3,grime:.45}),metal:vr(37,512,nv,{bump:1.2}),paint:vr(41,512,iv,{bump:1.6}),cloth:vr(53,256,sv,{bump:2.2,grime:.2})},vo)}const gu={neonViolet:14242287,turquoise:8702925},zo=6,rv={uWake:{value:0},uTime:{value:0},uUzQ:{value:2},uUzOff:{value:0},uAO:{value:.5},uWakeA:{value:new vt(gu.turquoise)},uWakeB:{value:new vt(gu.neonViolet)}},ov=`
attribute vec3 aFlat; attribute vec3 aFlatN;
varying vec3 vFlat; varying vec3 vFlatN;
`,av=`
varying vec3 vFlat; varying vec3 vFlatN;
uniform vec4 uFrost[${zo}];
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform float uWake; uniform float uTime; uniform float uUzQ; uniform float uUzOff; uniform float uAO;
uniform vec3 uWakeA; uniform vec3 uWakeB;
float uzHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float uzNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(uzHash(i), uzHash(i + vec2(1, 0)), f.x), mix(uzHash(i + vec2(0, 1)), uzHash(i + vec2(1, 1)), f.x), f.y);
}
// Линии треугольной решётки: три семейства под 120 градусов. Отрезок между двумя узлами
// включён, если его номер по периодическому правилу (период 3) ниже порога gate.
// Линия сглажена по площади пикселя и ГАСНЕТ вдали (far): издали рисунка нет, есть иней.
// dx, dy: производные p по экрану, посчитанные В НАЧАЛЕ шейдера. Внутри веток и после раннего выхода
// fwidth() не определён: на GPU Apple он отдавал мусор плитками, и стена рассыпалась на квадраты.
float uzLines(vec2 p, float w, float gate, float breathe, vec2 dx, vec2 dy) {
  float acc = 0.0;
  for (int k = 0; k < 3; k++) {
    float an = float(k) * 2.0943951;
    vec2 n = vec2(cos(an), sin(an)), t = vec2(-n.y, n.x);
    float a = dot(p, n), b = dot(p, t);
    float id = floor(a + 0.5), d = abs(a - id);
    float sg = floor(0.8660254 * b - 0.5 * id);
    float h = uzHash(vec2(mod(id, 3.0) + float(k) * 3.0, mod(sg, 3.0)));
    float g = gate + breathe * sin(uTime * 0.35 + h * 6.2831);
    float F = max(abs(dot(dx, n)) + abs(dot(dy, n)), 1e-4);
    float box = max(0.0, min(d + 0.5 * F, w) - max(d - 0.5 * F, -w)) / F;
    acc = max(acc, step(h, g) * box * (1.0 - smoothstep(0.02, 0.07, F)));
  }
  return acc;
}
// узел решётки: расстояние до ближайшей вершины
float uzNode(vec2 p) {
  vec2 q = vec2(p.x - p.y * 0.5773503, p.y * 1.1547005);
  vec2 i = floor(q + 0.5);
  float best = 9.0;
  for (int dx = -1; dx <= 1; dx++) for (int dy = -1; dy <= 1; dy++) {
    vec2 c = i + vec2(float(dx), float(dy));
    best = min(best, length(p - vec2(c.x + c.y * 0.5, c.y * 0.8660254)));
  }
  return best;
}
// Затенение в углах помещения: аналитически, по расстоянию до пола, потолка и стен.
// Плоскость, параллельная самой поверхности, не считается. Дёшево и без шума, в отличие от
// экранного затенения, и «сажает» на пол и стены всё, что к ним примыкает.
float roomAO() {
  vec3 dmin = max(vFlat - uRoomMin, 0.0), dmax = max(uRoomMax - vFlat, 0.0), an = abs(vFlatN);
  vec3 k = 1.0 - uAO * (exp(-dmin * 3.2) + exp(-dmax * 3.2) * 0.8);
  return mix(k.x, 1.0, an.x) * mix(k.y, 1.0, an.y) * mix(k.z, 1.0, an.z);
}
// Узор. cov: сколько поверхности подо льдом; line: рисунок во льду; hgt: высота льда (рельеф);
// glow: свечение проснувшегося.
void uzorEval(out float cov, out float line, out float hgt, out vec3 glow) {
  cov = 0.0; line = 0.0; hgt = 0.0; glow = vec3(0.0);
  // Проекция и её экранные производные считаются ДО любого условия (см. uzLines).
  vec3 an = abs(vFlatN);
  vec2 p = an.y > an.x && an.y > an.z ? vFlat.xz : (an.x > an.z ? vFlat.zy : vFlat.xy);
  vec2 dpx = dFdx(p), dpy = dFdy(p);
  float fw = max(length(dpx), length(dpy));        // сколько метров поверхности в одном пикселе
  if (uUzOff > 0.5) return;
  // РАННИЙ ВЫХОД: пиксель вне очагов своего помещения не платит ни за шум, ни за линии
  float m0 = 0.0;
  for (int i = 0; i < ${zo}; i++) {
    vec3 d = vFlat - uFrost[i].xyz; float r = uFrost[i].w * (1.0 + 0.4 * uWake) * 1.45;
    m0 = max(m0, 1.0 - dot(d, d) / (r * r));
  }
  if (m0 <= 0.0) return;
  float n1 = uzNoise(p * 2.3), n2 = uzNoise(p * 7.1), n3 = uzNoise(p * 23.0);
  float nz = n1 * 0.55 + n2 * 0.3 + n3 * 0.15;
  float m = 0.0;
  for (int i = 0; i < ${zo}; i++) {
    float r = uFrost[i].w * (1.0 + 0.4 * uWake);
    float d = length(vFlat - uFrost[i].xyz) / r;
    m = max(m, 1.0 - smoothstep(0.15, 1.0, d + (nz - 0.5) * 1.2));
  }
  if (m <= 0.001) return;
  float soft = smoothstep(0.0, 0.4, m);
  // жилы роста: гребни медленного шума. Вдоль них рисунок густой, между ними пустоты
  float rg = 1.0 - abs(2.0 * uzNoise(p * 0.85 + vec2(n1, n2) * 0.9 + 3.7) - 1.0);
  float trunk = smoothstep(0.80, 0.97, rg), nearT = smoothstep(0.45, 0.92, rg);
  // медленный поворот и дыхание рисунка у проснувшегося
  float rot = uWake * 0.06 * sin(uTime * 0.11);
  mat2 rm = mat2(cos(rot), -sin(rot), sin(rot), cos(rot));
  vec2 pr = rm * p, drx = rm * dpx, dry = rm * dpy;
  float br = 0.08 * uWake;
  // рисунок во льду: чем ближе к жиле, тем плотнее; период мотива три ячейки
  float dens = 0.62 * nearT;     // вдали от жил рисунка нет вовсе: чистая изморозь
  float l1 = uzLines(pr / 0.07, 0.03, min(m * 1.3, dens + 0.06), br, drx / 0.07, dry / 0.07);
  float l2 = 0.0, l3 = 0.0;
  if (uUzQ > 0.5) l2 = uzLines(pr / 0.0233333, 0.045, min(m * 1.1, dens), br, drx / 0.0233333, dry / 0.0233333);
  if (uUzQ > 1.5) l3 = uzLines(pr / 0.0077777, 0.07, min(m, dens - 0.08), br, drx / 0.0077777, dry / 0.0077777);
  line = max(l1, max(l2 * 0.9, l3 * 0.75)) * soft * step(0.05, m);
  // изморозь: зернистая, с наплывом по краю пятна и кристаллами-искрами
  // Зерно гаснет, когда его ячейка становится мельче пикселя: каждая октава по своей частоте и по обеим
  // осям экрана. Раньше гашение смотрело на одну ось и отпускало зерно в 1,6 см при пикселе 1,4 см:
  // на стене в семи метрах получался муар крупными квадратами, менявшийся от поворота взгляда.
  float gf = clamp(1.0 - fw * 61.0 * 1.5, 0.0, 1.0), gf2 = clamp(1.0 - fw * 143.0 * 1.5, 0.0, 1.0);
  // Две октавы шума повёрнуты на разные углы: у шума на прямой сетке зерно читалось квадратами,
  // потому что обе октавы лежали по одним осям.
  mat2 r1 = mat2(0.8253, -0.5646, 0.5646, 0.8253), r2 = mat2(-0.3233, -0.9463, 0.9463, -0.3233);
  float grain = uzNoise(r1 * p * 61.0) * mix(0.5, uzNoise(r2 * p * 143.0 + 5.3), gf2) * gf + 0.25 * (1.0 - gf);
  float rim = smoothstep(0.0, 0.25, m) * (1.0 - smoothstep(0.25, 0.7, m));
  float body = smoothstep(0.38, 0.72, nz + 0.35 * m);      // лёд лежит пятнами, между ними голый металл
  cov = clamp(body * (0.35 + 0.5 * nz) + rim * 0.22 * body + grain * 0.5 * body, 0.0, 1.0) * soft;
  float sp = 0.0;
  if (uUzQ > 1.5) {
    // кристаллы-иглы: в каждой клетке повёрнутой сетки игла своего направления (раньше искра была
    // целой квадратной клеткой, и вблизи лёд выглядел мозаикой)
    vec2 q = r1 * p * 250.0, c = floor(q), f = fract(q) - 0.5;
    float an = uzHash(c) * 6.2832; vec2 dr = vec2(cos(an), sin(an));
    float needle = smoothstep(0.46, 0.12, abs(dot(f, dr))) * smoothstep(0.075, 0.018, abs(dot(f, vec2(-dr.y, dr.x))));
    sp = step(0.86, uzHash(c + 3.1)) * needle * clamp(1.0 - fw * 250.0 * 1.5, 0.0, 1.0) * (0.55 + 0.45 * sin(uzHash(c + 7.0) * 40.0 + dot(vFlat, vec3(31.0, 17.0, 23.0)) + uTime * 0.6));
  }
  // высота: наросты изморози, в них прорезаны гладкие каналы рисунка
  hgt = cov * (0.55 + 0.45 * n3 + 0.5 * grain) - line * 0.7;
  cov = clamp(cov + sp * 0.6, 0.0, 1.0);
  // проснувшийся: светятся ЖИЛЫ и то, что к ним примыкает; между жилами темно
  if (uWake > 0.001) {
    float grow = smoothstep(0.0, 0.6, m * 1.4 - (1.0 - uWake) * 0.9 + 0.12 * sin(uTime * 0.23 + n1 * 6.0));
    float v0 = uzLines(pr / 0.21, 0.02, trunk * 0.95 + nearT * 0.25, br, drx / 0.21, dry / 0.21);
    float nd = uzNode(pr / 0.21);
    float F0 = (abs(drx.x) + abs(dry.x)) / 0.21;
    float node = (1.0 - smoothstep(0.05, 0.05 + F0 * 1.5, abs(nd - 0.16))) * trunk + (1.0 - smoothstep(0.035, 0.05 + F0, nd)) * nearT;
    float ph = dot(pr, vec2(3.1, 2.3)) - uTime * 0.7;
    float wave = 0.5 + 0.5 * sin(ph) * sin(ph * 0.37 + 1.3);
    vec3 wc = mix(uWakeA, uWakeB, 0.5 + 0.5 * sin(ph * 0.21 + uTime * 0.13 + n1 * 3.0));
    float halo = trunk * (0.10 + 0.25 * wave);
    glow = wc * (v0 * (1.4 + 3.2 * wave) + node * (1.0 + 2.0 * wave) + line * nearT * (0.5 + wave) + halo) * uWake * grow * soft;
    line = max(line, max(v0, node) * grow);
  }
}
`,lv=`
#include <normal_fragment_maps>
float uzAO = roomAO();
{
  float uzCov; float uzLine; float uzH; vec3 uzGlow;
  uzorEval(uzCov, uzLine, uzH, uzGlow);
  // производные для рельефа льда: тоже до условия
  vec3 uzSx = dFdx(-vViewPosition), uzSy = dFdy(-vViewPosition);
  float uzHx = dFdx(uzH), uzHy = dFdy(uzH);
  if (uzCov > 0.0 || uzLine > 0.0) {
    // лёд: белёсая изморозь, в ней тёмные стеклянные каналы рисунка со светлой кромкой
    vec3 rime = vec3(0.56, 0.76, 1.0);
    vec3 glass = vec3(0.10, 0.22, 0.34);
    vec3 ice = mix(rime, glass, uzLine * 0.85);
    ice = mix(ice, vec3(0.03, 0.04, 0.07), uWake * 0.85);
    diffuseColor.rgb = mix(diffuseColor.rgb, ice, uzCov * 0.92);
    roughnessFactor = mix(roughnessFactor, mix(0.62, 0.10, uzLine), uzCov);
    metalnessFactor *= 1.0 - uzCov * 0.9;
    if (uUzQ > 0.5) {
      // рельеф по производным высоты: у льда появляется толщина, каналы читаются как прорезанные
      vec3 r1 = cross(uzSy, normal), r2 = cross(normal, uzSx);
      float det = dot(uzSx, r1);
      vec3 grad = sign(det) * (uzHx * r1 + uzHy * r2);
      normal = normalize(abs(det) * normal - grad * 0.012);
    }
    // лёд холодный и под тёплым светом хвоста: собственное слабое свечение в синеву.
    // Это и первый намёк игроку: иней, который чуть светится сам, не иней.
    totalEmissiveRadiance += vec3(0.036, 0.085, 0.15) * uzCov * (1.0 - uWake) + uzGlow;
  }
  diffuseColor.rgb *= mix(1.0, uzAO, 0.45);
}
`,cv=`
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= uzAO;
reflectedLight.indirectSpecular *= uzAO;
`;function uv(n){Object.assign(n.uniforms,rv,this.userData.room),n.vertexShader=ov+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlat = aFlat; vFlatN = aFlatN;`),n.fragmentShader=av+n.fragmentShader.replace("#include <normal_fragment_maps>",lv).replace("#include <aomap_fragment>",cv)}function fv(n,e){return{uFrost:{value:Array.from({length:zo},()=>new Qt(0,-100,0,.001))},uRoomMin:{value:new le(...n)},uRoomMax:{value:new le(...e)}}}function _r(n,e,{color:t=16777215,rough:i=1,metal:s=1,normal:r=1}={}){const a=Zf()[n],l=new mn({map:a.map,normalMap:a.normalMap,roughnessMap:a.orm,metalnessMap:a.orm,color:t,roughness:i,metalness:s,vertexColors:!0});return l.normalScale.set(r,r),l.userData.room=e,l.onBeforeCompile=uv,l.customProgramCacheKey=()=>"uzor2",l}const Yo={wall:["panel",16777215],wallDark:["panel",6120555],ceil:["panel",4014663],floor:["floor",16777215],steel:["metal",16777215],steelDark:["metal",4869458],bronze:["metal",12092746],copper:["metal",13662538],weld:["metal",15133938],orange:["paint",13132830],yellow:["paint",13214247],teal:["paint",3112838],white:["paint",14276559],paper:["paint",6118229],red:["paint",9316898],rubber:["cloth",1776671],cloth:["cloth",7305827],clothBlue:["cloth",3952491],clothWarm:["cloth",10123861]};function Ui(n,e=1,t=null){const i=new bs({color:new vt(n).multiplyScalar(e),map:t,toneMapped:!1});return i.userData.unlit=!0,i.userData.noShadow=!0,i}function dv(n){return{panel:_r("panel",n),floor:_r("floor",n,{rough:.85}),metal:_r("metal",n),paint:_r("paint",n),cloth:_r("cloth",n)}}const Kn={max:.45,thin:.012,vol:.035,gap:.014,touch:.006,item:.6},Ar=n=>[n.x1-n.x0,n.y1-n.y0,n.z1-n.z0],hv=n=>{const[e,t,i]=Ar(n);return Math.max(e,t,i)<=Kn.max&&t>=Kn.thin&&Math.min(e,i)>=Kn.thin&&e*t*i<=Kn.vol};function pv(n,{floors:e=[0]}={}){const i=new Map,s=(m,M)=>m+","+M,r=(m,M)=>{if(!(m.x1-m.x0>60||m.z1-m.z0>200))for(let A=Math.floor((m.x0-.01)/.5);A<=Math.floor((m.x1+.01)/.5);A++)for(let y=Math.floor((m.z0-.01)/.5);y<=Math.floor((m.z1+.01)/.5);y++)M(s(A,y))},a=[];n.forEach((m,M)=>{m._n=M,m._small=hv(m),m.x1-m.x0>60||m.z1-m.z0>200?a.push(m):r(m,A=>(i.get(A)||i.set(A,[]).get(A)).push(m))});const l=m=>{const M=new Set(a);return r(m,A=>{for(const y of i.get(A)||[])M.add(y)}),M.delete(m),M},c=[],o=new Set;for(const m of n){if(!m._small||m.fix||m.loose||m.soft===!1)continue;const M=(m.x0+m.x1)/2,A=(m.y0+m.y1)/2,y=(m.z0+m.z1)/2,T=(m.x1-m.x0)*(m.z1-m.z0);let R=e.some(O=>Math.abs(m.y0-O)<=Kn.gap),b=!1,L=!1;for(const O of l(m)){const z=(O.x1-O.x0)*(O.z1-O.z0),V=M>=O.x0-.005&&M<=O.x1+.005&&y>=O.z0-.005&&y<=O.z1+.005;if(V&&!O._small&&A>O.y0&&A<O.y1-.004){b=!0;break}V&&!R&&Math.abs(m.y0-O.y1)<=Kn.gap&&(!O._small||z>=T*2.5)&&(R=!0),Math.abs(O.y0-m.y1)<=Kn.gap&&z>T*1.5&&O.x0<m.x1&&O.x1>m.x0&&O.z0<m.z1&&O.z1>m.z0&&(L=!0)}b||L||(c.push(m),R&&o.add(m))}const f=new Map(c.map(m=>[m,m])),h=new Map(c.map(m=>[m,{x0:m.x0,x1:m.x1,y0:m.y0,y1:m.y1,z0:m.z0,z1:m.z1}])),d=m=>{for(;f.get(m)!==m;)f.set(m,f.get(f.get(m))),m=f.get(m);return m},p=new Set(c),u=Kn.touch;for(const m of c)for(const M of l(m)){if(!p.has(M)||M._n<m._n||m.x0>M.x1+u||M.x0>m.x1+u||m.y0>M.y1+u||M.y0>m.y1+u||m.z0>M.z1+u||M.z0>m.z1+u||m.solo&&M.solo&&o.has(m)&&o.has(M))continue;const A=d(m),y=d(M);if(A===y)continue;const T=h.get(A),R=h.get(y),b={x0:Math.min(T.x0,R.x0),x1:Math.max(T.x1,R.x1),y0:Math.min(T.y0,R.y0),y1:Math.max(T.y1,R.y1),z0:Math.min(T.z0,R.z0),z1:Math.max(T.z1,R.z1)};Math.max(...Ar(b))>Kn.item||(f.set(y,A),h.set(A,b))}const v=new Map;for(const m of c){const M=d(m);(v.get(M)||v.set(M,[]).get(M)).push(m)}const g=[];for(const m of v.values()){if(!m.some(R=>o.has(R)))continue;const M=h.get(d(m[0])),A=new Set(m);let y=!1;const T=[];for(const R of m)for(const b of l(R))if(!(A.has(b)||p.has(b)||b.fix||b.loose||Math.max(...Ar(b))>Kn.max)&&!(R.x0>b.x1+u||b.x0>R.x1+u||R.y0>b.y1+u||b.y0>R.y1+u||R.z0>b.z1+u||b.z0>R.z1+u)){if(b.soft===!1){y=!0;break}b.y0>=M.y0+.008&&!b._small&&Math.max(Math.max(M.x1,b.x1)-Math.min(M.x0,b.x0),Math.max(M.z1,b.z1)-Math.min(M.z0,b.z0))<=Kn.item&&(A.add(b),T.push(b))}if(!y){for(const R of T)M.x0=Math.min(M.x0,R.x0),M.x1=Math.max(M.x1,R.x1),M.y1=Math.max(M.y1,R.y1),M.z0=Math.min(M.z0,R.z0),M.z1=Math.max(M.z1,R.z1);g.push({parts:[...m,...T].map(R=>R._n),box:M})}}for(let m=g.length-1;m>=0;m--){const M=g[m].box;if(Math.max(...Ar(M))>.07)continue;const A=(M.x0+M.x1)/2,y=(M.z0+M.z1)/2,T=g.find(R=>R!==g[m]&&Math.max(...Ar(R.box))>.07&&A>R.box.x0&&A<R.box.x1&&y>R.box.z0&&y<R.box.z1&&M.y0>=R.box.y0+.015&&M.y0<=R.box.y1+Kn.gap+.01);T&&(T.parts.push(...g[m].parts),T.box.y1=Math.max(T.box.y1,M.y1),g.splice(m,1))}return g.sort((m,M)=>m.parts[0]-M.parts[0]),g}function mv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,c=new rn;c.morphTargetsRelative=l;let o=0;for(let f=0;f<n.length;++f){const h=n[f];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[u].length!==n[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(h.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,u,f),o+=u}}if(t){let f=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let u=0;u<p.count;++u)h.push(p.getX(u)+f);f+=n[d].attributes.position.count}c.setIndex(h)}for(const f in r){const h=xu(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in a){const h=a[f][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<h;++d){const p=[];for(let v=0;v<a[f].length;++v)p.push(a[f][v][d]);const u=xu(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(u)}}}return c}function xu(n){let e,t,i,s=-1,r=0;for(let o=0;o<n.length;++o){const f=n[o];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),l=new vn(a,t,i);let c=0;for(let o=0;o<n.length;++o){const f=n[o];if(f.isInterleavedBufferAttribute){const h=c/t;for(let d=0,p=f.count;d<p;d++)for(let u=0;u<t;u++){const v=f.getComponent(d,u);l.setComponent(d+h,u,v)}}else a.set(f.array,c);c+=f.count*t}return s!==void 0&&(l.gpuType=s),l}const yr=new le;function qn(n,e,t,i,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;yr.copy(e),yr[i]=0,yr.normalize();const o=.5*a/(a+l),f=1-yr.angleTo(n)/c;return Math.sign(yr[t])===1?f*o:l/(a+l)+o+o*(1-f)}class lc extends Vt{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new le,o=new le,f=new le(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,u=h.length/6,v=new le,g=.5/a;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(c.fromArray(h,m),o.copy(c),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),h[m+0]=f.x*Math.sign(c.x)+o.x*r,h[m+1]=f.y*Math.sign(c.y)+o.y*r,h[m+2]=f.z*Math.sign(c.z)+o.z*r,d[m+0]=o.x,d[m+1]=o.y,d[m+2]=o.z,Math.floor(m/u)){case 0:v.set(1,0,0),p[M+0]=qn(v,o,"z","y",r,i),p[M+1]=1-qn(v,o,"y","z",r,t);break;case 1:v.set(-1,0,0),p[M+0]=1-qn(v,o,"z","y",r,i),p[M+1]=1-qn(v,o,"y","z",r,t);break;case 2:v.set(0,1,0),p[M+0]=1-qn(v,o,"x","z",r,e),p[M+1]=qn(v,o,"z","x",r,i);break;case 3:v.set(0,-1,0),p[M+0]=1-qn(v,o,"x","z",r,e),p[M+1]=1-qn(v,o,"z","x",r,i);break;case 4:v.set(0,0,1),p[M+0]=1-qn(v,o,"x","y",r,e),p[M+1]=1-qn(v,o,"y","x",r,t);break;case 5:v.set(0,0,-1),p[M+0]=qn(v,o,"x","y",r,e),p[M+1]=1-qn(v,o,"y","x",r,t);break}}static fromJSON(e){return new lc(e.width,e.height,e.depth,e.segments,e.radius)}}const Nr=42,_o=new vt,gv=new le(1,0,0);function jf(n){const e=n.z/Nr,t=Nr-n.y;return n.set(n.x,Nr-t*Math.cos(e),t*Math.sin(e))}function ys(n,e=new dn){return e.setFromAxisAngle(gv,-n/Nr)}function Vn(n,e,t,i=new le){return jf(i.set(n,e,t))}function xv(n){const e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*3),s=new Float32Array(e.count*3),r=new le;for(let a=0;a<e.count;a++){const l=e.getX(a),c=e.getY(a),o=e.getZ(a);i[a*3]=l,i[a*3+1]=c,i[a*3+2]=o;const f=t.getX(a),h=t.getY(a),d=t.getZ(a);s[a*3]=f,s[a*3+1]=h,s[a*3+2]=d,jf(r.set(l,c,o)),e.setXYZ(a,r.x,r.y,r.z);const p=o/Nr,u=Math.cos(p),v=Math.sin(p);t.setXYZ(a,f,h*u+d*v,-h*v+d*u)}return n.setAttribute("aFlat",new vn(i,3)),n.setAttribute("aFlatN",new vn(s,3)),n.computeBoundingSphere(),n.computeBoundingBox(),n}new zt;const vv=new En,_v=new le,yv=new le(1,1,1),vu=[],Mv={floors:[0]};function bv(n,e){const t=[],i=(f,h,d,p,u,v)=>{h-f>1e-4&&p-d>1e-4&&v-u>1e-4&&t.push({x0:f,x1:h,y0:d,y1:p,z0:u,z1:v})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}class ai{constructor({record:e=!1}={}){this.bins=new Map,this.record=e,this.fix="",this.solo=!1,this.parts=[]}fixed(e,t){const i=this.fix;this.fix=e||"закреплено";try{t()}finally{this.fix=i}return this}note(e,t){if(!this.record)return;t.computeBoundingBox();const i=t.boundingBox,s=Yo[e],r={mat:e,fix:this.fix,solo:this.solo,soft:!!s,at:ai.trace?ai.trace():"",x0:i.min.x,x1:i.max.x,y0:i.min.y,y1:i.max.y,z0:i.min.z,z1:i.max.z};this.parts.push({p:r,g:t,bin:s?s[0]:e})}takeLoose(){const e=this.parts,t=pv(e.map(s=>s.p),{floors:Mv.floors}),i=new Set;for(const s of t){const r=s.box,a=(r.x0+r.x1)/2,l=(r.y0+r.y1)/2,c=(r.z0+r.z1)/2,o="lz"+vu.length,f=s.parts.map(h=>{const d=e[h];return i.add(d.g),d.p.loose=o,d.g.translate(-a,-l,-c),{mat:d.p.mat,faktura:d.bin,g:d.g}});vu.push({id:o,x:a,y:l,z:c,h:[Math.max(.02,(r.x1-r.x0)/2),Math.max(.012,(r.y1-r.y0)/2),Math.max(.02,(r.z1-r.z0)/2)],vol:(r.x1-r.x0)*(r.y1-r.y0)*(r.z1-r.z0),geos:f})}if(i.size)for(const[s,r]of[...this.bins]){const a=r.filter(l=>!i.has(l));a.length?this.bins.set(s,a):this.bins.delete(s)}this.parts=[]}add(e,t,i){let s=t.index?t.toNonIndexed():t.clone();for(const a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);s.attributes.uv||s.setAttribute("uv",new vn(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),this.note(e,s);const r=Yo[e];if(r){_o.set(r[1]);const a=s.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=_o.r,l[c*3+1]=_o.g,l[c*3+2]=_o.b;s.setAttribute("color",new vn(l,3)),e=r[0]}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(s),this}addColored(e,t){const i=t.index?t.toNonIndexed():t.clone();for(const s of Object.keys(i.attributes))["position","normal","uv","color"].includes(s)||i.deleteAttribute(s);if(i.attributes.uv||i.setAttribute("uv",new vn(new Float32Array(i.attributes.position.count*2),2)),!i.attributes.color){const s=i.attributes.position.count,r=new Float32Array(s*3).fill(1);i.setAttribute("color",new vn(r,3))}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(i),this}mtx(e,t,i,s=0,r=0,a=0,l=1,c=1,o=1){return new zt().compose(_v.set(e,t,i),new dn().setFromEuler(vv.set(s,r,a,"YXZ")),yv.set(l,c,o)).clone()}box(e,t,i,s,r,a,l,{rx:c=0,ry:o=0,rz:f=0,tile:h=2,uo:d=0,vo:p=0,bevel:u}={}){const v=c||o||f;if(ai.holes&&ai.holes.length&&!v&&!this.noHoles){const O={x0:t-r/2,x1:t+r/2,y0:i-a/2,y1:i+a/2,z0:s-l/2,z1:s+l/2},z=ai.holes.filter(V=>V.x0<O.x1&&V.x1>O.x0&&V.y0<O.y1&&V.y1>O.y0&&V.z0<O.z1&&V.z1>O.z0);if(z.length){let V=[O];for(const H of z)V=V.flatMap(Q=>bv(Q,H));this.noHoles=!0;try{for(const H of V)this.box(e,(H.x0+H.x1)/2,(H.y0+H.y1)/2,(H.z0+H.z1)/2,H.x1-H.x0,H.y1-H.y0,H.z1-H.z0,{tile:h,uo:d,vo:p,bevel:0})}finally{this.noHoles=!1}return this}}const g=v?1:Math.max(1,Math.ceil(l/.8)),m=v&&Math.abs(Math.abs(o)-Math.PI/2)<.01?Math.max(1,Math.ceil(r/.8)):1,M=Math.min(r,a,l),A=Math.max(r,a,l);u===void 0&&(u=M>=.1&&A<=2.2&&g<=3?Math.min(.022,M*.14):0);const y=u?new lc(r,a,l,1,u):new Vt(r,a,l,m,1,g),T=y.index?y.toNonIndexed():y,R=T.attributes.position,b=T.attributes.normal,L=T.attributes.uv;for(let O=0;O<R.count;O++){const z=R.getX(O)+(v?0:t),V=R.getY(O)+(v?0:i),H=R.getZ(O)+(v?0:s),Q=Math.abs(b.getX(O)),G=Math.abs(b.getY(O));Q>.5?L.setXY(O,H/h+d,V/h+p):G>.5?L.setXY(O,z/h+d,H/h+p):L.setXY(O,z/h+d,V/h+p)}return this.add(e,T,this.mtx(t,i,s,c,o,f))}slab(e,t,i,s,r,a,l,c){return this.box(e,(t+r)/2,(i+a)/2,(s+l)/2,Math.abs(r-t),Math.abs(a-i),Math.abs(l-s),c)}pipe(e,t,i,s,{seg:r=12,cap:a=!1}={}){const l=new le(...t),c=new le(...i),o=l.distanceTo(c),f=new _i(s,s,o,r,Math.max(1,Math.ceil(o/.8)),!a),h=f.attributes.uv;for(let p=0;p<h.count;p++)h.setXY(p,h.getX(p)*Math.max(1,Math.round(s*12)),h.getY(p)*o/2);const d=new dn().setFromUnitVectors(new le(0,1,0),c.clone().sub(l).normalize());return this.add(e,f,new zt().compose(l.clone().add(c).multiplyScalar(.5),d,new le(1,1,1)))}cable(e,t,i=.025,{seg:s=6,tension:r=.5}={}){const a=new Df(t.map(c=>new le(...c)),!1,"catmullrom",r),l=Math.max(8,Math.ceil(a.getLength()/.12));return this.add(e,new rc(a,l,i,s,!1))}wall(e,t,i,s,r,a,l,c,o=[],f){const h=o.slice().sort((v,g)=>v.a0-g.a0),d=(v,g,m,M)=>{g-v<1e-4||M-m<1e-4||(t==="x"?this.slab(e,i-c/2,m,v,i+c/2,M,g,f):this.slab(e,v,m,i-c/2,g,M,i+c/2,f))},p=.003;let u=s;for(const v of h)d(u,v.a0-p,a,l),d(v.a0-p,v.a1+p,a,v.y0-p),d(v.a0-p,v.a1+p,v.y1+p,l),u=v.a1+p;return d(u,r,a,l),this}build(e,{shadows:t=!0}={}){this.record&&this.takeLoose();const i=new Js;for(const[s,r]of this.bins){const a=e[s];if(!a)throw new Error("нет материала "+s);const l=xv(mv(r,!1));for(const o of r)o.dispose();const c=new Et(l,a);c.name=s,c.castShadow=t&&!a.transparent&&!a.userData.noShadow,c.receiveShadow=!a.userData.unlit,i.add(c)}return this.bins.clear(),i}}class Sv{constructor(e,{spots:t=3,points:i=3}={}){this.defs=[],this.spots=[],this.points=[],this.slotDef=[],this.dirty=[],this.rr=0,this.shadowsPerFrame=3,this.forceShadows=!1;for(let s=0;s<t;s++){const r=new ep(16777215,0,30,.6,.5,1.6);r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.0015,r.shadow.normalBias=.03,r.shadow.camera.near=.2,r.shadow.autoUpdate=!1,e.add(r,r.target),this.spots.push(r),this.slotDef.push(null),this.dirty.push(!0)}for(let s=0;s<i;s++){const r=new kf(16777215,0,12,1.8);e.add(r),this.points.push(r)}this.nSpots=t,this.nPoints=i}setTier({spots:e,shadowSpots:t,shadowSize:i,points:s,shadowsPerFrame:r}){this.nSpots=Math.min(e,this.spots.length),this.nPoints=Math.min(s,this.points.length),this.shadowsPerFrame=r,this.spots.forEach((a,l)=>{a.visible=l<this.nSpots,a.castShadow=l<t,a.shadow.mapSize.x!==i&&(a.shadow.mapSize.set(i,i),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)),this.dirty[l]=!0}),this.points.forEach((a,l)=>{a.visible=l<this.nPoints})}add(e){return e.world=Vn(...e.pos),e.to&&(e.worldTo=Vn(...e.to)),e.reach=e.reach||26,e.col=new vt(e.color),this.defs.push(e),e}touch(e,t){this.spots.forEach((i,s)=>{const r=this.slotDef[s];r&&Math.hypot(r.pos[0]-e,r.pos[2]-t)<(r.dist||14)+1&&(this.dirty[s]=!0)})}update(e,t,i,s=0,r=null){const a=(o,f,h)=>{const d=[];for(const p of this.defs){if(p.kind!==o||p.off)continue;const u=Math.hypot(p.pos[0]-e,p.pos[2]-t),v=1-Math.min(1,Math.max(0,(u-(p.reach-5))/5));v>0&&d.push([v*(p.prio||1),v,p])}d.sort((p,u)=>u[0]-p[0]);for(let p=0;p<f.length;p++){const u=f[p],v=p<h?d[p]:null;if(!v){u.intensity=0,o==="spot"&&(this.slotDef[p]=null);continue}const g=v[2],m=g.wakeKeep??.16;u.color.copy(g.col),s>0&&r&&u.color.lerp(r,s*.75),u.intensity=g.power*v[1]*(g.flicker?g.flicker(i):1)*(1-s*(1-m)),u.position.copy(g.world),u.distance=g.dist||14,u.decay=g.decay??(o==="spot"?1.6:1.8),o==="spot"&&(u.target.position.copy(g.worldTo),u.target.updateMatrixWorld(),u.angle=g.angle||.6,u.penumbra=g.penumbra??.6,u.shadow.camera.far=u.distance,u.shadow.camera.near=g.near||.2,this.slotDef[p]!==g&&(this.slotDef[p]=g,this.dirty[p]=!0))}};a("spot",this.spots,this.nSpots),a("point",this.points,this.nPoints);let l=this.forceShadows?99:this.shadowsPerFrame,c=0;for(let o=0;o<this.spots.length&&l>0;o++){const f=(this.rr+o)%this.spots.length,h=this.spots[f];!h.castShadow||!h.visible||(this.forceShadows||this.dirty[f]&&h.intensity>0)&&(h.shadow.needsUpdate=!0,this.dirty[f]=!1,l--,c++,this.rr=f+1)}return c}}let yt=null;function Qf(n){yt=n}function Xs(n,e,t,i=1e9){let s=null,r=i,a=0,l=0;for(const o of t){let f=0,h=r,d=-1,p=0,u=!1;for(let v=0;v<3&&!u;v++){const g=v===0?o.x0:v===1?o.y0:o.z0,m=v===0?o.x1:v===1?o.y1:o.z1,M=n[v],A=e[v];if(Math.abs(A)<1e-9){(M<g||M>m)&&(u=!0);continue}let y=(g-M)/A,T=(m-M)/A,R=-1;if(y>T){const b=y;y=T,T=b,R=1}y>f&&(f=y,d=v,p=R),T<h&&(h=T),f>h&&(u=!0)}!u&&d>=0&&f>1e-4&&f<r&&(r=f,s=o,a=d,l=p)}if(!s)return null;const c=[0,0,0];return c[a]=l,{box:s,t:r,n:c}}const wv=(n,e,t)=>n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1;function Ev(n,e,t,i,s){let r=0,a=1;const l=t-n,c=i-e;for(const[o,f]of[[-l,n-s.x0],[l,s.x1-n],[-c,e-s.z0],[c,s.z1-e]]){if(Math.abs(o)<1e-12){if(f<0)return!1;continue}const h=f/o;if(o<0){if(h>a)return!1;h>r&&(r=h)}else{if(h<r)return!1;h<a&&(a=h)}}return r<a}function Ko(n,e,t,i,s,r,a,l=yt.PH){if(l.legacyPush){for(const p of i)for(const u of p){if(!a(u))continue;const v=Math.max(u.x0,Math.min(n.x,u.x1)),g=Math.max(u.z0,Math.min(n.z,u.z1)),m=n.x-v,M=n.z-g,A=Math.hypot(m,M);if(A<r&&A>1e-6)n.x=v+m/A*r,n.z=g+M/A*r;else if(A<=1e-6){const y=[[u.x0-r-n.x,0],[u.x1+r-n.x,0],[0,u.z0-r-n.z],[0,u.z1+r-n.z]].sort((T,R)=>Math.abs(T[0]+T[1])-Math.abs(R[0]+R[1]))[0];n.x+=y[0],n.z+=y[1]}}return!1}const c=(p,u)=>{for(const v of i)for(const g of v)if(a(g)&&wv(p,u,g))return g;return null},o=c(e,t);if(!o)for(const p of i)for(const u of p)a(u)&&Ev(e,t,n.x,n.z,u)&&(n.x=e,n.z=t);for(let p=0;p<2;p++){for(const u of s){if(!a(u))continue;const v=n.x-u.x,g=n.z-u.z,m=Math.hypot(v,g),M=u.r+r;m<M&&m>1e-6&&(n.x=u.x+v/m*M,n.z=u.z+g/m*M)}for(const u of i)for(const v of u){if(!a(v))continue;const g=Math.max(v.x0,Math.min(n.x,v.x1)),m=Math.max(v.z0,Math.min(n.z,v.z1)),M=n.x-g,A=n.z-m,y=Math.hypot(M,A);y<r&&y>1e-6&&(n.x=g+M/y*r,n.z=m+A/y*r)}}const f=c(n.x,n.z);if(!f)return!1;if(!o)return n.x=e,n.z=t,!0;const h=.01,d=[[f.x0-r-h,n.z],[f.x1+r+h,n.z],[n.x,f.z0-r-h],[n.x,f.z1+r+h]].filter(p=>!c(p[0],p[1])&&(l.exitAnywhere||yt.placeAt(p[0],p[1],.02,n.y||0))).sort((p,u)=>Math.hypot(p[0]-n.x,p[1]-n.z)-Math.hypot(u[0]-n.x,u[1]-n.z));return d.length?(n.x=d[0][0],n.z=d[0][1]):(n.x=e,n.z=t),!0}function _u(n,e,t,i=.3,s=.6,r=n.x,a=n.z){return Ko(n,r,a,[e.boxes],e.circles,t,l=>l.y1>i&&l.y0<s)}const yu=n=>({x0:n.x-n.hx,x1:n.x+n.hx,z0:n.z-n.hz,z1:n.z+n.hz,y0:n.y-n.hy,y1:n.y+n.hy,body:n});function ed(n,e,t,i,s=[],r=yt.playerR*.75){let a=0;const l=c=>{c.y1>a&&c.y1<=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y1)};for(const c of i.boxes)c.y1<50&&l(c);for(const c of s)l(c);return a}function yo(n,e,t,i,s=[],r=yt.playerR*.9){let a=99;const l=c=>{c.y0<a&&c.y0>=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y0)};for(const c of i.boxes)c.y0>0&&l(c);for(const c of s)l(c);return a}function Tv(n=yt.spawn.x,e=yt.spawn.z){return{x:n,z:e,y:0,vy:0,ground:!0,crouch:!1,crawl:!1,h:yt.PH.stand,eye:yt.PH.eye,landed:0,yaw:yt.spawn.yaw,pitch:yt.spawn.pitch,input:{forward:0,strafe:0,jump:!1,crouch:!1},speed:yt.speed}}function Av(n,e,t,i=[],s=[]){const r=Math.max(-1,Math.min(1,n.input.forward)),a=Math.max(-1,Math.min(1,n.input.strafe)),l=Math.sin(n.yaw),c=Math.cos(n.yaw);n.crawl&&!n.input.crawl&&yo(n.x,n.z,n.y+yt.PH.crawl-.05,e,i,yt.playerR+.06)>=n.y+yt.PH.crouch&&(n.crawl=!1),n.input.crawl&&n.ground&&!n.noCrawl&&(n.crawl=!0),n.input.crouch||n.crawl?n.crouch=!0:n.crouch&&yo(n.x,n.z,n.y+yt.PH.crouch-.05,e,i)>=n.y+yt.PH.stand&&(n.crouch=!1),n.h=n.crawl?yt.PH.crawl:n.crouch?yt.PH.crouch:yt.PH.stand,n.eye+=((n.crawl?yt.PH.eyeCrawl:n.crouch?yt.PH.eyeCrouch:yt.PH.eye)-n.eye)*Math.min(1,t*12);const o=n.crawl?Math.min(n.speed,yt.PH.crawlSpeed):n.speed*(n.crouch?yt.PH.crouchSpeed:1),f=n.ground||yt.PH.legacyPush?yt.PH.step:yt.PH.ledge,h=n.y+f;let d=n.y+n.h;const p=T=>T.y1>h&&T.y0<d,u=Math.max(1,Math.ceil(o*t/.15)),v=n.y;for(let T=0;T<u;T++){const R=n.x,b=n.z;if(n.x+=(-l*r+c*a)*o*t/u,n.z+=(-c*r-l*a)*o*t/u,Ko(n,R,b,[e.boxes,i],e.circles,yt.playerR,p),n.crouch&&!n.crawl&&n.ground&&!n.noCrawl&&(r||a)){const L=o*t/u;if(Math.hypot(n.x-R,n.z-b)<L*.6){const z=n.x,V=n.z;d=n.y+yt.PH.crawl,n.x=R+(-l*r+c*a)*L,n.z=b+(-c*r-l*a)*L,Ko(n,R,b,[e.boxes,i],e.circles,yt.playerR,p),Math.hypot(n.x-R,n.z-b)>L*.9?(n.crawl=!0,n.h=yt.PH.crawl):(d=n.y+n.h,n.x=z,n.z=V)}}}{const T=yt.boundsAt(n.x);n.x=Math.max(T.x0+yt.playerR,Math.min(T.x1-yt.playerR,n.x)),n.z=Math.max(T.z0+yt.playerR,Math.min(T.z1-yt.playerR,n.z))}const g=n.g||yt.PH.g,m=n.jumpH||yt.PH.jumpH;n.landed=0,n.input.jump&&n.ground&&yo(n.x,n.z,n.y+n.h-.05,e,i)>n.y+n.h+.15&&(n.vy=Math.sqrt(2*g*m),n.ground=!1,n.jumped=!0),n.input.jump=!1,n.vy-=g*t;let M=n.y+n.vy*t;const A=ed(n.x,n.z,n.y+(yt.PH.legacyPush&&!n.ground?.02:f),e,i.concat(s));M<=A?(!n.ground&&n.vy<-1.5&&(n.landed=Math.min(1,-n.vy/6)),M=A,n.vy=0,n.ground=!0):M>A+.02&&(n.ground=!1);const y=Math.min(yo(n.x,n.z,n.y+n.h-.05,e,i),yt.roomHeight(n.x,n.z,v));M+n.h>y&&(M=y-n.h,n.vy>0&&(n.vy=0)),n.y=Math.max(0,M)}function Rv(n,e,t,i=[]){n.vy-=yt.PH.gBody*t;let s=0;const r=Math.max(n.hx,n.hz),a=n.x,l=n.z;n.x+=n.vx*t,n.z+=n.vz*t;const c={x:n.x,z:n.z,y:n.y};_u(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l);let o=null,f=!1;for(const v of i){if(v.y1<=n.y-n.hy+.05||v.y0>=n.y+n.hy)continue;const g=Math.min(c.x+n.hx-v.x0,v.x1-(c.x-n.hx)),m=Math.min(c.z+n.hz-v.z0,v.z1-(c.z-n.hz));g>0&&m>0&&(o=v,f=g<m,g<m?c.x+=c.x<(v.x0+v.x1)/2?-g:g:c.z+=c.z<(v.z0+v.z1)/2?-m:m)}let h=0;if(o){const v=c.x,g=c.z;_u(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l),Math.hypot(c.x-v,c.z-g)>.01&&(h=f?c.z<(o.z0+o.z1)/2?-1:1:c.x<(o.x0+o.x1)/2?-1:1)}Math.abs(c.x-n.x)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vx)/8)),n.vx*=-.25),Math.abs(c.z-n.z)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vz)/8)),n.vz*=-.25),h&&(s=0,f?n.vz=h*yt.PH.squeeze:n.vx=h*yt.PH.squeeze);{const v=yt.boundsAt(c.x);n.x=Math.max(v.x0+r,Math.min(v.x1-r,c.x)),n.z=Math.max(v.z0+r,Math.min(v.z1-r,c.z))}const d=n.y-n.hy,p=n.y+n.vy*t,u=ed(n.x,n.z,d+.03,e,i,r*.7);if(p-n.hy<=u){n.vy<-1.2&&(s=Math.max(s,Math.min(1,-n.vy/7))),n.y=u+n.hy,n.vy=n.vy<-2.5?-n.vy*.2:0;const v=Math.pow(.004,t);n.vx*=v,n.vz*=v,Math.abs(n.vx)+Math.abs(n.vz)<.05&&n.vy===0&&(n.vx=n.vz=0,n.rest=!0)}else n.y=p;return s}const Cv=new Of(-1,1,1,-1,0,1);class Pv extends rn{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}}const Lv=new Pv;class Iv{constructor(e){this._mesh=new Et(Lv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Dv="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Nv=`
  uniform sampler2D tDiffuse; uniform sampler2D tB0; uniform sampler2D tB1; uniform sampler2D tB2; uniform float uBloom;
  uniform float uExposure; uniform vec3 uTint; uniform float uTime; uniform float uGrain; uniform float uVig; uniform float uWake; uniform float uHurt; uniform float uFade; uniform float uWarp;
  varying vec2 vUv;
  vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
  float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec2 d = vUv - 0.5; float r2 = dot(d, d);
    // КАДР ПЛЫВЁТ (uWarp 0..1, общая станция 23.11: «вселенные сошлись» после маяка, 3-6 с): строки кадра сдвигаются
    // волной, и кадр двоится цветом. Без события uWarp = 0 и выборка та же, что всегда
    vec2 uv = vUv;
    if (uWarp > 0.001) uv = clamp(vUv + vec2(sin(vUv.y * 46.0 + uTime * 23.0), sin(vUv.x * 31.0 - uTime * 17.0) * 0.4) * 0.006 * uWarp, 0.0, 1.0);
    // цветная кайма по краям кадра: три выборки вместо одной. Платим за неё, только когда она есть
    // (Узор проснулся или Харму ударили); в обычном кадре выборка одна.
    float caK = 0.008 * uWake + 0.02 * uHurt + 0.05 * uWarp;
    vec3 c = texture2D(tDiffuse, uv).rgb;
    if (caK > 0.0005) { vec2 ca = d * r2 * (0.004 + caK) + vec2(0.004 * uWarp, 0.0); c = vec3(texture2D(tDiffuse, uv + ca).r, c.g, texture2D(tDiffuse, uv - ca).b); }
    c = min(max(c, vec3(0.0)), vec3(48.0));           // NaN и «светлячки» дальше не идут
    if (uBloom > 0.0) c += (texture2D(tB0, vUv).rgb * 0.5 + texture2D(tB1, vUv).rgb * 0.34 + texture2D(tB2, vUv).rgb * 0.26) * uBloom;
    c *= uExposure * uTint;
    c *= 1.0 - uVig * smoothstep(0.12, 0.62, r2);
    c = mix(c, c * vec3(1.5, 0.35, 0.3), uHurt * smoothstep(0.05, 0.5, r2));
    c = aces(c);
    // тени чуть в холод, света в тепло: кадр перестаёт быть серым
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(c, c * vec3(0.94, 1.0, 1.08), (1.0 - l) * 0.35);
    c = pow(c, vec3(1.0 / 2.2));
    c += (h(vUv * 1000.0 + fract(uTime) * 17.0) - 0.5) * uGrain;
    gl_FragColor = vec4(c * uFade, 1.0);
  }`,Uv=`
  uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
  vec3 tap(vec2 o) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb, vec3(0.0)), vec3(48.0)); }
  void main() {
    vec3 c = (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(0.95, 1.7, l), 1.0);
  }`,zv=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`;function Fv(n,e,t,i){const s={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new le(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0}},r=M=>new Iv(new ls({...M,vertexShader:Dv,depthTest:!1,depthWrite:!1})),a=r({uniforms:s,fragmentShader:Nv}),l={tDiffuse:{value:null},uTexel:{value:new ft}},c={tDiffuse:{value:null},uDir:{value:new ft}},o=r({uniforms:l,fragmentShader:Uv}),f=r({uniforms:c,fragmentShader:zv}),h=new ft;let d=null,p=null,u=[];const v=new vt(0);function g(){d&&d.dispose();for(const y of u)y.a.dispose(),y.b.dispose();u=[],n.getDrawingBufferSize(h);const M=p.hdr&&!p.ldr?hi:zn;d=new kn(h.x,h.y,{type:M,samples:p.msaa});const A=p.bloomFrom||2;if(l.uTexel.value.set(A>1?1/h.x:0,A>1?1/h.y:0),p.bloom)for(let y=0;y<3;y++){const T=Math.max(8,h.x>>y+A),R=Math.max(8,h.y>>y+A),b={type:M,depthBuffer:!1};u.push({a:new kn(T,R,b),b:new kn(T,R,b),w:T,h:R})}}function m(M,A){c.tDiffuse.value=M.texture,c.uDir.value.set(1/A.w,0),n.setRenderTarget(A.b),f.render(n),c.tDiffuse.value=A.b.texture,c.uDir.value.set(0,1/A.h),n.setRenderTarget(A.a),f.render(n)}return{uniforms:s,configure(M){p={...M},g()},resize(){p&&g()},render(){n.setRenderTarget(d),n.setClearColor(v,1),n.clear(),p.prepass,n.render(e,t),s.tDiffuse.value=d.texture,u.length?(l.tDiffuse.value=d.texture,n.setRenderTarget(u[0].a),o.render(n),m(u[0].a,u[0]),m(u[0].a,u[1]),m(u[1].a,u[2]),s.tB0.value=u[0].a.texture,s.tB1.value=u[1].a.texture,s.tB2.value=u[2].a.texture,s.uBloom.value=.75):(s.tB0.value=s.tB1.value=s.tB2.value=d.texture,s.uBloom.value=0),n.setRenderTarget(null),a.render(n)}}}const kv={high:{msaa:2,bloom:!0,hdr:!0,spots:3,shadowSpots:3,shadowSize:1024,points:3,shadowsPerFrame:3,mirror:1,mirrorWorld:!0,prepass:!0,env:!0,uzor:2,sunSteps:24,particles:1,shafts:!0},medium:{msaa:0,bloom:!0,hdr:!0,spots:3,shadowSpots:2,shadowSize:512,points:3,shadowsPerFrame:1,mirror:.5,mirrorWorld:!0,prepass:!0,env:!0,uzor:1,sunSteps:12,particles:.5,shafts:!0},lite:{msaa:0,bloom:!1,hdr:!0,spots:3,shadowSpots:0,shadowSize:512,points:3,shadowsPerFrame:0,mirror:0,mirrorWorld:!0,prepass:!1,habMirror:.5,env:!0,uzor:0,sunSteps:0,particles:.25,shafts:!0}},Ov={KeyE:"e",KeyF:"f",Space:"jump",KeyQ:"throw",KeyV:"kick"};function Bv(n){return{fwd:(n("KeyW")||n("ArrowUp")?1:0)-(n("KeyS")||n("ArrowDown")?1:0),strafe:(n("KeyD")?1:0)-(n("KeyA")?1:0),run:n("ShiftLeft")||n("ShiftRight"),wheel:(n("KeyD")?1:0)-(n("KeyA")?1:0),eHeld:n("KeyE"),crouch:n("KeyC")}}const Hv={e:"interact",f:"mode",jump:"jump",throw:"throw",kick:"kick"},Mu={interact:"e",mode:"f",jump:"jump",throw:"throw",kick:"kick"};function Gv({coarse:n=!1,mut:e=[]}={}){const t=new Set,i=new Set(e),s={x:0,y:0,sprint:!1,lookX:0,lookY:0,cutter:!1,crouch:!1,crawl:!1,interactHold:!1,throwHold:!1,tool:""},r=new Set;let a=n?"touch":"kbm";const l=[];return{keys:t,touch:s,get device(){return a},setDevice(o){if(!(o!=="touch"&&o!=="kbm")&&!(i.has("nodevswitch")&&a!==o&&l.length)&&o!==a){a=o;for(const f of l)try{f(o)}catch{}}},onDevice(o){l.push(o)},keyDown(o){t.add(o);const f=Ov[o];f&&r.add(Hv[f])},keyUp(o){t.delete(o)},press(o){r.add(o)},drop(){r.clear(),s.lookX=s.lookY=0},stick(o,f,h=!1){s.x=o,s.y=f,s.sprint=!!h},look(o,f){s.lookX+=o,s.lookY+=f},hold(o,f){o in s&&o!=="tool"&&(s[o]=!!f)},want(o){(o==="cut"||o==="grip")&&(s.tool=o)},reset(){i.has("noreset")||(t.clear(),r.clear(),s.x=s.y=0,s.sprint=!1,s.lookX=s.lookY=0,s.cutter=!1,s.interactHold=!1,s.throwHold=!1,s.tool="")},frame(o,f){const h=p=>t.has(p),d=Bv(h);o.fwd=d.fwd,o.strafe=d.strafe,o.run=d.run,o.wheel=d.wheel,o.eHeld=d.eHeld,o.crouch=d.crouch,o.tool="",o.crawl=!1,o.touch=a==="touch",(s.x||s.y)&&(o.fwd=s.y,o.strafe=s.x,o.run=s.sprint,o.wheel=Math.abs(s.x)>.3?Math.sign(s.x):0),(s.lookX||s.lookY)&&(f(s.lookX,s.lookY),s.lookX=s.lookY=0),s.crouch&&(o.crouch=!0),s.crawl&&(o.crawl=!0,o.crouch=!0),s.interactHold&&(o.eHeld=!0),o.throwHeld=h("KeyQ")||!!o.rmb||s.throwHold,s.tool&&(o.tool=s.tool,s.tool=""),s.cutter?(o.fire=!0,o.tool="cut",o.touchFire=!0):o.touchFire&&(o.fire=!1,o.touchFire=!1);for(const p of r)p==="grab"?(o.tool="grip",o.press.add("fire")):Mu[p]&&o.press.add(Mu[p]);return r.clear(),o}}}function Vv(n,e,t,i){const s=()=>{t.reset()};n.addEventListener("blur",()=>t.reset()),n.addEventListener("pagehide",s),e.addEventListener("visibilitychange",()=>{e.hidden&&s()})}const bu={dist:.9,drop:.26},Si={tap:.15,full:.65,kMax:1.3,v0:11.5,vMass:5,up:1.6};function Wv(n){const e=Math.max(0,Math.min(1,(n-Si.tap)/(Si.full-Si.tap)));return 1+(Si.kMax-1)*e}const Xv=(n,e=1)=>(Si.v0-Si.vMass*n)*e;function qv(n,e,t=1){const i=Xv(e,t);return[n[0]*i,n[1]*i+Si.up,n[2]*i]}function $v({mut:n=[]}={}){const e=new Set(n),t={lastFire:!1,gripFire:!1,gripAt:-1,q:-1,charge:0};return{s:t,sense(i){return i.fireNew=i.fire&&!t.lastFire||i.press.has("fire"),t.lastFire=i.fire,i.fireNew},modes(i,s,r=!0){const a=[];let l=s;return i.press.has("f")&&r&&(l=l==="grip"?"cut":"grip",a.push(l)),i.tool&&r&&l!==i.tool&&!e.has("notouchtool")&&(l=i.tool,a.push(l)),a},grip(i,{able:s=!0,holding:r=!1,t:a=0}={}){const l=s&&i.fireNew,c=!i.fire&&t.gripFire;return t.gripFire=i.fire,l?r?(t.gripAt=-1,"drop"):"take":c&&r&&t.gripAt>=0&&(a-t.gripAt>=.3||e.has("holdgrip"))?"drop":""},took(i){t.gripAt=i,t.q=-1,t.charge=0},throw(i,{holding:s=!1,t:r=0}={}){if(!s)return t.q=-1,t.charge=0,0;if(i.press.has("throw")&&t.q<0&&(t.q=r),t.q<0)return t.charge=0,0;if(i.throwHeld&&!e.has("nocharge"))return t.charge=Math.max(0,Math.min(1,(r-t.q-Si.tap)/(Si.full-Si.tap))),0;const a=e.has("nocharge")?1:Wv(r-t.q);return t.q=-1,t.charge=0,a},cutting:(i,s)=>s==="cut"&&!!i.fire,use:i=>!!i.eHeld}}const Ba={body:.42,eye:.3,speed:1.15},Wr={hab_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[3,16],y:[2.5,4],z:[3,16]}},shaft_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[2,4],y:[6,12],z:[2,4]}}},Yv=Object.keys(Wr),Jo=["W","E","S","N"],xs={W:"+x",E:"-x",S:"+z",N:"-z"},td=n=>n==="W"||n==="E"?"z":"x",an=(n,e,t,i,s,r,a,l,c)=>({id:n,kind:e,x0:Math.min(t,i),x1:Math.max(t,i),y0:Math.min(s,r),y1:Math.max(s,r),z0:Math.min(a,l),z1:Math.max(a,l),...c});function Kv(n,e,t=[]){const i=Wr[n],[s,r,a]=e,l=i.wallT,c=[an("floor","floor",-l,s+l,-i.floorT,0,-l,a+l),an("ceil","ceil",-l,s+l,r,r+i.ceilT,-l,a+l)];for(const o of Jo){const f=td(o),h=f==="z"?a:s,d=t.filter(M=>M.side===o).sort((M,A)=>M.a0-A.a0),p=(M,A,y,T,R)=>{y-A<1e-4||R-T<1e-4||(o==="W"&&c.push(an(M,"wall",-l,0,T,R,A,y,{side:o})),o==="E"&&c.push(an(M,"wall",s,s+l,T,R,A,y,{side:o})),o==="S"&&c.push(an(M,"wall",A,y,T,R,-l,0,{side:o})),o==="N"&&c.push(an(M,"wall",A,y,T,R,a,a+l,{side:o})))},u=f==="x"?-l:0,v=f==="x"?h+l:h;let g=u,m=0;for(const M of d)p(`wall${o}${m++}`,g,M.a0,0,r),p(`wall${o}${m++}`,M.a0,M.a1,0,M.y0),p(`wall${o}${m++}`,M.a0,M.a1,M.y1,r),g=M.a1;p(`wall${o}${m++}`,g,v,0,r)}return c}function Jv(n,e,t){const i=Wr[n],[s,,r]=e,a=i.wallT,l=i.stub.depth,c=t.y1+.3,o=t.y0||0,f=[],h=v=>`stub_${t.id}_${v}`,d=t.side==="W"||t.side==="S"?-a:t.side==="E"?s+a:r+a,p=t.side==="W"||t.side==="S"?-1:1,u=(v,g,m,M,A,y,T)=>{const[R,b]=[d+p*M,d+p*A];t.side==="W"||t.side==="E"?f.push(an(h(v),"stub",R,b,y,T,g,m)):f.push(an(h(v),"stub",g,m,y,T,R,b))};return u("floor",t.a0-.2,t.a1+.2,0,l+.2,o-.2,o),u("ceil",t.a0-.2,t.a1+.2,0,l+.2,c,c+.2),u("l",t.a0-.2,t.a0,0,l,o,c),u("r",t.a1,t.a1+.2,0,l,o,c),u("end",t.a0-.2,t.a1+.2,l,l+.2,o,c),f}const Ha={cutRate:1,blastK:3.2},$n=(n,e)=>({type:"integer",minimum:n,maximum:e}),ps=(n,e)=>({type:"number",minimum:n,maximum:e}),Su={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},Zv={type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},Qi=(n,e)=>e===90||e===270?[n[1],n[0]]:n;function Mr(n,e,t,i,s,r,a){const[l,,c]=n.size;return e==="W"?{x0:0,x1:a,z0:t,z1:i,y0:s,y1:r}:e==="E"?{x0:l-a,x1:l,z0:t,z1:i,y0:s,y1:r}:e==="S"?{x0:t,x1:i,z0:0,z1:a,y0:s,y1:r}:{x0:t,x1:i,z0:c-a,z1:c,y0:s,y1:r}}function br(n,e,t,i){const[s,,r]=n.size;return e==="W"?[i,t]:e==="E"?[s-i,t]:e==="S"?[t,i]:[t,r-i]}const jt=(n,e)=>(n+e)/2,cc={crate:{mount:"floor",cells:n=>n.size==="large"?[2,2]:[1,1],key:!1,params:{color:{type:"string",enum:["orange","teal","white"]},size:{type:"string",enum:["small","large"]}},compile(n,e){const t=n.size==="large",i=t?2:1,s=(n.at[0]+i/2)*e.G,r=(n.at[1]+i/2)*e.G,a=t?.42:.22;return{parts:[{id:n.id,prefab:n.id,kind:t?"crateL":"crate",shape:"box",h:[a,a,a],p:[s,a,r],yaw:0,mass:t?30:8,free:!0,mat:n.color||"orange"}]}}},shelf:{mount:"floor",cells:n=>Qi([n.width||3,1],n.rot||0),key:!1,params:{width:$n(2,4),levels:$n(2,4),load:$n(0,6),color:{type:"string",enum:["steel","steelDark","orange"]}},compile(n,e){const[t,i]=Qi([n.width||3,1],n.rot||0),s=e.G,r=n.levels||3,a=.55,l=.12+r*a,c=n.at[0]*s+.03,o=(n.at[0]+t)*s-.03,f=n.at[1]*s+.03,h=(n.at[1]+i)*s-.03,d=.04,p=[],u=[],v=[];for(const[y,T]of[[c,f],[o-d,f],[c,h-d],[o-d,h-d]])p.push(an(`${n.id}.post${p.length}`,"shelf",y,y+d,0,l,T,T+d,{prefab:n.id,mat:n.color||"steel"}));const g=[];for(let y=0;y<r;y++){const T=.1+y*a,R=`${n.id}.plank${y}`;g.push(T+.03),u.push({id:R,prefab:n.id,kind:"plank",shape:"box",h:[(o-c)/2,.015,(h-f)/2],p:[(c+o)/2,T+.015,(f+h)/2],yaw:0,mass:4*Math.max(t,i)/2,free:!1,mat:"steelDark"}),[[c,f],[o,f],[c,h],[o,h]].forEach(([b,L],O)=>v.push({id:`${R}.w${O}`,prefab:n.id,a:R,b:"world",at:[b,T+.015,L],strength:.8,kind:"weld"}))}const m=t>=i?"x":"z",M=Math.max(t,i),A=.16;for(let y=0;y<Math.min(n.load||0,M*r);y++){const T=Math.floor(y/M),R=y%M,b=(R+.5)*s+(m==="x"?n.at[0]*s:n.at[1]*s),L=m==="x"?(f+h)/2:(c+o)/2;u.push({id:`${n.id}.box${y}`,prefab:n.id,kind:"crate",shape:"box",h:[A,A,A],p:m==="x"?[b,g[T]+A,L]:[L,g[T]+A,b],yaw:0,mass:5,free:!0,mat:["orange","teal","white"][y%3]})}return{statics:p,parts:u,joints:v}}},sheet:{mount:"wall",cells:n=>n.size||[2,2],key:!1,params:{size:{type:"array",prefixItems:[$n(1,4),$n(1,3)],minItems:2,maxItems:2},mat:{type:"string",enum:["steel","steelDark","white","teal"]},strength:ps(.5,3)},compile(n,e){const[t,i]=n.size||[2,2],s=e.G,r=n.at[0]*s+.02,a=(n.at[0]+t)*s-.02,l=n.at[1]*s+.02,c=(n.at[1]+i)*s-.02,o=.012,f=.02+o,[h,,d]=e.size,p=jt(r,a),u=jt(l,c),v=td(n.wall),g=n.strength??.8,m={W:[f,p],E:[h-f,p],S:[p,f],N:[p,d-f]}[n.wall],M=(T,R)=>({W:[f,R,T],E:[h-f,R,T],S:[T,R,f],N:[T,R,d-f]})[n.wall],A=[{id:n.id,prefab:n.id,kind:"sheet",shape:"box",h:v==="z"?[o,(c-l)/2,(a-r)/2]:[(a-r)/2,(c-l)/2,o],p:[m[0],u,m[1]],yaw:0,mass:Math.max(2,(a-r)*(c-l)*9),free:!1,mat:n.mat||"steel"}],y=[[r+.05,l+.05],[a-.05,l+.05],[r+.05,c-.05],[a-.05,c-.05]].map(([T,R],b)=>({id:`${n.id}.r${b}`,prefab:n.id,a:n.id,b:"world",at:M(T,R),strength:g,kind:"rivet"}));return{parts:A,joints:y}}},offcuts:{mount:"floor",cells:n=>Qi([2,1],n.rot||0),key:!0,params:{rods:$n(0,12),sheets:$n(0,4)},compile(n,e){const[t,i]=Qi([2,1],n.rot||0),s=e.G,r=t>i,a=(n.at[0]+t/2)*s,l=(n.at[1]+i/2)*s,c=[],o=3;for(let h=0;h<(n.rods??6);h++){const d=Math.floor(h/o),p=(h%o-(o-1)/2)*.12,u=.031+d*.062;c.push({id:`${n.id}.rod${h}`,prefab:n.id,kind:"rod",shape:"box",h:r?[.32,.03,.03]:[.03,.03,.32],p:r?[a,u,l+p]:[a+p,u,l],yaw:0,mass:2,free:!0,mat:"steelDark"})}const f=Math.ceil((n.rods??6)/o)*.062+.002;for(let h=0;h<(n.sheets||0);h++){const p=f+.012+h*.025;c.push({id:`${n.id}.sheet${h}`,prefab:n.id,kind:"sheet",shape:"box",h:r?[.36,.012,.2]:[.2,.012,.36],p:[a,p,l],yaw:0,mass:3,free:!0,mat:h%2?"white":"steel"})}return{parts:c,keys:[{id:n.id,at:[a,.1,l]}]}}},pallet:{mount:"floor",cells:()=>[2,2],key:!1,params:{load:$n(0,4)},compile(n,e){const t=e.G,i=(n.at[0]+1)*t,s=(n.at[1]+1)*t,r=.07,a=[{id:n.id,prefab:n.id,kind:"pallet",shape:"box",h:[.47,r,.47],p:[i,r,s],yaw:0,mass:18,free:!0,mat:"wood"}];return[[-1,-1],[1,-1],[-1,1],[1,1]].slice(0,n.load||0).forEach(([l,c],o)=>a.push({id:`${n.id}.box${o}`,prefab:n.id,kind:"crate",shape:"box",h:[.2,.2,.2],p:[i+l*.23,2*r+.2,s+c*.23],yaw:0,mass:6,free:!0,mat:["teal","white","orange","teal"][o]})),{parts:a}}},pipe:{mount:"wall",cells:n=>[n.len||4,1],key:!1,params:{len:$n(2,32),r:{type:"number",enum:[.04,.06,.1]},mat:{type:"string",enum:["steel","copper","steelDark"]}},compile(n,e){const t=e.G,i=n.r||.06,s=n.at[0]*t,r=(n.at[0]+(n.len||4))*t,a=(n.at[1]+.5)*t,l=i+.05,c=Mr(e,n.wall,s,r,a-i,a+i,l+i);return{statics:[an(n.id,"pipe",c.x0,c.x1,c.y0,c.y1,c.z0,c.z1,{prefab:n.id,r:i,off:l,mat:n.mat||"steel",side:n.wall,a0:s,a1:r,y:a})]}}},vent:{mount:"wall",cells:()=>[1,1],key:!0,params:{},compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,[r,,a]=e.size,l=br(e,n.wall,i,.8),c={W:[0,s,i],E:[r,s,i],S:[i,s,0],N:[i,s,a]}[n.wall];return{panels:[{id:n.id,room:"",face:xs[n.wall],x:c[0],y:c[1],z:c[2],depth:e.kit.niche.wall,panel:"vent"}],keys:[{id:n.id,at:[l[0],s,l[1]],face:xs[n.wall]}]}}},gas_tank:{mount:"floor",cells:()=>[1,1],key:!0,params:{content:{type:"string",enum:["O2","N2","H2"]},charge:ps(.5,2),fuse:ps(.5,3)},required:["content"],compile(n,e){const t=(n.at[0]+.5)*e.G,i=(n.at[1]+.5)*e.G;return{parts:[{id:n.id,prefab:n.id,kind:"tank",shape:"cyl",h:[.12,.32,.12],p:[t,.32,i],yaw:0,mass:12,free:!0,mat:n.content,tank:{charge:n.charge??1,fuse:n.fuse??1.2,radius:4.5}}],keys:[{id:n.id,at:[t,.5,i]}]}}},table_cuttable:{mount:"floor",cells:n=>n.size||[3,2],key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:4},minItems:2,maxItems:2},strength:ps(.5,3),top:{type:"string",enum:["white","steel"]}},compile(n,e){const[t,i]=Qi(n.size||[3,2],n.rot||0),s=e.G,r=n.at[0]*s+.05,a=(n.at[0]+t)*s-.05,l=n.at[1]*s+.05,c=(n.at[1]+i)*s-.05,o=.76,f=.05,h=jt(r,a),d=jt(l,c),p=o-f,u=n.strength??1.2,v=[{id:n.id+".top",prefab:n.id,kind:"top",shape:"box",h:[(a-r)/2,f/2,(c-l)/2],p:[h,o-f/2,d],yaw:0,mass:14,free:!1,mat:n.top||"white"}],g=[];return[[r+.08,l+.08],[a-.08,l+.08],[r+.08,c-.08],[a-.08,c-.08]].forEach(([m,M],A)=>{const y=`${n.id}.leg${A}`;v.push({id:y,prefab:n.id,kind:"leg",shape:"box",h:[.03,p/2,.03],p:[m,p/2,M],yaw:0,mass:2,free:!1,mat:"steelDark"}),g.push({id:`${n.id}.cut${A}`,prefab:n.id,a:n.id+".top",b:y,at:[m,p,M],strength:u,kind:"weld"})}),{parts:v,joints:g,keys:[{id:n.id,at:[h,o,d]}]}}},cabinet:{mount:"floor",cells:()=>[2,1],key:!0,params:{color:{type:"string",enum:["white","teal","steel"]},strength:ps(.5,3)},compile(n,e){const t=n.rot||0,[i,s]=Qi([2,1],t),r=e.G,a=1.9,l=n.strength??1.5,c=n.at[0]*r+.02,o=(n.at[0]+i)*r-.02,f=n.at[1]*r+.02,h=(n.at[1]+s)*r-.02,d={0:"+z",90:"+x",180:"-z",270:"-x"}[t],p=d[1]==="z"?"x":"z",u=d[0]==="+"?1:-1,v=.03,g=.003,m=.025,M=.05,A=.03,y=p==="x"?c:f,T=p==="x"?o:h,R=jt(y,T),b=d==="+z"?h:d==="-z"?f:d==="+x"?o:c,L=d==="+z"?f:d==="-z"?h:d==="+x"?c:o,O=b-u*(v+g),z=[],V=n.color==="teal"?"teal":n.color==="steel"?"steel":"white",H=(ge,De,Xe,_e,Ne,Fe,Ge,Ue)=>z.push(p==="x"?an(ge,"cabinet",De,Xe,_e,Ne,Fe,Ge,{prefab:n.id,mat:Ue}):an(ge,"cabinet",Fe,Ge,_e,Ne,De,Xe,{prefab:n.id,mat:Ue})),Q=[],G=[],j=.002,de=(ge,De,Xe,_e,Ne,Fe,Ge,Ue,Ye,dt)=>{const[$e,st]=[Math.min(Ge,Ue),Math.max(Ge,Ue)],gt=(Mt,At,_t)=>p==="x"?[Mt,At,_t]:[_t,At,Mt],et=gt((_e-Xe)/2-j,(Fe-Ne)/2-j,(st-$e)/2-j),Pt=gt(jt(Xe,_e),jt(Ne,Fe),jt($e,st));Q.push({id:ge,prefab:n.id,kind:De,shape:"box",h:et,p:Pt,yaw:0,mass:Math.max(1.5,+(8*et[0]*et[1]*et[2]*600).toFixed(1)),free:!1,mat:Ye}),dt.forEach(([Mt,At,_t],Ht)=>G.push({id:`${ge}.d${Ht}`,prefab:n.id,a:ge,b:"world",at:gt(Mt,At,_t),strength:l*.5,kind:"dowel"}))},te=L+u*m,Ce=(ge,De)=>ge.flatMap(Xe=>De.map(_e=>[Xe,_e])),ae=.05;de(`${n.id}.back`,"side",y,T,0,a,L,te,"steelDark",Ce([y+ae,T-ae],[ae,a-ae]).map(([ge,De])=>[ge,De,te])),de(`${n.id}.l`,"side",y,y+m,0,a,te,O,V,Ce([ae,a-ae],[te+u*ae,O-u*ae]).map(([ge,De])=>[y,ge,De])),de(`${n.id}.r`,"side",T-m,T,0,a,te,O,V,Ce([ae,a-ae],[te+u*ae,O-u*ae]).map(([ge,De])=>[T,ge,De])),de(`${n.id}.bottom`,"side",y+m,T-m,0,.08,te,O,V,Ce([y+m+ae,T-m-ae],[te+u*ae,O-u*ae]).map(([ge,De])=>[ge,.08,De])),de(`${n.id}.top`,"side",y+m,T-m,a-m,a,te,O,V,Ce([y+m+ae,T-m-ae],[te+u*ae,O-u*ae]).map(([ge,De])=>[ge,a,De]));for(const[ge,De]of[.65,1.25].entries())de(`${n.id}.shelf${ge}`,"plank",y+m,T-m,De,De+.024,te+u*A,O-u*A,"wood",Ce([y+m+.04,T-m-.04],[te+u*(A+.03),O-u*(A+.03)]).map(([Xe,_e])=>[Xe,De+.024,_e]));H(`${n.id}.bl`,y+m,y+M,.08,a-m,te,te+u*A,"steel"),H(`${n.id}.br`,T-M,T-m,.08,a-m,te,te+u*A,"steel"),H(`${n.id}.bt`,y+M,T-M,a-M,a-m,te,te+u*A,"steel"),H(`${n.id}.fl`,y+m,y+M,.08,a-m,O-u*A,O,"steel"),H(`${n.id}.fr`,T-M,T-m,.08,a-m,O-u*A,O,"steel"),H(`${n.id}.ft`,y+M,T-M,a-M,a-m,O-u*A,O,"steel"),[[y,R,0],[R,T,1]].forEach(([ge,De,Xe])=>{const _e=(De-ge)/2-.004,Ne=jt(ge,De),Fe=Xe===0?ge+.004:De-.004,Ge=a/2-.03,Ue=O+u*(g+v/2),Ye=O+u*(g+v),dt=p==="x"?[Ne,a/2,Ue]:[Ue,a/2,Ne],$e=p==="x"?[Fe,a/2,Ye]:[Ye,a/2,Fe],st=`${n.id}.leaf${Xe}`;Q.push({id:st,prefab:n.id,kind:"leaf",shape:"box",h:p==="x"?[_e,Ge,v/2]:[v/2,Ge,_e],p:dt,yaw:0,mass:3,free:!1,mat:n.color||"white",hinge:{at:$e,side:Xe,along:p,sg:u,ys:[-Ge+.22,0,Ge-.22]}});for(const[gt,et]of[-Ge+.22,0,Ge-.22].entries())G.push({id:`${n.id}.hinge${Xe}.${gt}`,prefab:n.id,a:st,b:"world",at:[$e[0],$e[1]+et,$e[2]],strength:l*.5,kind:"hinge"})});const Me=d[1]==="z"?[jt(c,o),O+u*.8]:[O+u*.8,jt(f,h)];return{statics:z,parts:Q,joints:G,keys:[{id:n.id,at:[Me[0],1,Me[1]],face:d}],opens:[{id:n.id,leaves:Q.filter(ge=>ge.hinge).map(ge=>ge.id),face:d}]}}},trap_hatch:{mount:"floor",cells:()=>[2,2],key:!0,params:{number:$n(100,999)},required:["number"],compile(n,e){const t=e.G,i=n.at[0]*t,s=n.at[1]*t,r=i+2*t,a=s+2*t;return{hatches:[{id:n.id,number:n.number,x0:i+.05,x1:r-.05,z0:s+.05,z1:a-.05}],keys:[{id:n.id,at:[jt(i,r),.05,jt(s,a)]}]}}},breaker:{mount:"wall",cells:()=>[1,2],key:!0,net:"source",params:{on:{type:"boolean"}},compile(n,e){const t=e.G,i=n.at[0]*t+.05,s=(n.at[0]+1)*t-.05,r=n.at[1]*t,a=r+2*t-.1,l=Mr(e,n.wall,i,s,r,a,.14),c=br(e,n.wall,jt(i,s),.9);return{statics:[an(n.id,"breaker",l.x0,l.x1,l.y0,l.y1,l.z0,l.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"breaker",on:n.on!==!1}},keys:[{id:n.id,at:[c[0],jt(r,a),c[1]],face:xs[n.wall]}]}}},screen:{mount:"wall",cells:n=>n.size||[2,1],key:!0,net:"consumer",text:["text"],params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:4},minItems:2,maxItems:2},text:Su},required:["text"],compile(n,e){const[t,i]=n.size||[2,1],s=e.G,r=n.at[0]*s+.03,a=(n.at[0]+t)*s-.03,l=n.at[1]*s+.03,c=(n.at[1]+i)*s-.03,o=Mr(e,n.wall,r,a,l,c,.05),f=br(e,n.wall,jt(r,a),1.1);return{statics:[an(n.id,"screen",o.x0,o.x1,o.y0,o.y1,o.z0,o.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"screen"}},texts:[{id:n.id,key:n.text,kind:"screen",w:a-r,h:c-l}],keys:[{id:n.id,at:[f[0],jt(l,c),f[1]],face:xs[n.wall]}]}}},note:{mount:"wall",cells:()=>[1,1],key:!0,text:["text"],params:{text:Su},required:["text"],compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,r=Mr(e,n.wall,i-.105,i+.105,s-.15,s+.15,.01),a=br(e,n.wall,i,.8);return{statics:[an(n.id,"note",r.x0,r.x1,r.y0,r.y1,r.z0,r.z1,{prefab:n.id,thin:!0})],texts:[{id:n.id,key:n.text,kind:"note"}],keys:[{id:n.id,at:[a[0],s,a[1]],face:xs[n.wall]}]}}},window:{mount:"wall",cells:n=>n.size||[3,2],key:!0,hole:!0,params:{size:{type:"array",prefixItems:[$n(2,6),$n(2,4)],minItems:2,maxItems:2},strength:ps(.5,4)},compile(n,e){const[t,i]=n.size||[3,2],s=e.G,r=n.at[0]*s,a=(n.at[0]+t)*s,l=n.at[1]*s,c=(n.at[1]+i)*s,o=e.kit.wallT,f=Mr(e,n.wall,r,a,l,c,0),h=br(e,n.wall,jt(r,a),1),d={W:[-o/2,null],E:[e.size[0]+o/2,null],S:[null,-o/2],N:[null,e.size[2]+o/2]}[n.wall],p=d[0]!==null?an(n.id,"glass",d[0]-.02,d[0]+.02,l,c,r,a,{prefab:n.id}):an(n.id,"glass",r,a,l,c,d[1]-.02,d[1]+.02,{prefab:n.id});return{holes:[{side:n.wall,a0:r,a1:a,y0:l,y1:c,id:n.id}],statics:[p],windows:[{id:n.id,side:n.wall,a0:r,a1:a,y0:l,y1:c,strength:n.strength??2,at:[jt(f.x0,f.x1),jt(l,c),jt(f.z0,f.z1)]}],keys:[{id:n.id,at:[h[0],jt(l,c),h[1]],face:xs[n.wall]}]}}},lamp:{mount:"ceil",cells:n=>Qi([1,2],n.rot||0),net:"consumer",params:{color:{type:"string",enum:["cool","warm"]},power:ps(.5,3)},compile(n,e){const[t,i]=Qi([1,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=e.size[1];return{nodes:{[n.id]:{kind:"lamp"}},lights:[{id:n.id,kind:"spot",pos:[r,l-.12,a],to:[r,0,a],color:n.color==="warm"?16765600:14083839,power:14*(n.power??1.2)*Math.max(1,(l/3)**1.5),dist:Math.max(9,l+4),angle:l>5?.6:1.05,penumbra:.7}],fixtures:[{id:n.id,x:r,z:a,w:t*s-.16,l:i*s-.16,y:l}]}}},cable:{mount:"path",key:!1,net:"conductor",params:{path:{type:"array",items:Zv,minItems:2,maxItems:32},under:{type:"string",enum:["floor"]}},required:["path"],compile(n,e){const t=e.G,i=n.path.map(([s,r])=>[(s+.5)*t,-.16,(r+.5)*t]);return{nodes:{[n.id]:{kind:"cable"}},cables:[{id:n.id,pts:i}]}}}},jv=Object.keys(cc),Qv={floor_plate:["+y"],wall_plate:["+x","-x","+z","-z"],ceil_plate:["-y"]},e_=["slide","none","sealed"],Zt={w:.5,niche:.4,bolt:.035,boltCut:1,weld:2,seat:.25,seatOut:.7},t_=[{id:"pn_airlock_1",room:"airlock",face:"+y",x:-.05,y:0,z:3.35,depth:.35},{id:"pn_airlock_2",room:"airlock",face:"+y",x:-1.05,y:0,z:1.1,depth:.35},{id:"pn_airlock_3",room:"airlock",face:"+y",x:-1.05,y:0,z:5.6,depth:.35},{id:"pn_airlock_4",room:"airlock",face:"-y",x:.95,y:2.5,z:1.35,depth:.35},{id:"pn_airlock_5",room:"airlock",face:"-y",x:.95,y:2.5,z:5.35,depth:.35},{id:"pn_airlock_6",room:"airlock",face:"-y",x:-1.05,y:2.5,z:2.35,depth:.35},{id:"pn_corridor_1",room:"corridor",face:"+y",x:-.05,y:0,z:-20.05,depth:.35},{id:"pn_corridor_2",room:"corridor",face:"+y",x:-1.55,y:0,z:-.55,depth:.35},{id:"pn_corridor_3",room:"corridor",face:"+y",x:-1.55,y:0,z:-39.55,depth:.35},{id:"pn_corridor_4",room:"corridor",face:"-x",x:2,y:1.55,z:-10.05,depth:.32},{id:"pn_corridor_5",room:"corridor",face:"+x",x:-2,y:1.55,z:-29.8,depth:.32},{id:"pn_corridor_6",room:"corridor",face:"-x",x:2,y:1.55,z:-34.55,depth:.32},{id:"pn_corridor_7",room:"corridor",face:"+x",x:-2,y:1.55,z:-6.05,depth:.32},{id:"pn_corridor_8",room:"corridor",face:"-y",x:-1.55,y:3,z:-14.55,depth:.35},{id:"pn_hab_1",room:"hab",face:"+y",x:6.85,y:0,z:-10.4,depth:.35},{id:"pn_hab_2",room:"hab",face:"+y",x:3.1,y:0,z:-5.15,depth:.35},{id:"pn_hab_3",room:"hab",face:"+y",x:10.85,y:0,z:-5.65,depth:.35},{id:"pn_hab_4",room:"hab",face:"-x",x:11.4,y:1.55,z:-15.15,depth:.32},{id:"pn_hab_5",room:"hab",face:"+z",x:3.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_6",room:"hab",face:"-x",x:11.4,y:1.55,z:-10.4,depth:.32},{id:"pn_hab_7",room:"hab",face:"+z",x:7.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_8",room:"hab",face:"-y",x:2.85,y:2.8,z:-9.4,depth:.35},{id:"pn_comm_1",room:"comm",face:"+y",x:14,y:0,z:-8.15,depth:.35},{id:"pn_comm_2",room:"comm",face:"+y",x:15.75,y:0,z:-10.15,depth:.35},{id:"pn_comm_3",room:"comm",face:"+y",x:12.75,y:0,z:-6.15,depth:.35},{id:"pn_comm_4",room:"comm",face:"-x",x:16.4,y:1.55,z:-6.15,depth:.32},{id:"pn_comm_5",room:"comm",face:"+x",x:11.8,y:1.55,z:-10.15,depth:.32},{id:"pn_comm_6",room:"comm",face:"+x",x:11.8,y:1.55,z:-6.65,depth:.32},{id:"pn_comm_7",room:"comm",face:"-y",x:14,y:2.8,z:-10.15,depth:.35},{id:"pn_bay_1",room:"bay",face:"+y",x:7.85,y:0,z:-24.3,depth:.35},{id:"pn_bay_2",room:"bay",face:"+y",x:15.85,y:0,z:-17.55,depth:.35},{id:"pn_bay_3",room:"bay",face:"+y",x:15.85,y:0,z:-30.55,depth:.35},{id:"pn_bay_4",room:"bay",face:"-z",x:2.85,y:1.55,z:-17,depth:.32},{id:"pn_bay_5",room:"bay",face:"+z",x:2.85,y:1.55,z:-31,depth:.32},{id:"pn_bay_6",room:"bay",face:"+z",x:9.35,y:1.55,z:-31,depth:.32},{id:"pn_bay_7",room:"bay",face:"-z",x:9.35,y:1.55,z:-17,depth:.32},{id:"pn_store_1",room:"store",face:"+y",x:22.75,y:0,z:-24.05,depth:.35},{id:"pn_store_2",room:"store",face:"+y",x:28.25,y:0,z:-29.55,depth:.35},{id:"pn_store_3",room:"store",face:"+y",x:27.25,y:0,z:-18.55,depth:.35},{id:"pn_store_4",room:"store",face:"-x",x:28.8,y:1.55,z:-21.8,depth:.32},{id:"pn_store_5",room:"store",face:"-x",x:28.8,y:1.55,z:-26.55,depth:.32},{id:"pn_store_6",room:"store",face:"-x",x:28.8,y:1.55,z:-19.55,depth:.32},{id:"pn_store_7",room:"store",face:"-x",x:28.8,y:1.55,z:-17.55,depth:.32},{id:"pn_mind_1",room:"mind",face:"+y",x:23.15,y:0,z:-13.65,depth:.35},{id:"pn_mind_2",room:"mind",face:"+y",x:20.65,y:0,z:-15.65,depth:.35},{id:"pn_mind_3",room:"mind",face:"+y",x:25.15,y:0,z:-11.15,depth:.35},{id:"pn_mind_4",room:"mind",face:"-x",x:26.2,y:1.55,z:-16.15,depth:.32},{id:"pn_mind_5",room:"mind",face:"+x",x:20.2,y:1.55,z:-12.15,depth:.32},{id:"pn_mind_6",room:"mind",face:"-x",x:26.2,y:1.55,z:-12.65,depth:.32},{id:"pn_mind_7",room:"mind",face:"+x",x:20.2,y:1.55,z:-13.9,depth:.32},{id:"pn_mind_8",room:"mind",face:"-y",x:22.9,y:3.2,z:-11.4,depth:.35},{id:"pn_gallery_1",room:"gallery",face:"+y",x:31.9,y:0,z:-23.9,depth:.35},{id:"pn_gallery_2",room:"gallery",face:"+y",x:29.65,y:0,z:-27.15,depth:.35},{id:"pn_gallery_3",room:"gallery",face:"+y",x:34.15,y:0,z:-27.15,depth:.35},{id:"pn_gallery_4",room:"gallery",face:"-z",x:29.65,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_5",room:"gallery",face:"-z",x:34.15,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_6",room:"gallery",face:"+z",x:31.9,y:1.55,z:-27.6,depth:.32},{id:"pn_gallery_7",room:"gallery",face:"+x",x:29.2,y:1.55,z:-21.9,depth:.32},{id:"pn_gallery_8",room:"gallery",face:"-y",x:34.15,y:3.4,z:-24.65,depth:.35}],uc={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]};function nd(n,e,t,i){const s=uc[n.face],r=[n.x,n.y,n.z],a={};return["x","y","z"].forEach((l,c)=>{if(s[c]){const o=r[c]+s[c]*e,f=r[c]+s[c]*t;a[l+"0"]=Math.min(o,f),a[l+"1"]=Math.max(o,f)}else a[l+"0"]=r[c]-i,a[l+"1"]=r[c]+i}),a}const ia=n=>nd(n,-n.depth,0,Zt.niche/2),wu=n=>nd(n,0,.022,Zt.w/2);function Nl(n,e){const t=uc[n.face],i=Zt.w/2-.05,s=[[-1,-1],[1,-1],[1,1],[-1,1]][e],r=t[0]?[0,0,1]:t[2]?[1,0,0]:[1,0,0],a=t[1]?[0,0,1]:[0,1,0];return[n.x+r[0]*s[0]*i+a[0]*s[1]*i+t[0]*.02,n.y+r[1]*s[0]*i+a[1]*s[1]*i+t[1]*.02,n.z+r[2]*s[0]*i+a[2]*s[1]*i+t[2]*.02]}const Hn={r:.3,stand:1.3,eye:1.2,step:.28};function n_(n,e){const t=n.grid,[i,s,r]=n.shell.size,[a,l,c]=e.cell,o=f=>(f+.5)*t;switch(e.face){case"+y":return[o(a),0,o(c)];case"-y":return[o(a),s,o(c)];case"+x":return[0,o(l),o(c)];case"-x":return[i,o(l),o(c)];case"+z":return[o(a),o(l),0];default:return[o(a),o(l),r]}}function i_(n){const e=n.grid,t=n.shell.size,i=n.shell.kit,s=Wr[i],[r,a,l]=t,c={G:e,size:t,kit:s},o={id:n.id,G:e,size:t,kit:i,statics:[],parts:[],joints:[],panels:[],portals:[],nodes:{},edges:[],lights:[],fixtures:[],windows:[],hatches:[],cables:[],texts:[],keys:[],opens:[],views:[],holes:[],doors:[],prefabOf:{}};for(const u of n.portals||[]){const v=u.at*e,g=(u.at+u.w)*e,m=(u.y||0)*e,M=m+u.h*e,A=u.wall==="W"||u.wall==="E"?"z":"x",y=(v+g)/2,T={W:[.7,y],E:[r-.7,y],S:[y,.7],N:[y,l-.7]}[u.wall],R={W:-Math.PI/2,E:Math.PI/2,S:Math.PI,N:0}[u.wall],b={id:u.id,side:u.wall,a0:v,a1:g,y0:m,y1:M,to:u.to,door:u.door,inside:T,yaw:R,along:A};if(o.portals.push(b),o.holes.push({side:u.wall,a0:v,a1:g,y0:m,y1:M,id:u.id}),o.statics.push(...Jv(i,t,b)),u.door!=="none"){const L=s.wallT,O={W:-L/2,E:r+L/2,S:-L/2,N:l+L/2}[u.wall],z=A==="z"?an(u.id+".door","door",O-.04,O+.04,m,M,v,g,{prefab:u.id,door:u.id}):an(u.id+".door","door",v,g,m,M,O-.04,O+.04,{prefab:u.id,door:u.id});o.statics.push(z),o.doors.push({id:u.id,kind:u.door,box:z,along:A}),o.nodes[u.id]={kind:"door"}}o.keys.push({id:u.id,at:[T[0],m+1,T[1]],portal:!0,...m?{high:m}:{}}),o.prefabOf[u.id]={id:u.id,type:"portal"}}for(const u of n.prefabs||[]){const v=cc[u.type];if(!v)continue;o.prefabOf[u.id]=u;const g=v.compile(u,c)||{};for(const m of["statics","parts","joints","lights","fixtures","windows","hatches","cables","texts","keys","opens","holes"])g[m]&&o[m].push(...g[m]);if(g.panels)for(const m of g.panels)o.panels.push({...m,room:n.id});g.nodes&&Object.assign(o.nodes,g.nodes)}o.statics.unshift(...Kv(i,t,o.holes));for(const u of n.slots||[]){const[v,g,m]=n_(n,u),M=u.face==="+y"?s.niche.floor:u.face==="-y"?s.niche.ceil:s.niche.wall;o.panels.push({id:u.id,room:n.id,face:u.face,x:v,y:g,z:m,depth:M,panel:u.panel})}for(const[u,v]of n.net&&n.net.power||[])o.edges.push([u,v]);const f=r/2,h=l/2;for(const u of o.portals)o.views.push(u.y0?{id:"portal_"+u.id,eye:[f+(u.side==="W"?.6:u.side==="E"?-.6:0),Hn.eye,h+(u.side==="S"?.6:u.side==="N"?-.6:0)],look:[u.side==="W"?0:u.side==="E"?r:(u.a0+u.a1)/2,u.y0+.2,u.side==="S"?0:u.side==="N"?l:(u.a0+u.a1)/2]}:{id:"portal_"+u.id,eye:[u.inside[0],Hn.eye,u.inside[1]],look:[f,.9,h]});o.views.push({id:"corner_sw",eye:[.6,1.6,.6],look:[r-.6,.6,l-.6]}),o.views.push({id:"corner_ne",eye:[r-.6,1.6,l-.6],look:[.6,.6,.6]}),o.views.push({id:"corner_nw",eye:[.6,1.6,l-.6],look:[r-.6,.6,.6]}),o.views.push({id:"corner_se",eye:[r-.6,1.6,.6],look:[.6,.6,l-.6]}),o.views=o.views.slice(0,6);const d=o.portals[0],p=n.spawn;return o.climb=n.climb||null,o.outer=n.shell.outer||[],o.fall=n.fall||null,o.spawn=p?{x:(p.at[0]+.5)*e,z:(p.at[1]+.5)*e,yaw:(p.yaw||0)*Math.PI/180}:d?{x:d.inside[0],z:d.inside[1],yaw:d.yaw}:{x:f,z:h,yaw:0},o.niches=o.panels.map(u=>({...ia(u),id:u.id})),o}const s_=n=>{if(n<2)return!1;for(let e=2;e*e<=n;e++)if(n%e===0)return!1;return!0};function Mo(n){for(let e=2;e<=n;e++){if(!s_(e)||n%e)continue;let t=n,i=0;for(;t%e===0;)t/=e,i++;return t===1?{p:e,k:i}:null}return null}const Eu=n=>String(n).split("").reduce((e,t)=>e+ +t,0),Zo={prime_power:{params:{minExp:{type:"integer",minimum:1,maximum:5}},test:(n,e={})=>{const t=Mo(n);return!!t&&t.k>=(e.minExp??2)},why:(n,e={})=>{const t=Mo(n);return t&&t.k>=(e.minExp??2)?`${n} = ${t.p}^${t.k}`:`${n}: не степень простого`},hint:{ru:[["степен"],["прост"]],en:[["power"],["prime"]]}},prime_or_power:{off:!0,params:{},test:n=>!!Mo(n),why:n=>{const e=Mo(n);return e?e.k===1?`${n}: простое`:`${n} = ${e.p}^${e.k}`:`${n}: не простое и не степень простого`},hint:{ru:[["прост"]],en:[["prime"]]}},digit_sum:{params:{sum:{type:"integer",minimum:1,maximum:27}},test:(n,e={})=>Eu(n)===(e.sum??10),why:(n,e={})=>`${n}: сумма цифр ${Eu(n)}, нужна ${e.sum??10}`,hint:{ru:[["сумм"],["цифр"]],en:[["sum"],["digit"]]}}},Tu=Object.keys(Zo).filter(n=>!Zo[n].off);function r_(n,e){const t=Zo[n.rule];if(!t)return null;const i=[],s={};for(const r of e)s[r.id]=t.why(r.number,n.param||{}),t.test(r.number,n.param||{})&&i.push(r.id);return{danger:i,why:s}}const Au="drift.room/0",Ks={type:"string",pattern:"^[a-z][a-z0-9_]{0,31}$"},Ru={type:"string",pattern:"^[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*){0,3}$",maxLength:64},Ga={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},Ur=n=>({type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:n,maxItems:n}),o_={floor:{at:Ur(2),rot:{type:"integer",enum:[0,90,180,270]}},wall:{wall:{type:"string",enum:Jo},at:Ur(2)},ceil:{at:Ur(2),rot:{type:"integer",enum:[0,90,180,270]}},path:{}},a_={floor:["at"],wall:["wall","at"],ceil:["at"],path:[]};function l_(n){const e=cc[n];return{type:"object",additionalProperties:!1,properties:{type:{const:n},id:Ks,...o_[e.mount],...e.params,note:{type:"string",maxLength:200}},required:["type","id",...a_[e.mount],...e.required||[]]}}const Cu={oneOf:[{type:"string",minLength:1,maxLength:600},{type:"object",additionalProperties:!1,properties:{title:{type:"string",minLength:1,maxLength:40},rows:{type:"array",items:{type:"string",maxLength:48},maxItems:8}},required:["title","rows"]}]};function c_(){return{$schema:"https://json-schema.org/draft/2020-12/schema",$id:Au,title:"ДРЕЙФ: файл комнаты",type:"object",additionalProperties:!1,required:["schema","id","grid","shell","portals","prefabs","texts","budget"],properties:{schema:{const:Au},id:Ru,grid:{type:"number",enum:[.5]},shell:{type:"object",additionalProperties:!1,required:["size","kit"],properties:{size:{type:"array",prefixItems:[{type:"number",minimum:2,maximum:16},{type:"number",minimum:2.5,maximum:12},{type:"number",minimum:2,maximum:16}],minItems:3,maxItems:3},kit:{type:"string",enum:Yv},outer:{type:"array",items:{type:"string",enum:Jo},maxItems:4}}},portals:{type:"array",minItems:1,maxItems:4,items:{type:"object",additionalProperties:!1,required:["id","wall","at","w","h","to","door"],properties:{id:Ks,wall:{type:"string",enum:Jo},at:{type:"integer",minimum:0,maximum:64},w:{type:"integer",minimum:2,maximum:4},h:{type:"integer",minimum:4,maximum:5},y:{type:"integer",minimum:0,maximum:18},to:Ru,door:{type:"string",enum:e_}}}},slots:{type:"array",maxItems:16,items:{type:"object",additionalProperties:!1,required:["id","cell","face","panel","screws"],properties:{id:Ks,cell:Ur(3),face:{type:"string",enum:["+y","-y","+x","-x","+z","-z"]},panel:{type:"string",enum:Object.keys(Qv)},screws:{type:"integer",enum:[4]}}}},prefabs:{type:"array",maxItems:48,items:{oneOf:jv.map(l_)}},spawn:{type:"object",additionalProperties:!1,required:["at"],properties:{at:Ur(2),yaw:{type:"integer",enum:[0,90,180,270]}}},climb:{type:"object",additionalProperties:!1,required:["exit"],properties:{exit:Ks}},fall:{type:"object",additionalProperties:!1,properties:{safe:{type:"number",minimum:1,maximum:6},perM:{type:"number",minimum:0,maximum:100}}},net:{type:"object",additionalProperties:!1,properties:{power:{type:"array",maxItems:32,items:{type:"array",items:Ks,minItems:2,maxItems:2}}}},trap:{type:"object",additionalProperties:!1,required:["rule","hatches","hints"],properties:{rule:{type:"string",enum:Tu},param:{type:"object",additionalProperties:!1,properties:Object.assign({},...Tu.map(n=>Zo[n].params))},hatches:{type:"array",items:Ks,minItems:2,maxItems:4},hints:{type:"array",items:Ga,minItems:1,maxItems:4}}},texts:{type:"object",additionalProperties:!1,required:["ru","en"],properties:{ru:{type:"object",propertyNames:Ga,additionalProperties:Cu},en:{type:"object",propertyNames:Ga,additionalProperties:Cu}}},budget:{type:"object",additionalProperties:!1,required:["drawCalls","dynamicBodies","tris"],properties:{drawCalls:{type:"integer",minimum:10,maximum:200},dynamicBodies:{type:"integer",minimum:1,maximum:200},tris:{type:"integer",minimum:1e3,maximum:3e5},pieces:{type:"integer",minimum:4,maximum:80},seam:{type:"integer",minimum:80,maximum:2e3}}},note:{type:"string",maxLength:400}}}}const u_=n=>n===null?"null":Array.isArray(n)?"array":Number.isInteger(n)?"integer":typeof n;function Pu(n,e){return n==="integer"?Number.isInteger(e):n==="number"?typeof e=="number"&&Number.isFinite(e):n==="array"?Array.isArray(e):n==="object"?e!==null&&typeof e=="object"&&!Array.isArray(e):typeof e===n}function vs(n,e,t="$",i=[]){if(n===!0||n===void 0)return i;if(n===!1)return i.push({path:t,msg:"лишний элемент"}),i;if(n.oneOf){if(n.oneOf.every(a=>a.properties&&a.properties.type&&"const"in a.properties.type)&&e&&typeof e=="object"){const a=n.oneOf.find(l=>l.properties.type.const===e.type);return a?vs(a,e,t,i):(i.push({path:t+".type",msg:`неизвестный тип ${JSON.stringify(e.type)}; есть: ${n.oneOf.map(l=>l.properties.type.const).join(", ")}`}),i)}const r=n.oneOf.map(a=>vs(a,e,t,[]));return r.some(a=>!a.length)||i.push(...r.reduce((a,l)=>l.length<a.length?l:a)),i}if("const"in n&&e!==n.const)return i.push({path:t,msg:`нужно ${JSON.stringify(n.const)}, стоит ${JSON.stringify(e)}`}),i;if(n.type&&!Pu(n.type,e))return i.push({path:t,msg:`тип ${u_(e)}, нужен ${n.type}`}),i;if(n.enum&&!n.enum.includes(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не из списка ${JSON.stringify(n.enum)}`}),typeof e=="number"&&(n.minimum!==void 0&&e<n.minimum&&i.push({path:t,msg:`${e} меньше ${n.minimum}`}),n.maximum!==void 0&&e>n.maximum&&i.push({path:t,msg:`${e} больше ${n.maximum}`})),typeof e=="string"&&(n.minLength!==void 0&&e.length<n.minLength&&i.push({path:t,msg:`строка короче ${n.minLength}`}),n.maxLength!==void 0&&e.length>n.maxLength&&i.push({path:t,msg:`строка длиннее ${n.maxLength} (${e.length})`}),n.pattern&&!new RegExp(n.pattern).test(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не по образцу ${n.pattern}`})),Array.isArray(e)&&(n.minItems!==void 0&&e.length<n.minItems&&i.push({path:t,msg:`элементов ${e.length}, нужно не меньше ${n.minItems}`}),n.maxItems!==void 0&&e.length>n.maxItems&&i.push({path:t,msg:`элементов ${e.length}, можно не больше ${n.maxItems}`}),e.forEach((s,r)=>vs(n.prefixItems&&r<n.prefixItems.length?n.prefixItems[r]:n.items,s,`${t}[${r}]`,i))),Pu("object",e)&&(n.properties||n.required||n.additionalProperties!==void 0||n.propertyNames)){for(const s of n.required||[])s in e||i.push({path:t,msg:`нет поля ${s}`});for(const[s,r]of Object.entries(e))n.propertyNames&&vs(n.propertyNames,s,`${t}{${s}}`,i),n.properties&&s in n.properties?vs(n.properties[s],r,`${t}.${s}`,i):n.additionalProperties===!1?i.push({path:`${t}.${s}`,msg:"поля нет в схеме"}):n.additionalProperties&&typeof n.additionalProperties=="object"&&vs(n.additionalProperties,r,`${t}.${s}`,i)}return i}const f_=n=>vs(c_(),n),mt=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Ut=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],_n=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],en=n=>Math.hypot(n[0],n[1],n[2]),Cn=n=>{const e=en(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},Ul=1e-6,Pn={n:0,max:1/0,until:1/0,peak:0};class d_ extends Error{constructor(e){super("рез сложнее потолка: "+e+" шагов"),this.heavy=!0}}const h_=typeof performance<"u"?()=>performance.now():()=>Date.now();function Xr(n=1){if(Pn.n+=n,Pn.n>Pn.max||(Pn.n&127)<n&&h_()>Pn.until)throw new d_(Pn.n)}function Lu(n){const e=[];for(const[t,i,s,r,a,l]of[[0,1,2,-1,1,1],[0,-1,2,1,1,1],[1,1,0,1,2,-1],[1,-1,0,1,2,1],[2,1,0,1,1,1],[2,-1,0,-1,1,1]]){const c=[0,0,0];c[t]=i;const o=[[0,0],[1,0],[1,1],[0,1]].map(([f,h])=>{const d=[0,0,0];return d[t]=i*n[t],d[s]=r*(f*2-1)*n[s],d[a]=l*(h*2-1)*n[a],[...d,f,h]});mt(_n(Ut(o[1],o[0]),Ut(o[2],o[0])),c)<0&&o.reverse(),e.push({n:c,w:n[t],cut:!1,v:o})}return{faces:e}}function p_(n,e,t,i){const s=[],r=n.v.map(a=>{const l=(mt(e,a)-t)*i;return Math.abs(l)<Ul?0:l});for(let a=0;a<n.v.length;a++){const l=(a+1)%n.v.length,c=n.v[a],o=n.v[l];if(r[a]<=0&&s.push(c),r[a]<0&&r[l]>0||r[a]>0&&r[l]<0){const f=r[a]/(r[a]-r[l]);s.push(c.map((h,d)=>h+(o[d]-h)*f))}}return s.length>=3?{...n,v:s}:null}const Yn=n=>n.cells||[n],Oi=n=>n.length===1?n[0]:{faces:n.flatMap(e=>e.faces),cells:n};function m_(n,e,t,i,s=!0){const r=[];for(const d of n)for(const p of d.v)Math.abs(mt(e,p)-t)<5e-6&&!r.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1],u[2]-p[2])<1e-5)&&r.push([p[0],p[1],p[2]]);if(r.length<3)return null;const a=r.reduce((d,p)=>[d[0]+p[0]/r.length,d[1]+p[1]/r.length,d[2]+p[2]/r.length],[0,0,0]),l=Cn(Math.abs(e[1])<.9?_n(e,[0,1,0]):_n(e,[1,0,0])),c=_n(e,l),f=r.map(d=>{const p=Ut(d,a);return{p:d,a:Math.atan2(mt(p,c),mt(p,l)),u:mt(p,l),v:mt(p,c)}}).sort((d,p)=>d.a-p.a).map(d=>[...d.p,d.u*2,d.v*2]),h=e.map(d=>d*i);return mt(_n(Ut(f[1],f[0]),Ut(f[2],f[0])),h)<0&&f.reverse(),{n:h,w:t*i,cut:s,v:f}}function Ss(n,e,t,i,s=!0){Xr(n.faces.length);let r=1e9,a=-1e9;for(const l of n.faces)for(const c of l.v){const o=(mt(e,c)-t)*i;r=Math.min(r,o),a=Math.max(a,o)}return a<=Ul*10?n:r>=-Ul*10?null:zl(n,e,t,i,s)}function zl(n,e,t,i,s=!0){Xr(n.faces.length);const r=n.faces.map(l=>p_(l,e,t,i)).filter(Boolean),a=m_(r,e,t,i,s);return!a||r.length<3?null:{faces:[...r.filter(l=>g_(l)>1e-9),a]}}const g_=n=>{let e=[0,0,0];for(let t=1;t+1<n.v.length;t++){const i=_n(Ut(n.v[t],n.v[0]),Ut(n.v[t+1],n.v[0]));e=[e[0]+i[0],e[1]+i[1],e[2]+i[2]]}return en(e)/2};function x_(n,e,t,i=0){const s=Cn(e);if(n.cells){const l=[],c=[];for(const o of n.cells){const f=Ss(o,s,t-i/2,1),h=Ss(o,s,t+i/2,-1);f&&l.push(f),h&&c.push(h)}return l.length&&c.length?[Oi(l),Oi(c)]:null}const r=zl(n,s,t-i/2,1),a=zl(n,s,t+i/2,-1);return r&&a?[r,a]:null}function yi(n){let e=0;const t=[0,0,0];for(const i of n.faces)for(let s=1;s+1<i.v.length;s++){const r=i.v[0],a=i.v[s],l=i.v[s+1],c=mt(r,_n(a,l))/6;e+=c;for(let o=0;o<3;o++)t[o]+=c*(r[o]+a[o]+l[o])/4}return{volume:e,center:e>1e-12?t.map(i=>i/e):[0,0,0]}}const Fl=(n,e)=>n.cells?Oi(n.cells.map(t=>Fl(t,e))):{faces:n.faces.map(t=>({...t,w:t.w-mt(t.n,e),v:t.v.map(i=>[i[0]-e[0],i[1]-e[1],i[2]-e[2],i[3],i[4]])}))};function Fo(n){const e=[];for(const t of n.faces)for(const i of t.v)e.some(s=>Math.abs(s[0]-i[0])+Math.abs(s[1]-i[1])+Math.abs(s[2]-i[2])<1e-5)||e.push([i[0],i[1],i[2]]);return e}const v_=n=>Fo(n).reduce((e,t)=>[Math.max(e[0],Math.abs(t[0])),Math.max(e[1],Math.abs(t[1])),Math.max(e[2],Math.abs(t[2]))],[0,0,0]);function Iu(n,e){let t=1e9,i=-1e9;for(const s of n.faces)for(const r of s.v){const a=mt(e,r);t=Math.min(t,a),i=Math.max(i,a)}return[t,i]}function Rr(n,e,t,i=1e9){if(t.cells){let l=null;for(const c of t.cells){const o=Rr(n,e,c,l?l.t:i);o&&(l=o)}return l}let s=1e-4,r=i,a=null;for(const l of t.faces){const c=mt(l.n,e),o=l.w-mt(l.n,n);if(Math.abs(c)<1e-9){if(o<0)return null;continue}const f=o/c;if(c<0?f>s&&(s=f,a=l):r=Math.min(r,f),s>r)return null}return a?{t:s,n:a.n,cut:a.cut}:null}const id=(n,e)=>e.cells?Math.min(...e.cells.map(t=>id(n,t))):Math.max(0,e.faces.reduce((t,i)=>Math.max(t,mt(i.n,n)-i.w),-1e9));function kl(n,e){if(n.cells){let r=null,a=1e18;for(const l of n.cells){const c=kl(l,e),o=(c[0]-e[0])**2+(c[1]-e[1])**2+(c[2]-e[2])**2;o<a&&(a=o,r=c)}return r}if(Xr(n.faces.length),n.faces.every(r=>mt(r.n,e)-r.w<=0))return e;let t=null,i=1e18;const s=r=>{const a=(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2;a<i&&(i=a,t=r)};for(const r of n.faces){const a=mt(r.n,e)-r.w;if(a<=0)continue;const l=[e[0]-r.n[0]*a,e[1]-r.n[1]*a,e[2]-r.n[2]*a];let c=!0;for(let o=0;o<r.v.length;o++){const f=r.v[o],h=r.v[(o+1)%r.v.length],d=[h[0]-f[0],h[1]-f[1],h[2]-f[2]],p=[l[0]-f[0],l[1]-f[1],l[2]-f[2]];if(mt(_n(d,p),r.n)>=0)continue;c=!1;const u=Math.max(0,Math.min(1,mt(d,p)/(mt(d,d)||1)));s([f[0]+d[0]*u,f[1]+d[1]*u,f[2]+d[2]*u])}c&&s(l)}return t||e}function sd(n,e,t=16){const i=a=>[n*Math.cos(a/t*Math.PI*2),n*Math.sin(a/t*Math.PI*2)],s=[...Array(t).keys()].map(i),r=[];for(let a=0;a<t;a++){const[l,c]=[s[a],s[(a+1)%t]],o=Cn([l[0]+c[0],0,l[1]+c[1]]),f=[[l[0],-e,l[1],0,0],[l[0],e,l[1],0,1],[c[0],e,c[1],1,1],[c[0],-e,c[1],1,0]];r.push({n:o,w:o[0]*l[0]+o[2]*l[1],cut:!1,v:f})}for(const a of[1,-1]){const l=s.map(([c,o])=>[c,a*e,o,0,0]);a>0&&l.reverse(),r.push({n:[0,a,0],w:e,cut:!1,v:l})}return{faces:r}}function bo(n,e,t,i,s=null){const r=[];for(const c of n.faces)if(!s||s(c))for(let o=0;o<c.v.length;o++){const f=c.v[o],h=c.v[(o+1)%c.v.length],d=mt(e,f)-t,p=mt(e,h)-t;if(d<=0&&p>=0||d>=0&&p<=0){const u=Math.abs(d-p)<1e-9?0:d/(d-p);r.push([0,1,2].map(v=>f[v]+(h[v]-f[v])*u))}}if(!r.length)return null;let a=1e9,l=-1e9;for(const c of r){const o=mt(i,c);a=Math.min(a,o),l=Math.max(l,o)}return[a,l]}const __=(n,e,t)=>Yn(n).map(i=>y_(i,e,t)).filter(i=>i.length);function y_(n,e,t){Xr(n.faces.length);const i=[];for(const l of n.faces)for(let c=0;c<l.v.length;c++){const o=l.v[c],f=l.v[(c+1)%l.v.length],h=mt(e,o)-t,d=mt(e,f)-t;if(h<=0==d<=0)continue;const p=h/(h-d),u=[0,1,2].map(v=>o[v]+(f[v]-o[v])*p);i.some(v=>en(Ut(v,u))<1e-4)||i.push(u)}if(i.length<3)return[];const s=[0,1,2].map(l=>i.reduce((c,o)=>c+o[l],0)/i.length),r=Cn(Math.abs(e[1])<.9?_n(e,[0,1,0]):_n(e,[1,0,0])),a=_n(e,r);return i.map(l=>{const c=Ut(l,s);return[Math.atan2(mt(c,a),mt(c,r)),l]}).sort((l,c)=>l[0]-c[0]).map(l=>l[1])}const li=(n,e)=>[n[3]*e[0]+n[0]*e[3]+n[1]*e[2]-n[2]*e[1],n[3]*e[1]-n[0]*e[2]+n[1]*e[3]+n[2]*e[0],n[3]*e[2]+n[0]*e[1]-n[1]*e[0]+n[2]*e[3],n[3]*e[3]-n[0]*e[0]-n[1]*e[1]-n[2]*e[2]];function Bt(n,e){const[t,i,s,r]=n,a=2*(i*e[2]-s*e[1]),l=2*(s*e[0]-t*e[2]),c=2*(t*e[1]-i*e[0]);return[e[0]+r*a+(i*c-s*l),e[1]+r*l+(s*a-t*c),e[2]+r*c+(t*l-i*a)]}function M_(n,e,t){const i=Bt(e,[1,0,0]),s=Bt(e,[0,1,0]),r=Bt(e,[0,0,1]),a=l=>Math.abs(i[l])*t[0]+Math.abs(s[l])*t[1]+Math.abs(r[l])*t[2];return{x0:n[0]-a(0),x1:n[0]+a(0),y0:n[1]-a(1),y1:n[1]+a(1),z0:n[2]-a(2),z1:n[2]+a(2)}}const b_=.01;async function S_({gravity:n=9.8}={}){const e=await Ro(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url),t=e.default||e;await t.init();const i=new t.World({x:0,y:-n,z:0});i.integrationParameters.numSolverIterations=6;const s=new Map,r=new Map,a=new Map,l=new t.EventQueue(!0),c={x:0,y:0,z:0,w:1},o=u=>({x:u[0],y:u[1],z:u[2]}),f=u=>({x:u[0],y:u[1],z:u[2],w:u[3]});let h=0,d=null;{const u=performance.now();i.step(),h=performance.now()-u}const p={kind:"rapier",warmMs:h,addStatic(u){const v=i.createCollider(t.ColliderDesc.cuboid((u.x1-u.x0)/2,(u.y1-u.y0)/2,(u.z1-u.z0)/2).setTranslation((u.x0+u.x1)/2,(u.y0+u.y1)/2,(u.z0+u.z1)/2).setFriction(.8));v.box=u,s.set(u.id,v)},setStatic(u,v){const g=s.get(u);g&&g.setEnabled(!!v)},removeStatic(u){const v=s.get(u);v&&(i.removeCollider(v,!0),s.delete(u))},addPart(u,{fixed:v=!1,kinematic:g=!1}={}){const m=(g?t.RigidBodyDesc.kinematicPositionBased():t.RigidBodyDesc.dynamic()).setTranslation(...u.p).setCanSleep(!0).setCcdEnabled(u.mass<4||!!u.poly||Math.min(...u.h)<.03);u.q&&m.setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}),m.setLinearDamping(.05).setAngularDamping(.25);const M=i.createRigidBody(m),A=8*u.h[0]*u.h[1]*u.h[2],y=u.poly?Fo(u.poly):null;if(u.poly&&u.poly.cells){const L=yi(u.poly).volume,O=[];for(const z of u.poly.cells){const V=t.ColliderDesc.convexHull(new Float32Array(Fo(z).flat()));V&&O.push(i.createCollider(V.setMass(u.mass*yi(z).volume/L).setFriction(.7).setRestitution(.1),M))}return g||M.sleep(),r.set(u.id,{body:M,col:O[0],cols:O,h:u.h,mass:u.mass,fixed:v,held:!1,pts:y,poly:u.poly}),u.id}const T=y&&t.ColliderDesc.convexHull(new Float32Array(y.flat())),R=T||(u.shape==="cyl"?t.ColliderDesc.cylinder(u.h[1],u.h[0]):t.ColliderDesc.cuboid(...u.h));T?R.setMass(u.mass):R.setDensity(u.mass/A),R.setFriction(.7).setRestitution(.1),u.kind==="plate"&&R.setContactSkin&&R.setContactSkin(b_);const b=i.createCollider(R,M);return g||M.sleep(),r.set(u.id,{body:M,col:b,cols:[b],h:u.h,mass:u.mass,fixed:v,held:!1,pts:y,poly:u.poly||null}),u.id},joint(u,v,g,m,M=!0){const A=r.get(v),y=g==="world"?null:r.get(g);if(!A)return;if(!y){a.set(u,{world:!0,a:v}),A.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0);return}const T=A.body.translation(),R=y.body.translation(),b=A.body.rotation(),L=y.body.rotation(),O=Bt([-b.x,-b.y,-b.z,b.w],[m[0]-T.x,m[1]-T.y,m[2]-T.z]),z=Bt([-L.x,-L.y,-L.z,L.w],[m[0]-R.x,m[1]-R.y,m[2]-R.z]),V=li([-L.x,-L.y,-L.z,L.w],[b.x,b.y,b.z,b.w]),H=t.JointData.fixed({x:O[0],y:O[1],z:O[2]},{x:0,y:0,z:0,w:1},{x:z[0],y:z[1],z:z[2]},{x:V[0],y:V[1],z:V[2],w:V[3]}),Q=i.createImpulseJoint(H,A.body,y.body,!0);M||Q.setContactsEnabled(!1),a.set(u,{j:Q,a:v,b:g})},unjoint(u){const v=a.get(u);if(v){if(a.delete(u),v.world){const g=r.get(v.a);g&&![...a.values()].some(m=>m.world&&m.a===v.a)&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp());return}i.removeImpulseJoint(v.j,!0);for(const g of[v.a,v.b]){const m=r.get(g);m&&m.body.wakeUp()}}},release(u){const v=r.get(u);v&&(v.fixed=!1,v.body.bodyType()!==t.RigidBodyType.Dynamic&&!v.held&&v.body.setBodyType(t.RigidBodyType.Dynamic,!0),v.body.wakeUp())},setKinematic(u,v,g=!1){const m=r.get(u);if(m){m.held=!!v,m.body.setBodyType(v?t.RigidBodyType.KinematicPositionBased:t.RigidBodyType.Dynamic,!0);for(const M of m.cols)M.setSensor(!!v&&g);v||m.body.wakeUp()}},moveKinematic(u,v,g){const m=r.get(u);m&&(m.body.setNextKinematicTranslation({x:v[0],y:v[1],z:v[2]}),g&&m.body.setNextKinematicRotation({x:g[0],y:g[1],z:g[2],w:g[3]}))},setPose(u,v,g,m=!0){const M=r.get(u);M&&(M.body.setTranslation({x:v[0],y:v[1],z:v[2]},!1),g&&M.body.setRotation({x:g[0],y:g[1],z:g[2],w:g[3]},!1),M.body.setLinvel({x:0,y:0,z:0},!1),M.body.setAngvel({x:0,y:0,z:0},!1),m&&M.body.bodyType()===t.RigidBodyType.Dynamic&&M.body.sleep())},impulse(u,v){const g=r.get(u);!g||g.body.bodyType()!==t.RigidBodyType.Dynamic||g.body.applyImpulse({x:v[0],y:v[1],z:v[2]},!0)},impulseAt(u,v,g){const m=r.get(u);!m||m.body.bodyType()!==t.RigidBodyType.Dynamic||m.body.applyImpulseAtPoint({x:v[0],y:v[1],z:v[2]},{x:g[0],y:g[1],z:g[2]},!0)},velocity(u,v){const g=r.get(u);g&&(g.body.setLinvel({x:v[0],y:v[1],z:v[2]},!0),g.body.wakeUp())},remove(u){const v=r.get(u);if(v){for(const[g,m]of a)(m.a===u||m.b===u)&&p.unjoint(g);i.removeRigidBody(v.body),r.delete(u)}},has:u=>r.has(u),wakeAll(){for(const u of r.values())u.body.bodyType()===t.RigidBodyType.Dynamic&&u.body.wakeUp()},setPlayer(u){const m=Math.max(.02,(u.h-.22)/2-.27),M={x:u.x,y:u.y+.22+m+.27,z:u.z};if(!d){d={body:i.createRigidBody(t.RigidBodyDesc.kinematicPositionBased().setTranslation(M.x,M.y,M.z))},d.col=i.createCollider(t.ColliderDesc.capsule(m,.27).setFriction(.2).setCollisionGroups(196607),d.body),d.hh=m;return}Math.abs(d.hh-m)>.001&&(d.col.setHalfHeight(m),d.hh=m);const A=d.body.translation();Math.hypot(A.x-M.x,A.y-M.y,A.z-M.z)>.4?d.body.setTranslation(M,!0):d.body.setNextKinematicTranslation(M)},step(u){i.timestep=Math.min(1/30,u);const v=performance.now();return i.step(l),h=performance.now()-v,h},pose(u){const v=r.get(u);if(!v)return null;const g=v.body.translation(),m=v.body.rotation();return{p:[g.x,g.y,g.z],q:[m.x,m.y,m.z,m.w],sleep:v.body.isSleeping(),v:(()=>{const M=v.body.linvel();return[M.x,M.y,M.z]})()}},aabb(u){const v=r.get(u),g=v&&p.pose(u);if(!g)return null;if(!v.pts)return M_(g.p,g.q,v.h);const m={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const M of v.pts){const A=Bt(g.q,M),y=g.p[0]+A[0],T=g.p[1]+A[1],R=g.p[2]+A[2];y<m.x0&&(m.x0=y),y>m.x1&&(m.x1=y),T<m.y0&&(m.y0=T),T>m.y1&&(m.y1=T),R<m.z0&&(m.z0=R),R>m.z1&&(m.z1=R)}return m},poly:u=>(r.get(u)||{}).poly||null,restsOnStatic(u){const v=r.get(u);if(!v)return!1;let g=!1,m=!1;const M=v.body.translation().y;for(const A of v.cols)i.contactPairsWith(A,y=>{const T=y.parent();!T||!T.isDynamic()?(!d||T!==d.body)&&(g=g||!T):T.translation().y<M-.01&&(m=!0)});return g&&!m},anchor(u,v){const g=r.get(u);if(!g||g.held)return;const m=g.body.bodyType(),M=m===t.RigidBodyType.Dynamic;v&&M?g.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0):!v&&!M&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp())},carry(u,v){const g=r.get(u);if(g)for(const m of g.cols)m.setCollisionGroups(v?131069:4294967295)},pointsAt(u,v,g){const m=r.get(u);return m?(m.pts||m.box||(m.box=[-1,1].flatMap(A=>[-1,1].flatMap(y=>[-1,1].map(T=>[A*m.h[0],y*m.h[1],T*m.h[2]]))))).map(A=>{const y=Bt(g,A);return[v[0]+y[0],v[1]+y[1],v[2]+y[2]]}):[]},overlaps(u,v,g,m){const M=r.get(u),A=[];if(!M)return A;const y=p.pointsAt(u,v,g),T=[0,1,2].map(b=>Math.min(...y.map(L=>L[b]))),R=[0,1,2].map(b=>Math.max(...y.map(L=>L[b])));for(const[b,L]of s){const O=L.box;if(!(!O||R[0]<O.x0||T[0]>O.x1||R[1]<O.y0||T[1]>O.y1||R[2]<O.z0||T[2]>O.z1||!L.isEnabled()||!m(b)))for(const z of M.cols){const V=z.shape.contactShape(o(v),f(g),L.shape,L.translation(),c,0);V&&V.distance<0&&A.push({id:b,depth:-V.distance,n:[-V.normal1.x,-V.normal1.y,-V.normal1.z]})}}return A},bodyOverlaps(u,v,g,m){const M=r.get(u),A=[];if(!M)return A;const y=p.pointsAt(u,v,g),T=[0,1,2].map(b=>Math.min(...y.map(L=>L[b]))),R=[0,1,2].map(b=>Math.max(...y.map(L=>L[b])));for(const[b,L]of r){if(b===u||!m(b))continue;const O=p.aabb(b);if(!(!O||R[0]<O.x0||T[0]>O.x1||R[1]<O.y0||T[1]>O.y1||R[2]<O.z0||T[2]>O.z1))for(const z of L.cols){const V=M.cols.map(H=>[H,H.translationWrtParent?H.translationWrtParent():null]);for(const[H,Q]of V){const G=Q?Bt(g,[Q.x,Q.y,Q.z]).map((de,te)=>de+v[te]):v,j=H.shape.contactShape(o(G),f(g),z.shape,z.translation(),z.rotation(),0);j&&j.distance<0&&A.push({id:b,depth:-j.distance,n:[-j.normal1.x,-j.normal1.y,-j.normal1.z]})}}}return A},thaw(u){const v=s.get(u);if(v){for(const g of v.all||[v])i.removeCollider(g,!0);s.delete(u)}},freeze(u){const v=r.get(u);if(!v)return;const g=p.pose(u);i.removeRigidBody(v.body),r.delete(u),p.addFrozen({id:u,poly:v.poly,pts:v.pts,p:g.p,q:g.q})},addFrozen(u){const v=(u.poly?Yn(u.poly).map(Fo):[u.pts]).map(g=>t.ColliderDesc.convexHull(new Float32Array(g.flat()))).filter(Boolean).map(g=>i.createCollider(g.setTranslation(...u.p).setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}).setFriction(.8)));v.length&&(v[0].all=v,s.set(u.id,v[0]))},half:u=>(r.get(u)||{}).h,mass:u=>(r.get(u)||{}).mass,bodies:()=>[...r.keys()],stats(){let u=0,v=0,g=0;for(const m of r.values())m.body.bodyType()===t.RigidBodyType.Dynamic&&g++,m.body.isSleeping()?v++:u++;return{awake:u,asleep:v,total:r.size,dynamic:g,stepMs:h}},dispose(){i.free()}};return p}function w_({bounds:n,bind:e=!0}){e&&Qf({PH:{g:14,gBody:9.8,squeeze:3},playerR:.3,boundsAt:()=>n,placeAt:()=>!0,roomHeight:()=>n.h,spawn:{x:0,z:0,yaw:0,pitch:0},speed:3.2});const t={boxes:[]},i=new Set,s=new Map,r=new Map;let a=0,l=null;const c=()=>({boxes:t.boxes.filter(f=>!i.has(f.id)),circles:[]}),o={kind:"box",warmMs:0,addStatic(f){t.boxes.push(f)},setStatic(f,h){h?i.delete(f):i.add(f)},addPart(f,{fixed:h=!1,kinematic:d=!1}={}){return s.set(f.id,{id:f.id,x:f.p[0],y:f.p[1],z:f.p[2],hx:f.h[0],hy:f.h[1],hz:f.h[2],vx:0,vy:0,vz:0,rest:!0,fixed:h||d,held:!1,mass:f.mass,h:f.h,q:f.q||[0,0,0,1]}),f.id},joint(f,h,d){r.set(f,{a:h,b:d});const p=s.get(h);p&&(p.fixed=!0);const u=d!=="world"&&s.get(d);u&&(u.fixed=!0)},unjoint(f){r.delete(f)},release(f){const h=s.get(f);h&&!h.held&&(h.fixed=!1,h.rest=!1)},setKinematic(f,h){const d=s.get(f);d&&(d.held=!!h,d.fixed=!!h,h||(d.rest=!1))},moveKinematic(f,h,d){const p=s.get(f);p&&(p.x=h[0],p.y=h[1],p.z=h[2],d&&(p.q=d))},setPose(f,h,d){const p=s.get(f);p&&(p.x=h[0],p.y=h[1],p.z=h[2],d&&(p.q=d),p.vx=p.vy=p.vz=0,p.rest=!0)},impulse(f,h){const d=s.get(f);if(!d||d.fixed)return;const p=d.mass||1;d.vx+=h[0]/p,d.vy+=h[1]/p,d.vz+=h[2]/p,d.rest=!1},impulseAt(f,h){o.impulse(f,h)},velocity(f,h){const d=s.get(f);d&&(d.vx=h[0],d.vy=h[1],d.vz=h[2],d.rest=!1)},remove(f){s.delete(f);for(const[h,d]of r)(d.a===f||d.b===f)&&r.delete(h)},has:f=>s.has(f),poly:()=>null,restsOnStatic:()=>!1,freeze(){},addFrozen(){},thaw(){},carry(){},anchor(){},pointsAt(f,h){const d=s.get(f);return d?[-1,1].flatMap(p=>[-1,1].flatMap(u=>[-1,1].map(v=>[h[0]+p*d.hx,h[1]+u*d.hy,h[2]+v*d.hz]))):[]},bodyOverlaps(){return[]},overlaps(f,h,d,p){const u=s.get(f),v=[];if(!u)return v;for(const g of t.boxes){if(i.has(g.id)||!p(g.id))continue;const m=[[h[0]+u.hx-g.x0,[-1,0,0]],[g.x1-h[0]+u.hx,[1,0,0]],[h[1]+u.hy-g.y0,[0,-1,0]],[g.y1-h[1]+u.hy,[0,1,0]],[h[2]+u.hz-g.z0,[0,0,-1]],[g.z1-h[2]+u.hz,[0,0,1]]].sort((M,A)=>M[0]-A[0])[0];m[0]>0&&v.push({id:g.id,depth:m[0],n:m[1]})}return v},wakeAll(){for(const f of s.values())f.fixed||(f.rest=!1)},setPlayer(f){l={x0:f.x-.27,x1:f.x+.27,z0:f.z-.27,z1:f.z+.27,y0:f.y+.22,y1:f.y+f.h}},step(f){const h=performance.now(),d=c(),p=[...s.values()],u=p.map(yu),v=l?[l]:[];for(let g=0;g<p.length;g++){const m=p[g];m.fixed||m.rest||(Rv(m,d,Math.min(1/30,f),u.filter((M,A)=>A!==g).concat(v)),u[g]=yu(m))}return a=performance.now()-h,a},pose(f){const h=s.get(f);return h?{p:[h.x,h.y,h.z],q:h.q,sleep:h.rest||h.fixed,v:[h.vx,h.vy,h.vz]}:null},aabb(f){const h=s.get(f);return h?{x0:h.x-h.hx,x1:h.x+h.hx,y0:h.y-h.hy,y1:h.y+h.hy,z0:h.z-h.hz,z1:h.z+h.hz}:null},half:f=>(s.get(f)||{}).h,mass:f=>(s.get(f)||{}).mass,bodies:()=>[...s.keys()],stats(){let f=0,h=0,d=0;for(const p of s.values())p.fixed||d++,p.rest||p.fixed?h++:f++;return{awake:f,asleep:h,total:s.size,dynamic:d,stepMs:a}},dispose(){}};return o}async function E_(n,e={}){return n==="box"?w_(e):S_(e)}function T_({panels:n=t_,cyc:e=()=>0}={}){const t=new Map(n.map(l=>[l.id,l])),i=new Map,s=()=>({fx:["bolt","bolt","bolt","bolt"],cut:[0,0,0,0],plate:"on",weld:0,seamCyc:-1,dirty:!1}),r=l=>t.has(l)?(i.has(l)||i.set(l,s()),i.get(l)):null,a=l=>l.cut.every(c=>c>=1);return{has:l=>t.has(l),cut(l,c,o){const f=r(l);return!f||f.plate!=="on"||c<0||c>3||f.cut[c]>=1?null:(f.cut[c]=Math.min(1,f.cut[c]+o/Zt.boltCut),f.cut[c])},loose:l=>{const c=r(l);return!!c&&c.plate==="on"&&a(c)},take(l){const c=r(l);return!c||c.plate!=="on"||!a(c)?!1:(c.plate="off",c.weld=0,c.dirty=!0,!0)},seatable(l,c){const o=r(l),f=t.get(l);if(!o||o.plate!=="off"||!c)return!1;const h=uc[f.face],d=[c[0]-f.x,c[1]-f.y,c[2]-f.z],p=d[0]*h[0]+d[1]*h[1]+d[2]*h[2];return Math.hypot(d[0]-p*h[0],d[1]-p*h[1],d[2]-p*h[2])<Zt.seat&&p>-.05&&p<Zt.seatOut},blocked(l,c=[]){const o=t.get(l);if(!o)return"";const f=ia(o),h=(c||[]).find(d=>d.x1>f.x0&&d.x0<f.x1&&d.y1>f.y0&&d.y0<f.y1&&d.z1>f.z0&&d.z0<f.z1);return h?h.id||"plot":""},seat(l,c,o=[]){const f=r(l);return!f||!this.seatable(l,c)||this.blocked(l,o)?!1:(f.plate="seat",f.weld=0,!0)},unseat(l){const c=r(l);return!c||c.plate!=="seat"?!1:(c.plate="off",c.weld=0,!0)},weld(l,c){const o=r(l);return!o||o.plate!=="seat"?null:(o.weld=Math.min(1,o.weld+c/Zt.weld),o.weld>=1&&(o.plate="on",o.fx=["weld","weld","weld","weld"],o.cut=[0,0,0,0],o.seamCyc=e(),o.dirty=!0),o.weld)},view(l){const c=r(l);if(!c)return null;const o=c.fx[0]==="weld"?c.seamCyc===e()?1:2:0;return{bolts:c.cut.map(f=>f>=1?1:0),fx:c.fx.slice(),plate:c.plate==="off"?"off":"on",seated:c.plate==="seat",weld:+c.weld.toFixed(2),seam:o}},open:l=>{const c=r(l);return!!c&&c.plate==="off"},load(l){for(const[c,o,f]of l||[]){const h=r(c);!h||h.dirty||(o==="off"?(h.plate="off",h.cut=[1,1,1,1]):(h.plate="on",h.cut=[0,0,0,0],f>=0&&(h.fx=["weld","weld","weld","weld"],h.seamCyc=f)))}},shared(){const l=[];for(const[c,o]of i)o.dirty&&(l.push([c,o.plate==="off"?"off":"on"]),o.dirty=!1);return l},state:()=>[...i].map(([l,c])=>({id:l,...c}))}}const Du=.08,es=.75,rd=n=>[-n[0],-n[1],-n[2],n[3]];function A_(n,e,t,i,s,r){const a=rd(i),l=Bt(a,[n-t[0],-t[1],e-t[2]]),c=Bt(a,[0,1,0]);let o=-1e9,f=1e9;const h=(d,p)=>{const u=d[0]*c[0]+d[1]*c[1]+d[2]*c[2],v=d[0]*l[0]+d[1]*l[1]+d[2]*l[2]-p;if(Math.abs(u)<1e-9)return v<=1e-9;const g=-v/u;return u>0?f=Math.min(f,g):o=Math.max(o,g),o<=f};if(r){for(const d of r)if(!h(d.n,d.w))return null}else for(let d=0;d<3;d++){const p=[0,0,0];if(p[d]=1,!h(p,s[d])||(p[d]=-1,!h(p,s[d])))return null}return f-o>1e-4?[o,f]:null}const R_=n=>{for(const e of[[1,0,0],[0,1,0],[0,0,1]]){const t=Bt(n,e);if(Math.max(Math.abs(t[0]),Math.abs(t[1]),Math.abs(t[2]))<.9995)return!1}return!0};function Ol(n,e,t,i,s,r,a=null){if(a&&a.cells){const g=[];for(const m of a.cells)g.push(...Ol(n,e,t,i,s,r,m.faces));return g}if(i.x0>s+es||i.x1<s-es||i.z0>r+es||i.z1<r-es)return[];if(!a&&R_(e.q))return[{...i,id:n}];const l=[],c=Math.max(i.x0,s-es),o=Math.min(i.x1,s+es),f=Math.max(i.z0,r-es),h=Math.min(i.z1,r+es),d=Math.max(1,Math.ceil((o-c)/Du)),p=Math.max(1,Math.ceil((h-f)/Du)),u=(o-c)/d,v=(h-f)/p;for(let g=0;g<d;g++)for(let m=0;m<p;m++){const M=A_(c+(g+.5)*u,f+(m+.5)*v,e.p,e.q,t,a);if(!M)continue;const A=l[l.length-1];if(A&&A.i===g&&A.k===m-1&&Math.abs(A.y0-M[0])<.004&&Math.abs(A.y1-M[1])<.004){A.z1=f+(m+1)*v,A.k=m;continue}l.push({x0:c+g*u,x1:c+(g+1)*u,z0:f+m*v,z1:f+(m+1)*v,y0:M[0],y1:M[1],id:n,i:g,k:m})}return l}function Bl(n,e,t,i=null){const s=Bt(rd(e.q),[n[0]-e.p[0],n[1]-e.p[1],n[2]-e.p[2]]);if(i&&i.cells)return Math.min(...i.cells.map(r=>Bl(n,e,t,r.faces)));if(i){let r=-1e9;for(const a of i)r=Math.max(r,a.n[0]*s[0]+a.n[1]*s[1]+a.n[2]*s[2]-a.w);return Math.max(0,r)}return Math.hypot(...[0,1,2].map(r=>Math.max(0,Math.abs(s[r])-t[r])))}const C_={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1]},ms={slop:.004,deep:.05,small:.12,give:.004},Nu=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function P_({S:n,C:e,phys:t,mut:i,ev:s}){const[r,a,l]=e.size,c=.4;let o=new Map(e.statics.map(H=>[H.id,H]));const f=()=>{o=new Map(e.statics.map(H=>[H.id,H]))},h=H=>H.kind==="wall"?C_[H.side]:H.kind==="floor"?[0,1,0]:H.kind==="ceil"?[0,-1,0]:null,d=H=>H.side==="W"?0:H.side==="E"?-r:H.side==="S"?0:H.side==="N"?-l:H.kind==="floor"?0:-a,p=H=>H&&H.kind!=="note"&&!(H.kind==="glass"&&(n.windows.get(H.id)||{}).broken)&&!(H.kind==="door"&&(n.doors.get(H.door)||{}).open>.5),u=(H,Q,G,j,de,te)=>H==="W"?[-te,0,j,de,Q,G]:H==="E"?[r,r+te,j,de,Q,G]:H==="S"?[Q,G,j,de,-te,0]:[Q,G,j,de,l,l+te],v=(H,Q)=>H[0]>=Q[0]&&H[0]<=Q[1]&&H[1]>=Q[2]&&H[1]<=Q[3]&&H[2]>=Q[4]&&H[2]<=Q[5],g=H=>H[0]>=0&&H[0]<=r&&H[1]>=0&&H[1]<=a&&H[2]>=0&&H[2]<=l;function m(H,Q=!1){if(g(H))return!0;for(const G of e.openNiches||[])if(H[0]>G.x0-.02&&H[0]<G.x1+.02&&H[1]>G.y0-.02&&H[1]<G.y1+.02&&H[2]>G.z0-.02&&H[2]<G.z1+.02)return!0;for(const G of e.portals){const j=n.doors.get(G.id);if(!(Q&&j&&j.open<=.5&&!j.cut)&&v(H,u(G.side,G.a0,G.a1,G.y0-.05,G.y1+.3,c+1.6)))return!0}for(const G of n.windows.values())if(G.broken&&v(H,u(G.side,G.a0,G.a1,G.y0,G.y1,9)))return!0;for(const G of e.hatches)if((n.hatchOpen.get(G.id)||0)>0&&H[0]>G.x0&&H[0]<G.x1&&H[2]>G.z0&&H[2]<G.z1&&H[1]<.05)return!0;return!1}function M(H,Q=p,G=null,j=null){const de=[0,0,0];for(let te=0;te<8;te++){let Ce=null,ae=ms.slop;for(const Me of H){const ge=[Me.p[0]+de[0],Me.p[1]+de[1],Me.p[2]+de[2]];for(const De of t.overlaps(Me.id,ge,Me.q,Xe=>Q(o.get(Xe)))){const Xe=o.get(De.id),_e=h(Xe);let Ne=De.n,Fe=De.depth;if(_e&&(Fe>ms.small||Nu(Ne,_e)<-.2)){Ne=_e,Fe=0;const Ge=d(Xe);for(const Ue of t.pointsAt(Me.id,ge,Me.q))Fe=Math.max(Fe,Ge-Nu(_e,Ue))}Fe>ae&&(ae=Fe,Ce=Ne)}if(G&&t.bodyOverlaps)for(const De of t.bodyOverlaps(Me.id,ge,Me.q,G)){const Xe=De.depth-(j&&j.get(De.id)||0)-ms.give;Xe>ae&&(ae=Xe,Ce=De.n)}}if(!Ce)break;for(let Me=0;Me<3;Me++)de[Me]+=Ce[Me]*(ae+.001)}return de}function A(H,Q,G=null){let j=0;for(const de of H){for(const te of t.overlaps(de.id,de.p,de.q,Ce=>p(o.get(Ce))))j=Math.max(j,te.depth);if(Q&&t.bodyOverlaps)for(const te of t.bodyOverlaps(de.id,de.p,de.q,Q))j=Math.max(j,te.depth-(G&&G.get(te.id)||0)-ms.give)}return j}function y(H,Q){const G=H[0];if(m(G.p,Q))return[0,0,0];const j={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};for(const te of H)for(const Ce of t.pointsAt(te.id,te.p,te.q))for(let ae=0;ae<3;ae++)j.lo[ae]=Math.min(j.lo[ae],Ce[ae]),j.hi[ae]=Math.max(j.hi[ae],Ce[ae]);const de=[r,a,l];return[0,1,2].map(te=>j.hi[te]-j.lo[te]>=de[te]?de[te]/2-(j.lo[te]+j.hi[te])/2:j.lo[te]<.003?.003-j.lo[te]:j.hi[te]>de[te]-.003?de[te]-.003-j.hi[te]:0)}const T=H=>H.filter(Q=>t.has(Q)).map(Q=>{const G=t.pose(Q);return{id:Q,p:G.p,q:G.q}}),R=(H,Q)=>H.map(G=>({...G,p:G.p.map((j,de)=>j+Q[de])})),b=(H,Q)=>H.map((G,j)=>G+Q[j]);let L={id:null,cur:new Map};function O(H,Q){if(i.has("noeject"))return Q;const G=T(H),j=G[0],de=R(G,[0,1,2].map(Ge=>Q[Ge]-j.p[Ge]));let te=null;if(!i.has("ghostplate")&&t.bodyOverlaps){const Ge=Ye=>!H.includes(Ye),Ue=new Map;for(const Ye of G)for(const dt of t.bodyOverlaps(Ye.id,Ye.p,Ye.q,Ge))Ue.set(dt.id,Math.max(Ue.get(dt.id)||0,dt.depth));if(L.id!==j.id)L={id:j.id,cur:new Map(Ue),stuck:new Map};else for(const[Ye,dt]of L.cur)L.cur.set(Ye,Math.min(dt,Ue.get(Ye)||0));for(const[Ye,dt]of L.stuck)dt<=1?L.stuck.delete(Ye):L.stuck.set(Ye,dt-1);for(const[Ye,dt]of Ue)dt-(L.cur.get(Ye)||0)>ms.give&&L.stuck.set(Ye,30);L.stuck.size&&(te=Ye=>L.stuck.has(Ye))}const Ce=L.cur;let ae=y(de,!0);ae=b(ae,M(R(de,ae),p,te,Ce));const Me=[0,1,2].map(Ge=>Q[Ge]+ae[Ge]),ge=A(R(de,ae),te,Ce),De=A(G,te,Ce),Xe=Math.max(ms.slop*2,De+1e-4);if(ge<=Xe)return Me;let _e=0,Ne=1;const Fe=[0,1,2].map(Ge=>Me[Ge]-j.p[Ge]);for(let Ge=0;Ge<6;Ge++){const Ue=(_e+Ne)/2;A(R(G,Fe.map(Ye=>Ye*Ue)),te,Ce)<=Xe?_e=Ue:Ne=Ue}return[0,1,2].map(Ge=>j.p[Ge]+Fe[Ge]*_e)}function z(H,Q){if(i.has("noeject"))return 0;const G=T(H);if(!G.length)return 0;const j=y(G,!1),de=Math.hypot(...j)>0,te=b(j,M(R(G,j))),Ce=Math.hypot(...te);if(Ce<.002)return 0;for(const ae of G)t.setPose(ae.id,b(ae.p,te),ae.q,!1);return(de||Ce>ms.deep)&&s("returned",{id:G[0].id,why:Q,d:+Ce.toFixed(3)}),Ce}function V(H){const Q=t.pose(H);if(!Q)return 0;if(!m(Q.p))return 9;const G=t.aabb(H);if(G.x0>0&&G.y0>-.01&&G.z0>0&&G.x1<r&&G.y1<a&&G.z1<l)return 0;let j=0;for(const de of t.overlaps(H,Q.p,Q.q,te=>{const Ce=o.get(te);return!!Ce&&!!h(Ce)}))j=Math.max(j,de.depth);return j}return{hold:O,eject:z,depth:V,allowed:m,refresh:f}}const Jn={cell:.5,gap:.01,t:.012,inset:.07,depth:.28,hull:.1,bolt:.075,mass:9},cr={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1],F:[0,1,0],C:[0,-1,0]},Uu={W:"+x",E:"-x",S:"+z",N:"-z",F:"+y",C:"-y"},L_=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function I_(n){const[e,t,i]=n.size,s=Jn.cell,r=[],a=new Set([...n.outer||[],...n.windows.map(l=>l.side)]);for(const l of["W","E","S","N","F","C"]){const c="WESN".includes(l),o=l==="W"||l==="E"?i:e,f=c?t:i,h=Math.floor(o/s+1e-6),d=Math.floor(f/s+1e-6),p=new Uint8Array(h*d),u=(g,m,M,A)=>{for(let y=Math.max(0,Math.floor(g/s+.001));y<Math.min(h,Math.ceil(m/s-.001));y++)for(let T=Math.max(0,Math.floor(M/s+.001));T<Math.min(d,Math.ceil(A/s-.001));T++)p[y*d+T]=1},v=g=>l==="W"||l==="E"?[g.z0,g.z1,g.y0,g.y1]:c?[g.x0,g.x1,g.y0,g.y1]:[g.x0,g.x1,g.z0,g.z1];if(c)for(const g of n.holes)g.side===l&&u(g.a0-.13,g.a1+.13,Math.max(0,g.y0-.13),g.y1+.13);for(const g of n.statics){if(["floor","ceil","wall","stub","door","glass","note"].includes(g.kind))continue;({W:g.x0<.12,E:g.x1>e-.12,S:g.z0<.12,N:g.z1>i-.12,F:g.y0<.12,C:g.y1>t-.12})[l]&&u(...v(g))}for(const g of n.parts)if(["monitor","side"].includes(g.kind)){const m={x0:g.p[0]-g.h[0],x1:g.p[0]+g.h[0],y0:g.p[1]-g.h[1],y1:g.p[1]+g.h[1],z0:g.p[2]-g.h[2],z1:g.p[2]+g.h[2]};({W:m.x0<.12,E:m.x1>e-.12,S:m.z0<.12,N:m.z1>i-.12,F:m.y0<.12,C:m.y1>t-.12})[l]&&u(...v(m))}for(const g of n.panels)if(g.face===Uu[l]){const m=l==="W"||l==="E"?[g.z,g.y]:c?[g.x,g.y]:[g.x,g.z];u(m[0]-.24,m[0]+.24,m[1]-.24,m[1]+.24)}if(l==="F")for(const g of n.hatches)u(g.x0-.05,g.x1+.05,g.z0-.05,g.z1+.05);if(l==="C")for(const g of n.fixtures)u(g.x-g.w/2-.05,g.x+g.w/2+.05,g.z-g.l/2-.05,g.z+g.l/2+.05);for(const[g,m]of[[2,2],[2,1],[1,2],[1,1]])for(let M=0;M+g<=h;M++)for(let A=0;A+m<=d;A++){let y=!0;for(let H=0;H<g&&y;H++)for(let Q=0;Q<m;Q++)if(p[(M+H)*d+A+Q]){y=!1;break}if(!y||g===2&&M%2||m===2&&A%2)continue;for(let H=0;H<g;H++)for(let Q=0;Q<m;Q++)p[(M+H)*d+A+Q]=1;const T=M*s,R=(M+g)*s,b=A*s,L=(A+m)*s,O=(T+R)/2,z=(b+L)/2,V={id:`t${l.toLowerCase()}${M}_${A}`,tile:!0,room:n.id,side:l,face:Uu[l],u0:T,u1:R,v0:b,v1:L,depth:l==="C"?.2:Jn.depth,outer:c&&a.has(l)};if([V.x,V.y,V.z]={W:[0,z,O],E:[e,z,O],S:[O,z,0],N:[O,z,i],F:[O,0,z],C:[O,t,z]}[l],r.push(V),V.outer){const H=cr[l],Q={...V,id:V.id+".hull",hull:!0,tileOf:V.id,depth:Jn.hull,u0:T+.04,u1:R-.04,v0:b+.04,v1:L-.04};Q.x-=H[0]*V.depth,Q.z-=H[2]*V.depth,r.push(Q)}}}return r}const Zs=n=>cr[n.side];function Ms(n,e,t,i=0){const s=cr[n.side],r=[n.x,n.y,n.z],a={},[l,c]=n.side==="W"||n.side==="E"?["z","y"]:"SN".includes(n.side)?["x","y"]:["x","z"];return["x","y","z"].forEach((o,f)=>{if(s[f]){const h=r[f]+s[f]*e,d=r[f]+s[f]*t;a[o+"0"]=Math.min(h,d),a[o+"1"]=Math.max(h,d)}}),a[l+"0"]=n.u0+i,a[l+"1"]=n.u1-i,a[c+"0"]=n.v0+i,a[c+"1"]=n.v1-i,a}const jo=n=>n.hull?Ms(n,-.14,.001):Ms(n,-n.depth,0,.03);function ko(n,e){const t=cr[n.side],i=[[0,0],[1,0],[1,1],[0,1]][e],s=Jn.inset,r=i[0]?n.u1-s:n.u0+s,a=i[1]?n.v1-s:n.v0+s,l=n.hull?.012:.02;return{W:[n.x,a,r],E:[n.x,a,r],S:[r,a,n.z],N:[r,a,n.z],F:[r,n.y,a],C:[r,n.y,a]}[n.side].map((o,f)=>o+t[f]*l)}const Oo=n=>{const e=cr[n.side],t=(n.u1-n.u0)/2-Jn.gap,i=(n.v1-n.v0)/2-Jn.gap;return e[1]?[t,Jn.t,i]:e[0]?[Jn.t,i,t]:[t,i,Jn.t]};function D_(n,e=!1){if(n.hull)return[];const t=L_(n.id+n.room),i=cr[n.side],s=n.u1-n.u0-.1,r=n.v1-n.v0-.1,a=(n.u0+n.u1)/2,l=(n.v0+n.v1)/2,c=[],o=!i[1],f=(g,m,M)=>({W:[n.x,m,g],E:[n.x,m,g],S:[g,m,n.z],N:[g,m,n.z],F:[g,n.y,m],C:[g,n.y,m]})[n.side].map((A,y)=>A-i[y]*M),h=(g,m,M)=>i[1]?[g,M,m]:i[0]?[M,m,g]:[g,m,M],d=(g,m,M,A,y,T,R,b,L,O,z)=>{const V=f(M,A,y),H=h(T,R,b),Q=T>=R;c.push({part:{id:`${n.id}.${g}`,prefab:n.id,fill:!0,kind:m,shape:z?"hull":"box",poly:z,h:H,p:V,yaw:0,mass:L,free:!1,mat:O},clips:[-1,1].map(G=>f(M+(Q?G*T*.8:0),A+(Q?0:G*R*.8),y-b*.9))})},p=n.depth;d("pad","pad",a,l,p-.035,s/2,r/2,.025,1.2,"pad");const u=(g,m,M,A,y,T,R,b)=>{const L=sd(T,y/2,8),O=R?i[1]?2:1:n.side==="W"||n.side==="E"?2:0,z=H=>O===1?H:O===0?[H[1],H[0],H[2],...H.slice(3)]:[H[0],H[2],H[1],...H.slice(3)],V={faces:L.faces.map(H=>({n:z(H.n),w:H.w,cut:!1,v:O===1?H.v:H.v.map(z).reverse()}))};d(g,"tube",m,M,A,R?T:y/2,R?y/2:T,T,2+y,b,V)};if(e)return c;const v=Math.min(.075,p-.1);return o?(u("tube0",a-s*.3,l,v,r,.04,!0,"copper"),t>.45&&u("tube1",a-s*.3+.13,l,v,r,.028,!0,"steel"),t<.35?d("jbox","jbox",a+s*.18,l+r*.1,v,Math.min(.13,s/4),Math.min(.16,r/4),.05,2.5,"yellow"):d("tray","tray",a+s*.2,l,v,.09,r/2,.025,2,"steelDark")):(d("tray","tray",a,l-r*.22,v,s/2,.08,.02,2,"steelDark"),u("tube0",a,l+r*.2,v,s,.04,!1,t>.5?"copper":"steel"),t<.3&&d("jbox","jbox",a+s*.22,l,Math.min(v+.02,p-.09),.1,.1,.04,2.5,"yellow")),c}const _s={mass:6,strength:.5,hit:3.4,seat:.4,shards:9,t:.004};function N_({S:n,C:e,room:t,phys:i,ev:s,mut:r,cutter:a}){if(n.screens=new Map,i.kind==="rapier")for(const p of e.screenBoxes||[])n.screens.set(p.id,{id:p.id,side:p.side,p:[(p.x0+p.x1)/2,(p.y0+p.y1)/2,(p.z0+p.z1)/2],broken:!1,v:[0,0,0],n:0});const l=p=>a.jointsOf(p).some(u=>u.kind==="mount"),c=p=>{const u=n.screens.get(p);return!u||l(p)&&!u.broken};function o(p){const u=i.half(p.id),v=[0,1,2].sort((z,V)=>u[z]-u[V]),g=v[0],m=v[2]===1?v[1]:v[2],M=m===1?v[1]:1,A=u[m]*.94,y=u[M]*.9,T=[A*.12,-y*.08],R=[],b={W:1,E:-1,S:1,N:-1}[p.side]||1,L=[],O=_s.shards;for(let z=0;z<O;z++){const V=(z+.35*Math.sin(z*7.3))/O*Math.PI*2,H=Math.min(A/Math.max(1e-6,Math.abs(Math.cos(V))),y/Math.max(1e-6,Math.abs(Math.sin(V))));L.push([Math.cos(V)*H,Math.sin(V)*H])}for(let z=0;z<O;z++){const V=L[z],H=L[(z+1)%O],Q=[T,V,H],G=(Me,ge)=>{const De=[0,0,0];return De[m]=Me[0],De[M]=Me[1],De[g]=b*(u[g]+.004)+ge,De},j=[],de=Me=>{const ge=Me[1].map((Fe,Ge)=>Fe-Me[0][Ge]),De=Me[2].map((Fe,Ge)=>Fe-Me[0][Ge]),Xe=[ge[1]*De[2]-ge[2]*De[1],ge[2]*De[0]-ge[0]*De[2],ge[0]*De[1]-ge[1]*De[0]],_e=Math.hypot(...Xe)||1,Ne=Xe.map(Fe=>Fe/_e);j.push({n:Ne,w:Ne[0]*Me[0][0]+Ne[1]*Me[0][1]+Ne[2]*Me[0][2],cut:!1,v:Me.map(Fe=>[...Fe,0,0])})},te=Q.map(Me=>G(Me,-.004)),Ce=Q.map(Me=>G(Me,_s.t)),ae=[...te,...Ce].reduce((Me,ge)=>Me.map((De,Xe)=>De+ge[Xe]/6),[0,0,0]);for(const Me of[[...te],[...Ce],...[0,1,2].map(ge=>[te[ge],te[(ge+1)%3],Ce[(ge+1)%3],Ce[ge]])]){const ge=Me.slice(),De=ge[1].map((Fe,Ge)=>Fe-ge[0][Ge]),Xe=ge[2].map((Fe,Ge)=>Fe-ge[0][Ge]),_e=[De[1]*Xe[2]-De[2]*Xe[1],De[2]*Xe[0]-De[0]*Xe[2],De[0]*Xe[1]-De[1]*Xe[0]],Ne=ge[0].map((Fe,Ge)=>Fe-ae[Ge]);_e[0]*Ne[0]+_e[1]*Ne[1]+_e[2]*Ne[2]<0&&ge.reverse(),de(ge)}R.push({faces:j})}return R}function f(p,u=[0,0,0]){const v=n.screens.get(p);if(!v||v.broken||r.has("noshatter"))return!1;v.broken=!0;const g=i.pose(p),m=a.addShards(p,o(v),g,u,`${p}.glass`);return s("shatter",{id:p,shards:m}),!0}function h(){for(const[p,u]of n.screens){if(!i.has(p))continue;const v=i.pose(p),g=Math.hypot(v.v[0]-u.v[0],v.v[1]-u.v[1],v.v[2]-u.v[2]),m=u.v;if(u.v=v.v.slice(),u.calm>0){u.calm--;continue}n.held!==p&&!l(p)&&g>_s.hit&&f(p,m)}}function d(p){const u=n.screens.get(p);if(!u||l(p))return!1;const v=i.pose(p);if(Math.hypot(...v.p.map((M,A)=>M-u.p[A]))>_s.seat)return!1;i.setPose(p,u.p,[0,0,0,1],!1);const g={id:`mount:${p}.${++u.n}`,prefab:p,a:p,b:"world",at:u.p.slice(),la:[0,0,0],strength:_s.strength,kind:"mount"};n.joints.set(g.id,g),i.joint(g.id,g.a,"world",g.at);const m={...g,id:`mount:${p}.h${u.n}`,kind:"hook"};return n.joints.set(m.id,m),i.joint(m.id,m.a,"world",m.at),s("monitor_seat",{id:p,works:!u.broken}),!0}return{mounted:l,on:c,shatter:f,step:h,seat:d,calm:p=>{const u=n.screens.get(p);u&&(u.calm=3)},snapshot:()=>[...n.screens].map(([p,u])=>[p,u.broken,u.n]),restore:p=>{for(const[u,v,g]of p||[]){const m=n.screens.get(u);m&&(m.broken=v,m.n=g)}}}}const bi=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),Ti=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]);function ws(n,e){if(n.length<3)return n.slice();const t=n[0],i=n[n.length-1],s=Ti(t,i);let r=0,a=0;for(let l=1;l<n.length-1;l++){const c=s<1e-6?Ti(n[l],t):Math.abs(bi(t,i,n[l]))/s;c>r&&(r=c,a=l)}return r<=e?[t,i]:[...ws(n.slice(0,a+1),e).slice(0,-1),...ws(n.slice(a),e)]}function U_(n,e,t){let i=0,s=0;for(let r=1;r<n.length;r++){const a=Ti(n[r],n[0]);a>s&&(s=a,i=r)}for(let r=e;;r*=1.35){const a=[...ws(n.slice(0,i+1),r).slice(0,-1),...ws([...n.slice(i),n[0]],r).slice(0,-1)];if(a.length<=t||r>1)return a}}const od=(n,e,t,i)=>{const s=[e[0]-n[0],e[1]-n[1]],r=[i[0]-t[0],i[1]-t[1]],a=s[0]*r[1]-s[1]*r[0];if(Math.abs(a)<1e-12)return null;const l=[t[0]-n[0],t[1]-n[1]],c=(l[0]*r[1]-l[1]*r[0])/a,o=(l[0]*s[1]-l[1]*s[0])/a;return c>1e-9&&c<1-1e-9&&o>1e-9&&o<1-1e-9?{t:c,u:o,p:[n[0]+s[0]*c,n[1]+s[1]*c]}:null},ui=n=>{let e=0;for(let t=0;t<n.length;t++){const i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-i[1]*s[0]}return e/2},ad=n=>{for(let e=0;e<n.length;e++)for(let t=e+2;t<n.length;t++)if(!(e===0&&t===n.length-1)&&od(n[e],n[(e+1)%n.length],n[t],n[(t+1)%n.length]))return!1;return!0},si={tol:.014,straight:.025,close:.08,minArea:.0036,minLen:.28,max:10,flat:.1};function z_(n){const e=n.length,t=n.slice(1).reduce((r,a,l)=>r+Ti(a,n[l]),0);for(let r=0;r<e-1;r++)for(let a=r+2;a<e-1;a++){const l=od(n[r],n[r+1],n[a],n[a+1]);if(!l)continue;const c=[l.p,...n.slice(r+1,a+1)];if(Math.abs(ui(c))>si.minArea)return zu(c)}if(t>si.minLen&&Ti(n[0],n[e-1])<Math.max(.05,Math.min(si.close,t*.12))&&Math.abs(ui(n))>si.minArea)return zu(n);let i=si.tol,s=ws(n,i);if(ws(n,Math.max(si.straight,t*.035)).length===2)return{kind:"line",pts:[n[0],n[e-1]]};for(;s.length>si.max;)i*=1.35,s=ws(n,i);return{kind:"open",pts:s}}function zu(n){let e=U_(n,si.tol,si.max);if(e=e.filter((r,a)=>Ti(r,e[(a+1)%e.length])>.02),e.length<3||Math.abs(ui(e))<si.minArea||!ad(e))return{kind:"bad",pts:e,why:"контур"};const t=Math.sqrt(Math.abs(ui(n)/ui(e))),i=e.reduce((r,a)=>[r[0]+a[0]/e.length,r[1]+a[1]/e.length],[0,0]),s=e.map(r=>[i[0]+(r[0]-i[0])*t,i[1]+(r[1]-i[1])*t]);return{kind:"loop",pts:ui(s)<0?s.reverse():s}}function F_(n){const t=(d,p)=>{const u=Ti(d,p)||1;return[(p[0]-d[0])/u,(p[1]-d[1])/u]},i=n.length,s=t(n[1],n[0]),r=t(n[i-2],n[i-1]),a=[[n[0][0]+s[0]*12,n[0][1]+s[1]*12],...n,[n[i-1][0]+r[0]*12,n[i-1][1]+r[1]*12]],l=a.slice(1).map(()=>!0);let c=Math.atan2(r[1],r[0]),o=Math.atan2(s[1],s[0]);for(;o<=c+1e-6;)o+=Math.PI*2;const f=n.reduce((d,p)=>[d[0]+p[0]/i,d[1]+p[1]/i],[0,0]),h=Math.max(1,Math.ceil((o-c)/.8));for(let d=1;d<h;d++){const p=c+(o-c)*d/h;a.push([f[0]+Math.cos(p)*12*1.4,f[1]+Math.sin(p)*12*1.4]),l.push(!1)}return l.push(!1),ad(a)&&ui(a)>0?{pts:a,real:l}:null}function k_(n,e){const t=n.length,i=[...Array(t).keys()],s=[],r=(c,o)=>o===(c+1)%t?e[c]:!1;let a=0;for(;i.length>3&&a++<400;){let c=-1,o=-1;for(let f=0;f<i.length;f++){const h=n[i[(f+i.length-1)%i.length]],d=n[i[f]],p=n[i[(f+1)%i.length]],u=bi(h,d,p);if(u<=1e-12||i.some(m=>{const M=n[m];return M!==h&&M!==d&&M!==p&&bi(h,d,M)>=-1e-12&&bi(d,p,M)>=-1e-12&&bi(p,h,M)>=-1e-12}))continue;const v=Ti(h,d)+Ti(d,p)+Ti(p,h),g=u/(v*v);g>o&&(o=g,c=f)}if(c<0)return null;s.push([i[(c+i.length-1)%i.length],i[c],i[(c+1)%i.length]]),i.splice(c,1)}s.push(i.slice());let l=s;for(let c=!0;c;){c=!1;for(let o=0;o<l.length&&!c;o++)for(let f=o+1;f<l.length&&!c;f++)for(let h=0;h<l[o].length&&!c;h++){const d=l[o][h],p=l[o][(h+1)%l[o].length],u=l[f].findIndex((M,A)=>M===p&&l[f][(A+1)%l[f].length]===d);if(u<0)continue;const v=[...l[o].slice(h+1),...l[o].slice(0,h+1)],g=[...l[f].slice(u+1),...l[f].slice(0,u+1)],m=[...v.slice(0,-1),...g.slice(0,-1)];m.every((M,A)=>bi(n[M],n[m[(A+1)%m.length]],n[m[(A+2)%m.length]])>-1e-9)&&(l=l.filter((M,A)=>A!==o&&A!==f),l.push(m),c=!0)}}return l.map(c=>({pts:c.map(o=>n[o]),real:c.map((o,f)=>r(o,c[(f+1)%c.length]))}))}function Bo(n,e){const t=Cn(Math.abs(n[1])<.9?_n([0,1,0],n):[1,0,0]),i=_n(n,t);return{n,o:e,e:t,g:i,to2:s=>{const r=Ut(s,e);return[mt(r,t),mt(r,i)]},to3:s=>[0,1,2].map(r=>e[r]+t[r]*s[0]+i[r]*s[1])}}function O_(n,e,t,i){const s=(c,o)=>{const f=Cn(Ut(e.to3(o),e.to3(c))),h=_n(f,e.n);return{n:h,w:mt(h,e.to3(c))}},r=[];let a=n.slice();for(const c of t){const o=c.pts.map((h,d)=>({...s(h,c.pts[(d+1)%c.pts.length]),real:c.real[d]}));for(const h of n){let d=h;for(const p of o)if(d=Ss(d,p.n,p.w-(p.real?i/2:0),1,p.real),!d)break;d&&r.push(d)}const f=[];for(const h of a){let d=h;for(const p of o){const u=p.w+(p.real?i/2:0),v=Ss(d,p.n,u,-1,p.real);if(v&&f.push(v),d=Ss(d,p.n,u,1,p.real),!d)break}}a=f}const l=c=>c.filter(o=>yi(o).volume>2e-7);return{inside:l(r),outside:l(a)}}function B_(n,e){Xr(n.faces.length);for(const t of n.faces)for(const i of e.faces){if(mt(t.n,i.n)>-.9999||Math.abs(t.w+i.w)>2e-4)continue;const s=Bo(t.n,t.v[0]);let r=t.v.map(l=>s.to2(l)),a=i.v.map(l=>s.to2(l));ui(r)<0&&r.reverse(),ui(a)<0&&a.reverse();for(let l=0;l<a.length&&r.length;l++){const c=a[l],o=a[(l+1)%a.length],f=[];for(let h=0;h<r.length;h++){const d=r[h],p=r[(h+1)%r.length],u=bi(c,o,d),v=bi(c,o,p);if(u>=0&&f.push(d),u>0&&v<0||u<0&&v>0){const g=u/(u-v);f.push([d[0]+(p[0]-d[0])*g,d[1]+(p[1]-d[1])*g])}}r=f}if(r.length>=3&&Math.abs(ui(r))>2e-6)return!0}return!1}function So(n){const e=n.map((i,s)=>s),t=[];for(;e.length;){const i=[e.shift()];for(let s=0;s<i.length;s++)for(let r=e.length-1;r>=0;r--)B_(n[i[s]],n[e[r]])&&i.push(...e.splice(r,1));t.push(i.map(s=>n[s]))}return t}function Fu(n,e,t,i){const s=[];for(const r of n){const a=r.faces.find(f=>mt(f.n,e.n)>.999&&Math.abs(f.w-mt(e.n,e.o))<.01);if(!a)continue;let l=a.v.map(f=>e.to2(f));ui(l)<0&&(l=l.reverse());let c=0,o=1;for(let f=0;f<l.length;f++){const h=l[f],d=l[(f+1)%l.length],p=bi(h,d,t),u=bi(h,d,i);if(p<0&&u<0){c=2;break}p<0?c=Math.max(c,p/(p-u)):u<0&&(o=Math.min(o,p/(p-u)))}if(o-c>1e-4){const f=h=>e.to3([t[0]+(i[0]-t[0])*h,t[1]+(i[1]-t[1])*h]);s.push([f(c),f(o)])}}return s}const It={work:6e4,ms:60,cellsMax:48,cellCost:.3,cap:40,minSpan:.04,minVol:2e-5,kerf:.008,sweep:1.6,beam:.03,near:.1,need:.4,face:.4,deep:2.5,grace:.4,weld:.9,weldGap:.03,weldReach:.3,wallReach:.14,snap:.4,calm:20},Hl=new Set(["top","leg","plank","sheet","crate","crateL","plate","leaf","side","pallet","rod","door","pad","tube","tray"]),H_={hinge:.075,rivet:.06,weld:.09,dowel:.065,seam:.045,rail:.1,clip:.06,mount:.07},ns=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],vi=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],wi=n=>[-n[0],-n[1],-n[2],n[3]],gn=(n,e)=>Bt(wi(n.q),Ut(e,n.p)),tn=(n,e)=>ns(Bt(n.q,e),n.p),ii=n=>+n.toFixed(5),Gl=n=>n.cells?{c:n.cells.map(Gl)}:n.faces.map(e=>[e.n.map(ii),ii(e.w),e.cut?1:0,e.v.map(t=>t.map(ii))]),Vl=n=>n.c?Oi(n.c.map(Vl)):{faces:n.map(([e,t,i,s])=>({n:e,w:t,cut:!!i,v:s}))};function G_({S:n,C:e,phys:t,ev:i,mut:s,cap:r=It.cap,onSplit:a=()=>{},onMerge:l=()=>{},onBorn:c=()=>{},onWeld:o=()=>{}}){Object.assign(n,{pieces:new Map,merged:[],split:[],splitN:0,weldN:0,stroke:null,weld:null,beads:new Map});const f=t.kind==="rapier",h=new Map,d=w=>{const B=n.pieces.get(w);if(B)return B.poly;if(!h.has(w)){const I=t.half(w),K=e.parts.find($=>$.id===w);h.set(w,K&&K.poly?K.poly:K&&K.shape==="cyl"?sd(I[0],I[1]):Lu(I))}return h.get(w)},p=w=>n.pieces.get(w)||null,u=w=>f&&t.has(w)&&w!==n.held&&Hl.has(n.partKind.get(w)),v=w=>w.la&&t.has(w.a)?tn(t.pose(w.a),w.la):w.at,g=w=>[...n.joints.values()].filter(B=>B.a===w||B.b===w),m=w=>w.id.startsWith("weld:")?"seam":w.kind;function M(w){const B=n.beads.get(w.id);if(B&&t.has(B.a)){const I=t.pose(B.a);return B.pts.map(K=>tn(I,K))}return[v(w)]}const A=(w,B)=>{let I=null,K=1;for(const $ of g(w)){if($.kind==="hook")continue;const ce=s.has("anyjoint")&&$.kind==="hinge"?9:H_[m($)]||It.near;for(const xe of M($)){const Z=en(Ut(xe,B))/ce;Z<K&&(K=Z,I=$)}}return I},y=(w,B)=>((!n.refused||n.t-n.refused.t>.8||n.refused.why!==B)&&i("cut_refused",{id:w,why:B}),n.refused={t:n.t,why:B,id:w},null),T=typeof performance<"u"?()=>performance.now():()=>Date.now();let R=!1,b=0;function L(w,B,I,K){if(R)return I();R=!0;const $=T(),ce=s.has("nocutcap");Pn.n=0,Pn.max=ce?1/0:It.work,Pn.until=ce?1/0:$+It.ms;try{if(s.has("cutfault")&&B!=="plan"&&B!=="weld"&&++b%7===0)throw new Error("проба: сбой в резе");return I()}catch(xe){if(xe&&xe.heavy)return B!=="plan"&&B!=="weld"&&y(w,"сложно"),K("сложно");if(s.has("nocutcatch"))throw xe;return i("cut_error",{id:w,what:B,msg:String(xe&&xe.message||xe).slice(0,160)}),typeof console<"u"&&console.warn("[freecut]",B,w,xe),B!=="plan"&&B!=="weld"&&y(w,"сбой"),K("сбой")}finally{R=!1;const xe=T()-$;Pn.peak=Math.max(Pn.peak,Pn.n),n.work={what:B,id:w,n:Pn.n,ms:xe},Pn.max=1/0,Pn.until=1/0}}const O=(w,B,I={})=>{n.last={what:w,id:B,t:n.t,...I,n:n.work?n.work.n:0,ms:n.work?+n.work.ms.toFixed(1):0}};function z(w){for(const B of g(w))t.unjoint(B.id),n.joints.delete(B.id),n.beads.delete(B.id);if(n.pieces.delete(w))for(const B of n.pieces.values())B.mate&&B.mate.id===w&&(B.mate=null);n.partKind.delete(w),n.partSm.delete(w),h.delete(w),n.stroke&&n.stroke.id===w&&(n.stroke=null)}function V(w){let B=0,I=null;for(const K of w.faces)B+=K.len,(!I||K.len>I.len)&&(I=K);return I&&I.len>=B*.7?I:null}function H(w){let B=Ut(w.p1,w.p0);en(B)<.02&&(B=w.right);const I=V(w),K=I?vi(I.n,-1):w.d,$=_n(B,K),ce=vi(ns(w.p0,w.p1),.5),xe=en($)>1e-4?Cn($):Cn(_n(w.right,K)),Z=Cn(Ut(B,vi(K,mt(B,K))));return{n:xe,w:mt(xe,ce),e:Z,d:K}}function Q(w){const{n:B,w:I,e:K,d:$}=H(w),ce=d(w.id),xe=bo(ce,B,I,K);if(!xe||xe[1]-xe[0]<1e-4)return{ok:!1,cover:0};const Z=Math.min(mt(K,w.p0),mt(K,w.p1))-It.beam,Ee=Math.max(mt(K,w.p0),mt(K,w.p1))+It.beam,Ve=xe[1]-xe[0],Re=it=>Math.max(0,Math.min(1,(Math.min(Ee,it[1])-Math.max(Z,it[0]))/(it[1]-it[0])));let We=Re(xe);if(We>=It.face)for(const it of w.ns){const Dt=bo(ce,B,I,K,qt=>mt(it,qt.n)>.999);Dt&&Dt[1]-Dt[0]>.02&&(We=Math.max(We,Re(Dt)))}const ke=bo(ce,B,I,$),ze=!!ke&&ke[1]-ke[0]>It.deep*Ve,rt=G(w,ce,K,Z,Ee);return rt&&!s.has("wholesec")?(We=Math.max(We,Re(rt.span)),{ok:We>=It.need&&!ze,cover:ze?0:We,lim:rt.many?{e:K,a:rt.span[0]-.004,b:rt.span[1]+.004}:null}):{ok:We>=It.need&&!ze,cover:ze?0:We}}function G(w,B,I,K,$){const ce=V(w);if(!ce||!ce.pts.length)return null;const xe=Bo(ce.n,ce.pts[0]),Z=xe.to2(w.p0),Ee=xe.to2(w.p1),Ve=Math.hypot(Ee[0]-Z[0],Ee[1]-Z[1]);if(Ve<.02)return null;const Re=[(Ee[0]-Z[0])/Ve,(Ee[1]-Z[1])/Ve],We=6,ke=[Z[0]-Re[0]*We,Z[1]-Re[1]*We],ze=[Ee[0]+Re[0]*We,Ee[1]+Re[1]*We],rt=Fu(Yn(B),xe,ke,ze).map(([Ft,Je])=>{const Gt=mt(I,Ft),ct=mt(I,Je);return Gt<ct?[Gt,ct]:[ct,Gt]}).sort((Ft,Je)=>Ft[0]-Je[0]),it=[];for(const Ft of rt){const Je=it[it.length-1];Je&&Ft[0]<=Je[1]+.003?Je[1]=Math.max(Je[1],Ft[1]):it.push(Ft.slice())}if(!it.length)return null;const Dt=Ft=>Math.min($,Ft[1])-Math.max(K,Ft[0]),qt=it.reduce((Ft,Je)=>Dt(Je)>Dt(Ft)?Je:Ft);return Dt(qt)>0?{span:qt,many:it.length>1}:null}const j=w=>L(w.id,"plan",()=>de(w),B=>({kind:"line",ok:!1,cover:0,why:B,draw:[]}));function de(w){const B=d(w.id),I=Yn(B),K=()=>{const ct=H(w),lt=Q(w),kt=lt.lim?Oi(Yn(B).filter($t=>De($t,ct.n,ct.w,lt.lim))):B;return{kind:"line",ok:lt.ok&&w.t>.15,cover:lt.cover,n:ct.n,w:ct.w,lim:lt.lim,why:"",draw:__(kt,ct.n,ct.w).flatMap($t=>$t.map((hn,In)=>[hn,$t[(In+1)%$t.length]]))}},$=V(w);if(!$||$.pts.length<3||s.has("oneplane"))return K();const ce=Bo($.n,$.pts[0]),xe=$.pts.map(ce.to2),Z=z_(xe);if(Z.kind==="line")return K();const Ee=Iu(B,ce.n),Ve=Ee[1]-Ee[0],Re=ct=>ct.flatMap(([lt,kt])=>Fu(I,ce,lt,kt));if(Z.kind==="bad")return{kind:"bad",ok:!1,cover:.3,why:"контур",F:ce,draw:Re(xe.slice(1).map((ct,lt)=>[xe[lt],ct]))};if(Z.kind==="loop"){const ct=Z.pts,lt=ct.map(($t,hn)=>[$t,ct[(hn+1)%ct.length]]),kt=Ve<=si.flat||s.has("deephole");return{kind:"loop",ok:kt&&w.t>.15,cover:1,why:kt?"":"объёмная",F:ce,pts:ct,real:ct.map(()=>!0),draw:Re(lt)}}const We=F_(Z.pts),ke=Z.pts,ze=ke.length,rt=(ct,lt)=>[lt[0]+(lt[0]-ct[0])/(Math.hypot(lt[0]-ct[0],lt[1]-ct[1])||1)*6,lt[1]+(lt[1]-ct[1])/(Math.hypot(lt[0]-ct[0],lt[1]-ct[1])||1)*6],it=Re(ke.slice(1).map((ct,lt)=>[ke[lt],ct])),Dt=Re([[ke[0],rt(ke[1],ke[0])],[ke[ze-1],rt(ke[ze-2],ke[ze-1])]]),qt=ct=>ct.reduce((lt,[kt,$t])=>lt+en(Ut(kt,$t)),0),Ft=qt(it),Je=qt(Dt),Gt=Ft/(Ft+Je||1);return{kind:"open",ok:!!We&&Gt>=It.need&&w.t>.15,cover:We?Gt:.2,why:We?"":"контур",F:ce,pts:We&&We.pts,real:We&&We.real,draw:[...it,...Dt]}}function te(w,B,I,K){const $=t.pose(w.id),ce=gn($,w.at),xe=gn($,B);let Z=n.stroke;if(Z&&Z.id!==w.id&&n.firing&&t.has(Z.id)){if(Z.ok||Z.faces.reduce((ze,rt)=>ze+rt.len,0)>.1)return Z.seen=n.t,Z.prog;n.stroke=Z=null}Z&&(Z.id!==w.id||!n.firing&&n.t-Z.seen>It.grace)&&(Ce(),Z=null),Z||(Z=n.stroke={id:w.id,p0:ce,p1:ce,d:Bt(wi($.q),I),right:Bt(wi($.q),Cn(_n(I,Math.abs(I[1])>.98?[1,0,0]:[0,1,0]))),t:0,cover:0,prog:0,path:[ce],ns:[],faces:[],ok:!1});let Ee=null;if(w.n){const ze=Bt(wi($.q),w.n),rt=mt(ze,ce);Ee=Z.faces.find(it=>mt(it.n,ze)>.999&&Math.abs(it.w-rt)<.01),Ee||(Ee={n:ze,w:rt,len:0,pts:[]},Z.faces.push(Ee)),Z.ns.some(it=>mt(it,ze)>.999)||Z.ns.push(ze)}Z.t+=K,Z.seen=n.t;const Ve=Ut(ce,Z.p1),Re=en(Ve),We=Z.p1;if(Re>1e-5&&(Z.p1=ns(Z.p1,vi(Ve,Math.min(1,It.sweep*K/Re)))),Ee){Ee.len+=en(Ut(Z.p1,We))+1e-6;const ze=ns(Z.p1,vi(Ee.n,Ee.w-mt(Ee.n,Z.p1))),rt=Ee.pts[Ee.pts.length-1];(!rt||en(Ut(ze,rt))>.012)&&(Ee.pts.push(ze),Ee.pts.length>400&&Ee.pts.shift())}en(Ut(Z.p1,Z.path[Z.path.length-1]))>.012&&Z.path.length<400&&(Z.path.push(Z.p1),Z.plan=null),Z.d=Cn(Ut(vi(ns(Z.p0,Z.p1),.5),xe));const ke=Z.plan&&Z.path.length>2&&Z.t>.4?Z.plan:Z.plan=j(Z);return Z.ok=ke.ok,Z.cover=ke.cover,Z.why=ke.why,Z.kind=ke.kind,Z.prog=Math.min(1,ke.cover/It.need,Z.t/.15),Z.path.length<=2&&(Z.plan=null),s.has("autocut")&&Z.ok&&Z.cover>.9&&Ce(),Z.prog}function Ce(){const w=n.stroke;if(n.stroke=null,!w||!t.has(w.id))return;const B=j(w),I=B.pts?B.pts.length:2,K=Yn(d(w.id)).length,$={line:"рез прямой",open:"рез ломаной",loop:"вырез",bad:"рез"}[B.kind]||"рез";if(!B.ok){B.why&&y(w.id,B.why),i("cut_short",{id:w.id,cover:+B.cover.toFixed(2),how:B.kind,why:B.why||""}),O($,w.id,{pts:I,cells:K,out:"мало"+(B.why?" ("+B.why+")":"")});return}const ce=B.kind==="line"?ge(w.id,B.n,B.w,B.lim):Ne(w.id,B.F,B.pts,B.real,B.kind);O($,w.id,{pts:I,cells:K,out:ce?ce.length+" куск.":"отказ «"+(n.refused&&n.refused.t===n.t&&n.refused.why||"?")+"»"})}function ae(){const w=n.stroke;if(!w||!t.has(w.id)||s.has("nopreview"))return null;const B=j(w);return{id:w.id,ok:B.ok,kind:B.kind,n:B.n,w:B.w,plan:B.draw,F:B.F,pts:B.pts}}function Me(){n.stroke&&(!t.has(n.stroke.id)||!n.firing&&n.t-n.stroke.seen>.05)&&Ce(),n.weld&&n.t-n.weld.seen>It.grace&&(n.weld=null)}const ge=(w,B,I,K=null)=>L(w,"split",()=>_e(w,B,I,K),()=>null),De=(w,B,I,K)=>{const $=bo(w,Cn(B),I,K.e);return!!$&&$[1]>K.a&&$[0]<K.b};function Xe(w,B,I,K){const $=Cn(B),ce=It.kerf/2,xe=[],Z=[],Ee=[];for(const ke of d(w).cells){if(!De(ke,$,I,K)){Ee.push([ke,mt($,yi(ke).center)-I<=0?0:1]);continue}const ze=Ss(ke,$,I-ce,1),rt=Ss(ke,$,I+ce,-1);ze&&xe.push([ze,0]),rt&&Z.push([rt,1])}if(!xe.length||!Z.length)return y(w,"мелко");const Ve=[...xe,...Z,...Ee],Re=new Map(Ve),We=So(Ve.map(ke=>ke[0])).map(ke=>({poly:Oi(ke),side:ke.filter(ze=>Re.get(ze)).length*2>ke.length?1:0}));return!s.has("nomin")&&We.some(ke=>yi(ke.poly).volume<It.minVol)?y(w,"мелко"):dt(w,We,We.length>1?ke=>mt($,ke)-I<=0?0:1:null)}function _e(w,B,I,K){if(!u(w))return null;if(K&&d(w).cells)return Xe(w,B,I,K);const $=x_(d(w),B,I,It.kerf);if(!$)return y(w,"мелко");if(!s.has("nomin"))for(const Z of $){const Ee=Iu(Z,Cn(B));if(yi(Z).volume<It.minVol||Ee[1]-Ee[0]<It.minSpan)return y(w,"мелко")}const ce=Cn(B),xe=$.flatMap((Z,Ee)=>(Z.cells?So(Z.cells).map(Oi):[Z]).map(Ve=>({poly:Ve,side:Ee})));return dt(w,xe,Z=>mt(ce,Z)-I<=0?0:1)}const Ne=(w,B,I,K,$)=>L(w,"contour",()=>Fe(w,B,I,K,$),()=>null);function Fe(w,B,I,K,$){if(!u(w))return null;const ce=k_(I,K);if(!ce)return y(w,"контур");const xe=Yn(d(w)),Z=O_(xe,B,ce,It.kerf);if(!Z.inside.length||!Z.outside.length)return y(w,"мелко");const Ee=[...So(Z.outside).map(ke=>({poly:Oi(ke),side:0})),...So(Z.inside).map(ke=>({poly:Oi(ke),side:1}))],Ve=Ee.filter(ke=>yi(ke.poly).volume<It.minVol),Re=Ee.filter(ke=>!Ve.includes(ke));if(Re.length<2||!Re.some(ke=>ke.side)||!Re.some(ke=>!ke.side))return y(w,"мелко");const We=dt(w,Re,null,$);if(We&&$==="loop")for(let ke=0;ke<We.length;ke++)Re[ke].side&&!g(We[ke]).length&&t.velocity(We[ke],vi(Bt(t.pose(We[ke]).q,B.n),.9));return We}const Ge=()=>[...n.pieces.values()].reduce((w,B)=>w+Yn(B.poly).length,0),Ue=w=>1+(Yn(w).length-1)*(s.has("cellcost")?1:It.cellCost),Ye=()=>[...n.pieces.values()].reduce((w,B)=>w+Ue(B.poly),0);function dt(w,B,I,K="line"){const $=n.pieces.get(w),ce=$?Ue($.poly):0,xe=B.reduce((Je,Gt)=>Je+Ue(Gt.poly),0)-ce;if(!s.has("nocutcap")&&B.some(Je=>Yn(Je.poly).length>It.cellsMax))return y(w,"сложно");if(!s.has("nocap")){for(;Ye()+xe>r+1e-9&&et(w););if(Ye()+xe>r+1e-9)return y(w,"много кусков")}if(n.carry&&n.carry.has(w))return y(w,"в руках");const Z=B.map(Je=>yi(Je.poly)),Ee=Z.reduce((Je,Gt)=>Je+Gt.volume,0),Ve=t.pose(w),Re=t.mass(w)||1,We=n.partSm.get(w)??.3,ke=n.partKind.get(w),ze=$||{root:w,mat:(e.parts.find(Je=>Je.id===w)||{}).mat||"steel",prefab:(e.parts.find(Je=>Je.id===w)||{}).prefab||""},rt=g(w).map(Je=>({j:Je,l:gn(Ve,v(Je)),at:v(Je)}));for(const{j:Je}of rt)t.unjoint(Je.id);t.remove(w),$?n.pieces.delete(w):n.split.push(w),n.partKind.delete(w),n.partSm.delete(w),h.delete(w);for(const Je of n.pieces.values())Je.mate&&Je.mate.id===w&&(Je.mate=null);const it=B.map((Je,Gt)=>{const ct=Z[Gt].center,lt=`${ze.root}#${++n.splitN}`,kt=Fl(Je.poly,ct),$t=tn(Ve,ct),hn=Z[Gt].volume/Ee,In={id:lt,root:ze.root,prefab:ze.prefab,mat:ze.mat,kind:ke,poly:kt,born:n.t,mass:Re*hn,sm:Math.max(.05,We*hn),mate:null};return $e(In,$t,Ve.q),n.pieces.set(lt,In),{id:lt,p:$t,c:ct,side:Je.side,poly:Je.poly}}),Dt=it.find(Je=>Je.side===0),qt=it.find(Je=>Je.side===1);if(Dt&&qt)for(const[Je,Gt]of[[Dt,qt],[qt,Dt]])n.pieces.get(Je.id).mate={id:Gt.id,p:Ut(Je.c,Gt.c),q:[0,0,0,1]};const Ft=Je=>{const Gt=I?it.filter(lt=>lt.side===I(Je)):it,ct=lt=>id(Je,lt.poly);return Gt.reduce((lt,kt)=>ct(kt)<ct(lt)?kt:lt,Gt[0]||it[0])};for(const{j:Je,l:Gt,at:ct}of rt){if(s.has("noreassign")){n.joints.delete(Je.id),n.beads.delete(Je.id);continue}const lt=Ft(Gt),kt={...Je,a:Je.a===w?lt.id:Je.a,b:Je.b===w?lt.id:Je.b,at:ct};kt.la=gn(t.pose(kt.a),ct),n.joints.set(Je.id,kt),t.joint(Je.id,kt.a,kt.b,ct,m(kt)!=="seam");const $t=n.beads.get(Je.id);$t&&$t.a===w&&($t.pts=$t.pts.map(hn=>gn(t.pose(lt.id),tn(Ve,hn))),$t.a=lt.id)}for(const Je of it)g(Je.id).length||c(Je.id),t.velocity(Je.id,Ve.v);return a(w,Ft,Ve,it.map(Je=>Je.id)),i("split",{id:w,into:it.map(Je=>Je.id),how:K,pieces:n.pieces.size,cells:Ge(),load:+Ye().toFixed(1)}),it.map(Je=>Je.id)}function $e(w,B,I){t.addPart({id:w.id,shape:"hull",poly:w.poly,h:v_(w.poly),p:B,q:I,mass:w.mass},{}),t.release(w.id),n.partKind.set(w.id,w.kind),n.partSm.set(w.id,w.sm)}function st(w,B,I,K,$){let ce=0;for(const xe of B){for(;Ye()+1>r&&et(""););if(Ye()+1>r)break;const Z=yi(xe),Ee=Z.center,Ve=`${$}#${++n.splitN}`,Re={id:Ve,root:$,prefab:w,mat:"glass",kind:"shard",poly:Fl(xe,Ee),born:n.t,mass:.06,sm:.05,mate:null};$e(Re,tn(I,Ee),I.q),n.pieces.set(Ve,Re);const We=Bt(I.q,Ee),ke=en(We)||1;t.velocity(Ve,[0,1,2].map(ze=>K[ze]*.25+We[ze]/ke*.7+(ze===1?.5:0))),ce++}return ce}const gt=(w,B)=>(t.has(w)||s.has("keepgone"))&&w!==n.held&&!g(w).length&&n.t-n.pieces.get(w).born>=B&&t.pose(w).sleep&&t.restsOnStatic(w);function et(w,B=0){for(const I of[...n.pieces.values()].sort((K,$)=>K.born-$.born))if(I.id!==w&&gt(I.id,B))return Pt(I.id),!0;return!1}function Pt(w){const B=n.pieces.get(w),I=t.pose(w);t.freeze(w),n.pieces.delete(w),n.partKind.delete(w),n.partSm.delete(w);for(const K of n.pieces.values())K.mate&&K.mate.id===w&&(K.mate=null);n.merged.push({id:w,root:B.root,mat:B.mat,poly:B.poly,p:I.p,q:I.q,prefab:B.prefab,kind:B.kind,mass:B.mass,sm:B.sm}),l(w,I),i("merged",{id:w,pieces:n.pieces.size,merged:n.merged.length})}function Mt(w){const B=n.merged.findIndex($=>$.id===w);if(B<0||s.has("nothaw"))return!1;for(;Ye()+Ue(n.merged[B].poly)>r&&et(w););const I=n.merged.splice(B,1)[0];t.thaw(w);const K={id:w,root:I.root,prefab:I.prefab||"",mat:I.mat,kind:I.kind||"crate",poly:I.poly,born:n.t,mass:I.mass||Math.max(.1,yi(I.poly).volume*300),sm:I.sm??.3,mate:null};return $e(K,I.p,I.q),n.pieces.set(w,K),i("thawed",{id:w}),!0}let At=0;function _t(){if(!(n.t<At)){if(At=n.t+1,!s.has("keepgone"))for(const w of[...n.pieces.keys()])t.has(w)||z(w);Ye()>r*.75&&et("",It.calm)}}function Ht(w,B,I,K,$){if(w.cells||I.cells){let Z={gap:9,at:$};for(const Ee of Yn(w))for(const Ve of Yn(I)){const Re=Ht(Ee,B,Ve,K,$);(Re.gap<Z.gap-1e-4||Re.gap<It.weldGap&&en(Ut(Re.at,$))<en(Ut(Z.at,$)))&&(Z=Re)}return Z}let ce=$,xe=$;for(let Z=0;Z<24;Z++){xe=tn(K,kl(I,gn(K,ce)));const Ee=tn(B,kl(w,gn(B,xe))),Ve=en(Ut(Ee,ce));if(ce=Ee,Z&&Ve<1e-5)break}return{gap:en(Ut(ce,xe)),at:vi(ns(ce,xe),.5)}}const He=[0,0,0,1],qe=new Map,ot=w=>(qe.has(w.id)||qe.set(w.id,{poly:Lu([(w.x1-w.x0)/2,(w.y1-w.y0)/2,(w.z1-w.z0)/2]),s:{p:[(w.x0+w.x1)/2,(w.y0+w.y1)/2,(w.z0+w.z1)/2],q:He}}),qe.get(w.id)),ut=w=>w.kind!=="glass"&&w.kind!=="door"&&w.kind!=="note",ne=w=>w[1]<.06&&e.hatches.some(B=>w[0]>B.x0-.05&&w[0]<B.x1+.05&&w[2]>B.z0-.05&&w[2]<B.z1+.05),pt=(w,B)=>s.has("weldall")?"":w.kind==="glass"?"окно":w.kind==="door"?"дверь":w.kind==="floor"&&ne(B)?"люк":"",at=(w,B,I)=>w.x0>B.x1+I||B.x0>w.x1+I||w.y0>B.y1+I||B.y0>w.y1+I||w.z0>B.z1+I||B.z0>w.z1+I;function J(w,B){const I=[],K=d(w),$=t.pose(w),ce=t.aabb(w),xe=It.weldGap,Z=(Ee,Ve,Re,We=null)=>{const ke=Ht(K,$,Ve,Re,B);ke.gap<=xe&&I.push({with:Ee,at:ke.at,gap:ke.gap,d:en(Ut(ke.at,B)),box:We,no:We?pt(We,ke.at):""})};for(const Ee of t.bodies())Ee!==w&&!at(ce,t.aabb(Ee),xe)&&Z(Ee,d(Ee),t.pose(Ee));for(const Ee of e.statics)if(Ee.kind!=="note"&&!(Ee.kind==="glass"&&(n.windows.get(Ee.id)||{}).broken)&&!at(ce,Ee,xe)){const Ve=ot(Ee);Z("world",Ve.poly,Ve.s,Ee)}for(const Ee of n.merged)at(ce,X(Ee),xe)||Z("world",Ee.poly,Ee);return I.sort((Ee,Ve)=>Ee.d-Ve.d)}const X=w=>{if(!w.bb){const B={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const I of w.poly.faces)for(const K of I.v){const $=tn(w,K);B.x0=Math.min(B.x0,$[0]),B.x1=Math.max(B.x1,$[0]),B.y0=Math.min(B.y0,$[1]),B.y1=Math.max(B.y1,$[1]),B.z0=Math.min(B.z0,$[2]),B.z1=Math.max(B.z1,$[2])}w.bb=B}return w.bb},me=w=>f&&t.has(w)&&n.partKind.get(w)!=="shard"&&(!s.has("weldkind")||Hl.has(n.partKind.get(w))),ye=(w,B)=>[w,B].sort().join("|"),be=(w,B,I)=>[...n.joints.values()].find(K=>ye(K.a,K.b)===ye(w,B)&&(B!=="world"||Math.min(...M(K).concat([v(K)]).map($=>en(Ut($,I))))<.15))||null,F=w=>L(w&&w.id||n.held||"","weld",()=>P(w),B=>({why:B}));function P(w){if(s.has("weldnone"))return{why:"не варится"};if(n.held&&!n.drag&&f&&t.has(n.held)){const Z=t.pose(n.held).p,Ee=n.ray,Ve=Ee?Math.max(0,mt(Ut(Z,Ee.o),Ee.d)):0,Re=Ee?ns(Ee.o,vi(Ee.d,Ve)):Z,We=it=>Ee?en(Ut(it.at,ns(Ee.o,vi(Ee.d,Math.max(0,mt(Ut(it.at,Ee.o),Ee.d)))))):it.d,ke=J(n.held,Re).filter(it=>!n.carry.has(it.with)).sort((it,Dt)=>We(it)-We(Dt)),ze=ke.filter(it=>!it.no);if(!ke.length)return{why:"прижми"};if(!ze.length)return{why:ke[0].no};const rt=ze[0];return{id:n.held,with:rt.with,at:rt.at,box:rt.box,why:""}}if(!w)return{why:""};if((w.kind==="bolt"||w.kind==="plate")&&w.box&&!w.seated&&(w={...w,kind:"static"}),w.kind==="bolt"||w.kind==="cable"||w.kind==="plate"&&!w.seated)return{why:"не тот режим"};if(w.kind==="hatch")return{why:"люк"};if(!f||w.kind==="note"||w.kind==="plate")return{why:"не варится"};let B=w.kind==="part"?w.id:null,I=null;if(w.kind==="static"){if(w.box&&!ut(w.box))return{why:w.box.kind==="glass"?"окно":w.box.kind==="door"?"дверь":"не варится"};for(const Z of t.bodies()){const Ee=t.aabb(Z);if(at(Ee,{x0:w.at[0],x1:w.at[0],y0:w.at[1],y1:w.at[1],z0:w.at[2],z1:w.at[2]},It.wallReach))continue;const Ve=J(Z,w.at).filter(Re=>Re.with==="world"&&Re.d<It.wallReach);Ve.length&&(!I||Ve[0].d<I[0].d)&&(I=Ve,B=Z)}if(!B)return{why:"нет касания"}}else I=J(B,w.at);if(!me(B))return{why:"не варится"};if(s.has("weldthin")&&(I=I.filter(Z=>Z.d<.04)),!I.length)return{why:"нет касания"};const K=I.filter(Z=>Z.d<=(Z.with==="world"?It.wallReach:It.weldReach)),$=K.filter(Z=>!Z.no);if(!$.length&&(K.length||I.length&&I.every(Z=>Z.no)))return{why:(K[0]||I[0]).no};if(I=I.filter(Z=>!Z.no),!$.length)return{why:I.length&&I.some(Z=>Z.with!=="world")||I.length&&I[0].d<.6?"далеко от стыка":"нет касания"};const ce=$.filter(Z=>!be(B,Z.with,Z.at)),xe=ce.find(Z=>Z.with!=="world"&&me(Z.with))||ce[0];if(!xe){const Z=be(B,$[0].with,$[0].at);return{id:B,with:$[0].with,done:!0,why:m(Z)==="seam"?"сварено":"держится"}}return{id:B,with:xe.with,at:xe.at,box:xe.box,why:""}}function ee(w,B){const I=F(w);if(I.why)return I;const K=ye(I.id,I.with);let $=n.weld;(!$||$.key!==K||n.t-$.seen>It.grace)&&($=n.weld={key:K,a:I.id,b:I.with,prog:0,path:[]}),$.seen=n.t,$.prog+=B/It.weld,$.at=I.at;const ce=t.pose($.a),xe=gn(ce,w.kind==="part"&&w.id===$.a?w.at:I.at);if((!$.path.length||en(Ut(xe,$.path[$.path.length-1]))>.012)&&$.path.length<32&&$.path.push(xe),$.prog<1)return{prog:$.prog,with:I.with};n.weld=null,o($.a,$.b);const Z=`weld:${++n.weldN}`,Ee=t.pose($.a),Ve={id:Z,prefab:"",a:$.a,b:$.b,at:$.at,la:gn(Ee,$.at),strength:.9,kind:"seam"};return n.joints.set(Z,Ve),n.beads.set(Z,{a:$.a,pts:$.path}),s.has("weldfake")||t.joint(Z,Ve.a,Ve.b,Ve.at,!1),i("weld",{id:Z,a:Ve.a,b:Ve.b}),O("сварка",Ve.a,{pts:$.path.length,out:"шов с "+(Ve.b==="world"?"миром":Ve.b)}),{prog:1,with:I.with,id:Z}}function we(w){const B=new Set([w]),I=[w],K={ids:[],mass:0,world:0,bolts:0,seams:0,piece:!1,js:new Set};for(;I.length;){const $=I.pop();K.ids.push($),K.mass+=t.mass($)||0,K.piece=K.piece||n.pieces.has($);for(const ce of g($)){K.js.add(ce);for(const xe of[ce.a,ce.b])xe!=="world"&&!B.has(xe)&&(B.add(xe),I.push(xe))}}for(const $ of K.js)$.b==="world"&&K.world++,m($)==="seam"?K.seams++:K.bolts++;return K}function Te(w){const B=n.pieces.get(w),I=B&&B.mate;if(!I||!t.has(I.id)||g(w).length)return null;const K=t.pose(I.id),$=t.pose(w),ce=tn(K,I.p),xe=li(K.q,I.q);return en(Ut(ce,$.p))>It.snap||Math.min(...B.poly.faces.flatMap(Ee=>Ee.v.map(Ve=>tn({p:ce,q:xe},Ve)[1])))<-.03?null:{p:ce,q:xe}}const Be=()=>({split:n.split.slice(),splitN:n.splitN,weldN:n.weldN,pieces:[...n.pieces.values()].map(w=>({id:w.id,root:w.root,prefab:w.prefab,mat:w.mat,kind:w.kind,mass:ii(w.mass),sm:ii(w.sm),mate:w.mate,poly:Gl(w.poly)})),merged:n.merged.map(w=>({id:w.id,root:w.root,mat:w.mat,prefab:w.prefab,kind:w.kind,mass:ii(w.mass||0),sm:ii(w.sm||.3),p:w.p.map(ii),q:w.q.map(ii),poly:Gl(w.poly)})),joints:[...n.joints.values()].filter(w=>w.id.startsWith("weld:")||w.id.startsWith("mount:")||n.pieces.has(w.a)||n.pieces.has(w.b)).map(w=>({id:w.id,prefab:w.prefab,a:w.a,b:w.b,la:w.la.map(ii),strength:w.strength,kind:w.kind})),beads:[...n.beads].map(([w,B])=>[w,B.a,B.pts.map(I=>I.map(ii))])});function Pe(w){if(w){for(const B of w.joints)n.joints.has(B.id)&&(t.unjoint(B.id),n.joints.delete(B.id));for(const B of w.split){for(const I of g(B))t.unjoint(I.id),n.joints.delete(I.id);t.has(B)&&t.remove(B),n.partKind.delete(B),n.partSm.delete(B)}n.split=w.split.slice(),n.splitN=w.splitN,n.weldN=w.weldN;for(const B of w.pieces){const I={...B,poly:Vl(B.poly),born:0};$e(I,[0,5,0],[0,0,0,1]),n.pieces.set(I.id,I)}for(const B of w.merged){const I={...B,poly:Vl(B.poly)};t.addFrozen(I),n.merged.push(I)}}}function re(w){if(w){for(const B of w.joints){if(!t.has(B.a)||B.b!=="world"&&!t.has(B.b))continue;const I=tn(t.pose(B.a),B.la);n.joints.set(B.id,{...B,at:I}),t.joint(B.id,B.a,B.b,I,m(B)!=="seam")}for(const[B,I,K]of w.beads)n.joints.has(B)&&n.beads.set(B,{a:I,pts:K})}}return{can:f,cap:r,load:Ye,costOf:Ue,forget:z,note:O,polyOf:d,pieceOf:p,canSplit:u,canWeld:me,worldAt:v,jointsOf:g,jointKind:m,spots:M,nearJoint:A,stroke:te,finish:Ce,preview:ae,plan:j,addShards:st,refreshStatics:()=>qe.clear(),idle:Me,splitPart:ge,cutContour:Ne,cellCount:Ge,holeAt:(w,B,I,K)=>Ne(w,Bo(B,I),K,K.map(()=>!0),"loop"),merge:Pt,mergeOldest:et,thaw:Mt,calm:_t,weld:ee,weldInfo:F,assembly:we,snapPose:Te,snapshot:Be,restoreBodies:Pe,restoreJoints:re}}const V_=[.105,.15,.006],W_=.005,X_={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]};function ku(n,e=[0,1,0]){const t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2];let i=[e[0]-n[0]*t,e[1]-n[1]*t,e[2]-n[2]*t];const s=Math.hypot(...i)||1;i=i.map(o=>o/s);const a=[[i[1]*n[2]-i[2]*n[1],i[2]*n[0]-i[0]*n[2],i[0]*n[1]-i[1]*n[0]],i,n],l=a[0][0]+a[1][1]+a[2][2];let c;if(l>0){const o=Math.sqrt(l+1)*2;c=[(a[1][2]-a[2][1])/o,(a[2][0]-a[0][2])/o,(a[0][1]-a[1][0])/o,o/4]}else if(a[0][0]>a[1][1]&&a[0][0]>a[2][2]){const o=Math.sqrt(1+a[0][0]-a[1][1]-a[2][2])*2;c=[o/4,(a[1][0]+a[0][1])/o,(a[2][0]+a[0][2])/o,(a[1][2]-a[2][1])/o]}else if(a[1][1]>a[2][2]){const o=Math.sqrt(1+a[1][1]-a[0][0]-a[2][2])*2;c=[(a[1][0]+a[0][1])/o,o/4,(a[2][1]+a[1][2])/o,(a[2][0]-a[0][2])/o]}else{const o=Math.sqrt(1+a[2][2]-a[0][0]-a[1][1])*2;c=[(a[2][0]+a[0][2])/o,(a[2][1]+a[1][2])/o,o/4,(a[0][1]-a[1][0])/o]}return c}function q_({S:n,C:e,phys:t,ev:i,mut:s}){n.notes=new Map,n.noteHeld=null;for(const f of e.statics)if(f.kind==="note"){const h=X_[xs[e.prefabOf[f.prefab].wall]],d=[(f.x0+f.x1)/2,(f.y0+f.y1)/2,(f.z0+f.z1)/2];n.notes.set(f.prefab,{id:f.prefab,on:"world",p:[d[0]+h[0]*.009,d[1],d[2]+h[2]*.009],q:ku(h)})}function r(f){const h=n.notes.get(f);if(!h||n.noteHeld===f)return null;if(h.on==="world")return{p:h.p,q:h.q};const d=t.pose(h.on);return d?{p:tn(d,h.p),q:li(d.q,h.q)}:null}function a(f){return!n.notes.has(f)||n.noteHeld?!1:(n.noteHeld=f,i("note_take",{id:f}),!0)}function l(f,h){const d=n.noteHeld;if(!d||!f||!f.at||!f.n||s.has("noteloose"))return!1;const p=Math.abs(f.n[1])>.8?[h[0],0,h[2]]:[0,1,0],u=[0,1,2].map(M=>f.at[M]+f.n[M]*W_),v=ku(f.n,p),g=f.kind==="part"?f.id:null,m=g&&t.pose(g);return n.notes.set(d,m?{id:d,on:g,p:gn(m,u),q:li(wi(m.q),v)}:{id:d,on:"world",p:u,q:v}),n.noteHeld=null,i("note_stick",{id:d,on:g||f.kind+":"+f.id}),!0}function c(f,h,d){for(const p of n.notes.values())if(p.on===f){const u=tn(d,p.p),v=li(d.q,p.q),g=h(p.p),m=t.pose(g.id);Object.assign(p,{on:g.id,p:gn(m,u),q:li(wi(m.q),v)})}}function o(f,h){for(const d of n.notes.values())d.on===f&&Object.assign(d,{on:"world",p:tn(h,d.p),q:li(h.q,d.q)})}return{pose:r,take:a,stick:l,split:c,toFixed:o,ids:()=>[...n.notes.keys()],snapshot:()=>[...n.notes.values()].map(f=>({id:f.id,on:f.on,p:f.p.slice(),q:f.q.slice()})),restore(f){for(const h of f||[])n.notes.set(h.id,{...h})}}}const Sr={crateL:1.9,pallet:1.7,crate:.65,tank:.25,leg:.1,top:.6,leaf:.3,plate:.15,debris:.1,plank:.45,sheet:.4,side:.45,door:1.5,monitor:.35,pad:.1,tube:.2,tray:.2,jbox:.25,shard:.05},Nt={reach:2.3,cutRange:2.6,blast:14,cover:.15,pull:40,eject:.45,legKick:1.6,pullMin:3,hatchBurn:.7,light:.3,push:2.4,cableCut:.6,doorTime:.6,cabTime:.45,cabAngle:1.85,body:80,seam:320,arm:.5,impact:5,life:.05,strain:.75,lift:18,drag:1.5,dragForce:700,dragFar:2.4,aimCone:.026},$_={safe:2.6,perM:22,stun:.35,stunMax:2.5,regen:12,wait:5},Y_=.05,Ou=Math.PI/2,qs=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Bu=n=>[0,Math.sin(n/2),0,Math.cos(n/2)];function Hu(n,e,t,i,s){const r=[-i[0],-i[1],-i[2],i[3]],a=Bt(r,[n[0]-t[0],n[1]-t[1],n[2]-t[2]]),l=Bt(r,e);let c=0,o=1e9;for(let f=0;f<3;f++){if(Math.abs(l[f])<1e-9){if(a[f]<-s[f]||a[f]>s[f])return null;continue}let h=(-s[f]-a[f])/l[f],d=(s[f]-a[f])/l[f];if(h>d&&([h,d]=[d,h]),c=Math.max(c,h),o=Math.min(o,d),c>o)return null}return c>1e-4?c:null}function Gu(n,e){const t=[],i=(f,h,d,p,u,v)=>{h-f>1e-4&&p-d>1e-4&&v-u>1e-4&&t.push({...n,x0:f,x1:h,y0:d,y1:p,z0:u,z1:v})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}const Va=(n,e,t,i)=>{const s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],r=s[0]*e[0]+s[1]*e[1]+s[2]*e[2],a=s[0]**2+s[1]**2+s[2]**2-i*i;if(a>0&&r>0)return null;const l=r*r-a;if(l<0)return null;const c=-r-Math.sqrt(l);return c>0?c:.001};function K_(n,e,t,{log:i=()=>{},mut:s=new Set,pieces:r=0,seam:a=0,fall:l=null,pieceScale:c=1}={}){const o={t:0,joints:new Map,cutProg:new Map,held:null,heldAt:0,opens:new Map,doors:new Map,windows:new Map,tanks:new Map,cablesCut:new Set,breakers:new Map,p:1,kicks:[],removed:[],burned:[],carry:new Set,drag:!1,slide:new Map,anchored:new Set,sparks:[],strain:null,hp:100,hurtT:9,stun:0,peak:null,exit:!1,leaf:new Map,hatchOpen:new Map,plates:new Map,events:[],evN:0,deaths:0,flash:0,ejected:[],partKind:new Map,partSm:new Map},f=(x,E={})=>{const _={t:+o.t.toFixed(2),kind:x,...E};return o.events.push(_),o.evN++,o.events.length>400&&o.events.shift(),i(_),_};if(t.kind==="rapier"&&!n.doorBodies){n.doorBodies=!0;for(const x of n.doors)if(x.kind==="slide"){const E=x.box,_=[(E.x1-E.x0)/2,(E.y1-E.y0)/2,(E.z1-E.z0)/2].map((D,W)=>D-(W===1?.006:.004)),C=[(E.x0+E.x1)/2,(E.y0+E.y1)/2,(E.z0+E.z1)/2];n.parts.push({id:E.id,prefab:x.id,kind:"door",shape:"box",h:_,p:C,yaw:0,mass:40,free:!1,mat:"steelDark"});for(const[D,W]of[-1,1].entries())n.joints.push({id:`${x.id}.rail${D}`,prefab:x.id,a:E.id,b:"world",at:x.along==="z"?[C[0],E.y1-.06,C[2]+W*(_[2]-.08)]:[C[0]+W*(_[0]-.08),E.y1-.06,C[2]],strength:1.2,kind:"rail"})}n.statics=n.statics.filter(x=>!(x.kind==="door"&&n.doors.some(E=>E.id===x.door&&E.kind==="slide"))),n.screenBoxes=n.statics.filter(x=>x.kind==="screen").map(x=>({...x,side:(n.prefabOf[x.prefab]||{}).wall}));for(const x of n.screenBoxes){const E=[(x.x1-x.x0)/2,(x.y1-x.y0)/2,(x.z1-x.z0)/2],_=[(x.x0+x.x1)/2,(x.y0+x.y1)/2,(x.z0+x.z1)/2],C=x.side==="W"||x.side==="E",D=C?2:0,W=x.side==="W"||x.side==="S"?-1:1;n.parts.push({id:x.id,prefab:x.prefab,kind:"monitor",shape:"box",h:E,p:_,yaw:0,mass:_s.mass,free:!1,mat:"steelDark",side:x.side});for(const[N,[k,oe]]of[[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const Y=_.slice();Y[D]+=k*(E[D]-.05),Y[1]+=oe*(E[1]-.05),Y[C?0:2]-=W*E[C?0:2],n.joints.push({id:`${x.id}.mt${N}`,prefab:x.prefab,a:x.id,b:"world",at:Y,strength:_s.strength,kind:"mount"})}n.joints.push({id:`${x.id}.hook`,prefab:x.prefab,a:x.id,b:"world",at:_.slice(),strength:.5,kind:"hook"})}n.statics=n.statics.filter(x=>x.kind!=="screen"),n.base=n.statics.slice()}const h=t.kind==="rapier"?I_(n):[],d=new Map(h.map(x=>[x.id,x]));n.tiles=h,n.openNiches=[];for(const x of n.statics)x.kind!=="note"&&t.addStatic(x);for(const x of n.parts)t.addPart(x,{fixed:!x.free}),o.partKind.set(x.id,x.kind),o.partSm.set(x.id,Sr[x.kind]??.3);for(const x of n.joints)t.joint(x.id,x.a,x.b,x.at),o.joints.set(x.id,{...x,la:t.has(x.a)?gn(t.pose(x.a),x.at):null});const p=q_({S:o,C:n,phys:t,ev:f,mut:s}),u=G_({S:o,C:n,phys:t,ev:f,mut:s,cap:r||Math.round((e.budget&&e.budget.pieces||It.cap)*c),onSplit:(x,E,_,C)=>{p.split(x,E,_),o.plates.has(x)&&o.plates.delete(x),g(x,C),M(x,C)},onMerge:(x,E)=>p.toFixed(x,E),onBorn:x=>v.eject([x],"рождение"),onWeld:(x,E)=>{o.held&&(o.carry.has(x)||o.carry.has(E))&&ct()}}),v=P_({S:o,C:n,phys:t,mut:s,ev:f});for(const x of n.parts)x.hinge&&o.leaf.set(x.id,{cab:x.prefab,hinge:x.hinge,p:x.p.slice(),q:[0,0,0,1],h:x.h});function g(x,E){const _=o.leaf.get(x);if(!_)return;o.leaf.delete(x);const C=T(_.hinge,(o.opens.get(_.cab)||{}).open||0),D=wi(C);for(const W of E){const N=t.pose(W),k=Bt(D,[0,1,2].map(oe=>N.p[oe]-_.hinge.at[oe]));o.leaf.set(W,{cab:_.cab,hinge:_.hinge,p:k.map((oe,Y)=>oe+_.hinge.at[Y]),q:li(D,N.q),h:t.half(W)})}}for(const x of n.doors){const E=n.parts.find(_=>_.prefab===x.id&&_.kind==="door");E&&o.slide.set(E.id,{door:x.id,along:x.along,len:x.along==="z"?x.box.z1-x.box.z0:x.box.x1-x.box.x0,p:E.p.slice(),q:[0,0,0,1]})}const m=(x,E)=>{const _=E*(x.len-.1);return[x.p[0]+(x.along==="x"?_:0),x.p[1],x.p[2]+(x.along==="z"?_:0)]};function M(x,E){const _=o.slide.get(x);if(!_)return;o.slide.delete(x);const C=o.doors.get(_.door),D=C.open*(_.len-.1);C.cut=!0;for(const W of E){const N=t.pose(W);o.slide.set(W,{..._,p:[N.p[0]-(_.along==="x"?D:0),N.p[1],N.p[2]-(_.along==="z"?D:0)],q:N.q.slice()})}}const A=x=>o.slide.has(x)&&u.jointsOf(x).some(E=>E.kind==="rail"),y=x=>x?x.kind==="static"&&o.doors.has(x.id)?x.id:x.kind==="part"&&A(x.id)?o.slide.get(x.id).door:"":"",T=(x,E)=>Bu(E*Nt.cabAngle*(x.side===0?-1:1)*x.sg*(x.along==="x"?1:-1)),R=x=>o.leaf.has(x)&&u.jointsOf(x).some(E=>E.kind==="hinge"),b=x=>u.jointsOf(x).some(E=>E.kind!=="hinge"),L=x=>{const E=o.leaf.get(x);if(E)return R(x)?E.cab:"";const _=(n.parts.find(C=>C.id===x)||o.pieces.get(x)||{}).prefab;return o.opens.has(_)&&u.jointsOf(x).some(C=>C.kind==="dowel")?_:""};for(const x of n.opens)o.opens.set(x.id,{...x,open:0,want:0});for(const x of n.doors)o.doors.set(x.id,{...x,open:0,want:0});for(const x of n.windows)o.windows.set(x.id,{...x,hp:x.strength,broken:!1});for(const x of n.parts)x.tank&&o.tanks.set(x.id,{id:x.id,...x.tank,heat:0,gone:!1});for(const[x,E]of Object.entries(n.nodes))E.kind==="breaker"&&o.breakers.set(x,E.on!==!1);const O=new Set(e.trap?r_(e.trap,n.hatches).danger:[]),z=T_({panels:[...n.panels,...h]}),V=new Map([...n.panels,...h].map(x=>[x.id,x])),H=(x,E)=>x.tile?ko(x,E):Nl(x,E),Q=x=>x.tile?jo(x):ia(x),G=N_({S:o,C:n,room:e,phys:t,ev:f,mut:s,cutter:u});o.openTiles=[],o.filled=new Set,o.hulls=new Map;function j(){if(t.kind!=="rapier")return;const x=[...o.openTiles.map(N=>jo(d.get(N))),...[...o.hulls.values()].map(N=>N.through)],E=N=>["floor","ceil","wall"].includes(N.kind)?x.reduce((k,oe)=>k.flatMap(Y=>Gu(Y,oe)),[N]):[N],_=n.base.flatMap(N=>{const k=E(N);return k.length===1&&k[0]===N?[N]:k.map((oe,Y)=>({...oe,id:`${N.id}~${Y}`,of:N.id}))}),C=N=>`${N.id}:${N.x0},${N.x1},${N.y0},${N.y1},${N.z0},${N.z1}`,D=new Map(n.statics.map(N=>[N.id,C(N)])),W=new Map(_.map(N=>[N.id,C(N)]));for(const[N,k]of D)W.get(N)!==k&&n.statics.find(oe=>oe.id===N).kind!=="note"&&t.removeStatic(N);for(const N of _)D.get(N.id)!==W.get(N.id)&&N.kind!=="note"&&t.addStatic(N);n.statics=_,n.openNiches=x,we.key=null,v.refresh(),u.refreshStatics(),o.carveN=(o.carveN||0)+1}function de(x){const E=d.get(x);!E||E.hull||(o.openTiles.includes(x)||o.openTiles.push(x),o.filled.has(x)||(o.filled.add(x),Ce(E)),j())}function te(x){const E=o.openTiles.indexOf(x);E>=0&&(o.openTiles.splice(E,1),j())}function Ce(x){const E=x.side==="F"&&n.cables.some(_=>_.pts.some((C,D)=>D&&!(Math.max(C[0],_.pts[D-1][0])<x.u0||Math.min(C[0],_.pts[D-1][0])>x.u1||Math.max(C[2],_.pts[D-1][2])<x.v0||Math.min(C[2],_.pts[D-1][2])>x.v1)));if(!s.has("nofill"))for(const{part:_,clips:C}of D_(x,E))n.parts.push(_),t.addPart(_,{fixed:!0}),o.partKind.set(_.id,_.kind),o.partSm.set(_.id,Sr[_.kind]??.2),C.forEach((D,W)=>{const N={id:`${_.id}.c${W}`,prefab:x.id,a:_.id,b:"world",at:D,strength:.35,kind:"clip"};N.la=gn(t.pose(_.id),D),n.joints.push(N),o.joints.set(N.id,N),t.joint(N.id,N.a,"world",D)})}function ae(x){const E=d.get(x);if(!E||o.hulls.has(x))return;z.take(x);const _=E.tileOf,C=Ms(E,-.4,.02),D={...C},W=Zs(E);o.hulls.set(x,{id:x,through:D});const N=E.side==="W"||E.side==="E"?"x":"z",k=Ms(E,-.06,-.02);o.windows.set(x,{id:x,side:E.side,a0:E.u0,a1:E.u1,y0:E.v0,y1:E.v1,strength:9,hp:0,broken:!0,hull:!0,at:[E.x,(E.v0+E.v1)/2,E.z],box:k}),j();const oe="plate:"+x,Y=Oo({...E}),Se=[E.x-W[0]*.3,E.y,E.z-W[2]*.3];t.addPart({id:oe,kind:"plate",shape:"box",h:Y,p:Se,q:[0,0,0,1],mass:8},{}),o.partKind.set(oe,"plate"),o.partSm.set(oe,Sr.plate),o.plates.set(oe,x),t.release(oe),t.velocity(oe,W.map(Le=>-Le*6)),o.flash=Math.max(o.flash,.25),f("hull_off",{id:x,face:N,tile:_})}function Me(x){const E=x.side==="W"||x.side==="E"?2:0,_=E===2?0:2,C={W:0,E:n.size[0],S:0,N:n.size[2]}[x.side],D=x.side==="W"||x.side==="S"?1:-1,W=6;let N=0;const k=t.bodies().filter(oe=>o.anchored.has(oe)&&u.jointsOf(oe).some(Y=>u.jointKind(Y)==="seam")).map(oe=>({s:t.pose(oe),P:u.polyOf(oe),bb:t.aabb(oe)}));for(let oe=0;oe<W;oe++)for(let Y=0;Y<W;Y++){const Se=x.a0+(x.a1-x.a0)*(oe+.5)/W,Le=x.y0+(x.y1-x.y0)*(Y+.5)/W,Oe=[0,Le,0];Oe[E]=Se,Oe[_]=C+D*.6;const S=[0,0,0];S[_]=-D,k.some(U=>Rr(gn(U.s,Oe),Bt(wi(U.s.q),S),U.P,1.1))&&N++}return N/(W*W)}let ge=0;function De(){if(!(o.t<ge)){ge=o.t+.25;for(const x of o.windows.values())if(x.broken){const E=s.has("noseal")?0:Me(x);x.cover=E;const _=E>=.9;_!==!!x.sealed&&(x.sealed=_,f(_?"sealed":"unsealed",{id:x.id,cover:+E.toFixed(2)}))}}}const Xe=(x,E)=>{const _=t.half(x),C=_.map(N=>2*N).sort((N,k)=>k-N),D=Math.max(E.a1-E.a0,E.y1-E.y0),W=Math.min(E.a1-E.a0,E.y1-E.y0);return C[1]<D&&C[2]<W&&!(C[1]>W&&C[0]>D)},_e=n.size[0]*n.size[1]*n.size[2];function Ne(){const x=new Map;for(const[C,D]of n.edges)o.cablesCut.has(C)||o.cablesCut.has(D)||(x.set(C,[...x.get(C)||[],D]),x.set(D,[...x.get(D)||[],C]));const E=new Set,_=[...o.breakers].filter(([,C])=>C).map(([C])=>C);for(;_.length;){const C=_.shift();if(!E.has(C)){E.add(C);for(const D of x.get(C)||[])!E.has(D)&&!o.breakers.has(D)&&_.push(D)}}return E}let Fe=Ne();const Ge=new Set(n.edges.flat()),Ue=x=>!Ge.has(x)||Fe.has(x),Ye=()=>{const x=Fe;Fe=Ne();for(const E of Ge)x.has(E)!==Fe.has(E)&&!o.breakers.has(E)&&f(Fe.has(E)?"power_on":"power_off",{id:E})},dt=x=>[...o.joints.values()].some(E=>E.a===x||E.b===x);function $e(x,E="резак"){const _=o.joints.get(x);if(!_)return!1;o.joints.delete(x),o.beads.delete(x),t.unjoint(x),f("joint_cut",{id:x,prefab:_.prefab,why:E});const C=D=>[...o.joints.values()].filter(W=>W.a===D||W.b===D).length;for(const D of[_.a,_.b]){if(D==="world"||!t.has(D))continue;const W=o.partKind.get(D),N=W==="top"?3:1;if(C(D)<N&&!(t.kind==="rapier"&&u.assembly(D).world)){t.release(D);const k=t.pose(D),oe=t.mass(D)||1;if(k&&W==="leg"&&_.kind==="weld"){const Y=n.parts.find(q=>q.id===_.a)||{},Se=Y.p||k.p,Le=k.p[0]-Se[0],Oe=k.p[2]-Se[2],S=Math.hypot(Le,Oe)||1,U=t.half(D)[1];o.kicks.push({id:D,v:[Le/S*oe*Nt.legKick,0,Oe/S*oe*Nt.legKick],at:[k.p[0],k.p[1]-U*.9,k.p[2]]})}k&&W==="leaf"&&o.kicks.push({id:D,v:[(Math.random()-.5)*oe*.4,0,(Math.random()-.5)*oe*.4],at:k.p}),f("part_free",{id:D})}}return!0}let st="";function gt(x=!1){if(t.kind!=="rapier")return;const E=`${o.joints.size}:${o.weldN}:${o.splitN}:${o.removed.length}:${o.held}`;if(E===st&&!x)return;st=E;for(const D of[...o.joints.values()])(!t.has(D.a)||D.b!=="world"&&!t.has(D.b))&&(o.joints.delete(D.id),o.beads.delete(D.id));const _=new Set,C=new Set;for(const D of o.joints.values())if(!_.has(D.a)){const W=u.assembly(D.a);for(const N of W.ids)_.add(N),W.world&&!o.carry.has(N)&&C.add(N)}for(const D of C)t.anchor(D,!0);for(const D of o.anchored)!C.has(D)&&t.has(D)&&t.anchor(D,!1);o.anchored=C}function et(x){if(!x||!x.ground)return null;let E=null,_=.05;for(const C of o.extra||[])C.id&&t.has(C.id)&&x.x>C.x0-.23&&x.x<C.x1+.23&&x.z>C.z0-.23&&x.z<C.z1+.23&&Math.abs(C.y1-x.y)<_&&(_=Math.abs(C.y1-x.y),E=C.id);return E}function Pt(x){const E=t.aabb(x),_=[];if(E)for(const C of t.bodies()){if(C===x)continue;const D=t.aabb(C);D&&Math.abs(D.y1-E.y0)<.035&&E.x0<D.x1&&E.x1>D.x0&&E.z0<D.z1&&E.z1>D.z0&&_.push(C)}return _}function Mt(x,E=0){const _=new Map,C=(W,N,k)=>{_.has(W)||_.set(W,[]),_.get(W).push({m:N,at:k})},D=et(x);if(D){let W=Nt.body;for(const k of o.carry)o.drag||(W+=t.mass(k)||0);let N=D;for(let k=0;k<6&&N&&!o.anchored.has(N);k++)N=Pt(N)[0];N&&C(N,W*(1+E/Nt.impact),[x.x,x.y,x.z])}for(const W of t.bodies()){if(o.anchored.has(W)||o.carry.has(W))continue;let N=W;for(let k=0;k<6&&N&&!o.anchored.has(N);k++)N=Pt(N)[0];N&&C(N,t.mass(W)||0,t.pose(W).p)}return _}const At=a||e.budget&&e.budget.seam||Nt.seam;function _t(x,E=0){const _=Mt(x,E),C=[],D=new Set;for(const W of o.anchored){if(D.has(W))continue;const N=u.assembly(W);for(const Y of N.ids)D.add(Y);const k=[...N.js].filter(Y=>u.jointKind(Y)==="seam"),oe=[...N.js].filter(Y=>Y.b==="world").length;for(const Y of k){let Se=N.ids,Le=1;if(Y.b==="world")Le=1/oe;else{const q=ue=>{const ve=new Set([ue]),he=[ue];let Ae=!1;for(;he.length;){const se=he.pop();for(const fe of N.js)if(!(fe===Y||fe.a!==se&&fe.b!==se)){if(fe.b==="world"){Ae=!0;continue}for(const Ie of[fe.a,fe.b])ve.has(Ie)||(ve.add(Ie),he.push(Ie))}}return{ids:[...ve],w:Ae}},ie=q(Y.a),pe=q(Y.b);if(ie.w===pe.w)continue;Se=ie.w?pe.ids:ie.ids}const Oe=u.worldAt(Y);let S=0;const U=(q,ie)=>{S+=q*(1+Math.hypot(ie[0]-Oe[0],ie[2]-Oe[2])/Nt.arm)};for(const q of Se){U(t.mass(q)||0,t.pose(q).p);for(const ie of _.get(q)||[])U(ie.m,ie.at)}C.push({j:Y,at:Oe,load:S*Le,k:S*Le/At})}}return C}let Ht=0;function He(x,E=0){if(!o.beads.size){o.strain=null;return}if(!(o.t<Ht&&!E)){Ht=o.t+.2,o.strain=null;for(const _ of _t(x,E))_.k>1&&!s.has("strongseam")?(qe(_.at,34),$e(_.j.id,"перегруз"),f("seam_broke",{id:_.j.id,load:Math.round(_.load),cap:At,at:_.at.map(C=>+C.toFixed(2))}),o.flash=Math.max(o.flash,.12),gt(!0)):_.k>Nt.strain&&(qe(_.at,3),(!o.strain||_.k>o.strain.k)&&(o.strain={k:_.k,id:_.j.id,t:o.t}))}}const qe=(x,E)=>{o.sparks.push({at:x.slice(),n:E,t:o.t,seed:o.sparkN=(o.sparkN||0)+1}),o.sparks.length>6&&o.sparks.shift()},ot={...$_,...n.fall||{},...l||{}};function ut(x,E){if(!E||E.ground===void 0)return;if(o.stun=Math.max(0,o.stun-x),o.hurtT+=x,o.hurtT>ot.wait&&o.hp<100&&(o.hp=Math.min(100,o.hp+ot.regen*x)),!E.ground){o.peak=o.peak===null?E.y:Math.max(o.peak,E.y);return}if(o.peak===null)return;const _=o.peak-E.y,C=et(E);if(o.peak=null,_<.05)return;o.anchored.size&&He(E,Math.sqrt(28*_));const D=_-ot.safe;if(D<=0||s.has("nofall"))return;const W=Math.round(D*ot.perM);o.hp=Math.max(0,o.hp-W),o.hurtT=0,o.stun=Math.min(ot.stunMax,D*ot.stun+.3),o.hurt=1,f("fall",{h:+_.toFixed(2),dmg:W,hp:Math.round(o.hp),on:C||"пол"}),o.hp<=0&&(o.deaths++,o.hp=100,o.stun=0,o.held&&kt(),f("death",{cause:"fall",h:+_.toFixed(2)}),E.respawn&&E.respawn())}function ne(x){if(!o.held||s.has("rideheld"))return;const E=et(x);if(!E||o.anchored.has(E))return;const _=new Set([E]),C=[E];for(;C.length;){const D=C.pop();if(o.carry.has(D)){ct(),f("ride_off",{id:D});return}for(const W of Pt(D))!_.has(W)&&!o.anchored.has(W)&&(_.add(W),C.push(W))}}function pt(){if(o.drag)return{speed:.42,jump:.35};if(!o.held)return{speed:1,jump:1};let x=0;for(const E of o.carry)x+=t.mass(E)||0;return{speed:Math.max(.35,1-.45*(o.partSm.get(o.held)??.3)),jump:Math.max(.45,1-x/45)}}function at(x){if(!o.held||o.drag)return!1;o.turn=((o.turn??-1)+1)%3;const E=t.half(o.held),_=[0,1,2].sort((U,q)=>E[q]-E[U]),C=Math.abs(Math.sin(x.yaw))>Math.abs(Math.cos(x.yaw))?[-Math.sign(Math.sin(x.yaw)),0,0]:[0,0,-Math.sign(Math.cos(x.yaw))],D=[0,1,0],W=[C[1]*D[2]-C[2]*D[1],C[2]*D[0]-C[0]*D[2],C[0]*D[1]-C[1]*D[0]],N=o.turn===0?[C,W,D]:o.turn===1?[W,C,D]:[D,W,C],k=[];_.forEach((U,q)=>{k[U]=N[q]}),k[0][0]*(k[1][1]*k[2][2]-k[1][2]*k[2][1])-k[0][1]*(k[1][0]*k[2][2]-k[1][2]*k[2][0])+k[0][2]*(k[1][0]*k[2][1]-k[1][1]*k[2][0])<0&&(k[_[2]]=k[_[2]].map(U=>-U));const Y=(U,q)=>k[q][U],Se=Y(0,0)+Y(1,1)+Y(2,2);let Le;if(Se>0){const U=Math.sqrt(Se+1)*2;Le=[(Y(2,1)-Y(1,2))/U,(Y(0,2)-Y(2,0))/U,(Y(1,0)-Y(0,1))/U,U/4]}else if(Y(0,0)>Y(1,1)&&Y(0,0)>Y(2,2)){const U=Math.sqrt(1+Y(0,0)-Y(1,1)-Y(2,2))*2;Le=[U/4,(Y(0,1)+Y(1,0))/U,(Y(0,2)+Y(2,0))/U,(Y(2,1)-Y(1,2))/U]}else if(Y(1,1)>Y(2,2)){const U=Math.sqrt(1+Y(1,1)-Y(0,0)-Y(2,2))*2;Le=[(Y(0,1)+Y(1,0))/U,U/4,(Y(1,2)+Y(2,1))/U,(Y(0,2)-Y(2,0))/U]}else{const U=Math.sqrt(1+Y(2,2)-Y(0,0)-Y(1,1))*2;Le=[(Y(0,2)+Y(2,0))/U,(Y(1,2)+Y(2,1))/U,U/4,(Y(1,0)-Y(0,1))/U]}const Oe=t.pose(o.held),S=li(Le,wi(Oe.q));for(const U of o.carry){const q=t.pose(U),ie=Bt(S,[0,1,2].map(pe=>q.p[pe]-Oe.p[pe]));t.setPose(U,U===o.held?Oe.p:[0,1,2].map(pe=>Oe.p[pe]+ie[pe]),U===o.held?Le:li(S,q.q),!1),U===o.held&&t.moveKinematic(U,Oe.p,Le)}return f("turn",{id:o.held,mode:o.turn}),!0}const J=()=>n.statics.filter(x=>x.kind!=="glass"&&x.kind!=="note"&&!(x.kind==="door"&&(o.doors.get(x.door)||{}).open>.5));function X(x,E){const _=[E[0]-x[0],E[1]-x[1],E[2]-x[2]],C=Math.hypot(..._);if(C<.001)return!1;const D=_.map(N=>N/C);return!!Xs(x,D,J(),C-.05)}function me(x){(o.held===x||o.carry&&o.carry.has(x))&&ct(),t.remove(x),o.removed.push(x),s.has("keepgone")||u.forget(x)}function ye(x){const E=o.tanks.get(x);if(!E||E.gone)return;const _=t.pose(x),C=_?_.p:[0,0,0];E.gone=!0,E.at=C.slice(),(o.held===x||o.carry.has(x))&&ct(),me(x);const D=Nt.blast*E.charge,W=[];for(const N of t.bodies()){const k=t.pose(N);if(!k)continue;const oe=qs(k.p,C),Y=X(C,k.p)?Nt.cover:1,Se=D/(1+oe*oe)*Y;if(oe>E.radius||Se<.2)continue;const Le=oe>.001?[(k.p[0]-C[0])/oe,(k.p[1]-C[1])/oe+.3,(k.p[2]-C[2])/oe]:[0,1,0];dt(N)||t.release(N),t.impulse(N,Le.map(Oe=>Oe*Se*(t.mass(N)||1))),W.push(N)}for(const[N,k]of[...o.joints]){const oe=u.worldAt(k),Y=qs(oe,C);D/(1+Y*Y)*(X(C,oe)?Nt.cover:1)>=k.strength*Ha.blastK&&$e(N,"взрыв")}for(const N of o.windows.values()){if(N.broken)continue;const k=qs(N.at,C);D/(1+k*k)*(X(C,N.at)?Nt.cover:1)>=N.strength*Ha.blastK*.8&&be(N.id,"взрыв")}o.flash=1,o.blast={at:C,K:D,t:o.t},f("explode",{id:x,at:C.map(N=>+N.toFixed(2)),hit:W.length})}function be(x,E){const _=o.windows.get(x);!_||_.broken||(_.broken=!0,_.hp=0,t.setStatic(x,!1),f("window_broken",{id:x,why:E}))}function F(x){const E=o.doors.get(x);return E?E.kind==="sealed"?(f("door_sealed",{id:x}),!1):Ue(x)?(E.want=E.want?0:1,f(E.want?"door_open":"door_close",{id:x}),!0):(f("door_dead",{id:x}),!1):!1}function P(x){const E=o.opens.get(x);return E?([...o.leaf].some(([_,C])=>C.cab===x&&R(_)&&b(_))&&f("cab_welded",{id:x}),E.want=E.want?0:1,f(E.want?"cab_open":"cab_close",{id:x}),!0):!1}function ee(x){return o.breakers.has(x)?(o.breakers.set(x,!o.breakers.get(x)),f("breaker",{id:x,on:o.breakers.get(x)}),Ye(),!0):!1}let we={key:null,boxes:null};function Te(){const x=n.panels.filter(D=>z.view(D.id).plate!=="on").map(D=>D.id),E=x.join(",")+"|"+(o.carveN||0);if(we.key===E)return we.boxes;const _=x.map(D=>Q(V.get(D)));let C=n.statics;return _.length&&(C=n.statics.flatMap(D=>D.kind==="floor"||D.kind==="ceil"||D.kind==="wall"?_.reduce((W,N)=>W.flatMap(k=>Gu(k,N)),[D]):[D])),we={key:E,boxes:C},C}const Be=new Map;for(const x of h)if(!x.hull)for(let E=x.u0+.25;E<x.u1;E+=.5)for(let _=x.v0+.25;_<x.v1;_+=.5)Be.set(`${x.side}:${Math.floor(E/.5)}:${Math.floor(_/.5)}`,x);function Pe(x,E,_){const C=x.box.kind;if(!h.length||!["wall","floor","ceil"].includes(C))return x;const D=[0,1,2].map(Oe=>E[Oe]+_[Oe]*x.t),W=C==="wall"?x.box.side:C==="floor"?"F":"C",[N,k]=W==="W"||W==="E"?[D[2],D[1]]:"SN".includes(W)?[D[0],D[1]]:[D[0],D[2]],oe={W:D[0],E:n.size[0]-D[0],S:D[2],N:n.size[2]-D[2],F:D[1],C:n.size[1]-D[1]}[W];if(Math.abs(oe)>.02)return{...x,box:{...x.box,kind:"truss"},id:"truss"};if("WESN".includes(W)&&n.portals.find(S=>S.side===W&&N>S.a0-.13&&N<S.a1+.13&&k>S.y0-.02&&k<S.y1+.13))return{...x,box:{...x.box,kind:"gate"},id:"gate"};const Y=Be.get(`${W}:${Math.floor(N/.5)}:${Math.floor(k/.5)}`);if(!Y)return{...x,box:{...x.box,kind:"truss"},id:"truss",shell:C};const Se=z.view(Y.id);if(Se.seated)return{kind:"plate",id:Y.id,t:x.t,n:x.n,seated:!0,box:x.box};if(Se.plate!=="on")return s.has("rimwall")?x:{...x,box:{...x.box,kind:"truss"},id:"truss"};const Le=[0,1,2,3].find(Oe=>!Se.bolts[Oe]&&qs(ko(Y,Oe),D)<Jn.bolt);return Le!==void 0?{kind:"bolt",id:Y.id,i:Le,t:x.t,n:x.n,box:x.box}:{kind:"plate",id:Y.id,t:x.t,n:x.n,box:x.box}}function re(x,E,_=Nt.cutRange){const C=[],D=Xs(x,E,Te().filter(N=>N.kind!=="note").filter(N=>N.kind!=="glass"||!(o.windows.get(N.id)||{}).broken).filter(N=>!(N.kind==="door"&&(o.doors.get(N.door)||{}).open>.5)),_);D&&C.push(Pe({kind:"static",id:D.box.prefab||D.box.of||D.box.id,box:D.box,t:D.t,n:D.n},x,E));for(const N of o.openTiles){const k=d.get(N+".hull");if(!k)continue;const oe=z.view(k.id);if(oe.plate!=="on")continue;const Y=Xs(x,E,[Ms(k,-.01,.012)],_);if(!Y)continue;const Se=[0,1,2].map(Oe=>x[Oe]+E[Oe]*Y.t),Le=[0,1,2,3].find(Oe=>!oe.bolts[Oe]&&qs(ko(k,Oe),Se)<Jn.bolt);C.push(Le!==void 0?{kind:"bolt",id:k.id,i:Le,t:Y.t-.001,n:Zs(k)}:{kind:"plate",id:k.id,t:Y.t-.001,n:Zs(k)})}for(const N of t.bodies()){if(N===o.held||o.carry.has(N))continue;const k=t.pose(N),oe=t.poly(N);if(!oe&&Hu(x,E,k.p,k.q,t.half(N))===null)continue;const Y=Rr(gn(k,x),Bt([-k.q[0],-k.q[1],-k.q[2],k.q[3]],E),oe||u.polyOf(N),_);Y&&C.push({kind:"part",id:N,t:Y.t,n:Bt(k.q,Y.n),cut:Y.cut})}for(const N of o.merged){const k=Rr(gn(N,x),Bt([-N.q[0],-N.q[1],-N.q[2],N.q[3]],E),N.poly,_);k&&C.push({kind:"static",id:N.id,box:{kind:"scrap"},t:k.t,n:Bt(N.q,k.n)})}for(const N of p.ids()){const k=p.pose(N);if(!k)continue;const oe=Hu(x,E,k.p,k.q,V_);oe!==null&&oe<_&&C.push({kind:"note",id:N,t:oe-.004})}for(const N of n.panels){const k=z.view(N.id);if(k.plate==="on"&&!k.seated){for(let Se=0;Se<4;Se++)if(!k.bolts[Se]){const Le=Va(x,E,Nl(N,Se),.06);Le!==null&&Le<_&&C.push({kind:"bolt",id:N.id,i:Se,t:Le-.02})}const oe=wu(N),Y=Xs(x,E,[oe],_);Y&&C.push({kind:"plate",id:N.id,t:Y.t,n:Y.n})}else if(k.seated){const oe=Xs(x,E,[wu(N)],_);oe&&C.push({kind:"plate",id:N.id,t:oe.t,seated:!0})}else for(const oe of K(N.id)){const Y=Va(x,E,oe.at,.1);Y!==null&&Y<_&&C.push({kind:"cable",id:oe.id,panel:N.id,at:oe.at,t:Y})}}for(const N of o.openTiles)if(d.get(N).side==="F")for(const k of K(N)){const oe=Va(x,E,k.at,.1);oe!==null&&oe<_&&C.push({kind:"cable",id:k.id,panel:N,at:k.at,t:oe})}for(const N of n.hatches){const k=s.has("nohatch")?0:Y_,oe={x0:N.x0-k,x1:N.x1+k,y0:-.02,y1:.012,z0:N.z0-k,z1:N.z1+k},Y=Xs(x,E,[oe],_);Y&&C.push({kind:"hatch",id:N.id,t:Y.t,number:N.number,n:[0,1,0]})}C.sort((N,k)=>N.t-k.t);const W=C[0]||null;return W&&(W.at=W.at||[x[0]+E[0]*W.t,x[1]+E[1]*W.t,x[2]+E[2]*W.t]),W}function w(x,E){const _=[-x[2],0,x[0]],C=Math.hypot(..._)||1,D=Math.hypot(..._)<1e-6?[1,0,0]:_.map(N=>N/C),W=[D[1]*x[2]-D[2]*x[1],D[2]*x[0]-D[0]*x[2],D[0]*x[1]-D[1]*x[0]];return[...Array(8).keys()].map(N=>{const k=N*Ou/2,oe=[0,1,2].map(Se=>x[Se]+E*(Math.cos(k)*D[Se]+Math.sin(k)*W[Se])),Y=Math.hypot(...oe);return oe.map(Se=>Se/Y)})}function B(x,E,_=Nt.cutRange){o.ray={o:x,d:E};const C=re(x,E,_);if(C&&C.kind!=="static"&&!((C.kind==="plate"||C.kind==="bolt")&&C.box)||s.has("seethrough"))return C;let D=null;for(const W of w(E,.012)){const N=re(x,W,_);N&&N.kind==="part"&&N.t<(C?C.t:99)-.05&&(!D||N.t<D.t)&&(D=N)}return D||C}function I(x,E,_=Nt.reach){const C=re(x,E,_);if(o.held||o.noteHeld||Ee(C)||s.has("noaid"))return C;const D=t.bodies().filter(N=>o.pieces.has(N)&&qt(N)&&Math.min(...t.half(N))<.08&&qs(t.pose(N).p,x)<_+.5);let W=null;if(D.length)for(const N of w(E,Nt.aimCone))for(const k of D){const oe=t.pose(k),Y=Rr(gn(oe,x),Bt(wi(oe.q),N),u.polyOf(k),_);Y&&(!W||Y.t<W.t)&&!(C&&C.t<Y.t-.15)&&(W={kind:"part",id:k,t:Y.t,n:Bt(oe.q,Y.n),at:x.map((Se,Le)=>Se+N[Le]*Y.t)})}return W||C}function K(x){const E=V.get(x),_=[];if(!E||E.face!=="+y")return _;const C=Q(E);for(const D of n.cables)if(!o.cablesCut.has(D.id))for(let W=1;W<D.pts.length;W++){const N=D.pts[W-1],k=D.pts[W],oe=Math.min(N[0],k[0])-1e-6,Y=Math.max(N[0],k[0])+1e-6,Se=Math.min(N[2],k[2])-1e-6,Le=Math.max(N[2],k[2])+1e-6;if(Y<C.x0||oe>C.x1||Le<C.z0||Se>C.z1)continue;const Oe=Math.max(C.x0+.05,Math.min(C.x1-.05,E.x)),S=Math.max(C.z0+.05,Math.min(C.z1-.05,E.z));_.push({id:D.id,at:[N[0]===k[0]?N[0]:Oe,-.16,N[2]===k[2]?N[2]:S]});break}return _}const $=x=>{const E=d.get(x);E&&E.hull&&z.loose(x)&&ae(x)};function ce(x,E,_=null,C="cut"){if(C==="weld"&&!(x&&x.kind==="plate"&&x.seated))return x?u.weld(x,E).why?"":"сварка":"";if(!x)return"";if(x=Re(x),x.kind==="bolt"){const D=z.cut(x.id,x.i,E);return D!==null&&D>=1&&(f("bolt_cut",{id:x.id,i:x.i}),$(x.id)),"болт"}if(x.kind==="plate"){const D=z.view(x.id);if(D.seated)return z.weld(x.id,E)>=1&&(f("panel_weld",{id:x.id}),te(x.id)),"шов";const W=D.bolts.findIndex(N=>!N);return W>=0&&z.cut(x.id,W,E)>=1&&(f("bolt_cut",{id:x.id,i:W}),$(x.id)),"болт"}if(x.kind==="cable"){const D="cable:"+x.id,W=(o.cutProg.get(D)||0)+E;return o.cutProg.set(D,W),W>=Nt.cableCut&&(o.cablesCut.add(x.id),o.cableCutAt=o.cableCutAt||{},o.cableCutAt[x.id]=x.at,f("cable_cut",{id:x.id,under:x.panel}),Ye()),"кабель"}if(x.kind==="static"){const D=o.windows.get(x.id);return D&&!D.broken?(D.hp-=E,D.hp<=0&&be(D.id,"резак"),"стекло"):""}if(x.kind==="part"){const D=o.tanks.get(x.id);if(D)return D.heat+=E,D.heat>=D.fuse&&ye(D.id),"баллон";if(o.t-(o.cutT??-9)>.12&&(o.cutLock=null),o.cutT=o.t,o.cutLock&&o.cutLock.has(x.id)&&!s.has("nolock"))return"крепление";const W=o.evN,N=()=>{for(const Le of o.events.slice(-(o.evN-W)||o.events.length))if(Le.kind==="split"||Le.kind==="joint_cut")if(o.cutLock=o.cutLock||new Set,Le.kind==="split")for(const Oe of Le.into)o.cutLock.add(Oe);else o.cutLock.add(x.id)},k=u.nearJoint(x.id,x.at),oe=o.stroke&&o.stroke.id===x.id;if(_&&u.canSplit(x.id)&&(oe||!k))return u.stroke(x,_.o,_.d,E),o.evN>W&&N(),"деталь";const Y=k;if(!Y)return"";const Se=(o.cutProg.get(Y.id)||0)+E*Ha.cutRate;return o.cutProg.set(Y.id,Se),Se>=Y.strength&&($e(Y.id),u.note("крепление",x.id,{out:Y.kind}),_&&N()),"крепление"}return""}function xe(x){if(!x)return"";const E=x.id;if(x.kind==="static")return o.breakers.has(E)?(ee(E),"щиток"):y(x)?(F(y(x)),"дверь"):o.opens.has(E)?(P(E),"шкаф"):"";if(x.kind==="note")return f("read",{id:E,key:n.prefabOf[E].text}),"запись";if(x.kind==="part"){const _=y(x);if(_)return F(_),"дверь";const C=L(E);if(C)return P(C),"шкаф"}return""}function Z(x){if(!x)return"";if(x.kind==="static")return o.breakers.has(x.id)?"breaker":o.doors.has(x.id)?o.doors.get(x.id).want?"shut":"open":o.opens.has(x.id)?o.opens.get(x.id).want?"shut":"open":"";if(x.kind==="note")return"read";if(x.kind==="part"){const E=y(x);if(E)return o.doors.get(E).want?"shut":"open";const _=L(x.id);if(_)return o.opens.get(_).want?"shut":"open"}return""}const Ee=x=>!!x&&!o.held&&!o.noteHeld&&(x.kind==="note"||x.kind==="plate"&&z.loose(x.id)&&!it(x.id)||x.kind==="part"&&qt(x.id)||Ve(x)),Ve=x=>!!x&&x.kind==="static"&&!!x.box&&x.box.kind==="scrap",Re=x=>Ve(x)&&u.thaw(x.id)?{...x,kind:"part",box:void 0}:x,We=x=>!!x&&(Ve(x)||x.kind==="part"&&u.canSplit(x.id)||x.kind==="bolt"||x.kind==="cable"||x.kind==="plate"&&z.view(x.id).bolts.some(E=>!E)||x.kind==="static"&&o.windows.has(x.id)&&!o.windows.get(x.id).broken||x.kind==="part"&&(o.tanks.has(x.id)||u.nearJoint(x.id,x.at)));function ke(x){if(!x)return null;if(x.kind==="bolt")return{verb:"снять"};if(x.kind==="plate")return x.seated?{verb:"прихватить"}:z.view(x.id).bolts.some(_=>!_)?{verb:"болты",n:z.view(x.id).bolts.filter(_=>!_).length}:{verb:"сорвать"};if(x.kind==="cable")return{verb:"перерезать"};if(x.kind==="note")return null;if(Ve(x))return{verb:"резать"};if(x.kind==="static"){const _=o.windows.get(x.id);return _&&!_.broken?{verb:"разбить"}:{verb:"нет",shell:!!x.box&&["wall","floor","ceil","stub","truss","gate"].includes(x.box.kind)}}if(x.kind==="hatch")return{verb:"нет"};if(o.tanks.has(x.id))return{verb:"взорвётся"};const E=u.nearJoint(x.id,x.at);return E&&!(o.stroke&&o.stroke.id===x.id)?{verb:"снять",j:E}:Dt(x.id)?{verb:"сорвать"}:{verb:u.canSplit(x.id)?"резать":"нет"}}function ze(x){if(!x||x.kind!=="part"||!t.has(x.id))return null;const E=u.assembly(x.id);if(!qt(x.id)){const _=u.jointsOf(x.id).filter(W=>W.kind!=="hook"),C=_.length?_:[...E.js],D=C.length?u.jointKind(C[0]):"";return D?{why:"держится",kind:D,n:C.length}:null}return Ft(x.id)?{why:"тяжело"}:null}function rt(x){if(!x)return 0;if(x.kind==="part"&&o.tanks.has(x.id))return o.tanks.get(x.id).heat/o.tanks.get(x.id).fuse;if(o.weld&&x.kind==="part")return o.weld.prog;if(o.stroke&&o.stroke.id===x.id)return o.stroke.prog;if(x.kind==="part"){const E=u.nearJoint(x.id,x.at);return E?(o.cutProg.get(E.id)||0)/E.strength:0}if(x.kind==="cable")return(o.cutProg.get("cable:"+x.id)||0)/Nt.cableCut;if(x.kind==="static"&&o.windows.has(x.id)){const E=o.windows.get(x.id);return 1-E.hp/E.strength}return 0}const it=x=>{const E=d.get(x);if(!E)return!1;const _=Ms(E,-.05,.06);return[...o.joints.values()].some(C=>C.b==="world"&&u.jointKind(C)==="seam"&&(D=>D[0]>_.x0&&D[0]<_.x1&&D[1]>_.y0&&D[1]<_.y1&&D[2]>_.z0&&D[2]<_.z1)(u.worldAt(C)))},Dt=x=>o.screens.has(x)&&!G.mounted(x)&&u.jointsOf(x).every(E=>E.kind==="hook")&&u.jointsOf(x).length>0,qt=x=>{if(!x||!t.has(x))return!1;if(Dt(x))return!0;const E=u.assembly(x);return!E.world&&(E.ids.length===1||E.piece||!E.bolts)},Ft=x=>{const E=u.assembly(x);return E.mass>Nt.lift&&(E.ids.length>1||o.pieces.has(x))&&t.kind==="rapier"},Je=x=>!u.jointsOf(x).length;function Gt(x,E){o.held=x,o.turn=-1,o.drag=!E,o.carry=new Set(u.assembly(x).ids);for(const _ of o.carry)t.carry(_,!0)}function ct(){for(const _ of o.carry)t.carry(_,!1);const x=o.held,E=o.drag;o.carry=new Set,o.held=null,o.drag=!1,x&&t.has(x)&&!E&&t.setKinematic(x,!1)}function lt(x){if(o.noteHeld)return!1;if(o.held)return kt();if(!x)return!1;if(x=Re(x),x.kind==="note")return p.take(x.id);if(x.kind==="plate"&&z.loose(x.id)&&it(x.id))return f("plate_welded",{id:x.id}),!1;if(x.kind==="plate"&&z.loose(x.id)){z.take(x.id);const E=V.get(x.id),_="plate:"+x.id,C=E.tile||E.face==="+y"||E.face==="-y"?[0,0,0,1]:E.face[1]==="x"?Bu(Ou):[0,0,0,1],D=E.tile?Oo(E):E.face[1]==="y"?[Zt.w/2,.012,Zt.w/2]:E.face[1]==="x"?[.012,Zt.w/2,Zt.w/2]:[Zt.w/2,Zt.w/2,.012];return t.addPart({id:_,kind:"plate",shape:"box",h:D,p:E.tile?[0,1,2].map(W=>[E.x,E.y,E.z][W]+Zs(E)[W]*.03):[E.x,E.y+.02,E.z],q:C,mass:E.tile?Math.max(2,Jn.mass*(E.u1-E.u0)*(E.v1-E.v0)):3},{}),E.tile&&de(E.id),o.partKind.set(_,"plate"),o.partSm.set(_,Sr.plate),o.plates.set(_,x.id),f("panel_off",{id:x.id}),Gt(_,!0),t.setKinematic(_,!0,s.has("ghostplate")&&E.tile),!0}if(x.kind==="part"&&qt(x.id)){const E=x.id;if(Dt(E)){for(const C of u.jointsOf(E))$e(C.id,"захват");G.calm(E)}const _=Ft(E);return Gt(E,!_),_||t.setKinematic(E,!0,!!(o.pieces.get(E)||{}).mate&&!s.has("rambo")),f(_?"drag":"grab",{id:E}),!0}return!1}function kt(x=null){const E=o.held,_=[...o.carry],C=o.drag;if(!E)return!1;if(ct(),C)return f("drop",{id:E}),!0;const D=o.plates.get(E);if(D&&!x){const N=t.pose(E);if(!(V.get(D)||{}).hull&&z.seat(D,N.p))return t.remove(E),o.plates.delete(E),f("panel_seat",{id:D}),!0}if(!x&&o.screens.has(E)&&G.seat(E))return!0;o.screens.has(E)&&G.calm(E);const W=!x&&u.snapPose(E);return W?(t.setPose(E,W.p,W.q,!1),t.velocity(E,[0,0,0]),f("snap",{id:E,to:o.pieces.get(E).mate.id}),!0):(v.eject(_.length?_:[E],"отпущен"),x&&t.velocity(E,x),f(x?"throw":"drop",{id:E}),!0)}function $t(x,E=1){if(!o.held)return!1;const _=o.held;return kt(qv(x,o.partSm.get(_)??.3,E))}function hn(x){const E=Math.cos(x.pitch),_=[-Math.sin(x.yaw)*E,Math.sin(x.pitch),-Math.cos(x.yaw)*E],C=t.half(o.held)||[.2,.2,.2],D=Math.max(...C),W=bu.dist+D,N=Math.max(W*E,Hn.r+Math.hypot(C[0],C[2])*.75+.05),k=Math.max(x.y+Math.min(...C),x.y+x.eye-bu.drop+_[1]*W);return[x.x-Math.sin(x.yaw)*N,k,x.z-Math.cos(x.yaw)*N]}function In(x,E){const _=x.hinge,C=[x.p[0]-_.at[0],x.p[1]-_.at[1],x.p[2]-_.at[2]],D=T(_,E),W=Bt(D,C);return{p:[_.at[0]+W[0],_.at[1]+W[1],_.at[2]+W[2]],q:li(D,x.q||[0,0,0,1])}}function Ai(x,E){const _=o.held,C=t.pose(_),D=hn(E);if(!C)return ct();const W=[D[0]-C.p[0],D[2]-C.p[2]],N=Math.hypot(...W);if(N>Nt.dragFar)return f("drop",{id:_,why:"далеко"}),ct();const k=u.assembly(_).mass,oe=Math.min(Nt.drag,N*4),Y=N>.02?oe/N:0,Se=[W[0]*Y-C.v[0],W[1]*Y-C.v[2]],Le=Math.hypot(...Se)*k/x,Oe=Math.min(1,Nt.dragForce/(Le||1));t.impulse(_,[Se[0]*k*Oe,0,Se[1]*k*Oe])}function pi(x,E){o.t+=x;for(const k of o.doors.values()){const oe=k.open,Y=k.box;!k.want&&k.open>.5&&E&&E.x>Y.x0-Hn.r&&E.x<Y.x1+Hn.r&&E.z>Y.z0-Hn.r&&E.z<Y.z1+Hn.r&&(k.want=1,f("door_blocked",{id:k.id}));const Se=[...o.slide].filter(([Le,Oe])=>Oe.door===k.id&&t.has(Le)&&A(Le));if(Se.some(([Le])=>u.jointsOf(Le).some(Oe=>Oe.kind!=="rail"))&&k.want!==k.open&&(k.want=k.open,f("door_welded",{id:k.id})),k.open+=Math.sign(k.want-k.open)*Math.min(Math.abs(k.want-k.open),x/Nt.doorTime),oe!==k.open)for(const[Le,Oe]of Se)t.moveKinematic(Le,m(Oe,k.open),Oe.q);oe>.5!=k.open>.5&&t.setStatic(k.box.id,k.open<=.5)}for(const k of o.opens.values()){const oe=k.open+Math.sign(k.want-k.open)*Math.min(Math.abs(k.want-k.open),x/Nt.cabTime),Y=[];let Se=!1;for(const[Le,Oe]of o.leaf)Oe.cab===k.id&&t.has(Le)&&R(Le)&&(b(Le)&&(Se=!0),Y.push([Le,Oe,In(Oe,oe)]));if(Se){k.want=k.open;continue}if(!(E&&oe!==k.open&&!s.has("thruleaf")&&Y.some(([,Le,Oe])=>Bl([E.x,Math.max(Oe.p[1]-Le.h[1],Math.min(Oe.p[1]+Le.h[1],E.y+.6)),E.z],Oe,Le.h)<Hn.r-.02))){k.open=oe;for(const[Le,,Oe]of Y)t.moveKinematic(Le,Oe.p,Oe.q)}}if(u.idle(),u.calm(),De(),gt(),ne(E),ut(x,E),He(E),n.climb&&E&&!o.exit){const k=n.portals.find(Y=>Y.id===n.climb.exit),oe=k&&{W:-E.x,E:E.x-n.size[0],S:-E.z,N:E.z-n.size[2]}[k.side];k&&oe>.2&&E.y>k.y0-.1&&(o.exit=!0,f("exit",{id:k.id}))}o.held&&E&&(o.drag?Ai(x,E):t.moveKinematic(o.held,v.hold([o.held,...[...o.carry].filter(k=>k!==o.held)],hn(E)),null));let _=0,C=0;for(const k of o.windows.values())k.broken&&!k.sealed&&(_+=(k.a1-k.a0)*(k.y1-k.y0)*(1-.8*(k.cover||0)));for(const k of n.portals){const oe=o.doors.get(k.id);!oe||oe.open>.5?C+=(k.a1-k.a0)*(k.y1-k.y0):oe.cut&&(C+=.4)}const D=2.4*_*o.p,W=2.4*C*(1-o.p)*.3;if(o.p=Math.max(0,Math.min(1,o.p+(W-D)*x*8/_e)),_===0&&o.p<1&&!s.has("nolife")&&(o.p=Math.min(1,o.p+Nt.life*x)),o.flow=D,_>0&&o.p>.02)for(const k of o.windows.values()){if(!k.broken||k.sealed)continue;const oe=k.box||n.statics.find(Y=>Y.id===k.id);for(const Y of t.bodies()){if(Y===o.held||o.anchored.has(Y))continue;const Se=t.pose(Y),Le=[Math.max(oe.x0,Math.min(Se.p[0],oe.x1)),Math.max(oe.y0,Math.min(Se.p[1],oe.y1)),Math.max(oe.z0,Math.min(Se.p[2],oe.z1))],Oe=[Le[0]-Se.p[0],Le[1]-Se.p[1]+.25,Le[2]-Se.p[2]],S=Math.hypot(...Oe)||1,U=Nt.pull*o.p*(k.a1-k.a0)*(k.y1-k.y0)/(1+S*S);U<Nt.pullMin||(dt(Y)||t.release(Y),t.impulse(Y,Oe.map(q=>q/S*U*x*(t.mass(Y)||1))),Math.hypot(Le[0]-Se.p[0],Le[1]-Se.p[1],Le[2]-Se.p[2])<Nt.eject&&Xe(Y,k)&&(me(Y),o.ejected.push(Y),f("ejected",{id:Y,window:k.id})))}if(E){const Y=[k.at[0]-E.x,k.at[2]-E.z],Se=Math.hypot(...Y)||1,Le=Nt.pull*.35*o.p*(k.a1-k.a0)*(k.y1-k.y0)/(1+Se*Se);E.kx=(E.kx||0)+Y[0]/Se*Le*x,E.kz=(E.kz||0)+Y[1]/Se*Le*x}}for(const k of o.windows.values()){if(k.broken)continue;const oe=n.statics.find(Y=>Y.id===k.id);for(const Y of t.bodies()){if(Y===o.held)continue;const Se=t.pose(Y),Le=Math.hypot(...Se.v),Oe=t.aabb(Y);if(Le>5&&Oe.x0<oe.x1+.05&&Oe.x1>oe.x0-.05&&Oe.y0<oe.y1&&Oe.y1>oe.y0&&Oe.z0<oe.z1+.05&&Oe.z1>oe.z0-.05){be(k.id,"удар "+Y);break}}}for(const k of n.hatches){if(!O.has(k.id)&&!s.has("alltrap"))continue;let oe=o.hatchOpen.get(k.id)||0;for(const Y of t.bodies()){if(Y===o.held)continue;const Se=t.pose(Y);Se.p[0]>k.x0&&Se.p[0]<k.x1&&Se.p[2]>k.z0&&Se.p[2]<k.z1&&Se.p[1]<.6&&(oe||f("hatch_open",{id:k.id,by:Y}),oe=Math.max(oe,.01),(Se.p[1]<-.05||o.t-(o.hatchSeen?.[Y]??o.t)>Nt.hatchBurn)&&(me(Y),o.burned.push({id:Y,hatch:k.id}),o.flash=Math.max(o.flash,.6),f("burned",{id:Y,hatch:k.id})),o.hatchSeen=o.hatchSeen||{},Y in o.hatchSeen||(o.hatchSeen[Y]=o.t))}E&&E.x>k.x0&&E.x<k.x1&&E.z>k.z0&&E.z<k.z1&&E.y<.1&&(oe||f("hatch_open",{id:k.id,by:"player"}),oe=Math.max(oe,.01),o.deaths++,f("death",{cause:"hatch",id:k.id}),E.respawn&&E.respawn()),oe&&(oe=Math.min(1,oe+x/.35)),oe&&oe>=1&&![...t.bodies()].some(Y=>{const Se=t.pose(Y);return Se.p[0]>k.x0&&Se.p[0]<k.x1&&Se.p[2]>k.z0&&Se.p[2]<k.z1})&&o.t-(o.hatchClose?.[k.id]??0)>2&&(o.hatchClose=o.hatchClose||{},o.hatchClose[k.id]=o.t,oe=0,f("hatch_close",{id:k.id})),o.hatchOpen.set(k.id,oe)}if(E){const k=E.input||{},oe=Math.abs(k.forward||0)+Math.abs(k.strafe||0)>.1,Y=k.forward||0,Se=k.strafe||0,Le=Math.sin(E.yaw),Oe=Math.cos(E.yaw),S=[-Le*Y+Oe*Se,-Oe*Y-Le*Se];if(oe)for(const U of t.bodies()){if(U===o.held||(o.partSm.get(U)??1)>Nt.light||!Je(U))continue;const q=t.aabb(U);if(!q||q.y0>E.y+.6||q.y1<E.y+.02||q.x0>E.x+.6||q.x1<E.x-.6||q.z0>E.z+.6||q.z1<E.z-.6)continue;const ie=t.pose(U),pe=Math.max(q.y0,Math.min(q.y1,E.y+.3));if(Bl([E.x,pe,E.z],ie,t.half(U),Xi(U))>Hn.r+.05)continue;const ve=ie.p[0]-E.x,he=ie.p[2]-E.z,Ae=Math.hypot(ve,he)||1,se=[ve/Ae,he/Ae];if(se[0]*S[0]+se[1]*S[1]<.2)continue;const fe=ie.v[0]*se[0]+ie.v[2]*se[1];fe<Nt.push&&!s.has("nopush")&&t.velocity(U,[ie.v[0]+se[0]*(Nt.push-fe),Math.max(ie.v[1],.3),ie.v[2]+se[1]*(Nt.push-fe)])}t.setPlayer({x:E.x,y:E.y,z:E.z,h:E.h||Hn.stand})}const N=t.step(x);if(G.step(),o.kicks.length)for(const k of o.kicks.splice(0))t.has(k.id)&&t.impulseAt(k.id,k.v,k.at);for(const k of t.bodies()){if(k===o.held||o.carry.has(k)&&!o.drag)continue;const oe=t.aabb(k);if(!oe||oe.x0>-.01&&oe.z0>-.01&&oe.x1<n.size[0]+.01&&oe.z1<n.size[2]+.01&&oe.y0>-.06&&oe.y1<n.size[1]+.01||v.depth(k)<.02)continue;const Y=u.assembly(k);!Y.world&&!o.ejected.includes(k)&&v.eject(Y.ids,"сеть")}for(const k of t.bodies())t.pose(k).p[1]<-3&&(me(k),f("lost",{id:k}));return o.flash=Math.max(0,o.flash-x*2),N}function Dn(x){const E=n.statics.filter(C=>!(C.kind==="glass"&&(o.windows.get(C.id)||{}).broken)&&!(C.kind==="door"&&(o.doors.get(C.door)||{}).open>.5)&&C.kind!=="note"),_=[];if(!s.has("ghost"))for(const C of t.bodies()){if((C===o.held||o.carry.has(C))&&!s.has("rideheld"))continue;const D=t.aabb(C);D&&_.push(...Ol(C,t.pose(C),t.half(C),D,x?x.x:0,x?x.z:0,Xi(C)))}for(const C of o.merged)C.bb=C.bb||pn(C),_.push(...Ol(C.id,C,null,C.bb,x?x.x:0,x?x.z:0,C.poly.cells?C.poly:C.poly.faces));return o.extra=_,{col:{boxes:E,circles:[]},extra:_,soft:[]}}const Xi=x=>{const E=t.poly(x);return E?E.cells?E:E.faces:null};function pn(x){const E={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const _ of x.poly.faces)for(const C of _.v){const D=tn(x,C);E.x0=Math.min(E.x0,D[0]),E.x1=Math.max(E.x1,D[0]),E.y0=Math.min(E.y0,D[1]),E.y1=Math.max(E.y1,D[1]),E.z0=Math.min(E.z0,D[2]),E.z1=Math.max(E.z1,D[2])}return E}function Cs(){return{v:1,room:n.id,t:+o.t.toFixed(3),p:+o.p.toFixed(4),joints:[...o.joints.keys()],cut:[...o.cutProg].map(([x,E])=>[x,+E.toFixed(3)]),panels:[...n.panels.map(x=>x.id),...h.filter(x=>{const E=z.view(x.id);return E.plate!=="on"||E.seated||E.bolts.some(_=>_)}).map(x=>x.id)].map(x=>({id:x,...z.view(x)})),tiles:o.openTiles.slice(),filled:[...o.filled],hulls:[...o.hulls.keys()],screens:G.snapshot(),cables:[...o.cablesCut],breakers:[...o.breakers],doors:[...o.doors].map(([x,E])=>[x,E.want]),opens:[...o.opens].map(([x,E])=>[x,E.want]),windows:[...o.windows].filter(([,x])=>x.broken).map(([x])=>x),tanks:[...o.tanks].map(([x,E])=>[x,+E.heat.toFixed(3),E.gone]),hp:Math.round(o.hp),exit:o.exit,cut2:u.snapshot(),notes:p.snapshot(),leaf:[...o.leaf].filter(([x])=>o.pieces.has(x)).map(([x,E])=>[x,E.cab,E.hinge,E.p,E.q]),slide:[...o.slide].filter(([x])=>o.pieces.has(x)),removed:o.removed.slice(),burned:o.burned.slice(),ejected:o.ejected.slice(),plates:[...o.plates],bodies:t.bodies().map(x=>{const E=t.pose(x);return{id:x,p:E.p.map(_=>+_.toFixed(4)),q:E.q.map(_=>+_.toFixed(5)),sleep:E.sleep,free:qt(x)}})}}function ur(x){if(!x||x.room!==n.id)throw new Error("снимок другой комнаты");o.t=x.t,o.p=x.p;for(const E of[...o.joints.keys()])x.joints.includes(E)||(o.joints.delete(E),t.unjoint(E));o.cutProg=new Map(x.cut);for(const E of x.panels){for(let _=0;_<4;_++)E.bolts[_]&&z.cut(E.id,_,99);E.plate==="off"&&z.take(E.id),E.plate==="off"&&E.seated}for(const E of x.filled||[]){o.filled.add(E),Ce(d.get(E));for(const _ of[...o.joints.values()].filter(C=>C.prefab===E))x.joints.includes(_.id)||(o.joints.delete(_.id),t.unjoint(_.id))}o.openTiles=(x.tiles||[]).slice(),j();for(const E of x.hulls||[])ae(E),t.remove("plate:"+E),o.plates.delete("plate:"+E);G.restore(x.screens),o.cablesCut=new Set(x.cables),o.breakers=new Map(x.breakers);for(const[E,_]of x.doors){const C=o.doors.get(E);C&&(C.want=C.open=_,t.setStatic(C.box.id,_<=.5))}for(const[E,_]of x.opens){const C=o.opens.get(E);C&&(C.want=C.open=_)}for(const E of x.windows)(x.hulls||[]).includes(E)||Ri(E);for(const[E,_,C]of x.tanks){const D=o.tanks.get(E);D&&(D.heat=_,D.gone=C)}o.removed=x.removed.slice(),o.burned=x.burned.slice(),o.ejected=x.ejected.slice();for(const E of x.removed)t.has(E)&&t.remove(E);for(const[E,_]of x.plates){const C=x.bodies.find(W=>W.id===E),D=V.get(_);!C||!D||(t.addPart({id:E,kind:"plate",shape:"box",h:D.tile?Oo(D):D.face[1]==="y"?[Zt.w/2,.012,Zt.w/2]:D.face[1]==="x"?[.012,Zt.w/2,Zt.w/2]:[Zt.w/2,Zt.w/2,.012],p:C.p,q:C.q,mass:3},{}),o.partKind.set(E,"plate"),o.partSm.set(E,Sr.plate),o.plates.set(E,_))}u.restoreBodies(x.cut2);for(const E of x.bodies)t.has(E.id)&&(E.free&&t.release(E.id),t.setPose(E.id,E.p,E.q));u.restoreJoints(x.cut2);for(const E of x.bodies)t.has(E.id)&&t.setPose(E.id,E.p,E.q);p.restore(x.notes),gt(!0),x.hp!==void 0&&(o.hp=x.hp),o.exit=!!x.exit;for(const E of[...o.leaf.keys()])t.has(E)||o.leaf.delete(E);for(const E of[...o.slide.keys()])t.has(E)||(o.doors.get(o.slide.get(E).door).cut=!0,o.slide.delete(E));for(const[E,_]of x.slide||[])t.has(E)&&o.slide.set(E,_);for(const[E,_,C,D,W]of x.leaf||[])t.has(E)&&o.leaf.set(E,{cab:_,hinge:C,p:D,q:W,h:t.half(E)});Ye(),f("restored",{bodies:x.bodies.length,joints:x.joints.length})}function Ri(x){const E=o.windows.get(x);E&&(E.broken=!0,E.hp=0,t.setStatic(x,!1))}return{S:o,C:n,phys:t,panels:z,danger:O,weld:(x,E)=>u.weld(x,E),cutter:u,notes:p,shell:v,doorOf:y,anchors:gt,standing:et,seamLoads:_t,seamCap:At,fallRule:ot,burden:pt,turnHeld:at,grabbable:qt,heavy:Ft,grabInfo:ze,cutInfo:ke,aimGrip:I,aimWeld:B,isScrap:Ve,boltAt:(x,E)=>H(V.get(x),E),tiles:h,tileOf:x=>d.get(x),monitors:G,screenOn:x=>Ue(x)&&G.on(x),coverOf:Me,blowHull:ae,letGo:ct,powered:()=>Fe,isOn:Ue,aim:re,cut:ce,use:xe,grab:lt,drop:kt,throwHeld:$t,step:pi,playerCol:Dn,usable:Z,canGrab:Ee,canCut:We,progress:rt,explode:ye,cutJoint:$e,toggleDoor:F,toggleBreaker:ee,toggleCab:P,breakWindow:be,snapshot:Cs,restore:ur,exposedCables:K,holdPoint:hn}}const J_={lineH:.085},Vu=7,Wu=n=>Object.keys(n.attributes).sort().join(",");function Z_(n,e=new Set){const t=new Map,i=new Map,s=new WeakMap;let r=!0;function a(y){let T=s.get(y);return T||(T=y.index?y.toNonIndexed():y,s.set(y,T)),T}function l(y,T){let R=t.get(y);if(R&&R.attrs!==Wu(T))return null;if(!R){const b=new Rh(16,4096,0,y);b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,b.perObjectFrustumCulled=!1,b.sortObjects=!1,b.userData.batch=!0,n.add(b),R={bm:b,attrs:Wu(T),geo:new Map,n:0,verts:0,cap:16,vcap:4096},t.set(y,R)}return R}function c(y,T){if(y.n+1>y.cap&&(y.cap*=2,y.bm.setInstanceCount(y.cap)),y.verts+T>y.vcap){for(;y.verts+T>y.vcap;)y.vcap*=2;y.bm.setGeometrySize(y.vcap,0)}}function o(y){if(!y.isMesh||y.isInstancedMesh||y.userData.batch||i.has(y)||Array.isArray(y.material)||!y.geometry)return;const T=a(y.geometry),R=l(y.material,T);if(!R)return;let b=R.geo.get(T);b===void 0?(c(R,T.attributes.position.count),b=R.bm.addGeometry(T),R.geo.set(T,b),R.verts+=T.attributes.position.count):c(R,0);const L=R.bm.addInstance(b);R.n++,i.set(y,{b:R,iid:L,g:T}),e.has("twice")||y.layers.set(Vu)}const f=y=>y.traverse(o);function h(y){const T=i.get(y);if(T){if(T.b.bm.deleteInstance(T.iid),T.b.n--,![...i.values()].some(R=>R!==T&&R.g===T.g)){const R=T.b.geo.get(T.g);R!==void 0&&(T.b.bm.deleteGeometry(R),T.b.geo.delete(T.g),T.b.verts-=T.g.attributes.position.count)}i.delete(y),y.layers.set(0)}}const d=y=>y.traverse(h),p=y=>{for(let T=y;T;T=T.parent)if(!T.visible)return!1;return!0};function u(){if(r){n.updateMatrixWorld();for(const[y,T]of i)T.b.bm.setMatrixAt(T.iid,y.matrixWorld),T.b.bm.setVisibleAt(T.iid,p(y))}}function v(){r=!1;for(const y of t.values())y.bm.visible=!1;for(const y of i.keys())y.layers.set(0)}function g(){r=!0;for(const y of t.values())y.bm.visible=!0;if(!e.has("twice"))for(const y of i.keys())y.layers.set(Vu);u()}const m=()=>r?[...i.keys()].filter(y=>y.layers.isEnabled(0)).length:0;return{adopt:f,drop:d,sync:u,off:v,on:g,stats:()=>({batches:[...t.values()].filter(y=>y.n>0).length,members:i.size,doubled:m()}),has:y=>i.has(y)}}const Wa={move:.012,turn:.02};function j_(n,e=new Set){const t=new Map;let i=0;const s=r=>{i++,n(r[0],r[2])};return{see(r,a){const l=t.get(r);if(!a){l&&(t.delete(r),e.has("stillshadow")||s(l.p));return}if(!l){t.set(r,{p:a.p.slice(),q:a.q.slice()}),e.has("stillshadow")||s(a.p);return}const c=Math.hypot(a.p[0]-l.p[0],a.p[1]-l.p[1],a.p[2]-l.p[2]),o=1-Math.abs(a.q[0]*l.q[0]+a.q[1]*l.q[1]+a.q[2]*l.q[2]+a.q[3]*l.q[3]);c<Wa.move&&o<Wa.turn*Wa.turn/8||(e.has("stillshadow")||(s(l.p),c>.5&&s(a.p)),l.p=a.p.slice(),l.q=a.q.slice())},sweep(r){for(const a of[...t.keys()])if(!r(a)){const l=t.get(a);t.delete(a),e.has("stillshadow")||s(l.p)}},touched:()=>i}}const sn={bevel:0},An=Math.PI/2,Wl=new dn,wo=new dn,Xa=new le,Q_={wood:9071173,orange:13132830,teal:3112838,white:14276559,steel:11910338,steelDark:4869458,pad:10129258,copper:11036474,yellow:13672480,glass:10470616,O2:3108792,N2:3948356,H2:12071978};function Yt(n,e,t){ys(e[2],n.quaternion),t&&n.quaternion.multiply(Wl.set(t[0],t[1],t[2],t[3])),Vn(e[0],e[1],e[2],n.position)}function or(n,e,t){const i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new No(i);return s.colorSpace=Un,s.anisotropy=4,s}function Xu(n,e,t,i){const r=Math.round(e*256),a=Math.round(t*256);return or(r,a,(l,c,o)=>{if(l.fillStyle=i?"#06121a":"#020304",l.fillRect(0,0,c,o),!i||!n)return;const f=J_.lineH*256,h=Math.round(f*.72);l.font=`600 ${h}px ui-monospace, Menlo, monospace`,l.textBaseline="top",l.fillStyle="#ffcf6a",l.fillText(n.title,10,6),l.fillStyle="#9fe3e6",(n.rows||[]).forEach((d,p)=>l.fillText(d,10,6+f*(p+1))),l.fillStyle="rgba(160,230,255,0.05)";for(let d=0;d<o;d+=4)l.fillRect(0,d,c,1)})}function e1(n,e){return or(Math.round(n*200),Math.round(e*200),(t,i,s)=>{t.fillStyle="#05070a",t.fillRect(0,0,i,s),t.strokeStyle="rgba(190,215,230,0.55)",t.lineWidth=1.5;const r=[i*.56,s*.54];for(let a=0;a<14;a++){const l=a/14*Math.PI*2+Math.sin(a*5)*.2;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[0]+Math.cos(l)*i*.7,r[1]+Math.sin(l)*i*.7),t.stroke()}for(const a of[.08,.17])t.beginPath(),t.arc(r[0],r[1],i*a,0,7),t.stroke()})}function t1(n){return or(256,360,(e,t,i)=>{e.fillStyle="#e8e0c8",e.fillRect(0,0,t,i),e.fillStyle="rgba(80,60,30,0.15)";for(let l=0;l<18;l++)e.fillRect(14,30+l*18,t-28,1);e.fillStyle="#2a2a33",e.font="15px Georgia, serif";const s=String(n||"").split(" ");let r="",a=34;for(const l of s){const c=r?r+" "+l:l;if(e.measureText(c).width>t-30){if(e.fillText(r,16,a),a+=18,r=l,a>i-12)break}else r=c}a<=i-12&&e.fillText(r,16,a)})}function n1(n){return or(256,256,(e,t,i)=>{e.fillStyle="#4a4d52",e.fillRect(0,0,t,i),e.strokeStyle="#c9a227",e.lineWidth=10,e.strokeRect(12,12,t-24,i-24),e.fillStyle="#d8b030",e.font="bold 92px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function i1(n,e,{scene:t,lang:i="ru",tier:s={},mut:r=new Set}={}){const a=Wr[n.kit],[l,c,o]=n.size,f=e.texts[i]||e.texts.ru,h=fv([0,0,0],[l,c,o]),d={lamp:Ui(13624063,3.2),lampWarm:Ui(16765600,3),emerg:Ui(16722458,2.6),glowWarm:Ui(16756832,4),lampOff:new mn({color:1776671,roughness:.6,metalness:.2})},p=r.has("nichelamp")?{emissive:2303788,emissiveIntensity:1}:{},u={niche:new mn({color:9080982,roughness:.65,metalness:.3,...p}),nicheFrame:new mn({color:11055288,roughness:.45,metalness:.5})},v={...dv(h),lamp:d.lamp,emerg:d.emerg,glowWarm:d.glowWarm,...u},g=new Js,m=Z_(g,r);g.userData.room=n.id,t.add(g);const M=[],A=new ai,y=n.hatches.map(S=>({x0:S.x0,x1:S.x1,y0:-.36,y1:.001,z0:S.z0,z1:S.z1,id:S.id})),T=S=>[...n.portals.filter(U=>U.side===S).map(U=>({a0:U.a0,a1:U.a1,y0:U.y0,y1:U.y1})),...n.windows.filter(U=>U.side===S).map(U=>({a0:U.a0,a1:U.a1,y0:U.y0,y1:U.y1}))],R=a.dado,b=(n.base||n.statics).filter(S=>["floor","ceil","wall","stub"].includes(S.kind));let L=null;function O(S){const U=S&&S.S,q=U?U.openTiles.map(S.tileOf):[],ie=new ai;ai.holes=[...n.niches.map(ue=>({...ue})),...y,...q.map(ue=>({...jo(ue),id:ue.id})),...U?[...U.hulls.values()].map(ue=>({...ue.through,id:ue.id})):[]];try{for(const ue of b)ue.kind==="floor"||ue.kind==="stub"&&ue.id.endsWith("_floor")?ie.slab("floor",ue.x0,ue.y0,ue.z0,ue.x1,ue.y1,ue.z1,{bevel:0}):ue.kind==="ceil"||ue.kind==="stub"&&ue.id.endsWith("_ceil")?ie.slab("ceil",ue.x0,ue.y0,ue.z0,ue.x1,ue.y1,ue.z1,{bevel:0}):(ue.kind==="wall"||ue.kind==="stub")&&ie.slab("wall",ue.x0,ue.y0,ue.z0,ue.x1,ue.y1,ue.z1,{bevel:0})}finally{ai.holes=null}for(const[ue,ve,he,Ae]of[["W","x",.012,o],["E","x",l-.012,o],["S","z",.012,l],["N","z",o-.012,l]]){const se=q.filter(Ke=>Ke.side===ue).map(Ke=>({a0:Ke.u0+.02,a1:Ke.u1-.02,y0:0,y1:9,v0:Ke.v0,v1:Ke.v1})),fe=Ke=>{const ht=Ke.sort((nt,bt)=>nt.a0-bt.a0),tt=[];for(const nt of ht){const bt=tt[tt.length-1];bt&&nt.a0<=bt.a1+.02?(bt.a1=Math.max(bt.a1,nt.a1),bt.y1=Math.max(bt.y1,nt.y1)):tt.push({...nt})}return tt},Ie=T(ue).filter(Ke=>Ke.y0<R).map(Ke=>({...Ke,a0:Ke.a0-.1,a1:Ke.a1+.1,y0:0,y1:R+.1})),Ze=(Ke,ht,tt)=>fe([...Ke,...se.filter(nt=>nt.v0<tt&&nt.v1>ht)]);ie.wall("wallDark",ve,he,0,Ae,.08,R,.024,Ze(Ie,.08,R)),ie.wall("steelDark",ve,he,0,Ae,0,.08,.03,Ze(Ie.map(Ke=>({...Ke,y1:.2})),0,.08)),ie.wall("steel",ve,he,0,Ae,R,R+.03,.03,Ze(T(ue).filter(Ke=>Ke.y0<R+.03).map(Ke=>({...Ke,a0:Ke.a0-.12,a1:Ke.a1+.12,y0:0,y1:9})),R,R+.03))}for(const ue of q){const ve=jo(ue),he=Zs(ue),Ae=.012,se=S.tileOf(ue.id+".hull"),fe=se&&U.hulls.has(se.id);for(const[je,Rt]of[["x",0],["y",1],["z",2]]){const Kt=ve[je+"0"],Jt=ve[je+"1"],jn=(Ci,qi)=>{const $i={...ve};$i[je+"0"]=Ci,$i[je+"1"]=qi,ie.slab("niche",$i.x0,$i.y0,$i.z0,$i.x1,$i.y1,$i.z1,{bevel:0})};if(he[Rt]){const Ci=he[Rt]>0?Kt:Jt;fe||jn(Ci-Ae/2,Ci+Ae/2)}else jn(Kt,Kt+Ae),jn(Jt-Ae,Jt)}if(se&&!fe){const je=Ms(se,.004,.02);ie.slab("steel",je.x0,je.y0,je.z0,je.x1,je.y1,je.z1,{bevel:0})}const Ie=he.findIndex(je=>je),Ze="xyz"[Ie],Ke=he[Ie]>0?ve[Ze+"1"]:ve[Ze+"0"],ht=["x","y","z"].filter(je=>je!==Ze),tt=.04,nt=.035,bt=(je,Rt,Kt)=>{const Jt={...ve};Jt[Ze+"0"]=he[Ie]>0?Ke-nt:Ke,Jt[Ze+"1"]=he[Ie]>0?Ke:Ke+nt,Jt[je+"0"]=Rt,Jt[je+"1"]=Kt,ie.slab("nicheFrame",Jt.x0,Jt.y0,Jt.z0,Jt.x1,Jt.y1,Jt.z1,{bevel:0})};for(const je of ht)bt(je,ve[je+"0"]+Ae,ve[je+"0"]+Ae+tt),bt(je,ve[je+"1"]-Ae-tt,ve[je+"1"]-Ae);if(!he[1]&&r.has("nichelamp")){const je={...ve},Rt=ht.find(Kt=>Kt!=="y");je.y0=ve.y1-Ae-.016,je.y1=ve.y1-Ae,je[Rt+"0"]=ve[Rt+"0"]+.05,je[Rt+"1"]=ve[Rt+"1"]-.05,je[Ze+"0"]=he[Ie]>0?Ke-.05:Ke+.03,je[Ze+"1"]=he[Ie]>0?Ke-.03:Ke+.05,ie.slab("lamp",je.x0,je.y0,je.z0,je.x1,je.y1,je.z1,{bevel:0})}}const pe=ie.build(v);pe.userData.room=n.id,L&&(g.remove(L),L.traverse(ue=>{ue.isMesh&&ue.geometry.dispose()})),L=pe,g.add(pe)}O(null);for(let S=a.beam/2;S<l;S+=a.beam)A.box("steelDark",S,c-.06,o/2,.14,.12,o,sn);A.pipe("steel",[.25,c-.22,.2],[.25,c-.22,o-.2],.05,{seg:10}),A.pipe("copper",[.42,c-.18,.2],[.42,c-.18,o-.2],.03,{seg:8});for(const S of n.portals){const ie=(S.a0+S.a1)/2,pe=S.a1-S.a0,ue=(he,Ae,se,fe)=>{if(S.along==="z"){const Ie=S.side==="W"?.025:l-.025;A.box("orange",Ie,Ae,he,.05,fe,se,sn)}else{const Ie=S.side==="S"?.025:o-.025;A.box("orange",he,Ae,Ie,se,fe,.05,sn)}};ue(S.a0-.12/2,(S.y0+S.y1)/2,.12,S.y1-S.y0),ue(S.a1+.12/2,(S.y0+S.y1)/2,.12,S.y1-S.y0),ue(ie,S.y1+.12/2,pe+2*.12,.12);const ve=S.along==="z"?[S.side==="W"?.03:l-.03,S.y0+.3,S.a0-.3]:[S.a0-.3,S.y0+.3,S.side==="S"?.03:o-.03];A.box("emerg",ve[0],ve[1],ve[2],S.along==="z"?.02:.2,.05,S.along==="z"?.2:.02,sn)}for(const S of n.windows){const q=S.side==="W"||S.side==="E"?"z":"x",ie={W:0,E:l,S:0,N:o}[S.side],pe=S.side==="W"||S.side==="S"?1:-1,ue=.04,ve=(S.a0+S.a1)/2,he=S.a1-S.a0,Ae=(se,fe,Ie,Ze)=>q==="z"?A.box("steel",ie+pe*ue/2,fe,se,ue,Ze,Ie,sn):A.box("steel",se,fe,ie+pe*ue/2,Ie,Ze,ue,sn);Ae(S.a0-.06/2,(S.y0+S.y1)/2,.06,S.y1-S.y0+2*.06),Ae(S.a1+.06/2,(S.y0+S.y1)/2,.06,S.y1-S.y0+2*.06),Ae(ve,S.y0-.06/2,he+2*.06,.06),Ae(ve,S.y1+.06/2,he+2*.06,.06),Ae(ve,S.y0-.1,he+.3,.05)}for(const S of n.statics)S.kind==="screen"&&A.slab("steelDark",S.x0-(S.x1-S.x0>.2?.03:0),S.y0-.03,S.z0-(S.z1-S.z0>.2?.03:0),S.x1+(S.x1-S.x0>.2?.03:0),S.y1+.03,S.z1+(S.z1-S.z0>.2?.03:0),sn),S.kind==="cabinet"&&A.slab(S.mat,S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,sn);for(const S of n.parts)if(S.hinge){const U=S.hinge,q=U.sg;((pe,ue,ve)=>{for(const he of U.ys){const Ae=(U.along==="x"?U.at[0]:U.at[2])+pe,se=U.along==="x"?U.at[2]:U.at[0],fe=se-q*.036,Ie=fe+q*ve;U.along==="x"?A.slab("steel",Ae-ue/2,U.at[1]+he-.05,Math.min(fe,Ie),Ae+ue/2,U.at[1]+he+.05,Math.max(fe,Ie),sn):A.slab("steel",Math.min(fe,Ie),U.at[1]+he-.05,Ae-ue/2,Math.max(fe,Ie),U.at[1]+he+.05,Ae+ue/2,sn)}})(U.side===0?-.006:.006,.012,.04)}for(const S of n.joints)S.kind==="rivet"&&A.box("steelDark",S.at[0],S.at[1],S.at[2],.05,.05,.05,sn);for(const S of n.fixtures)A.box("steelDark",S.x,S.y-.04,S.z,S.w+.1,.08,S.l+.1,sn);for(const S of n.statics)if(S.kind==="shelf"&&A.slab(S.mat||"steel",S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,{bevel:.006}),S.kind==="pipe"){const U={W:[S.off,null],E:[l-S.off,null],S:[null,S.off],N:[null,o-S.off]}[S.side],q=ie=>U[0]!==null?[U[0],S.y,ie]:[ie,S.y,U[1]];A.pipe(S.mat==="copper"?"copper":S.mat,q(S.a0),q(S.a1),S.r,{seg:10});for(let ie=S.a0+.25;ie<S.a1;ie+=1){const pe=q(ie),ue={W:[0,null],E:[l,null],S:[null,0],N:[null,o]}[S.side];ue[0]!==null?A.slab("steelDark",Math.min(ue[0],pe[0]),S.y-.02,ie-.03,Math.max(ue[0],pe[0]),S.y+.02,ie+.03,sn):A.slab("steelDark",ie-.03,S.y-.02,Math.min(ue[1],pe[2]),ie+.03,S.y+.02,Math.max(ue[1],pe[2]),sn)}}for(const S of n.hatches){const q=y.find(ie=>ie.id===S.id);A.slab("steel",S.x0-.05,-.004,S.z0-.05,S.x1+.05,.006,S.z0,sn),A.slab("steel",S.x0-.05,-.004,S.z1,S.x1+.05,.006,S.z1+.05,sn),A.slab("steel",S.x0-.05,-.004,S.z0,S.x0,.006,S.z1,sn),A.slab("steel",S.x1,-.004,S.z0,S.x1+.05,.006,S.z1,sn);for(const[ie,pe,ue,ve]of[[q.x0,q.x1,q.z0,q.z0+.012],[q.x0,q.x1,q.z1-.012,q.z1],[q.x0,q.x0+.012,q.z0,q.z1],[q.x1-.012,q.x1,q.z0,q.z1]])A.slab("steelDark",ie,q.y0,ue,pe,-.004,ve,sn);A.slab("steelDark",q.x0,q.y0,q.z0,q.x1,q.y0+.012,q.z1,sn)}for(const S of n.panels){const U=ia(S),q={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]}[S.face],ie=.012;for(const[pe,ue]of[["x",0],["y",1],["z",2]]){const ve=U[pe+"0"],he=U[pe+"1"],Ae=(se,fe)=>{const Ie={...U};Ie[pe+"0"]=se,Ie[pe+"1"]=fe,A.slab("steelDark",Ie.x0,Ie.y0,Ie.z0,Ie.x1,Ie.y1,Ie.z1,{bevel:0})};if(q[ue]){const se=q[ue]>0?ve:he;Ae(se-ie/2,se+ie/2)}else Ae(ve,ve+ie),Ae(he-ie,he)}}const z=A.build(v);z.userData.room=n.id,g.add(z);const V=new Sv(t,{spots:3,points:3});s.spots&&V.setTier(s);const H=new Map;for(const S of n.lights)H.set(S.id,V.add({...S,pos:S.pos.slice(),to:S.to.slice(),reach:30}));for(const S of n.portals){const U={W:[-1.2,S.y1-.2,(S.a0+S.a1)/2],E:[l+1.2,S.y1-.2,(S.a0+S.a1)/2],S:[(S.a0+S.a1)/2,S.y1-.2,-1.2],N:[(S.a0+S.a1)/2,S.y1-.2,o+1.2]}[S.side];V.add({kind:"point",pos:U,color:a.stub.light,power:3,dist:5,reach:30})}if(c>5)for(let S=1.6;S<c-1;S+=3.2)V.add({kind:"point",pos:[l/2,S,o-.25],color:13623551,power:4,dist:6,reach:30});V.add({kind:"point",pos:[l/2,.4,o/2],color:16724e3,power:1.6,dist:9,reach:30,prio:.5,name:"emergency"});const Q=new Map;for(const S of n.fixtures){const U=n.lights.find(ie=>ie.id===S.id),q=new Et(new Vt(S.w-.06,.02,S.l-.06),U&&U.color===16765600?d.lampWarm:d.lamp);Yt(q,[S.x,S.y-.09,S.z]),g.add(q),Q.set(S.id,{m:q,on:q.material})}const G=new Map,j=new Map,de=Zf(),te=S=>{if(j.has(S))return j.get(S);const U=Q_[S]??(Yo[S]?Yo[S][1]:9080726),q=["steel","steelDark","O2","N2","H2"].includes(S),ie=new mn({color:U,roughness:q?.45:.7,metalness:q?.7:.1,map:q?de.metal.map:de.paint.map,normalMap:q?de.metal.normalMap:de.paint.normalMap});return j.set(S,ie),ie},Ce={wood:["#b98d55","#7d5a30","#d9b27a"],board:["#cbb488","#8f7a52","#e6d4a8"],metal:["#9aa3ab","#5c646c","#dfe6ea"]},ae=new Map;function Me(S){if(ae.has(S))return ae.get(S);const[U,q,ie]=Ce[S],pe=or(128,128,(ue,ve,he)=>{ue.fillStyle=U,ue.fillRect(0,0,ve,he);let Ae=7;const se=()=>(Ae=Ae*16807%2147483647,Ae/2147483647);if(S==="metal")for(let fe=0;fe<260;fe++)ue.fillStyle=se()<.5?q:ie,ue.globalAlpha=.12+se()*.25,ue.fillRect(se()*ve,Math.floor(se()*he),10+se()*50,1);else for(let fe=0;fe<420;fe++)ue.fillStyle=se()<.6?q:ie,ue.globalAlpha=.2+se()*.4,S==="wood"?ue.fillRect(se()*ve,se()*he,1+se()*2,8+se()*26):ue.fillRect(se()*ve,se()*he,2+se()*6,1+se()*3);ue.globalAlpha=1});return pe&&(pe.wrapS=pe.wrapT=kr,M.push(pe)),ae.set(S,pe),pe}const ge=S=>["steel","steelDark","copper","glass"].includes(S)?"metal":S==="white"?"board":"wood",De=new Map;function Xe(S){if(De.has(S))return De.get(S);const U=te(S).clone(),q=Me(ge(S));return U.onBeforeCompile=ie=>{ie.uniforms.uCutMap={value:q},ie.vertexShader=`attribute float aCut;
varying float vCut;
varying vec2 vCutUv;
`+ie.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vCut = aCut; vCutUv = uv;`),ie.fragmentShader=`uniform sampler2D uCutMap;
varying float vCut;
varying vec2 vCutUv;
`+ie.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if (vCut > 0.5) diffuseColor.rgb = texture2D(uCutMap, vCutUv).rgb;`)},U.customProgramCacheKey=()=>"roomcut",De.set(S,U),U}function _e(S){const U=[],q=[],ie=[],pe=[],ue=new St,ve=new le;for(const{poly:Ae,m:se}of S){se&&ue.getNormalMatrix(se);for(const fe of Ae.faces){const Ie=ve.set(...fe.n);se&&Ie.applyMatrix3(ue).normalize();const Ze=Ie.x,Ke=Ie.y,ht=Ie.z;for(let tt=1;tt+1<fe.v.length;tt++)for(const nt of[fe.v[0],fe.v[tt],fe.v[tt+1]])ve.set(nt[0],nt[1],nt[2]),se&&ve.applyMatrix4(se),U.push(ve.x,ve.y,ve.z),q.push(Ze,Ke,ht),ie.push(nt[3],nt[4]),pe.push(fe.cut?1:0)}}const he=new rn;return he.setAttribute("position",new wt(U,3)),he.setAttribute("normal",new wt(q,3)),he.setAttribute("uv",new wt(ie,2)),he.setAttribute("aCut",new wt(pe,1)),he}const Ne=new Map;let Fe=!1;const Ge=new Set;function Ue(S){let U;if(S.shape==="cyl"){const ie=S.h[0],pe=S.h[1],ue=[new _i(ie,ie,pe*2-.1,18,1),new ss(ie,18,8,0,Math.PI*2,0,An),new _i(.025,.03,.08,10)];ue[1].translate(0,pe-.05,0),ue[2].translate(0,pe+.03,0),U=new rn;const ve=ue.map(fe=>fe.toNonIndexed()),he=[],Ae=[],se=[];for(const fe of ve)he.push(...fe.attributes.position.array),Ae.push(...fe.attributes.normal.array),se.push(...fe.attributes.uv.array);U.setAttribute("position",new wt(he,3)),U.setAttribute("normal",new wt(Ae,3)),U.setAttribute("uv",new wt(se,2))}else{const ie=S.h.map(pe=>pe.toFixed(3)).join(",");U=G.get(ie),U||(U=new Vt(S.h[0]*2,S.h[1]*2,S.h[2]*2),U.setAttribute("aCut",new wt(new Float32Array(U.attributes.position.count),1))),G.set(ie,U)}const q=new Et(U,Hl.has(S.kind)?Xe(S.mat||S.kind):te(S.mat||S.kind));return q.castShadow=!0,q.receiveShadow=!0,q.userData.part=S.id,q.userData.prefab=S.prefab,g.add(q),Ne.set(S.id,q),q}function Ye(S,U){const q=S.hinge,ie=q.along==="x",pe=ie?S.h[0]:S.h[2],ue=S.h[1],ve=q.sg,he=S.h[ie?2:0],Ae=q.side===0?1:-1,se=je=>{const Rt=[],Kt=[],Jt=[];for(const Ci of je){const qi=Ci.toNonIndexed();Rt.push(...qi.attributes.position.array),Kt.push(...qi.attributes.normal.array),Jt.push(...qi.attributes.uv.array)}const jn=new rn;return jn.setAttribute("position",new wt(Rt,3)),jn.setAttribute("normal",new wt(Kt,3)),jn.setAttribute("uv",new wt(Jt,2)),jn},fe=(je,Rt,Kt,Jt,jn,Ci)=>{const qi=ie?new Vt(Jt,jn,Ci):new Vt(Ci,jn,Jt);return qi.translate(ie?je:Kt,Rt,ie?Kt:je),qi},Ie=ve*(he+.004),Ze=.035,Ke=se([fe(0,ue-Ze,Ie,2*pe,2*Ze,.008),fe(0,-ue+Ze,Ie,2*pe,2*Ze,.008),fe(-pe+Ze,0,Ie,2*Ze,2*ue,.008),fe(pe-Ze,0,Ie,2*Ze,2*ue,.008)]),ht=new Et(Ke,U.material);ht.castShadow=!1,ht.receiveShadow=!0,U.add(ht);const tt=ie?q.at[0]-S.p[0]:q.at[2]-S.p[2];ie?q.at[2]-S.p[2]:q.at[0]-S.p[0];const nt=[fe(Ae*(pe-.07),.05,ve*(he+.035),.018,.16,.018),fe(Ae*(pe-.07),.12,ve*(he+.018),.014,.014,.036),fe(Ae*(pe-.07),-.02,ve*(he+.018),.014,.014,.036)];for(const je of q.ys)nt.push(fe(tt+Ae*.035,je,ve*(he+.004),.06,.09,.006));const bt=new Et(se(nt),te("yellow"));bt.castShadow=!1,bt.receiveShadow=!0,U.add(bt)}for(const S of n.parts){const U=Ue(S);S.hinge&&Ye(S,U),m.adopt(U)}const dt=new Map;for(const S of n.doors){if(n.parts.some(ie=>ie.prefab===S.id&&ie.kind==="door"))continue;const U=S.box,q=new Et(new Vt(U.x1-U.x0,U.y1-U.y0,U.z1-U.z0),te(S.kind==="sealed"?"red":"steelDark"));q.castShadow=!0,q.receiveShadow=!0,q.userData.door=S.id,g.add(q),m.adopt(q),dt.set(S.id,{m:q,d:S})}const $e=new Map,st=a.wallT;for(const S of n.portals){const U=S.a1-S.a0,q=S.along==="z"?new Vt(st+.1,.012,U):new Vt(U,.012,st+.1),ie={W:[-st/2,(S.a0+S.a1)/2],E:[l+st/2,(S.a0+S.a1)/2],S:[(S.a0+S.a1)/2,-st/2],N:[(S.a0+S.a1)/2,o+st/2]}[S.side],pe=S.y0>0,ue=pe?S.along==="z"?new Vt(.05,.16,U):new Vt(U,.16,.05):q,ve=new Et(ue,pe?d.lampWarm:te("yellow"));ve.receiveShadow=!0,Yt(ve,pe?S.along==="z"?[S.side==="W"?.02:l-.02,S.y0-.09,ie[1]]:[ie[0],S.y0-.09,S.side==="S"?.02:o-.02]:[ie[0],.006,ie[1]]),g.add(ve),$e.set(S.id,ve)}const gt=new mn({color:10470616,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),et=new Map;for(const S of n.windows){const U=n.statics.find(ie=>ie.id===S.id),q=new Et(new Vt(U.x1-U.x0,U.y1-U.y0,U.z1-U.z0),gt);Yt(q,[(U.x0+U.x1)/2,(U.y0+U.y1)/2,(U.z0+U.z1)/2]),q.userData.window=S.id,g.add(q),et.set(S.id,q)}const Pt=or(512,256,(S,U,q)=>{S.fillStyle="#01030a",S.fillRect(0,0,U,q);for(let ie=0;ie<260;ie++){const pe=Math.random();S.fillStyle=`rgba(${200+pe*55},${210+pe*45},255,${.3+pe*.7})`,S.fillRect(Math.random()*U,Math.random()*q,pe>.92?2:1,pe>.92?2:1)}});for(const S of n.windows){const U=new Et(new ki((S.a1-S.a0)*3,(S.y1-S.y0)*3),new bs({map:Pt,toneMapped:!1})),q=3,ie={W:[-q,null],E:[l+q,null],S:[null,-q],N:[null,o+q]}[S.side],pe=(S.a0+S.a1)/2,ue=(S.y0+S.y1)/2,ve=ie[0]!==null?[ie[0],ue,pe]:[pe,ue,ie[1]],he={W:An,E:-An,S:0,N:Math.PI}[S.side];Yt(U,ve,[0,Math.sin(he/2),0,Math.cos(he/2)]),g.add(U)}const Mt=new Map;for(const S of n.texts){const U=n.statics.find(se=>se.id===S.id)||(n.screenBoxes||[]).find(se=>se.id===S.id),q=n.prefabOf[S.id],ie=q.wall,pe={W:An,E:-An,S:0,N:Math.PI}[ie],ue=.004,ve={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[ie],he=ie==="W"?U.x1:ie==="E"?U.x0:(U.x0+U.x1)/2,Ae=ie==="S"?U.z1:ie==="N"?U.z0:(U.z0+U.z1)/2;if(S.kind==="screen"){const se=Xu(f[S.key],S.w,S.h,!0),fe=new Et(new ki(S.w,S.h),new bs({map:se,toneMapped:!1,color:16777215}));Yt(fe,[he+ve[0]*ue,(U.y0+U.y1)/2,Ae+ve[1]*ue],[0,Math.sin(pe/2),0,Math.cos(pe/2)]),fe.userData.screen=S.id,g.add(fe),Mt.set(S.id,{m:fe,texOn:se,texOff:Xu(null,S.w,S.h,!1),texBad:e1(S.w,S.h),t:S,at:[he+ve[0]*ue,(U.y0+U.y1)/2,Ae+ve[1]*ue],yaw:[0,Math.sin(pe/2),0,Math.cos(pe/2)],body:n.parts.some(Ie=>Ie.id===S.id&&Ie.kind==="monitor")?S.id:null,home:[(U.x0+U.x1)/2,(U.y0+U.y1)/2,(U.z0+U.z1)/2]}),se&&M.push(se)}else{const se=t1(f[S.key]),fe=new Et(new ki(.21,.3),new mn({map:se,roughness:.9,metalness:0,emissive:2761750,emissiveIntensity:.4}));Yt(fe,[he+ve[0]*ue,(U.y0+U.y1)/2,Ae+ve[1]*ue],[0,Math.sin(pe/2),0,Math.cos(pe/2)]),fe.userData.note=S.id,g.add(fe),Mt.set(S.id,{m:fe,note:!0,t:S})}}const At=new Map,_t=new Map;for(const S of n.statics.filter(U=>U.kind==="breaker")){const U=new Et(new Vt(.05,.16,.05),te("red")),q=n.prefabOf[S.prefab],ie={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[q.wall],pe=q.wall==="W"?S.x1:q.wall==="E"?S.x0:(S.x0+S.x1)/2,ue=q.wall==="S"?S.z1:q.wall==="N"?S.z0:(S.z0+S.z1)/2;U.userData.base=[pe+ie[0]*.04,(S.y0+S.y1)/2,ue+ie[1]*.04],U.userData.side=q.wall;const ve=new Et(new Vt(q.wall==="W"||q.wall==="E"?.005:S.x1-S.x0,.04,q.wall==="W"||q.wall==="E"?S.z1-S.z0:.005),te("yellow"));Yt(ve,[pe+ie[0]*.003,S.y1-.05,ue+ie[1]*.003]),g.add(ve),g.add(U),At.set(S.prefab,U);const he=new Et(new Vt(S.x1-S.x0,S.y1-S.y0,S.z1-S.z0),te("steelDark"));Yt(he,[(S.x0+S.x1)/2,(S.y0+S.y1)/2,(S.z0+S.z1)/2]),he.castShadow=!0,he.receiveShadow=!0,g.add(he),_t.set(S.prefab,he)}const Ht=new Map;for(const S of n.hatches){const U=n1(S.number),q=new Et(new Vt(S.x1-S.x0-.02,.03,S.z1-S.z0-.02),new mn({map:U,roughness:.6,metalness:.5}));q.receiveShadow=!0,q.userData.hatch=S.id,g.add(q),Ht.set(S.id,{m:q,h:S})}const He=new Et(new ki(.85,.85),d.glowWarm);He.visible=!1,g.add(He);const qe={plate:new mn({color:8094344,metalness:.55,roughness:.5,vertexColors:!0}),bolt:new mn({color:11910338,metalness:.8,roughness:.35}),head:new mn({color:2369323,metalness:.4,roughness:.5})},ot=(()=>{const S=Zt.w,U=.03,q=[[S,S,.018,0,0,.009,8094344]];for(const se of[-1,1])q.push([S+2*U,U,.004,0,se*(S/2+U/2),.002,14856732]),q.push([U,S,.004,se*(S/2+U/2),0,.002,14856732]);const ie=[],pe=[],ue=[],ve=[],he=new vt;for(const[se,fe,Ie,Ze,Ke,ht,tt]of q){const nt=new Vt(se,fe,Ie).toNonIndexed();nt.translate(Ze,Ke,ht),ie.push(...nt.attributes.position.array),pe.push(...nt.attributes.normal.array),ve.push(...nt.attributes.uv.array),he.set(tt);for(let bt=0;bt<nt.attributes.position.count;bt++)ue.push(he.r/.48,he.g/.51,he.b/.53)}const Ae=new rn;return Ae.setAttribute("position",new wt(ie,3)),Ae.setAttribute("normal",new wt(pe,3)),Ae.setAttribute("uv",new wt(ve,2)),Ae.setAttribute("color",new wt(ue,3)),Ae})(),ut=(()=>{const S=Zt.w,U=.035,q=[[S,U,.02,0,S/2-U/2,.01],[S,U,.02,0,-S/2+U/2,.01],[U,S,.02,S/2-U/2,0,.01],[U,S,.02,-S/2+U/2,0,.01]];for(let se=0;se<5;se++)q.push([S-2*U,.022,.012,0,-S/2+U+(se+.5)*(S-2*U)/5,.012,!0]);const ie=[],pe=[],ue=[],ve=[],he=new vt(6120555);for(const[se,fe,Ie,Ze,Ke,ht,tt]of q){const nt=new Vt(se,fe,Ie).toNonIndexed();tt&&nt.rotateX(.6),nt.translate(Ze,Ke,ht),ie.push(...nt.attributes.position.array),pe.push(...nt.attributes.normal.array),ve.push(...nt.attributes.uv.array);for(let bt=0;bt<nt.attributes.position.count;bt++)ue.push(he.r/.48,he.g/.51,he.b/.53)}const Ae=new rn;return Ae.setAttribute("position",new wt(ie,3)),Ae.setAttribute("normal",new wt(pe,3)),Ae.setAttribute("uv",new wt(ve,2)),Ae.setAttribute("color",new wt(ue,3)),Ae})(),ne=new Map,pt=S=>{if(S&&S.tile){const U=Oo(S),q=U.map(ie=>ie.toFixed(3)).join();if(!ne.has(q)){const ie=new Vt(U[0]*2,U[1]*2,U[2]*2);ie.setAttribute("color",new wt(new Float32Array(ie.attributes.position.count*3).fill(1),3)),ne.set(q,ie)}return ne.get(q)}return S&&S.panel==="vent"?ut:ot},at=(S,U)=>n.panels.find(q=>q.id===U)||S.tileOf(U),J={"+y":[-An,0],"-y":[An,0],"+x":[0,An],"-x":[0,-An],"+z":[0,0],"-z":[0,Math.PI]},X=new Map;for(const S of n.panels){const U=new Et(pt(S),qe.plate),[q,ie]=J[S.face],pe=new En(q,ie,0,"YXZ"),ue=new dn().setFromEuler(pe),ve={"+y":[0,.003,0],"-y":[0,-.003,0],"+x":[.003,0,0],"-x":[-.003,0,0],"+z":[0,0,.003],"-z":[0,0,-.003]}[S.face];Yt(U,[S.x+ve[0],S.y+ve[1],S.z+ve[2]],[ue.x,ue.y,ue.z,ue.w]),U.receiveShadow=!0,U.userData.panel=S.id,g.add(U),m.adopt(U),X.set(S.id,{m:U,q:[ue.x,ue.y,ue.z,ue.w]})}const me=new ni(new _i(Zt.bolt*.6,Zt.bolt*.72,.014,6),qe.head,Math.max(1,n.panels.length*4));me.count=n.panels.length*4,g.add(me);const ye=n.tiles||[];ye.filter(S=>!S.hull);const be=new ni(new _i(.017,.021,.012,6),qe.head,Math.max(1,ye.length*4));be.castShadow=!1,be.frustumCulled=!1,g.add(be);const F=new le(0,1,0),P=new le;let ee="";function we(S){const U=S.S,q=`${U.evN}:${U.carveN||0}`;if(q===ee)return;ee=q;let ie=0;for(const pe of ye){if(pe.hull&&!(U.openTiles.includes(pe.tileOf)&&!U.hulls.has(pe.id)))continue;const ue=S.panels.view(pe.id);if(ue.plate==="on")for(let ve=0;ve<4;ve++){if(ue.bolts[ve])continue;const he=ko(pe,ve),Ae=Zs(pe);ce.position.copy(Vn(he[0]-Ae[0]*.014,he[1]-Ae[1]*.014,he[2]-Ae[2]*.014,Xa)),ce.quaternion.copy(ys(he[2])).multiply(Wl.setFromUnitVectors(F,P.set(Ae[0],Ae[1],Ae[2]))),ce.scale.setScalar(1),ce.updateMatrix(),be.setMatrixAt(ie++,ce.matrix)}}be.count=ie,be.instanceMatrix.needsUpdate=!0,Te!==(U.carveN||0)&&(Te=U.carveN||0,O(S),Ve=!0)}let Te=0;const Be={pad:[new Vt(1,1,1),"pad"],tray:[new Vt(1,1,1),"steelDark"],jbox:[new Vt(1,1,1),"yellow"],tubeC:[new _i(.5,.5,1,8),"copper"],tubeS:[new _i(.5,.5,1,8),"steel"]},Pe={};for(const S of Object.keys(Be)){const U=new ni(Be[S][0],te(Be[S][1]),160);U.frustumCulled=!1,U.castShadow=!1,U.receiveShadow=!0,U.visible=!1,U.count=0,g.add(U),Pe[S]=U}function re(S){const U={};for(const q of Object.keys(Be))U[q]=0;for(const q of n.parts){if(!q.fill)continue;const ie=S.phys.pose(q.id);if(!ie)continue;const pe=q.kind==="tube"?q.mat==="copper"?"tubeC":"tubeS":q.kind;if(U[pe]>=160)continue;Yt(ce,ie.p,ie.q);const ue=q.h;if(q.kind==="tube"){const ve=ue.indexOf(Math.max(...ue));ve===0&&ce.quaternion.multiply(wo.setFromAxisAngle(E,-An)),ve===2&&ce.quaternion.multiply(wo.setFromAxisAngle(P.set(1,0,0),An));const he=Math.min(...ue)*2;ce.scale.set(he,Math.max(...ue)*2,he)}else ce.scale.set(ue[0]*2,ue[1]*2,ue[2]*2);ce.updateMatrix(),Pe[pe].setMatrixAt(U[pe]++,ce.matrix)}for(const q of Object.keys(Be))Pe[q].count=U[q],Pe[q].visible=U[q]>0,U[q]&&(Pe[q].instanceMatrix.needsUpdate=!0)}const w=new Map;function B(S){for(const[U]of S.S.hulls){if(w.has(U))continue;const q=S.S.windows.get(U),ie=new Et(new ki((q.a1-q.a0)*6,(q.y1-q.y0)*6),new bs({map:Pt,toneMapped:!1})),pe=3,ue={W:[-pe,null],E:[l+pe,null],S:[null,-pe],N:[null,o+pe]}[q.side],ve=(q.a0+q.a1)/2,he=(q.y0+q.y1)/2,Ae={W:An,E:-An,S:0,N:Math.PI}[q.side];Yt(ie,ue[0]!==null?[ue[0],he,ve]:[ve,he,ue[1]],[0,Math.sin(Ae/2),0,Math.cos(Ae/2)]),g.add(ie),w.set(U,ie)}}const I={live:new mn({color:12071978,roughness:.5,metalness:.1}),dead:new mn({color:2761252,roughness:.8})};let K=null;function $(S=new Set,U={}){K&&(g.remove(K),K.geometry.dispose());const q=new ai;for(const pe of n.cables){const ue=pe.pts,ve=U[pe.id];for(let he=1;he<ue.length;he++){let Ae=ue[he-1],se=ue[he];if(ve&&S.has(pe.id)&&Math.abs((Ae[0]===se[0]?Ae[0]:ve[0])-ve[0])<.001&&Math.abs((Ae[2]===se[2]?Ae[2]:ve[2])-ve[2])<.001&&ve[0]>=Math.min(Ae[0],se[0])-.001&&ve[0]<=Math.max(Ae[0],se[0])+.001&&ve[2]>=Math.min(Ae[2],se[2])-.001&&ve[2]<=Math.max(Ae[2],se[2])+.001){const Ie=[se[0]-Ae[0],0,se[2]-Ae[2]],Ze=Math.hypot(Ie[0],Ie[2])||1,Ke=[Ie[0]/Ze*.04,0,Ie[2]/Ze*.04];q.pipe("rubber",Ae,[ve[0]-Ke[0],ve[1],ve[2]-Ke[2]],.022,{seg:8}),q.pipe("rubber",[ve[0]+Ke[0],ve[1],ve[2]+Ke[2]],se,.022,{seg:8});continue}q.pipe("rubber",Ae,se,.022,{seg:8})}}const ie=q.build({cloth:I.live});K=ie.children[0]||null,K&&(ie.remove(K),K.castShadow=!1,g.add(K))}$(),new zt;const ce=new on;let xe="",Z="",Ee=0,Ve=!1;const Re=j_((S,U)=>V.touch(S,U),r),We=[],ke=new mn({color:11121079,roughness:.45,metalness:.3,emissive:2759180,emissiveIntensity:.8}),ze=Ui(16756832,5),rt=Math.max(1,n.joints.filter(S=>S.kind==="hinge").length),it=Math.max(1,n.joints.filter(S=>S.kind!=="hinge"&&S.kind!=="rivet").length),Dt=new ni(new _i(.013,.013,.1,10),te("yellow"),rt),qt=new ni(new ss(.011,8,6),qe.bolt,it),Ft=new ni(new ss(.021,12,8),Ui(16753722,6),64);for(const S of[Dt,qt,Ft])S.frustumCulled=!1,S.castShadow=!1,S.visible=!1,S.count=0,g.add(S);let Je=[];const Gt=S=>{Je=S},ct=120,lt=new ni(new ss(.016,6,4),Ui(16760944,9),ct);lt.frustumCulled=!1,lt.castShadow=!1,lt.visible=!1,lt.count=0,g.add(lt);function kt(S){const U=S.S;let q=0;for(const ie of U.sparks){const pe=U.t-ie.t;if(!(pe<0||pe>.9))for(let ue=0;ue<ie.n&&q<ct;ue++){const ve=Ie=>{const Ze=Math.sin((ue+1)*12.9898+ie.seed*78.233+Ie*37.719)*43758.5453;return Ze-Math.floor(Ze)},he=ve(0)*Math.PI*2,Ae=.6+ve(1)*2.2,se=-.5+ve(2)*2.6,fe=.35+ve(3)*.55;pe>fe||(Yt(ce,[ie.at[0]+Math.cos(he)*Ae*pe,ie.at[1]+se*pe-4.9*pe*pe,ie.at[2]+Math.sin(he)*Ae*pe],null),ce.scale.setScalar(1.2-pe/fe),ce.updateMatrix(),lt.setMatrixAt(q++,ce.matrix))}}lt.count=q,lt.visible=q>0,q&&(lt.instanceMatrix.needsUpdate=!0)}function $t(S,U){const q=(ve,he,Ae,se,fe)=>{Yt(ce,Ae,se),ce.scale.setScalar(fe),ce.updateMatrix(),ve.setMatrixAt(he,ce.matrix)};let ie=0,pe=0,ue=0;for(const ve of S.S.joints.values())Ge.has(ve.prefab)||(ve.kind==="hinge"&&ie<rt?q(Dt,ie++,S.cutter.worldAt(ve),null,1):ve.kind==="dowel"&&pe<it&&q(qt,pe++,S.cutter.worldAt(ve),null,1));for(const ve of Je)ue<64&&q(Ft,ue++,ve.at,null,ve.hot?1.35+.25*Math.sin(U*9):.85);for(const[ve,he]of[[Dt,ie],[qt,pe],[Ft,ue]])ve.count=he,ve.visible=he>0,he&&(ve.instanceMatrix.needsUpdate=!0)}const hn=new ss(.0075,8,6),In=480,Ai=96,pi=new ni(hn,ke,In),Dn=new ni(new ss(.006,6,4),ze,Ai);for(const S of[pi,Dn])S.frustumCulled=!1,S.castShadow=!1,S.visible=!1,S.count=0,g.add(S);const Xi=480,pn=new ni(new Vt(1,1,1),Ui(5832602,4),Xi),Cs=Ui(13623551,2.2),ur=pn.material;pn.frustumCulled=!1,pn.castShadow=!1,pn.visible=!1,pn.count=0,g.add(pn);const Ri=new le,x=new le,E=new le(0,0,1),_=new le,C={ok:{k:.0075,dash:0,gap:0},short:{k:.0035,dash:.018,gap:.016}};let D="";function W(S){const U=S.cutter.preview?S.cutter.preview():null,q=U&&S.phys.pose(U.id),ie=C[U&&U.ok?"ok":"short"];let pe=0;const ue=(ve,he)=>{const Ae=ve.distanceTo(he);Ae<1e-4||pe>=Xi||(ce.position.copy(ve).add(he).multiplyScalar(.5),ce.quaternion.setFromUnitVectors(E,_.copy(he).sub(ve).normalize()),ce.scale.set(ie.k,ie.k,Ae),ce.updateMatrix(),pn.setMatrixAt(pe++,ce.matrix))};if(q)for(const[ve,he]of U.plan){const Ae=tn(q,ve),se=tn(q,he);if(Vn(Ae[0],Ae[1],Ae[2],Ri),Vn(se[0],se[1],se[2],x),!ie.dash){ue(Ri,x);continue}const fe=Ri.distanceTo(x),Ie=ie.dash+ie.gap,Ze=Ri.clone(),Ke=x.clone();for(let ht=0;ht<fe&&pe<Xi;ht+=Ie)ue(Ri.copy(Ze).lerp(Ke,ht/fe),x.copy(Ze).lerp(Ke,Math.min(fe,ht+ie.dash)/fe))}pn.material=U&&U.ok?ur:Cs,D=pe?U.ok?"ok":"short":"",pn.count=pe,pn.visible=pe>0,pe&&(pn.instanceMatrix.needsUpdate=!0)}function N(S){const U=S.S;for(const[Ae,se]of U.pieces)if(!Ne.has(Ae)){const fe=new Et(_e([{poly:se.poly}]),Xe(se.mat));fe.castShadow=!0,fe.receiveShadow=!0,fe.userData.part=Ae,fe.userData.prefab=se.prefab,fe.userData.piece=!0,g.add(fe),m.adopt(fe),Ne.set(Ae,fe)}for(const[Ae,se]of Ne)se.userData.piece&&!U.pieces.has(Ae)&&(m.drop(se),g.remove(se),se.geometry.dispose(),Ne.delete(Ae));if(U.merged.length!==Ee){Ee=U.merged.length,Ve=!0;for(const fe of We.splice(0))g.remove(fe),fe.geometry.dispose();const Ae=new Map,se=new on;for(const fe of U.merged){Yt(se,fe.p,fe.q),se.updateMatrix();const Ie=Xe(fe.mat);Ae.has(Ie)||Ae.set(Ie,[]),Ae.get(Ie).push({poly:fe.poly,m:se.matrix.clone()})}for(const[fe,Ie]of Ae){const Ze=new Et(_e(Ie),fe);Ze.receiveShadow=!0,Ze.castShadow=!0,g.add(Ze),We.push(Ze)}}const q=(Ae,se,fe)=>{ce.position.copy(Vn(fe[0],fe[1],fe[2],Xa)),ce.quaternion.identity(),ce.scale.setScalar(1),ce.updateMatrix(),Ae.setMatrixAt(se,ce.matrix)};let ie=0;const pe=(Ae,se)=>{const fe=S.phys.pose(Ae);if(fe)for(let Ie=0;Ie<se.length;Ie++){const Ze=se[Ie],Ke=se[Ie+1]||Ze,ht=Math.hypot(Ze[0]-Ke[0],Ze[1]-Ke[1],Ze[2]-Ke[2]),tt=Math.max(1,Math.round(ht/.004));for(let nt=0;nt<tt&&ie<In;nt++)q(pi,ie++,tn(fe,[0,1,2].map(bt=>Ze[bt]+(Ke[bt]-Ze[bt])*nt/tt)))}};for(const[,Ae]of U.beads)pe(Ae.a,Ae.pts);pi.count=ie,pi.visible=ie>0,ie&&(pi.instanceMatrix.needsUpdate=!0),ie=0;const ue=U.stroke,ve=U.weld,he=ue?S.phys.pose(ue.id):ve?S.phys.pose(ve.a):null;if(W(S),ue&&he){const Ae=Math.max(1,Math.ceil(ue.path.length/Ai));for(let se=0;se<ue.path.length&&ie<Ai;se+=Ae)q(Dn,ie++,tn(he,ue.path[se]))}else if(ve&&he)for(const Ae of ve.path)ie<Ai&&q(Dn,ie++,tn(he,Ae));Dn.count=ie,Dn.visible=ie>0,ie&&(Dn.instanceMatrix.needsUpdate=!0)}function k(S,U,q,ie){const pe=S.S,ue=S.phys;N(S),$t(S,U),kt(S),we(S),re(S),B(S);for(const[se,fe]of Mt)if(fe.body){const Ie=ue.pose(se);if(!Ie){fe.m.visible=!1;continue}fe.m.visible=!Ge.has(se);const Ze=tn(Ie,[0,1,2].map(nt=>fe.at[nt]-fe.home[nt])),Ke=new dn(...Ie.q).multiply(wo.set(...fe.yaw));Yt(fe.m,Ze,[Ke.x,Ke.y,Ke.z,Ke.w]);const ht=pe.screens.get(se),tt=ht&&ht.broken?"b":S.screenOn(se)?"1":"0";fe.st!==tt&&(fe.st=tt,fe.m.material.map=tt==="b"?fe.texBad:tt==="1"?fe.texOn:fe.texOff,fe.m.material.needsUpdate=!0)}for(const se of S.notes.ids()){const fe=Mt.get(se),Ie=S.notes.pose(se);if(fe)if(pe.noteHeld===se&&q&&ie){const Ze=Math.cos(ie.pitch),Ke=[-Math.sin(ie.yaw)*Ze,Math.sin(ie.pitch),-Math.cos(ie.yaw)*Ze],ht=[Math.cos(ie.yaw),0,-Math.sin(ie.yaw)],tt=new dn().setFromEuler(new En(ie.pitch,ie.yaw,0,"YXZ"));fe.m.visible=!0,Yt(fe.m,[0,1,2].map(nt=>q[nt]+Ke[nt]*.5+ht[nt]*.16-(nt===1?.14:0)),[tt.x,tt.y,tt.z,tt.w])}else fe.m.visible=!!Ie&&!Ge.has(se),Ie&&Yt(fe.m,Ie.p,Ie.q)}for(const[se,fe]of Ne){const Ie=ue.pose(se);if(!Ie||Ge.has(fe.userData.prefab)){fe.visible=!1;continue}fe.visible=!0,Yt(fe,Ie.p,Ie.q)}for(const[se]of pe.plates)if(!Ne.has(se)){const fe=new Et(pt(at(S,pe.plates.get(se))),qe.plate);fe.castShadow=!0,g.add(fe),m.adopt(fe),Ne.set(se,fe),fe.userData.part=se,fe.userData.plateLocal=!0}for(const[se,fe]of Ne)if(fe.userData.plateLocal){const Ie=ue.pose(se);if(!Ie){m.drop(fe),g.remove(fe),Ne.delete(se);continue}const Ze=at(S,pe.plates.get(se));if(Ze.tile){fe.visible=!0,Yt(fe,Ie.p,Ie.q);continue}const Ke=X.get(Ze.id).q,ht=new dn(...Ie.q).multiply(wo.set(...Ke));fe.visible=!0,Yt(fe,Ie.p,[ht.x,ht.y,ht.z,ht.w])}for(const[se,{m:fe,d:Ie}]of dt){const Ze=pe.doors.get(se),Ke=Ie.box,ht=Ze.open*((Ie.along==="z"?Ke.z1-Ke.z0:Ke.x1-Ke.x0)-.1);Yt(fe,[(Ke.x0+Ke.x1)/2+(Ie.along==="x"?ht:0),(Ke.y0+Ke.y1)/2,(Ke.z0+Ke.z1)/2+(Ie.along==="z"?ht:0)])}for(const[se,fe]of et)fe.visible=!pe.windows.get(se).broken;const ve=[...S.powered()].sort().join(",")+"|"+[...pe.breakers].map(([se,fe])=>se+fe).join(",");if(ve!==xe){xe=ve;for(const[se,fe]of H)fe.off=Fe||!S.isOn(se);for(const[se,fe]of Q)fe.m.material=S.isOn(se)?fe.on:d.lampOff;for(const[se,fe]of Mt)!fe.note&&!fe.body&&(fe.m.material.map=S.isOn(se)?fe.texOn:fe.texOff,fe.m.material.needsUpdate=!0);for(const[se,fe]of At){const Ie=pe.breakers.get(se)?-.5:.5,Ze=fe.userData.side;Yt(fe,fe.userData.base,Ze==="W"||Ze==="E"?[0,0,Math.sin(Ie/2),Math.cos(Ie/2)]:[Math.sin(Ie/2),0,0,Math.cos(Ie/2)])}}const he=[...pe.cablesCut].join(",");he!==Z&&(Z=he,$(pe.cablesCut,pe.cableCutAt||{}));for(const[se,{m:fe,h:Ie}]of Ht){const Ze=pe.hatchOpen.get(se)||0,Ke=Ie.x0+.01,ht=Ze*1.75,tt=(Ie.x0+Ie.x1)/2,nt=(Ie.z0+Ie.z1)/2,bt=(Ie.x1-Ie.x0)/2,je=[0,0,Math.sin(-ht/2),Math.cos(-ht/2)];if(Yt(fe,[Ke+Math.cos(ht)*bt,-.016-Math.sin(ht)*bt,nt],je),S.danger.has(se)){He.visible=Ze>.05;const Rt=new dn().setFromEuler(new En(-An,0,0));Yt(He,[tt,-.34,nt],[Rt.x,Rt.y,Rt.z,Rt.w])}}let Ae=0;for(const se of n.panels){const fe=S.panels.view(se.id),Ie=X.get(se.id);Ie.m.visible=fe.plate==="on";for(let Ze=0;Ze<4;Ze++){const Ke=fe.plate==="on"&&!fe.bolts[Ze],ht=Nl(se,Ze),[tt,nt]=J[se.face],bt={"+y":[0,1,0],"-y":[0,-1,0],"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]}[se.face],je=.0075;ce.position.copy(Vn(ht[0]+bt[0]*je,ht[1]+bt[1]*je,ht[2]+bt[2]*je,Xa)),ce.quaternion.copy(ys(ht[2])).multiply(Wl.setFromEuler(new En(tt+An,nt,0,"YXZ"))),ce.scale.setScalar(Ke?1:1e-4),ce.updateMatrix(),me.setMatrixAt(Ae++,ce.matrix)}}if(me.instanceMatrix.needsUpdate=!0,V.spots.some(se=>se.castShadow&&se.visible)){for(const[se,fe]of Ne)fe.castShadow&&Re.see(se,fe.visible?ue.pose(se):null);Re.sweep(se=>Ne.has(se)||se.startsWith("door:")||se.startsWith("lid:"));for(const[se]of dt){const fe=pe.doors.get(se),Ie=fe.box;Re.see("door:"+se,{p:[(Ie.x0+Ie.x1)/2+fe.open*(Ie.x1-Ie.x0),0,(Ie.z0+Ie.z1)/2+fe.open*(Ie.z1-Ie.z0)],q:[0,0,0,1]})}for(const[se,{h:fe}]of Ht)Re.see("lid:"+se,{p:[(fe.x0+fe.x1)/2,-(pe.hatchOpen.get(se)||0),(fe.z0+fe.z1)/2],q:[0,0,0,1]});Ve&&(Ve=!1,r.has("stillshadow")||V.touch(l/2,o/2))}m.sync(),V.update(q?q[0]:l/2,q?q[2]:o/2,U)}function oe(){const S=new Map,U=(q,ie)=>{ie&&(S.has(q)||S.set(q,[]),S.get(q).push(ie))};for(const q of n.keys){q.portal&&(U(q.id,(dt.get(q.id)||{}).m),U(q.id,$e.get(q.id)));for(const[se,fe]of Ne)fe.userData.prefab===q.id&&U(q.id,fe);const ie=Mt.get(q.id);ie&&U(q.id,ie.m);const pe=Ht.get(q.id);pe&&U(q.id,pe.m);const ue=et.get(q.id);ue&&U(q.id,ue);const ve=At.get(q.id);ve&&U(q.id,ve);const he=X.get(q.id);he&&U(q.id,he.m);const Ae=_t.get(q.id);Ae&&U(q.id,Ae)}return S}function Y(){let S=0,U=0;return g.traverse(q=>{if(q.isMesh&&q.visible&&!q.userData.batch){U++;const ie=q.geometry,pe=ie.index?ie.index.count/3:ie.attributes.position.count/3;S+=q.isInstancedMesh?pe*q.count:pe}}),{tris:Math.round(S),meshes:U,plan:D,planN:pn.count,...m.stats()}}function Se(){t.remove(g),g.traverse(S=>{S.isMesh&&S.geometry.dispose()});for(const S of M)S.dispose();for(const S of[...V.spots,...V.points])t.remove(S),S.target&&t.remove(S.target),S.shadow&&S.shadow.map&&S.shadow.map.dispose()}function Le(){Fe=!0;for(const S of V.defs)S.off=!0;g.traverse(S=>{S.isMesh&&S.material&&(S.material.isMeshBasicMaterial||S.material.userData.unlit)&&(S.visible=!1)}),z.traverse(S=>{S.isMesh&&S.material.userData.unlit&&(S.visible=!1)})}function Oe(S){for(const U of S){Ge.add(U);for(const q of oe().get(U)||[])q.visible=!1,q.userData.gateHidden=!0}}return{group:g,staticGroup:z,pool:V,update:k,keyMeshes:oe,stats:Y,dispose:Se,marks:Gt,shade:Re,partMesh:Ne,mats:v,darken:Le,hide:Oe,batch:m}}const ri={cutter:'<svg viewBox="0 0 40 40"><path d="M8 26 L22 12 L28 18 L14 32 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 10 l6 -4 M30 14 l6 -2 M24 6 l2 -4" stroke="#ffb060" stroke-width="2.4" stroke-linecap="round"/></svg>',jump:'<svg viewBox="0 0 40 40"><path d="M20 30 V10 M11 18 L20 9 L29 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',crouch:'<svg viewBox="0 0 40 40"><path d="M20 9 V29 M11 21 L20 30 L29 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 34 H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',kick:'<svg viewBox="0 0 40 40"><path d="M12 8 L16 22 L28 26 L30 31 L14 31 L8 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M31 14 l4 -3 M32 19 h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 40 40"><path d="M14 11 V29 M26 11 V29" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',full:'<svg viewBox="0 0 40 40"><path d="M9 16 V9 H16 M24 9 H31 V16 M31 24 V31 H24 M16 31 H9 V24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',hand:'<svg viewBox="0 0 40 40"><path d="M12 22 V12 a2.5 2.5 0 0 1 5 0 V20 V9 a2.5 2.5 0 0 1 5 0 V20 V11 a2.5 2.5 0 0 1 5 0 V22 V16 a2.5 2.5 0 0 1 5 0 V25 c0 6 -4 10 -10 10 h-2 c-4 0 -7 -2 -9 -6 l-4 -7 a2.4 2.4 0 0 1 4 -2.5 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',use:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="20" r="3.5" fill="currentColor"/></svg>',throwI:'<svg viewBox="0 0 40 40"><path d="M9 30 Q14 12 31 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7 L32 10 L28 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',put:'<svg viewBox="0 0 40 40"><rect x="12" y="10" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 24 V31 M15 27 L20 32 L25 27 M8 35 H32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'},s1=`
#ui.mob, #thud {
  --sa-l: max(env(safe-area-inset-left, 0px), var(--sim-l, 0px), var(--tg-l, 0px)); --sa-r: max(env(safe-area-inset-right, 0px), var(--sim-r, 0px), var(--tg-r, 0px));
  --sa-b: max(env(safe-area-inset-bottom, 0px), var(--sim-b, 0px), var(--tg-b, 0px)); --sa-t: max(env(safe-area-inset-top, 0px), var(--sim-t, 0px), var(--tg-t, 0px));
  --edge: 20px; --L: max(var(--edge), calc(var(--sa-l) + 8px)); --R: max(var(--edge), calc(var(--sa-r) + 8px));
  --B: max(var(--edge), calc(var(--sa-b) + 6px)); --T: max(12px, calc(var(--sa-t) + 8px)); --op: .9; --k: 1; --txt: 1; }
#thud { position: absolute; inset: 0; pointer-events: none; z-index: 3; }
#ui:not(.mob) #thud { display: none; }
#ui.paused #thud, #ui:has(> .panel) #thud { visibility: hidden; }
/* мобильный режим двигает прежние элементы HUD: цель коротко слева под здоровьем, субтитры сверху по центру (внизу
   их кроют стик и дуга кнопок), подпись прицела и полоса инструмента уходят в кнопки */
#ui.mob .goal { left: var(--L); top: calc(var(--T) + 18px); transform: none; max-width: 26vw; padding: 4px 8px 5px; font-size: 12.5px; text-align: left; border-radius: 0 0 4px 0; }
#ui.mob .goal b { font-size: 8px; }
#ui.mob .sub { left: calc(var(--L) + 26vw + 12px); right: auto; bottom: auto; top: var(--T); transform: none; width: min(calc(100vw - var(--L) - var(--R) - 26vw - 76px - var(--fsw, 0px)), 560px); padding: 6px 10px 7px; gap: 8px; }
#ui.mob .sub .who { width: 44px; font-size: 8px; } #ui.mob .sub svg { width: 26px; height: 26px; }
#ui.mob .sub .txt { font-size: calc(17px * var(--txt)); line-height: 1.28; }
#ui.mob .modef, #ui.mob .tool, #ui.mob > .hp { visibility: hidden; }
/* подпись у прицела остаётся (подсказка без клавиш из таблицы касания), кроме действия «E»: его называет кнопка */
#ui.mob[data-mob-act="e"] .act { visibility: hidden; }
#ui.mob .act { font-size: 14px; } #ui.mob .prompt { top: calc(50% + 26px); font-size: 13px; white-space: normal; max-width: 46vw; text-align: center; }
#thud .tbn { position: absolute; display: grid; place-items: center; border-radius: 50%; color: #dfe6ee; opacity: var(--op);
  background: rgba(6,10,15,.42); border: 1.5px solid rgba(223,230,238,.42); pointer-events: auto; touch-action: none;
  -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
#thud .tbn svg { width: 56%; height: 56%; }
#thud .tbn.on { background: rgba(132,203,205,.32); border-color: #84cbcd; }
#thud .tbn::after { content: ''; position: absolute; inset: calc((48px - 100%) / 2 * -1); min-width: 48px; min-height: 48px; border-radius: 50%; }
#thud .cut { width: calc(80px * var(--k)); height: calc(80px * var(--k)); right: var(--R); bottom: var(--B); }
#thud .cut .ring { position: absolute; inset: -7px; width: auto; height: auto; transform: rotate(-90deg); }
#thud .cut .ring circle { fill: none; stroke-width: 4; }
#thud .jmp { width: calc(60px * var(--k)); height: calc(60px * var(--k)); right: calc(var(--R) + 10px * var(--k)); bottom: calc(var(--B) + 96px * var(--k)); }
#thud .cro { width: calc(60px * var(--k)); height: calc(60px * var(--k)); right: calc(var(--R) + 98px * var(--k)); bottom: var(--B); }
#thud .kck { width: calc(60px * var(--k)); height: calc(60px * var(--k)); right: calc(var(--R) + 86px * var(--k)); bottom: calc(var(--B) + 82px * var(--k)); }
#thud .cro .tag { position: absolute; bottom: -2px; right: -4px; font: 700 9px/1 ui-monospace, monospace; background: #84cbcd; color: #061015; border-radius: 3px; padding: 2px 3px; }
#thud .ctx { position: absolute; right: var(--R); bottom: calc(var(--B) + 170px * var(--k)); display: flex; flex-direction: row-reverse; gap: 8px; align-items: flex-end; }
#thud .pill { position: relative; display: flex; align-items: center; gap: 8px; min-height: 56px; min-width: 56px; padding: 0 16px 0 8px; border-radius: 28px; box-sizing: border-box;
  background: rgba(6,10,15,.62); border: 1.5px solid #84cbcd; color: #e9f4f4; font: 600 15px/1.15 system-ui, -apple-system, sans-serif; pointer-events: auto; touch-action: none; max-width: 210px; opacity: var(--op); }
#thud .pill .ic { flex: none; width: 40px; height: 40px; display: grid; place-items: center; position: relative; }
#thud .pill .ic svg { width: 30px; height: 30px; }
#thud .pill .ic .ring { position: absolute; inset: 0; width: 40px; height: 40px; transform: rotate(-90deg); }
#thud .pill .ic .ring circle { fill: none; stroke-width: 3.5; }
#thud .pill.alt { border-color: rgba(223,230,238,.5); }
#thud .pill .pv { display: block; font: 500 11px/1.1 system-ui, sans-serif; color: #9fb0bd; }
#thud .pair { display: flex; gap: 10px; }
#thud .pz { width: 48px; height: 48px; right: var(--R); top: var(--T); }
/* кнопка «Полный экран» левее паузы: только где Fullscreen API есть и сейчас не полный экран (src/main.js решает);
   видна - субтитры сужаются на её место (--fsw на #ui) */
#thud .fsb { width: 48px; height: 48px; right: calc(var(--R) + 60px); top: var(--T); } #thud .fsb.off { display: none; }
#thud .ghost { position: absolute; left: var(--L); bottom: var(--B); width: 128px; height: 128px; border-radius: 50%; border: 1.5px dashed rgba(223,230,238,.28); opacity: var(--op); }
#thud .stk { position: absolute; width: 128px; height: 128px; margin: -64px 0 0 -64px; border-radius: 50%; border: 1.5px solid rgba(223,230,238,.45); background: rgba(6,10,15,.3); }
#thud .stk i { position: absolute; left: 50%; top: 50%; width: 52px; height: 52px; margin: -26px; border-radius: 50%; background: rgba(223,230,238,.5); }
#thud .stk.run { border-color: #ffb060; } #thud .stk.run::after { content: ''; position: absolute; left: 50%; top: -22px; width: 0; height: 0; margin-left: -7px; border: 7px solid transparent; border-bottom: 9px solid #ffb060; }
#thud .finger { position: absolute; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; background: rgba(255,228,103,.28); border: 1.5px solid rgba(255,228,103,.8); }
#thud .finger.trail { background: none; border-style: dashed; opacity: .6; }
#thud .assist { position: absolute; left: 50%; top: 50%; width: 46px; height: 46px; margin: -23px; border-radius: 50%; border: 1.5px solid rgba(255,176,96,.85); }
#thud .zones { position: absolute; inset: 0; }
#thud .zones div { position: absolute; border: 1px dashed rgba(255,228,103,.38); font: 600 10px ui-monospace, monospace; color: rgba(255,228,103,.75); padding: 4px 6px; letter-spacing: .05em; }
#thud .sa { position: absolute; left: var(--sa-l); right: var(--sa-r); top: var(--sa-t); bottom: var(--sa-b); border: 1px dashed rgba(120,220,140,.55); }
#thud .notch { position: absolute; top: 50%; width: 30px; height: 160px; margin-top: -80px; background: #000; }
#thud .hpb { position: absolute; left: var(--L); top: var(--T); width: min(150px, 27vw); height: 8px; border-radius: 4px; background: rgba(223,230,238,.18); overflow: hidden; }
#thud .hpb i { position: absolute; left: 0; top: 0; bottom: 0; background: #e0a850; }
/* живой HUD */
#thud .szone { position: absolute; left: 0; top: 22%; bottom: 0; width: 44%; pointer-events: auto; touch-action: none; }
#thud .szone .stick { position: absolute; left: var(--L); bottom: var(--B); width: 128px; height: 128px; border-radius: 50%; border: 1.5px dashed rgba(223,230,238,.3); opacity: var(--op); pointer-events: none; }
#thud .stk { display: none; pointer-events: none; } #thud .stk.on { display: block; }
#thud .tbn.cd { opacity: calc(var(--op) * .45); }
#thud .cut.hint { border-color: #ffb060; box-shadow: 0 0 0 3px rgba(255,176,96,.28); }
#thud .cut.over { border-color: #ff5a3a; }
#thud .cut .hr { position: absolute; inset: -7px; width: calc(100% + 14px); height: calc(100% + 14px); transform: rotate(-90deg); pointer-events: none; }
#thud .cut .hr circle { fill: none; stroke-width: 4; }
#thud .pill.hold .ic .ring circle:last-child { transition: stroke-dasharray .08s; }
#thud .tut { position: absolute; left: 50%; top: 27%; transform: translateX(-50%); width: min(440px, 58vw); display: flex; gap: 12px; align-items: center;
  padding: 10px 10px 10px 14px; background: rgba(6,10,15,.8); border: 1px solid #84cbcd; border-radius: 6px; color: #e9f4f4;
  font: 500 calc(15px * var(--txt))/1.35 system-ui, -apple-system, sans-serif; pointer-events: auto; }
#thud .tut p { margin: 0; flex: 1; }
#thud .tut button { flex: none; min-height: 48px; min-width: 48px; padding: 0 12px; border-radius: 6px; border: 1px solid rgba(223,230,238,.45); background: transparent; color: #dfe6ee; font: 600 13px system-ui, sans-serif; }
/* зеркальная раскладка для левшей: стик справа, дуга кнопок слева (пауза остаётся справа сверху) */
#thud.mir .szone { left: auto; right: 0; } #thud.mir .szone .stick { left: auto; right: var(--R); }
#thud.mir .cut { right: auto; left: var(--L); } #thud.mir .jmp { right: auto; left: calc(var(--L) + 10px * var(--k)); }
#thud.mir .cro { right: auto; left: calc(var(--L) + 98px * var(--k)); } #thud.mir .kck { right: auto; left: calc(var(--L) + 86px * var(--k)); }
#thud.mir .ctx { right: auto; left: var(--L); flex-direction: row; }
`;function fn(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function qu(n,e,t,i){const s=2*Math.PI*n;return`<svg class="ring" viewBox="0 0 ${2*n+i+2} ${2*n+i+2}"><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="rgba(223,230,238,.18)"/><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="${t}" stroke-dasharray="${(s*e).toFixed(1)} ${s.toFixed(1)}" stroke-linecap="round"/></svg>`}function r1(n,e,{sim:t=null}={}){if(!document.getElementById("thud-css")){const r=fn("style");r.id="thud-css",r.textContent=s1,document.head.appendChild(r)}const i=fn("div");if(i.id="thud",t){const[r,a,l,c]=t;for(const[o,f]of[["l",r],["r",a],["b",l],["t",c]])n.style.setProperty("--sim-"+o,f+"px")}const s={cut:fn("div","tbn cut",ri.cutter),jmp:fn("div","tbn jmp",ri.jump),cro:fn("div","tbn cro",ri.crouch),kck:fn("div","tbn kck",ri.kick),pz:fn("div","tbn pz",ri.pause),ghost:fn("div","ghost"),ctx:fn("div","ctx")};s.cut.dataset.act="cutter",s.jmp.dataset.act="jump",s.cro.dataset.act="crouch",s.kck.dataset.act="kick",s.pz.dataset.act="pause";for(const[r,a]of[["fire",s.cut],["jump",s.jmp],["crouch",s.cro],["kick",s.kck],["pause",s.pz]])a.dataset.key=r,a.classList.add("tb");return i.append(s.ghost,s.ctx,s.kck,s.cro,s.jmp,s.cut,s.pz),n.appendChild(i),{hud:i,E:s}}const js={key:"drift.mob.v1",def:{sens:1,inv:!1,k:1,op:.9,mir:!1,txt:1},lim:{sens:[.4,2.5],k:[.85,1.3],op:[.35,1],txt:[.9,1.5]}};function $u(n){const e={...js.def};try{const t=JSON.parse(n&&n.getItem(js.key)||"null");if(t&&typeof t=="object")for(const i of Object.keys(e))typeof t[i]==typeof e[i]&&(e[i]=t[i])}catch{}for(const[t,[i,s]]of Object.entries(js.lim))e[t]=Math.max(i,Math.min(s,+e[t]||js.def[t]));return e}const wn={radius:56,deadIn:.12,deadOut:.08,runOn:.92,runOff:.8,runHold:.25,look:1.6,accel:.6,accelV:1500,ladderCone:.6,dbl:.3},Yu="drift.mob.tut.v1",wr=["move","look","jump","crouch","use"];function o1(n,e,{input:t,onPause:i,onFull:s=null,haptic:r=()=>{},store:a=null,sim:l=null,mut:c=[]}={}){const o=new Set(c),{hud:f,E:h}=r1(n,e,{sim:o.has("nosafe")?null:l}),d=fn("div","szone",'<div class="stick"></div>'),p=fn("div","stk","<i></i>"),u=p.firstChild;h.ghost.remove(),f.prepend(d),f.appendChild(p);const v=fn("div","",qu(43,0,"#ffb060",4)).firstChild;v.setAttribute("class","hr"),h.cut.appendChild(v);const g=v.lastChild,m=2*Math.PI*43,M=fn("span","tag");M.hidden=!0,h.cro.appendChild(M);const A=fn("div","hpb","<i></i>");f.appendChild(A);const y=fn("div","tbn fsb off",ri.full);y.dataset.act="full",y.dataset.key="full",y.classList.add("tb"),f.appendChild(y);const T=He=>{He.stopPropagation(),He.cancelable&&He.preventDefault(),!y.classList.contains("off")&&s&&s()};y.addEventListener("pointerdown",He=>{He.stopPropagation(),t.setDevice("touch"),He.cancelable&&He.preventDefault()}),y.addEventListener("pointerup",T),y.addEventListener("click",T);let R=$u(a);const b=()=>{o.has("noset")||(f.style.setProperty("--k",o.has("smallbtn")?.5:R.k),f.style.setProperty("--op",R.op),n.style.setProperty("--txt",R.txt),f.classList.toggle("mir",!!R.mir),n.classList.toggle("mir",!!R.mir))};b();const L={act:"",text:"",hold:!1,ring:0,held:!1,ladder:!1,heat:0,over:!1,kickCd:0,slow:1,hp:1},O=new Map,z={downs:0,cancels:0,roles:{}};let V=!1,H=!1,Q=-1,G=-1,j=!1,de=[0,0];const te=()=>performance.now()/1e3,Ce=(He,qe)=>{try{He.setPointerCapture(qe)}catch{}};function ae(He){let qe=(He.x-He.ox)/wn.radius,ot=(He.y-He.oy)/wn.radius,ut=Math.hypot(qe,ot);ut>1&&(qe/=ut,ot/=ut,ut=1),u.style.transform=`translate(${(qe*wn.radius).toFixed(1)}px, ${(ot*wn.radius).toFixed(1)}px)`,!j&&ut>wn.deadIn?j=!0:j&&ut<wn.deadOut&&(j=!1),o.has("nodead")&&(j=ut>0);const ne=j?Math.min(1,(ut-wn.deadOut)/(1-wn.deadOut))/Math.max(ut,1e-6):0;let pt=qe*ne*ut,at=-ot*ne*ut;L.ladder&&Math.abs(pt)<wn.ladderCone&&!o.has("noladdersnap")&&(pt=0),de=[pt,at];const J=te();ut>=wn.runOn?G<0&&(G=J):ut<wn.runOff&&(G=-1);const X=G>=0&&J-G>=wn.runHold&&!o.has("norun");p.classList.toggle("run",X),t.stick(pt,at,X)}function Me(){j=!1,G=-1,de=[0,0],t.stick(0,0,!1),p.classList.remove("on","run"),u.style.transform=""}function ge(He,qe,ot){const ut=te(),ne=Math.max(.001,ut-He.t),pt=qe-He.x,at=ot-He.y,J=Math.hypot(pt,at)/ne,X=1+wn.accel*Math.min(1,J/wn.accelV),me=wn.look*R.sens*X*(o.has("noslow")?1:L.slow);t.look(pt*me,(R.inv?-at:at)*me),et+=Math.abs(pt)+Math.abs(at),He.t=ut}function De(He,qe,ot){if(He.pointerType==="mouse"||o.has("onefinger")&&O.size)return;t.setDevice("touch"),z.downs++,z.roles[qe]=(z.roles[qe]||0)+1;const ut={role:qe,el:ot,x:He.clientX,y:He.clientY,t:te(),ox:He.clientX,oy:He.clientY};if(O.set(He.pointerId,ut),ot&&Ce(ot,He.pointerId),qe==="stick"){const ne=innerWidth,pt=innerHeight,at=64;ut.ox=Math.max(at+20,Math.min(ne-at-20,He.clientX)),ut.oy=Math.max(at+20,Math.min(pt-at-20,He.clientY)),p.style.left=ut.ox+"px",p.style.top=ut.oy+"px",p.classList.add("on"),ae(ut)}if(qe==="cutter"&&(t.hold("cutter",!0),h.cut.classList.add("on")),qe==="jump"&&(t.press("jump"),Ne(h.jmp)),qe==="kick"&&(t.press("kick"),Ne(h.kck),r("kick")),qe==="crouch"){const ne=te();H?(H=!1,V=!1):V&&Q>=0&&ne-Q<wn.dbl&&!o.has("nocrawl")?H=!0:V=!V,Q=ne,t.hold("crouch",V),t.hold("crawl",H),Fe()}qe==="pause"&&i&&i(),qe==="use"&&($e.used=!0,L.hold?t.hold("interactHold",!0):t.press("interact"),ot.classList.add("on")),(qe==="grab"||qe==="put")&&(t.press("grab"),qe==="put"&&r("throw")),qe==="throw"&&(t.press("throw"),t.hold("throwHold",!0),r("throw")),qe==="off"&&t.press("jump"),He.preventDefault()}function Xe(He){const qe=O.get(He.pointerId);if(qe){if(qe.role==="stick"){qe.x=He.clientX,qe.y=He.clientY,ae(qe);return}(qe.role==="look"||qe.role==="cutter")&&(ge(qe,He.clientX,He.clientY),qe.x=He.clientX,qe.y=He.clientY)}}function _e(He){const qe=O.get(He.pointerId);qe&&(He.type==="pointercancel"&&z.cancels++,O.delete(He.pointerId),qe.role==="stick"&&Me(),qe.role==="cutter"&&(t.hold("cutter",!1),h.cut.classList.remove("on")),qe.role==="use"&&(t.hold("interactHold",!1),qe.el&&qe.el.classList.remove("on")),qe.role==="throw"&&t.hold("throwHold",!1))}function Ne(He){He.classList.add("on"),setTimeout(()=>He.classList.remove("on"),140)}function Fe(){M.hidden=!(V||H),M.textContent=e(H?"mob.tag.crawl":"mob.tag.crouch"),h.cro.classList.toggle("on",V||H)}d.addEventListener("pointerdown",He=>De(He,"stick",d));for(const[He,qe]of[[h.cut,"cutter"],[h.jmp,"jump"],[h.cro,"crouch"],[h.kck,"kick"],[h.pz,"pause"]])He.addEventListener("pointerdown",ot=>{ot.stopPropagation(),De(ot,qe,He)});addEventListener("pointerdown",He=>{He.pointerType!=="touch"||O.has(He.pointerId)||(t.setDevice("touch"),!(He.target.closest&&He.target.closest("#thud .szone, #thud .tbn, #thud .pill, #thud .tut, .panel, .mscr, button, a, input"))&&(!n.classList.contains("mob")||n.classList.contains("paused")||De(He,"look",null)))},!0),addEventListener("pointermove",Xe,!0),addEventListener("pointerup",_e,!0),o.has("nocancel")||addEventListener("pointercancel",_e,!0);const Ge=()=>{if(!o.has("noreset"))for(const[He]of[...O])_e({pointerId:He,type:"pointercancel"})};for(const He of["dblclick","contextmenu"])f.addEventListener(He,qe=>qe.preventDefault());let Ue="";function Ye(He,qe,ot,ut,ne,pt){const at=fn("div","pill tb "+He,`<span class="ic">${qe}${pt?qu(18,0,"#84cbcd",3.5):""}</span><span>${ot}${ut?`<span class="pv">${ut}</span>`:""}</span>`);return at.dataset.key=ne==="use"?"e":ne,at.dataset.act=ne,at.addEventListener("pointerdown",J=>{J.stopPropagation(),De(J,ne,at)}),at}function dt(){const He=[L.act,L.text,L.hold,L.held,L.ladder].join("|");if(He!==Ue){Ue=He;for(const[qe,ot]of[...O])(ot.role==="use"||ot.role==="grab"||ot.role==="throw"||ot.role==="put"||ot.role==="off")&&_e({pointerId:qe,type:"pointerup"});h.ctx.textContent="",!o.has("noctx")&&(L.act==="e"&&L.text&&h.ctx.appendChild(Ye(L.hold?"hold":"",ri.use,L.text,L.hold?e("mob.btn.hold"):"","use",L.hold)),L.held?(h.ctx.appendChild(Ye("",ri.throwI,e("mob.btn.throw"),"","throw")),h.ctx.appendChild(Ye("alt",ri.put,e("mob.btn.put"),"","put"))):L.act==="grip"&&h.ctx.appendChild(Ye("alt",ri.hand,e("mob.btn.grab"),L.text,"grab")),L.ladder&&h.ctx.appendChild(Ye("alt",ri.jump,e("mob.btn.off"),"","off")))}}const $e={i:-1,done:!1,log:[]};try{$e.done=!!(a&&a.getItem(Yu))}catch{$e.done=!1}let st=null,gt=0,et=0,Pt=0;function Mt(){if(st&&st.remove(),$e.i>=wr.length){$e.done=!0,st=null;try{a&&a.setItem(Yu,"1")}catch{}return}st=fn("div","tut",`<p>${e("mob.tut."+wr[$e.i])}</p>`),st.dataset.step=wr[$e.i];const He=fn("button","",e("mob.tut.skip"));He.type="button",He.addEventListener("pointerdown",qe=>{qe.stopPropagation(),$e.log.push("skip"),$e.i=wr.length,Mt()}),st.appendChild(He),f.appendChild(st),gt=et=Pt=0}function At(He){if($e.done||o.has("notut"))return;if($e.i<0){$e.i=0,Mt();return}const qe=wr[$e.i];let ot=!1;Pt+=He,qe==="move"&&(Math.hypot(de[0],de[1])>.3&&(gt+=He),ot=gt>1),qe==="look"&&(ot=et>120),qe==="jump"&&(ot=!!$e.jumped),qe==="crouch"&&(ot=!!$e.crouched),qe==="use"&&(ot=!!$e.used||Pt>25),ot&&($e.log.push(qe),$e.i++,Mt())}d.addEventListener("pointerdown",()=>{},!0),h.jmp.addEventListener("pointerdown",()=>{$e.jumped=!0}),h.cro.addEventListener("pointerdown",()=>{$e.crouched=!0});let _t=te();return{hud:f,E:h,zone:d,update(He){Object.assign(L,He);const qe=te(),ot=Math.min(.5,qe-_t);if(_t=qe,dt(),L.act==="e"&&L.hold){const ut=h.ctx.querySelector(".pill.hold .ring circle:last-child");if(ut){const ne=2*Math.PI*18;ut.setAttribute("stroke-dasharray",`${(ne*Math.max(0,Math.min(1,L.ring))).toFixed(1)} ${ne.toFixed(1)}`)}}g.setAttribute("stroke-dasharray",`${(m*Math.max(0,Math.min(1,L.heat))).toFixed(1)} ${m.toFixed(1)}`),g.setAttribute("stroke",L.over?"#ff5a3a":"#ffb060"),h.cut.classList.toggle("over",!!L.over),h.cut.classList.toggle("hint",L.act==="cut"),h.kck.classList.toggle("cd",L.kickCd>0),A.firstChild.style.width=(Math.max(0,Math.min(1,L.hp))*100).toFixed(0)+"%";for(const ut of O.values())ut.role==="stick"&&ae(ut);L.used&&($e.used=!0),n.classList.contains("mob")&&!n.classList.contains("paused")&&At(ot),f.dataset.ctx=h.ctx.children.length?[...h.ctx.children].map(ut=>ut.dataset.act).join(","):"",f.dataset.touches=String(O.size),f.dataset.crouch=H?"crawl":V?"1":"0"},settings:()=>({...R}),set(He,qe){He==="reset"?R={...js.def}:R={...R,[He]:qe},R=$u({getItem:()=>JSON.stringify(R)}),b();try{a&&a.setItem(js.key,JSON.stringify(R))}catch{}},releaseAll:Ge,setFull(He){const qe=o.has("fsbtnalways")?!1:!He||o.has("nofsbtn");y.classList.toggle("off",qe),n.style.setProperty("--fsw",qe?"0px":"60px"),f.dataset.full=qe?"":"1"},crouchState:()=>({crouch:V,crawl:H}),clearCrouch(){V=H=!1,t.hold("crouch",!1),t.hold("crawl",!1),Fe()},tut:$e,stats:()=>({...z,touches:O.size,roles:[...O.values()].map(He=>He.role),stick:de.slice()})}}const a1={"mob.mock.zone.move":"стик: где лёг палец","mob.mock.zone.look":"обзор: веди пальцем","mob.mock.verb.use":"Открыть","mob.mock.verb.use.sub":"торговый терминал","mob.mock.verb.wheel":"Крутить","mob.mock.verb.wheel.sub":"держи палец","mob.mock.crouch.tag":"вкл","mob.btn.grab":"Схватить","mob.btn.throw":"Бросить","mob.btn.put":"Положить","mob.btn.use":"Взаимодействовать","mob.btn.off":"Слезть","mob.btn.hold":"держи","mob.tag.crouch":"вкл","mob.tag.crawl":"ползу","mob.start.title":"Нажми, чтобы начать","mob.start.sub":"Касание включит звук и полный экран","mob.resume":"Нажми, чтобы продолжить","mob.rotate.title":"Поверни устройство","mob.rotate.sub":"ДРЕЙФ играется в альбомной ориентации","mob.a2hs":"Полный экран в Safari: «Поделиться», потом «На экран Домой», и открывай игру оттуда","mob.a2hs.close":"Понятно","mob.inapp":"Для полного экрана откройте игру кнопкой ▶️ в боте или в Safari","mob.tut.move":"Стик слева: положи палец и веди, чтобы идти. До упора - бег","mob.tut.look":"Правая половина экрана: веди пальцем, чтобы оглядеться","mob.tut.jump":"Кнопка со стрелкой вверх: прыжок","mob.tut.crouch":"Кнопка со стрелкой вниз: присесть. Двойное касание: ползти","mob.tut.use":"Когда рядом что-то можно сделать, над кнопками появится кнопка с действием","mob.tut.skip":"Пропустить","tab.controls":"Управление","mob.set.title":"Управление","mob.set.sens":"Чувствительность обзора","mob.set.inv":"Инверсия по вертикали","mob.set.size":"Размер кнопок","mob.set.alpha":"Прозрачность кнопок","mob.set.mirror":"Кнопки слева, стик справа","mob.set.text":"Размер текста","mob.set.on":"вкл","mob.set.off":"выкл","mob.set.reset":"Сбросить управление","mob.lost.title":"Картинка остановилась","mob.lost.sub":"Видеокарта сбросила игру. Прогресс сохранён на входе в последнюю комнату","mob.lost.restart":"Перезапустить","mob.lost.wait":"Восстанавливаю картинку…"},l1={"mob.mock.zone.move":"stick: wherever your thumb lands","mob.mock.zone.look":"look: drag","mob.mock.verb.use":"Open","mob.mock.verb.use.sub":"trade terminal","mob.mock.verb.wheel":"Turn","mob.mock.verb.wheel.sub":"keep holding","mob.mock.crouch.tag":"on","mob.btn.grab":"Grab","mob.btn.throw":"Throw","mob.btn.put":"Put down","mob.btn.use":"Interact","mob.btn.off":"Let go","mob.btn.hold":"hold","mob.tag.crouch":"on","mob.tag.crawl":"crawl","mob.start.title":"Tap to start","mob.start.sub":"This tap turns on sound and full screen","mob.resume":"Tap to continue","mob.rotate.title":"Rotate your device","mob.rotate.sub":"DRIFT is played in landscape","mob.a2hs":"Full screen in Safari: tap Share, then Add to Home Screen, and open the game from there","mob.a2hs.close":"Got it","mob.inapp":"For full screen, open the game with the ▶️ button in the bot or in Safari","mob.tut.move":"Stick on the left: put your thumb down and slide to walk. All the way: run","mob.tut.look":"Right half of the screen: drag to look around","mob.tut.jump":"Button pointing up: jump","mob.tut.crouch":"Button pointing down: crouch. Double tap: crawl","mob.tut.use":"When there is something to do nearby, a button with the action appears above the others","mob.tut.skip":"Skip","tab.controls":"Controls","mob.set.title":"Controls","mob.set.sens":"Look sensitivity","mob.set.inv":"Invert vertical look","mob.set.size":"Button size","mob.set.alpha":"Button opacity","mob.set.mirror":"Buttons left, stick right","mob.set.text":"Text size","mob.set.on":"on","mob.set.off":"off","mob.set.reset":"Reset controls","mob.lost.title":"The picture stopped","mob.lost.sub":"The graphics card reset the game. Progress is saved at the entrance to the last room","mob.lost.restart":"Restart","mob.lost.wait":"Restoring the picture…"},Ku={ru:{grip:"Захват",cut:"Резак",weld:"Сварка",toWeld:"Режим: рез",toCut:"Режим: сварка",snap:"отпусти: встанет на место среза",refuse:{мелко:"слишком мелко","много кусков":"много обрезков - убери лишние на пол или в люк","в руках":"сначала положи",контур:"контур сам себя пересекает",объёмная:"вырез - только в плоской детали",сложно:"слишком сложный рез: веди линию проще",сбой:"рез не вышел, деталь цела"},short:"мало - доведи линию до края детали",cutv:{снять:"снять",резать:"резать",прихватить:"прихватить",сорвать:"болты сняты: сорви захватом ({F})",перерезать:"перерезать",разбить:"разбить",взорвётся:"нагреть, взорвётся",нет:"не режется",болты:"болтов осталось {n}, они светятся"},shell:"не режется",weldv:"варить",seamHere:"стык: {R} - сварка",keyR:"R",keyF:"F",touchR:"«Режим»",touchF:"«Схватить»",world:"неподвижное",tooFar:"далеко",lead:"веди резаком: линия будущего реза",release:"отпусти - разрежет по линии",poly:"отпусти - разрежет по ломаной",hole:"отпусти - вырежет отверстие",weldno:{"нет касания":"не варится: нет касания","далеко от стыка":"не варится: далеко от стыка","не тот режим":"не тот режим: {R} - рез","не варится":"это не варится",окно:"к окну не варится",дверь:"к двери не варится",люк:"к люку не варится",прижми:"прижми деталь к стене или к другой детали",сварено:"сварено",держится:"уже держится",далеко:"не варится: далеко"},holds:"держится на {k} ({n})",heavy:"тяжело: потащишь волоком",dragging:"тяжело: тащишь волоком",strain:"шов трещит: {k} %",broke:"Шов порвался",fell:"Падение с {h} м: -{d}",died:"Разбилась. Начать сначала.",exit:"Выход. Отсек пройден.",ride:"На своей ноше не стоят: отпущена",turn:"Повернуть",hint:"WASD ход · мышь взгляд · F инструмент · R рез или сварка, с ношей - повернуть · ЛКМ действие · Q бросок · E взаимодействие · любая панель снимается с четырёх болтов",dead:"нет питания",close:"E или касание: закрыть",dying:"Люк открылся. Начать сначала.",touch:"слева ход, справа взгляд, Резак - срезать болты панелей, бросок на люк - проверить его",v:{open:"Открыть",shut:"Закрыть",breaker:"Рубильник",read:"Читать"}},en:{grip:"Grab",cut:"Cutter",weld:"Welder",toWeld:"Mode: cut",toCut:"Mode: weld",snap:"release: it fits back on the cut",refuse:{мелко:"too small to cut","много кусков":"too many offcuts - clear some to the floor or the hatch","в руках":"put it down first",контур:"the outline crosses itself",объёмная:"holes only in flat parts",сложно:"too complex a cut: draw a simpler line",сбой:"the cut failed, the part is intact"},short:"too short - take the line to the edge of the part",cutv:{снять:"remove",резать:"cut",прихватить:"tack",сорвать:"bolts are off: pull it with the grip ({F})",перерезать:"sever",разбить:"break",взорвётся:"heat it, it will blow",нет:"cannot be cut",болты:"bolts left {n}, they glow"},shell:"cannot be cut",weldv:"weld",seamHere:"seam: {R} to weld",keyR:"R",keyF:"F",touchR:'"Mode"',touchF:'"Grab"',world:"fixed structure",tooFar:"too far",lead:"move the cutter: the line of the cut",release:"release to cut along the line",poly:"release to cut along the path",hole:"release to cut the hole out",weldno:{"нет касания":"no weld: not touching","далеко от стыка":"no weld: far from the seam","не тот режим":"wrong mode: {R} to cut","не варится":"cannot be welded",окно:"no weld to a window",дверь:"no weld to a door",люк:"no weld to a hatch",прижми:"press the part against a wall or another part",сварено:"welded",держится:"already held",далеко:"no weld: too far"},holds:"held by {k} ({n})",heavy:"heavy: you will drag it",dragging:"heavy: dragging",strain:"the seam is cracking: {k}%",broke:"The seam tore",fell:"Fell {h} m: -{d}",died:"The fall was fatal. Starting over.",exit:"Exit. The compartment is cleared.",ride:"You cannot stand on what you carry: dropped",turn:"Rotate",hint:"WASD move · mouse look · F tool · R cut or weld, rotate when carrying · LMB act · Q throw · E use · panels come off after four bolts",dead:"no power",close:"E or tap to close",dying:"The hatch opened. Starting over.",touch:"left side moves, right side looks, Cutter cuts panel bolts, throw something on a hatch to test it",v:{open:"Open",shut:"Close",breaker:"Breaker",read:"Read"}}},Ju="drift.room.hint.v1",Zu="drift.mob.tut.v1";function c1(n,e,{fps:t=!1,input:i,coarse:s=!1,sim:r=null}={}){const a=Ku[e]||Ku.ru,l=n.createElement("div");l.id="rhud",l.innerHTML=`<div id="rx"></div><div id="rtgt"></div><div id="rbar"><i></i></div><div id="rhp"><i></i></div><div id="rtool"></div><div id="rhelp">${a.hint}</div>
    <div id="rnote" class="panel" hidden><div id="rnotet"></div><div id="rnotec">${a.close}</div></div><div id="rflash"></div><div id="rmsg" hidden></div>
    <div id="rhint" hidden></div><button id="rmode" type="button">${a.toWeld}</button><button id="rturn" type="button">${a.turn}</button><pre id="rfps" ${t?"":"hidden"}></pre>`,n.body.appendChild(l);const c=y=>l.querySelector("#"+y),o=n.createElement("style");o.textContent=`#rhud{position:fixed;inset:0;pointer-events:none;font:13px/1.35 system-ui,sans-serif;color:#cfe2ff;z-index:5}
  #rx{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#e6f0ff;box-shadow:0 0 0 1px #000a}
  #rtgt{position:absolute;left:50%;top:calc(50% + 16px);transform:translateX(-50%);padding:2px 8px;background:#0008;border-radius:3px;width:max-content;max-width:min(560px,72vw);text-align:center}
  #rtgt.no{color:#ffc98a}
  #rtgt:empty{display:none}
  #rbar{position:absolute;left:50%;top:calc(50% + 42px);width:120px;height:4px;margin-left:-60px;background:#0008;display:none}#rbar i{display:block;height:100%;width:0;background:#ffb060}
  #rhp{position:absolute;left:14px;bottom:14px;width:150px;height:8px;background:#0009;border-radius:4px;overflow:hidden;display:none}#rhp i{display:block;height:100%;background:#e0a850}#rhud.mob #rhp{bottom:auto;top:max(12px,env(safe-area-inset-top,0px));left:max(12px,env(safe-area-inset-left,0px))}
  #rtool{position:absolute;right:14px;bottom:14px;padding:5px 10px;background:#0009;border:1px solid #84cbcd;border-radius:4px}
  #rhelp{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);padding:5px 10px;background:#0007;border-radius:4px;width:max-content;max-width:calc(100vw - 260px);text-align:center;font-size:12px}
  #rnote{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,86vw);padding:20px 22px;background:#e8e0c8;color:#2a2a33;font:16px/1.5 Georgia,serif;border-radius:3px;box-shadow:0 6px 40px #000c;pointer-events:auto}
  #rnotec{margin-top:12px;font:12px system-ui;color:#665}
  #rflash{position:absolute;inset:0;background:#ffd8a0;opacity:0}
  #rmsg{position:absolute;left:50%;top:30%;transform:translateX(-50%);padding:8px 14px;background:#200a;border:1px solid #f64;border-radius:4px}
  #rhint{position:absolute;left:50%;top:max(12px,env(safe-area-inset-top,0px));transform:translateX(-50%);width:max-content;max-width:calc(100vw - 172px);padding:8px 14px;background:rgba(6,10,15,.86);border:1px solid #84cbcd;border-radius:6px;color:#e9f4f4;font:500 13px/1.35 system-ui,sans-serif;text-align:center}
  #rfps{position:absolute;left:8px;top:8px;margin:0;padding:5px 8px;font:600 11px/1.35 ui-monospace,monospace;color:#84cbcd;background:rgba(7,4,15,.75);border:1px solid #d951ef;border-radius:4px;white-space:pre}
  #rfps[hidden],#rnote[hidden],#rmsg[hidden],#rhint[hidden]{display:none}
  #rturn{display:none}#rhud.mob.carry #rturn{display:block;position:absolute;left:50%;bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + 58px);transform:translateX(-50%);min-height:48px;padding:0 16px;border-radius:24px;border:1.5px solid rgba(223,230,238,.5);background:rgba(6,10,15,.62);color:#e9f4f4;font:600 14px system-ui,sans-serif;pointer-events:auto;touch-action:none}
  #rmode{display:none}#rhud.mob #rmode{display:block;position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom,0px));transform:translateX(-50%);min-height:48px;padding:0 16px;border-radius:24px;border:1.5px solid rgba(223,230,238,.5);background:rgba(6,10,15,.62);color:#e9f4f4;font:600 14px system-ui,sans-serif;pointer-events:auto;touch-action:none}
  #rhud.mob #rmode.weld{border-color:#ffb060}
  #rhud.mob #rhelp,#rhud.mob #rtool{display:none}
  #ui{position:fixed;inset:0;pointer-events:none;z-index:6;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  #ui #thud .kck,#ui #thud .pz,#ui #thud .hpb{display:none}#ui #thud .fsb{right:var(--R)}
  html,body,canvas{touch-action:none;overscroll-behavior:none}`,n.head.appendChild(o);const f=n.createElement("div");f.id="ui",n.body.appendChild(f);const h=e==="en"?l1:a1,d=(()=>{try{return localStorage}catch{return null}})(),p={getItem:y=>y===Zu?"1":d?d.getItem(y):null,setItem:(y,T)=>{y!==Zu&&d&&d.setItem(y,T)}},u=n.documentElement,v=()=>!!(u.requestFullscreen&&n.fullscreenEnabled&&!n.fullscreenElement),g=o1(f,y=>h[y]??y,{input:i,onPause:()=>{},onFull:()=>{const y=u.requestFullscreen&&u.requestFullscreen();y&&y.catch&&y.catch(()=>{})},store:p,sim:r});g.setFull(v()),n.addEventListener("fullscreenchange",()=>g.setFull(v()));const m=y=>{const T=y==="touch";f.classList.toggle("mob",T),l.classList.toggle("mob",T),n.documentElement.dataset.roomInput=y};if(m(i.device),i.onDevice(m),s){let y=!1;try{y=!!(d&&d.getItem(Ju))}catch{}if(!y){const T=c("rhint");T.textContent=a.touch,T.hidden=!1,setTimeout(()=>{T.hidden=!0},14e3);try{d&&d.setItem(Ju,"1")}catch{}}}let M=!1;const A={root:l,ui:f,touch:g,tool(y,T){c("rtool").textContent=y==="cut"?T==="weld"?a.weld:a.cut:a.grip,c("rmode").textContent=T==="weld"?a.toCut:a.toWeld,c("rmode").classList.toggle("weld",T==="weld")},onMode(y){c("rmode").addEventListener("click",y)},target(y,T,R,b){c("rtgt").classList.toggle("no",!!b);const L=y?y+(R?" · "+a.dead:T&&i.device!=="touch"?" · E: "+T.toLowerCase():""):"";c("rtgt").textContent!==L&&(c("rtgt").textContent=L)},bar(y){const T=c("rbar");T.style.display=y>0&&y<1?"block":"none",T.firstChild.style.width=Math.round(y*100)+"%"},note(y){M=!!y,c("rnote").hidden=!y,c("rnotet").textContent=y||""},get noteOpen(){return M},hp(y){c("rhp").style.display=y<99.5?"block":"none",c("rhp").firstChild.style.width=Math.max(0,y)+"%"},carry(y){A.carrying!==y&&(A.carrying=y,l.classList.toggle("carry",y))},onTurn(y){c("rturn").addEventListener("click",y)},flash(y){c("rflash").style.opacity=String(Math.min(.85,y))},msg(y){const T=c("rmsg");T.hidden=!y,T.textContent=y||""},fps(y){c("rfps").textContent=y},L:a};return c("rnote").addEventListener("click",()=>A.note("")),A}const ju={ru:{wall:"обшивка",floor:"пол",ceil:"потолок",stub:"обшивка тамбура",door:"дверь",glass:"окно",breaker:"щиток",screen:"табло",note:"записка",cabinet:"каркас шкафа",shelf:"стеллаж",pipe:"труба",crate:"ящик",crateL:"большой ящик",tank:"баллон",top:"столешница",leg:"ножка стола",rod:"обрезок ножки",monitor:"табло",shard:"осколок",pad:"утеплитель",tube:"труба",tray:"кабельный лоток",jbox:"распредкоробка",truss:"несущий каркас",gate:"рама шлюза",tileW:"панель стены",tileF:"панель пола",tileC:"панель потолка",hull:"внешняя обшивка",hullBolt:"болт внешней обшивки",leaf:"дверца шкафа",side:"стенка шкафа",pallet:"поддон",plate:"снятая панель",plank:"полка",sheet:"лист обшивки",scrap:"обломок",piece:"{s}, кусок",frame:"{s}, каркас",hatch:"люк {n}",bolt:"болт панели",panel:"панель",vent:"вентрешётка",ventBolt:"винт решётки",cable:"кабель"},en:{wall:"plating",floor:"floor",ceil:"ceiling",stub:"passage plating",door:"door",glass:"window",breaker:"breaker",screen:"screen",note:"note",cabinet:"cabinet frame",shelf:"rack",pipe:"pipe",crate:"crate",crateL:"large crate",tank:"gas tank",top:"table top",leg:"table leg",rod:"rod offcut",monitor:"screen",shard:"shard",pad:"insulation",tube:"pipe",tray:"cable tray",jbox:"junction box",truss:"load-bearing frame",gate:"gate frame",tileW:"wall panel",tileF:"floor panel",tileC:"ceiling panel",hull:"outer plating",hullBolt:"outer plating bolt",leaf:"cabinet door",side:"cabinet wall",pallet:"pallet",plate:"loose panel",plank:"shelf",sheet:"plating sheet",scrap:"scrap",piece:"{s}, piece",frame:"{s}, frame",hatch:"hatch {n}",bolt:"panel bolt",panel:"panel",vent:"vent grille",ventBolt:"grille screw",cable:"cable"}},Eo={ru:{hinge:"петля",rivet:"заклёпка",weld:"крепление",dowel:"крепление",seam:"шов",rail:"рельс",clip:"хомут",mount:"болт кронштейна",many:{hinge:"петлях",rivet:"заклёпках",weld:"креплениях",dowel:"креплениях",seam:"шве",rail:"рельсе",clip:"хомутах",mount:"болтах кронштейна"}},en:{hinge:"hinge",rivet:"rivet",weld:"fastening",dowel:"fastening",seam:"seam",rail:"rail",clip:"clip",mount:"bracket bolt",many:{hinge:"hinges",rivet:"rivets",weld:"fastenings",dowel:"fastenings",seam:"the seam",rail:"the rail",clip:"clips",mount:"bracket bolts"}}};function u1(n,e,t,i,s){if(!i)return"";const r=ju[t]||ju.ru,a=l=>{const c=((e.texts||{})[t]||{})["name."+l];return typeof c=="string"?c:""};if(i.kind==="hatch")return a(i.id)||r.hatch.replace("{n}",String(i.number));if((i.kind==="bolt"||i.kind==="plate")&&/^t[wesnfc]\d/.test(i.id)){const l=i.id.endsWith(".hull"),c=i.id[1];return i.kind==="bolt"?l?r.hullBolt:r.bolt:l?r.hull:c==="f"?r.tileF:c==="c"?r.tileC:r.tileW}if(i.kind==="bolt"||i.kind==="plate"){const l=n.panels.find(o=>o.id===i.id),c=l&&l.panel==="vent";return i.kind==="bolt"?c?r.ventBolt:r.bolt:a(i.id)||(c?r.vent:r.panel)}if(i.kind==="cable")return a(i.id)||r.cable;if(i.kind==="note")return a(i.id)||r.note;if(i.kind==="part"){const l=String(i.id).split("#")[0],c=s&&s.get(i.id)==="door"?n.parts.find(f=>f.id===l):null,o=a(l)||c&&a(c.prefab)||r[s&&s.get(i.id)]||"";return o&&l!==i.id?r.piece.replace("{s}",o):o}return i.kind==="static"&&i.box&&i.box.kind==="cabinet"?a(i.id)?r.frame.replace("{s}",a(i.id)):r.cabinet:i.kind==="static"&&(a(i.id)||r[i.box?i.box.kind:""])||""}const Qu={g:14,gBody:9.8,jumpH:1.15,stand:1.3,crouch:.72,eye:1.2,eyeCrouch:.66,step:.28,ledge:.12,crouchSpeed:.5,crawl:Ba.body,eyeCrawl:Ba.eye,crawlSpeed:Ba.speed,squeeze:3},ef=Object.assign({"../rooms/ring.sec07.corridor.json":()=>Ro(()=>import("./ring.sec07.corridor-L7GKCMCB.js"),[],import.meta.url),"../rooms/ring.sec07.galley.json":()=>Ro(()=>import("./ring.sec07.galley-DmIsS2DK.js"),[],import.meta.url),"../rooms/ring.sec07.shaft.json":()=>Ro(()=>import("./ring.sec07.shaft-BROt9FpV.js"),[],import.meta.url)}),yn=new URLSearchParams(location.search),os=document.documentElement,f1=yn.get("room")||"ring.sec07.galley",ts=yn.get("lang")==="en"?"en":"ru",tf=yn.get("fps")==="1",qa=yn.get("bench")==="1",To=yn.get("phys")==="box"?"box":"rapier",Xl=yn.get("touch")==="1"||yn.get("touch")!=="0"&&matchMedia("(pointer: coarse)").matches,$s=["high","medium","lite"].includes(yn.get("q"))?yn.get("q"):Xl?"lite":"high",d1=Math.max(0,Math.min(200,parseInt(yn.get("pieces")||"0",10)||0)),h1={high:2,medium:1.5,lite:1},p1=Math.max(0,Math.min(5e3,parseInt(yn.get("seam")||"0",10)||0)),Ao=(yn.get("fall")||"").split(",").map(Number),m1=Ao.length===2&&Ao.every(Number.isFinite)?{safe:Ao[0],perM:Ao[1]}:null,gs=new Set((yn.get("mut")||"").split(",").filter(Boolean));os.dataset.room="loading";const g1=n=>{os.dataset.room="error",os.dataset.roomError=String(n&&n.message||n);const e=document.getElementById("err");e&&(e.hidden=!1,e.textContent="Комната не загрузилась: "+os.dataset.roomError),console.error(n)};async function x1(n){const e=`../rooms/${n}.json`;if(!ef[e])throw new Error("нет комнаты "+n);const t=await ef[e]();return JSON.parse(JSON.stringify(t.default||t))}async function v1(){const n=document.createElement("canvas");document.body.appendChild(n);const e=new Jx({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:qa}),t={lost:0,restored:0};n.addEventListener("webglcontextlost",J=>{t.lost++,os.dataset.roomGlLost=String(t.lost),J.preventDefault()}),n.addEventListener("webglcontextrestored",()=>{t.restored++}),e.shadowMap.enabled=!0,e.shadowMap.type=Cr,e.toneMapping=Ei,e.autoClear=!1,e.info.autoReset=!1;const i={...kv[$s]},s=$s==="lite"?Math.min(devicePixelRatio,1.5)*.8:Math.min(devicePixelRatio,2);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight);const r=new Tf;r.fog=new nc(724242,.012);const a=new Hr(e),l=a.fromScene(new Zx,.04).texture;a.dispose(),r.environment=gs.has("dark")?null:l,r.environmentIntensity=.06;const c=new jh(16763024,2365970,gs.has("dark")?0:.2);r.add(c);const o=new Gn(70,innerWidth/innerHeight,.05,200);r.add(o);const f=Fv(e,r,o,null);f.configure({msaa:i.msaa,bloom:i.bloom,hdr:i.hdr,prepass:!1,ldr:!1}),f.uniforms.uTint.value.set(1.05,1,.93);const h=Gv({coarse:Xl});Vv(window,document,h);const d=(yn.get("sa")||"").split(",").map(Number),p=c1(document,ts,{fps:tf,input:h,coarse:Xl,sim:d.length===4&&d.every(Number.isFinite)?d:null});qa&&yn.get("hud")!=="1"&&(p.root.style.display="none",p.ui.style.display="none");let u=null;async function v(J,X=null){const me=performance.now(),ye=f_(J);if(ye.length)throw new Error("схема: "+ye.slice(0,3).map(B=>B.path+" "+B.msg).join("; "));const be=i_(J),[F,P,ee]=be.size,we={x0:-2.4,x1:F+2.4,z0:-2.4,z1:ee+2.4,h:P},Te=await E_(To,{bounds:we,bind:!1});Qf({PH:Qu,playerR:Hn.r,spawn:{x:be.spawn.x,z:be.spawn.z,yaw:be.spawn.yaw,pitch:0},speed:3.2,boundsAt:()=>we,placeAt:()=>!0,roomHeight:()=>P});const Be=K_(be,J,Te,{mut:gs,pieces:d1,seam:p1,fall:m1,pieceScale:h1[$s]||1}),Pe=i1(be,J,{scene:r,lang:ts,mut:gs,tier:gs.has("dark")?{...i,spots:0,points:0}:i});gs.has("dark")&&Pe.darken(),Pe.hide((yn.get("hide")||"").split(",").filter(Boolean));const re=Tv(be.spawn.x,be.spawn.z);re.yaw=be.spawn.yaw,re.pitch=-.08,re.respawn=()=>{re.x=be.spawn.x,re.z=be.spawn.z,re.y=0,re.vy=0,re.yaw=be.spawn.yaw},X&&Be.restore(X);const w=performance.now()-me;return{room:J,C:be,phys:Te,sys:Be,view:Pe,pl:re,buildMs:w}}function g(){u&&(u.view.dispose(),u.phys.dispose(),u=null)}let m="grip",M=null;const A=$v();p.tool(m);let y="cut";const T=J=>{y=J,p.tool(m,y)},R=()=>{if(u&&m==="grip"&&u.sys.S.held){u.sys.turnHeld(u.pl);return}m!=="cut"&&(m="cut"),T(y==="cut"?"weld":"cut")};p.onMode(()=>T(y==="cut"?"weld":"cut")),p.onTurn(()=>{u&&u.sys.turnHeld(u.pl)});const b={press:new Set,fire:!1,rmb:!1},L=(J,X)=>{u&&(u.pl.yaw-=J*.0022,u.pl.pitch=Math.max(-1.45,Math.min(1.45,u.pl.pitch-X*.0022)))};addEventListener("keydown",J=>{J.repeat||(h.setDevice("kbm"),h.keyDown(J.code),J.code==="KeyR"&&R(),["Space","KeyQ","KeyF","KeyE"].includes(J.code)&&J.preventDefault())}),addEventListener("keyup",J=>h.keyUp(J.code)),addEventListener("pointermove",J=>{J.pointerType==="mouse"&&(J.movementX||J.movementY)&&h.setDevice("kbm")},{passive:!0}),n.addEventListener("mousedown",J=>{if(h.device!=="touch"){if(p.noteOpen){p.note("");return}if(document.pointerLockElement!==n){try{const X=n.requestPointerLock();X&&X.catch&&X.catch(()=>{})}catch{}return}J.button===0&&(b.fire=!0,b.press.add("fire")),J.button===2&&(b.press.add("throw"),b.rmb=!0)}}),addEventListener("mouseup",J=>{J.button===0&&(b.fire=!1),J.button===2&&(b.rmb=!1)}),addEventListener("blur",()=>{b.fire=!1,b.rmb=!1}),addEventListener("contextmenu",J=>J.preventDefault()),addEventListener("mousemove",J=>{document.pointerLockElement===n&&L(J.movementX,J.movementY)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),f.resize()});const O=J=>[J.x,J.y+J.eye,J.z],z=J=>{const X=Math.cos(J.pitch);return[-Math.sin(J.yaw)*X,Math.sin(J.pitch),-Math.cos(J.yaw)*X]},V=J=>u1(u.C,u.room,ts,J,u.sys.S.partKind);function H(J,X,me){const{sys:ye}=u,be=ye.S,F=p.L,P=V(J);if(be.drag)return{text:F.dragging};if(be.held&&ye.cutter.snapPose(be.held))return{text:F.snap};const ee=!!(J&&J.kind==="static"&&J.box&&["truss","gate"].includes(J.box.kind));if(m==="grip"){const Pe=!be.held&&!be.noteHeld?ye.grabInfo(J):null;return ee?{text:`${P} - ${F.shell}`,no:!0}:Pe?Pe.why==="тяжело"?{text:`${P} · ${F.heavy}`}:{text:`${P} · ${F.holds.replace("{k}",Eo[ts].many[Pe.kind]||Eo[ts].many.weld).replace("{n}",Pe.n)}`,no:!0}:{text:P}}if(be.strain&&be.t-be.strain.t<.4)return{text:F.strain.replace("{k}",Math.round(be.strain.k*100)),no:!0};if(be.stroke&&b.fire&&y==="cut"){const Pe=be.stroke,re=V({kind:"part",id:Pe.id});return Pe.why?{text:`${re} · ${F.refuse[Pe.why]||Pe.why}`,no:!0}:Pe.ok?{text:`${re} · ${Pe.kind==="loop"?F.hole:Pe.kind==="open"?F.poly:F.release}`}:{text:`${re} · ${Pe.t>.45?F.short:F.lead}`,no:Pe.t>.45}}if(!J&&!(y==="weld"&&be.held)){const Pe=ye.aim(X,me,6);return Pe&&Pe.kind==="part"?{text:`${V(Pe)} · ${y==="weld"?F.weldno.далеко:F.tooFar}`,no:!0}:{text:""}}if(y==="weld"&&!(J&&J.kind==="plate"&&J.seated)){const Pe=ye.cutter.weldInfo(J);return Pe.why?{text:`${be.held?V({kind:"part",id:be.held}):P} · ${F.weldno[Pe.why]}`,no:!Pe.done}:{text:`${V({kind:"part",id:Pe.id})} + ${Pe.with==="world"?Pe.box&&V({kind:"static",id:Pe.box.prefab||Pe.box.id,box:Pe.box})||F.world:V({kind:"part",id:Pe.with})} - ${F.weldv}`}}if(be.refused&&be.t-be.refused.t<1.2&&b.fire)return{text:`${P} · ${F.refuse[be.refused.why]}`,no:!0};const we=ye.cutInfo(J);if(!we)return{text:P};if(we.j)return{text:`${Eo[ts][ye.cutter.jointKind(we.j)]||Eo[ts].weld} - ${F.cutv[we.verb]}`};if(we.verb==="нет")return{text:`${P} ${ee?"-":"·"} ${we.shell?F.shell:F.cutv.нет}`,no:!0};if(we.verb==="болты")return{text:`${P} · ${F.cutv.болты.replace("{n}",we.n)}`};const Te=we.verb==="резать"&&J.kind==="part"?ye.cutter.weldInfo(J):null,Be=Te&&!Te.why&&Te.with!=="world"&&Math.hypot(...Te.at.map((Pe,re)=>Pe-J.at[re]))<.05;return{text:`${P} - ${F.cutv[we.verb]}${Be?" · "+F.seamHere:""}`}}function Q(J){if(m!=="cut"||y!=="cut"||!J)return[];const{sys:X}=u,me=[];if(J.kind==="bolt"||J.kind==="plate"){const ye=X.panels.view(J.id);if(ye.plate==="on"&&!ye.seated)for(let be=0;be<4;be++)ye.bolts[be]||me.push({at:X.boltAt(J.id,be),hot:J.kind==="bolt"?J.i===be:be===ye.bolts.findIndex(F=>!F)})}else if(J.kind==="part"){const ye=X.cutter.nearJoint(J.id,J.at);for(const be of X.cutter.jointsOf(J.id))if(X.cutter.jointKind(be)!=="seam"||be===ye)for(const F of X.cutter.spots(be))me.push({at:F,hot:be===ye})}return me}let G="grip",j={text:""},de="",te=-1;const Ce=J=>{const X=u.sys.usable(J);return X?p.L.v[X]:""},ae={frame:[],phys:[],gap:[]},Me=(J,X)=>{J.push(X),J.length>240&&J.shift()},ge=J=>{if(!J.length)return 0;const X=J.slice().sort((me,ye)=>me-ye);return X[Math.floor(.95*(X.length-1))]},De=8,Xe={cut:null,blast:null};let _e=0;function Ne(J,X){const me=u.sys.S;for(;_e<me.evN;_e++){const ye=me.events[me.events.length-(me.evN-_e)];if(!ye)continue;const be=ye.kind==="explode"?"blast":ye.kind==="joint_cut"||ye.kind==="split"?"cut":"";be&&(Xe[be]={until:me.t+De,f:Xe[be]&&me.t<Xe[be].until?Xe[be].f:[],p:Xe[be]&&me.t<Xe[be].until?Xe[be].p:[]})}for(const ye of Object.values(Xe))ye&&me.t<ye.until&&ye.f.length<2e3&&(ye.f.push(J),ye.p.push(X))}let Fe=0,Ge=-9;const Ue=J=>{p.msg(J),Ge=u.sys.S.t};function Ye(){const J=u.sys.S,X=p.L;for(Fe>J.evN&&(Fe=0);Fe<J.evN;Fe++){const me=J.events[J.events.length-(J.evN-Fe)];me&&(me.kind==="seam_broke"?Ue(X.broke):me.kind==="fall"?Ue(X.fell.replace("{h}",me.h.toFixed(1)).replace("{d}",me.dmg)):me.kind==="death"?Ue(me.cause==="fall"?X.died:X.dying):me.kind==="exit"?Ue(X.exit):me.kind==="ride_off"?Ue(X.ride):me.kind==="cut_short"&&!me.why?Ue(X.short):me.kind==="cut_refused"?Ue(X.refuse[me.why]||me.why):me.kind==="cut_error"&&Ue(X.refuse.сбой))}Ge>-5&&(J.t-Ge>2.5||J.t<Ge)&&(p.msg(""),Ge=-9),p.hp(J.hp),p.carry(!!J.held&&!J.drag)}function dt(J){if(!u)return;const{sys:X,pl:me}=u;h.frame(b,L),A.sense(b),p.noteOpen&&((b.press.has("e")||b.fireNew)&&p.note(""),b.press.clear(),b.fire=!1);for(const $ of A.modes(b,m))m=$,p.tool(m,y);me.input.forward=b.fwd||0,me.input.strafe=b.strafe||0,me.input.jump=b.press.has("jump"),me.input.crouch=!!b.crouch,me.input.crawl=!!b.crawl;const ye=X.burden(),be=X.S.stun>0;me.speed=(b.run?5.2:3.2)*ye.speed*(be?.25:1),me.jumpH=Qu.jumpH*ye.jump,be&&(me.input.jump=!1),$e(J);const F=O(me),P=z(me);if(M=m!=="cut"?X.aimGrip(F,P,2.3):y==="weld"?X.aimWeld(F,P,2.6):X.aim(F,P,2.6),b.press.has("e")&&X.use(M)==="запись"){const ce=u.C.prefabOf[M.id];p.note((u.room.texts[ts]||u.room.texts.ru)[ce.text])}const ee=A.grip(b,{able:m==="grip"&&!p.noteOpen,holding:!!(X.S.held||X.S.noteHeld),t:X.S.t});b.fireNew&&(G=m);const we=()=>X.S.noteHeld?X.notes.stick(M,P):X.drop();ee==="take"?X.grab(M)&&A.took(X.S.t):ee==="drop"&&G==="grip"&&we();const Te=A.throw(b,{holding:!!(X.S.held||X.S.noteHeld),t:X.S.t});Te&&(X.S.noteHeld?we():X.throwHeld(P,Te)),X.S.firing=A.cutting(b,m)&&y==="cut";const Be=A.cutting(b,m)&&(M||y==="weld"&&X.S.held)?X.cut(M,J,{o:F,d:P},y):"",Pe=X.step(J,me);Me(ae.phys,Pe),Ye(),b.press.clear();const re=!!(M&&X.doorOf(M)&&!X.isOn(X.doorOf(M))),w=V(M),B=Ce(M),I=X.canGrab(M),K=[M&&M.kind+M.id+(M.i??""),m,y,X.S.held,X.S.drag].join("|");return(K!==de||X.S.t-te>.1||X.S.t<te)&&(j=H(M,F,P),de=K,te=X.S.t),p.target(j.text.replace(/\{([RF])\}/g,($,ce)=>p.L[(h.device==="touch"?"touch":"key")+ce]),B,re,j.no),u.view.marks(Q(M)),p.touch.update({act:B?"e":I?"grip":M&&X.canCut(M)?"cut":"",text:B||(I?w:""),hold:!1,ring:0,held:!!(X.S.held||X.S.noteHeld),ladder:!1,heat:0,over:!1,kickCd:0,slow:M&&M.kind==="bolt"?.55:1,hp:1}),p.bar(Be?X.S.stroke?X.S.stroke.prog:X.progress(M):0),p.flash(X.S.flash),Pe}function $e(J){const{sys:X,pl:me}=u,ye=X.playerCol(me);if(Av(me,ye.col,J,ye.extra,ye.soft),me.kx||me.kz){const be=me.x,F=me.z;me.x+=me.kx*J,me.z+=me.kz*J,Ko(me,be,F,[ye.col.boxes,ye.extra],[],Hn.r,P=>P.y1>me.y+Hn.step&&P.y0<me.y+me.h),me.kx*=Math.pow(.05,J),me.kz*=Math.pow(.05,J)}}function st(J){if(!u)return;const{pl:X,view:me}=u,ye=O(X);return Vn(ye[0],ye[1],ye[2],o.position),ys(ye[2],o.quaternion).multiply(new dn().setFromEuler(new En(X.pitch,X.yaw,0,"YXZ"))),me.update(u.sys,J,ye,X),e.info.reset(),f.render(),e.info.render}function gt(){const J=u.sys.S,X=J.last,me=J.work;let ye="";return X&&(ye+=`
последнее: ${X.what} · ${V({kind:"part",id:X.id})||X.id} (${X.id})${X.pts?` · точек ${X.pts}`:""}${X.cells?`, ячеек ${X.cells}`:""} -> ${X.out||"?"} · ${X.ms} мс, шагов ${X.n} · ${(J.t-X.t).toFixed(0)} с назад`),me&&me.ms>8&&(ye+=`
расчёт: ${me.what} ${me.ms.toFixed(1)} мс, шагов ${me.n}`),et.n&&(ye+=`
ошибка кадра (${et.n}): ${et.msg}`),ye}const et={n:0,msg:""},Pt=J=>{et.n++,et.msg=String(J&&J.message||J).slice(0,120),os.dataset.roomFault=et.n,et.n<5&&console.error("[room] кадр:",J)};let Mt=0,At=0,_t=0,Ht=0;function He(J){if(At++,J-Mt<500)return;_t=At*1e3/(J-Mt),At=0,Mt=J;const X=u.phys.stats(),me=u.view.stats(),ye=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" МБ":"н/д",be=(P,ee)=>{const we=Xe[P];return we&&we.f.length?`
после ${ee} (${De} с): кадр p95 ${ge(we.f).toFixed(1)}, худший ${Math.max(...we.f).toFixed(1)} мс; физика p95 ${ge(we.p).toFixed(2)}, худший ${Math.max(...we.p).toFixed(2)} мс`:""},F=`${u.room.id} · ${To} · ${$s}
кадр ${_t.toFixed(0)} к/с, p95 ${ge(ae.frame).toFixed(1)} мс · физика p95 ${ge(ae.phys).toFixed(2)} мс
тела: не спят ${X.awake}, спят ${X.asleep} из ${X.total} · куски ${u.sys.S.pieces.size} (ячеек ${u.sys.cutter.cellCount()}), запас ${u.sys.cutter.load().toFixed(1)} из ${u.sys.cutter.cap}, слито ${u.sys.S.merged.length}${gt()}
вызовы ${Ht}, треуг. ${me.tris}, память ${ye}, геом. ${e.info.memory.geometries}, текст. ${e.info.memory.textures}
кадр в кадр p95 ${ge(ae.gap).toFixed(1)} мс, экран ${innerWidth}x${innerHeight} x${devicePixelRatio.toFixed(2)}${be("cut","реза")}${be("blast","взрыва")}`;p.fps(F),os.dataset.roomFps=_t.toFixed(1)}const qe=yn.get("src");u=await v(qe&&/^[a-z0-9_./-]+\.json$/i.test(qe)&&!qe.includes("..")?await(await fetch(qe,{cache:"no-store"})).json():await x1(f1)),p.note("");let ot=performance.now(),ut=ot,ne=0;if(!qa){const J=X=>{const me=!gs.has("noloopguard");me&&requestAnimationFrame(J);const ye=Math.min(.05,(X-ot)/1e3);ot=X;const be=performance.now();Me(ae.gap,X-ut),ut=X;let F=0;try{F=dt(ye),ne+=ye;const ee=st(ne);Ht=ee?ee.calls:0}catch(ee){if(!me)throw ee;Pt(ee)}const P=performance.now()-be;if(Me(ae.frame,P),Ne(P,F||0),tf)try{He(X)}catch(ee){Pt(ee)}me||requestAnimationFrame(J)};requestAnimationFrame(J)}const pt=1/60,at={get id(){return u&&u.room.id},state(){const J=u.sys.S;return{id:u.room.id,phys:To,tier:$s,t:+J.t.toFixed(2),player:{x:+u.pl.x.toFixed(3),y:+u.pl.y.toFixed(3),ground:u.pl.ground,z:+u.pl.z.toFixed(3),yaw:+u.pl.yaw.toFixed(3),pitch:+u.pl.pitch.toFixed(3),crouch:!!u.pl.crouch},tool:m,held:J.held,target:M&&{kind:M.kind,id:M.id},lit:u.C.lights.map(X=>[X.id,u.sys.isOn(X.id)]),joints:[...J.joints.keys()],cables:[...J.cablesCut],windows:[...J.windows].map(([X,me])=>[X,me.broken]),p:+J.p.toFixed(3),doors:[...J.doors].map(([X,me])=>[X,+me.open.toFixed(2)]),hp:+J.hp.toFixed(1),stun:+J.stun.toFixed(2),exit:J.exit,anchored:[...J.anchored],strain:J.strain,pieces:[...J.pieces.keys()],merged:J.merged.map(X=>X.id),noteHeld:J.noteHeld,notes:[...J.notes.values()].map(X=>[X.id,X.on]),panels:u.C.panels.map(X=>[X.id,u.sys.panels.view(X.id).plate]),burned:J.burned,ejected:J.ejected,deaths:J.deaths,events:J.events.slice(-40),bodies:u.phys.stats()}},put(J,X){const me=u.pl;if(me.x=J[0],me.z=J[1],me.y=J[2]||0,me.vy=0,me.ground=!J[2],u.sys.S.peak=null,X){const ye=O(me),be=[X[0]-ye[0],X[1]-ye[1],X[2]-ye[2]];me.yaw=Math.atan2(-be[0],-be[2]),me.pitch=Math.atan2(be[1],Math.hypot(be[0],be[2]))}return at.aim()},frameIn(J){const X=u.pl;J.yaw!==void 0&&(X.yaw=J.yaw),J.pitch!==void 0&&(X.pitch=J.pitch),J.tool&&J.tool!==m&&(m=J.tool,p.tool(m,y)),J.mode&&J.mode!==y&&T(J.mode),J.turn&&u.sys.turnHeld(X);const me={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD"};for(const be in me)J[be]?h.keyDown(me[be]):h.keyUp(me[be]);J.jump&&h.press("jump");const ye=b.fire;b.fire=!!J.fire,J.fire&&!ye&&b.press.add("fire"),dt(pt),ne+=pt},frameEnd(){for(const J of["KeyW","KeyS","KeyA","KeyD"])h.keyUp(J);b.fire=!1},aim(){return M=u.sys.aim(O(u.pl),z(u.pl),m==="cut"?2.6:2.3),M&&{kind:M.kind,id:M.id,t:+M.t.toFixed(2),i:M.i}},tool(J,X){return m=J,X&&(y=X),p.tool(J,y),m},act(J,X=0){const me=()=>O(u.pl),ye=()=>z(u.pl);if(J==="cut"){m="cut";let be=0;for(let F=0;F<Math.round(X/pt);F++)M=u.sys.aim(me(),ye(),2.6),M&&(u.sys.cut(M,pt,{o:me(),d:ye()},y),be++),u.sys.step(pt,u.pl);return be}return J==="grab"?(m="grip",M=u.sys.aimGrip(me(),ye(),2.3),u.sys.grab(M)):J==="use"?(M=u.sys.aim(me(),ye(),2.3),u.sys.use(M)):J==="throw"?u.sys.throwHeld(ye(),X||1):null},advance(J){const X=Math.round(J/1e3/pt);for(let me=0;me<X;me++)u.pl.input.forward=0,u.pl.input.strafe=0,u.pl.input.jump=!1,$e(pt),u.sys.step(pt,u.pl);return ne+=X*pt,X},drive(J,X={}){const me=Math.max(1,Math.round(J/1e3/pt)),ye={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",crouch:"KeyC"},be=Object.keys(ye).filter(P=>X[P]);for(const P of be)h.keyDown(ye[P]);X.fire&&(b.fire=!0,b.press.add("fire"));for(const P of X.press||[])h.press(P);const F=P=>{const ee=O(u.pl),we=[P[0]-ee[0],P[1]-ee[1],P[2]-ee[2]];u.pl.yaw=Math.atan2(-we[0],-we[2]),u.pl.pitch=Math.atan2(we[1],Math.hypot(we[0],we[2]))};for(let P=0;P<me;P++){if(X.from){const ee=me>1?P/(me-1):1;F(X.to?X.from.map((we,Te)=>we+(X.to[Te]-we)*ee):X.from)}dt(pt)}for(const P of be)h.keyUp(ye[P]);return X.fire&&(b.fire=!1),ne+=me*pt,me},frame(){const J=st(ne);return{calls:J.calls,triangles:J.triangles}},frameFrom(J,X){const me=u.pl;at.ghost||(at.ghost=new Et(new ic(.26,.78,6,16),new mn({color:14263361,roughness:.5,emissive:3810308})),r.add(at.ghost));const ye=at.ghost;ye.visible=!0,Vn(me.x,me.y+.65,me.z,ye.position),ys(me.z,ye.quaternion),u.view.update(u.sys,ne,J,me),Vn(J[0],J[1],J[2],o.position);const be=Vn(X[0],X[1],X[2],new le);o.up.set(0,1,0).applyQuaternion(ys(J[2])),o.lookAt(be),e.info.reset(),f.render(),ye.visible=!1,o.up.set(0,1,0)},idFrame(){u.view.batch.off();try{return at.idFrameRaw()}finally{u.view.batch.on()}},idFrameRaw(){const J=u.view.keyMeshes(),X=[],me=[...J.keys()],ye=new Map;r.traverse(re=>{(re.isMesh||re.isInstancedMesh)&&X.push([re,re.material,re.visible])});const be=new bs({color:0});for(const[re]of X)re.material=be;me.forEach((re,w)=>{const B=new vt().setHSL(w/me.length,1,.5),I=new bs({color:B});ye.set(re,B);for(const K of J.get(re))K.visible&&(K.material=I)});const F=r.fog;r.fog=null;const P=new ft;e.getDrawingBufferSize(P);const ee=new kn(Math.max(1,P.x>>1),Math.max(1,P.y>>1));e.setRenderTarget(ee),e.setClearColor(0,1),e.clear();const we=O(u.pl);Vn(we[0],we[1],we[2],o.position),ys(we[2],o.quaternion).multiply(new dn().setFromEuler(new En(u.pl.pitch,u.pl.yaw,0,"YXZ"))),u.view.update(u.sys,ne,we,u.pl);for(const[re]of X)re.isMesh&&re.material===be&&re.material.transparent&&(re.visible=!1);e.render(r,o);const Te=new Uint8Array(ee.width*ee.height*4);e.readRenderTargetPixels(ee,0,0,ee.width,ee.height,Te),e.setRenderTarget(null),ee.dispose(),r.fog=F;for(const[re,w,B]of X)re.material=w,re.visible=B;const Be=Object.fromEntries(me.map(re=>[re,0])),Pe=me.map(re=>ye.get(re)).map(re=>[re.r*255,re.g*255,re.b*255]);for(let re=0;re<Te.length;re+=4){if(Te[re]+Te[re+1]+Te[re+2]<30)continue;let w=-1,B=1e9;Pe.forEach((I,K)=>{const $=Math.abs(I[0]-Te[re])+Math.abs(I[1]-Te[re+1])+Math.abs(I[2]-Te[re+2]);$<B&&(B=$,w=K)}),w>=0&&B<60&&Be[me[w]]++}return{px:Be,total:ee.width*ee.height}},passCalls(){st(ne),e.info.reset(),e.setRenderTarget(null);const J=[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate];e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1;for(const me of u.view.pool.spots)me.shadow.needsUpdate=!1;e.render(r,o),[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate]=J;const X={calls:e.info.render.calls,triangles:e.info.render.triangles};return st(ne),X},weldMany(J,X=10){const me=u.sys,ye=me.cutter,be=me.phys,F=me.S,[P,ee,we]=u.C.size;at.cutMany(J+X);const Te=[...F.pieces.keys()].sort((I,K)=>Math.max(...be.half(I))-Math.max(...be.half(K))),Be=Te.length&&J>30?.5:.8,Pe=Math.floor((P-.8)/Be),re=Math.floor((we-.8)/Be);for(const I of Te)for(const K of ye.jointsOf(I))me.cutJoint(K.id);u.sys.step(pt,null);let w=0,B=0;for(const I of Te){if(B>=J||w>=Pe*re)break;const K=be.half(I),$=.6+w%Pe*Be,ce=.6+Math.floor(w/Pe)*Be,xe=be.pose(I);w++,be.setPose(I,[$,ee-K[1]-.004,ce],[0,0,0,1],!1);let Z={};for(let Ee=0;Ee<70&&!Z.id&&!Z.why;Ee++)Z=ye.weld({kind:"part",id:I,at:[$,ee-.001,ce]},pt),F.t+=pt;Z.id?B++:be.setPose(I,xe.p,xe.q,!1)}return me.anchors(!0),B},stripRoom(J=10,X=3,me=!0){const ye=u.sys,be=ye.phys,F=ye.S,P=ye.tiles,ee={panels:0,holes:0,breach:!1},we=re=>{for(let B=0;B<4;B++)ye.panels.cut(re.id,B,99);ye.grab({kind:"plate",id:re.id});const w=F.held;w&&(ye.letGo(),be.setPose(w,[1.5+ee.panels%5*1.05,.05+.03*Math.floor(ee.panels/5),3.2],[0,0,0,1],!1),ee.panels++)},Te=P.filter(re=>!re.hull&&re.u1-re.u0>.9&&re.v1-re.v0>.9),Be=["W","N","E","F","C","S"].flatMap(re=>Te.filter(w=>w.side===re).slice(0,2));for(const re of Be)ee.panels<J&&we(re);const Pe=(re,w,B,I,K)=>[...Array(10).keys()].map($=>{const ce=$/10*Math.PI*2;return[Math.cos(ce)*K,Math.sin(ce)*K]});for(const re of["sheet1","table.top","door_a.door","cupboard.leaf0","cupboard.l"]){if(ee.holes>=X||!be.has(re))continue;const w=be.half(re),B=w.indexOf(Math.min(...w)),I=[0,0,0];I[B]=1;const K=[0,0,0];K[B]=w[B];const $=Math.min(...w.filter((ce,xe)=>xe!==B))*.55;ye.cutter.holeAt(re,I,K,Pe(0,0,0,0,$))&&ee.holes++}if(me){const re=P.find(w=>w.hull&&F.openTiles.includes(w.tileOf));re&&(ye.blowHull(re.id),ee.breach=!0)}return ee},stats(){const J=u.phys.stats(),X=u.view.stats();return{phys:To,tier:$s,bodies:J,tris:X.tris,meshes:X.meshes,batches:X.batches,members:X.members,doubled:X.doubled,plan:X.plan,planN:X.planN,buildMs:+u.buildMs.toFixed(1),geometries:e.info.memory.geometries,textures:e.info.memory.textures,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null,physP95:+ge(ae.phys).toFixed(3),frameP95:+ge(ae.frame).toFixed(2),fps:_t?+_t.toFixed(1):null}},nan(){const J=[];return r.updateMatrixWorld(!0),r.traverse(X=>{X.matrixWorld.elements.some(me=>!Number.isFinite(me))&&J.push(X.type+":"+(X.userData.part||X.userData.door||X.userData.hatch||X.name||""))}),{objects:J.slice(0,20),cam:o.matrixWorld.elements.every(Number.isFinite),lights:u.view.pool.spots.concat(u.view.pool.points).map(X=>[+X.intensity.toFixed(2),X.position.toArray().every(Number.isFinite)])}},gl(){return{lost:t.lost,restored:t.restored,programs:(e.info.programs||[]).length,shadows:u.view.pool.spots.map(J=>J.shadow.needsUpdate),calls:Ht}},perfReset(){ae.frame.length=0,ae.phys.length=0},perfRun(J=120){const X=[];for(let me=0;me<J;me++)dt(pt),ne+=pt,X.push(ae.phys[ae.phys.length-1]);return{physP95:+ge(X).toFixed(3),physMax:+Math.max(...X).toFixed(3)}},frameRun(J=10){const X=[],me=[],ye=e.getContext(),be=new Uint8Array(4);for(let P=0;P<J;P++){const ee=performance.now();dt(pt),ne+=pt;const we=st(ne);me.push(performance.now()-ee),ye.readPixels(0,0,1,1,ye.RGBA,ye.UNSIGNED_BYTE,be),X.push(performance.now()-ee),Ht=we.calls}const F=X.slice().sort((P,ee)=>P-ee);return{frameP95:+ge(X).toFixed(1),frameP50:+F[Math.floor(J/2)].toFixed(1),cpuP50:+me.slice().sort((P,ee)=>P-ee)[Math.floor(J/2)].toFixed(1),calls:Ht}},cutMany(J){const X=u.sys.cutter,me=u.sys.phys,ye=u.sys.S;for(let be=0;be<400&&ye.pieces.size<J;be++){const F=me.bodies().filter(ee=>X.canSplit(ee)).map(ee=>({id:ee,h:me.half(ee)})).sort((ee,we)=>we.h[0]*we.h[1]*we.h[2]-ee.h[0]*ee.h[1]*ee.h[2]);if(!F.length)break;let P=!1;for(const{id:ee,h:we}of F){const Te=we.indexOf(Math.max(...we)),Be=[.25,.2,.15];if(Be[Te]=1,X.splitPart(ee,Be,0)){P=!0;break}}if(!P)break}return ye.pieces.size},snapshot(){return JSON.stringify(u.sys.snapshot())},async reload(J){const X=u.room,me={x:u.pl.x,z:u.pl.z,yaw:u.pl.yaw,pitch:u.pl.pitch},ye=performance.now();g();const be=performance.now();return u=await v(X,J?JSON.parse(J):null),Object.assign(u.pl,me),st(ne),{unloadMs:+(be-ye).toFixed(1),loadMs:+(performance.now()-be).toFixed(1)}},fpsNow(){return Mt=-1e9,At=Math.max(At,1),He(performance.now()),document.getElementById("rfps").textContent},hud:()=>({target:document.getElementById("rtgt").textContent,hint:document.getElementById("rhint").hidden?"":document.getElementById("rhint").textContent,note:document.getElementById("rnote").hidden?"":document.getElementById("rnotet").textContent,msg:document.getElementById("rmsg").hidden?"":document.getElementById("rmsg").textContent,fps:(document.getElementById("rfps")||{}).textContent||"",fault:et.n}),sys:()=>u.sys,view:()=>u.view};window.__room=at,st(0),os.dataset.room="ready"}v1().catch(g1);
