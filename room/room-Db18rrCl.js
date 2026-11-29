(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Ih="modulepreload",Dh=function(n,e){return new URL(n,e).href},mu={},no=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let a=function(f){return Promise.all(f.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=a(t.map(f=>{if(f=Dh(f,i),f in mu)return;mu[f]=!0;const h=f.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(i)for(let u=o.length-1;u>=0;u--){const _=o[u];if(_.href===f&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":Ih,h||(p.as="script"),p.crossOrigin="",p.href=f,c&&p.setAttribute("nonce",c),document.head.appendChild(p),h)return new Promise((u,_)=>{p.addEventListener("load",u),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return s.then(o=>{for(const l of o||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};const Jc="187",zh=0,gu=1,Nh=2,uo=1,Uh=2,io=3,Ys=0,Yn=1,ls=2,Sr=0,fo=1,xu=2,vu=3,_u=4,Fh=5,yr=100,Oh=101,Bh=102,Hh=103,Gh=104,Vh=200,Wh=201,Xh=202,qh=203,vd=204,_d=205,$h=206,Yh=207,Kh=208,Jh=209,Zh=210,jh=211,Qh=212,ep=213,tp=214,Wl=0,Xl=1,ql=2,vo=3,$l=4,Yl=5,Kl=6,Jl=7,Zc=0,np=1,ip=2,Zi=0,yd=1,bd=2,Md=3,wd=4,Sd=5,Ed=6,Td=7,Ad=300,Ar=301,_o=302,Ka=303,Ja=304,Rr=1e3,us=1001,Zl=1002,Dn=1003,sp=1004,ko=1005,$n=1006,Za=1007,fs=1008,Zn=1009,Rd=1010,Cd=1011,yo=1012,jc=1013,Ni=1014,ai=1015,Ui=1016,Qc=1017,eu=1018,Cr=1020,Pd=35902,kd=35899,Ld=1021,Id=1022,li=1023,Rs=1026,As=1027,tu=1028,Ba=1029,Ks=1030,nu=1031,iu=1033,ma=33776,ga=33777,xa=33778,va=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,Ra=37490,ac=37491,lc=37808,cc=37809,uc=37810,fc=37811,dc=37812,hc=37813,pc=37814,mc=37815,gc=37816,xc=37817,vc=37818,_c=37819,yc=37820,bc=37821,Mc=36492,wc=36494,Sc=36495,Ec=36283,Tc=36284,Ca=36285,Ac=36286,rp=3200,Pa=0,op=1,Pi="",In="srgb",ka="srgb-linear",La="linear",tn="srgb",ja=7680,ap=519,lp=512,cp=513,up=514,Dd=515,fp=516,dp=517,zd=518,Nd=519,hp=35044,yu="300 es",Ii=2e3,bo=2001;function pp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mp(){const n=Ia("canvas");return n.style.display="block",n}const bu={};function Mu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ud(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Dt(...n){n=Ud(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Yt(...n){n=Ud(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _a(...n){const e=n.join(" ");e in bu||(bu[e]=!0,Dt(...n))}function gp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const xp={[Wl]:Wl,[ql]:Kl,[$l]:$l,[vo]:Yl,[Xl]:Xl,[Kl]:ql,[Jl]:Jl,[Yl]:vo};class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qa=Math.PI/180,Da=180/Math.PI;function Nr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function vp(n,e){return(n%e+e)%e}function el(n,e,t){return(1-t)*n+t*e}function _p(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function su(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yp(n,e){if(e.constructor===Float32Array)return n;const t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function bp(n,e){if(e.constructor===Float32Array)return n;const t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class at{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,l){let c=i[s+0],a=i[s+1],f=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],u=r[o+2],_=r[o+3];if(h!==_||c!==d||a!==p||f!==u){let g=c*d+a*p+f*u+h*_;g<0&&(d=-d,p=-p,u=-u,_=-_,g=-g);let m=1-l;if(g<.9995){const M=Math.acos(g),R=Math.sin(M);m=Math.sin(m*M)/R,l=Math.sin(l*M)/R,c=c*m+d*l,a=a*m+p*l,f=f*m+u*l,h=h*m+_*l}else{c=c*m+d*l,a=a*m+p*l,f=f*m+u*l,h=h*m+_*l;const M=1/Math.sqrt(c*c+a*a+f*f+h*h);c*=M,a*=M,f*=M,h*=M}}e[t]=c,e[t+1]=a,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const l=i[s],c=i[s+1],a=i[s+2],f=i[s+3],h=r[o],d=r[o+1],p=r[o+2],u=r[o+3];return e[t]=l*u+f*h+c*p-a*d,e[t+1]=c*u+f*d+a*h-l*p,e[t+2]=a*u+f*p+l*d-c*h,e[t+3]=f*u-l*h-c*d-a*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,c=Math.sin,a=l(i/2),f=l(s/2),h=l(r/2),d=c(i/2),p=c(s/2),u=c(r/2);switch(o){case"XYZ":this._x=d*f*h+a*p*u,this._y=a*p*h-d*f*u,this._z=a*f*u+d*p*h,this._w=a*f*h-d*p*u;break;case"YXZ":this._x=d*f*h+a*p*u,this._y=a*p*h-d*f*u,this._z=a*f*u-d*p*h,this._w=a*f*h+d*p*u;break;case"ZXY":this._x=d*f*h-a*p*u,this._y=a*p*h+d*f*u,this._z=a*f*u+d*p*h,this._w=a*f*h-d*p*u;break;case"ZYX":this._x=d*f*h-a*p*u,this._y=a*p*h+d*f*u,this._z=a*f*u-d*p*h,this._w=a*f*h+d*p*u;break;case"YZX":this._x=d*f*h+a*p*u,this._y=a*p*h+d*f*u,this._z=a*f*u-d*p*h,this._w=a*f*h-d*p*u;break;case"XZY":this._x=d*f*h-a*p*u,this._y=a*p*h-d*f*u,this._z=a*f*u+d*p*h,this._w=a*f*h+d*p*u;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],l=t[5],c=t[9],a=t[2],f=t[6],h=t[10],d=i+l+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-a)*p,this._z=(o-s)*p}else if(i>l&&i>h){const p=2*Math.sqrt(1+i-l-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+a)/p}else if(l>h){const p=2*Math.sqrt(1+l-i-h);this._w=(r-a)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+h-i-l);this._w=(o-s)/p,this._x=(r+a)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,l=t._x,c=t._y,a=t._z,f=t._w;return this._x=i*f+o*l+s*a-r*c,this._y=s*f+o*c+r*l-i*a,this._z=r*f+o*a+i*c-s*l,this._w=o*f-i*l-s*c-r*a,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,o=-o,l=-l);let c=1-t;if(l<.9995){const a=Math.acos(l),f=Math.sin(a);c=Math.sin(c*a)/f,t=Math.sin(t*a)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ie{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,l=e.z,c=e.w,a=2*(o*s-l*i),f=2*(l*t-r*s),h=2*(r*i-o*t);return this.x=t+c*a+o*h-l*f,this.y=i+c*f+l*a-r*h,this.z=s+c*h+r*f-o*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tl=new ie,wu=new Pn;class Ft{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,l,c,a){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,c,a)}set(e,t,i,s,r,o,l,c,a){const f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[3],c=i[6],a=i[1],f=i[4],h=i[7],d=i[2],p=i[5],u=i[8],_=s[0],g=s[3],m=s[6],M=s[1],R=s[4],v=s[7],y=s[2],T=s[5],b=s[8];return r[0]=o*_+l*M+c*y,r[3]=o*g+l*R+c*T,r[6]=o*m+l*v+c*b,r[1]=a*_+f*M+h*y,r[4]=a*g+f*R+h*T,r[7]=a*m+f*v+h*b,r[2]=d*_+p*M+u*y,r[5]=d*g+p*R+u*T,r[8]=d*m+p*v+u*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],f=e[8];return t*o*f-t*l*a-i*r*f+i*l*c+s*r*a-s*o*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],f=e[8],h=f*o-l*a,d=l*c-f*r,p=a*r-o*c,u=t*h+i*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/u;return e[0]=h*_,e[1]=(s*a-f*i)*_,e[2]=(l*i-s*o)*_,e[3]=d*_,e[4]=(f*t-s*c)*_,e[5]=(s*r-l*t)*_,e[6]=p*_,e[7]=(i*c-a*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,l){const c=Math.cos(r),a=Math.sin(r);return this.set(i*c,i*a,-i*(c*o+a*l)+o+e,-s*a,s*c,-s*(-a*o+c*l)+l+t,0,0,1),this}scale(e,t){return _a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(e,t)),this}rotate(e){return _a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return _a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new Ft,Su=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){const n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:e,whitePoint:i,transfer:La,toXYZ:Su,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:tn,toXYZ:Su,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}const Wt=Mp();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let tr;class wp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=Ia("canvas")),tr.width=e.width,tr.height=e.height;const s=tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ia("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sp=0;class ru{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(il(s[o].image)):r.push(il(s[o]))}else r=il(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}let Ep=0;const sl=new ie;class Nn extends js{constructor(e=Nn.DEFAULT_IMAGE,t=Nn.DEFAULT_MAPPING,i=us,s=us,r=$n,o=fs,l=li,c=Zn,a=Nn.DEFAULT_ANISOTROPY,f=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Nr(),this.name="",this.source=new ru(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Ad;Nn.DEFAULT_ANISOTROPY=1;class ln{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,a=c[0],f=c[4],h=c[8],d=c[1],p=c[5],u=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(u+g)<.1&&Math.abs(a+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(a+1)/2,v=(p+1)/2,y=(m+1)/2,T=(f+d)/4,b=(h+_)/4,E=(u+g)/4;return R>v&&R>y?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=T/i,r=b/i):v>y?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=E/s):y<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),i=b/r,s=E/r),this.set(i,s,r,t),this}let M=Math.sqrt((g-u)*(g-u)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(g-u)/M,this.y=(h-_)/M,this.z=(d-f)/M,this.w=Math.acos((a+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tp extends js{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ru(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Tp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fd extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Xt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,l,c,a,f,h,d,p,u,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,l,c,a,f,h,d,p,u,_,g)}set(e,t,i,s,r,o,l,c,a,f,h,d,p,u,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=c,m[2]=a,m[6]=f,m[10]=h,m[14]=d,m[3]=p,m[7]=u,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),a=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*f,p=o*h,u=l*f,_=l*h;t[0]=c*f,t[4]=-c*h,t[8]=a,t[1]=p+u*a,t[5]=d-_*a,t[9]=-l*c,t[2]=_-d*a,t[6]=u+p*a,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,p=c*h,u=a*f,_=a*h;t[0]=d+_*l,t[4]=u*l-p,t[8]=o*a,t[1]=o*h,t[5]=o*f,t[9]=-l,t[2]=p*l-u,t[6]=_+d*l,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,p=c*h,u=a*f,_=a*h;t[0]=d-_*l,t[4]=-o*h,t[8]=u+p*l,t[1]=p+u*l,t[5]=o*f,t[9]=_-d*l,t[2]=-o*a,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,p=o*h,u=l*f,_=l*h;t[0]=c*f,t[4]=u*a-p,t[8]=d*a+_,t[1]=c*h,t[5]=_*a+d,t[9]=p*a-u,t[2]=-a,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,p=o*a,u=l*c,_=l*a;t[0]=c*f,t[4]=_-d*h,t[8]=u*h+p,t[1]=h,t[5]=o*f,t[9]=-l*f,t[2]=-a*f,t[6]=p*h+u,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,p=o*a,u=l*c,_=l*a;t[0]=c*f,t[4]=-h,t[8]=a*f,t[1]=d*h+_,t[5]=o*f,t[9]=p*h-u,t[2]=u*h-p,t[6]=l*f,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,i){const s=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),_s.crossVectors(i,ti),_s.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),_s.crossVectors(i,ti)),_s.normalize(),Lo.crossVectors(ti,_s),s[0]=_s.x,s[4]=Lo.x,s[8]=ti.x,s[1]=_s.y,s[5]=Lo.y,s[9]=ti.y,s[2]=_s.z,s[6]=Lo.z,s[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],l=i[4],c=i[8],a=i[12],f=i[1],h=i[5],d=i[9],p=i[13],u=i[2],_=i[6],g=i[10],m=i[14],M=i[3],R=i[7],v=i[11],y=i[15],T=s[0],b=s[4],E=s[8],k=s[12],I=s[1],D=s[5],z=s[9],X=s[13],N=s[2],H=s[6],te=s[10],j=s[14],_e=s[3],oe=s[7],ye=s[11],de=s[15];return r[0]=o*T+l*I+c*N+a*_e,r[4]=o*b+l*D+c*H+a*oe,r[8]=o*E+l*z+c*te+a*ye,r[12]=o*k+l*X+c*j+a*de,r[1]=f*T+h*I+d*N+p*_e,r[5]=f*b+h*D+d*H+p*oe,r[9]=f*E+h*z+d*te+p*ye,r[13]=f*k+h*X+d*j+p*de,r[2]=u*T+_*I+g*N+m*_e,r[6]=u*b+_*D+g*H+m*oe,r[10]=u*E+_*z+g*te+m*ye,r[14]=u*k+_*X+g*j+m*de,r[3]=M*T+R*I+v*N+y*_e,r[7]=M*b+R*D+v*H+y*oe,r[11]=M*E+R*z+v*te+y*ye,r[15]=M*k+R*X+v*j+y*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],l=e[5],c=e[9],a=e[13],f=e[2],h=e[6],d=e[10],p=e[14],u=e[3],_=e[7],g=e[11],m=e[15],M=c*p-a*d,R=l*p-a*h,v=l*d-c*h,y=o*p-a*f,T=o*d-c*f,b=o*h-l*f;return t*(_*M-g*R+m*v)-i*(u*M-g*y+m*T)+s*(u*R-_*y+m*b)-r*(u*v-_*T+g*b)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],a=e[6],f=e[10];return t*(o*f-l*a)-i*(r*f-l*c)+s*(r*a-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],l=e[5],c=e[6],a=e[7],f=e[8],h=e[9],d=e[10],p=e[11],u=e[12],_=e[13],g=e[14],m=e[15],M=t*l-i*o,R=t*c-s*o,v=t*a-r*o,y=i*c-s*l,T=i*a-r*l,b=s*a-r*c,E=f*_-h*u,k=f*g-d*u,I=f*m-p*u,D=h*g-d*_,z=h*m-p*_,X=d*m-p*g,N=M*X-R*z+v*D+y*I-T*k+b*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/N;return e[0]=(l*X-c*z+a*D)*H,e[1]=(s*z-i*X-r*D)*H,e[2]=(_*b-g*T+m*y)*H,e[3]=(d*T-h*b-p*y)*H,e[4]=(c*I-o*X-a*k)*H,e[5]=(t*X-s*I+r*k)*H,e[6]=(g*v-u*b-m*R)*H,e[7]=(f*b-d*v+p*R)*H,e[8]=(o*z-l*I+a*E)*H,e[9]=(i*I-t*z-r*E)*H,e[10]=(u*T-_*v+m*M)*H,e[11]=(h*v-f*T-p*M)*H,e[12]=(l*k-o*D-c*E)*H,e[13]=(t*D-i*k+s*E)*H,e[14]=(_*R-u*y-g*M)*H,e[15]=(f*y-h*R+d*M)*H,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,l=e.y,c=e.z,a=r*o,f=r*l;return this.set(a*o+i,a*l-s*c,a*c+s*l,0,a*l+s*c,f*l+i,f*c-s*o,0,a*c-s*l,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,l=t._z,c=t._w,a=r+r,f=o+o,h=l+l,d=r*a,p=r*f,u=r*h,_=o*f,g=o*h,m=l*h,M=c*a,R=c*f,v=c*h,y=i.x,T=i.y,b=i.z;return s[0]=(1-(_+m))*y,s[1]=(p+v)*y,s[2]=(u-R)*y,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(d+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(u+R)*b,s[9]=(g-M)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=nr.set(s[0],s[1],s[2]).length();const l=nr.set(s[4],s[5],s[6]).length(),c=nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_i.copy(this);const a=1/o,f=1/l,h=1/c;return _i.elements[0]*=a,_i.elements[1]*=a,_i.elements[2]*=a,_i.elements[4]*=f,_i.elements[5]*=f,_i.elements[6]*=f,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=o,i.y=l,i.z=c,this}makePerspective(e,t,i,s,r,o,l=Ii,c=!1){const a=this.elements,f=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s);let u,_;if(c)u=r/(o-r),_=o*r/(o-r);else if(l===Ii)u=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===bo)u=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=f,a[4]=0,a[8]=d,a[12]=0,a[1]=0,a[5]=h,a[9]=p,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=_,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(e,t,i,s,r,o,l=Ii,c=!1){const a=this.elements,f=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s);let u,_;if(c)u=1/(o-r),_=o/(o-r);else if(l===Ii)u=-2/(o-r),_=-(o+r)/(o-r);else if(l===bo)u=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=f,a[4]=0,a[8]=0,a[12]=d,a[1]=0,a[5]=h,a[9]=0,a[13]=p,a[2]=0,a[6]=0,a[10]=u,a[14]=_,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const nr=new ie,_i=new Xt,Rp=new ie(0,0,0),Cp=new ie(1,1,1),_s=new ie,Lo=new ie,ti=new ie,Tu=new Xt,Au=new Pn;class Hn{constructor(e=0,t=0,i=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],l=s[8],c=s[1],a=s[5],f=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,a));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,a),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,a),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Od{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pp=0;const Ru=new ie,ir=new Pn,ts=new Xt,Io=new ie,Br=new ie,kp=new ie,Lp=new Pn,Cu=new ie(1,0,0),Pu=new ie(0,1,0),ku=new ie(0,0,1),Lu={type:"added"},Ip={type:"removed"},sr={type:"childadded",child:null},rl={type:"childremoved",child:null};class yn extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new ie,t=new Hn,i=new Pn,s=new ie(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Ft}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Od,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(ku,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Io.copy(e):Io.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Br,Io,this.up):ts.lookAt(Io,Br,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(ts),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),sr.child=e,this.dispatchEvent(sr),sr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ip),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let a=0,f=c.length;a<f;a++){const h=c[a];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,a=this.material.length;c<a;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),a=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),u=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),a.length>0&&(i.textures=a),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=s,i;function o(l){const c=[];for(const a in l){const f=l[a];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new ie(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vs extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dp={type:"move"};class ol{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const l=this._targetRay,c=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),m=this._getHandJoint(a,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],d=f.position.distanceTo(h.position),p=.02,u=.005;a.inputState.pinching&&d>p+u?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&d<=p-u&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Do={h:0,s:0,l:0};function al(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Wt.workingColorSpace){if(e=vp(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=al(o,r,e+1/3),this.g=al(o,r,e),this.b=al(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){const i=Bd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return Wt.workingToColorSpace(Fn.copy(this),e),Math.round(Vt(Fn.r*255,0,255))*65536+Math.round(Vt(Fn.g*255,0,255))*256+Math.round(Vt(Fn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Fn.copy(this),t);const i=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(i,s,r),l=Math.min(i,s,r);let c,a;const f=(l+o)/2;if(l===o)c=0,a=0;else{const h=o-l;switch(a=f<=.5?h/(o+l):h/(2-o-l),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=a,e.l=f,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=In){Wt.workingToColorSpace(Fn.copy(this),e);const t=Fn.r,i=Fn.g,s=Fn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ys),this.setHSL(ys.h+e,ys.s+t,ys.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ys),e.getHSL(Do);const i=el(ys.h,Do.h,t),s=el(ys.s,Do.s,t),r=el(ys.l,Do.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Pt;Pt.NAMES=Bd;class ou{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(e),this.density=t}clone(){return new ou(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hd extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const yi=new ie,ns=new ie,ll=new ie,is=new ie,rr=new ie,or=new ie,Iu=new ie,cl=new ie,ul=new ie,fl=new ie,dl=new ln,hl=new ln,pl=new ln;class ki{constructor(e=new ie,t=new ie,i=new ie){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),yi.subVectors(e,t),s.cross(yi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){yi.subVectors(s,t),ns.subVectors(i,t),ll.subVectors(e,t);const o=yi.dot(yi),l=yi.dot(ns),c=yi.dot(ll),a=ns.dot(ns),f=ns.dot(ll),h=o*a-l*l;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(a*c-l*f)*d,u=(o*f-l*c)*d;return r.set(1-p-u,u,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,i,s,r,o,l,c){return this.getBarycoord(e,t,i,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(o,is.y),c.addScaledVector(l,is.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return dl.setScalar(0),hl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,i),pl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dl,r.x),o.addScaledVector(hl,r.y),o.addScaledVector(pl,r.z),o}static isFrontFacing(e,t,i,s){return yi.subVectors(i,t),ns.subVectors(e,t),yi.cross(ns).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),yi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ki.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ki.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return ki.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return ki.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ki.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,l;rr.subVectors(s,i),or.subVectors(r,i),cl.subVectors(e,i);const c=rr.dot(cl),a=or.dot(cl);if(c<=0&&a<=0)return t.copy(i);ul.subVectors(e,s);const f=rr.dot(ul),h=or.dot(ul);if(f>=0&&h<=f)return t.copy(s);const d=c*h-f*a;if(d<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),t.copy(i).addScaledVector(rr,o);fl.subVectors(e,r);const p=rr.dot(fl),u=or.dot(fl);if(u>=0&&p<=u)return t.copy(r);const _=p*a-c*u;if(_<=0&&a>=0&&u<=0)return l=a/(a-u),t.copy(i).addScaledVector(or,l);const g=f*u-p*h;if(g<=0&&h-f>=0&&p-u>=0)return Iu.subVectors(r,s),l=(h-f)/(h-f+(p-u)),t.copy(s).addScaledVector(Iu,l);const m=1/(g+_+d);return o=_*m,l=d*m,t.copy(i).addScaledVector(rr,o).addScaledVector(or,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zi{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zo.copy(i.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),No.subVectors(this.max,Hr),ar.subVectors(e.a,Hr),lr.subVectors(e.b,Hr),cr.subVectors(e.c,Hr),bs.subVectors(lr,ar),Ms.subVectors(cr,lr),Is.subVectors(ar,cr);let t=[0,-bs.z,bs.y,0,-Ms.z,Ms.y,0,-Is.z,Is.y,bs.z,0,-bs.x,Ms.z,0,-Ms.x,Is.z,0,-Is.x,-bs.y,bs.x,0,-Ms.y,Ms.x,0,-Is.y,Is.x,0];return!ml(t,ar,lr,cr,No)||(t=[1,0,0,0,1,0,0,0,1],!ml(t,ar,lr,cr,No))?!1:(Uo.crossVectors(bs,Ms),t=[Uo.x,Uo.y,Uo.z],ml(t,ar,lr,cr,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ss=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],bi=new ie,zo=new zi,ar=new ie,lr=new ie,cr=new ie,bs=new ie,Ms=new ie,Is=new ie,Hr=new ie,No=new ie,Uo=new ie,Ds=new ie;function ml(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);const l=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),c=e.dot(Ds),a=t.dot(Ds),f=i.dot(Ds);if(Math.max(-Math.max(c,a,f),Math.min(c,a,f))>l)return!1}return!0}const _n=new ie,Fo=new at;let zp=0;class xn extends js{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hp,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bp(e,this.array)}}class Gd extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Vd extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Et extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Np=new zi,Gr=new ie,gl=new ie;class ps{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Np.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const t=Gr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(gl)),this.expandByPoint(Gr.copy(e.center).sub(gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Up=0;const ui=new Xt,xl=new yn,ur=new ie,ni=new zi,Vr=new zi,An=new ie;class dn extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pp(e)?Vd:Gd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return xl.lookAt(e),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){const i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Vr.setFromBufferAttribute(l),this.morphTargetsRelative?(An.addVectors(ni.min,Vr.min),ni.expandByPoint(An),An.addVectors(ni.max,Vr.max),ni.expandByPoint(An)):(ni.expandByPoint(Vr.min),ni.expandByPoint(Vr.max))}ni.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)An.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(An));if(t)for(let r=0,o=t.length;r<o;r++){const l=t[r],c=this.morphTargetsRelative;for(let a=0,f=l.count;a<f;a++)An.fromBufferAttribute(l,a),c&&(ur.fromBufferAttribute(e,a),An.add(ur)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const l=[],c=[],a=new Uint8Array(i.count);for(let k=0;k<i.count;k++)l[k]=new ie,c[k]=new ie;const f=new ie,h=new ie,d=new ie,p=new at,u=new at,_=new at,g=new ie,m=new ie;function M(k,I,D){a[k]=a[I]=a[D]=1,f.fromBufferAttribute(i,k),h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,D),p.fromBufferAttribute(r,k),u.fromBufferAttribute(r,I),_.fromBufferAttribute(r,D),h.sub(f),d.sub(f),u.sub(p),_.sub(p);const z=1/(u.x*_.y-_.x*u.y);isFinite(z)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-u.y).multiplyScalar(z),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(z),l[k].add(g),l[I].add(g),l[D].add(g),c[k].add(m),c[I].add(m),c[D].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let k=0,I=R.length;k<I;++k){const D=R[k],z=D.start,X=D.count;for(let N=z,H=z+X;N<H;N+=3)M(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const v=new ie,y=new ie,T=new ie,b=new ie;function E(k){T.fromBufferAttribute(s,k),b.copy(T);const I=l[k];v.copy(I),v.sub(T.multiplyScalar(T.dot(I))).normalize(),y.crossVectors(b,I);const z=y.dot(c[k])<0?-1:1;o.setXYZW(k,v.x,v.y,v.z,z)}for(let k=0,I=i.count;k<I;++k)a[k]&&E(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new ie,r=new ie,o=new ie,l=new ie,c=new ie,a=new ie,f=new ie,h=new ie;if(e)for(let d=0,p=e.count;d<p;d+=3){const u=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),l.fromBufferAttribute(i,u),c.fromBufferAttribute(i,_),a.fromBufferAttribute(i,g),l.add(f),c.add(f),a.add(f),i.setXYZ(u,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,a.x,a.y,a.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(l,c){const a=l.array,f=l.itemSize,h=l.normalized,d=new a.constructor(c.length*f);let p=0,u=0;for(let _=0,g=c.length;_<g;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*f;for(let m=0;m<f;m++)d[u++]=a[p++]}return new xn(d,f,h)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],a=e(c,i);t.setAttribute(l,a)}const r=this.morphAttributes;for(const l in r){const c=[],a=r[l];for(let f=0,h=a.length;f<h;f++){const d=a[f],p=e(d,i);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const a=o[l];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const a in c)c[a]!==void 0&&(e[a]=c[a]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const a=i[c];e.data.attributes[c]=a.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const a=this.morphAttributes[c],f=[];for(let h=0,d=a.length;h<d;h++){const p=a[h];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const a in s){const f=s[a];this.setAttribute(a,f.clone(t))}const r=e.morphAttributes;for(const a in r){const f=[],h=r[a];for(let d=0,p=h.length;d<p;d++)f.push(h[d].clone(t));this.morphAttributes[a]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let a=0,f=o.length;a<f;a++){const h=o[a];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new ie,Fp=new ie,Op=new Ft;class Ts{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=vl.subVectors(i,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Op.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Bp=0;class Ur extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=fo,this.side=Ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=_d,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Dt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const l in r){const c=r[l];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ts().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const rs=new ie,_l=new ie,Oo=new ie,Bo=new ie;class Hp{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_l.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Bo.copy(this.origin).sub(_l);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),l=Bo.dot(this.direction),c=-Bo.dot(Oo),a=Bo.lengthSq(),f=Math.abs(1-o*o);let h,d,p,u;if(f>0)if(h=o*c-l,d=o*l-c,u=r*f,h>=0)if(d>=-u)if(d<=u){const _=1/f;h*=_,d*=_,p=h*(h+o*d+2*l)+d*(o*h+d+2*c)+a}else d=r,h=Math.max(0,-(o*d+l)),p=-h*h+d*(d+2*c)+a;else d=-r,h=Math.max(0,-(o*d+l)),p=-h*h+d*(d+2*c)+a;else d<=-u?(h=Math.max(0,-(-o*r+l)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+a):d<=u?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+a):(h=Math.max(0,-(o*r+l)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+a);else d=o>0?-r:r,h=Math.max(0,-(o*d+l)),p=-h*h+d*(d+2*c)+a;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_l).addScaledVector(Oo,d),p}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);const i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,l,c;const a=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return a>=0?(i=(e.min.x-d.x)*a,s=(e.max.x-d.x)*a):(i=(e.max.x-d.x)*a,s=(e.min.x-d.x)*a),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,l=this.direction,c=l.x,a=l.y,f=l.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,u=t.x-o.x,_=t.y-o.y,g=t.z-o.z,m=i.x-o.x,M=i.y-o.y,R=i.z-o.z,v=Math.abs(c),y=Math.abs(a),T=Math.abs(f);let b,E,k,I,D,z,X,N,H,te,j,_e;if(v>=y&&v>=T?(k=c,z=h,H=u,_e=m,c>=0?(b=a,E=f,I=d,D=p,X=_,N=g,te=M,j=R):(b=f,E=a,I=p,D=d,X=g,N=_,te=R,j=M)):y>=T?(k=a,z=d,H=_,_e=M,a>=0?(b=f,E=c,I=p,D=h,X=g,N=u,te=R,j=m):(b=c,E=f,I=h,D=p,X=u,N=g,te=m,j=R)):(k=f,z=p,H=g,_e=R,f>=0?(b=c,E=a,I=h,D=d,X=u,N=_,te=m,j=M):(b=a,E=c,I=d,D=h,X=_,N=u,te=M,j=m)),k===0)return null;const oe=b/k,ye=E/k,de=1/k,Pe=I-oe*z,Ue=D-ye*z,se=X-oe*H,ze=N-ye*H,Be=te-oe*_e,Ye=j-ye*_e,We=Be*ze-Ye*se,Ze=Pe*Ye-Ue*Be,mt=se*Ue-ze*Pe;if(s){if(We<0||Ze<0||mt<0)return null}else if((We<0||Ze<0||mt<0)&&(We>0||Ze>0||mt>0))return null;const Qe=We+Ze+mt;if(Qe===0)return null;const gt=de*(We*z+Ze*H+mt*_e);return(Qe>0?gt<0:gt>0)?null:this.at(gt/Qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ms extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Du=new Xt,zs=new Hp,Ho=new ps,zu=new ie,Go=new ie,Vo=new ie,Wo=new ie,yl=new ie,Xo=new ie,Nu=new ie,qo=new ie;class Ut extends yn{constructor(e=new dn,t=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){Xo.set(0,0,0);for(let c=0,a=r.length;c<a;c++){const f=l[c],h=r[c];f!==0&&(yl.fromBufferAttribute(h,e),o?Xo.addScaledVector(yl,f):Xo.addScaledVector(yl.sub(t),f))}t.add(Xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Ho.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Ho,zu)===null||zs.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Du.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Du),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,a=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let u=0,_=d.length;u<_;u++){const g=d[u],m=o[g.materialIndex],M=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,y=R;v<y;v+=3){const T=l.getX(v),b=l.getX(v+1),E=l.getX(v+2);s=$o(this,m,e,i,a,f,h,T,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const M=l.getX(g),R=l.getX(g+1),v=l.getX(g+2);s=$o(this,o,e,i,a,f,h,M,R,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let u=0,_=d.length;u<_;u++){const g=d[u],m=o[g.materialIndex],M=Math.max(g.start,p.start),R=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,y=R;v<y;v+=3){const T=v,b=v+1,E=v+2;s=$o(this,m,e,i,a,f,h,T,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=u,m=_;g<m;g+=3){const M=g,R=g+1,v=g+2;s=$o(this,o,e,i,a,f,h,M,R,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Gp(n,e,t,i,s,r,o,l){let c;if(e.side===Yn?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,e.side===Ys,l),c===null)return null;qo.copy(l),qo.applyMatrix4(n.matrixWorld);const a=t.ray.origin.distanceTo(qo);return a<t.near||a>t.far?null:{distance:a,point:qo.clone(),object:n}}function $o(n,e,t,i,s,r,o,l,c,a){n.getVertexPosition(l,Go),n.getVertexPosition(c,Vo),n.getVertexPosition(a,Wo);const f=Gp(n,e,t,i,Go,Vo,Wo,Nu);if(f){const h=new ie;ki.getBarycoord(Nu,Go,Vo,Wo,h),s&&(f.uv=ki.getInterpolatedAttribute(s,l,c,a,h,new at)),r&&(f.uv1=ki.getInterpolatedAttribute(r,l,c,a,h,new at)),o&&(f.normal=ki.getInterpolatedAttribute(o,l,c,a,h,new ie),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:l,b:c,c:a,normal:new ie,materialIndex:0};ki.getNormal(Go,Vo,Wo,d.normal),f.face=d,f.barycoord=h}return f}class Tr extends Nn{constructor(e=null,t=1,i=1,s,r,o,l,c,a=Dn,f=Dn,h,d){super(null,o,l,c,a,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uu extends xn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fr=new Xt,Fu=new Xt,Yo=[],Ou=new zi,Vp=new Xt,Wr=new Ut,Xr=new ps;class wi extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),Ou.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(Ou)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),Xr.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[o+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),Fu.multiplyMatrices(i,fr),Wr.matrixWorld=Fu,Wr.raycast(e,Yo);for(let o=0,l=Yo.length;o<l;o++){const c=Yo[o];c.instanceId=r,c.object=this,t.push(c)}Yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(s*this.count),s,this.count,tu,ai));const r=this.morphTexture.source.data.data;let o=0;for(let a=0;a<i.length;a++)o+=i[a];const l=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ns=new ps,Wp=new at(.5,.5),Ko=new ie;class Pr{constructor(e=new Ts,t=new Ts,i=new Ts,s=new Ts,r=new Ts,o=new Ts){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){const s=this.planes,r=e.elements,o=r[0],l=r[1],c=r[2],a=r[3],f=r[4],h=r[5],d=r[6],p=r[7],u=r[8],_=r[9],g=r[10],m=r[11],M=r[12],R=r[13],v=r[14],y=r[15];if(s[0].setComponents(a-o,p-f,m-u,y-M).normalize(),s[1].setComponents(a+o,p+f,m+u,y+M).normalize(),s[2].setComponents(a+l,p+h,m+_,y+R).normalize(),s[3].setComponents(a-l,p-h,m-_,y-R).normalize(),i)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(a-c,p-d,m-g,y-v).normalize();else if(s[4].setComponents(a-c,p-d,m-g,y-v).normalize(),t===Ii)s[5].setComponents(a+c,p+d,m+g,y+v).normalize();else if(t===bo)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);const t=Wp.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bu=new Xt;class Ha{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pr),i[s].setFromProjectionMatrix(Bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Ha().copy(this)}}function bl(n,e){return n-e}function Xp(n,e){return n.z-e.z}function qp(n,e){return e.z-n.z}class $p{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){const r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const l=r[this.index];o.push(l),this.index++,l.start=e,l.count=t,l.z=i,l.index=s}reset(){this.list.length=0,this.index=0}}const Kn=new Xt,Yp=new Pt(1,1,1),Kp=new Pr,Jp=new Ha,Jo=new zi,Us=new ps,Ml=new ie,Hu=new ie,Gu=new ie,Zp=new ie,wl=new $p,On=new Ut,Zo=[];function jp(n,e,t=0){const i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let o=0;o<i;o++)e.setComponent(r+t,o,n.getComponent(r,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Fi(n,e){if(n.constructor!==e.constructor){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{const t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}class Qp extends Ut{constructor(e,t,i=t*2,s){super(new dn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),i=new Tr(t,e,e,li,ai);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),i=new Tr(t,e,e,Ba,Ni);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),i=new Tr(t,e,e,li,ai);i.colorSpace=Wt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){const t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const o=e.getAttribute(r),{array:l,itemSize:c,normalized:a}=o,f=new l.constructor(i*c),h=new xn(f,c,a);t.setAttribute(r,h)}if(e.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new xn(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Kn),this.getBoundingBoxAt(r,Jo).applyMatrix4(Kn),e.union(Jo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,Kn),this.getBoundingSphereAt(r,Us).applyMatrix4(Kn),e.union(Us)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:e};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(bl),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;Kn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(Yp.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const o=e.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?o.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(bl),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),o=t.getIndex(),l=this._geometryInfo[e];if(s&&o.count>l.reservedIndexCount||t.attributes.position.count>l.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=l.vertexStart,a=l.reservedVertexCount;l.vertexCount=t.getAttribute("position").count;for(const f in i.attributes){const h=t.getAttribute(f),d=i.getAttribute(f);jp(h,d,c);const p=h.itemSize;for(let u=h.count,_=a;u<_;u++){const g=c+u;for(let m=0;m<p;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(c*p,a*p)}if(s){const f=l.indexStart,h=l.reservedIndexCount;l.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(f+d,c+o.getX(d));for(let d=o.count,p=h;d<p;d++)r.setX(f+d,c);r.needsUpdate=!0,r.addUpdateRange(f,l.reservedIndexCount)}return l.start=s?l.indexStart:l.vertexStart,l.count=s?l.indexCount:l.vertexCount,l.boundingBox=null,t.boundingBox!==null&&(l.boundingBox=t.boundingBox.clone()),l.boundingSphere=null,t.boundingSphere!==null&&(l.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const i=this._geometryInfo,s=i.map((o,l)=>l).sort((o,l)=>i[o].vertexStart-i[l].vertexStart),r=this.geometry;for(let o=0,l=i.length;o<l;o++){const c=s[o],a=i[c];if(a.active!==!1){if(r.index!==null){if(a.indexStart!==t){const{indexStart:f,vertexStart:h,reservedIndexCount:d}=a,p=r.index,u=p.array,_=e-h;for(let g=f;g<f+d;g++)u[g]=u[g]+_;p.array.copyWithin(t,f,f+d),p.addUpdateRange(t,d),p.needsUpdate=!0,a.indexStart=t}t+=a.reservedIndexCount}if(a.vertexStart!==e){const{vertexStart:f,reservedVertexCount:h}=a,d=r.attributes;for(const p in d){const u=d[p],{array:_,itemSize:g}=u;_.copyWithin(e*g,f*g,(f+h)*g),u.addUpdateRange(e*g,h*g),u.needsUpdate=!0}a.vertexStart=e}e+=a.reservedVertexCount,a.start=r.index?a.indexStart:a.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){const r=new zi,o=i.index,l=i.attributes.position;for(let c=s.start,a=s.start+s.count;c<a;c++){let f=c;o&&(f=o.getX(f)),r.expandByPoint(Ml.fromBufferAttribute(l,f))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){const r=new ps;this.getBoundingBoxAt(e,Jo),Jo.getCenter(r.center);const o=i.index,l=i.attributes.position;let c=0;for(let a=s.start,f=s.start+s.count;a<f;a++){let h=a;o&&(h=o.getX(h)),Ml.fromBufferAttribute(l,h),c=Math.max(c,r.center.distanceToSquared(Ml))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){const t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(bl);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const s=new Int32Array(e),r=new Int32Array(e);Fi(this._multiDrawCounts,s),Fi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;const o=new Int32Array(e),l=new Int32Array(e),c=new Int32Array(e);Fi(this._mergedDrawCounts,o),Fi(this._mergedDrawStarts,l),Fi(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=o,this._mergedDrawStarts=l,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;const a=this._indirectTexture,f=this._matricesTexture,h=this._colorsTexture;a.dispose(),this._initIndirectTexture(),Fi(a.image.data,this._indirectTexture.image.data),f.dispose(),this._initMatricesTexture(),Fi(f.image.data,this._matricesTexture.image.data),h&&(h.dispose(),this._initColorsTexture(),Fi(h.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){const i=[...this._geometryInfo].filter(l=>l.active);if(Math.max(...i.map(l=>l.vertexStart+l.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new dn,this._initializeGeometry(r));const o=this.geometry;r.index&&Fi(r.index.array,o.index.array);for(const l in r.attributes)Fi(r.attributes[l].array,o.attributes[l].array);this._visibilityChanged=!0}raycast(e,t){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;On.material=this.material,On.geometry.index=o.index,On.geometry.attributes=o.attributes,On.geometry.boundingBox===null&&(On.geometry.boundingBox=new zi),On.geometry.boundingSphere===null&&(On.geometry.boundingSphere=new ps);for(let l=0,c=i.length;l<c;l++){if(!i[l].visible||!i[l].active)continue;const a=i[l].geometryIndex,f=s[a];On.geometry.setDrawRange(f.start,f.count),this.getMatrixAt(l,On.matrixWorld).premultiply(r),this.getBoundingBoxAt(a,On.geometry.boundingBox),this.getBoundingSphereAt(a,On.geometry.boundingSphere),On.raycast(e,Zo);for(let h=0,d=Zo.length;h<d;h++){const p=Zo[h];p.object=this,p.batchId=l,t.push(p)}Zo.length=0}On.material=null,On.geometry.index=null,On.geometry.attributes={},On.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=t.getIndex();let o=r===null?1:r.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);const c=this._instanceInfo,a=this._multiDrawStarts,f=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,u=this._geometryInfo,_=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,M=e.isArrayCamera?Jp:Kp;_&&(e.isArrayCamera?M.setFromArrayCamera(e):(Kn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(Kn,e.coordinateSystem,e.reversedDepth)));let R=0,v=0;if(this.sortObjects){Kn.copy(this.matrixWorld).invert(),Hu.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Kn),Gu.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Kn);for(let b=0,E=c.length;b<E;b++)if(c[b].visible&&c[b].active){const k=c[b].geometryIndex;this.getMatrixAt(b,Kn),this.getBoundingSphereAt(k,Us).applyMatrix4(Kn);let I=!1;if(_&&(I=!M.intersectsSphere(Us)),!I){const D=u[k],z=Zp.subVectors(Us.center,Hu).dot(Gu);wl.push(D.start,D.count,z,b)}}const y=wl.list,T=this.customSort;T===null?y.sort(i.transparent?qp:Xp):T.call(this,y,e);for(let b=0,E=y.length;b<E;b++){const k=y[b],I=k.start*o*l,D=k.count*l;s==="merged"?v>0&&h[v-1]===I&&d[v-1]===D?p[v-1]++:(h[v]=I,d[v]=D,p[v]=1,v++):(a[R]=I,f[R]=D),m[R]=k.index,R++}wl.reset()}else for(let y=0,T=c.length;y<T;y++)if(c[y].visible&&c[y].active){const b=c[y].geometryIndex;let E=!1;if(_&&(this.getMatrixAt(y,Kn),this.getBoundingSphereAt(b,Us).applyMatrix4(Kn),E=!M.intersectsSphere(Us)),!E){const k=u[b],I=k.start*o*l,D=k.count*l;s==="merged"?v>0&&h[v-1]===I&&d[v-1]===D?p[v-1]++:(h[v]=I,d[v]=D,p[v]=1,v++):(a[R]=I,f[R]=D),m[R]=y,R++}}g.needsUpdate=!0,this._multiDrawCount=R,this._mergedDrawCount=v,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,o){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,o)}}class Wd extends Nn{constructor(e=[],t=Ar,i,s,r,o,l,c,a,f){super(e,t,i,s,r,o,l,c,a,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ho extends Nn{constructor(e,t,i,s,r,o,l,c,a){super(e,t,i,s,r,o,l,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kr extends Nn{constructor(e,t,i=Ni,s,r,o,l=Dn,c=Dn,a,f=Rs,h=1){if(f!==Rs&&f!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,o,l,c,f,i,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ru(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Xd extends kr{constructor(e,t=Ni,i=Ar,s,r,o=Dn,l=Dn,c,a=Rs){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,t,i,s,r,o,l,c,a),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qd extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Kt extends dn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],a=[],f=[],h=[];let d=0,p=0;u("z","y","x",-1,-1,i,t,e,o,r,0),u("z","y","x",1,-1,i,t,-e,o,r,1),u("x","z","y",1,1,e,i,t,s,o,2),u("x","z","y",1,-1,e,i,-t,s,o,3),u("x","y","z",1,-1,e,t,i,s,r,4),u("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(h,2));function u(_,g,m,M,R,v,y,T,b,E,k){const I=v/b,D=y/E,z=v/2,X=y/2,N=T/2,H=b+1,te=E+1;let j=0,_e=0;const oe=new ie;for(let ye=0;ye<te;ye++){const de=ye*D-X;for(let Pe=0;Pe<H;Pe++){const Ue=Pe*I-z;oe[_]=Ue*M,oe[g]=de*R,oe[m]=N,a.push(oe.x,oe.y,oe.z),oe[_]=0,oe[g]=0,oe[m]=T>0?1:-1,f.push(oe.x,oe.y,oe.z),h.push(Pe/b),h.push(1-ye/E),j+=1}}for(let ye=0;ye<E;ye++)for(let de=0;de<b;de++){const Pe=d+de+H*ye,Ue=d+de+H*(ye+1),se=d+(de+1)+H*(ye+1),ze=d+(de+1)+H*ye;c.push(Pe,Ue,ze),c.push(Ue,se,ze),_e+=6}l.addGroup(p,_e,k),p+=_e,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ga extends dn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],l=[],c=[],a=[],f=t/2,h=Math.PI/2*e,d=t,p=2*h+d,u=i*2+r,_=s+1,g=new ie,m=new ie;for(let M=0;M<=u;M++){let R=0,v=0,y=0,T=0;if(M<=i){const k=M/i,I=k*Math.PI/2;v=-f-e*Math.cos(I),y=e*Math.sin(I),T=-e*Math.cos(I),R=k*h}else if(M<=i+r){const k=(M-i)/r;v=-f+k*t,y=e,T=0,R=h+k*d}else{const k=(M-i-r)/i,I=k*Math.PI/2;v=f+e*Math.sin(I),y=e*Math.cos(I),T=e*Math.sin(I),R=h+d+k*h}const b=Math.max(0,Math.min(1,R/p));let E=0;M===0?E=.5/s:M===u&&(E=-.5/s);for(let k=0;k<=s;k++){const I=k/s,D=I*Math.PI*2,z=Math.sin(D),X=Math.cos(D);m.x=-y*X,m.y=v,m.z=y*z,l.push(m.x,m.y,m.z),g.set(-y*X,T,y*z),g.normalize(),c.push(g.x,g.y,g.z),a.push(I+E,b)}if(M>0){const k=(M-1)*_;for(let I=0;I<s;I++){const D=k+I,z=k+I+1,X=M*_+I,N=M*_+I+1;o.push(D,z,X),o.push(z,N,X)}}}this.setIndex(o),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ga(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class mi extends dn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};const a=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],d=[],p=[];let u=0;const _=[],g=i/2;let m=0;M(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(f),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(p,2));function M(){const v=new ie,y=new ie;let T=0;const b=(t-e)/i;for(let E=0;E<=r;E++){const k=[],I=E/r,D=I*(t-e)+e;for(let z=0;z<=s;z++){const X=z/s,N=X*c+l,H=Math.sin(N),te=Math.cos(N);y.x=D*H,y.y=-I*i+g,y.z=D*te,h.push(y.x,y.y,y.z),v.set(H,b,te).normalize(),d.push(v.x,v.y,v.z),p.push(X,1-I),k.push(u++)}_.push(k)}for(let E=0;E<s;E++)for(let k=0;k<r;k++){const I=_[k][E],D=_[k+1][E],z=_[k+1][E+1],X=_[k][E+1];(e>0||k!==0)&&(f.push(I,D,X),T+=3),(t>0||k!==r-1)&&(f.push(D,z,X),T+=3)}a.addGroup(m,T,0),m+=T}function R(v){const y=u,T=new at,b=new ie;let E=0;const k=v===!0?e:t,I=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*I,0),d.push(0,I,0),p.push(.5,.5),u++;const D=u;for(let z=0;z<=s;z++){const N=z/s*c+l,H=Math.cos(N),te=Math.sin(N);b.x=k*te,b.y=g*I,b.z=k*H,h.push(b.x,b.y,b.z),d.push(0,I,0),T.x=H*.5+.5,T.y=te*.5*I+.5,p.push(T.x,T.y),u++}for(let z=0;z<s;z++){const X=y+z,N=D+z;v===!0?f.push(N,N+1,X):f.push(N+1,N,X),E+=3}a.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let l=0,c=r-1,a;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),a=i[s]-o,a<0)l=s+1;else if(a>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const f=i[s],d=i[s+1]-f,p=(o-f)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),l=this.getPoint(r),c=t||(o.isVector2?new at:new ie);return c.copy(l).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new ie,s=[],r=[],o=[],l=new ie,c=new Xt;for(let p=0;p<=e;p++){const u=p/e;s[p]=this.getTangentAt(u,new ie)}r[0]=new ie,o[0]=new ie;let a=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=a&&(a=f,i.set(1,0,0)),h<=a&&(a=h,i.set(0,1,0)),d<=a&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();const u=Math.acos(Vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,u))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Vt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let u=1;u<=e;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],p*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class au extends Qi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new at){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(l),a=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=a-this.aY;c=d*f-p*h+this.aX,a=d*h+p*f+this.aY}return i.set(c,a)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class e0 extends au{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function lu(){let n=0,e=0,t=0,i=0;function s(r,o,l,c){n=r,e=l,t=-3*r+3*o-2*l-c,i=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,a){s(o,l,a*(l-r),a*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,a,f,h){let d=(o-r)/a-(l-r)/(a+f)+(l-o)/f,p=(l-o)/f-(c-o)/(f+h)+(c-l)/h;d*=f,p*=f,s(o,l,d,p)},calc:function(r){const o=r*r,l=o*r;return n+e*r+t*o+i*l}}}const Vu=new ie,Wu=new ie,Sl=new lu,El=new lu,Tl=new lu;class $d extends Qi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ie){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let a,f;this.closed||l>0?a=s[(l-1)%r]:(Wu.subVectors(s[0],s[1]).add(s[0]),a=Wu);const h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(Vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let u=Math.pow(a.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);_<1e-4&&(_=1),u<1e-4&&(u=_),g<1e-4&&(g=_),Sl.initNonuniformCatmullRom(a.x,h.x,d.x,f.x,u,_,g),El.initNonuniformCatmullRom(a.y,h.y,d.y,f.y,u,_,g),Tl.initNonuniformCatmullRom(a.z,h.z,d.z,f.z,u,_,g)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(a.x,h.x,d.x,f.x,this.tension),El.initCatmullRom(a.y,h.y,d.y,f.y,this.tension),Tl.initCatmullRom(a.z,h.z,d.z,f.z,this.tension));return i.set(Sl.calc(c),El.calc(c),Tl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ie().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xu(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,l=n*n,c=n*l;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*l+r*n+t}function t0(n,e){const t=1-n;return t*t*e}function n0(n,e){return 2*(1-n)*n*e}function i0(n,e){return n*n*e}function po(n,e,t,i){return t0(n,e)+n0(n,t)+i0(n,i)}function s0(n,e){const t=1-n;return t*t*t*e}function r0(n,e){const t=1-n;return 3*t*t*n*e}function o0(n,e){return 3*(1-n)*n*n*e}function a0(n,e){return n*n*n*e}function mo(n,e,t,i,s){return s0(n,e)+r0(n,t)+o0(n,i)+a0(n,s)}class Yd extends Qi{constructor(e=new at,t=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new at){const i=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(mo(e,s.x,r.x,o.x,l.x),mo(e,s.y,r.y,o.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class l0 extends Qi{constructor(e=new ie,t=new ie,i=new ie,s=new ie){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ie){const i=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(mo(e,s.x,r.x,o.x,l.x),mo(e,s.y,r.y,o.y,l.y),mo(e,s.z,r.z,o.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Kd extends Qi{constructor(e=new at,t=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new at){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new at){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class c0 extends Qi{constructor(e=new ie,t=new ie){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ie){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jd extends Qi{constructor(e=new at,t=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new at){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zd extends Qi{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(po(e,s.x,r.x,o.x),po(e,s.y,r.y,o.y),po(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jd extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new at){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,c=s[o===0?o:o-1],a=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Xu(l,c.x,a.x,f.x,h.x),Xu(l,c.y,a.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new at().fromArray(s))}return this}}var za=Object.freeze({__proto__:null,ArcCurve:e0,CatmullRomCurve3:$d,CubicBezierCurve:Yd,CubicBezierCurve3:l0,EllipseCurve:au,LineCurve:Kd,LineCurve3:c0,QuadraticBezierCurve:Jd,QuadraticBezierCurve3:Zd,SplineCurve:jd});class u0 extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,l=this.curves[r],c=l.getLength(),a=c===0?0:1-o/c;return l.getPointAt(a,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(l);for(let a=0;a<c.length;a++){const f=c[a];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new za[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class qu extends u0{constructor(e){super(),this.type="Path",this.currentPoint=new at,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Kd(this.currentPoint.clone(),new at(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Jd(this.currentPoint.clone(),new at(e,t),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const l=new Yd(this.currentPoint.clone(),new at(e,t),new at(i,s),new at(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new jd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,l,c){const a=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+a,t+f,i,s,r,o,l,c),this}absellipse(e,t,i,s,r,o,l,c){const a=new au(e,t,i,s,r,o,l,c);if(this.curves.length>0){const h=a.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(a);const f=a.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Va extends qu{constructor(e){super(e),this.uuid=Nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new qu().fromJSON(s))}return this}}function f0(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Qd(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let l,c,a;if(i&&(r=g0(n,e,r,t)),n.length>80*t){l=n[0],c=n[1];let f=l,h=c;for(let d=t;d<s;d+=t){const p=n[d],u=n[d+1];p<l&&(l=p),u<c&&(c=u),p>f&&(f=p),u>h&&(h=u)}a=Math.max(f-l,h-c),a=a!==0?32767/a:0}return Mo(r,o,t,l,c,a,0),o}function Qd(n,e,t,i,s){let r;if(s===A0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=$u(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=$u(o/i|0,n[o],n[o+1],r);return r&&Lr(r,r.next)&&(So(r),r=r.next),r}function Js(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lr(t,t.next)||pn(t.prev,t,t.next)===0)){if(So(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Mo(n,e,t,i,s,r,o){if(!n)return;!o&&r&&b0(n,i,s,r);let l=n;for(;n.prev!==n.next;){const c=n.prev,a=n.next;if(r?h0(n,i,s,r):d0(n)){e.push(c.i,n.i,a.i),So(n),n=a.next,l=a.next;continue}if(n=a,n===l){o?o===1?(n=p0(Js(n),e),Mo(n,e,t,i,s,r,2)):o===2&&m0(n,e,t,i,s,r):Mo(Js(n),e,t,i,s,r,1);break}}}function d0(n){const e=n.prev,t=n,i=n.next;if(pn(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,l=e.y,c=t.y,a=i.y,f=Math.min(s,r,o),h=Math.min(l,c,a),d=Math.max(s,r,o),p=Math.max(l,c,a);let u=i.next;for(;u!==e;){if(u.x>=f&&u.x<=d&&u.y>=h&&u.y<=p&&so(s,l,r,c,o,a,u.x,u.y)&&pn(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function h0(n,e,t,i){const s=n.prev,r=n,o=n.next;if(pn(s,r,o)>=0)return!1;const l=s.x,c=r.x,a=o.x,f=s.y,h=r.y,d=o.y,p=Math.min(l,c,a),u=Math.min(f,h,d),_=Math.max(l,c,a),g=Math.max(f,h,d),m=Rc(p,u,e,t,i),M=Rc(_,g,e,t,i);let R=n.prevZ,v=n.nextZ;for(;R&&R.z>=m&&v&&v.z<=M;){if(R.x>=p&&R.x<=_&&R.y>=u&&R.y<=g&&R!==s&&R!==o&&so(l,f,c,h,a,d,R.x,R.y)&&pn(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=p&&v.x<=_&&v.y>=u&&v.y<=g&&v!==s&&v!==o&&so(l,f,c,h,a,d,v.x,v.y)&&pn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=m;){if(R.x>=p&&R.x<=_&&R.y>=u&&R.y<=g&&R!==s&&R!==o&&so(l,f,c,h,a,d,R.x,R.y)&&pn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=u&&v.y<=g&&v!==s&&v!==o&&so(l,f,c,h,a,d,v.x,v.y)&&pn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function p0(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Lr(i,s)&&th(i,t,t.next,s)&&wo(i,s)&&wo(s,i)&&(e.push(i.i,t.i,s.i),So(t),So(t.next),t=n=s),t=t.next}while(t!==n);return Js(t)}function m0(n,e,t,i,s,r){let o=n;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&S0(o,l)){let c=nh(o,l);o=Js(o,o.next),c=Js(c,c.next),Mo(o,e,t,i,s,r,0),Mo(c,e,t,i,s,r,0);return}l=l.next}o=o.next}while(o!==n)}function g0(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const l=e[r]*i,c=r<o-1?e[r+1]*i:n.length,a=Qd(n,l,c,i,!1);a===a.next&&(a.steiner=!0),s.push(w0(a))}s.sort(x0);for(let r=0;r<s.length;r++)t=v0(s[r],t);return t}function x0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function v0(n,e){const t=_0(n,e);if(!t)return e;const i=nh(t,n);return Js(i,i.next),Js(t,t.next)}function _0(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(Lr(n,t))return t;do{if(Lr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const l=o,c=o.x,a=o.y;let f=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&eh(s<a?i:r,s,c,a,s<a?r:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);wo(t,n)&&(h<f||h===f&&(t.x>o.x||t.x===o.x&&y0(o,t)))&&(o=t,f=h)}t=t.next}while(t!==l);return o}function y0(n,e){return pn(n.prev,n,e.prev)<0&&pn(e.next,n,n.next)<0}function b0(n,e,t,i){let s=n;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,l=0;for(let a=0;a<t&&(l++,o=o.nextZ,!!o);a++);let c=t;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,l--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Rc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function w0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function eh(n,e,t,i,s,r,o,l){return(s-o)*(e-l)>=(n-o)*(r-l)&&(n-o)*(i-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(i-l)}function so(n,e,t,i,s,r,o,l){return!(n===o&&e===l)&&eh(n,e,t,i,s,r,o,l)}function S0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!E0(n,e)&&(wo(n,e)&&wo(e,n)&&T0(n,e)&&(pn(n.prev,n,e.prev)||pn(n,e.prev,e))||Lr(n,e)&&pn(n.prev,n,n.next)>0&&pn(e.prev,e,e.next)>0)}function pn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lr(n,e){return n.x===e.x&&n.y===e.y}function th(n,e,t,i){const s=Qo(pn(n,e,t)),r=Qo(pn(n,e,i)),o=Qo(pn(t,i,n)),l=Qo(pn(t,i,e));return!!(s!==r&&o!==l||s===0&&jo(n,t,e)||r===0&&jo(n,i,e)||o===0&&jo(t,n,i)||l===0&&jo(t,e,i))}function jo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qo(n){return n>0?1:n<0?-1:0}function E0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&th(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wo(n,e){return pn(n.prev,n,n.next)<0?pn(n,e,n.next)>=0&&pn(n,n.prev,e)>=0:pn(n,e,n.prev)<0||pn(n,n.next,e)<0}function T0(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function nh(n,e){const t=Cc(n.i,n.x,n.y),i=Cc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $u(n,e,t,i){const s=Cc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function So(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class R0{static triangulate(e,t,i=2){return f0(e,t,i)}}class ds{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return ds.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Yu(e),Ku(i,e);let o=e.length;t.forEach(Yu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ku(i,t[c]);const l=R0.triangulate(i,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}}function Yu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ku(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Eo extends dn{constructor(e=new Va([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let l=0,c=e.length;l<c;l++){const a=e[l];o(a)}this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(r,2)),this.computeVertexNormals();function o(l){const c=[],a=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,u=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:C0;let R,v=!1,y,T,b,E;if(m){R=m.getSpacedPoints(f),v=!0,d=!1;const Fe=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(f,Fe),T=new ie,b=new ie,E=new ie}d||(g=0,p=0,u=0,_=0);const k=l.extractPoints(a);let I=k.shape;const D=k.holes;if(!ds.isClockWise(I)){I=I.reverse();for(let Fe=0,qe=D.length;Fe<qe;Fe++){const et=D[Fe];ds.isClockWise(et)&&(D[Fe]=et.reverse())}}function X(Fe){const et=10000000000000001e-36;let nt=Fe[0];for(let Je=1;Je<=Fe.length;Je++){const bt=Je%Fe.length,Ae=Fe[bt],Ve=Ae.x-nt.x,lt=Ae.y-nt.y,ct=Ve*Ve+lt*lt,ne=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(nt.x),Math.abs(nt.y)),Lt=et*ne*ne;if(ct<=Lt){Fe.splice(bt,1),Je--;continue}nt=Ae}}X(I),D.forEach(X);const N=D.length,H=I;for(let Fe=0;Fe<N;Fe++){const qe=D[Fe];I=I.concat(qe)}function te(Fe,qe,et){return qe||Yt("ExtrudeGeometry: vec does not exist"),Fe.clone().addScaledVector(qe,et)}const j=I.length;function _e(Fe,qe,et){let nt,Je,bt;const Ae=Fe.x-qe.x,Ve=Fe.y-qe.y,lt=et.x-Fe.x,ct=et.y-Fe.y,ne=Ae*Ae+Ve*Ve,Lt=Ae*ct-Ve*lt;if(Math.abs(Lt)>Number.EPSILON){const pt=Math.sqrt(ne),yt=Math.sqrt(lt*lt+ct*ct),Ke=qe.x-Ve/pt,Tt=qe.y+Ae/pt,V=et.x-ct/yt,Z=et.y+lt/yt,L=((V-Ke)*ct-(Z-Tt)*lt)/(Ae*ct-Ve*lt);nt=Ke+Ae*L-Fe.x,Je=Tt+Ve*L-Fe.y;const P=nt*nt+Je*Je;if(P<=2)return new at(nt,Je);bt=Math.sqrt(P/2)}else{let pt=!1;Ae>Number.EPSILON?lt>Number.EPSILON&&(pt=!0):Ae<-Number.EPSILON?lt<-Number.EPSILON&&(pt=!0):Math.sign(Ve)===Math.sign(ct)&&(pt=!0),pt?(nt=-Ve,Je=Ae,bt=Math.sqrt(ne)):(nt=Ae,Je=Ve,bt=Math.sqrt(ne/2))}return new at(nt/bt,Je/bt)}const oe=[];for(let Fe=0,qe=H.length,et=qe-1,nt=Fe+1;Fe<qe;Fe++,et++,nt++)et===qe&&(et=0),nt===qe&&(nt=0),oe[Fe]=_e(H[Fe],H[et],H[nt]);const ye=[];let de,Pe=oe.concat();for(let Fe=0,qe=N;Fe<qe;Fe++){const et=D[Fe];de=[];for(let nt=0,Je=et.length,bt=Je-1,Ae=nt+1;nt<Je;nt++,bt++,Ae++)bt===Je&&(bt=0),Ae===Je&&(Ae=0),de[nt]=_e(et[nt],et[bt],et[Ae]);ye.push(de),Pe=Pe.concat(de)}let Ue;if(g===0)Ue=ds.triangulateShape(H,D);else{const Fe=[],qe=[];for(let et=0;et<g;et++){const nt=et/g,Je=p*Math.cos(nt*Math.PI/2),bt=u*Math.sin(nt*Math.PI/2)+_;for(let Ae=0,Ve=H.length;Ae<Ve;Ae++){const lt=te(H[Ae],oe[Ae],bt);Ze(lt.x,lt.y,-Je),nt===0&&Fe.push(lt)}for(let Ae=0,Ve=N;Ae<Ve;Ae++){const lt=D[Ae];de=ye[Ae];const ct=[];for(let ne=0,Lt=lt.length;ne<Lt;ne++){const pt=te(lt[ne],de[ne],bt);Ze(pt.x,pt.y,-Je),nt===0&&ct.push(pt)}nt===0&&qe.push(ct)}}Ue=ds.triangulateShape(Fe,qe)}const se=Ue.length,ze=u+_;for(let Fe=0;Fe<j;Fe++){const qe=d?te(I[Fe],Pe[Fe],ze):I[Fe];v?(b.copy(y.normals[0]).multiplyScalar(qe.x),T.copy(y.binormals[0]).multiplyScalar(qe.y),E.copy(R[0]).add(b).add(T),Ze(E.x,E.y,E.z)):Ze(qe.x,qe.y,0)}for(let Fe=1;Fe<=f;Fe++)for(let qe=0;qe<j;qe++){const et=d?te(I[qe],Pe[qe],ze):I[qe];v?(b.copy(y.normals[Fe]).multiplyScalar(et.x),T.copy(y.binormals[Fe]).multiplyScalar(et.y),E.copy(R[Fe]).add(b).add(T),Ze(E.x,E.y,E.z)):Ze(et.x,et.y,h/f*Fe)}for(let Fe=g-1;Fe>=0;Fe--){const qe=Fe/g,et=p*Math.cos(qe*Math.PI/2),nt=u*Math.sin(qe*Math.PI/2)+_;for(let Je=0,bt=H.length;Je<bt;Je++){const Ae=te(H[Je],oe[Je],nt);Ze(Ae.x,Ae.y,h+et)}for(let Je=0,bt=D.length;Je<bt;Je++){const Ae=D[Je];de=ye[Je];for(let Ve=0,lt=Ae.length;Ve<lt;Ve++){const ct=te(Ae[Ve],de[Ve],nt);v?Ze(ct.x,ct.y+R[f-1].y,R[f-1].x+et):Ze(ct.x,ct.y,h+et)}}}Be(),Ye();function Be(){const Fe=s.length/3;if(d){let qe=0,et=j*qe;for(let nt=0;nt<se;nt++){const Je=Ue[nt];mt(Je[2]+et,Je[1]+et,Je[0]+et)}qe=f+g*2,et=j*qe;for(let nt=0;nt<se;nt++){const Je=Ue[nt];mt(Je[0]+et,Je[1]+et,Je[2]+et)}}else{for(let qe=0;qe<se;qe++){const et=Ue[qe];mt(et[2],et[1],et[0])}for(let qe=0;qe<se;qe++){const et=Ue[qe];mt(et[0]+j*f,et[1]+j*f,et[2]+j*f)}}i.addGroup(Fe,s.length/3-Fe,0)}function Ye(){const Fe=s.length/3;let qe=0;We(H,qe),qe+=H.length;for(let et=0,nt=D.length;et<nt;et++){const Je=D[et];We(Je,qe),qe+=Je.length}i.addGroup(Fe,s.length/3-Fe,1)}function We(Fe,qe){let et=Fe.length;for(;--et>=0;){const nt=et;let Je=et-1;Je<0&&(Je=Fe.length-1);for(let bt=0,Ae=f+g*2;bt<Ae;bt++){const Ve=j*bt,lt=j*(bt+1),ct=qe+nt+Ve,ne=qe+Je+Ve,Lt=qe+Je+lt,pt=qe+nt+lt;Qe(ct,ne,Lt,pt)}}}function Ze(Fe,qe,et){c.push(Fe),c.push(qe),c.push(et)}function mt(Fe,qe,et){gt(Fe),gt(qe),gt(et);const nt=s.length/3,Je=M.generateTopUV(i,s,nt-3,nt-2,nt-1);xt(Je[0]),xt(Je[1]),xt(Je[2])}function Qe(Fe,qe,et,nt){gt(Fe),gt(qe),gt(nt),gt(qe),gt(et),gt(nt);const Je=s.length/3,bt=M.generateSideWallUV(i,s,Je-6,Je-3,Je-2,Je-1);xt(bt[0]),xt(bt[1]),xt(bt[3]),xt(bt[1]),xt(bt[2]),xt(bt[3])}function gt(Fe){s.push(c[Fe*3+0]),s.push(c[Fe*3+1]),s.push(c[Fe*3+2])}function xt(Fe){r.push(Fe.x),r.push(Fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return P0(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,o=e.shapes.length;r<o;r++){const l=t[e.shapes[r]];i.push(l)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new za[s.type]().fromJSON(s)),new Eo(i,e.options)}}const C0={generateTopUV:function(n,e,t,i,s){const r=e[t*3],o=e[t*3+1],l=e[i*3],c=e[i*3+1],a=e[s*3],f=e[s*3+1];return[new at(r,o),new at(l,c),new at(a,f)]},generateSideWallUV:function(n,e,t,i,s,r){const o=e[t*3],l=e[t*3+1],c=e[t*3+2],a=e[i*3],f=e[i*3+1],h=e[i*3+2],d=e[s*3],p=e[s*3+1],u=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(l-f)<Math.abs(o-a)?[new at(o,1-c),new at(a,1-h),new at(d,1-u),new at(_,1-m)]:[new at(l,1-c),new at(f,1-h),new at(p,1-u),new at(g,1-m)]}};function P0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class $i extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,l=Math.floor(i),c=Math.floor(s),a=l+1,f=c+1,h=e/l,d=t/c,p=[],u=[],_=[],g=[];for(let m=0;m<f;m++){const M=m*d-o;for(let R=0;R<a;R++){const v=R*h-r;u.push(v,-M,0),_.push(0,0,1),g.push(R/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<l;M++){const R=M+a*m,v=M+a*(m+1),y=M+1+a*(m+1),T=M+1+a*m;p.push(R,v,T),p.push(v,y,T)}this.setIndex(p),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.width,e.height,e.widthSegments,e.heightSegments)}}class cu extends dn{constructor(e=new Va([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],o=[];let l=0,c=0;if(Array.isArray(e)===!1)a(e);else for(let f=0;f<e.length;f++)a(e[f]),this.addGroup(l,c,f),l+=c,c=0;this.setIndex(i),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(r,3)),this.setAttribute("uv",new Et(o,2));function a(f){const h=s.length/3,d=f.extractPoints(t);let p=d.shape;const u=d.holes;ds.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=u.length;g<m;g++){const M=u[g];ds.isClockWise(M)===!0&&(u[g]=M.reverse())}const _=ds.triangulateShape(p,u);for(let g=0,m=u.length;g<m;g++){const M=u[g];p=p.concat(M)}for(let g=0,m=p.length;g<m;g++){const M=p[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,m=_.length;g<m;g++){const M=_[g],R=M[0]+h,v=M[1]+h,y=M[2]+h;i.push(R,v,y),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return k0(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];i.push(o)}return new cu(i,e.curveSegments)}}function k0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class Wi extends dn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let a=0;const f=[],h=new ie,d=new ie,p=[],u=[],_=[],g=[];for(let m=0;m<=i;m++){const M=[],R=m/i,v=o+R*l,y=e*Math.cos(v),T=Math.sqrt(e*e-y*y);let b=0;m===0&&o===0?b=.5/t:m===i&&c===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){const k=E/t,I=s+k*r;h.x=-T*Math.cos(I),h.y=y,h.z=T*Math.sin(I),u.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(k+b,1-R),M.push(a++)}f.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){const R=f[m][M+1],v=f[m][M],y=f[m+1][M],T=f[m+1][M+1];(m!==0||o>0)&&p.push(R,v,T),(m!==i-1||c<Math.PI)&&p.push(v,y,T)}this.setIndex(p),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class uu extends dn{constructor(e=new Zd(new ie(-1,-1,0),new ie(-1,1,0),new ie(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const l=new ie,c=new ie,a=new at;let f=new ie;const h=[],d=[],p=[],u=[];_(),this.setIndex(u),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(p,2));function _(){for(let R=0;R<t;R++)g(R);g(r===!1?t:0),M(),m()}function g(R){f=e.getPointAt(R/t,f);const v=o.normals[R],y=o.binormals[R];for(let T=0;T<=s;T++){const b=T/s*Math.PI*2,E=Math.sin(b),k=-Math.cos(b);c.x=k*v.x+E*y.x,c.y=k*v.y+E*y.y,c.z=k*v.z+E*y.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=f.x+i*c.x,l.y=f.y+i*c.y,l.z=f.z+i*c.z,h.push(l.x,l.y,l.z)}}function m(){for(let R=1;R<=t;R++)for(let v=1;v<=s;v++){const y=(s+1)*(R-1)+(v-1),T=(s+1)*R+(v-1),b=(s+1)*R+v,E=(s+1)*(R-1)+v;u.push(y,T,E),u.push(T,b,E)}}function M(){for(let R=0;R<=t;R++)for(let v=0;v<=s;v++)a.x=R/t,a.y=v/s,p.push(a.x,a.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new uu(new za[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Ju(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){const r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Wn(n){const e={};for(let t=0;t<n.length;t++){const i=Ir(n[t]);for(const s in i)e[s]=i[s]}return e}function Ju(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function L0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ih(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}const I0={clone:Ir,merge:Wn};var D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Cs extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ln().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class N0 extends Cs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wn extends Ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class U0 extends Ur{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Zc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class F0 extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class O0 extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class fu extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class B0 extends fu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Al=new Xt,Zu=new ie,ju=new ie;class sh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,a=s?s.y/r.y:0;e.coordinateSystem===bo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+a,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+a,0,0,.5,.5,0,0,0,1),t.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ea=new ie,ta=new Pn,Oi=new ie;class rh extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ea,ta,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ws=new ie,Qu=new at,ef=new at;class si extends rh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ef),t.subVectors(ef,Qu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,a=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/a,s*=o.width/c,i*=o.height/a}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class H0 extends sh{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Da*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class oh extends fu{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new H0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class G0 extends sh{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}}class ah extends fu{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new G0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class lh extends rh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const a=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,o=r+a*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const dr=-90,hr=1;class Pc extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new si(dr,hr,e,t);s.layers=this.layers,this.add(s);const r=new si(dr,hr,e,t);r.layers=this.layers,this.add(r);const o=new si(dr,hr,e,t);o.layers=this.layers,this.add(o);const l=new si(dr,hr,e,t);l.layers=this.layers,this.add(l);const c=new si(dr,hr,e,t);c.layers=this.layers,this.add(c);const a=new si(dr,hr,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,l,c]=t;for(const a of t)this.remove(a);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,c,a,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(h,d,p),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class V0 extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function tf(n,e,t,i){const s=W0(i);switch(t){case Ld:return n*e;case tu:return n*e/s.components*s.byteLength;case Ba:return n*e/s.components*s.byteLength;case Ks:return n*e*2/s.components*s.byteLength;case nu:return n*e*2/s.components*s.byteLength;case Id:return n*e*3/s.components*s.byteLength;case li:return n*e*4/s.components*s.byteLength;case iu:return n*e*4/s.components*s.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(n,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:case rc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case Ra:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mc:case wc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ca:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W0(n){switch(n){case Zn:case Rd:return{byteLength:1,components:1};case yo:case Cd:case Ui:return{byteLength:2,components:1};case Qc:case eu:return{byteLength:2,components:4};case Ni:case jc:case ai:return{byteLength:4,components:1};case Pd:case kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);function ch(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function X0(n){const e=new WeakMap;function t(l,c){const a=l.array,f=l.usage,h=a.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,a,f),l.onUploadCallback();let p;if(a instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)p=n.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(a instanceof Int16Array)p=n.SHORT;else if(a instanceof Uint32Array)p=n.UNSIGNED_INT;else if(a instanceof Int32Array)p=n.INT;else if(a instanceof Int8Array)p=n.BYTE;else if(a instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:d,type:p,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,a){const f=c.array,h=c.updateRanges;if(n.bindBuffer(a,l),h.length===0)n.bufferSubData(a,0,f);else{h.sort((p,u)=>p.start-u.start);let d=0;for(let p=1;p<h.length;p++){const u=h[d],_=h[p];_.start<=u.start+u.count+1?u.count=Math.max(u.count,_.start+_.count-u.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,u=h.length;p<u;p++){const _=h[p];n.bufferSubData(a,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const a=e.get(l);if(a===void 0)e.set(l,t(l,c));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(a.buffer,l,c),a.version=l.version}}return{get:s,remove:r,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mm=`#define PI 3.141592653589793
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
} // validated`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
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
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,vx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,yx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:q0,alphahash_pars_fragment:$0,alphamap_fragment:Y0,alphamap_pars_fragment:K0,alphatest_fragment:J0,alphatest_pars_fragment:Z0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:em,batching_vertex:tm,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:cm,clipping_planes_vertex:um,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:hm,color_vertex:pm,common:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:xm,displacementmap_vertex:vm,emissivemap_fragment:_m,emissivemap_pars_fragment:ym,colorspace_fragment:bm,colorspace_pars_fragment:Mm,envmap_fragment:wm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Em,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Um,envmap_vertex:Am,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Pm,fog_pars_fragment:km,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Im,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:zm,lights_pars_begin:Nm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:Hm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,lightprobes_pars_fragment:$m,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Km,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Zm,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:hg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:vg,opaque_fragment:_g,packing:yg,premultiplied_alpha_fragment:bg,project_vertex:Mg,dithering_fragment:wg,dithering_pars_fragment:Sg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Pg,skinbase_vertex:kg,skinning_pars_vertex:Lg,skinning_vertex:Ig,skinnormal_vertex:Dg,specularmap_fragment:zg,specularmap_pars_fragment:Ng,tonemapping_fragment:Ug,tonemapping_pars_fragment:Fg,transmission_fragment:Og,transmission_pars_fragment:Bg,uv_pars_fragment:Hg,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:$g,backgroundCube_frag:Yg,cube_vert:Kg,cube_frag:Jg,depth_vert:Zg,depth_frag:jg,distance_vert:Qg,distance_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:ux,meshnormal_vert:fx,meshnormal_frag:dx,meshphong_vert:hx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:vx,points_vert:_x,points_frag:yx,shadow_vert:bx,shadow_frag:Mx,sprite_vert:wx,sprite_frag:Sx},dt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},qi={basic:{uniforms:Wn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Wn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Wn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Wn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Wn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Wn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Wn([dt.points,dt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Wn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Wn([dt.common,dt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Wn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Wn([dt.sprite,dt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Wn([dt.common,dt.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Wn([dt.lights,dt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};qi.physical={uniforms:Wn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const na={r:0,b:0,g:0},Ex=new Xt,uh=new Ft;uh.set(-1,0,0,0,1,0,0,0,1);function Tx(n,e,t,i,s,r){const o=new Pt(0);let l=s===!0?0:1,c,a,f=null,h=0,d=null;function p(M){let R=M.isScene===!0?M.background:null;if(R&&R.isTexture){const v=M.backgroundBlurriness>0;R=e.get(R,v)}return R}function u(M){let R=!1;const v=p(M);v===null?g(o,l):v&&v.isColor&&(g(v,1),R=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,R){const v=p(R);v&&v.isCubeTexture?(a===void 0&&(a=new Ut(new Kt(1,1,1),new Cs({name:"BackgroundCubeMaterial",uniforms:Ir(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(y,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(a)),a.material.uniforms.envMap.value=v,a.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(R.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(uh),a.material.toneMapped=Wt.getTransfer(v.colorSpace)!==tn,(f!==v||h!==v.version||d!==n.toneMapping)&&(a.material.needsUpdate=!0,f=v,h=v.version,d=n.toneMapping),a.layers.enableAll(),M.unshift(a,a.geometry,a.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ut(new $i(2,2),new Cs({name:"BackgroundMaterial",uniforms:Ir(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(v.colorSpace)!==tn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,R){M.getRGB(na,ih(n)),t.buffers.color.setClear(na.r,na.g,na.b,R,r)}function m(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,R=1){o.set(M),l=R,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(o,l)},render:u,addToRenderList:_,dispose:m}}function Ax(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function l(D,z,X,N,H){let te=!1;const j=h(D,N,X,z);r!==j&&(r=j,a(r.object)),te=p(D,N,X,H),te&&u(D,N,X,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,v(D,z,X,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function a(D){return n.bindVertexArray(D)}function f(D){return n.deleteVertexArray(D)}function h(D,z,X,N){const H=N.wireframe===!0;let te=i[z.id];te===void 0&&(te={},i[z.id]=te);const j=D.isInstancedMesh===!0?D.id:0;let _e=te[j];_e===void 0&&(_e={},te[j]=_e);let oe=_e[X.id];oe===void 0&&(oe={},_e[X.id]=oe);let ye=oe[H];return ye===void 0&&(ye=d(c()),oe[H]=ye),ye}function d(D){const z=[],X=[],N=[];for(let H=0;H<t;H++)z[H]=0,X[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:X,attributeDivisors:N,object:D,attributes:{},index:null}}function p(D,z,X,N){const H=r.attributes,te=z.attributes;let j=0;const _e=X.getAttributes();for(const oe in _e)if(_e[oe].location>=0){const de=H[oe];let Pe=te[oe];if(Pe===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(Pe=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(Pe=D.instanceColor)),de===void 0||de.attribute!==Pe||Pe&&de.data!==Pe.data)return!0;j++}return r.attributesNum!==j||r.index!==N}function u(D,z,X,N){const H={},te=z.attributes;let j=0;const _e=X.getAttributes();for(const oe in _e)if(_e[oe].location>=0){let de=te[oe];de===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(de=D.instanceColor));const Pe={};Pe.attribute=de,de&&de.data&&(Pe.data=de.data),H[oe]=Pe,j++}r.attributes=H,r.attributesNum=j,r.index=N}function _(){const D=r.newAttributes;for(let z=0,X=D.length;z<X;z++)D[z]=0}function g(D){m(D,0)}function m(D,z){const X=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;X[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),H[D]!==z&&(n.vertexAttribDivisor(D,z),H[D]=z)}function M(){const D=r.newAttributes,z=r.enabledAttributes;for(let X=0,N=z.length;X<N;X++)z[X]!==D[X]&&(n.disableVertexAttribArray(X),z[X]=0)}function R(D,z,X,N,H,te,j){j===!0?n.vertexAttribIPointer(D,z,X,H,te):n.vertexAttribPointer(D,z,X,N,H,te)}function v(D,z,X,N){_();const H=N.attributes,te=X.getAttributes(),j=z.defaultAttributeValues;for(const _e in te){const oe=te[_e];if(oe.location>=0){let ye=H[_e];if(ye===void 0&&(_e==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),_e==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor)),ye!==void 0){const de=ye.normalized,Pe=ye.itemSize,Ue=e.get(ye);if(Ue===void 0)continue;const se=Ue.buffer,ze=Ue.type,Be=Ue.bytesPerElement,Ye=ze===n.INT||ze===n.UNSIGNED_INT||ye.gpuType===jc;if(ye.isInterleavedBufferAttribute){const We=ye.data,Ze=We.isInterleavedBuffer===!0?We.stride:We.itemSize,mt=ye.offset;if(We.isInstancedInterleavedBuffer||We.isInstancedBufferAttribute){for(let Qe=0;Qe<oe.locationSize;Qe++)m(oe.location+Qe,We.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=We.meshPerAttribute*We.count)}else for(let Qe=0;Qe<oe.locationSize;Qe++)g(oe.location+Qe);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Qe=0;Qe<oe.locationSize;Qe++)R(oe.location+Qe,Pe/oe.locationSize,ze,de,Ze*Be,(mt+Pe/oe.locationSize*Qe)*Be,Ye)}else{if(ye.isInstancedBufferAttribute){for(let We=0;We<oe.locationSize;We++)m(oe.location+We,ye.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let We=0;We<oe.locationSize;We++)g(oe.location+We);n.bindBuffer(n.ARRAY_BUFFER,se);for(let We=0;We<oe.locationSize;We++)R(oe.location+We,Pe/oe.locationSize,ze,de,Pe*Be,Pe/oe.locationSize*We*Be,Ye)}}else if(j!==void 0){const de=j[_e];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(oe.location,de);break;case 3:n.vertexAttrib3fv(oe.location,de);break;case 4:n.vertexAttrib4fv(oe.location,de);break;default:n.vertexAttrib1fv(oe.location,de)}}}}M()}function y(){k();for(const D in i){const z=i[D];for(const X in z){const N=z[X];for(const H in N){const te=N[H];for(const j in te)f(te[j].object),delete te[j];delete N[H]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const z=i[D.id];for(const X in z){const N=z[X];for(const H in N){const te=N[H];for(const j in te)f(te[j].object),delete te[j];delete N[H]}}delete i[D.id]}function b(D){for(const z in i){const X=i[z];for(const N in X){const H=X[N];if(H[D.id]===void 0)continue;const te=H[D.id];for(const j in te)f(te[j].object),delete te[j];delete H[D.id]}}}function E(D){for(const z in i){const X=i[z],N=D.isInstancedMesh===!0?D.id:0,H=X[N];if(H!==void 0){for(const te in H){const j=H[te];for(const _e in j)f(j[_e].object),delete j[_e];delete H[te]}delete X[N],Object.keys(X).length===0&&delete i[z]}}}function k(){I(),o=!0,r!==s&&(r=s,a(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:k,resetDefaultState:I,dispose:y,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Rx(n,e,t){let i;function s(c){i=c}function r(c,a){n.drawArrays(i,c,a),t.update(a,i,1)}function o(c,a,f){f!==0&&(n.drawArraysInstanced(i,c,a,f),t.update(a,i,f))}function l(c,a,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,a,0,f);let d=0;for(let p=0;p<f;p++)d+=a[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Cx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==li&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(b){const E=b===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Zn&&b!==ai&&!E&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp";const f=c(a);f!==a&&(Dt("WebGLRenderer:",a,"not supported, using",f,"instead."),a=f);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:v,maxSamples:y,samples:T}}function Px(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Ts,l=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,p){const u=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||u===null||u.length===0||r&&!g)r?f(null):a();else{const M=r?0:i,R=M*4;let v=m.clippingState||null;c.value=v,v=f(u,d,R,p);for(let y=0;y!==R;++y)v[y]=t[y];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function a(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,p,u){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,u!==!0||g===null){const m=p+_*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,v=p;R!==_;++R,v+=4)o.copy(h[R]).applyMatrix4(M,l),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class du extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Cs({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Sr});r.uniforms.tEquirect.value=t;const o=new Ut(s,r),l=t.minFilter;return t.minFilter===fs&&(t.minFilter=$n),new Pc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}const nf=256,kx=3,Lx=20,fh=256,dh=16,Ix=3,Dx=new ie,zx=new Pt;class To{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pc(1,10,null),this._boxMesh=new Ut(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:l=Dx}=r,c=this._renderer;this._setSize(o);const a=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(zx));const g=new Pc(i,s,f);return g.position.copy(l),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=u,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(a,t)),this._applyPMREM(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nf,_p(e))}_fromTexture(e,t){e.mapping===Ar||e.mapping===_o?this._setSize(e.image.length===0?nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=sf(e,!1,!1),i=Math.log2(e)-kx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ar||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nx(),this._integrationMaterial=Ux());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dh);for(let o=0;o<=i;o++){const l=To.lodToRoughness(o,i);if(o>i-Ix)r.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(fh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fx());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function sf(n,e,t){return new du(n,{minFilter:fs,generateMipmaps:e,type:Ui,colorSpace:ka,depthBuffer:t})}function Ao(n,e,t){return new Cs({name:n,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:Yn,blending:Sr,depthTest:!1,depthWrite:!1})}function Nx(){return Ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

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
	`)}function Ux(){return Ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`)}function Fx(){return Ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lx}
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
	`)}function rf(){return Ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return Ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ox(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Ka||p===Ja)if(e.has(d)){const u=e.get(d).texture;return l(u,d.mapping)}else{const u=d.image;if(u&&u.height>0){const _=new du(u.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",a),l(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,u=p===Ka||p===Ja,_=p===Ar||p===_o;if(u||_){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new To(n)),g=u?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return u&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new To(n)),g=u?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function l(d,p){return p===Ka?d.mapping=Ar:p===Ja&&(d.mapping=_o),d}function c(d){let p=0;const u=6;for(let _=0;_<u;_++)d[_]!==void 0&&p++;return p===u}function a(d){const p=d.target;p.removeEventListener("dispose",a);const u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function f(d){const p=d.target;p.removeEventListener("dispose",f);const u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Bx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&_a("WebGLRenderer: "+i+" extension not supported."),s}}}function Hx(n,e,t,i){const s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function l(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",l),delete s[u.id],o.unregister(u);const _=r.get(u);_&&(e.remove(_),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function f(u){const _=u.attributes;for(const g in _)e.update(_[g],n.ARRAY_BUFFER)}function h(u){const _=u.index,g=u.attributes.position;let m=0;if(g===void 0)return;const M=_!==null?_.array.length:g.array.length/3-1,R=g.count>=65535?Vd:Gd,v=new R(Math.ceil(M/3)*6,1),y=v.array;if(_!==null){const b=_.array;m=_.version;for(let E=0,k=0;E<M;E+=3){const I=b[E+0],D=b[E+1],z=b[E+2];y[k++]=I,y[k++]=D,y[k++]=D,y[k++]=z,y[k++]=z,y[k++]=I}}else{m=g.version;for(let b=0,E=0;b<M;b+=3){const k=b+0,I=b+1,D=b+2;y[E++]=k,y[E++]=I,y[E++]=I,y[E++]=D,y[E++]=D,y[E++]=k}}v.version=m;const T=r.get(u);T&&e.remove(T),r.set(u,v)}function d(u){const _=r.get(u);if(_){const g=u.index;g!==null&&_.version<g.version&&h(u)}else h(u);return r.get(u)}function p(){for(const u in s){const _=s[u].deref();_!==void 0&&c(_)}}return{get:a,update:f,getWireframeAttribute:d,dispose:p}}function Gx(n,e,t){let i;function s(h){i=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,r,h*o),t.update(d,i,1)}function a(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*o,p),t.update(d,i,p))}function f(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let _=0;for(let g=0;g<p;g++)_+=d[g];t.update(_,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=a,this.renderMultiDraw=f}function Vx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wx(n,e,t){const i=new WeakMap,s=new ln;function r(o,l,c){const a=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(l);if(d===void 0||d.count!==h){let k=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();const p=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let R=0;p===!0&&(R=1),u===!0&&(R=2),_===!0&&(R=3);let v=l.attributes.position.count*R,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const T=new Float32Array(v*y*4*h),b=new Fd(T,v,y,h);b.type=ai,b.needsUpdate=!0;const E=R*4;for(let I=0;I<h;I++){const D=g[I],z=m[I],X=M[I],N=v*y*4*I;for(let H=0;H<D.count;H++){const te=H*E;p===!0&&(s.fromBufferAttribute(D,H),T[N+te+0]=s.x,T[N+te+1]=s.y,T[N+te+2]=s.z,T[N+te+3]=0),u===!0&&(s.fromBufferAttribute(z,H),T[N+te+4]=s.x,T[N+te+5]=s.y,T[N+te+6]=s.z,T[N+te+7]=0),_===!0&&(s.fromBufferAttribute(X,H),T[N+te+8]=s.x,T[N+te+9]=s.y,T[N+te+10]=s.z,T[N+te+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new at(v,y)},i.set(l,d),l.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<a.length;_++)p+=a[_];const u=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",u),c.getUniforms().setValue(n,"morphTargetInfluences",a)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xx(n,e,t,i,s){let r=new WeakMap;function o(a){const f=s.render.frame,h=a.geometry,d=e.get(a,h);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==f&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,f))),a.isSkinnedMesh){const p=a.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return d}function l(){r=new WeakMap}function c(a){const f=a.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:l}}const qx={[yd]:"LINEAR_TONE_MAPPING",[bd]:"REINHARD_TONE_MAPPING",[Md]:"CINEON_TONE_MAPPING",[wd]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function $x(n,e,t,i,s,r){const o=new jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,a=null;const f=new dn;f.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Et([0,2,0,0,2,0],2));const h=new N0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ut(f,h),p=new lh(-1,1,1,-1,0,1);let u=null,_=null,g=!1,m,M=null,R=[],v=!1;this.setSize=function(y,T){o.setSize(y,T),l!==null&&l.setSize(y,T),c!==null&&c.setSize(y,T);for(let b=0;b<R.length;b++){const E=R[b];E.setSize&&E.setSize(y,T)}},this.setEffects=function(y){R=y,v=R.length>0&&R[0].isRenderPass===!0;const T=o.width,b=o.height;R.length>0&&l===null&&(l=new jn(T,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),c=new jn(T,b,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&R.some(k=>k.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&a===null&&(a=new kr(T,b),r===!0&&(a.format=As,a.type=Cr)),o.dispose(),o.depthTexture=E?a:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let k=0;k<R.length;k++){const I=R[k];I.setSize&&I.setSize(T,b),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(a)}},this.begin=function(y,T){if(g||y.toneMapping===Zi&&R.length===0)return!1;if(M=T,T!==null){const b=T.width,E=T.height;(o.width!==b||o.height!==E)&&this.setSize(b,E)}return v===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Zi,!0},this.hasRenderPass=function(){return v},this.end=function(y,T){y.toneMapping=m,g=!0;let b=o,E=l;for(let k=0;k<R.length;k++){const I=R[k];I.enabled!==!1&&(I.render(y,E,b,T),I.needsSwap!==!1&&(b=E,E=E===l?c:l))}if(u!==y.outputColorSpace||_!==y.toneMapping){u=y.outputColorSpace,_=y.toneMapping,h.defines={},Wt.getTransfer(u)===tn&&(h.defines.SRGB_TRANSFER="");const k=qx[_];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,y.setRenderTarget(M),y.render(d,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}const hh=new Nn,ph=new kr(1,1),mh=new Xd(1),gh=new Fd,xh=new Ap,vh=new Wd,af=[],lf=[],cf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Fr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),e!==0){i.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(r,l)}return r}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wa(n,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function Jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function Zx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function jx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;ff.set(i),n.uniformMatrix2fv(this.addr,!1,ff),En(t,i)}}function Qx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;uf.set(i),n.uniformMatrix3fv(this.addr,!1,uf),En(t,i)}}function e1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Sn(t,i))return;cf.set(i),n.uniformMatrix4fv(this.addr,!1,cf),En(t,i)}}function t1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function n1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function i1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function s1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function r1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function a1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function l1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function Xa(n){return n.version===0&&(n.compareFunction=Nd,n.needsUpdate=!0),n}function c1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Xa(ph):r=hh,t.setTexture2D(e||r,s)}function u1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||xh,s)}function f1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xa(mh):r=vh,t.setTextureCube(e||r,s)}function d1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||gh,s)}function h1(n){switch(n){case 5126:return Yx;case 35664:return Kx;case 35665:return Jx;case 35666:return Zx;case 35674:return jx;case 35675:return Qx;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}function p1(n,e){n.uniform1fv(this.addr,e)}function m1(n,e){const t=Fr(e,this.size,2);n.uniform2fv(this.addr,t)}function g1(n,e){const t=Fr(e,this.size,3);n.uniform3fv(this.addr,t)}function x1(n,e){const t=Fr(e,this.size,4);n.uniform4fv(this.addr,t)}function v1(n,e){const t=Fr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _1(n,e){const t=Fr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function y1(n,e){const t=Fr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b1(n,e){n.uniform1iv(this.addr,e)}function M1(n,e){n.uniform2iv(this.addr,e)}function w1(n,e){n.uniform3iv(this.addr,e)}function S1(n,e){n.uniform4iv(this.addr,e)}function E1(n,e){n.uniform1uiv(this.addr,e)}function T1(n,e){n.uniform2uiv(this.addr,e)}function A1(n,e){n.uniform3uiv(this.addr,e)}function R1(n,e){n.uniform4uiv(this.addr,e)}function C1(n,e,t){const i=this.cache,s=e.length,r=Wa(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Xa(ph):o=hh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function P1(n,e,t){const i=this.cache,s=e.length,r=Wa(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xh,r[o])}function k1(n,e,t){const i=this.cache,s=e.length,r=Wa(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Xa(mh):o=vh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function L1(n,e,t){const i=this.cache,s=e.length,r=Wa(t,s);Sn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gh,r[o])}function I1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return v1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return M1;case 35668:case 35672:return w1;case 35669:case 35673:return S1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return L1}}class D1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}}class z1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I1(t.type)}}class N1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const Rl=/(\w+)(\])?(\[|\.)?/g;function df(n,e){n.seq.push(e),n.map[e.id]=e}function U1(n,e,t){const i=n.name,s=i.length;for(Rl.lastIndex=0;;){const r=Rl.exec(i),o=Rl.lastIndex;let l=r[1];const c=r[2]==="]",a=r[3];if(c&&(l=l|0),a===void 0||a==="["&&o+2===s){df(t,a===void 0?new D1(l,n,e):new z1(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new N1(l),df(t,h)),t=h}}}class ya{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);U1(l,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function hf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const F1=37297;let O1=0;function B1(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}const pf=new Ft;function H1(n){Wt._getMatrix(pf,Wt.workingColorSpace,n);const e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(n)){case La:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+B1(n.getShaderSource(e),l)}else return r}function G1(n,e){const t=H1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const V1={[yd]:"Linear",[bd]:"Reinhard",[Md]:"Cineon",[wd]:"ACESFilmic",[Ed]:"AgX",[Td]:"Neutral",[Sd]:"Custom"};function W1(n,e){const t=V1[e];return t===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ia=new ie;function X1(){Wt.getLuminanceCoefficients(ia);const n=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function $1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Y1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function ro(n){return n!==""}function gf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(n){return n.replace(K1,J1)}function J1(n,e){const t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kc(t)}const Z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(n){return n.replace(Z1,j1)}function j1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Q1={[uo]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function ev(n){return Q1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tv={[_o]:"ENVMAP_MODE_REFRACTION"};function nv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iv={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[np]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function sv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iv[n.combine]||"ENVMAP_BLENDING_NONE"}function rv(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=ev(t),a=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=nv(t),h=sv(t),d=q1(t),p=$1(r),u=s.createProgram();let _,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(_=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?W1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,G1("linearToOutputTexel",t.outputColorSpace),X1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=kc(o),o=gf(o,t),o=xf(o,t),l=kc(l),l=gf(l,t),l=xf(l,t),o=vf(o),l=vf(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=m+_+o,R=m+g+l,v=hf(s,s.VERTEX_SHADER,M),y=hf(s,s.FRAGMENT_SHADER,R);s.attachShader(u,v),s.attachShader(u,y),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function T(I){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(u)||"",z=s.getShaderInfoLog(v)||"",X=s.getShaderInfoLog(y)||"",N=D.trim(),H=z.trim(),te=X.trim();let j=!0,_e=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,v,y);else{const oe=mf(s,v,"vertex"),ye=mf(s,y,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+oe+`
`+ye)}else N!==""?Dt("WebGLProgram: Program Info Log:",N):(H===""||te==="")&&(_e=!1);_e&&(I.diagnostics={runnable:j,programLog:N,vertexShader:{log:H,prefix:_},fragmentShader:{log:te,prefix:g}})}s.deleteShader(v),s.deleteShader(y),b=new ya(s,u),E=Y1(s,u)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(u,F1)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=v,this.fragmentShader=y,this}let ov=0;class av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new lv(e),t.set(e,i)),i}}class lv{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}}function cv(n){return n===Ks||n===Ra||n===Ca}function uv(n,e,t,i,s,r){const o=new Od,l=new av,c=new Set,a=[],f=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function u(b,E,k,I,D,z){const X=I.fog,N=D.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,te=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,j=e.get(b.envMap||H,te),_e=d[b.type];let oe=i.precision;b.precision!==null&&(oe=i.getMaxPrecision(b.precision),oe!==b.precision&&Dt("WebGLProgram.getParameters:",b.precision,"not supported, using",oe,"instead."));const ye=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=ye!==void 0?ye.length:0;let Pe=0;N.morphAttributes.position!==void 0&&(Pe=1),N.morphAttributes.normal!==void 0&&(Pe=2),N.morphAttributes.color!==void 0&&(Pe=3);let Ue,se,ze,Be;if(_e){const Ce=qi[_e];Ue=Ce.vertexShader,se=Ce.fragmentShader}else{Ue=b.vertexShader,se=b.fragmentShader;const Ce=l.getVertexShaderStage(b),ft=l.getFragmentShaderStage(b);l.update(b,Ce,ft),ze=Ce.id,Be=ft.id}const Ye=n.getRenderTarget(),We=n.state.buffers.depth.getReversed(),Ze=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,Qe=!!b.map,gt=!!b.matcap,xt=!!j,Fe=xt&&j.isPMREMTexture===!0,qe=!!b.aoMap,et=!!b.lightMap,nt=!!b.bumpMap&&b.wireframe===!1,Je=!!b.normalMap,bt=!!b.displacementMap,Ae=!!b.emissiveMap,Ve=!!b.metalnessMap,lt=!!b.roughnessMap,ct=b.anisotropy>0,ne=b.clearcoat>0,Lt=b.diffuseRoughness>0,pt=b.dispersion>0,yt=b.retroreflectivity>0,Ke=b.iridescence>0,Tt=b.sheen>0,V=b.transmission>0,Z=ct&&!!b.anisotropyMap,L=ne&&!!b.clearcoatMap,P=ne&&!!b.clearcoatNormalMap,$=ne&&!!b.clearcoatRoughnessMap,we=Lt&&!!b.diffuseRoughnessMap,pe=Ke&&!!b.iridescenceMap,ke=Ke&&!!b.iridescenceThicknessMap,Ne=Tt&&!!b.sheenColorMap,Te=Tt&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,C=!!b.specularColorMap,A=!!b.specularIntensityMap,B=V&&!!b.transmissionMap,J=V&&!!b.thicknessMap,ee=!!b.gradientMap,xe=!!b.alphaMap,ve=b.alphaTest>0,ue=!!b.alphaHash,Re=!!b.extensions;let Se=Zi;b.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(Se=n.toneMapping);const Xe=Fe?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,je={shaderID:_e,shaderType:b.type,shaderName:b.name,vertexShader:Ue,fragmentShader:se,defines:b.defines,customVertexShaderID:ze,customFragmentShaderID:Be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:oe,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&D.instanceColor!==null,instancingMorph:Ze&&D.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Qe,matcap:gt,envMap:xt,envMapMode:xt&&j.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Xe.length-1:null,envMapSize:Fe?Xe[0].width:null,aoMap:qe,lightMap:et,bumpMap:nt,normalMap:Je,displacementMap:bt,emissiveMap:Ae,normalMapObjectSpace:Je&&b.normalMapType===op,normalMapTangentSpace:Je&&b.normalMapType===Pa,packedNormalMap:Je&&b.normalMapType===Pa&&cv(b.normalMap.format),metalnessMap:Ve,roughnessMap:lt,anisotropy:ct,anisotropyMap:Z,clearcoat:ne,clearcoatMap:L,clearcoatNormalMap:P,clearcoatRoughnessMap:$,diffuseRoughness:Lt,diffuseRoughnessMap:we,dispersion:pt,retroreflection:yt,iridescence:Ke,iridescenceMap:pe,iridescenceThicknessMap:ke,sheen:Tt,sheenColorMap:Ne,sheenRoughnessMap:Te,specularMap:Ie,specularColorMap:C,specularIntensityMap:A,transmission:V,transmissionMap:B,thicknessMap:J,gradientMap:ee,opaque:b.transparent===!1&&b.blending===fo&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:ve,alphaHash:ue,combine:b.combine,mapUv:Qe&&p(b.map.channel),aoMapUv:qe&&p(b.aoMap.channel),lightMapUv:et&&p(b.lightMap.channel),bumpMapUv:nt&&p(b.bumpMap.channel),normalMapUv:Je&&p(b.normalMap.channel),displacementMapUv:bt&&p(b.displacementMap.channel),emissiveMapUv:Ae&&p(b.emissiveMap.channel),metalnessMapUv:Ve&&p(b.metalnessMap.channel),roughnessMapUv:lt&&p(b.roughnessMap.channel),anisotropyMapUv:Z&&p(b.anisotropyMap.channel),clearcoatMapUv:L&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(b.sheenRoughnessMap.channel),specularMapUv:Ie&&p(b.specularMap.channel),specularColorMapUv:C&&p(b.specularColorMap.channel),specularIntensityMapUv:A&&p(b.specularIntensityMap.channel),transmissionMapUv:B&&p(b.transmissionMap.channel),thicknessMapUv:J&&p(b.thicknessMap.channel),alphaMapUv:xe&&p(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Je||ct),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Qe||xe),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&Je===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:We,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Pe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:Qe&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===tn,decodeVideoTextureEmissive:Ae&&b.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(b.emissiveMap.colorSpace)===tn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ls,flipSided:b.side===Yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Re&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&b.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function _(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const k in b.defines)E.push(k),E.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(g(E,b),m(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function m(b,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function M(b){const E=d[b.type];let k;if(E){const I=qi[E];k=I0.clone(I.uniforms)}else k=b.uniforms;return k}function R(b,E){let k=f.get(E);return k!==void 0?++k.usedTimes:(k=new rv(n,E,b,s),a.push(k),f.set(E,k)),k}function v(b){if(--b.usedTimes===0){const E=a.indexOf(b);a[E]=a[a.length-1],a.pop(),f.delete(b.cacheKey),b.destroy()}}function y(b){l.remove(b)}function T(){l.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:M,acquireProgram:R,releaseProgram:v,releaseShaderCache:y,programs:a,dispose:T}}function fv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,c){n.get(o)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function dv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function yf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bf(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,u,_,g,m){let M=n[e];return M===void 0?(M={id:d.id,object:d,geometry:p,material:u,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=u,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=g,M.group=m),e++,M}function c(d,p,u,_,g,m,M){M.reversedDepth===!0&&(g=-g);const R=l(d,p,u,_,g,m);u.transmission>0?i.push(R):u.transparent===!0?s.push(R):t.push(R)}function a(d,p,u,_,g,m){const M=l(d,p,u,_,g,m);u.transmission>0?i.unshift(M):u.transparent===!0?s.unshift(M):t.unshift(M)}function f(d,p){t.length>1&&t.sort(d||dv),i.length>1&&i.sort(p||yf),s.length>1&&s.sort(p||yf)}function h(){for(let d=e,p=n.length;d<p;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:a,finish:h,sort:f}}function hv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new bf,n.set(i,[o])):s>=r.length?(o=new bf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new Pt};break;case"SpotLight":t={position:new ie,direction:new ie,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return n[e.id]=t,t}}}function mv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gv=0;function xv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vv(n){const e=new pv,t=mv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new ie);const s=new ie,r=new Xt,o=new Xt;function l(a){let f=0,h=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,u=0,_=0,g=0,m=0,M=0,R=0,v=0,y=0,T=0,b=0,E=0,k=0,I=0;a.sort(xv);for(let z=0,X=a.length;z<X;z++){const N=a[z],H=N.color,te=N.intensity,j=N.distance;let _e=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ks?_e=N.shadow.map.texture:_e=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=H.r*te,h+=H.g*te,d+=H.b*te;else if(N.isLightProbe){for(let oe=0;oe<9;oe++)i.probe[oe].addScaledVector(N.sh.coefficients[oe],te);I++}else if(N.isSunLight){const oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ye=N.shadow,de=t.get(N);de.shadowIntensity=ye.intensity,de.shadowBias=ye.bias,de.shadowNormalBias=ye.normalBias,de.shadowRadius=ye.radius,de.shadowMapSize.copy(ye.mapSize).multiply(ye.getFrameExtents()),i.sunShadow[u]=de,i.sunShadowMap[u]=_e;const Pe=ye.getViewportCount();for(let Ue=0;Ue<Pe;Ue++)i.sunShadowMatrix[_+Ue]=ye.getMatrix(Ue),i.sunShadowCascade[_+Ue]=ye._cascadeData[Ue];_+=Pe,u++}i.sun[p]=oe,p++}else if(N.isDirectionalLight){const oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ye=N.shadow,de=t.get(N);de.shadowIntensity=ye.intensity,de.shadowBias=ye.bias,de.shadowNormalBias=ye.normalBias,de.shadowRadius=ye.radius,de.shadowMapSize=ye.mapSize,i.directionalShadow[g]=de,i.directionalShadowMap[g]=_e,i.directionalShadowMatrix[g]=N.shadow.matrix,y++}i.directional[g]=oe,g++}else if(N.isSpotLight){const oe=e.get(N);oe.position.setFromMatrixPosition(N.matrixWorld),oe.color.copy(H).multiplyScalar(te),oe.distance=j,oe.coneCos=Math.cos(N.angle),oe.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),oe.decay=N.decay,i.spot[M]=oe;const ye=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,ye.updateMatrices(N),N.castShadow&&k++),i.spotLightMatrix[M]=ye.matrix,N.castShadow){const de=t.get(N);de.shadowIntensity=ye.intensity,de.shadowBias=ye.bias,de.shadowNormalBias=ye.normalBias,de.shadowRadius=ye.radius,de.shadowMapSize=ye.mapSize,i.spotShadow[M]=de,i.spotShadowMap[M]=_e,b++}M++}else if(N.isRectAreaLight){const oe=e.get(N);oe.color.copy(H).multiplyScalar(te),oe.halfWidth.set(N.width*.5,0,0),oe.halfHeight.set(0,N.height*.5,0),i.rectArea[R]=oe,R++}else if(N.isPointLight){const oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),oe.distance=N.distance,oe.decay=N.decay,N.castShadow){const ye=N.shadow,de=t.get(N);de.shadowIntensity=ye.intensity,de.shadowBias=ye.bias,de.shadowNormalBias=ye.normalBias,de.shadowRadius=ye.radius,de.shadowMapSize=ye.mapSize,de.shadowCameraNear=ye.camera.near,de.shadowCameraFar=ye.camera.far,i.pointShadow[m]=de,i.pointShadowMap[m]=_e,i.pointShadowMatrix[m]=N.shadow.matrix,T++}i.point[m]=oe,m++}else if(N.isHemisphereLight){const oe=e.get(N);oe.skyColor.copy(N.color).multiplyScalar(te),oe.groundColor.copy(N.groundColor).multiplyScalar(te),i.hemi[v]=oe,v++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const D=i.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==R||D.hemiLength!==v||D.numSunShadows!==u||D.numDirectionalShadows!==y||D.numPointShadows!==T||D.numSpotShadows!==b||D.numSpotMaps!==E||D.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=R,i.point.length=m,i.hemi.length=v,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+E-k,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=I,D.sunLength=p,D.directionalLength=g,D.pointLength=m,D.spotLength=M,D.rectAreaLength=R,D.hemiLength=v,D.numSunShadows=u,D.numDirectionalShadows=y,D.numPointShadows=T,D.numSpotShadows=b,D.numSpotMaps=E,D.numLightProbes=I,i.version=gv++)}function c(a,f){let h=0,d=0,p=0,u=0,_=0,g=0;const m=f.matrixWorldInverse;for(let M=0,R=a.length;M<R;M++){const v=a[M];if(v.isSunLight){const y=i.sun[h];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),h++}else if(v.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){const y=i.spot[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),p++}else if(v.isHemisphereLight){const y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Mf(n){const e=new vv(n),t=[],i=[],s=[];function r(h){f.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){i.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function a(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:a,pushLight:o,pushShadow:l}}function _v(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let l;return o===void 0?(l=new Mf(n),e.set(s,[l])):r>=o.length?(l=new Mf(n),o.push(l)):l=o[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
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
}`,Mv=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],wv=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],wf=new Xt,qr=new ie,Cl=new ie;function Sv(n,e,t){let i=new Pr;const s=new at,r=new at,o=new ln,l=new F0,c=new O0,a={},f=t.maxTextureSize,h={[Ys]:Yn,[Yn]:Ys,[ls]:ls},d=new Cs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:yv,fragmentShader:bv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const u=new dn;u.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ut(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let m=this.type;this.render=function(T,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Uh&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);const k=n.getRenderTarget(),I=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Sr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const X=m!==this.type;X&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=T.length;N<H;N++){const te=T[N],j=te.shadow;if(j===void 0){Dt("WebGLShadowMap:",te,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const _e=j.getFrameExtents();s.multiply(_e),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/_e.x),s.x=r.x*_e.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/_e.y),s.y=r.y*_e.y,j.mapSize.y=r.y));const oe=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=oe,j.map===null||X===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===io){if(te.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new jn(s.x,s.y,{format:Ks,type:Ui,minFilter:$n,magFilter:$n,generateMipmaps:!1}),j.map.texture.name=te.name+".shadowMap",j.map.depthTexture=new kr(s.x,s.y,ai),j.map.depthTexture.name=te.name+".shadowMapDepth",j.map.depthTexture.format=Rs,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Dn,j.map.depthTexture.magFilter=Dn}else te.isPointLight?(j.map=new du(s.x),j.map.depthTexture=new Xd(s.x,Ni)):(j.map=new jn(s.x,s.y),j.map.depthTexture=new kr(s.x,s.y,Ni)),j.map.depthTexture.name=te.name+".shadowMap",j.map.depthTexture.format=Rs,this.type===uo?(j.map.depthTexture.compareFunction=oe?zd:Dd,j.map.depthTexture.minFilter=$n,j.map.depthTexture.magFilter=$n):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Dn,j.map.depthTexture.magFilter=Dn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);const ye=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();te.isPointLight!==!0&&j.updateMatrices(te,E);const de=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:E.layers;for(let Pe=0;Pe<ye;Pe++){const Ue=j.getCamera(Pe);if(te.isPointLight){const se=j.camera,ze=j.matrix,Be=te.distance||se.far;Be!==se.far&&(se.far=Be,se.updateProjectionMatrix()),qr.setFromMatrixPosition(te.matrixWorld),se.position.copy(qr),Cl.copy(se.position),Cl.add(Mv[Pe]),se.up.copy(wv[Pe]),se.lookAt(Cl),se.updateMatrixWorld(),ze.makeTranslation(-qr.x,-qr.y,-qr.z),wf.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),j._frustum.setFromProjectionMatrix(wf,se.coordinateSystem,se.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,Pe),n.clear();else{Pe===0&&(n.setRenderTarget(j.map),n.clear());const se=j.getViewport(Pe);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),z.viewport(o)}i=j.getFrustum(Pe),v(b,E,Ue,te,de,this.type)}j.isPointLightShadow!==!0&&this.type===io&&M(j,E),j.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(k,I,D)};function M(T,b){const E=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new jn(s.x,s.y,{format:Ks,type:Ui}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(b,null,E,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(b,null,E,p,_,null)}function R(T,b,E,k){let I=null;const D=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)I=D;else if(I=E.isPointLight===!0?c:l,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const z=I.uuid,X=b.uuid;let N=a[z];N===void 0&&(N={},a[z]=N);let H=N[X];H===void 0&&(H=I.clone(),N[X]=H,b.addEventListener("dispose",y)),I=H}if(I.visible=b.visible,I.wireframe=b.wireframe,k===io?I.side=b.shadowSide!==null?b.shadowSide:b.side:I.side=b.shadowSide!==null?b.shadowSide:h[b.side],I.alphaMap=b.alphaMap,I.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,I.map=b.map,I.clipShadows=b.clipShadows,I.clippingPlanes=b.clippingPlanes,I.clipIntersection=b.clipIntersection,I.displacementMap=b.displacementMap,I.displacementScale=b.displacementScale,I.displacementBias=b.displacementBias,I.wireframeLinewidth=b.wireframeLinewidth,I.linewidth=b.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const z=n.properties.get(I);z.light=E}return I}function v(T,b,E,k,I,D){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===io)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const N=e.update(T),H=T.material;if(Array.isArray(H)){const te=N.groups;for(let j=0,_e=te.length;j<_e;j++){const oe=te[j],ye=H[oe.materialIndex];if(ye&&ye.visible){const de=R(T,ye,k,D);T.onBeforeShadow(n,T,b,E,N,de,oe),n.renderBufferDirect(E,null,N,de,T,oe),T.onAfterShadow(n,T,b,E,N,de,oe)}}}else if(H.visible){const te=R(T,H,k,D);T.onBeforeShadow(n,T,b,E,N,te,null),n.renderBufferDirect(E,null,N,te,T,null),T.onAfterShadow(n,T,b,E,N,te,null)}}const X=T.children;for(let N=0,H=X.length;N<H;N++)v(X[N],b,E,k,I,D)}function y(T){T.target.removeEventListener("dispose",y);for(const E in a){const k=a[E],I=T.target.uuid;I in k&&(k[I].dispose(),delete k[I])}}}function Ev(n,e){function t(){let A=!1;const B=new ln;let J=null;const ee=new ln(0,0,0,0);return{setMask:function(xe){J!==xe&&!A&&(n.colorMask(xe,xe,xe,xe),J=xe)},setLocked:function(xe){A=xe},setClear:function(xe,ve,ue,Re,Se){Se===!0&&(xe*=Re,ve*=Re,ue*=Re),B.set(xe,ve,ue,Re),ee.equals(B)===!1&&(n.clearColor(xe,ve,ue,Re),ee.copy(B))},reset:function(){A=!1,J=null,ee.set(-1,0,0,0)}}}function i(){let A=!1,B=!1,J=null,ee=null,xe=null;return{setReversed:function(ve){if(B!==ve){const ue=e.get("EXT_clip_control");ve?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),B=ve;const Re=xe;xe=null,this.setClear(Re)}},getReversed:function(){return B},setTest:function(ve){ve?We(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(ve){J!==ve&&!A&&(n.depthMask(ve),J=ve)},setFunc:function(ve){if(B&&(ve=xp[ve]),ee!==ve){switch(ve){case Wl:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case vo:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case Kl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=ve}},setLocked:function(ve){A=ve},setClear:function(ve){xe!==ve&&(xe=ve,B&&(ve=1-ve),n.clearDepth(ve))},reset:function(){A=!1,J=null,ee=null,xe=null,B=!1}}}function s(){let A=!1,B=null,J=null,ee=null,xe=null,ve=null,ue=null,Re=null,Se=null;return{setTest:function(Xe){A||(Xe?We(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(Xe){B!==Xe&&!A&&(n.stencilMask(Xe),B=Xe)},setFunc:function(Xe,je,Ce){(J!==Xe||ee!==je||xe!==Ce)&&(n.stencilFunc(Xe,je,Ce),J=Xe,ee=je,xe=Ce)},setOp:function(Xe,je,Ce){(ve!==Xe||ue!==je||Re!==Ce)&&(n.stencilOp(Xe,je,Ce),ve=Xe,ue=je,Re=Ce)},setLocked:function(Xe){A=Xe},setClear:function(Xe){Se!==Xe&&(n.clearStencil(Xe),Se=Xe)},reset:function(){A=!1,B=null,J=null,ee=null,xe=null,ve=null,ue=null,Re=null,Se=null}}}const r=new t,o=new i,l=new s;let c={};const a=new WeakMap;let f={},h={},d={},p=new WeakMap,u=[],_=null,g=!1,m=null,M=null,R=null,v=null,y=null,T=null,b=null,E=new Pt(0,0,0),k=0,I=!1,D=null,z=null,X=null,N=null,H=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,_e=0;const oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(oe)[1]),j=_e>=1):oe.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),j=_e>=2);let ye=null,de={};const Pe=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),se=new ln().fromArray(Pe),ze=new ln().fromArray(Ue);function Be(A,B,J,ee){const xe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(A,ve),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<J;ue++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(B+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ve}const Ye={};Ye[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),We(n.DEPTH_TEST),o.setFunc(vo),nt(!1),Je(gu),We(n.CULL_FACE),qe(Sr);function We(A){f[A]!==!0&&(n.enable(A),f[A]=!0)}function Ze(A){f[A]!==!1&&(n.disable(A),f[A]=!1)}function mt(A,B){return d[A]!==B?(n.bindFramebuffer(A,B),d[A]=B,A===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=B),A===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=B),!0):!1}function Qe(A,B){let J=u,ee=!1;if(A){J=p.get(B),J===void 0&&(J=[],p.set(B,J));const xe=A.textures;if(J.length!==xe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,ue=xe.length;ve<ue;ve++)J[ve]=n.COLOR_ATTACHMENT0+ve;J.length=xe.length,ee=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ee=!0);ee&&n.drawBuffers(J)}function gt(A){return _!==A?(n.useProgram(A),_=A,!0):!1}const xt={[yr]:n.FUNC_ADD,[Oh]:n.FUNC_SUBTRACT,[Bh]:n.FUNC_REVERSE_SUBTRACT};xt[Hh]=n.MIN,xt[Gh]=n.MAX;const Fe={[Vh]:n.ZERO,[Wh]:n.ONE,[Xh]:n.SRC_COLOR,[vd]:n.SRC_ALPHA,[Zh]:n.SRC_ALPHA_SATURATE,[Kh]:n.DST_COLOR,[$h]:n.DST_ALPHA,[qh]:n.ONE_MINUS_SRC_COLOR,[_d]:n.ONE_MINUS_SRC_ALPHA,[Jh]:n.ONE_MINUS_DST_COLOR,[Yh]:n.ONE_MINUS_DST_ALPHA,[jh]:n.CONSTANT_COLOR,[Qh]:n.ONE_MINUS_CONSTANT_COLOR,[ep]:n.CONSTANT_ALPHA,[tp]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(A,B,J,ee,xe,ve,ue,Re,Se,Xe){if(A===Sr){g===!0&&(Ze(n.BLEND),g=!1);return}if(g===!1&&(We(n.BLEND),g=!0),A!==Fh){if(A!==m||Xe!==I){if((M!==yr||y!==yr)&&(n.blendEquation(n.FUNC_ADD),M=yr,y=yr),Xe)switch(A){case fo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _u:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",A);break}else switch(A){case fo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vu:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _u:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",A);break}R=null,v=null,T=null,b=null,E.set(0,0,0),k=0,m=A,I=Xe}return}xe=xe||B,ve=ve||J,ue=ue||ee,(B!==M||xe!==y)&&(n.blendEquationSeparate(xt[B],xt[xe]),M=B,y=xe),(J!==R||ee!==v||ve!==T||ue!==b)&&(n.blendFuncSeparate(Fe[J],Fe[ee],Fe[ve],Fe[ue]),R=J,v=ee,T=ve,b=ue),(Re.equals(E)===!1||Se!==k)&&(n.blendColor(Re.r,Re.g,Re.b,Se),E.copy(Re),k=Se),m=A,I=!1}function et(A,B){A.side===ls?Ze(n.CULL_FACE):We(n.CULL_FACE);let J=A.side===Yn;B&&(J=!J),nt(J),A.blending===fo&&A.transparent===!1?qe(Sr):qe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);const ee=A.stencilWrite;l.setTest(ee),ee&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Ae(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?We(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(A){D!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),D=A)}function Je(A){A!==zh?(We(n.CULL_FACE),A!==z&&(A===gu?n.cullFace(n.BACK):A===Nh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),z=A}function bt(A){A!==X&&(j&&n.lineWidth(A),X=A)}function Ae(A,B,J){A?(We(n.POLYGON_OFFSET_FILL),(N!==B||H!==J)&&(N=B,H=J,o.getReversed()&&(B=-B,J=-J),n.polygonOffset(B,J))):Ze(n.POLYGON_OFFSET_FILL)}function Ve(A){A?We(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function lt(A){A===void 0&&(A=n.TEXTURE0+te-1),ye!==A&&(n.activeTexture(A),ye=A)}function ct(A,B,J){J===void 0&&(ye===null?J=n.TEXTURE0+te-1:J=ye);let ee=de[J];ee===void 0&&(ee={type:void 0,texture:void 0},de[J]=ee),(ee.type!==A||ee.texture!==B)&&(ye!==J&&(n.activeTexture(J),ye=J),n.bindTexture(A,B||Ye[A]),ee.type=A,ee.texture=B)}function ne(){const A=de[ye];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function yt(){try{n.texSubImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Ke(){try{n.texSubImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Tt(){try{n.compressedTexSubImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function V(){try{n.compressedTexSubImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Z(){try{n.texStorage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function L(){try{n.texStorage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function P(){try{n.texImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function $(){try{n.texImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function we(A){return h[A]!==void 0?h[A]:n.getParameter(A)}function pe(A,B){h[A]!==B&&(n.pixelStorei(A,B),h[A]=B)}function ke(A){se.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),se.copy(A))}function Ne(A){ze.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),ze.copy(A))}function Te(A,B){let J=a.get(B);J===void 0&&(J=new WeakMap,a.set(B,J));let ee=J.get(A);ee===void 0&&(ee=n.getUniformBlockIndex(B,A.name),n.uniformBlockBinding(B,ee,ee),J.set(A,ee))}function Ie(A,B,J){const xe=a.get(B).get(A);c[xe]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,J),c[xe]=J)}function C(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},ye=null,de={},d={},c={},p=new WeakMap,u=[],_=null,g=!1,m=null,M=null,R=null,v=null,y=null,T=null,b=null,E=new Pt(0,0,0),k=0,I=!1,D=null,z=null,X=null,N=null,H=null,se.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:We,disable:Ze,bindFramebuffer:mt,drawBuffers:Qe,useProgram:gt,setBlending:qe,setMaterial:et,setFlipSided:nt,setCullFace:Je,setLineWidth:bt,setPolygonOffset:Ae,setScissorTest:Ve,activeTexture:lt,bindTexture:ct,unbindTexture:ne,compressedTexImage2D:Lt,compressedTexImage3D:pt,texImage2D:P,texImage3D:$,pixelStorei:pe,getParameter:we,updateUBOMapping:Te,uniformBlockBinding:Ie,texStorage2D:Z,texStorage3D:L,texSubImage2D:yt,texSubImage3D:Ke,compressedTexSubImage2D:Tt,compressedTexSubImage3D:V,scissor:ke,viewport:Ne,reset:C}}function Tv(n,e,t,i,s,r,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new at,f=new WeakMap,h=new Set;let d;const p=new WeakMap,u=new Set,_=new FinalizationRegistry(L=>u.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,P){return g?new OffscreenCanvas(L,P):Ia("canvas")}function M(L,P,$){let we=1;const pe=Z(L);if((pe.width>$||pe.height>$)&&(we=$/Math.max(pe.width,pe.height)),we<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ke=Math.floor(we*pe.width),Ne=Math.floor(we*pe.height);d===void 0&&(d=m(ke,Ne));const Te=P?m(ke,Ne):d;return Te.width=ke,Te.height=Ne,Te.getContext("2d").drawImage(L,0,0,ke,Ne),Dt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ke+"x"+Ne+")."),Te}else return"data"in L&&Dt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function R(L){return L.generateMipmaps}function v(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(L,P,$,we,pe,ke=!1){if(L!==null){if(n[L]!==void 0)return n[L];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ne;we&&(Ne=e.get("EXT_texture_norm16"),Ne||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Te=P;if(P===n.RED&&($===n.FLOAT&&(Te=n.R32F),$===n.HALF_FLOAT&&(Te=n.R16F),$===n.UNSIGNED_BYTE&&(Te=n.R8),$===n.UNSIGNED_SHORT&&Ne&&(Te=Ne.R16_EXT),$===n.SHORT&&Ne&&(Te=Ne.R16_SNORM_EXT)),P===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(Te=n.R8UI),$===n.UNSIGNED_SHORT&&(Te=n.R16UI),$===n.UNSIGNED_INT&&(Te=n.R32UI),$===n.BYTE&&(Te=n.R8I),$===n.SHORT&&(Te=n.R16I),$===n.INT&&(Te=n.R32I)),P===n.RG&&($===n.FLOAT&&(Te=n.RG32F),$===n.HALF_FLOAT&&(Te=n.RG16F),$===n.UNSIGNED_BYTE&&(Te=n.RG8),$===n.UNSIGNED_SHORT&&Ne&&(Te=Ne.RG16_EXT),$===n.SHORT&&Ne&&(Te=Ne.RG16_SNORM_EXT)),P===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(Te=n.RG8UI),$===n.UNSIGNED_SHORT&&(Te=n.RG16UI),$===n.UNSIGNED_INT&&(Te=n.RG32UI),$===n.BYTE&&(Te=n.RG8I),$===n.SHORT&&(Te=n.RG16I),$===n.INT&&(Te=n.RG32I)),P===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(Te=n.RGB8UI),$===n.UNSIGNED_SHORT&&(Te=n.RGB16UI),$===n.UNSIGNED_INT&&(Te=n.RGB32UI),$===n.BYTE&&(Te=n.RGB8I),$===n.SHORT&&(Te=n.RGB16I),$===n.INT&&(Te=n.RGB32I)),P===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(Te=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(Te=n.RGBA16UI),$===n.UNSIGNED_INT&&(Te=n.RGBA32UI),$===n.BYTE&&(Te=n.RGBA8I),$===n.SHORT&&(Te=n.RGBA16I),$===n.INT&&(Te=n.RGBA32I)),P===n.RGB&&($===n.UNSIGNED_SHORT&&Ne&&(Te=Ne.RGB16_EXT),$===n.SHORT&&Ne&&(Te=Ne.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(Te=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(Te=n.R11F_G11F_B10F)),P===n.RGBA){const Ie=ke?La:Wt.getTransfer(pe);$===n.FLOAT&&(Te=n.RGBA32F),$===n.HALF_FLOAT&&(Te=n.RGBA16F),$===n.UNSIGNED_BYTE&&(Te=Ie===tn?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ne&&(Te=Ne.RGBA16_EXT),$===n.SHORT&&Ne&&(Te=Ne.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(Te=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(Te=n.RGB5_A1)}return(Te===n.R16F||Te===n.R32F||Te===n.RG16F||Te===n.RG32F||Te===n.RGBA16F||Te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function b(L,P){let $;return L?P===null||P===Ni||P===Cr?$=n.DEPTH24_STENCIL8:P===ai?$=n.DEPTH32F_STENCIL8:P===yo&&($=n.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ni||P===Cr?$=n.DEPTH_COMPONENT24:P===ai?$=n.DEPTH_COMPONENT32F:P===yo&&($=n.DEPTH_COMPONENT16),$}function E(L,P){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dn&&L.minFilter!==$n?Math.log2(Math.max(P.width,P.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?P.mipmaps.length:1}function k(L){const P=new WeakRef(L);i.get(L).__ref=P,u.add(P),_.register(L,P,P)}function I(L){const P=i.get(L).__ref;P!==void 0&&(u.delete(P),_.unregister(P))}function D(L){X(L.target)}function z(L){N(L.target)}function X(L){L.removeEventListener("dispose",D),I(L),te(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&h.delete(L)}function N(L){L.removeEventListener("dispose",z),I(L),_e(L)}function H(){for(const L of u){const P=L.deref();P!==void 0&&(P.isRenderTarget===!0?N(P):X(P))}u.clear(),h.clear()}function te(L){const P=i.get(L);if(P.__webglInit===void 0)return;const $=L.source,we=p.get($);if(we){const pe=we[P.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&j(L),Object.keys(we).length===0&&p.delete($)}i.remove(L)}function j(L){const P=i.get(L);n.deleteTexture(P.__webglTexture);const $=L.source,we=p.get($);delete we[P.__cacheKey],o.memory.textures--}function _e(L){const P=i.get(L);P.__depthDisposeCallback&&P.__depthDisposeCallback();const $=L.depthTexture;if($&&$.renderTarget===L&&X($),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(P.__webglFramebuffer[pe]))for(let ke=0;ke<P.__webglFramebuffer[pe].length;ke++)n.deleteFramebuffer(P.__webglFramebuffer[pe][ke]);else n.deleteFramebuffer(P.__webglFramebuffer[pe]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[pe])}else{if(Array.isArray(P.__webglFramebuffer))for(let pe=0;pe<P.__webglFramebuffer.length;pe++)n.deleteFramebuffer(P.__webglFramebuffer[pe]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let pe=0;pe<P.__webglColorRenderbuffer.length;pe++)P.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[pe]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const we=L.textures;for(let pe=0,ke=we.length;pe<ke;pe++){const Ne=i.get(we[pe]);Ne.__webglTexture&&(n.deleteTexture(Ne.__webglTexture),o.memory.textures--),i.remove(we[pe])}i.remove(L)}let oe=0;function ye(){oe=0}function de(){return oe}function Pe(L){oe=L}function Ue(){const L=oe;return L>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),oe+=1,L}function se(L){const P=[];return P.push(L.wrapS),P.push(L.wrapT),P.push(L.wrapR||0),P.push(L.magFilter),P.push(L.minFilter),P.push(L.anisotropy),P.push(L.internalFormat),P.push(L.format),P.push(L.type),P.push(L.generateMipmaps),P.push(L.mipmapsAutoUpdate),P.push(L.premultiplyAlpha),P.push(L.flipY),P.push(L.unpackAlignment),P.push(L.colorSpace),P.join()}function ze(L,P){const $=i.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const we=L.image;if(we===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{et($,L,P);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+P)}function Be(L,P){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){et($,L,P);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+P)}function Ye(L,P){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){et($,L,P);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+P)}function We(L,P){const $=i.get(L);if(L.version>0&&$.__version!==L.version){nt($,L,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+P)}const Ze={[Rr]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[Zl]:n.MIRRORED_REPEAT},mt={[Dn]:n.NEAREST,[sp]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Za]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},Qe={[lp]:n.NEVER,[Nd]:n.ALWAYS,[cp]:n.LESS,[Dd]:n.LEQUAL,[up]:n.EQUAL,[zd]:n.GEQUAL,[fp]:n.GREATER,[dp]:n.NOTEQUAL};function gt(L,P){if(P.type===ai&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===$n||P.magFilter===Za||P.magFilter===ko||P.magFilter===fs||P.minFilter===$n||P.minFilter===Za||P.minFilter===ko||P.minFilter===fs)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Ze[P.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ze[P.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ze[P.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,mt[P.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,mt[P.minFilter]),P.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Qe[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Dn||P.minFilter!==ko&&P.minFilter!==fs||P.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function xt(L,P){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,P.addEventListener("dispose",D),k(P));const we=P.source;let pe=p.get(we);pe===void 0&&(pe={},p.set(we,pe));const ke=se(P);if(ke!==L.__cacheKey){pe[ke]===void 0&&(pe[ke]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),pe[ke].usedTimes++;const Ne=pe[L.__cacheKey];Ne!==void 0&&(pe[L.__cacheKey].usedTimes--,Ne.usedTimes===0&&j(P)),L.__cacheKey=ke,L.__webglTexture=pe[ke].texture}return $}function Fe(L,P,$){return Math.floor(Math.floor(L/$)/P)}function qe(L,P,$,we){const ke=L.updateRanges;if(ke.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,$,we,P.data);else{ke.sort((A,B)=>A.start-B.start);let Ne=0;for(let A=1;A<ke.length;A++){const B=ke[Ne],J=ke[A],ee=B.start+B.count,xe=Fe(J.start,P.width,4),ve=Fe(B.start,P.width,4);J.start<=ee+1&&xe===ve&&Fe(J.start+J.count-1,P.width,4)===xe?B.count=Math.max(B.count,J.start+J.count-B.start):(++Ne,ke[Ne]=J)}ke.length=Ne+1;const Te=t.getParameter(n.UNPACK_ROW_LENGTH),Ie=t.getParameter(n.UNPACK_SKIP_PIXELS),C=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let A=0,B=ke.length;A<B;A++){const J=ke[A],ee=Math.floor(J.start/4),xe=Math.ceil(J.count/4),ve=ee%P.width,ue=Math.floor(ee/P.width),Re=xe,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,ve,ue,Re,Se,$,we,P.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,C)}}function et(L,P,$){let we=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(we=n.TEXTURE_3D);const pe=xt(L,P),ke=P.source;t.bindTexture(we,L.__webglTexture,n.TEXTURE0+$);const Ne=i.get(ke);if(ke.version!==Ne.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){const Se=Wt.getPrimaries(Wt.workingColorSpace),Xe=P.colorSpace===Pi?null:Wt.getPrimaries(P.colorSpace),je=P.colorSpace===Pi||Se===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let Ie=M(P.image,!1,s.maxTextureSize);Ie=V(P,Ie);const C=r.convert(P.format,P.colorSpace),A=r.convert(P.type);let B=T(P.internalFormat,C,A,P.normalized,P.colorSpace,P.isVideoTexture);gt(we,P);let J;const ee=P.mipmaps,xe=P.isVideoTexture!==!0,ve=Ne.__version===void 0||pe===!0,ue=ke.dataReady,Re=E(P,Ie);if(P.isDepthTexture)B=b(P.format===As,P.type),ve&&(xe?t.texStorage2D(n.TEXTURE_2D,1,B,Ie.width,Ie.height):t.texImage2D(n.TEXTURE_2D,0,B,Ie.width,Ie.height,0,C,A,null));else if(P.isDataTexture)if(ee.length>0){xe&&ve&&t.texStorage2D(n.TEXTURE_2D,Re,B,ee[0].width,ee[0].height);for(let Se=0,Xe=ee.length;Se<Xe;Se++)J=ee[Se],xe?ue&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,J.width,J.height,C,A,J.data):t.texImage2D(n.TEXTURE_2D,Se,B,J.width,J.height,0,C,A,J.data);P.generateMipmaps=!1}else xe?(ve&&t.texStorage2D(n.TEXTURE_2D,Re,B,Ie.width,Ie.height),ue&&qe(P,Ie,C,A)):t.texImage2D(n.TEXTURE_2D,0,B,Ie.width,Ie.height,0,C,A,Ie.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){xe&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,B,ee[0].width,ee[0].height,Ie.depth);for(let Se=0,Xe=ee.length;Se<Xe;Se++)if(J=ee[Se],P.format!==li)if(C!==null)if(xe){if(ue)if(P.layerUpdates.size>0){const je=tf(J.width,J.height,P.format,P.type);for(const Ce of P.layerUpdates){const ft=J.data.subarray(Ce*je/J.data.BYTES_PER_ELEMENT,(Ce+1)*je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ce,J.width,J.height,1,C,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,J.width,J.height,Ie.depth,C,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,B,J.width,J.height,Ie.depth,0,J.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,J.width,J.height,Ie.depth,C,A,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,B,J.width,J.height,Ie.depth,0,C,A,J.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{xe&&ve&&t.texStorage2D(n.TEXTURE_2D,Re,B,ee[0].width,ee[0].height);for(let Se=0,Xe=ee.length;Se<Xe;Se++)J=ee[Se],P.format!==li?C!==null?xe?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,J.width,J.height,C,J.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,B,J.width,J.height,0,J.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ue&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,J.width,J.height,C,A,J.data):t.texImage2D(n.TEXTURE_2D,Se,B,J.width,J.height,0,C,A,J.data)}else if(P.isDataArrayTexture)if(xe){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,B,Ie.width,Ie.height,Ie.depth),ue)if(P.layerUpdates.size>0){const Se=tf(Ie.width,Ie.height,P.format,P.type);for(const Xe of P.layerUpdates){const je=Ie.data.subarray(Xe*Se/Ie.data.BYTES_PER_ELEMENT,(Xe+1)*Se/Ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xe,Ie.width,Ie.height,1,C,A,je)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,C,A,Ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,B,Ie.width,Ie.height,Ie.depth,0,C,A,Ie.data);else if(P.isData3DTexture)xe?(ve&&t.texStorage3D(n.TEXTURE_3D,Re,B,Ie.width,Ie.height,Ie.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,C,A,Ie.data)):t.texImage3D(n.TEXTURE_3D,0,B,Ie.width,Ie.height,Ie.depth,0,C,A,Ie.data);else if(P.isFramebufferTexture){if(ve)if(xe)t.texStorage2D(n.TEXTURE_2D,Re,B,Ie.width,Ie.height);else{let Se=Ie.width,Xe=Ie.height;for(let je=0;je<Re;je++)t.texImage2D(n.TEXTURE_2D,je,B,Se,Xe,0,C,A,null),Se>>=1,Xe>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){const Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),Ie.parentNode!==Se){Se.appendChild(Ie),h.add(P),Se.onpaint=Xe=>{const je=Xe.changedElements;for(const Ce of h)je.includes(Ce.image)&&(Ce.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Ie);else{const je=n.RGBA,Ce=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,Ce,ft,Ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ee.length>0){if(xe&&ve){const Se=Z(ee[0]);t.texStorage2D(n.TEXTURE_2D,Re,B,Se.width,Se.height)}for(let Se=0,Xe=ee.length;Se<Xe;Se++)J=ee[Se],xe?ue&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,C,A,J):t.texImage2D(n.TEXTURE_2D,Se,B,C,A,J);P.generateMipmaps=!1}else if(xe){if(ve){const Se=Z(Ie);t.texStorage2D(n.TEXTURE_2D,Re,B,Se.width,Se.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,C,A,Ie)}else t.texImage2D(n.TEXTURE_2D,0,B,C,A,Ie);R(P)&&P.mipmapsAutoUpdate===!0&&v(we),Ne.__version=ke.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function nt(L,P,$){if(P.image.length!==6)return;const we=xt(L,P),pe=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);const ke=i.get(pe);if(pe.version!==ke.__version||we===!0){t.activeTexture(n.TEXTURE0+$);const Ne=Wt.getPrimaries(Wt.workingColorSpace),Te=P.colorSpace===Pi?null:Wt.getPrimaries(P.colorSpace),Ie=P.colorSpace===Pi||Ne===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const C=P.isCompressedTexture||P.image[0].isCompressedTexture,A=P.image[0]&&P.image[0].isDataTexture,B=[];for(let Ce=0;Ce<6;Ce++)!C&&!A?B[Ce]=M(P.image[Ce],!0,s.maxCubemapSize):B[Ce]=A?P.image[Ce].image:P.image[Ce],B[Ce]=V(P,B[Ce]);const J=B[0],ee=r.convert(P.format,P.colorSpace),xe=r.convert(P.type);let ve=T(P.internalFormat,ee,xe,P.normalized,P.colorSpace);const ue=P.isVideoTexture!==!0,Re=ke.__version===void 0||we===!0,Se=pe.dataReady;let Xe=E(P,J);gt(n.TEXTURE_CUBE_MAP,P);let je;if(P.isDepthTexture){if(ve=b(P.format===As,P.type),Re)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,J.width,J.height,0,ee,xe,null)}else if(C){ue&&Re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ve,J.width,J.height);for(let Ce=0;Ce<6;Ce++){je=B[Ce].mipmaps;for(let ft=0;ft<je.length;ft++){const kt=je[ft];P.format!==li?ee!==null?ue?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,0,0,kt.width,kt.height,ee,kt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,ve,kt.width,kt.height,0,kt.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,0,0,kt.width,kt.height,ee,xe,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,ve,kt.width,kt.height,0,ee,xe,kt.data)}}}else{if(je=P.mipmaps,ue&&Re){je.length>0&&Xe++;const Ce=Z(B[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ve,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(A){ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,B[Ce].width,B[Ce].height,ee,xe,B[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,B[Ce].width,B[Ce].height,0,ee,xe,B[Ce].data);for(let ft=0;ft<je.length;ft++){const St=je[ft].image[Ce].image;ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,0,0,St.width,St.height,ee,xe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,ve,St.width,St.height,0,ee,xe,St.data)}}else{ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ee,xe,B[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ve,ee,xe,B[Ce]);for(let ft=0;ft<je.length;ft++){const kt=je[ft];ue?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,0,0,ee,xe,kt.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,ve,ee,xe,kt.image[Ce])}}}R(P)&&P.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ke.__version=pe.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function Je(L,P,$,we,pe,ke){const Ne=r.convert($.format,$.colorSpace),Te=r.convert($.type),Ie=T($.internalFormat,Ne,Te,$.normalized,$.colorSpace),C=i.get(P),A=i.get($);if(A.__renderTarget=P,!C.__hasExternalTextures){const B=Math.max(1,P.width>>ke),J=Math.max(1,P.height>>ke);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,ke,Ie,B,J,P.depth,0,Ne,Te,null):t.texImage2D(pe,ke,Ie,B,J,0,Ne,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ke(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,pe,A.__webglTexture,0,yt(P)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,pe,A.__webglTexture,ke),t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(L,P,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),P.depthBuffer){const we=P.depthTexture,pe=we&&we.isDepthTexture?we.type:null,ke=b(P.stencilBuffer,pe),Ne=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ke(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(P),ke,P.width,P.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(P),ke,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ke,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,L)}else{const we=P.textures;for(let pe=0;pe<we.length;pe++){const ke=we[pe],Ne=r.convert(ke.format,ke.colorSpace),Te=r.convert(ke.type),Ie=T(ke.internalFormat,Ne,Te,ke.normalized,ke.colorSpace);Ke(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt(P),Ie,P.width,P.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt(P),Ie,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(L,P,$){const we=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=i.get(P.depthTexture);pe.__renderTarget=P;const ke=we?P.depthTexture.image[0]:P.depthTexture.image;(!pe.__webglTexture||ke.width!==P.width||ke.height!==P.height)&&(ke.width=P.width,ke.height=P.height,P.depthTexture.needsUpdate=!0),we?We(P.depthTexture,0):ze(P.depthTexture,0);const Ne=pe.__webglTexture,Te=yt(P),Ie=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,C=P.depthTexture.format===As?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Rs)Ke(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,C,Ie,Ne,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,C,Ie,Ne,0);else if(P.depthTexture.format===As)Ke(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,C,Ie,Ne,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,C,Ie,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(L){const P=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==L.depthTexture){const we=L.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),we){const pe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,we.removeEventListener("dispose",pe)};we.addEventListener("dispose",pe),P.__depthDisposeCallback=pe}P.__boundDepthTexture=we}if(L.depthTexture&&!P.__autoAllocateDepthBuffer)if($)for(let we=0;we<6;we++)Ae(P.__webglFramebuffer[we],L,we);else L.texture.mipmaps.length>0?Ae(P.__webglFramebuffer[0],L,0):Ae(P.__webglFramebuffer,L,0);else if($){P.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[we]),P.__webglDepthbuffer[we]===void 0)P.__webglDepthbuffer[we]=n.createRenderbuffer(),bt(P.__webglDepthbuffer[we],L,!1);else{const pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=P.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,ke),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ke)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),bt(P.__webglDepthbuffer,L,!1);else{const pe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ke),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,ke)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(L,P,$){const we=i.get(L);P!==void 0&&Je(we.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Ve(L)}function ct(L){const P=L.texture,$=i.get(L),we=i.get(P);L.addEventListener("dispose",z),k(L);const pe=L.textures,ke=L.isWebGLCubeRenderTarget===!0,Ne=pe.length>1;if(Ne||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=P.version,o.memory.textures++),ke){$.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(P.mipmaps.length>0){$.__webglFramebuffer[Te]=[];for(let Ie=0;Ie<P.mipmaps.length;Ie++)$.__webglFramebuffer[Te][Ie]=n.createFramebuffer()}else $.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(P.mipmaps.length>0){$.__webglFramebuffer=[];for(let Te=0;Te<P.mipmaps.length;Te++)$.__webglFramebuffer[Te]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let Te=0,Ie=pe.length;Te<Ie;Te++){const C=i.get(pe[Te]);C.__webglTexture===void 0&&(C.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Ke(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Te=0;Te<pe.length;Te++){const Ie=pe[Te];$.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Te]);const C=r.convert(Ie.format,Ie.colorSpace),A=r.convert(Ie.type),B=T(Ie.internalFormat,C,A,Ie.normalized,Ie.colorSpace,L.isXRRenderTarget===!0),J=yt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,B,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,$.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),bt($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ke){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),gt(n.TEXTURE_CUBE_MAP,P);for(let Te=0;Te<6;Te++)if(P.mipmaps.length>0)for(let Ie=0;Ie<P.mipmaps.length;Ie++)Je($.__webglFramebuffer[Te][Ie],L,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ie);else Je($.__webglFramebuffer[Te],L,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);R(P)?v(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let Te=0,Ie=pe.length;Te<Ie;Te++){const C=pe[Te],A=i.get(C);let B=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,A.__webglTexture),gt(B,C),Je($.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0+Te,B,0),R(C)&&v(B)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,we.__webglTexture),gt(Te,P),P.mipmaps.length>0)for(let Ie=0;Ie<P.mipmaps.length;Ie++)Je($.__webglFramebuffer[Ie],L,P,n.COLOR_ATTACHMENT0,Te,Ie);else Je($.__webglFramebuffer,L,P,n.COLOR_ATTACHMENT0,Te,0);R(P)?v(Te):P.mipmaps.length>0&&n.texParameteri(Te,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ve(L)}function ne(L){const P=L.textures;for(let $=0,we=P.length;$<we;$++){const pe=P[$];if(R(pe)&&pe.mipmapsAutoUpdate===!0){const ke=y(L),Ne=i.get(pe).__webglTexture;t.bindTexture(ke,Ne),v(ke),t.unbindTexture()}}}const Lt=[];function pt(L){if(L.samples>0){if(Ke(L)===!1){const P=L.textures,$=L.width,we=L.height;let pe=n.COLOR_BUFFER_BIT;const ke=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(L),Te=P.length>1;if(Te)for(let C=0;C<P.length;C++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+C,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+C,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let C=0;C<P.length;C++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[C]);const A=i.get(P[C]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,$,we,0,0,$,we,pe,n.NEAREST),c===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+C),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Lt.push(ke),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let C=0;C<P.length;C++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+C,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[C]);const A=i.get(P[C]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+C,n.TEXTURE_2D,A,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const P=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function yt(L){return Math.min(s.maxSamples,L.samples)}function Ke(L){const P=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Tt(L){const P=o.render.frame;f.get(L)!==P&&(f.set(L,P),L.update())}function V(L,P){const $=L.colorSpace,we=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==ka&&$!==Pi&&(Wt.getTransfer($)===tn?(we!==li||pe!==Zn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",$)),P}function Z(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(a.width=L.naturalWidth||L.width,a.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(a.width=L.displayWidth,a.height=L.displayHeight):(a.width=L.width,a.height=L.height),a}this.allocateTextureUnit=Ue,this.resetTextureUnits=ye,this.getTextureUnits=de,this.setTextureUnits=Pe,this.setTexture2D=ze,this.setTexture2DArray=Be,this.setTexture3D=Ye,this.setTextureCube=We,this.rebindTextures=lt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Ke,this.dispose=H}function Av(n,e){function t(i,s=Pi){let r;const o=Wt.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rd)return n.BYTE;if(i===Cd)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===Id)return n.RGB;if(i===li)return n.RGBA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===As)return n.DEPTH_STENCIL;if(i===tu)return n.RED;if(i===Ba)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===nu)return n.RG_INTEGER;if(i===iu)return n.RGBA_INTEGER;if(i===ma||i===ga||i===xa||i===va)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc||i===rc||i===oc||i===Ra||i===ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rc)return r.COMPRESSED_R11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ra)return r.COMPRESSED_RG11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lc||i===cc||i===uc||i===fc||i===dc||i===hc||i===pc||i===mc||i===gc||i===xc||i===vc||i===_c||i===yc||i===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===wc||i===Sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mc)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Tc||i===Ca||i===Ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`;class Pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new qd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Cs({vertexShader:Rv,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kv extends js{constructor(e,t){super();const i=this;let s=null,r=1,o=null,l="local-floor",c=1,a=null,f=null,h=null,d=null,p=null,u=null;const _=typeof XRWebGLBinding<"u",g=new Pv,m={},M=t.getContextAttributes();let R=null,v=null;const y=[],T=[],b=new at;let E=null,k=null;const I=new si;I.viewport=new ln;const D=new si;D.viewport=new ln;const z=[I,D],X=new V0;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ze=y[se];return ze===void 0&&(ze=new ol,y[se]=ze),ze.getTargetRaySpace()},this.getControllerGrip=function(se){let ze=y[se];return ze===void 0&&(ze=new ol,y[se]=ze),ze.getGripSpace()},this.getHand=function(se){let ze=y[se];return ze===void 0&&(ze=new ol,y[se]=ze),ze.getHandSpace()};function te(se){const ze=T.indexOf(se.inputSource);if(ze===-1)return;const Be=y[ze];Be!==void 0&&(Be.update(se.inputSource,se.frame,a||o),Be.dispatchEvent({type:se.type,data:se.inputSource}))}function j(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",_e);for(let se=0;se<y.length;se++){const ze=T[se];ze!==null&&(T[se]=null,y[se].disconnect(ze))}N=null,H=null,g.reset();for(const se in m)delete m[se];if(e.setRenderTarget(R),p=null,d=null,h=null,s=null,v=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),k!==null){const se=k.camera;se.fov=k.fov,se.zoom=k.zoom,se.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){l=se,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||o},this.setReferenceSpace=function(se){a=se},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",j),s.addEventListener("inputsourceschange",_e),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,Ye=null,We=null;M.depth&&(We=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=M.stencil?As:Rs,Ye=M.stencil?Cr:Ni);const Ze={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new jn(d.textureWidth,d.textureHeight,{format:li,type:Zn,depthTexture:new kr(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new jn(p.framebufferWidth,p.framebufferHeight,{format:li,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),a=null,o=await s.requestReferenceSpace(l),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function _e(se){for(let ze=0;ze<se.removed.length;ze++){const Be=se.removed[ze],Ye=T.indexOf(Be);Ye>=0&&(T[Ye]=null,y[Ye].disconnect(Be))}for(let ze=0;ze<se.added.length;ze++){const Be=se.added[ze];let Ye=T.indexOf(Be);if(Ye===-1){for(let Ze=0;Ze<y.length;Ze++)if(Ze>=T.length){T.push(Be),Ye=Ze;break}else if(T[Ze]===null){T[Ze]=Be,Ye=Ze;break}if(Ye===-1)break}const We=y[Ye];We&&We.connect(Be)}}function oe(se,ze){ze===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ze.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ze=se.near,Be=se.far;g.texture!==null&&(g.depthNear>0&&(ze=g.depthNear),g.depthFar>0&&(Be=g.depthFar)),X.near=D.near=I.near=ze,X.far=D.far=I.far=Be,(N!==X.near||H!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,H=X.far),X.layers.mask=se.layers.mask|6,I.layers.mask=X.layers.mask&-5,D.layers.mask=X.layers.mask&-3;const Ye=se.parent,We=X.cameras;oe(X,Ye);for(let Ze=0;Ze<We.length;Ze++)oe(We[Ze],Ye);X.projectionMatrix.copy(I.projectionMatrix),X.projectionMatrixInverse.copy(I.projectionMatrixInverse),k===null&&se.isPerspectiveCamera&&(k={camera:se,fov:se.fov,zoom:se.zoom}),ye(se,X,Ye)};function ye(se,ze,Be){Be===null?se.matrix.copy(ze.matrixWorld):(se.matrix.copy(Be.matrixWorld),se.matrix.invert(),se.matrix.multiply(ze.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ze.projectionMatrix),se.projectionMatrixInverse.copy(ze.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Da*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(se){c=se,d!==null&&(d.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(se){return m[se]};let de=null;function Pe(se,ze){if(f=ze.getViewerPose(a||o),u=ze,f!==null){const Be=f.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ye=!1;Be.length!==X.cameras.length&&(X.cameras.length=0,Ye=!0);for(let Qe=0;Qe<Be.length;Qe++){const gt=Be[Qe];let xt=null;if(p!==null)xt=p.getViewport(gt);else{const qe=h.getViewSubImage(d,gt);xt=qe.viewport,Qe===0&&(e.setRenderTargetTextures(v,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(v))}let Fe=z[Qe];Fe===void 0&&(Fe=new si,Fe.layers.enable(Qe),Fe.viewport=new ln,z[Qe]=Fe),Fe.matrix.fromArray(gt.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(gt.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(xt.x,xt.y,xt.width,xt.height),Qe===0&&(X.matrix.copy(Fe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ye===!0&&X.cameras.push(Fe)}const We=s.enabledFeatures;if(We&&We.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Qe=h.getDepthInformation(Be[0]);Qe&&Qe.isValid&&Qe.texture&&g.init(Qe,s.renderState)}if(We&&We.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Qe=0;Qe<Be.length;Qe++){const gt=Be[Qe].camera;if(gt){let xt=m[gt];xt||(xt=new qd,m[gt]=xt);const Fe=h.getCameraImage(gt);xt.sourceTexture=Fe}}}}for(let Be=0;Be<y.length;Be++){const Ye=T[Be],We=y[Be];Ye!==null&&We!==void 0&&We.update(Ye,ze,a||o)}de&&de(se,ze),ze.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ze}),u=null}const Ue=new ch;Ue.setAnimationLoop(Pe),this.setAnimationLoop=function(se){de=se},this.dispose=function(){}}}const Lv=new Xt,_h=new Ft;_h.set(-1,0,0,0,1,0,0,0,1);function Iv(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ih(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,R,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,M,R):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=e.get(m),R=M.envMap,v=M.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_h),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dv(n,e,t,i){let s={},r={};function o(M,R){const v=R.program;i.uniformBlockBinding(M,v,s[M.id])}function l(M,R){let v=s[M.id];v===void 0&&(u(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",g));const y=R.program;i.updateUBOMapping(M,y);const T=e.render.frame;r[M.id]!==T&&(a(M),r[M.id]=T)}function c(M){const R=n.createBuffer(),v=M.__size,y=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,v,y),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function a(M){const R=s[M.id],v=M.uniforms,y=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let T=0,b=v.length;T<b;T++){const E=v[T];if(Array.isArray(E))for(let k=0,I=E.length;k<I;k++)f(E[k],T,k,y);else f(E,T,0,y)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,R,v,y){if(d(M,R,v,y)===!0){const T=M.__offset,b=M.value;if(Array.isArray(b)){let E=0;for(let k=0;k<b.length;k++){const I=b[k],D=_(I,!0);h(I,M.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function h(M,R,v){typeof M=="number"||typeof M=="boolean"?R[v]=M:M.isMatrix3?(R[v]=M.elements[0],R[v+1]=M.elements[1],R[v+2]=M.elements[2],R[v+3]=0,R[v+4]=M.elements[3],R[v+5]=M.elements[4],R[v+6]=M.elements[5],R[v+7]=0,R[v+8]=M.elements[6],R[v+9]=M.elements[7],R[v+10]=M.elements[8],R[v+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-v),v):M.toArray(R,v)}function d(M,R,v,y){const T=M.value,b=R+"_"+v;if(Array.isArray(T)){y[b]===void 0&&(y[b]=[]);const E=y[b];let k=!1;for(let I=0;I<T.length;I++)p(T[I],E,I)===!0&&(k=!0);return k}return p(T,y,b)}function p(M,R,v){if(R[v]===void 0)return typeof M=="number"||typeof M=="boolean"?R[v]=M:ArrayBuffer.isView(M)?R[v]=M.slice():R[v]=M.clone(),!0;{const y=R[v];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return R[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function u(M){const R=M.uniforms;let v=0;const y=16;for(let b=0,E=R.length;b<E;b++){const k=Array.isArray(R[b])?R[b]:[R[b]];for(let I=0,D=k.length;I<D;I++){const z=k[I],X=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(R[b])||Array.isArray(z.value);let H=v;for(let j=0,_e=X.length;j<_e;j++){const oe=X[j],ye=_(oe,N),de=v%y,Pe=de%ye.boundary,Ue=de+Pe;v+=Pe,Ue!==0&&y-Ue<ye.storage&&(v+=y-Ue),j===0&&(H=v),v+=ye.storage}const te=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new te((v-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}const T=v%y;return T>0&&(v+=y-T),M.__size=v,M.__cache={},this}function _(M,R){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){const R=M.target;R.removeEventListener("dispose",g),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:l,dispose:m}}const zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function Nv(){return Bi===null&&(Bi=new Tr(zv,16,16,Ks,Ui),Bi.name="DFG_LUT",Bi.minFilter=$n,Bi.magFilter=$n,Bi.wrapS=us,Bi.wrapT=us,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class Uv{constructor(e={}){const{canvas:t=mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Zn}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const _=p,g=new Set([iu,nu,Ba]),m=new Set([Zn,Ni,yo,Cr,Qc,eu]),M=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let y=null,T=null;const b=[],E=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let D=!1,z=null,X=null,N=null,H=null;this._outputColorSpace=In;let te=0,j=0,_e=null,oe=-1,ye=null;const de=new ln,Pe=new ln;let Ue=null;const se=new Pt(0);let ze=0,Be=t.width,Ye=t.height,We=1,Ze=null,mt=null;const Qe=new ln(0,0,Be,Ye),gt=new ln(0,0,Be,Ye);let xt=!1;const Fe=new Pr,qe=new Ha;let et=!1,nt=!1;const Je=new Xt,bt=new ie,Ae=new ln,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function ct(){return _e===null?We:1}let ne=i;function Lt(F,ce){return t.getContext(F,ce)}let pt,yt,Ke,Tt,V,Z,L,P,$,we,pe,ke,Ne,Te,Ie,C,A,B,J,ee,xe,ve,ue;try{const F={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jc}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),ne===null){const ce="webgl2";if(ne=Lt(ce,F),ne===null)throw Lt(ce)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(F){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Yt("WebGLRenderer: "+F.message),F}function Re(){pt=new Bx(ne),pt.init(),xe=new Av(ne,pt),yt=new Cx(ne,pt,e,xe),Ke=new Ev(ne,pt),yt.reversedDepthBuffer&&d&&Ke.buffers.depth.setReversed(!0),X=ne.createFramebuffer(),N=ne.createFramebuffer(),H=ne.createFramebuffer(),Tt=new Vx(ne),V=new fv,Z=new Tv(ne,pt,Ke,V,yt,xe,Tt),L=new Ox(I),P=new X0(ne),ve=new Ax(ne,P),$=new Hx(ne,P,Tt,ve),we=new Xx(ne,$,P,ve,Tt),B=new Wx(ne,yt,Z),Ie=new Px(V),pe=new uv(I,L,pt,yt,ve,Ie),ke=new Iv(I,V),Ne=new hv,Te=new _v(pt),A=new Tx(I,L,Ke,we,u,c),C=new Sv(I,we,yt),ue=new Dv(ne,Tt,yt,Ke),J=new Rx(ne,pt,Tt),ee=new Gx(ne,pt,Tt),Tt.programs=pe.programs,I.capabilities=yt,I.extensions=pt,I.properties=V,I.renderLists=Ne,I.shadowMap=C,I.state=Ke,I.info=Tt}_!==Zn&&(k=new $x(_,t.width,t.height,l,s,r));const Se=new kv(I,ne);this.xr=Se,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){const F=pt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=pt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return We},this.setPixelRatio=function(F){F!==void 0&&(We=F,this.setSize(Be,Ye,!1))},this.getSize=function(F){return F.set(Be,Ye)},this.setSize=function(F,ce,De=!0){if(Se.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=F,Ye=ce,t.width=Math.floor(F*We),t.height=Math.floor(ce*We),De===!0&&(t.style.width=F+"px",t.style.height=ce+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,F,ce)},this.getDrawingBufferSize=function(F){return F.set(Be*We,Ye*We).floor()},this.setDrawingBufferSize=function(F,ce,De){Be=F,Ye=ce,We=De,t.width=Math.floor(F*De),t.height=Math.floor(ce*De),this.setViewport(0,0,F,ce)},this.setEffects=function(F){if(_===Zn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let ce=0;ce<F.length;ce++)if(F[ce].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(de)},this.getViewport=function(F){return F.copy(Qe)},this.setViewport=function(F,ce,De,be){F.isVector4?Qe.set(F.x,F.y,F.z,F.w):Qe.set(F,ce,De,be),Ke.viewport(de.copy(Qe).multiplyScalar(ct()).round())},this.getScissor=function(F){return F.copy(gt)},this.setScissor=function(F,ce,De,be){F.isVector4?gt.set(F.x,F.y,F.z,F.w):gt.set(F,ce,De,be),Ke.scissor(Pe.copy(gt).multiplyScalar(ct()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(F){Ke.setScissorTest(xt=F)},this.setOpaqueSort=function(F){Ze=F},this.setTransparentSort=function(F){mt=F},this.getClearColor=function(F){return F.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(F=!0,ce=!0,De=!0){let be=0;if(F){let Ee=!1;if(_e!==null){const rt=_e.texture.format;Ee=g.has(rt)}if(Ee){const rt=_e.texture.type,x=m.has(rt),w=A.getClearColor(),U=A.getClearAlpha(),O=w.r,Y=w.g,ge=w.b;x?(M[0]=O,M[1]=Y,M[2]=ge,M[3]=U,ne.clearBufferuiv(ne.COLOR,0,M)):(R[0]=O,R[1]=Y,R[2]=ge,R[3]=U,ne.clearBufferiv(ne.COLOR,0,R))}else be|=ne.COLOR_BUFFER_BIT}ce&&(be|=ne.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),De&&(be|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),be!==0&&ne.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),z=F},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),A.dispose(),Ne.dispose(),Te.dispose(),Z.dispose(),V.dispose(),L.dispose(),we.dispose(),$.dispose(),ve.dispose(),ue.dispose(),pe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",ut),Se.removeEventListener("sessionend",en),Mt.stop()};function Xe(F){F.preventDefault(),Mu("WebGLRenderer: Context Lost."),D=!0}function je(){Mu("WebGLRenderer: Context Restored."),D=!1;const F=Tt.autoReset,ce=C.enabled,De=C.autoUpdate,be=C.needsUpdate,Ee=C.type;Re(),Tt.autoReset=F,C.enabled=ce,C.autoUpdate=De,C.needsUpdate=be,C.type=Ee}function Ce(F){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ft(F){const ce=F.target;ce.removeEventListener("dispose",ft),kt(ce)}function kt(F){St(F),V.remove(F)}function St(F){const ce=V.get(F).programs;ce!==void 0&&(ce.forEach(function(De){pe.releaseProgram(De)}),F.isShaderMaterial&&pe.releaseShaderCache(F))}this.renderBufferDirect=function(F,ce,De,be,Ee,rt){ce===null&&(ce=Ve);const x=Ee.isMesh&&Ee.matrixWorld.determinantAffine()<0,w=Ls(F,ce,De,be,Ee);Ke.setMaterial(be,x);let U=De.index,O=1;if(be.wireframe===!0){if(U=$.getWireframeAttribute(De),U===void 0)return;O=2}const Y=De.drawRange,ge=De.attributes.position;let K=Y.start*O,G=(Y.start+Y.count)*O;rt!==null&&(K=Math.max(K,rt.start*O),G=Math.min(G,(rt.start+rt.count)*O)),U!==null?(K=Math.max(K,0),G=Math.min(G,U.count)):ge!=null&&(K=Math.max(K,0),G=Math.min(G,ge.count));const Me=G-K;if(Me<0||Me===1/0)return;ve.setup(Ee,be,w,De,U);let re,$e=J;if(U!==null&&(re=P.get(U),$e=ee,$e.setIndex(re)),Ee.isMesh)be.wireframe===!0?(Ke.setLineWidth(be.wireframeLinewidth*ct()),$e.setMode(ne.LINES)):$e.setMode(ne.TRIANGLES);else if(Ee.isLine){let tt=be.linewidth;tt===void 0&&(tt=1),Ke.setLineWidth(tt*ct()),Ee.isLineSegments?$e.setMode(ne.LINES):Ee.isLineLoop?$e.setMode(ne.LINE_LOOP):$e.setMode(ne.LINE_STRIP)}else Ee.isPoints?$e.setMode(ne.POINTS):Ee.isSprite&&$e.setMode(ne.TRIANGLES);if(Ee.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))$e.renderMultiDraw(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount);else{const tt=Ee._multiDrawStarts,Oe=Ee._multiDrawCounts,_t=Ee._multiDrawCount,it=U?P.get(U).bytesPerElement:1,Ot=V.get(be).currentProgram.getUniforms();for(let Ht=0;Ht<_t;Ht++)Ot.setValue(ne,"_gl_DrawID",Ht),$e.render(tt[Ht]/it,Oe[Ht])}else if(Ee.isInstancedMesh)$e.renderInstances(K,Me,Ee.count);else if(De.isInstancedBufferGeometry){const tt=De._maxInstanceCount!==void 0?De._maxInstanceCount:1/0,Oe=Math.min(De.instanceCount,tt);$e.renderInstances(K,Me,Oe)}else $e.render(K,Me)};function Zt(F,ce,De,be){z!==null&&F.isNodeMaterial&&z.setObject(be,F),et===!0&&Ie.setState(F,De,!1),F.transparent===!0&&F.side===ls&&F.forceSinglePass===!1?(F.side=Yn,F.needsUpdate=!0,Tn(F,ce,be),F.side=Ys,F.needsUpdate=!0,Tn(F,ce,be),F.side=ls):Tn(F,ce,be)}this.compile=function(F,ce,De=null){De===null&&(De=F),z!==null&&z.renderStart(F,ce,De),T=Te.get(De),T.init(ce),E.push(T),De.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(ce.layers)&&(T.pushLight(Ee),Ee.castShadow&&T.pushShadow(Ee))}),F!==De&&F.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(ce.layers)&&(T.pushLight(Ee),Ee.castShadow&&T.pushShadow(Ee))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),nt=this.localClippingEnabled,et=Ie.init(this.clippingPlanes,nt),et===!0&&Ie.setGlobalState(this.clippingPlanes,ce),z!==null&&C.render(T.state.shadowsArray,De,ce);const be=new Set;return F.traverse(function(Ee){if(!(Ee.isMesh||Ee.isPoints||Ee.isLine||Ee.isSprite))return;const rt=Ee.material;if(rt)if(Array.isArray(rt))for(let x=0;x<rt.length;x++){const w=rt[x];Zt(w,De,ce,Ee),be.add(w)}else Zt(rt,De,ce,Ee),be.add(rt)}),T=E.pop(),z!==null&&z.renderEnd(),be},this.compileAsync=function(F,ce,De=null){const be=this.compile(F,ce,De);return new Promise(Ee=>{function rt(){if(be.forEach(function(x){const U=V.get(x).currentProgram;(U===void 0||U.isReady())&&be.delete(x)}),be.size===0){Ee(F);return}setTimeout(rt,10)}pt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let vt=null;function nn(F){vt&&vt(F)}function ut(){Mt.stop()}function en(){Mt.start()}const Mt=new ch;Mt.setAnimationLoop(nn),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(F){vt=F,Se.setAnimationLoop(F),F===null?Mt.stop():Mt.start()},Se.addEventListener("sessionstart",ut),Se.addEventListener("sessionend",en),this.render=function(F,ce){if(ce!==void 0&&ce.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(F,ce);const De=Se.enabled===!0&&Se.isPresenting===!0,be=k!==null&&(_e===null||De)&&k.begin(I,_e);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(ce),ce=Se.getCamera()),F.isScene===!0&&F.onBeforeRender(I,F,ce,_e),T=Te.get(F,E.length),T.init(ce),T.state.textureUnits=Z.getTextureUnits(),E.push(T),Je.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),ce.isArrayCamera?qe.setFromArrayCamera(ce):Fe.setFromProjectionMatrix(Je,Ii,ce.reversedDepth),nt=this.localClippingEnabled,et=Ie.init(this.clippingPlanes,nt),y=Ne.get(F,b.length),y.init(),b.push(y),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const x=I.xr.getDepthSensingMesh();x!==null&&At(x,ce,-1/0,I.sortObjects)}At(F,ce,0,I.sortObjects),y.finish(),z!==null&&z.updateLights(T.state.lightsArray),I.sortObjects===!0&&y.sort(Ze,mt),lt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,lt&&A.addToRenderList(y,F),this.info.autoReset===!0&&this.info.reset(),et===!0&&Ie.beginShadows();const Ee=T.state.shadowsArray;if(C.render(Ee,F,ce),et===!0&&Ie.endShadows(),(be&&k.hasRenderPass())===!1){const x=y.opaque,w=y.transmissive;if(T.setupLights(),ce.isArrayCamera){const U=ce.cameras;if(w.length>0)for(let O=0,Y=U.length;O<Y;O++){const ge=U[O];Qt(x,w,F,ge)}lt&&A.render(F);for(let O=0,Y=U.length;O<Y;O++){const ge=U[O];jt(y,F,ge,ge.viewport)}}else w.length>0&&Qt(x,w,F,ce),lt&&A.render(F),jt(y,F,ce)}_e!==null&&j===0&&(Z.updateMultisampleRenderTarget(_e),Z.updateRenderTargetMipmap(_e)),be&&k.end(I),F.isScene===!0&&F.onAfterRender(I,F,ce),ve.resetDefaultState(),oe=-1,ye=null,E.pop(),E.length>0?(T=E[E.length-1],Z.setTextureUnits(T.state.textureUnits),et===!0&&Ie.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?y=b[b.length-1]:y=null,z!==null&&z.renderEnd()};function At(F,ce,De,be){if(F.visible===!1)return;if(F.layers.test(ce.layers)){if(F.isGroup)De=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ce);else if(F.isLight)T.pushLight(F),F.castShadow&&T.pushShadow(F);else if(F.isSprite){const x=ce.isArrayCamera?qe:Fe;if(!F.frustumCulled||F.intersectsFrustum(x)){be&&Ae.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Je);const w=we.update(F),U=F.material;U.visible&&y.push(F,w,U,De,Ae.z,null,ce)}}else if(F.isMesh||F.isLine||F.isPoints){const x=ce.isArrayCamera?qe:Fe;if(!F.frustumCulled||F.intersectsFrustum(x)){const w=we.update(F),U=F.material;if(be&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),Ae.copy(F.boundingSphere.center)):(w.boundingSphere===null&&w.computeBoundingSphere(),Ae.copy(w.boundingSphere.center)),Ae.applyMatrix4(F.matrixWorld).applyMatrix4(Je)),Array.isArray(U)){const O=w.groups;for(let Y=0,ge=O.length;Y<ge;Y++){const K=O[Y],G=U[K.materialIndex];G&&G.visible&&y.push(F,w,G,De,Ae.z,K,ce)}}else U.visible&&y.push(F,w,U,De,Ae.z,null,ce)}}}const rt=F.children;for(let x=0,w=rt.length;x<w;x++)At(rt[x],ce,De,be)}function jt(F,ce,De,be){const{opaque:Ee,transmissive:rt,transparent:x}=F;T.setupLightsView(De),et===!0&&Ie.setGlobalState(I.clippingPlanes,De),be&&Ke.viewport(de.copy(be)),Ee.length>0&&bn(Ee,ce,De),rt.length>0&&bn(rt,ce,De),x.length>0&&bn(x,ce,De),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Qt(F,ce,De,be){if((De.isScene===!0?De.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[be.id]===void 0){const K=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[be.id]=new jn(1,1,{generateMipmaps:!0,type:K?Ui:Zn,minFilter:fs,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}const rt=T.state.transmissionRenderTarget[be.id],x=be.viewport||de;rt.setSize(x.z*I.transmissionResolutionScale,x.w*I.transmissionResolutionScale);const w=I.getRenderTarget(),U=I.getActiveCubeFace(),O=I.getActiveMipmapLevel();I.setRenderTarget(rt),I.getClearColor(se),ze=I.getClearAlpha(),ze<1&&I.setClearColor(16777215,.5),I.clear(),lt&&A.render(De);const Y=I.toneMapping;I.toneMapping=Zi;const ge=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),T.setupLightsView(be),et===!0&&Ie.setGlobalState(I.clippingPlanes,be),bn(F,De,be),Z.updateMultisampleRenderTarget(rt),Z.updateRenderTargetMipmap(rt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let K=!1;for(let G=0,Me=ce.length;G<Me;G++){const re=ce[G],{object:$e,geometry:tt,material:Oe,group:_t}=re;if(Oe.side===ls&&$e.layers.test(be.layers)){const it=Oe.side;Oe.side=Yn,Oe.needsUpdate=!0,ci($e,De,be,tt,Oe,_t),Oe.side=it,Oe.needsUpdate=!0,K=!0}}K===!0&&(Z.updateMultisampleRenderTarget(rt),Z.updateRenderTargetMipmap(rt))}I.setRenderTarget(w,U,O),I.setClearColor(se,ze),ge!==void 0&&(be.viewport=ge),I.toneMapping=Y}function bn(F,ce,De){const be=ce.isScene===!0?ce.overrideMaterial:null;for(let Ee=0,rt=F.length;Ee<rt;Ee++){const x=F[Ee],{object:w,geometry:U,group:O}=x;let Y=x.material;Y.allowOverride===!0&&be!==null&&(Y=be),w.layers.test(De.layers)&&ci(w,ce,De,U,Y,O)}}function ci(F,ce,De,be,Ee,rt){z!==null&&Ee.isNodeMaterial&&z.setObject(F,Ee),F.onBeforeRender(I,ce,De,be,Ee,rt),F.modelViewMatrix.multiplyMatrices(De.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Ee.onBeforeRender(I,ce,De,be,F,rt),Ee.transparent===!0&&Ee.side===ls&&Ee.forceSinglePass===!1?(Ee.side=Yn,Ee.needsUpdate=!0,I.renderBufferDirect(De,ce,be,Ee,F,rt),Ee.side=Ys,Ee.needsUpdate=!0,I.renderBufferDirect(De,ce,be,Ee,F,rt),Ee.side=ls):I.renderBufferDirect(De,ce,be,Ee,F,rt),F.onAfterRender(I,ce,De,be,Ee,rt)}function gs(F){let ce=0;for(const De of F)De.texture!==null&&ce++;return ce}function Tn(F,ce,De){ce.isScene!==!0&&(ce=Ve);const be=V.get(F),Ee=T.state.lights,rt=T.state.shadowsArray,x=Ee.state.version,w=pe.getParameters(F,Ee.state,rt,ce,De,T.state.lightProbeGridArray),U=pe.getProgramCacheKey(w);let O=be.programs;be.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?ce.environment:null,be.fog=ce.fog;const Y=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;be.envMap=L.get(F.envMap||be.environment,Y),be.envMapRotation=be.environment!==null&&F.envMap===null?ce.environmentRotation:F.envMapRotation,O===void 0&&(F.addEventListener("dispose",ft),O=new Map,be.programs=O,be.programVariants=new Map);let ge=O.get(U);if(ge!==void 0){if(be.currentProgram===ge&&be.lightsStateVersion===x)return ks(F,w),ge}else w.uniforms=pe.getUniforms(F),z!==null&&F.isNodeMaterial&&z.build(F,De,w),F.onBeforeCompile(w,I),ge=pe.acquireProgram(w,U),O.set(U,ge),be.uniforms=w.uniforms;const K=be.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(K.clippingPlanes=Ie.uniform),ks(F,w),be.needsLights=Qn(F),be.lightsStateVersion=x,be.needsLights&&(K.ambientLightColor.value=Ee.state.ambient,K.lightProbe.value=Ee.state.probe,K.sunLights.value=Ee.state.sun,K.sunLightShadows.value=Ee.state.sunShadow,K.directionalLights.value=Ee.state.directional,K.directionalLightShadows.value=Ee.state.directionalShadow,K.spotLights.value=Ee.state.spot,K.spotLightShadows.value=Ee.state.spotShadow,K.rectAreaLights.value=Ee.state.rectArea,K.ltc_1.value=Ee.state.rectAreaLTC1,K.ltc_2.value=Ee.state.rectAreaLTC2,K.pointLights.value=Ee.state.point,K.pointLightShadows.value=Ee.state.pointShadow,K.hemisphereLights.value=Ee.state.hemi,K.sunShadowMatrix.value=Ee.state.sunShadowMatrix,K.sunShadowCascade.value=Ee.state.sunShadowCascade,K.directionalShadowMatrix.value=Ee.state.directionalShadowMatrix,K.spotLightMatrix.value=Ee.state.spotLightMatrix,K.spotLightMap.value=Ee.state.spotLightMap,K.pointShadowMatrix.value=Ee.state.pointShadowMatrix),be.numLightProbeGrids=gs(T.state.lightProbeGridArray),be.currentProgram=ge,be.uniformsList=null,ge}function Ps(F,ce,De,be,Ee){const rt=V.get(F),x=rt.currentProgram.id+","+be+","+Ee;let w=rt.programVariants.get(x);return w===void 0?(w=Tn(F,ce,De),rt.programVariants.set(x,w)):(rt.currentProgram=w,rt.uniformsList=null,rt.outputColorSpace=be,rt.toneMapping=Ee),w}function xi(F){if(F.uniformsList===null){const ce=F.currentProgram.getUniforms();F.uniformsList=ya.seqWithValue(ce.seq,F.uniforms)}return F.uniformsList}function ks(F,ce){const De=V.get(F);De.outputColorSpace=ce.outputColorSpace,De.batching=ce.batching,De.batchingColor=ce.batchingColor,De.instancing=ce.instancing,De.instancingColor=ce.instancingColor,De.instancingMorph=ce.instancingMorph,De.skinning=ce.skinning,De.morphTargets=ce.morphTargets,De.morphNormals=ce.morphNormals,De.morphColors=ce.morphColors,De.morphTargetsCount=ce.morphTargetsCount,De.numClippingPlanes=ce.numClippingPlanes,De.numIntersection=ce.numClipIntersection,De.vertexAlphas=ce.vertexAlphas,De.vertexTangents=ce.vertexTangents,De.toneMapping=ce.toneMapping}function Ls(F,ce,De,be,Ee){ce.isScene!==!0&&(ce=Ve),Z.resetTextureUnits();const rt=ce.fog,x=be.isMeshStandardMaterial||be.isMeshLambertMaterial||be.isMeshPhongMaterial?ce.environment:null,w=_e===null?I.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Wt.workingColorSpace,U=be.isMeshStandardMaterial||be.isMeshLambertMaterial&&!be.envMap||be.isMeshPhongMaterial&&!be.envMap,O=L.get(be.envMap||x,U),Y=be.vertexColors===!0&&!!De.attributes.color&&De.attributes.color.itemSize===4,ge=!!De.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),K=!!De.morphAttributes.position,G=!!De.morphAttributes.normal,Me=!!De.morphAttributes.color;let re=Zi;be.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(re=I.toneMapping);const $e=De.morphAttributes.position||De.morphAttributes.normal||De.morphAttributes.color,tt=$e!==void 0?$e.length:0,Oe=V.get(be),_t=T.state.lights;if(et===!0&&(nt===!0||F!==ye)){const Q=F===ye&&be.id===oe;Ie.setState(be,F,Q)}let it=!1,Ot=!1;be.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==_t.state.version||Ee.isBatchedMesh&&Oe.batching===!1||!Ee.isBatchedMesh&&Oe.batching===!0||Ee.isBatchedMesh&&Oe.batchingColor===!0&&Ee._colorsTexture===null||Ee.isBatchedMesh&&Oe.batchingColor===!1&&Ee._colorsTexture!==null||Ee.isInstancedMesh&&Oe.instancing===!1||!Ee.isInstancedMesh&&Oe.instancing===!0||Ee.isSkinnedMesh&&Oe.skinning===!1||!Ee.isSkinnedMesh&&Oe.skinning===!0||Ee.isInstancedMesh&&Oe.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Oe.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Oe.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Oe.instancingMorph===!1&&Ee.morphTexture!==null||Oe.envMap!==O||be.fog===!0&&Oe.fog!==rt||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Ie.numPlanes||Oe.numIntersection!==Ie.numIntersection)||Oe.vertexAlphas!==Y||Oe.vertexTangents!==ge||Oe.morphTargets!==K||Oe.morphNormals!==G||Oe.morphColors!==Me||Oe.morphTargetsCount!==tt||Oe.numLightProbeGrids!==gs(T.state.lightProbeGridArray)?it=!0:(Oe.outputColorSpace!==w||Oe.toneMapping!==re)&&(Ot=!0):(it=!0,Oe.__version=be.version);let Ht=Oe.currentProgram;(it===!0||Ot===!0)&&(Ht=Ot===!0?Ps(be,ce,Ee,w,re):Tn(be,ce,Ee),z&&be.isNodeMaterial&&z.onUpdateProgram(be,Ht,Oe));let kn=!1,S=!1,W=!1;const q=Ht.getUniforms(),le=Oe.uniforms;if(Ke.useProgram(Ht.program)&&(kn=!0,S=!0,W=!0),be.id!==oe&&(oe=be.id,S=!0),kn||ye!==F){Ke.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),q.setValue(ne,"projectionMatrix",F.projectionMatrix),q.setValue(ne,"viewMatrix",F.matrixWorldInverse);const me=q.map.cameraPosition;me!==void 0&&me.setValue(ne,bt.setFromMatrixPosition(F.matrixWorld)),yt.logarithmicDepthBuffer&&q.setValue(ne,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&q.setValue(ne,"isOrthographic",F.isOrthographicCamera===!0),ye!==F&&(ye=F,S=!0,W=!0)}if(Oe.needsLights&&(_t.state.sunShadowMap.length>0&&q.setValue(ne,"sunShadowMap",_t.state.sunShadowMap,Z),_t.state.directionalShadowMap.length>0&&q.setValue(ne,"directionalShadowMap",_t.state.directionalShadowMap,Z),_t.state.spotShadowMap.length>0&&q.setValue(ne,"spotShadowMap",_t.state.spotShadowMap,Z),_t.state.pointShadowMap.length>0&&q.setValue(ne,"pointShadowMap",_t.state.pointShadowMap,Z)),Ee.isSkinnedMesh){q.setOptional(ne,Ee,"bindMatrix"),q.setOptional(ne,Ee,"bindMatrixInverse");const Q=Ee.skeleton;Q&&(Q.boneTexture===null&&Q.computeBoneTexture(),q.setValue(ne,"boneTexture",Q.boneTexture,Z))}Ee.isBatchedMesh&&(q.setOptional(ne,Ee,"batchingTexture"),q.setValue(ne,"batchingTexture",Ee._matricesTexture,Z),q.setOptional(ne,Ee,"batchingIdTexture"),q.setValue(ne,"batchingIdTexture",Ee._indirectTexture,Z),q.setOptional(ne,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&q.setValue(ne,"batchingColorTexture",Ee._colorsTexture,Z));const fe=De.morphAttributes;if((fe.position!==void 0||fe.normal!==void 0||fe.color!==void 0)&&B.update(Ee,De,Ht),(S||Oe.receiveShadow!==Ee.receiveShadow)&&(Oe.receiveShadow=Ee.receiveShadow,q.setValue(ne,"receiveShadow",Ee.receiveShadow)),(be.isMeshStandardMaterial||be.isMeshLambertMaterial||be.isMeshPhongMaterial)&&be.envMap===null&&ce.environment!==null&&(le.envMapIntensity.value=ce.environmentIntensity),le.dfgLUT!==void 0&&(le.dfgLUT.value=Nv()),S){if(q.setValue(ne,"toneMappingExposure",I.toneMappingExposure),Oe.needsLights&&Qs(le,W),rt&&be.fog===!0&&ke.refreshFogUniforms(le,rt),ke.refreshMaterialUniforms(le,be,We,Ye,T.state.transmissionRenderTarget[F.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){const Q=v;let me=0;for(const Le of T.state.lightProbeGridArray)Le.texture!==null&&(Q.textures[me]=Le.texture,Q.min[me]=Le.boundingBox.min,Q.max[me]=Le.boundingBox.max,Q.resolution[me]=Le.resolution,me++);for(const Le in Q)Q[Le].length=me;le.probesSH.value=Q.textures,le.probesMin.value=Q.min,le.probesMax.value=Q.max,le.probesResolution.value=Q.resolution}ya.upload(ne,xi(Oe),le,Z)}if(be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(ya.upload(ne,xi(Oe),le,Z),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&q.setValue(ne,"center",Ee.center),q.setValue(ne,"modelViewMatrix",Ee.modelViewMatrix),q.setValue(ne,"normalMatrix",Ee.normalMatrix),q.setValue(ne,"modelMatrix",Ee.matrixWorld),be.uniformsGroups!==void 0){const Q=be.uniformsGroups;for(let me=0,Le=Q.length;me<Le;me++){const He=Q[me];ue.update(He,Ht),ue.bind(He,Ht)}}return Ht}function Qs(F,ce){F.ambientLightColor.needsUpdate=ce,F.lightProbe.needsUpdate=ce,F.sunLights.needsUpdate=ce,F.sunLightShadows.needsUpdate=ce,F.directionalLights.needsUpdate=ce,F.directionalLightShadows.needsUpdate=ce,F.pointLights.needsUpdate=ce,F.pointLightShadows.needsUpdate=ce,F.spotLights.needsUpdate=ce,F.spotLightShadows.needsUpdate=ce,F.rectAreaLights.needsUpdate=ce,F.hemisphereLights.needsUpdate=ce}function Qn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(F,ce,De){const be=V.get(F);be.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),V.get(F.texture).__webglTexture=ce,V.get(F.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:De,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ce){const De=V.get(F);De.__webglFramebuffer=ce,De.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(F,ce=0,De=0){_e=F,te=ce,j=De;let be=null,Ee=!1,rt=!1;if(F){const w=V.get(F);if(w.__useDefaultFramebuffer!==void 0){Ke.bindFramebuffer(ne.FRAMEBUFFER,w.__webglFramebuffer),de.copy(F.viewport),Pe.copy(F.scissor),Ue=F.scissorTest,Ke.viewport(de),Ke.scissor(Pe),Ke.setScissorTest(Ue),oe=-1;return}else if(w.__webglFramebuffer===void 0)Z.setupRenderTarget(F);else if(w.__hasExternalTextures)Z.rebindTextures(F,V.get(F.texture).__webglTexture,V.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const Y=F.depthTexture;if(w.__boundDepthTexture!==Y){if(Y!==null&&V.has(Y)&&(F.width!==Y.image.width||F.height!==Y.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(F)}}const U=F.texture;(U.isData3DTexture||U.isDataArrayTexture||U.isCompressedArrayTexture)&&(rt=!0);const O=V.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(O[ce])?be=O[ce][De]:be=O[ce],Ee=!0):F.samples>0&&Z.useMultisampledRTT(F)===!1?be=V.get(F).__webglMultisampledFramebuffer:Array.isArray(O)?be=O[De]:be=O,de.copy(F.viewport),Pe.copy(F.scissor),Ue=F.scissorTest}else de.copy(Qe).multiplyScalar(We).floor(),Pe.copy(gt).multiplyScalar(We).floor(),Ue=xt;if(De!==0&&(be=X),Ke.bindFramebuffer(ne.FRAMEBUFFER,be)&&Ke.drawBuffers(F,be),Ke.viewport(de),Ke.scissor(Pe),Ke.setScissorTest(Ue),Ee){const w=V.get(F.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+ce,w.__webglTexture,De)}else if(rt){const w=ce;for(let U=0;U<F.textures.length;U++){const O=V.get(F.textures[U]);ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0+U,O.__webglTexture,De,w)}}else if(F!==null&&De!==0){const w=V.get(F.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,w.__webglTexture,De)}oe=-1};function er(F){const ce=V.get(F);return(ce.__readFormat!==F.format||ce.__readType!==F.type)&&(ce.__readFormat=F.format,ce.__readType=F.type,ce.__formatReadable=yt.textureFormatReadable(F.format),ce.__typeReadable=yt.textureTypeReadable(F.type)),ce}this.readRenderTargetPixels=function(F,ce,De,be,Ee,rt,x,w=0){if(!(F&&F.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let U=V.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&x!==void 0&&(U=U[x],Array.isArray(U)&&(U=U[0])),U){Ke.bindFramebuffer(ne.FRAMEBUFFER,U);try{const O=F.textures[w],Y=O.format,ge=O.type;F.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+w);const K=er(O);if(K.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(K.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=F.width-be&&De>=0&&De<=F.height-Ee&&ne.readPixels(ce,De,be,Ee,xe.convert(Y),xe.convert(ge),rt)}finally{const O=_e!==null?V.get(_e).__webglFramebuffer:null;Ke.bindFramebuffer(ne.FRAMEBUFFER,O)}}},this.readRenderTargetPixelsAsync=async function(F,ce,De,be,Ee,rt,x,w=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let U=V.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&x!==void 0&&(U=U[x],Array.isArray(U)&&(U=U[0])),U)if(ce>=0&&ce<=F.width-be&&De>=0&&De<=F.height-Ee){Ke.bindFramebuffer(ne.FRAMEBUFFER,U);const O=F.textures[w],Y=O.format,ge=O.type;F.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+w);const K=er(O);if(K.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(K.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const G=ne.createBuffer();ne.bindBuffer(ne.PIXEL_PACK_BUFFER,G),ne.bufferData(ne.PIXEL_PACK_BUFFER,rt.byteLength,ne.STREAM_READ),ne.readPixels(ce,De,be,Ee,xe.convert(Y),xe.convert(ge),0),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null);const Me=_e!==null?V.get(_e).__webglFramebuffer:null;Ke.bindFramebuffer(ne.FRAMEBUFFER,Me);const re=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);return ne.flush(),await gp(ne,re,4),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,G),ne.getBufferSubData(ne.PIXEL_PACK_BUFFER,0,rt),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null),ne.deleteBuffer(G),ne.deleteSync(re),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ce=null,De=0){const be=Math.pow(2,-De),Ee=Math.floor(F.image.width*be),rt=Math.floor(F.image.height*be),x=ce!==null?ce.x:0,w=ce!==null?ce.y:0;Z.setTexture2D(F,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,De,0,0,x,w,Ee,rt),Ke.unbindTexture()},this.copyTextureToTexture=function(F,ce,De=null,be=null,Ee=0,rt=0){let x,w,U,O,Y,ge,K,G,Me;const re=F.isCompressedTexture?F.mipmaps[rt]:F.image;if(De!==null)x=De.max.x-De.min.x,w=De.max.y-De.min.y,U=De.isBox3?De.max.z-De.min.z:1,O=De.min.x,Y=De.min.y,ge=De.isBox3?De.min.z:0;else{const q=Math.pow(2,-Ee);x=Math.floor(re.width*q),w=Math.floor(re.height*q),F.isDataArrayTexture?U=re.depth:F.isData3DTexture?U=Math.floor(re.depth*q):U=1,O=0,Y=0,ge=0}be!==null?(K=be.x,G=be.y,Me=be.z):(K=0,G=0,Me=0);const $e=xe.convert(ce.format),tt=xe.convert(ce.type);let Oe;ce.isData3DTexture?(Z.setTexture3D(ce,0),Oe=ne.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(Z.setTexture2DArray(ce,0),Oe=ne.TEXTURE_2D_ARRAY):(Z.setTexture2D(ce,0),Oe=ne.TEXTURE_2D),Ke.activeTexture(ne.TEXTURE0),Ke.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ce.flipY),Ke.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),Ke.pixelStorei(ne.UNPACK_ALIGNMENT,ce.unpackAlignment);const _t=Ke.getParameter(ne.UNPACK_ROW_LENGTH),it=Ke.getParameter(ne.UNPACK_IMAGE_HEIGHT),Ot=Ke.getParameter(ne.UNPACK_SKIP_PIXELS),Ht=Ke.getParameter(ne.UNPACK_SKIP_ROWS),kn=Ke.getParameter(ne.UNPACK_SKIP_IMAGES);Ke.pixelStorei(ne.UNPACK_ROW_LENGTH,re.width),Ke.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,re.height),Ke.pixelStorei(ne.UNPACK_SKIP_PIXELS,O),Ke.pixelStorei(ne.UNPACK_SKIP_ROWS,Y),Ke.pixelStorei(ne.UNPACK_SKIP_IMAGES,ge);const S=F.isDataArrayTexture||F.isData3DTexture,W=ce.isDataArrayTexture||ce.isData3DTexture;if(F.isDepthTexture){const q=V.get(F),le=V.get(ce),fe=V.get(q.__renderTarget),Q=V.get(le.__renderTarget);Ke.bindFramebuffer(ne.READ_FRAMEBUFFER,fe.__webglFramebuffer),Ke.bindFramebuffer(ne.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let me=0;me<U;me++)S&&(ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,V.get(F).__webglTexture,Ee,ge+me),ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,V.get(ce).__webglTexture,rt,Me+me)),ne.blitFramebuffer(O,Y,O+x,Y+w,K,G,K+x,G+w,ne.DEPTH_BUFFER_BIT,ne.NEAREST);Ke.bindFramebuffer(ne.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else if(Ee!==0||F.isRenderTargetTexture||V.has(F)){const q=V.get(F),le=V.get(ce);Ke.bindFramebuffer(ne.READ_FRAMEBUFFER,N),Ke.bindFramebuffer(ne.DRAW_FRAMEBUFFER,H);for(let fe=0;fe<U;fe++)S?ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,q.__webglTexture,Ee,ge+fe):ne.framebufferTexture2D(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,q.__webglTexture,Ee),W?ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,le.__webglTexture,rt,Me+fe):ne.framebufferTexture2D(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,le.__webglTexture,rt),Ee!==0?ne.blitFramebuffer(O,Y,O+x,Y+w,K,G,K+x,G+w,ne.COLOR_BUFFER_BIT,ne.NEAREST):W?ne.copyTexSubImage3D(Oe,rt,K,G,Me+fe,O,Y,x,w):ne.copyTexSubImage2D(Oe,rt,K,G,O,Y,x,w);Ke.bindFramebuffer(ne.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else W?F.isDataTexture||F.isData3DTexture?ne.texSubImage3D(Oe,rt,K,G,Me,x,w,U,$e,tt,re.data):ce.isCompressedArrayTexture?ne.compressedTexSubImage3D(Oe,rt,K,G,Me,x,w,U,$e,re.data):ne.texSubImage3D(Oe,rt,K,G,Me,x,w,U,$e,tt,re):F.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,rt,K,G,x,w,$e,tt,re.data):F.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,rt,K,G,re.width,re.height,$e,re.data):ne.texSubImage2D(ne.TEXTURE_2D,rt,K,G,x,w,$e,tt,re);Ke.pixelStorei(ne.UNPACK_ROW_LENGTH,_t),Ke.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,it),Ke.pixelStorei(ne.UNPACK_SKIP_PIXELS,Ot),Ke.pixelStorei(ne.UNPACK_SKIP_ROWS,Ht),Ke.pixelStorei(ne.UNPACK_SKIP_IMAGES,kn),rt===0&&ce.generateMipmaps===!0&&ce.mipmapsAutoUpdate===!0&&ne.generateMipmap(Oe),Ke.unbindTexture()},this.initRenderTarget=function(F){V.get(F).__webglFramebuffer===void 0&&Z.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Z.setTextureCube(F,0):F.isData3DTexture?Z.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Z.setTexture2DArray(F,0):Z.setTexture2D(F,0),Ke.unbindTexture()},this.resetState=function(){te=0,j=0,_e=null,Ke.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}}class Fv extends Hd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Kt;e.deleteAttribute("uv");const t=new wn({side:Yn}),i=new wn,s=new ah(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ut(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new wi(e,i,6),l=new yn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);const c=new Ut(e,pr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const a=new Ut(e,pr(50));a.position.set(-16.109,18.021,-8.207),a.scale.set(.1,2.425,2.751),this.add(a);const f=new Ut(e,pr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const h=new Ut(e,pr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const d=new Ut(e,pr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const p=new Ut(e,pr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function pr(n){return new U0({color:0,emissive:16777215,emissiveIntensity:n})}function Ov(n){let e=n>>>0||2654435769;return function(){e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function mr(n,e=n){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function Bv(n,e,t){const i=new Float32Array(t*t);for(let o=0;o<i.length;o++)i[o]=n();const s=new Float32Array(e*e),r=o=>o*o*(3-2*o);for(let o=0;o<e;o++)for(let l=0;l<e;l++){const c=l/e*t,a=o/e*t,f=Math.floor(c),h=Math.floor(a),d=r(c-f),p=r(a-h),u=i[h%t*t+f%t],_=i[h%t*t+(f+1)%t],g=i[(h+1)%t*t+f%t],m=i[(h+1)%t*t+(f+1)%t];s[o*e+l]=(u*(1-d)+_*d)*(1-p)+(g*(1-d)+m*d)*p}return s}function Sf(n,e,t=4,i=5){const s=new Float32Array(e*e);let r=.5,o=0;for(let l=0;l<i;l++){const c=Bv(n,e,t<<l);for(let a=0;a<s.length;a++)s[a]+=c[a]*r;o+=r,r*=.5}for(let l=0;l<s.length;l++)s[l]/=o;return s}function Pl(n,e,t=!0){return n.colorSpace=e?In:Pi,t&&(n.wrapS=n.wrapT=Rr),n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=fs,n.needsUpdate=!0,n}function $r(n,e,t,{bump:i=2,grime:s=.35}={}){const r=Ov(n),o=mr(e),l=mr(e),c=mr(e),a=mr(e),f=o.getContext("2d"),h=l.getContext("2d"),d=c.getContext("2d"),p=a.getContext("2d");h.fillStyle="#808080",h.fillRect(0,0,e,e),t(f,h,d,p,e,r);const u=f.getImageData(0,0,e,e),_=h.getImageData(0,0,e,e),g=d.getImageData(0,0,e,e),m=p.getImageData(0,0,e,e),M=Sf(r,e,4,6),R=Sf(r,e,32,3),v=new Float32Array(e*e);for(let I=0;I<e*e;I++){const D=1-s*Math.max(0,M[I]*1.6-.45);u.data[I*4]*=D,u.data[I*4+1]*=D,u.data[I*4+2]*=D*.98,v[I]=_.data[I*4]/255+(R[I]-.5)*.06,g.data[I*4]=Math.max(0,Math.min(255,g.data[I*4]+(M[I]-.5)*90+(R[I]-.5)*40))}f.putImageData(u,0,0);const y=new Uint8ClampedArray(e*e*4),T=new Uint8ClampedArray(e*e*4),b=(I,D)=>v[(D+e)%e*e+(I+e)%e];for(let I=0;I<e;I++)for(let D=0;D<e;D++){const z=(b(D+1,I)-b(D-1,I))*i*e/512*4,X=(b(D,I+1)-b(D,I-1))*i*e/512*4,N=1/Math.hypot(z,X,1),H=(I*e+D)*4;y[H]=(-z*N*.5+.5)*255,y[H+1]=(X*N*.5+.5)*255,y[H+2]=(N*.5+.5)*255,y[H+3]=255,T[H]=255,T[H+1]=g.data[H],T[H+2]=m.data[H],T[H+3]=255}const E=mr(e),k=mr(e);return E.getContext("2d").putImageData(new ImageData(y,e,e),0,0),k.getContext("2d").putImageData(new ImageData(T,e,e),0,0),{map:Pl(new ho(o),!0),normalMap:Pl(new ho(E),!1),orm:Pl(new ho(k),!1)}}const an=n=>{const e=Math.round(Math.max(0,Math.min(1,n))*255);return`rgb(${e},${e},${e})`};function Zs(n,e,t,i,s,r=.2,o=1){n.strokeStyle=s,n.lineCap="round";for(let l=0;l<i;l++){const c=e()*t,a=e()*t,f=e()*Math.PI,h=(.02+e()*r)*t;n.lineWidth=o*(.4+e()),n.globalAlpha=.15+e()*.5,n.beginPath(),n.moveTo(c,a),n.lineTo(c+Math.cos(f)*h,a+Math.sin(f)*h),n.stroke()}n.globalAlpha=1}function Lc(n,e,t,i,s){for(let r=0;r<i;r++){const o=e()*t,l=e()*t*.6,c=(.15+e()*.5)*t,a=2+e()*10,f=n.createLinearGradient(0,l,0,l+c);f.addColorStop(0,s),f.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.12+e()*.25,n.fillStyle=f,n.fillRect(o,l,a,c)}n.globalAlpha=1}function Hv(n,e,t,i,s,r){n.fillStyle="#8f9690",n.fillRect(0,0,s,s),t.fillStyle=an(.62),t.fillRect(0,0,s,s),i.fillStyle=an(.25),i.fillRect(0,0,s,s);const o=s/2;for(let l=0;l<2;l++)for(let c=0;c<2;c++){const a=c*o,f=l*o,h=.88+r()*.2;n.fillStyle=`rgb(${132*h|0},${141*h|0},${136*h|0})`,n.fillRect(a+3,f+3,o-6,o-6);const d=o*.12;e.fillStyle=an(.56),e.fillRect(a+d,f+d,o-2*d,o-2*d),e.strokeStyle=an(.36),e.lineWidth=3,e.strokeRect(a+d,f+d,o-2*d,o-2*d),n.strokeStyle="rgba(30,34,36,0.5)",n.lineWidth=2,n.strokeRect(a+d,f+d,o-2*d,o-2*d),e.strokeStyle=an(.12),e.lineWidth=5,e.strokeRect(a,f,o,o),n.strokeStyle="#1a1d1f",n.lineWidth=4,n.strokeRect(a,f,o,o),t.strokeStyle=an(.9),t.lineWidth=6,t.strokeRect(a,f,o,o);for(let p=0;p<6;p++)for(const[u,_]of[[a+d*.5+(o-d)*p/6+6,f+d*.5],[a+d*.5+(o-d)*p/6+6,f+o-d*.5],[a+d*.5,f+d*.5+(o-d)*p/6+6],[a+o-d*.5,f+d*.5+(o-d)*p/6+6]])e.fillStyle=an(.85),e.beginPath(),e.arc(u,_,3.2,0,7),e.fill(),n.fillStyle="rgba(200,205,200,0.5)",n.beginPath(),n.arc(u-.6,_-.6,2.2,0,7),n.fill(),i.fillStyle=an(.9),i.beginPath(),i.arc(u,_,3.2,0,7),i.fill()}for(let l=0;l<260;l++){const c=r()<.5,a=Math.round(r()*2)*o+(r()-.5)*22,f=r()*s,h=1+r()*5,d=c?a:f,p=c?f:a;n.fillStyle=`rgba(${70+r()*40|0},${72+r()*30|0},${70+r()*30|0},0.9)`,n.beginPath(),n.ellipse(d,p,h,h*(.4+r()),r()*3,0,7),n.fill(),i.fillStyle=an(1),i.beginPath(),i.arc(d,p,h,0,7),i.fill(),t.fillStyle=an(.35),t.beginPath(),t.arc(d,p,h,0,7),t.fill()}Lc(n,r,s,46,"rgba(40,30,22,0.9)"),Lc(t,r,s,30,"rgba(255,255,255,0.8)"),Zs(n,r,s,150,"#cfd3cf",.12,1),Zs(e,r,s,80,"#606060",.12,1.4)}function Gv(n,e,t,i,s,r){n.fillStyle="#3a3d40",n.fillRect(0,0,s,s),t.fillStyle=an(.5),t.fillRect(0,0,s,s),i.fillStyle=an(.85),i.fillRect(0,0,s,s);const o=s/2;for(let a=0;a<2;a++)for(let f=0;f<2;f++){const h=f*o,d=a*o,p=.8+r()*.35;n.fillStyle=`rgb(${58*p|0},${61*p|0},${64*p|0})`,n.fillRect(h+2,d+2,o-4,o-4);const u=o/14;for(let _=0;_<14;_++)for(let g=0;g<14;g++){const m=h+(_+.5)*u,M=d+(g+.5)*u,R=(_+g)%2?.785:-.785;e.fillStyle=an(.78),e.beginPath(),e.ellipse(m,M,u*.36,u*.11,R,0,7),e.fill(),n.fillStyle="rgba(120,124,128,0.35)",n.beginPath(),n.ellipse(m-.5,M-.5,u*.34,u*.09,R,0,7),n.fill(),t.fillStyle=an(.3),t.beginPath(),t.ellipse(m,M,u*.34,u*.1,R,0,7),t.fill()}e.strokeStyle=an(.1),e.lineWidth=6,e.strokeRect(h,d,o,o),n.strokeStyle="#0c0d0e",n.lineWidth=5,n.strokeRect(h,d,o,o);for(const[_,g]of[[h+14,d+14],[h+o-14,d+14],[h+14,d+o-14],[h+o-14,d+o-14]])e.fillStyle=an(.25),e.beginPath(),e.arc(_,g,5,0,7),e.fill(),n.fillStyle="#17181a",n.beginPath(),n.arc(_,g,5,0,7),n.fill()}const l=n.createLinearGradient(0,0,s,0);l.addColorStop(.2,"rgba(150,155,160,0)"),l.addColorStop(.5,"rgba(150,155,160,0.16)"),l.addColorStop(.8,"rgba(150,155,160,0)"),n.fillStyle=l,n.fillRect(0,0,s,s);const c=t.createLinearGradient(0,0,s,0);c.addColorStop(.2,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.35)"),c.addColorStop(.8,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(0,0,s,s),Zs(n,r,s,260,"#8d9196",.2,1.2),Zs(t,r,s,200,"#202020",.2,2);for(let a=0;a<26;a++){const f=r()*s,h=r()*s,d=6+r()*34,p=n.createRadialGradient(f,h,0,f,h,d);p.addColorStop(0,"rgba(8,8,10,0.55)"),p.addColorStop(1,"rgba(8,8,10,0)"),n.fillStyle=p,n.fillRect(f-d,h-d,2*d,2*d);const u=t.createRadialGradient(f,h,0,f,h,d);u.addColorStop(0,"rgba(0,0,0,0.6)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(f-d,h-d,2*d,2*d)}}function Vv(n,e,t,i,s,r){n.fillStyle="#6c7074",n.fillRect(0,0,s,s),t.fillStyle=an(.42),t.fillRect(0,0,s,s),i.fillStyle=an(1),i.fillRect(0,0,s,s);for(let o=0;o<1400;o++){const l=r()*s,c=r()*s,a=20+r()*160,f=90+r()*70|0;n.strokeStyle=`rgba(${f},${f+3},${f+6},0.25)`,n.lineWidth=1,n.beginPath(),n.moveTo(c,l),n.lineTo(c+a,l+(r()-.5)*2),n.stroke()}for(let o=0;o<60;o++){const l=r()*s,c=r()*s,a=8+r()*46,f=n.createRadialGradient(l,c,0,l,c,a);f.addColorStop(0,r()<.5?"rgba(92,52,28,0.5)":"rgba(20,20,24,0.5)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-a,c-a,2*a,2*a);const h=t.createRadialGradient(l,c,0,l,c,a);h.addColorStop(0,"rgba(255,255,255,0.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(l-a,c-a,2*a,2*a)}Zs(n,r,s,200,"#c2c6ca",.15,1),Zs(e,r,s,120,"#555",.15,1.5)}function Wv(n,e,t,i,s,r){n.fillStyle="#e4e4e0",n.fillRect(0,0,s,s),t.fillStyle=an(.55),t.fillRect(0,0,s,s),i.fillStyle=an(.1),i.fillRect(0,0,s,s);for(let o=0;o<300;o++){const l=r()*s,c=r()*s,a=.8+r()*r()*r()*9;n.fillStyle=`rgba(${100+r()*50|0},${100+r()*45|0},${104+r()*40|0},0.8)`,n.beginPath(),n.ellipse(l,c,a,a*(.3+r()*.8),r()*3,0,7),n.fill(),i.fillStyle=an(.5),i.beginPath(),i.arc(l,c,a,0,7),i.fill(),e.fillStyle=an(.42),e.beginPath(),e.arc(l,c,a,0,7),e.fill(),t.fillStyle=an(.3),t.beginPath(),t.arc(l,c,a,0,7),t.fill()}Lc(n,r,s,30,"rgba(50,38,28,0.8)"),Zs(n,r,s,200,"#70706c",.1,1)}function Xv(n,e,t,i,s,r){n.fillStyle="#d8d6d0",n.fillRect(0,0,s,s),t.fillStyle=an(.92),t.fillRect(0,0,s,s),i.fillStyle=an(0),i.fillRect(0,0,s,s);for(let o=0;o<s;o+=4)e.fillStyle=an(.44),e.fillRect(0,o,s,2);for(let o=0;o<s;o+=4)e.fillStyle="rgba(160,160,160,0.5)",e.fillRect(o,0,2,s);for(let o=0;o<40;o++){const l=r()*s,c=6+r()*20,a=e.createLinearGradient(0,l,0,l+c);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,0.5)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,l,s,c),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,l+c*.6,s,c*.5)}for(let o=0;o<50;o++){const l=r()*s,c=r()*s,a=10+r()*50,f=n.createRadialGradient(l,c,0,l,c,a);f.addColorStop(0,"rgba(40,34,28,0.3)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-a,c-a,2*a,2*a)}}let sa=null;function yh(){return sa||(sa={panel:$r(11,1024,Hv,{bump:2.4}),floor:$r(23,1024,Gv,{bump:3,grime:.45}),metal:$r(37,512,Vv,{bump:1.2}),paint:$r(41,512,Wv,{bump:1.6}),cloth:$r(53,256,Xv,{bump:2.2,grime:.2})},sa)}const Ef={neonViolet:14242287,turquoise:8702925},ba=6,qv={uWake:{value:0},uTime:{value:0},uUzQ:{value:2},uUzOff:{value:0},uAO:{value:.5},uWakeA:{value:new Pt(Ef.turquoise)},uWakeB:{value:new Pt(Ef.neonViolet)}},$v=`
attribute vec3 aFlat; attribute vec3 aFlatN;
varying vec3 vFlat; varying vec3 vFlatN;
`,Yv=`
varying vec3 vFlat; varying vec3 vFlatN;
uniform vec4 uFrost[${ba}];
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
  for (int i = 0; i < ${ba}; i++) {
    vec3 d = vFlat - uFrost[i].xyz; float r = uFrost[i].w * (1.0 + 0.4 * uWake) * 1.45;
    m0 = max(m0, 1.0 - dot(d, d) / (r * r));
  }
  if (m0 <= 0.0) return;
  float n1 = uzNoise(p * 2.3), n2 = uzNoise(p * 7.1), n3 = uzNoise(p * 23.0);
  float nz = n1 * 0.55 + n2 * 0.3 + n3 * 0.15;
  float m = 0.0;
  for (int i = 0; i < ${ba}; i++) {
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
`,Kv=`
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
`,Jv=`
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= uzAO;
reflectedLight.indirectSpecular *= uzAO;
`;function Zv(n){Object.assign(n.uniforms,qv,this.userData.room),n.vertexShader=$v+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlat = aFlat; vFlatN = aFlatN;`),n.fragmentShader=Yv+n.fragmentShader.replace("#include <normal_fragment_maps>",Kv).replace("#include <aomap_fragment>",Jv)}function jv(n,e){return{uFrost:{value:Array.from({length:ba},()=>new ln(0,-100,0,.001))},uRoomMin:{value:new ie(...n)},uRoomMax:{value:new ie(...e)}}}function Yr(n,e,{color:t=16777215,rough:i=1,metal:s=1,normal:r=1}={}){const o=yh()[n],l=new wn({map:o.map,normalMap:o.normalMap,roughnessMap:o.orm,metalnessMap:o.orm,color:t,roughness:i,metalness:s,vertexColors:!0});return l.normalScale.set(r,r),l.userData.room=e,l.onBeforeCompile=Zv,l.customProgramCacheKey=()=>"uzor2",l}const Ic={wall:["panel",16777215],wallDark:["panel",6120555],ceil:["panel",4014663],floor:["floor",16777215],steel:["metal",16777215],steelDark:["metal",4869458],bronze:["metal",12092746],copper:["metal",13662538],weld:["metal",15133938],orange:["paint",13132830],yellow:["paint",13214247],teal:["paint",3112838],white:["paint",14276559],paper:["paint",6118229],red:["paint",9316898],rubber:["cloth",1776671],cloth:["cloth",7305827],clothBlue:["cloth",3952491],clothWarm:["cloth",10123861]};function di(n,e=1,t=null){const i=new ms({color:new Pt(n).multiplyScalar(e),map:t,toneMapped:!1});return i.userData.unlit=!0,i.userData.noShadow=!0,i}function Qv(n){return{panel:Yr("panel",n),floor:Yr("floor",n,{rough:.85}),metal:Yr("metal",n),paint:Yr("paint",n),cloth:Yr("cloth",n)}}const gi={max:.45,thin:.012,vol:.035,gap:.014,touch:.006,item:.6},oo=n=>[n.x1-n.x0,n.y1-n.y0,n.z1-n.z0],e_=n=>{const[e,t,i]=oo(n);return Math.max(e,t,i)<=gi.max&&t>=gi.thin&&Math.min(e,i)>=gi.thin&&e*t*i<=gi.vol};function t_(n,{floors:e=[0]}={}){const i=new Map,s=(m,M)=>m+","+M,r=(m,M)=>{if(!(m.x1-m.x0>60||m.z1-m.z0>200))for(let R=Math.floor((m.x0-.01)/.5);R<=Math.floor((m.x1+.01)/.5);R++)for(let v=Math.floor((m.z0-.01)/.5);v<=Math.floor((m.z1+.01)/.5);v++)M(s(R,v))},o=[];n.forEach((m,M)=>{m._n=M,m._small=e_(m),m.x1-m.x0>60||m.z1-m.z0>200?o.push(m):r(m,R=>(i.get(R)||i.set(R,[]).get(R)).push(m))});const l=m=>{const M=new Set(o);return r(m,R=>{for(const v of i.get(R)||[])M.add(v)}),M.delete(m),M},c=[],a=new Set;for(const m of n){if(!m._small||m.fix||m.loose||m.soft===!1)continue;const M=(m.x0+m.x1)/2,R=(m.y0+m.y1)/2,v=(m.z0+m.z1)/2,y=(m.x1-m.x0)*(m.z1-m.z0);let T=e.some(k=>Math.abs(m.y0-k)<=gi.gap),b=!1,E=!1;for(const k of l(m)){const I=(k.x1-k.x0)*(k.z1-k.z0),D=M>=k.x0-.005&&M<=k.x1+.005&&v>=k.z0-.005&&v<=k.z1+.005;if(D&&!k._small&&R>k.y0&&R<k.y1-.004){b=!0;break}D&&!T&&Math.abs(m.y0-k.y1)<=gi.gap&&(!k._small||I>=y*2.5)&&(T=!0),Math.abs(k.y0-m.y1)<=gi.gap&&I>y*1.5&&k.x0<m.x1&&k.x1>m.x0&&k.z0<m.z1&&k.z1>m.z0&&(E=!0)}b||E||(c.push(m),T&&a.add(m))}const f=new Map(c.map(m=>[m,m])),h=new Map(c.map(m=>[m,{x0:m.x0,x1:m.x1,y0:m.y0,y1:m.y1,z0:m.z0,z1:m.z1}])),d=m=>{for(;f.get(m)!==m;)f.set(m,f.get(f.get(m))),m=f.get(m);return m},p=new Set(c),u=gi.touch;for(const m of c)for(const M of l(m)){if(!p.has(M)||M._n<m._n||m.x0>M.x1+u||M.x0>m.x1+u||m.y0>M.y1+u||M.y0>m.y1+u||m.z0>M.z1+u||M.z0>m.z1+u||m.solo&&M.solo&&a.has(m)&&a.has(M))continue;const R=d(m),v=d(M);if(R===v)continue;const y=h.get(R),T=h.get(v),b={x0:Math.min(y.x0,T.x0),x1:Math.max(y.x1,T.x1),y0:Math.min(y.y0,T.y0),y1:Math.max(y.y1,T.y1),z0:Math.min(y.z0,T.z0),z1:Math.max(y.z1,T.z1)};Math.max(...oo(b))>gi.item||(f.set(v,R),h.set(R,b))}const _=new Map;for(const m of c){const M=d(m);(_.get(M)||_.set(M,[]).get(M)).push(m)}const g=[];for(const m of _.values()){if(!m.some(T=>a.has(T)))continue;const M=h.get(d(m[0])),R=new Set(m);let v=!1;const y=[];for(const T of m)for(const b of l(T))if(!(R.has(b)||p.has(b)||b.fix||b.loose||Math.max(...oo(b))>gi.max)&&!(T.x0>b.x1+u||b.x0>T.x1+u||T.y0>b.y1+u||b.y0>T.y1+u||T.z0>b.z1+u||b.z0>T.z1+u)){if(b.soft===!1){v=!0;break}b.y0>=M.y0+.008&&!b._small&&Math.max(Math.max(M.x1,b.x1)-Math.min(M.x0,b.x0),Math.max(M.z1,b.z1)-Math.min(M.z0,b.z0))<=gi.item&&(R.add(b),y.push(b))}if(!v){for(const T of y)M.x0=Math.min(M.x0,T.x0),M.x1=Math.max(M.x1,T.x1),M.y1=Math.max(M.y1,T.y1),M.z0=Math.min(M.z0,T.z0),M.z1=Math.max(M.z1,T.z1);g.push({parts:[...m,...y].map(T=>T._n),box:M})}}for(let m=g.length-1;m>=0;m--){const M=g[m].box;if(Math.max(...oo(M))>.07)continue;const R=(M.x0+M.x1)/2,v=(M.z0+M.z1)/2,y=g.find(T=>T!==g[m]&&Math.max(...oo(T.box))>.07&&R>T.box.x0&&R<T.box.x1&&v>T.box.z0&&v<T.box.z1&&M.y0>=T.box.y0+.015&&M.y0<=T.box.y1+gi.gap+.01);y&&(y.parts.push(...g[m].parts),y.box.y1=Math.max(y.box.y1,M.y1),g.splice(m,1))}return g.sort((m,M)=>m.parts[0]-M.parts[0]),g}function n_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},l=n[0].morphTargetsRelative,c=new dn;c.morphTargetsRelative=l;let a=0;for(let f=0;f<n.length;++f){const h=n[f];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[u].length!==n[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(a,u,f),a+=u}}if(t){let f=0;const h=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let u=0;u<p.count;++u)h.push(p.getX(u)+f);f+=n[d].attributes.position.count}c.setIndex(h)}for(const f in r){const h=Tf(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<h;++d){const p=[];for(let _=0;_<o[f].length;++_)p.push(o[f][_][d]);const u=Tf(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(u)}}}return c}function Tf(n){let e,t,i,s=-1,r=0;for(let a=0;a<n.length;++a){const f=n[a];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),l=new xn(o,t,i);let c=0;for(let a=0;a<n.length;++a){const f=n[a];if(f.isInterleavedBufferAttribute){const h=c/t;for(let d=0,p=f.count;d<p;d++)for(let u=0;u<t;u++){const _=f.getComponent(d,u);l.setComponent(d+h,u,_)}}else o.set(f.array,c);c+=f.count*t}return s!==void 0&&(l.gpuType=s),l}const Kr=new ie;function fi(n,e,t,i,s,r){const o=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Kr.copy(e),Kr[i]=0,Kr.normalize();const a=.5*o/(o+l),f=1-Kr.angleTo(n)/c;return Math.sign(Kr[t])===1?f*a:l/(o+l)+a+a*(1-f)}class qa extends Kt{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new ie,a=new ie,f=new ie(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,u=h.length/6,_=new ie,g=.5/o;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(c.fromArray(h,m),a.copy(c),a.x-=Math.sign(a.x)*g,a.y-=Math.sign(a.y)*g,a.z-=Math.sign(a.z)*g,a.normalize(),h[m+0]=f.x*Math.sign(c.x)+a.x*r,h[m+1]=f.y*Math.sign(c.y)+a.y*r,h[m+2]=f.z*Math.sign(c.z)+a.z*r,d[m+0]=a.x,d[m+1]=a.y,d[m+2]=a.z,Math.floor(m/u)){case 0:_.set(1,0,0),p[M+0]=fi(_,a,"z","y",r,i),p[M+1]=1-fi(_,a,"y","z",r,t);break;case 1:_.set(-1,0,0),p[M+0]=1-fi(_,a,"z","y",r,i),p[M+1]=1-fi(_,a,"y","z",r,t);break;case 2:_.set(0,1,0),p[M+0]=1-fi(_,a,"x","z",r,e),p[M+1]=fi(_,a,"z","x",r,i);break;case 3:_.set(0,-1,0),p[M+0]=1-fi(_,a,"x","z",r,e),p[M+1]=1-fi(_,a,"z","x",r,i);break;case 4:_.set(0,0,1),p[M+0]=1-fi(_,a,"x","y",r,e),p[M+1]=1-fi(_,a,"y","x",r,t);break;case 5:_.set(0,0,-1),p[M+0]=fi(_,a,"x","y",r,e),p[M+1]=1-fi(_,a,"y","x",r,t);break}}static fromJSON(e){return new qa(e.width,e.height,e.depth,e.segments,e.radius)}}const go=42,ra=new Pt,i_=new ie(1,0,0);function bh(n){const e=n.z/go,t=go-n.y;return n.set(n.x,go-t*Math.cos(e),t*Math.sin(e))}function Ws(n,e=new Pn){return e.setFromAxisAngle(i_,-n/go)}function ri(n,e,t,i=new ie){return bh(i.set(n,e,t))}function s_(n){const e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*3),s=new Float32Array(e.count*3),r=new ie;for(let o=0;o<e.count;o++){const l=e.getX(o),c=e.getY(o),a=e.getZ(o);i[o*3]=l,i[o*3+1]=c,i[o*3+2]=a;const f=t.getX(o),h=t.getY(o),d=t.getZ(o);s[o*3]=f,s[o*3+1]=h,s[o*3+2]=d,bh(r.set(l,c,a)),e.setXYZ(o,r.x,r.y,r.z);const p=a/go,u=Math.cos(p),_=Math.sin(p);t.setXYZ(o,f,h*u+d*_,-h*_+d*u)}return n.setAttribute("aFlat",new xn(i,3)),n.setAttribute("aFlatN",new xn(s,3)),n.computeBoundingSphere(),n.computeBoundingBox(),n}new Xt;const r_=new Hn,o_=new ie,a_=new ie(1,1,1),Af=[],l_={floors:[0]};function c_(n,e){const t=[],i=(f,h,d,p,u,_)=>{h-f>1e-4&&p-d>1e-4&&_-u>1e-4&&t.push({x0:f,x1:h,y0:d,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),o=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),a=Math.min(n.z1,e.z1);return s>=r||o>=l||c>=a?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,a,n.z1),i(s,r,n.y0,o,c,a),i(s,r,l,n.y1,c,a),t)}class ii{constructor({record:e=!1,tints:t=null}={}){this.bins=new Map,this.record=e,this.fix="",this.solo=!1,this.parts=[],this.tints=t||Ic}fixed(e,t){const i=this.fix;this.fix=e||"закреплено";try{t()}finally{this.fix=i}return this}note(e,t){if(!this.record)return;t.computeBoundingBox();const i=t.boundingBox,s=this.tints[e],r={mat:e,fix:this.fix,solo:this.solo,soft:!!s,at:ii.trace?ii.trace():"",x0:i.min.x,x1:i.max.x,y0:i.min.y,y1:i.max.y,z0:i.min.z,z1:i.max.z};this.parts.push({p:r,g:t,bin:s?s[0]:e})}takeLoose(){const e=this.parts,t=t_(e.map(s=>s.p),{floors:l_.floors}),i=new Set;for(const s of t){const r=s.box,o=(r.x0+r.x1)/2,l=(r.y0+r.y1)/2,c=(r.z0+r.z1)/2,a="lz"+Af.length,f=s.parts.map(h=>{const d=e[h];return i.add(d.g),d.p.loose=a,d.g.translate(-o,-l,-c),{mat:d.p.mat,faktura:d.bin,g:d.g}});Af.push({id:a,x:o,y:l,z:c,h:[Math.max(.02,(r.x1-r.x0)/2),Math.max(.012,(r.y1-r.y0)/2),Math.max(.02,(r.z1-r.z0)/2)],vol:(r.x1-r.x0)*(r.y1-r.y0)*(r.z1-r.z0),geos:f})}if(i.size)for(const[s,r]of[...this.bins]){const o=r.filter(l=>!i.has(l));o.length?this.bins.set(s,o):this.bins.delete(s)}this.parts=[]}add(e,t,i){let s=t.index?t.toNonIndexed():t.clone();for(const o of Object.keys(s.attributes))!["position","normal","uv"].includes(o)&&!o.startsWith("aMk")&&s.deleteAttribute(o);s.attributes.uv||s.setAttribute("uv",new xn(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),this.note(e,s);const r=this.tints[e];if(r){ra.set(r[1]);const o=s.attributes.position.count,l=new Float32Array(o*3);for(let c=0;c<o;c++)l[c*3]=ra.r,l[c*3+1]=ra.g,l[c*3+2]=ra.b;s.setAttribute("color",new xn(l,3)),e=r[0]}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(s),this}addColored(e,t){const i=t.index?t.toNonIndexed():t.clone();for(const s of Object.keys(i.attributes))["position","normal","uv","color"].includes(s)||i.deleteAttribute(s);if(i.attributes.uv||i.setAttribute("uv",new xn(new Float32Array(i.attributes.position.count*2),2)),!i.attributes.color){const s=i.attributes.position.count,r=new Float32Array(s*3).fill(1);i.setAttribute("color",new xn(r,3))}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(i),this}mtx(e,t,i,s=0,r=0,o=0,l=1,c=1,a=1){return new Xt().compose(o_.set(e,t,i),new Pn().setFromEuler(r_.set(s,r,o,"YXZ")),a_.set(l,c,a)).clone()}box(e,t,i,s,r,o,l,{rx:c=0,ry:a=0,rz:f=0,tile:h=2,uo:d=0,vo:p=0,bevel:u}={}){const _=c||a||f;if(ii.holes&&ii.holes.length&&!_&&!this.noHoles){const k={x0:t-r/2,x1:t+r/2,y0:i-o/2,y1:i+o/2,z0:s-l/2,z1:s+l/2},I=ii.holes.filter(D=>D.x0<k.x1&&D.x1>k.x0&&D.y0<k.y1&&D.y1>k.y0&&D.z0<k.z1&&D.z1>k.z0);if(I.length){let D=[k];for(const z of I)D=D.flatMap(X=>c_(X,z));this.noHoles=!0;try{for(const z of D)this.box(e,(z.x0+z.x1)/2,(z.y0+z.y1)/2,(z.z0+z.z1)/2,z.x1-z.x0,z.y1-z.y0,z.z1-z.z0,{tile:h,uo:d,vo:p,bevel:0})}finally{this.noHoles=!1}return this}}const g=_?1:Math.max(1,Math.ceil(l/.8)),m=_&&Math.abs(Math.abs(a)-Math.PI/2)<.01?Math.max(1,Math.ceil(r/.8)):1,M=Math.min(r,o,l),R=Math.max(r,o,l);u===void 0&&(u=M>=.1&&R<=2.2&&g<=3?Math.min(.022,M*.14):0);const v=u?new qa(r,o,l,1,u):new Kt(r,o,l,m,1,g),y=v.index?v.toNonIndexed():v,T=y.attributes.position,b=y.attributes.normal,E=y.attributes.uv;for(let k=0;k<T.count;k++){const I=T.getX(k)+(_?0:t),D=T.getY(k)+(_?0:i),z=T.getZ(k)+(_?0:s),X=Math.abs(b.getX(k)),N=Math.abs(b.getY(k));X>.5?E.setXY(k,z/h+d,D/h+p):N>.5?E.setXY(k,I/h+d,z/h+p):E.setXY(k,I/h+d,D/h+p)}return this.add(e,y,this.mtx(t,i,s,c,a,f))}slab(e,t,i,s,r,o,l,c){return this.box(e,(t+r)/2,(i+o)/2,(s+l)/2,Math.abs(r-t),Math.abs(o-i),Math.abs(l-s),c)}pipe(e,t,i,s,{seg:r=12,cap:o=!1}={}){const l=new ie(...t),c=new ie(...i),a=l.distanceTo(c),f=new mi(s,s,a,r,Math.max(1,Math.ceil(a/.8)),!o),h=f.attributes.uv;for(let p=0;p<h.count;p++)h.setXY(p,h.getX(p)*Math.max(1,Math.round(s*12)),h.getY(p)*a/2);const d=new Pn().setFromUnitVectors(new ie(0,1,0),c.clone().sub(l).normalize());return this.add(e,f,new Xt().compose(l.clone().add(c).multiplyScalar(.5),d,new ie(1,1,1)))}cable(e,t,i=.025,{seg:s=6,tension:r=.5}={}){const o=new $d(t.map(c=>new ie(...c)),!1,"catmullrom",r),l=Math.max(8,Math.ceil(o.getLength()/.12));return this.add(e,new uu(o,l,i,s,!1))}wall(e,t,i,s,r,o,l,c,a=[],f){const h=a.slice().sort((_,g)=>_.a0-g.a0),d=(_,g,m,M)=>{g-_<1e-4||M-m<1e-4||(t==="x"?this.slab(e,i-c/2,m,_,i+c/2,M,g,f):this.slab(e,_,m,i-c/2,g,M,i+c/2,f))},p=.003;let u=s;for(const _ of h)d(u,_.a0-p,o,l),d(_.a0-p,_.a1+p,o,_.y0-p),d(_.a0-p,_.a1+p,_.y1+p,l),u=_.a1+p;return d(u,r,o,l),this}build(e,{shadows:t=!0}={}){this.record&&this.takeLoose();const i=new Vs;for(const[s,r]of this.bins){const o=e[s];if(!o)throw new Error("нет материала "+s);const l=s_(n_(r,!1));for(const a of r)a.dispose();const c=new Ut(l,o);c.name=s,c.castShadow=t&&!o.transparent&&!o.userData.noShadow,c.receiveShadow=!o.userData.unlit,i.add(c)}return this.bins.clear(),i}}class u_{constructor(e,{spots:t=3,points:i=3}={}){this.defs=[],this.spots=[],this.points=[],this.slotDef=[],this.dirty=[],this.rr=0,this.shadowsPerFrame=3,this.forceShadows=!1;for(let s=0;s<t;s++){const r=new oh(16777215,0,30,.6,.5,1.6);r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.0015,r.shadow.normalBias=.03,r.shadow.camera.near=.2,r.shadow.autoUpdate=!1,e.add(r,r.target),this.spots.push(r),this.slotDef.push(null),this.dirty.push(!0)}for(let s=0;s<i;s++){const r=new ah(16777215,0,12,1.8);e.add(r),this.points.push(r)}this.nSpots=t,this.nPoints=i}setTier({spots:e,shadowSpots:t,shadowSize:i,points:s,shadowsPerFrame:r}){this.nSpots=Math.min(e,this.spots.length),this.nPoints=Math.min(s,this.points.length),this.shadowsPerFrame=r,this.spots.forEach((o,l)=>{o.visible=l<this.nSpots,o.castShadow=l<t,o.shadow.mapSize.x!==i&&(o.shadow.mapSize.set(i,i),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null)),this.dirty[l]=!0}),this.points.forEach((o,l)=>{o.visible=l<this.nPoints})}add(e){return e.world=ri(...e.pos),e.to&&(e.worldTo=ri(...e.to)),e.reach=e.reach||26,e.col=new Pt(e.color),this.defs.push(e),e}touch(e,t){this.spots.forEach((i,s)=>{const r=this.slotDef[s];r&&Math.hypot(r.pos[0]-e,r.pos[2]-t)<(r.dist||14)+1&&(this.dirty[s]=!0)})}update(e,t,i,s=0,r=null){const o=(a,f,h)=>{const d=[];for(const p of this.defs){if(p.kind!==a||p.off)continue;const u=Math.hypot(p.pos[0]-e,p.pos[2]-t),_=1-Math.min(1,Math.max(0,(u-(p.reach-5))/5));_>0&&d.push([_*(p.prio||1),_,p])}d.sort((p,u)=>u[0]-p[0]);for(let p=0;p<f.length;p++){const u=f[p],_=p<h?d[p]:null;if(!_){u.intensity=0,a==="spot"&&(this.slotDef[p]=null);continue}const g=_[2],m=g.wakeKeep??.16;u.color.copy(g.col),s>0&&r&&u.color.lerp(r,s*.75),u.intensity=g.power*_[1]*(g.flicker?g.flicker(i):1)*(1-s*(1-m)),u.position.copy(g.world),u.distance=g.dist||14,u.decay=g.decay??(a==="spot"?1.6:1.8),a==="spot"&&(u.target.position.copy(g.worldTo),u.target.updateMatrixWorld(),u.angle=g.angle||.6,u.penumbra=g.penumbra??.6,u.shadow.camera.far=u.distance,u.shadow.camera.near=g.near||.2,this.slotDef[p]!==g&&(this.slotDef[p]=g,this.dirty[p]=!0))}};o("spot",this.spots,this.nSpots),o("point",this.points,this.nPoints);let l=this.forceShadows?99:this.shadowsPerFrame,c=0;for(let a=0;a<this.spots.length&&l>0;a++){const f=(this.rr+a)%this.spots.length,h=this.spots[f];!h.castShadow||!h.visible||(this.forceShadows||this.dirty[f]&&h.intensity>0)&&(h.shadow.needsUpdate=!0,this.dirty[f]=!1,l--,c++,this.rr=f+1)}return c}}let Nt=null;function Mh(n){Nt=n}function gr(n,e,t,i=1e9){let s=null,r=i,o=0,l=0;for(const a of t){let f=0,h=r,d=-1,p=0,u=!1;for(let _=0;_<3&&!u;_++){const g=_===0?a.x0:_===1?a.y0:a.z0,m=_===0?a.x1:_===1?a.y1:a.z1,M=n[_],R=e[_];if(Math.abs(R)<1e-9){(M<g||M>m)&&(u=!0);continue}let v=(g-M)/R,y=(m-M)/R,T=-1;if(v>y){const b=v;v=y,y=b,T=1}v>f&&(f=v,d=_,p=T),y<h&&(h=y),f>h&&(u=!0)}!u&&d>=0&&f>1e-4&&f<r&&(r=f,s=a,o=d,l=p)}if(!s)return null;const c=[0,0,0];return c[o]=l,{box:s,t:r,n:c}}const f_=(n,e,t)=>n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1;function d_(n,e,t,i,s){let r=0,o=1;const l=t-n,c=i-e;for(const[a,f]of[[-l,n-s.x0],[l,s.x1-n],[-c,e-s.z0],[c,s.z1-e]]){if(Math.abs(a)<1e-12){if(f<0)return!1;continue}const h=f/a;if(a<0){if(h>o)return!1;h>r&&(r=h)}else{if(h<r)return!1;h<o&&(o=h)}}return r<o}function Na(n,e,t,i,s,r,o,l=Nt.PH){if(l.legacyPush){for(const p of i)for(const u of p){if(!o(u))continue;const _=Math.max(u.x0,Math.min(n.x,u.x1)),g=Math.max(u.z0,Math.min(n.z,u.z1)),m=n.x-_,M=n.z-g,R=Math.hypot(m,M);if(R<r&&R>1e-6)n.x=_+m/R*r,n.z=g+M/R*r;else if(R<=1e-6){const v=[[u.x0-r-n.x,0],[u.x1+r-n.x,0],[0,u.z0-r-n.z],[0,u.z1+r-n.z]].sort((y,T)=>Math.abs(y[0]+y[1])-Math.abs(T[0]+T[1]))[0];n.x+=v[0],n.z+=v[1]}}return!1}const c=(p,u)=>{for(const _ of i)for(const g of _)if(o(g)&&f_(p,u,g))return g;return null},a=c(e,t);if(!a)for(const p of i)for(const u of p)o(u)&&d_(e,t,n.x,n.z,u)&&(n.x=e,n.z=t);for(let p=0;p<2;p++){for(const u of s){if(!o(u))continue;const _=n.x-u.x,g=n.z-u.z,m=Math.hypot(_,g),M=u.r+r;m<M&&m>1e-6&&(n.x=u.x+_/m*M,n.z=u.z+g/m*M)}for(const u of i)for(const _ of u){if(!o(_))continue;const g=Math.max(_.x0,Math.min(n.x,_.x1)),m=Math.max(_.z0,Math.min(n.z,_.z1)),M=n.x-g,R=n.z-m,v=Math.hypot(M,R);v<r&&v>1e-6&&(n.x=g+M/v*r,n.z=m+R/v*r)}}const f=c(n.x,n.z);if(!f)return!1;if(!a)return n.x=e,n.z=t,!0;const h=.01,d=[[f.x0-r-h,n.z],[f.x1+r+h,n.z],[n.x,f.z0-r-h],[n.x,f.z1+r+h]].filter(p=>!c(p[0],p[1])&&(l.exitAnywhere||Nt.placeAt(p[0],p[1],.02,n.y||0))).sort((p,u)=>Math.hypot(p[0]-n.x,p[1]-n.z)-Math.hypot(u[0]-n.x,u[1]-n.z));return d.length?(n.x=d[0][0],n.z=d[0][1]):(n.x=e,n.z=t),!0}function Rf(n,e,t,i=.3,s=.6,r=n.x,o=n.z){return Na(n,r,o,[e.boxes],e.circles,t,l=>l.y1>i&&l.y0<s)}const Cf=n=>({x0:n.x-n.hx,x1:n.x+n.hx,z0:n.z-n.hz,z1:n.z+n.hz,y0:n.y-n.hy,y1:n.y+n.hy,body:n});function wh(n,e,t,i,s=[],r=Nt.playerR*.75){let o=0;const l=c=>{c.y1>o&&c.y1<=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(o=c.y1)};for(const c of i.boxes)c.y1<50&&l(c);for(const c of s)l(c);return o}function oa(n,e,t,i,s=[],r=Nt.playerR*.9){let o=99;const l=c=>{c.y0<o&&c.y0>=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(o=c.y0)};for(const c of i.boxes)c.y0>0&&l(c);for(const c of s)l(c);return o}function h_(n=Nt.spawn.x,e=Nt.spawn.z){return{x:n,z:e,y:0,vy:0,ground:!0,crouch:!1,crawl:!1,h:Nt.PH.stand,eye:Nt.PH.eye,landed:0,yaw:Nt.spawn.yaw,pitch:Nt.spawn.pitch,input:{forward:0,strafe:0,jump:!1,crouch:!1},speed:Nt.speed}}function p_(n,e,t,i=[],s=[]){const r=Math.max(-1,Math.min(1,n.input.forward)),o=Math.max(-1,Math.min(1,n.input.strafe)),l=Math.sin(n.yaw),c=Math.cos(n.yaw);n.crawl&&!n.input.crawl&&oa(n.x,n.z,n.y+Nt.PH.crawl-.05,e,i,Nt.playerR+.06)>=n.y+Nt.PH.crouch&&(n.crawl=!1),n.input.crawl&&n.ground&&!n.noCrawl&&(n.crawl=!0),n.input.crouch||n.crawl?n.crouch=!0:n.crouch&&oa(n.x,n.z,n.y+Nt.PH.crouch-.05,e,i)>=n.y+Nt.PH.stand&&(n.crouch=!1),n.h=n.crawl?Nt.PH.crawl:n.crouch?Nt.PH.crouch:Nt.PH.stand,n.eye+=((n.crawl?Nt.PH.eyeCrawl:n.crouch?Nt.PH.eyeCrouch:Nt.PH.eye)-n.eye)*Math.min(1,t*12);const a=n.crawl?Math.min(n.speed,Nt.PH.crawlSpeed):n.speed*(n.crouch?Nt.PH.crouchSpeed:1),f=n.ground||Nt.PH.legacyPush?Nt.PH.step:Nt.PH.ledge,h=n.y+f;let d=n.y+n.h;const p=y=>y.y1>h&&y.y0<d,u=Math.max(1,Math.ceil(a*t/.15)),_=n.y;for(let y=0;y<u;y++){const T=n.x,b=n.z;if(n.x+=(-l*r+c*o)*a*t/u,n.z+=(-c*r-l*o)*a*t/u,Na(n,T,b,[e.boxes,i],e.circles,Nt.playerR,p),n.crouch&&!n.crawl&&n.ground&&!n.noCrawl&&(r||o)){const E=a*t/u;if(Math.hypot(n.x-T,n.z-b)<E*.6){const I=n.x,D=n.z;d=n.y+Nt.PH.crawl,n.x=T+(-l*r+c*o)*E,n.z=b+(-c*r-l*o)*E,Na(n,T,b,[e.boxes,i],e.circles,Nt.playerR,p),Math.hypot(n.x-T,n.z-b)>E*.9?(n.crawl=!0,n.h=Nt.PH.crawl):(d=n.y+n.h,n.x=I,n.z=D)}}}{const y=Nt.boundsAt(n.x);n.x=Math.max(y.x0+Nt.playerR,Math.min(y.x1-Nt.playerR,n.x)),n.z=Math.max(y.z0+Nt.playerR,Math.min(y.z1-Nt.playerR,n.z))}const g=n.g||Nt.PH.g,m=n.jumpH||Nt.PH.jumpH;n.landed=0,n.input.jump&&n.ground&&oa(n.x,n.z,n.y+n.h-.05,e,i)>n.y+n.h+.15&&(n.vy=Math.sqrt(2*g*m),n.ground=!1,n.jumped=!0),n.input.jump=!1,n.vy-=g*t;let M=n.y+n.vy*t;const R=wh(n.x,n.z,n.y+(Nt.PH.legacyPush&&!n.ground?.02:f),e,i.concat(s));M<=R?(!n.ground&&n.vy<-1.5&&(n.landed=Math.min(1,-n.vy/6)),M=R,n.vy=0,n.ground=!0):M>R+.02&&(n.ground=!1);const v=Math.min(oa(n.x,n.z,n.y+n.h-.05,e,i),Nt.roomHeight(n.x,n.z,_));M+n.h>v&&(M=v-n.h,n.vy>0&&(n.vy=0)),n.y=Math.max(0,M)}function m_(n,e,t,i=[]){n.vy-=Nt.PH.gBody*t;let s=0;const r=Math.max(n.hx,n.hz),o=n.x,l=n.z;n.x+=n.vx*t,n.z+=n.vz*t;const c={x:n.x,z:n.z,y:n.y};Rf(c,e,r,n.y-n.hy+.05,n.y+n.hy,o,l);let a=null,f=!1;for(const _ of i){if(_.y1<=n.y-n.hy+.05||_.y0>=n.y+n.hy)continue;const g=Math.min(c.x+n.hx-_.x0,_.x1-(c.x-n.hx)),m=Math.min(c.z+n.hz-_.z0,_.z1-(c.z-n.hz));g>0&&m>0&&(a=_,f=g<m,g<m?c.x+=c.x<(_.x0+_.x1)/2?-g:g:c.z+=c.z<(_.z0+_.z1)/2?-m:m)}let h=0;if(a){const _=c.x,g=c.z;Rf(c,e,r,n.y-n.hy+.05,n.y+n.hy,o,l),Math.hypot(c.x-_,c.z-g)>.01&&(h=f?c.z<(a.z0+a.z1)/2?-1:1:c.x<(a.x0+a.x1)/2?-1:1)}Math.abs(c.x-n.x)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vx)/8)),n.vx*=-.25),Math.abs(c.z-n.z)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vz)/8)),n.vz*=-.25),h&&(s=0,f?n.vz=h*Nt.PH.squeeze:n.vx=h*Nt.PH.squeeze);{const _=Nt.boundsAt(c.x);n.x=Math.max(_.x0+r,Math.min(_.x1-r,c.x)),n.z=Math.max(_.z0+r,Math.min(_.z1-r,c.z))}const d=n.y-n.hy,p=n.y+n.vy*t,u=wh(n.x,n.z,d+.03,e,i,r*.7);if(p-n.hy<=u){n.vy<-1.2&&(s=Math.max(s,Math.min(1,-n.vy/7))),n.y=u+n.hy,n.vy=n.vy<-2.5?-n.vy*.2:0;const _=Math.pow(.004,t);n.vx*=_,n.vz*=_,Math.abs(n.vx)+Math.abs(n.vz)<.05&&n.vy===0&&(n.vx=n.vz=0,n.rest=!0)}else n.y=p;return s}const g_=new lh(-1,1,1,-1,0,1);class x_ extends dn{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}}const v_=new x_;class __{constructor(e){this._mesh=new Ut(v_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const y_="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",b_=`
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
  }`,M_=`
  uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
  vec3 tap(vec2 o) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb, vec3(0.0)), vec3(48.0)); }
  void main() {
    vec3 c = (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(0.95, 1.7, l), 1.0);
  }`,w_=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`;function S_(n,e,t,i){const s={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new ie(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0}},r=M=>new __(new Cs({...M,vertexShader:y_,depthTest:!1,depthWrite:!1})),o=r({uniforms:s,fragmentShader:b_}),l={tDiffuse:{value:null},uTexel:{value:new at}},c={tDiffuse:{value:null},uDir:{value:new at}},a=r({uniforms:l,fragmentShader:M_}),f=r({uniforms:c,fragmentShader:w_}),h=new at;let d=null,p=null,u=[];const _=new Pt(0);function g(){d&&d.dispose();for(const v of u)v.a.dispose(),v.b.dispose();u=[],n.getDrawingBufferSize(h);const M=p.hdr&&!p.ldr?Ui:Zn;d=new jn(h.x,h.y,{type:M,samples:p.msaa});const R=p.bloomFrom||2;if(l.uTexel.value.set(R>1?1/h.x:0,R>1?1/h.y:0),p.bloom)for(let v=0;v<3;v++){const y=Math.max(8,h.x>>v+R),T=Math.max(8,h.y>>v+R),b={type:M,depthBuffer:!1};u.push({a:new jn(y,T,b),b:new jn(y,T,b),w:y,h:T})}}function m(M,R){c.tDiffuse.value=M.texture,c.uDir.value.set(1/R.w,0),n.setRenderTarget(R.b),f.render(n),c.tDiffuse.value=R.b.texture,c.uDir.value.set(0,1/R.h),n.setRenderTarget(R.a),f.render(n)}return{uniforms:s,configure(M){p={...M},g()},resize(){p&&g()},render(){n.setRenderTarget(d),n.setClearColor(_,1),n.clear(),p.prepass,n.render(e,t),s.tDiffuse.value=d.texture,u.length?(l.tDiffuse.value=d.texture,n.setRenderTarget(u[0].a),a.render(n),m(u[0].a,u[0]),m(u[0].a,u[1]),m(u[1].a,u[2]),s.tB0.value=u[0].a.texture,s.tB1.value=u[1].a.texture,s.tB2.value=u[2].a.texture,s.uBloom.value=.75):(s.tB0.value=s.tB1.value=s.tB2.value=d.texture,s.uBloom.value=0),n.setRenderTarget(null),o.render(n)}}}const E_={high:{msaa:2,bloom:!0,hdr:!0,spots:3,shadowSpots:3,shadowSize:1024,points:3,shadowsPerFrame:3,mirror:1,mirrorWorld:!0,prepass:!0,env:!0,uzor:2,sunSteps:24,particles:1,shafts:!0},medium:{msaa:0,bloom:!0,hdr:!0,spots:3,shadowSpots:2,shadowSize:512,points:3,shadowsPerFrame:1,mirror:.5,mirrorWorld:!0,prepass:!0,env:!0,uzor:1,sunSteps:12,particles:.5,shafts:!0},lite:{msaa:0,bloom:!1,hdr:!0,spots:3,shadowSpots:0,shadowSize:512,points:3,shadowsPerFrame:0,mirror:0,mirrorWorld:!0,prepass:!1,habMirror:.5,env:!0,uzor:0,sunSteps:0,particles:.25,shafts:!0}},T_=1920*1080,A_=.75;function R_(n,e,t,i=T_,s=A_){return Math.min(t,Math.max(s,Math.sqrt(i/Math.max(1,n*e))))}const C_={KeyE:"e",KeyF:"f",Space:"jump",KeyQ:"throw",KeyV:"kick"};function P_(n){return{fwd:(n("KeyW")||n("ArrowUp")?1:0)-(n("KeyS")||n("ArrowDown")?1:0),strafe:(n("KeyD")?1:0)-(n("KeyA")?1:0),run:n("ShiftLeft")||n("ShiftRight"),wheel:(n("KeyD")?1:0)-(n("KeyA")?1:0),eHeld:n("KeyE"),crouch:n("KeyC")}}const k_={e:"interact",f:"mode",jump:"jump",throw:"throw",kick:"kick"},Pf={interact:"e",mode:"f",jump:"jump",throw:"throw",kick:"kick"};function L_({coarse:n=!1,mut:e=[]}={}){const t=new Set,i=new Set(e),s={x:0,y:0,sprint:!1,lookX:0,lookY:0,cutter:!1,crouch:!1,crawl:!1,interactHold:!1,throwHold:!1,tool:""},r=new Set;let o=n?"touch":"kbm";const l=[];return{keys:t,touch:s,get device(){return o},setDevice(a){if(!(a!=="touch"&&a!=="kbm")&&!(i.has("nodevswitch")&&o!==a&&l.length)&&a!==o){o=a;for(const f of l)try{f(a)}catch{}}},onDevice(a){l.push(a)},keyDown(a){t.add(a);const f=C_[a];f&&r.add(k_[f])},keyUp(a){t.delete(a)},press(a){r.add(a)},drop(){r.clear(),s.lookX=s.lookY=0},stick(a,f,h=!1){s.x=a,s.y=f,s.sprint=!!h},look(a,f){s.lookX+=a,s.lookY+=f},hold(a,f){a in s&&a!=="tool"&&(s[a]=!!f)},want(a){(a==="cut"||a==="grip")&&(s.tool=a)},reset(){i.has("noreset")||(t.clear(),r.clear(),s.x=s.y=0,s.sprint=!1,s.lookX=s.lookY=0,s.cutter=!1,s.interactHold=!1,s.throwHold=!1,s.tool="")},frame(a,f){const h=p=>t.has(p),d=P_(h);a.fwd=d.fwd,a.strafe=d.strafe,a.run=d.run,a.wheel=d.wheel,a.eHeld=d.eHeld,a.crouch=d.crouch,a.tool="",a.crawl=!1,a.touch=o==="touch",(s.x||s.y)&&(a.fwd=s.y,a.strafe=s.x,a.run=s.sprint,a.wheel=Math.abs(s.x)>.3?Math.sign(s.x):0),(s.lookX||s.lookY)&&(f(s.lookX,s.lookY),s.lookX=s.lookY=0),s.crouch&&(a.crouch=!0),s.crawl&&(a.crawl=!0,a.crouch=!0),s.interactHold&&(a.eHeld=!0),a.throwHeld=h("KeyQ")||!!a.rmb||s.throwHold,s.tool&&(a.tool=s.tool,s.tool=""),s.cutter?(a.fire=!0,a.tool="cut",a.touchFire=!0):a.touchFire&&(a.fire=!1,a.touchFire=!1);for(const p of r)p==="grab"?(a.tool="grip",a.press.add("fire")):Pf[p]&&a.press.add(Pf[p]);return r.clear(),a}}}function I_(n,e,t,i){const s=()=>{t.reset()};n.addEventListener("blur",()=>t.reset()),n.addEventListener("pagehide",s),e.addEventListener("visibilitychange",()=>{e.hidden&&s()})}const kf={dist:.9,drop:.26},Ki={tap:.15,full:.65,kMax:1.3,v0:11.5,vMass:5,up:1.6};function D_(n){const e=Math.max(0,Math.min(1,(n-Ki.tap)/(Ki.full-Ki.tap)));return 1+(Ki.kMax-1)*e}const z_=(n,e=1)=>(Ki.v0-Ki.vMass*n)*e;function N_(n,e,t=1){const i=z_(e,t);return[n[0]*i,n[1]*i+Ki.up,n[2]*i]}function U_({mut:n=[]}={}){const e=new Set(n),t={lastFire:!1,gripFire:!1,gripAt:-1,q:-1,charge:0};return{s:t,sense(i){return i.fireNew=i.fire&&!t.lastFire||i.press.has("fire"),t.lastFire=i.fire,i.fireNew},modes(i,s,r=!0){const o=[];let l=s;return i.press.has("f")&&r&&(l=l==="grip"?"cut":"grip",o.push(l)),i.tool&&r&&l!==i.tool&&!e.has("notouchtool")&&(l=i.tool,o.push(l)),o},grip(i,{able:s=!0,holding:r=!1,t:o=0}={}){const l=s&&i.fireNew,c=!i.fire&&t.gripFire;return t.gripFire=i.fire,l?r?(t.gripAt=-1,"drop"):"take":c&&r&&t.gripAt>=0&&(o-t.gripAt>=.3||e.has("holdgrip"))?"drop":""},took(i){t.gripAt=i,t.q=-1,t.charge=0},throw(i,{holding:s=!1,t:r=0}={}){if(!s)return t.q=-1,t.charge=0,0;if(i.press.has("throw")&&t.q<0&&(t.q=r),t.q<0)return t.charge=0,0;if(i.throwHeld&&!e.has("nocharge"))return t.charge=Math.max(0,Math.min(1,(r-t.q-Ki.tap)/(Ki.full-Ki.tap))),0;const o=e.has("nocharge")?1:D_(r-t.q);return t.q=-1,t.charge=0,o},cutting:(i,s)=>s==="cut"&&!!i.fire,use:i=>!!i.eHeld}}const kl={body:.42,eye:.3,speed:1.15},Ro={hab_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[3,16],y:[2.5,4],z:[3,16]}},shaft_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[2,4],y:[6,12],z:[2,4]}},hold_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[6,12],y:[5,8],z:[4,10]}}},F_=Object.keys(Ro),Ua=["W","E","S","N"],Os={W:"+x",E:"-x",S:"+z",N:"-z"},Ma=n=>n==="W"||n==="E"?"z":"x",sn=(n,e,t,i,s,r,o,l,c)=>({id:n,kind:e,x0:Math.min(t,i),x1:Math.max(t,i),y0:Math.min(s,r),y1:Math.max(s,r),z0:Math.min(o,l),z1:Math.max(o,l),...c});function O_(n,e,t=[]){const i=Ro[n],[s,r,o]=e,l=i.wallT,c=[sn("floor","floor",-l,s+l,-i.floorT,0,-l,o+l),sn("ceil","ceil",-l,s+l,r,r+i.ceilT,-l,o+l)];for(const a of Ua){const f=Ma(a),h=f==="z"?o:s,d=t.filter(M=>M.side===a).sort((M,R)=>M.a0-R.a0),p=(M,R,v,y,T)=>{v-R<1e-4||T-y<1e-4||(a==="W"&&c.push(sn(M,"wall",-l,0,y,T,R,v,{side:a})),a==="E"&&c.push(sn(M,"wall",s,s+l,y,T,R,v,{side:a})),a==="S"&&c.push(sn(M,"wall",R,v,y,T,-l,0,{side:a})),a==="N"&&c.push(sn(M,"wall",R,v,y,T,o,o+l,{side:a})))},u=f==="x"?-l:0,_=f==="x"?h+l:h;let g=u,m=0;for(const M of d)p(`wall${a}${m++}`,g,M.a0,0,r),p(`wall${a}${m++}`,M.a0,M.a1,0,M.y0),p(`wall${a}${m++}`,M.a0,M.a1,M.y1,r),g=M.a1;p(`wall${a}${m++}`,g,_,0,r)}return c}function B_(n,e,t){const i=Ro[n],[s,,r]=e,o=i.wallT,l=i.stub.depth,c=t.y1+.3,a=t.y0||0,f=[],h=_=>`stub_${t.id}_${_}`,d=t.side==="W"||t.side==="S"?-o:t.side==="E"?s+o:r+o,p=t.side==="W"||t.side==="S"?-1:1,u=(_,g,m,M,R,v,y)=>{const[T,b]=[d+p*M,d+p*R];t.side==="W"||t.side==="E"?f.push(sn(h(_),"stub",T,b,v,y,g,m)):f.push(sn(h(_),"stub",g,m,v,y,T,b))};return u("floor",t.a0-.2,t.a1+.2,0,l+.2,a-.2,a),u("ceil",t.a0-.2,t.a1+.2,0,l+.2,c,c+.2),u("l",t.a0-.2,t.a0,0,l,a,c),u("r",t.a1,t.a1+.2,0,l,a,c),u("end",t.a0-.2,t.a1+.2,l,l+.2,a,c),f}const Ll={cutRate:1,blastK:3.2},Gn=(n,e)=>({type:"integer",minimum:n,maximum:e}),Mi=(n,e)=>({type:"number",minimum:n,maximum:e}),Lf={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},Il={type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},Jn=(n,e)=>e===90||e===270?[n[1],n[0]]:n;function Jr(n,e,t,i,s,r,o){const[l,,c]=n.size;return e==="W"?{x0:0,x1:o,z0:t,z1:i,y0:s,y1:r}:e==="E"?{x0:l-o,x1:l,z0:t,z1:i,y0:s,y1:r}:e==="S"?{x0:t,x1:i,z0:0,z1:o,y0:s,y1:r}:{x0:t,x1:i,z0:c-o,z1:c,y0:s,y1:r}}function Zr(n,e,t,i){const[s,,r]=n.size;return e==="W"?[i,t]:e==="E"?[s-i,t]:e==="S"?[t,i]:[t,r-i]}const cn=(n,e)=>(n+e)/2,hu={crate:{mount:"floor",cells:n=>n.size==="large"?[2,2]:[1,1],key:!1,params:{color:{type:"string",enum:["orange","teal","white"]},size:{type:"string",enum:["small","large"]}},compile(n,e){const t=n.size==="large",i=t?2:1,s=(n.at[0]+i/2)*e.G,r=(n.at[1]+i/2)*e.G,o=t?.42:.22;return{parts:[{id:n.id,prefab:n.id,kind:t?"crateL":"crate",shape:"box",h:[o,o,o],p:[s,o,r],yaw:0,mass:t?30:8,free:!0,mat:n.color||"orange"}]}}},shelf:{mount:"floor",cells:n=>Jn([n.width||3,1],n.rot||0),key:!1,params:{width:Gn(2,4),levels:Gn(2,4),load:Gn(0,6),color:{type:"string",enum:["steel","steelDark","orange"]}},compile(n,e){const[t,i]=Jn([n.width||3,1],n.rot||0),s=e.G,r=n.levels||3,o=.55,l=.12+r*o,c=n.at[0]*s+.03,a=(n.at[0]+t)*s-.03,f=n.at[1]*s+.03,h=(n.at[1]+i)*s-.03,d=.04,p=[],u=[],_=[];for(const[v,y]of[[c,f],[a-d,f],[c,h-d],[a-d,h-d]])p.push(sn(`${n.id}.post${p.length}`,"shelf",v,v+d,0,l,y,y+d,{prefab:n.id,mat:n.color||"steel"}));const g=[];for(let v=0;v<r;v++){const y=.1+v*o,T=`${n.id}.plank${v}`;g.push(y+.03),u.push({id:T,prefab:n.id,kind:"plank",shape:"box",h:[(a-c)/2,.015,(h-f)/2],p:[(c+a)/2,y+.015,(f+h)/2],yaw:0,mass:4*Math.max(t,i)/2,free:!1,mat:"steelDark"}),[[c,f],[a,f],[c,h],[a,h]].forEach(([b,E],k)=>_.push({id:`${T}.w${k}`,prefab:n.id,a:T,b:"world",at:[b,y+.015,E],strength:.8,kind:"weld"}))}const m=t>=i?"x":"z",M=Math.max(t,i),R=.16;for(let v=0;v<Math.min(n.load||0,M*r);v++){const y=Math.floor(v/M),T=v%M,b=(T+.5)*s+(m==="x"?n.at[0]*s:n.at[1]*s),E=m==="x"?(f+h)/2:(c+a)/2;u.push({id:`${n.id}.box${v}`,prefab:n.id,kind:"crate",shape:"box",h:[R,R,R],p:m==="x"?[b,g[y]+R,E]:[E,g[y]+R,b],yaw:0,mass:5,free:!0,mat:["orange","teal","white"][v%3]})}return{statics:p,parts:u,joints:_}}},sheet:{mount:"wall",cells:n=>n.size||[2,2],key:!1,params:{size:{type:"array",prefixItems:[Gn(1,4),Gn(1,3)],minItems:2,maxItems:2},mat:{type:"string",enum:["steel","steelDark","white","teal"]},strength:Mi(.5,3)},compile(n,e){const[t,i]=n.size||[2,2],s=e.G,r=n.at[0]*s+.02,o=(n.at[0]+t)*s-.02,l=n.at[1]*s+.02,c=(n.at[1]+i)*s-.02,a=.012,f=.02+a,[h,,d]=e.size,p=cn(r,o),u=cn(l,c),_=Ma(n.wall),g=n.strength??.8,m={W:[f,p],E:[h-f,p],S:[p,f],N:[p,d-f]}[n.wall],M=(y,T)=>({W:[f,T,y],E:[h-f,T,y],S:[y,T,f],N:[y,T,d-f]})[n.wall],R=[{id:n.id,prefab:n.id,kind:"sheet",shape:"box",h:_==="z"?[a,(c-l)/2,(o-r)/2]:[(o-r)/2,(c-l)/2,a],p:[m[0],u,m[1]],yaw:0,mass:Math.max(2,(o-r)*(c-l)*9),free:!1,mat:n.mat||"steel"}],v=[[r+.05,l+.05],[o-.05,l+.05],[r+.05,c-.05],[o-.05,c-.05]].map(([y,T],b)=>({id:`${n.id}.r${b}`,prefab:n.id,a:n.id,b:"world",at:M(y,T),strength:g,kind:"rivet"}));return{parts:R,joints:v}}},offcuts:{mount:"floor",cells:n=>Jn([2,1],n.rot||0),key:!0,params:{rods:Gn(0,12),sheets:Gn(0,4)},compile(n,e){const[t,i]=Jn([2,1],n.rot||0),s=e.G,r=t>i,o=(n.at[0]+t/2)*s,l=(n.at[1]+i/2)*s,c=[],a=3;for(let h=0;h<(n.rods??6);h++){const d=Math.floor(h/a),p=(h%a-(a-1)/2)*.12,u=.031+d*.062;c.push({id:`${n.id}.rod${h}`,prefab:n.id,kind:"rod",shape:"box",h:r?[.32,.03,.03]:[.03,.03,.32],p:r?[o,u,l+p]:[o+p,u,l],yaw:0,mass:2,free:!0,mat:"steelDark"})}const f=Math.ceil((n.rods??6)/a)*.062+.002;for(let h=0;h<(n.sheets||0);h++){const p=f+.012+h*.025;c.push({id:`${n.id}.sheet${h}`,prefab:n.id,kind:"sheet",shape:"box",h:r?[.36,.012,.2]:[.2,.012,.36],p:[o,p,l],yaw:0,mass:3,free:!0,mat:h%2?"white":"steel"})}return{parts:c,keys:[{id:n.id,at:[o,.1,l]}]}}},pallet:{mount:"floor",cells:()=>[2,2],key:!1,params:{load:Gn(0,4)},compile(n,e){const t=e.G,i=(n.at[0]+1)*t,s=(n.at[1]+1)*t,r=.07,o=[{id:n.id,prefab:n.id,kind:"pallet",shape:"box",h:[.47,r,.47],p:[i,r,s],yaw:0,mass:18,free:!0,mat:"wood"}];return[[-1,-1],[1,-1],[-1,1],[1,1]].slice(0,n.load||0).forEach(([l,c],a)=>o.push({id:`${n.id}.box${a}`,prefab:n.id,kind:"crate",shape:"box",h:[.2,.2,.2],p:[i+l*.23,2*r+.2,s+c*.23],yaw:0,mass:6,free:!0,mat:["teal","white","orange","teal"][a]})),{parts:o}}},pipe:{mount:"wall",cells:n=>[n.len||4,1],key:!1,params:{len:Gn(2,32),r:{type:"number",enum:[.04,.06,.1]},mat:{type:"string",enum:["steel","copper","steelDark"]}},compile(n,e){const t=e.G,i=n.r||.06,s=n.at[0]*t,r=(n.at[0]+(n.len||4))*t,o=(n.at[1]+.5)*t,l=i+.05,c=Jr(e,n.wall,s,r,o-i,o+i,l+i);return{statics:[sn(n.id,"pipe",c.x0,c.x1,c.y0,c.y1,c.z0,c.z1,{prefab:n.id,r:i,off:l,mat:n.mat||"steel",side:n.wall,a0:s,a1:r,y:o})]}}},vent:{mount:"wall",cells:()=>[1,1],key:!0,params:{},compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,[r,,o]=e.size,l=Zr(e,n.wall,i,.8),c={W:[0,s,i],E:[r,s,i],S:[i,s,0],N:[i,s,o]}[n.wall];return{panels:[{id:n.id,room:"",face:Os[n.wall],x:c[0],y:c[1],z:c[2],depth:e.kit.niche.wall,panel:"vent"}],keys:[{id:n.id,at:[l[0],s,l[1]],face:Os[n.wall]}]}}},gas_tank:{mount:"floor",cells:()=>[1,1],key:!0,params:{content:{type:"string",enum:["O2","N2","H2"]},charge:Mi(.5,2),fuse:Mi(.5,3)},required:["content"],compile(n,e){const t=(n.at[0]+.5)*e.G,i=(n.at[1]+.5)*e.G;return{parts:[{id:n.id,prefab:n.id,kind:"tank",shape:"cyl",h:[.12,.32,.12],p:[t,.32,i],yaw:0,mass:12,free:!0,mat:n.content,tank:{charge:n.charge??1,fuse:n.fuse??1.2,radius:4.5}}],keys:[{id:n.id,at:[t,.5,i]}]}}},table_cuttable:{mount:"floor",cells:n=>n.size||[3,2],key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:4},minItems:2,maxItems:2},strength:Mi(.5,3),top:{type:"string",enum:["white","steel"]}},compile(n,e){const[t,i]=Jn(n.size||[3,2],n.rot||0),s=e.G,r=n.at[0]*s+.05,o=(n.at[0]+t)*s-.05,l=n.at[1]*s+.05,c=(n.at[1]+i)*s-.05,a=.76,f=.05,h=cn(r,o),d=cn(l,c),p=a-f,u=n.strength??1.2,_=[{id:n.id+".top",prefab:n.id,kind:"top",shape:"box",h:[(o-r)/2,f/2,(c-l)/2],p:[h,a-f/2,d],yaw:0,mass:14,free:!1,mat:n.top||"white"}],g=[];return[[r+.08,l+.08],[o-.08,l+.08],[r+.08,c-.08],[o-.08,c-.08]].forEach(([m,M],R)=>{const v=`${n.id}.leg${R}`;_.push({id:v,prefab:n.id,kind:"leg",shape:"box",h:[.03,p/2,.03],p:[m,p/2,M],yaw:0,mass:2,free:!1,mat:"steelDark"}),g.push({id:`${n.id}.cut${R}`,prefab:n.id,a:n.id+".top",b:v,at:[m,p,M],strength:u,kind:"weld"})}),{parts:_,joints:g,keys:[{id:n.id,at:[h,a,d]}]}}},cabinet:{mount:"floor",cells:()=>[2,1],key:!0,params:{color:{type:"string",enum:["white","teal","steel"]},strength:Mi(.5,3)},compile(n,e){const t=n.rot||0,[i,s]=Jn([2,1],t),r=e.G,o=1.9,l=n.strength??1.5,c=n.at[0]*r+.02,a=(n.at[0]+i)*r-.02,f=n.at[1]*r+.02,h=(n.at[1]+s)*r-.02,d={0:"+z",90:"+x",180:"-z",270:"-x"}[t],p=d[1]==="z"?"x":"z",u=d[0]==="+"?1:-1,_=.03,g=.003,m=.025,M=.05,R=.03,v=p==="x"?c:f,y=p==="x"?a:h,T=cn(v,y),b=d==="+z"?h:d==="-z"?f:d==="+x"?a:c,E=d==="+z"?f:d==="-z"?h:d==="+x"?c:a,k=b-u*(_+g),I=[],D=n.color==="teal"?"teal":n.color==="steel"?"steel":"white",z=(de,Pe,Ue,se,ze,Be,Ye,We)=>I.push(p==="x"?sn(de,"cabinet",Pe,Ue,se,ze,Be,Ye,{prefab:n.id,mat:We}):sn(de,"cabinet",Be,Ye,se,ze,Pe,Ue,{prefab:n.id,mat:We})),X=[],N=[],H=.002,te=(de,Pe,Ue,se,ze,Be,Ye,We,Ze,mt)=>{const[Qe,gt]=[Math.min(Ye,We),Math.max(Ye,We)],xt=(et,nt,Je)=>p==="x"?[et,nt,Je]:[Je,nt,et],Fe=xt((se-Ue)/2-H,(Be-ze)/2-H,(gt-Qe)/2-H),qe=xt(cn(Ue,se),cn(ze,Be),cn(Qe,gt));X.push({id:de,prefab:n.id,kind:Pe,shape:"box",h:Fe,p:qe,yaw:0,mass:Math.max(1.5,+(8*Fe[0]*Fe[1]*Fe[2]*600).toFixed(1)),free:!1,mat:Ze}),mt.forEach(([et,nt,Je],bt)=>N.push({id:`${de}.d${bt}`,prefab:n.id,a:de,b:"world",at:xt(et,nt,Je),strength:l*.5,kind:"dowel"}))},j=E+u*m,_e=(de,Pe)=>de.flatMap(Ue=>Pe.map(se=>[Ue,se])),oe=.05;te(`${n.id}.back`,"side",v,y,0,o,E,j,"steelDark",_e([v+oe,y-oe],[oe,o-oe]).map(([de,Pe])=>[de,Pe,j])),te(`${n.id}.l`,"side",v,v+m,0,o,j,k,D,_e([oe,o-oe],[j+u*oe,k-u*oe]).map(([de,Pe])=>[v,de,Pe])),te(`${n.id}.r`,"side",y-m,y,0,o,j,k,D,_e([oe,o-oe],[j+u*oe,k-u*oe]).map(([de,Pe])=>[y,de,Pe])),te(`${n.id}.bottom`,"side",v+m,y-m,0,.08,j,k,D,_e([v+m+oe,y-m-oe],[j+u*oe,k-u*oe]).map(([de,Pe])=>[de,.08,Pe])),te(`${n.id}.top`,"side",v+m,y-m,o-m,o,j,k,D,_e([v+m+oe,y-m-oe],[j+u*oe,k-u*oe]).map(([de,Pe])=>[de,o,Pe]));for(const[de,Pe]of[.65,1.25].entries())te(`${n.id}.shelf${de}`,"plank",v+m,y-m,Pe,Pe+.024,j+u*R,k-u*R,"wood",_e([v+m+.04,y-m-.04],[j+u*(R+.03),k-u*(R+.03)]).map(([Ue,se])=>[Ue,Pe+.024,se]));z(`${n.id}.bl`,v+m,v+M,.08,o-m,j,j+u*R,"steel"),z(`${n.id}.br`,y-M,y-m,.08,o-m,j,j+u*R,"steel"),z(`${n.id}.bt`,v+M,y-M,o-M,o-m,j,j+u*R,"steel"),z(`${n.id}.fl`,v+m,v+M,.08,o-m,k-u*R,k,"steel"),z(`${n.id}.fr`,y-M,y-m,.08,o-m,k-u*R,k,"steel"),z(`${n.id}.ft`,v+M,y-M,o-M,o-m,k-u*R,k,"steel"),[[v,T,0],[T,y,1]].forEach(([de,Pe,Ue])=>{const se=(Pe-de)/2-.004,ze=cn(de,Pe),Be=Ue===0?de+.004:Pe-.004,Ye=o/2-.03,We=k+u*(g+_/2),Ze=k+u*(g+_),mt=p==="x"?[ze,o/2,We]:[We,o/2,ze],Qe=p==="x"?[Be,o/2,Ze]:[Ze,o/2,Be],gt=`${n.id}.leaf${Ue}`;X.push({id:gt,prefab:n.id,kind:"leaf",shape:"box",h:p==="x"?[se,Ye,_/2]:[_/2,Ye,se],p:mt,yaw:0,mass:3,free:!1,mat:n.color||"white",hinge:{at:Qe,side:Ue,along:p,sg:u,ys:[-Ye+.22,0,Ye-.22]}});for(const[xt,Fe]of[-Ye+.22,0,Ye-.22].entries())N.push({id:`${n.id}.hinge${Ue}.${xt}`,prefab:n.id,a:gt,b:"world",at:[Qe[0],Qe[1]+Fe,Qe[2]],strength:l*.5,kind:"hinge"})});const ye=d[1]==="z"?[cn(c,a),k+u*.8]:[k+u*.8,cn(f,h)];return{statics:I,parts:X,joints:N,keys:[{id:n.id,at:[ye[0],1,ye[1]],face:d}],opens:[{id:n.id,leaves:X.filter(de=>de.hinge).map(de=>de.id),face:d}]}}},trap_hatch:{mount:"floor",cells:()=>[2,2],key:!0,params:{number:Gn(100,999)},required:["number"],compile(n,e){const t=e.G,i=n.at[0]*t,s=n.at[1]*t,r=i+2*t,o=s+2*t;return{hatches:[{id:n.id,number:n.number,x0:i+.05,x1:r-.05,z0:s+.05,z1:o-.05}],keys:[{id:n.id,at:[cn(i,r),.05,cn(s,o)]}]}}},breaker:{mount:"wall",cells:()=>[1,2],key:!0,net:"source",params:{on:{type:"boolean"}},compile(n,e){const t=e.G,i=n.at[0]*t+.05,s=(n.at[0]+1)*t-.05,r=n.at[1]*t,o=r+2*t-.1,l=Jr(e,n.wall,i,s,r,o,.14),c=Zr(e,n.wall,cn(i,s),.9);return{statics:[sn(n.id,"breaker",l.x0,l.x1,l.y0,l.y1,l.z0,l.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"breaker",on:n.on!==!1}},keys:[{id:n.id,at:[c[0],cn(r,o),c[1]],face:Os[n.wall]}]}}},screen:{mount:"wall",cells:n=>n.size||[2,1],key:!0,net:"consumer",text:["text"],params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:4},minItems:2,maxItems:2},text:Lf},required:["text"],compile(n,e){const[t,i]=n.size||[2,1],s=e.G,r=n.at[0]*s+.03,o=(n.at[0]+t)*s-.03,l=n.at[1]*s+.03,c=(n.at[1]+i)*s-.03,a=Jr(e,n.wall,r,o,l,c,.05),f=Zr(e,n.wall,cn(r,o),1.1);return{statics:[sn(n.id,"screen",a.x0,a.x1,a.y0,a.y1,a.z0,a.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"screen"}},texts:[{id:n.id,key:n.text,kind:"screen",w:o-r,h:c-l}],keys:[{id:n.id,at:[f[0],cn(l,c),f[1]],face:Os[n.wall]}]}}},note:{mount:"wall",cells:()=>[1,1],key:!0,text:["text"],params:{text:Lf},required:["text"],compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,r=Jr(e,n.wall,i-.105,i+.105,s-.15,s+.15,.01),o=Zr(e,n.wall,i,.8);return{statics:[sn(n.id,"note",r.x0,r.x1,r.y0,r.y1,r.z0,r.z1,{prefab:n.id,thin:!0})],texts:[{id:n.id,key:n.text,kind:"note"}],keys:[{id:n.id,at:[o[0],s,o[1]],face:Os[n.wall]}]}}},window:{mount:"wall",cells:n=>n.size||[3,2],key:!0,hole:!0,params:{size:{type:"array",prefixItems:[Gn(2,6),Gn(2,4)],minItems:2,maxItems:2},strength:Mi(.5,4)},compile(n,e){const[t,i]=n.size||[3,2],s=e.G,r=n.at[0]*s,o=(n.at[0]+t)*s,l=n.at[1]*s,c=(n.at[1]+i)*s,a=e.kit.wallT,f=Jr(e,n.wall,r,o,l,c,0),h=Zr(e,n.wall,cn(r,o),1),d={W:[-a/2,null],E:[e.size[0]+a/2,null],S:[null,-a/2],N:[null,e.size[2]+a/2]}[n.wall],p=d[0]!==null?sn(n.id,"glass",d[0]-.02,d[0]+.02,l,c,r,o,{prefab:n.id}):sn(n.id,"glass",r,o,l,c,d[1]-.02,d[1]+.02,{prefab:n.id});return{holes:[{side:n.wall,a0:r,a1:o,y0:l,y1:c,id:n.id}],statics:[p],windows:[{id:n.id,side:n.wall,a0:r,a1:o,y0:l,y1:c,strength:n.strength??2,at:[cn(f.x0,f.x1),cn(l,c),cn(f.z0,f.z1)]}],keys:[{id:n.id,at:[h[0],cn(l,c),h[1]],face:Os[n.wall]}]}}},lamp:{mount:"ceil",cells:n=>Jn([1,2],n.rot||0),net:"consumer",params:{color:{type:"string",enum:["cool","warm"]},power:Mi(.5,3)},compile(n,e){const[t,i]=Jn([1,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,o=(n.at[1]+i/2)*s,l=e.size[1];return{nodes:{[n.id]:{kind:"lamp"}},lights:[{id:n.id,kind:"spot",pos:[r,l-.12,o],to:[r,0,o],color:n.color==="warm"?16765600:14083839,power:14*(n.power??1.2)*Math.max(1,(l/3)**1.5),dist:Math.max(9,l+4),angle:l>5?.6:1.05,penumbra:.7}],fixtures:[{id:n.id,x:r,z:o,w:t*s-.16,l:i*s-.16,y:l}]}}},lift:{mount:"floor",cells:n=>Jn(n.size||[3,3],n.rot||0),net:"consumer",key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:6},minItems:2,maxItems:2},top:Mi(1,6),speed:Mi(.2,1),button:Il},required:["top","button"],compile(n,e){const[t,i]=Jn(n.size||[3,3],n.rot||0),s=e.G,r=n.at[0]*s+.04,o=(n.at[0]+t)*s-.04,l=n.at[1]*s+.04,c=(n.at[1]+i)*s-.04,a=cn(r,o),f=cn(l,c),h=.06,d=(n.button[0]+.5)*s,p=(n.button[1]+.5)*s;return{nodes:{[n.id]:{kind:"lift"}},parts:[{id:n.id,prefab:n.id,kind:"lift",shape:"box",h:[(o-r)/2,h/2,(c-l)/2],p:[a,h/2,f],yaw:0,mass:300,free:!1,mat:"yellow",lift:{y0:h/2,y1:n.top+h/2,speed:n.speed??.45}}],statics:[sn(n.id+".btn","button",d-.07,d+.07,0,1.15,p-.07,p+.07,{prefab:n.id,lift:n.id})],keys:[{id:n.id,at:[a,.4,f]},{id:n.id+".btn",at:[d,1.05,p]}]}}},duct:{mount:"wall",cells:n=>[Math.ceil((1+Math.ceil(n.top/.25)*.42+1)/.5),Math.ceil((n.top+.75)/.5)],key:!0,params:{top:Mi(1,5)},required:["top"],compile(n,e){const t=e.G,[i,,s]=e.size,r=e.kit.wallT,o=.8,l=.7,c=.25,a=.42,f=.9,h=Math.ceil(n.top/c),d=n.top/h,p=n.at[0]*t,u=p+.05,_=u+f+.1,g=_+h*a,m=g+f+.1,M=Ma(n.wall),R={W:0,E:i,S:0,N:s}[n.wall],v=n.wall==="W"||n.wall==="S"?-1:1,y=X=>R+v*X,T=(X,N,H,te,j,_e,oe,ye,de)=>{const Pe=[y(oe),y(ye)].sort((Ue,se)=>Ue-se);return M==="z"?sn(`${n.id}.${X}`,N,Pe[0],Pe[1],j,_e,H,te,{prefab:n.id,...de}):sn(`${n.id}.${X}`,N,H,te,j,_e,Pe[0],Pe[1],{prefab:n.id,...de})},b=[],E=[],k=[],I=[[u-.05,_,0],...[...Array(h).keys()].map(X=>[_+X*a,_+(X+1)*a,(X+1)*d]),[g,m+.05,n.top]];I.forEach(([X,N,H],te)=>{b.push(T("f"+te,"ductwall",X,N,H-.06,H,r,r+o,{draw:"steelDark"})),b.push(T("c"+te,"ductwall",X,N,H+l,H+l+.06,r,r+o,{draw:"steelDark"}))}),b.push(T("e0","ductwall",u-.11,u-.05,0,l+.06,r,r+o,{draw:"steelDark"}),T("e1","ductwall",m+.05,m+.11,n.top,n.top+l+.06,r,r+o,{draw:"steelDark"})),b.push(T("far0","outerwall",u+f,m+.11,0,n.top+l+.06,r+o,r+o+.06,{draw:"steel"}),T("far1","outerwall",u-.11,u+f,l,n.top+l+.06,r+o,r+o+.06,{draw:"steel"})),I.forEach(([X,N,H],te)=>{H>.06&&b.push(T("u"+te,"outerwall",X,N,0,H-.06,r,r+o+.06))});const D=(X,N,H,te,j,_e,oe,ye,de,Pe,Ue)=>{const se=(H+te)/2,ze=(j+_e)/2,Be=y(oe),Ye=M==="z"?[ye/2,(_e-j)/2,(te-H)/2]:[(te-H)/2,(_e-j)/2,ye/2];E.push({id:`${n.id}.${X}`,prefab:n.id,kind:N,shape:"box",h:Ye,p:M==="z"?[Be,ze,se]:[se,ze,Be],yaw:0,mass:Ue,free:!1,mat:de}),Pe&&[[H+.06,j+.06],[te-.06,j+.06],[H+.06,_e-.06],[te-.06,_e-.06]].forEach(([We,Ze],mt)=>k.push({id:`${n.id}.${X}.r${mt}`,prefab:n.id,a:`${n.id}.${X}`,b:"world",at:M==="z"?[Be,Ze,We]:[We,Ze,Be],strength:.8,kind:Pe}))};D("cover","sheet",u,u+f,.02,l,.012,.024,"steel","rivet",6),D("pad","pad",u+.02,u+f-.02,.04,l-.02,r/2,.08,"pad","clip",1.2),D("inner","sheet",u,u+f,.02,l,r-.012,.024,"steelDark","rivet",6),D("outer","outersheet",u-.05,u+f,0,l,r+o+.03,.04,"steel","rivet",12),D("grille","grille",g+.05,g+f,n.top+.02,n.top+l,.012,.024,"steelDark","rivet",4);for(let X=u+.5;X<m;X+=1){const N=I.reduce((H,te)=>X>=te[0]&&X<te[1]?te[2]:H,0);b.push(T("m"+Math.round(X*10),"ductlamp",X-.05,X+.05,N+l-.03,N+l,r+o-.08,r+o-.02,{draw:"emerg"}))}const z=[T("void","void",u-.05,m+.05,0,n.top+l,0,r+o)].map(({id:X,x0:N,x1:H,y0:te,y1:j,z0:_e,z1:oe})=>({id:X,x0:N,x1:H,y0:te,y1:j,z0:_e,z1:oe}));return{statics:b,parts:E,joints:k,voids:z,holes:[{side:n.wall,a0:u,a1:u+f,y0:0,y1:l,id:n.id+".in"},{side:n.wall,a0:g+.05,a1:g+f,y0:n.top,y1:n.top+l,id:n.id+".out"}],keys:[{id:n.id,at:M==="z"?[y(-.3),.4,u+f/2]:[u+f/2,.4,y(-.3)]}]}}},gallery:{mount:"wall",cells:()=>[0,0],key:!0,params:{len:Gn(2,32),depth:Gn(2,6),gaps:{type:"array",maxItems:4,items:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2}},stub:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},down:Mi(.5,2),intact:{type:"boolean"}},required:["len","depth"],compile(n,e){const t=e.G,[i,,s]=e.size,r=Ma(n.wall),o=n.at[0]*t,l=(n.at[0]+n.len)*t,c=n.at[1]*t,a=n.depth*t,f=.15,h={W:1,E:-1,S:1,N:-1}[n.wall],d={W:0,E:i,S:0,N:s}[n.wall],p=d+h*a,u=Math.min(d,p),_=Math.max(d,p),g=(y,T,b,E,k,I,D,z,X)=>r==="z"?sn(`${n.id}.${y}`,T,D,z,k,I,b,E,{prefab:n.id,...X}):sn(`${n.id}.${y}`,T,b,E,k,I,D,z,{prefab:n.id,...X}),m=[g("deck","gallery",o,l,c-f,c,u,_,{draw:"floor"})];for(let y=o+.4;y<l;y+=2)m.push(g("post"+Math.round(y*10),"gallery",y-.06,y+.06,0,c-f,p-h*.12-.06,p-h*.12+.06,{draw:"steelDark"}));const M=(n.gaps||[]).map(([y,T])=>[y*t,T*t]).sort((y,T)=>y[0]-T[0]);let R=o;const v=(y,T)=>{T-y>.05&&m.push(g("rail"+Math.round(y*10),"rail",y,T,c,c+1,p-.03,p+.03,{draw:"steel"}))};for(const[y,T]of M)v(R,y),R=T;if(v(R,l),n.stub&&n.intact){const y=n.stub[0]*t,T=n.stub[1]*t,b=Math.ceil(c/.25);for(let E=1;E<b;E++){const k=c-E*c/b,I=p+h*.3*(E-1),D=p+h*.3*E;m.push(g("step"+E,"stairstub",y,T,0,k,Math.min(I,D),Math.max(I,D),{draw:"steelDark"}))}}if(n.stub){const y=n.stub[0]*t,T=n.stub[1]*t,b=n.down??1;for(let E=0;E<3;E++){const k=c-(E+1)*b/3,I=p+h*(.3*E),D=p+h*(.3*(E+1));m.push(g("stub"+E,"stairstub",y,T,k-.05,k,Math.min(I,D),Math.max(I,D),{draw:"steelDark"}))}}return{statics:m,keys:[{id:n.id,at:r==="z"?[(u+_)/2,c+.5,(o+l)/2]:[(o+l)/2,c+.5,(u+_)/2],high:c}]}}},coldbox:{mount:"floor",cells:n=>Jn(n.size||[2,4],n.rot||0),key:!1,params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:8},minItems:2,maxItems:2}},compile(n,e){const[t,i]=Jn(n.size||[2,4],n.rot||0),s=e.G;return{statics:[sn(n.id,"coldbox",n.at[0]*s,(n.at[0]+t)*s,0,e.size[1],n.at[1]*s,(n.at[1]+i)*s,{prefab:n.id,draw:"white"})]}}},stair_debris:{mount:"floor",cells:n=>Jn([4,2],n.rot||0),key:!1,params:{count:Gn(1,3)},compile(n,e){const[t,i]=Jn([4,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,o=(n.at[1]+i/2)*s,l=t>=i,c=[];for(let a=0;a<(n.count??2);a++)c.push({id:`${n.id}.f${a}`,prefab:n.id,kind:"flight",shape:"box",h:l?[.85,.04,.3]:[.3,.04,.85],p:[r,.04+a*.081,o+(a-.5)*.08],yaw:0,mass:14,free:!0,mat:"steelDark"});return{parts:c}}},cable:{mount:"path",key:!1,net:"conductor",params:{path:{type:"array",items:Il,minItems:2,maxItems:32},under:{type:"string",enum:["floor"]},broken:Il},required:["path"],compile(n,e){const t=e.G,i=n.path.map(([r,o])=>[(r+.5)*t,-.16,(o+.5)*t]),s=n.broken?[(n.broken[0]+.5)*t,-.16,(n.broken[1]+.5)*t]:null;return{nodes:{[n.id]:{kind:"cable"}},cables:[{id:n.id,pts:i,broken:s}]}}}},H_=Object.keys(hu),G_={floor_plate:["+y"],wall_plate:["+x","-x","+z","-z"],ceil_plate:["-y"]},V_=["slide","none","sealed","hermetic"],hn={w:.5,niche:.4,bolt:.035,boltCut:1,weld:2,seat:.25,seatOut:.7},W_=[{id:"pn_airlock_1",room:"airlock",face:"+y",x:-.05,y:0,z:3.35,depth:.35},{id:"pn_airlock_2",room:"airlock",face:"+y",x:-1.05,y:0,z:1.1,depth:.35},{id:"pn_airlock_3",room:"airlock",face:"+y",x:-1.05,y:0,z:5.6,depth:.35},{id:"pn_airlock_4",room:"airlock",face:"-y",x:.95,y:2.5,z:1.35,depth:.35},{id:"pn_airlock_5",room:"airlock",face:"-y",x:.95,y:2.5,z:5.35,depth:.35},{id:"pn_airlock_6",room:"airlock",face:"-y",x:-1.05,y:2.5,z:2.35,depth:.35},{id:"pn_corridor_1",room:"corridor",face:"+y",x:-.05,y:0,z:-20.05,depth:.35},{id:"pn_corridor_2",room:"corridor",face:"+y",x:-1.55,y:0,z:-.55,depth:.35},{id:"pn_corridor_3",room:"corridor",face:"+y",x:-1.55,y:0,z:-39.55,depth:.35},{id:"pn_corridor_4",room:"corridor",face:"-x",x:2,y:1.55,z:-10.05,depth:.32},{id:"pn_corridor_5",room:"corridor",face:"+x",x:-2,y:1.55,z:-29.8,depth:.32},{id:"pn_corridor_6",room:"corridor",face:"-x",x:2,y:1.55,z:-34.55,depth:.32},{id:"pn_corridor_7",room:"corridor",face:"+x",x:-2,y:1.55,z:-6.05,depth:.32},{id:"pn_corridor_8",room:"corridor",face:"-y",x:-1.55,y:3,z:-14.55,depth:.35},{id:"pn_hab_1",room:"hab",face:"+y",x:6.85,y:0,z:-10.4,depth:.35},{id:"pn_hab_2",room:"hab",face:"+y",x:3.1,y:0,z:-5.15,depth:.35},{id:"pn_hab_3",room:"hab",face:"+y",x:10.85,y:0,z:-5.65,depth:.35},{id:"pn_hab_4",room:"hab",face:"-x",x:11.4,y:1.55,z:-15.15,depth:.32},{id:"pn_hab_5",room:"hab",face:"+z",x:3.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_6",room:"hab",face:"-x",x:11.4,y:1.55,z:-10.4,depth:.32},{id:"pn_hab_7",room:"hab",face:"+z",x:7.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_8",room:"hab",face:"-y",x:2.85,y:2.8,z:-9.4,depth:.35},{id:"pn_comm_1",room:"comm",face:"+y",x:14,y:0,z:-8.15,depth:.35},{id:"pn_comm_2",room:"comm",face:"+y",x:15.75,y:0,z:-10.15,depth:.35},{id:"pn_comm_3",room:"comm",face:"+y",x:12.75,y:0,z:-6.15,depth:.35},{id:"pn_comm_4",room:"comm",face:"-x",x:16.4,y:1.55,z:-6.15,depth:.32},{id:"pn_comm_5",room:"comm",face:"+x",x:11.8,y:1.55,z:-10.15,depth:.32},{id:"pn_comm_6",room:"comm",face:"+x",x:11.8,y:1.55,z:-6.65,depth:.32},{id:"pn_comm_7",room:"comm",face:"-y",x:14,y:2.8,z:-10.15,depth:.35},{id:"pn_bay_1",room:"bay",face:"+y",x:7.85,y:0,z:-24.3,depth:.35},{id:"pn_bay_2",room:"bay",face:"+y",x:15.85,y:0,z:-17.55,depth:.35},{id:"pn_bay_3",room:"bay",face:"+y",x:15.85,y:0,z:-30.55,depth:.35},{id:"pn_bay_4",room:"bay",face:"-z",x:2.85,y:1.55,z:-17,depth:.32},{id:"pn_bay_5",room:"bay",face:"+z",x:2.85,y:1.55,z:-31,depth:.32},{id:"pn_bay_6",room:"bay",face:"+z",x:9.35,y:1.55,z:-31,depth:.32},{id:"pn_bay_7",room:"bay",face:"-z",x:9.35,y:1.55,z:-17,depth:.32},{id:"pn_store_1",room:"store",face:"+y",x:22.75,y:0,z:-24.05,depth:.35},{id:"pn_store_2",room:"store",face:"+y",x:28.25,y:0,z:-29.55,depth:.35},{id:"pn_store_3",room:"store",face:"+y",x:27.25,y:0,z:-18.55,depth:.35},{id:"pn_store_4",room:"store",face:"-x",x:28.8,y:1.55,z:-21.8,depth:.32},{id:"pn_store_5",room:"store",face:"-x",x:28.8,y:1.55,z:-26.55,depth:.32},{id:"pn_store_6",room:"store",face:"-x",x:28.8,y:1.55,z:-19.55,depth:.32},{id:"pn_store_7",room:"store",face:"-x",x:28.8,y:1.55,z:-17.55,depth:.32},{id:"pn_mind_1",room:"mind",face:"+y",x:23.15,y:0,z:-13.65,depth:.35},{id:"pn_mind_2",room:"mind",face:"+y",x:20.65,y:0,z:-15.65,depth:.35},{id:"pn_mind_3",room:"mind",face:"+y",x:25.15,y:0,z:-11.15,depth:.35},{id:"pn_mind_4",room:"mind",face:"-x",x:26.2,y:1.55,z:-16.15,depth:.32},{id:"pn_mind_5",room:"mind",face:"+x",x:20.2,y:1.55,z:-12.15,depth:.32},{id:"pn_mind_6",room:"mind",face:"-x",x:26.2,y:1.55,z:-12.65,depth:.32},{id:"pn_mind_7",room:"mind",face:"+x",x:20.2,y:1.55,z:-13.9,depth:.32},{id:"pn_mind_8",room:"mind",face:"-y",x:22.9,y:3.2,z:-11.4,depth:.35},{id:"pn_gallery_1",room:"gallery",face:"+y",x:31.9,y:0,z:-23.9,depth:.35},{id:"pn_gallery_2",room:"gallery",face:"+y",x:29.65,y:0,z:-27.15,depth:.35},{id:"pn_gallery_3",room:"gallery",face:"+y",x:34.15,y:0,z:-27.15,depth:.35},{id:"pn_gallery_4",room:"gallery",face:"-z",x:29.65,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_5",room:"gallery",face:"-z",x:34.15,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_6",room:"gallery",face:"+z",x:31.9,y:1.55,z:-27.6,depth:.32},{id:"pn_gallery_7",room:"gallery",face:"+x",x:29.2,y:1.55,z:-21.9,depth:.32},{id:"pn_gallery_8",room:"gallery",face:"-y",x:34.15,y:3.4,z:-24.65,depth:.35}],pu={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]};function Sh(n,e,t,i){const s=pu[n.face],r=[n.x,n.y,n.z],o={};return["x","y","z"].forEach((l,c)=>{if(s[c]){const a=r[c]+s[c]*e,f=r[c]+s[c]*t;o[l+"0"]=Math.min(a,f),o[l+"1"]=Math.max(a,f)}else o[l+"0"]=r[c]-i,o[l+"1"]=r[c]+i}),o}const $a=n=>Sh(n,-n.depth,0,hn.niche/2),If=n=>Sh(n,0,.022,hn.w/2);function Dc(n,e){const t=pu[n.face],i=hn.w/2-.05,s=[[-1,-1],[1,-1],[1,1],[-1,1]][e],r=t[0]?[0,0,1]:t[2]?[1,0,0]:[1,0,0],o=t[1]?[0,0,1]:[0,1,0];return[n.x+r[0]*s[0]*i+o[0]*s[1]*i+t[0]*.02,n.y+r[1]*s[0]*i+o[1]*s[1]*i+t[1]*.02,n.z+r[2]*s[0]*i+o[2]*s[1]*i+t[2]*.02]}const Rn={r:.3,stand:1.3,eye:1.2,step:.28};function X_(n,e){const t=n.grid,[i,s,r]=n.shell.size,[o,l,c]=e.cell,a=f=>(f+.5)*t;switch(e.face){case"+y":return[a(o),0,a(c)];case"-y":return[a(o),s,a(c)];case"+x":return[0,a(l),a(c)];case"-x":return[i,a(l),a(c)];case"+z":return[a(o),a(l),0];default:return[a(o),a(l),r]}}function q_(n){const e=n.grid,t=n.shell.size,i=n.shell.kit,s=Ro[i],[r,o,l]=t,c={G:e,size:t,kit:s},a={id:n.id,G:e,size:t,kit:i,voids:[],statics:[],parts:[],joints:[],panels:[],portals:[],nodes:{},edges:[],lights:[],fixtures:[],windows:[],hatches:[],cables:[],texts:[],keys:[],opens:[],views:[],holes:[],doors:[],prefabOf:{}};for(const u of n.portals||[]){const _=u.at*e,g=(u.at+u.w)*e,m=(u.y||0)*e,M=m+u.h*e,R=u.wall==="W"||u.wall==="E"?"z":"x",v=(_+g)/2,y={W:[.7,v],E:[r-.7,v],S:[v,.7],N:[v,l-.7]}[u.wall],T={W:-Math.PI/2,E:Math.PI/2,S:Math.PI,N:0}[u.wall],b={id:u.id,side:u.wall,a0:_,a1:g,y0:m,y1:M,to:u.to,door:u.door,inside:y,yaw:T,along:R};if(a.portals.push(b),a.holes.push({side:u.wall,a0:_,a1:g,y0:m,y1:M,id:u.id}),a.statics.push(...B_(i,t,b)),u.door!=="none"){const E=s.wallT,k={W:-E/2,E:r+E/2,S:-E/2,N:l+E/2}[u.wall],I=R==="z"?sn(u.id+".door","door",k-.04,k+.04,m,M,_,g,{prefab:u.id,door:u.id}):sn(u.id+".door","door",_,g,m,M,k-.04,k+.04,{prefab:u.id,door:u.id});if(a.statics.push(I),a.doors.push({id:u.id,kind:u.door,box:I,along:R,wheel:!!u.wheel}),u.wheel){const D=g+.28,z=m+1.1,X={W:.12,E:r-.12,S:.12,N:l-.12}[u.wall],N=.17,H=.05;a.statics.push(R==="z"?sn(u.id+".wheel","wheel",X-H,X+H,z-N,z+N,D-N,D+N,{prefab:u.id,door:u.id}):sn(u.id+".wheel","wheel",D-N,D+N,z-N,z+N,X-H,X+H,{prefab:u.id,door:u.id})),a.keys.push({id:u.id+".wheel",at:R==="z"?[X,z,D]:[D,z,X]})}a.nodes[u.id]={kind:"door"}}a.keys.push({id:u.id,at:[y[0],m+1,y[1]],portal:!0,...m?{high:m}:{}}),a.prefabOf[u.id]={id:u.id,type:"portal"}}for(const u of n.prefabs||[]){const _=hu[u.type];if(!_)continue;a.prefabOf[u.id]=u;const g=_.compile(u,c)||{};for(const m of["statics","parts","joints","lights","fixtures","windows","hatches","cables","texts","keys","opens","holes","voids"])g[m]&&a[m].push(...g[m]);if(g.panels)for(const m of g.panels)a.panels.push({...m,room:n.id});g.nodes&&Object.assign(a.nodes,g.nodes)}a.statics.unshift(...O_(i,t,a.holes));for(const u of n.slots||[]){const[_,g,m]=X_(n,u),M=u.face==="+y"?s.niche.floor:u.face==="-y"?s.niche.ceil:s.niche.wall;a.panels.push({id:u.id,room:n.id,face:u.face,x:_,y:g,z:m,depth:M,panel:u.panel})}for(const[u,_]of n.net&&n.net.power||[])a.edges.push([u,_]);const f=r/2,h=l/2;for(const u of a.portals)a.views.push(u.y0?{id:"portal_"+u.id,eye:[f+(u.side==="W"?.6:u.side==="E"?-.6:0),Rn.eye,h+(u.side==="S"?.6:u.side==="N"?-.6:0)],look:[u.side==="W"?0:u.side==="E"?r:(u.a0+u.a1)/2,u.y0+.2,u.side==="S"?0:u.side==="N"?l:(u.a0+u.a1)/2]}:{id:"portal_"+u.id,eye:[u.inside[0],Rn.eye,u.inside[1]],look:[f,.9,h]});a.views.push({id:"corner_sw",eye:[.6,1.6,.6],look:[r-.6,.6,l-.6]}),a.views.push({id:"corner_ne",eye:[r-.6,1.6,l-.6],look:[.6,.6,.6]}),a.views.push({id:"corner_nw",eye:[.6,1.6,l-.6],look:[r-.6,.6,.6]}),a.views.push({id:"corner_se",eye:[r-.6,1.6,.6],look:[.6,.6,l-.6]}),a.views=a.views.slice(0,6);const d=a.portals[0],p=n.spawn;return a.climb=n.climb||null,a.outer=n.shell.outer||[],a.fall=n.fall||null,a.spawn=p?{x:(p.at[0]+.5)*e,z:(p.at[1]+.5)*e,yaw:(p.yaw||0)*Math.PI/180}:d?{x:d.inside[0],z:d.inside[1],yaw:d.yaw}:{x:f,z:h,yaw:0},a.niches=a.panels.map(u=>({...$a(u),id:u.id})),a}const $_=n=>{if(n<2)return!1;for(let e=2;e*e<=n;e++)if(n%e===0)return!1;return!0};function aa(n){for(let e=2;e<=n;e++){if(!$_(e)||n%e)continue;let t=n,i=0;for(;t%e===0;)t/=e,i++;return t===1?{p:e,k:i}:null}return null}const Df=n=>String(n).split("").reduce((e,t)=>e+ +t,0),Fa={prime_power:{params:{minExp:{type:"integer",minimum:1,maximum:5}},test:(n,e={})=>{const t=aa(n);return!!t&&t.k>=(e.minExp??2)},why:(n,e={})=>{const t=aa(n);return t&&t.k>=(e.minExp??2)?`${n} = ${t.p}^${t.k}`:`${n}: не степень простого`},hint:{ru:[["степен"],["прост"]],en:[["power"],["prime"]]}},prime_or_power:{off:!0,params:{},test:n=>!!aa(n),why:n=>{const e=aa(n);return e?e.k===1?`${n}: простое`:`${n} = ${e.p}^${e.k}`:`${n}: не простое и не степень простого`},hint:{ru:[["прост"]],en:[["prime"]]}},digit_sum:{params:{sum:{type:"integer",minimum:1,maximum:27}},test:(n,e={})=>Df(n)===(e.sum??10),why:(n,e={})=>`${n}: сумма цифр ${Df(n)}, нужна ${e.sum??10}`,hint:{ru:[["сумм"],["цифр"]],en:[["sum"],["digit"]]}}},zf=Object.keys(Fa).filter(n=>!Fa[n].off);function Y_(n,e){const t=Fa[n.rule];if(!t)return null;const i=[],s={};for(const r of e)s[r.id]=t.why(r.number,n.param||{}),t.test(r.number,n.param||{})&&i.push(r.id);return{danger:i,why:s}}const Nf="drift.room/0",br={type:"string",pattern:"^[a-z][a-z0-9_]{0,31}$"},Uf={type:"string",pattern:"^[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*){0,3}$",maxLength:64},Dl={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},xo=n=>({type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:n,maxItems:n}),K_={floor:{at:xo(2),rot:{type:"integer",enum:[0,90,180,270]}},wall:{wall:{type:"string",enum:Ua},at:xo(2)},ceil:{at:xo(2),rot:{type:"integer",enum:[0,90,180,270]}},path:{}},J_={floor:["at"],wall:["wall","at"],ceil:["at"],path:[]};function Z_(n){const e=hu[n];return{type:"object",additionalProperties:!1,properties:{type:{const:n},id:br,...K_[e.mount],...e.params,note:{type:"string",maxLength:200}},required:["type","id",...J_[e.mount],...e.required||[]]}}const Ff={oneOf:[{type:"string",minLength:1,maxLength:600},{type:"object",additionalProperties:!1,properties:{title:{type:"string",minLength:1,maxLength:40},rows:{type:"array",items:{type:"string",maxLength:48},maxItems:8}},required:["title","rows"]}]};function j_(){return{$schema:"https://json-schema.org/draft/2020-12/schema",$id:Nf,title:"ДРЕЙФ: файл комнаты",type:"object",additionalProperties:!1,required:["schema","id","grid","shell","portals","prefabs","texts","budget"],properties:{schema:{const:Nf},id:Uf,grid:{type:"number",enum:[.5]},shell:{type:"object",additionalProperties:!1,required:["size","kit"],properties:{size:{type:"array",prefixItems:[{type:"number",minimum:2,maximum:16},{type:"number",minimum:2.5,maximum:12},{type:"number",minimum:2,maximum:16}],minItems:3,maxItems:3},kit:{type:"string",enum:F_},outer:{type:"array",items:{type:"string",enum:Ua},maxItems:4}}},portals:{type:"array",minItems:1,maxItems:4,items:{type:"object",additionalProperties:!1,required:["id","wall","at","w","h","to","door"],properties:{id:br,wall:{type:"string",enum:Ua},at:{type:"integer",minimum:0,maximum:64},w:{type:"integer",minimum:2,maximum:4},h:{type:"integer",minimum:4,maximum:5},y:{type:"integer",minimum:0,maximum:18},to:Uf,door:{type:"string",enum:V_},wheel:{type:"boolean"}}}},slots:{type:"array",maxItems:16,items:{type:"object",additionalProperties:!1,required:["id","cell","face","panel","screws"],properties:{id:br,cell:xo(3),face:{type:"string",enum:["+y","-y","+x","-x","+z","-z"]},panel:{type:"string",enum:Object.keys(G_)},screws:{type:"integer",enum:[4]}}}},prefabs:{type:"array",maxItems:48,items:{oneOf:H_.map(Z_)}},spawn:{type:"object",additionalProperties:!1,required:["at"],properties:{at:xo(2),yaw:{type:"integer",enum:[0,90,180,270]}}},climb:{type:"object",additionalProperties:!1,required:["exit"],properties:{exit:br,paths:{type:"array",minItems:1,maxItems:3,uniqueItems:!0,items:{type:"string",enum:["weld","duct","power"]}}}},fall:{type:"object",additionalProperties:!1,properties:{safe:{type:"number",minimum:1,maximum:6},perM:{type:"number",minimum:0,maximum:100}}},net:{type:"object",additionalProperties:!1,properties:{power:{type:"array",maxItems:32,items:{type:"array",items:br,minItems:2,maxItems:2}}}},trap:{type:"object",additionalProperties:!1,required:["rule","hatches","hints"],properties:{rule:{type:"string",enum:zf},param:{type:"object",additionalProperties:!1,properties:Object.assign({},...zf.map(n=>Fa[n].params))},hatches:{type:"array",items:br,minItems:2,maxItems:4},hints:{type:"array",items:Dl,minItems:1,maxItems:4}}},texts:{type:"object",additionalProperties:!1,required:["ru","en"],properties:{ru:{type:"object",propertyNames:Dl,additionalProperties:Ff},en:{type:"object",propertyNames:Dl,additionalProperties:Ff}}},budget:{type:"object",additionalProperties:!1,required:["drawCalls","dynamicBodies","tris"],properties:{drawCalls:{type:"integer",minimum:10,maximum:200},dynamicBodies:{type:"integer",minimum:1,maximum:200},tris:{type:"integer",minimum:1e3,maximum:3e5},pieces:{type:"integer",minimum:4,maximum:80},seam:{type:"integer",minimum:80,maximum:2e3}}},note:{type:"string",maxLength:400}}}}const Q_=n=>n===null?"null":Array.isArray(n)?"array":Number.isInteger(n)?"integer":typeof n;function Of(n,e){return n==="integer"?Number.isInteger(e):n==="number"?typeof e=="number"&&Number.isFinite(e):n==="array"?Array.isArray(e):n==="object"?e!==null&&typeof e=="object"&&!Array.isArray(e):typeof e===n}function Bs(n,e,t="$",i=[]){if(n===!0||n===void 0)return i;if(n===!1)return i.push({path:t,msg:"лишний элемент"}),i;if(n.oneOf){if(n.oneOf.every(o=>o.properties&&o.properties.type&&"const"in o.properties.type)&&e&&typeof e=="object"){const o=n.oneOf.find(l=>l.properties.type.const===e.type);return o?Bs(o,e,t,i):(i.push({path:t+".type",msg:`неизвестный тип ${JSON.stringify(e.type)}; есть: ${n.oneOf.map(l=>l.properties.type.const).join(", ")}`}),i)}const r=n.oneOf.map(o=>Bs(o,e,t,[]));return r.some(o=>!o.length)||i.push(...r.reduce((o,l)=>l.length<o.length?l:o)),i}if("const"in n&&e!==n.const)return i.push({path:t,msg:`нужно ${JSON.stringify(n.const)}, стоит ${JSON.stringify(e)}`}),i;if(n.type&&!Of(n.type,e))return i.push({path:t,msg:`тип ${Q_(e)}, нужен ${n.type}`}),i;if(n.enum&&!n.enum.includes(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не из списка ${JSON.stringify(n.enum)}`}),typeof e=="number"&&(n.minimum!==void 0&&e<n.minimum&&i.push({path:t,msg:`${e} меньше ${n.minimum}`}),n.maximum!==void 0&&e>n.maximum&&i.push({path:t,msg:`${e} больше ${n.maximum}`})),typeof e=="string"&&(n.minLength!==void 0&&e.length<n.minLength&&i.push({path:t,msg:`строка короче ${n.minLength}`}),n.maxLength!==void 0&&e.length>n.maxLength&&i.push({path:t,msg:`строка длиннее ${n.maxLength} (${e.length})`}),n.pattern&&!new RegExp(n.pattern).test(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не по образцу ${n.pattern}`})),Array.isArray(e)&&(n.minItems!==void 0&&e.length<n.minItems&&i.push({path:t,msg:`элементов ${e.length}, нужно не меньше ${n.minItems}`}),n.maxItems!==void 0&&e.length>n.maxItems&&i.push({path:t,msg:`элементов ${e.length}, можно не больше ${n.maxItems}`}),e.forEach((s,r)=>Bs(n.prefixItems&&r<n.prefixItems.length?n.prefixItems[r]:n.items,s,`${t}[${r}]`,i))),Of("object",e)&&(n.properties||n.required||n.additionalProperties!==void 0||n.propertyNames)){for(const s of n.required||[])s in e||i.push({path:t,msg:`нет поля ${s}`});for(const[s,r]of Object.entries(e))n.propertyNames&&Bs(n.propertyNames,s,`${t}{${s}}`,i),n.properties&&s in n.properties?Bs(n.properties[s],r,`${t}.${s}`,i):n.additionalProperties===!1?i.push({path:`${t}.${s}`,msg:"поля нет в схеме"}):n.additionalProperties&&typeof n.additionalProperties=="object"&&Bs(n.additionalProperties,r,`${t}.${s}`,i)}return i}const ey=n=>Bs(j_(),n),Ct=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],$t=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],zn=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],mn=n=>Math.hypot(n[0],n[1],n[2]),Xn=n=>{const e=mn(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},zc=1e-6,qn={n:0,max:1/0,until:1/0,peak:0};class ty extends Error{constructor(e){super("рез сложнее потолка: "+e+" шагов"),this.heavy=!0}}const ny=typeof performance<"u"?()=>performance.now():()=>Date.now();function Co(n=1){if(qn.n+=n,qn.n>qn.max||(qn.n&127)<n&&ny()>qn.until)throw new ty(qn.n)}function Bf(n){const e=[];for(const[t,i,s,r,o,l]of[[0,1,2,-1,1,1],[0,-1,2,1,1,1],[1,1,0,1,2,-1],[1,-1,0,1,2,1],[2,1,0,1,1,1],[2,-1,0,-1,1,1]]){const c=[0,0,0];c[t]=i;const a=[[0,0],[1,0],[1,1],[0,1]].map(([f,h])=>{const d=[0,0,0];return d[t]=i*n[t],d[s]=r*(f*2-1)*n[s],d[o]=l*(h*2-1)*n[o],[...d,f,h]});Ct(zn($t(a[1],a[0]),$t(a[2],a[0])),c)<0&&a.reverse(),e.push({n:c,w:n[t],cut:!1,v:a})}return{faces:e}}function iy(n,e,t,i){const s=[],r=n.v.map(o=>{const l=(Ct(e,o)-t)*i;return Math.abs(l)<zc?0:l});for(let o=0;o<n.v.length;o++){const l=(o+1)%n.v.length,c=n.v[o],a=n.v[l];if(r[o]<=0&&s.push(c),r[o]<0&&r[l]>0||r[o]>0&&r[l]<0){const f=r[o]/(r[o]-r[l]);s.push(c.map((h,d)=>h+(a[d]-h)*f))}}return s.length>=3?{...n,v:s}:null}const pi=n=>n.cells||[n],cs=n=>n.length===1?n[0]:{faces:n.flatMap(e=>e.faces),cells:n};function sy(n,e,t,i,s=!0){const r=[];for(const d of n)for(const p of d.v)Math.abs(Ct(e,p)-t)<5e-6&&!r.some(u=>Math.hypot(u[0]-p[0],u[1]-p[1],u[2]-p[2])<1e-5)&&r.push([p[0],p[1],p[2]]);if(r.length<3)return null;const o=r.reduce((d,p)=>[d[0]+p[0]/r.length,d[1]+p[1]/r.length,d[2]+p[2]/r.length],[0,0,0]),l=Xn(Math.abs(e[1])<.9?zn(e,[0,1,0]):zn(e,[1,0,0])),c=zn(e,l),f=r.map(d=>{const p=$t(d,o);return{p:d,a:Math.atan2(Ct(p,c),Ct(p,l)),u:Ct(p,l),v:Ct(p,c)}}).sort((d,p)=>d.a-p.a).map(d=>[...d.p,d.u*2,d.v*2]),h=e.map(d=>d*i);return Ct(zn($t(f[1],f[0]),$t(f[2],f[0])),h)<0&&f.reverse(),{n:h,w:t*i,cut:s,v:f}}function qs(n,e,t,i,s=!0){Co(n.faces.length);let r=1e9,o=-1e9;for(const l of n.faces)for(const c of l.v){const a=(Ct(e,c)-t)*i;r=Math.min(r,a),o=Math.max(o,a)}return o<=zc*10?n:r>=-zc*10?null:Nc(n,e,t,i,s)}function Nc(n,e,t,i,s=!0){Co(n.faces.length);const r=n.faces.map(l=>iy(l,e,t,i)).filter(Boolean),o=sy(r,e,t,i,s);return!o||r.length<3?null:{faces:[...r.filter(l=>ry(l)>1e-9),o]}}const ry=n=>{let e=[0,0,0];for(let t=1;t+1<n.v.length;t++){const i=zn($t(n.v[t],n.v[0]),$t(n.v[t+1],n.v[0]));e=[e[0]+i[0],e[1]+i[1],e[2]+i[2]]}return mn(e)/2};function oy(n,e,t,i=0){const s=Xn(e);if(n.cells){const l=[],c=[];for(const a of n.cells){const f=qs(a,s,t-i/2,1),h=qs(a,s,t+i/2,-1);f&&l.push(f),h&&c.push(h)}return l.length&&c.length?[cs(l),cs(c)]:null}const r=Nc(n,s,t-i/2,1),o=Nc(n,s,t+i/2,-1);return r&&o?[r,o]:null}function Xi(n){let e=0;const t=[0,0,0];for(const i of n.faces)for(let s=1;s+1<i.v.length;s++){const r=i.v[0],o=i.v[s],l=i.v[s+1],c=Ct(r,zn(o,l))/6;e+=c;for(let a=0;a<3;a++)t[a]+=c*(r[a]+o[a]+l[a])/4}return{volume:e,center:e>1e-12?t.map(i=>i/e):[0,0,0]}}const Uc=(n,e)=>n.cells?cs(n.cells.map(t=>Uc(t,e))):{faces:n.faces.map(t=>({...t,w:t.w-Ct(t.n,e),v:t.v.map(i=>[i[0]-e[0],i[1]-e[1],i[2]-e[2],i[3],i[4]])}))};function wa(n){const e=[];for(const t of n.faces)for(const i of t.v)e.some(s=>Math.abs(s[0]-i[0])+Math.abs(s[1]-i[1])+Math.abs(s[2]-i[2])<1e-5)||e.push([i[0],i[1],i[2]]);return e}const ay=n=>wa(n).reduce((e,t)=>[Math.max(e[0],Math.abs(t[0])),Math.max(e[1],Math.abs(t[1])),Math.max(e[2],Math.abs(t[2]))],[0,0,0]);function Hf(n,e){let t=1e9,i=-1e9;for(const s of n.faces)for(const r of s.v){const o=Ct(e,r);t=Math.min(t,o),i=Math.max(i,o)}return[t,i]}function ao(n,e,t,i=1e9){if(t.cells){let l=null;for(const c of t.cells){const a=ao(n,e,c,l?l.t:i);a&&(l=a)}return l}let s=1e-4,r=i,o=null;for(const l of t.faces){const c=Ct(l.n,e),a=l.w-Ct(l.n,n);if(Math.abs(c)<1e-9){if(a<0)return null;continue}const f=a/c;if(c<0?f>s&&(s=f,o=l):r=Math.min(r,f),s>r)return null}return o?{t:s,n:o.n,cut:o.cut}:null}const Eh=(n,e)=>e.cells?Math.min(...e.cells.map(t=>Eh(n,t))):Math.max(0,e.faces.reduce((t,i)=>Math.max(t,Ct(i.n,n)-i.w),-1e9));function Fc(n,e){if(n.cells){let r=null,o=1e18;for(const l of n.cells){const c=Fc(l,e),a=(c[0]-e[0])**2+(c[1]-e[1])**2+(c[2]-e[2])**2;a<o&&(o=a,r=c)}return r}if(Co(n.faces.length),n.faces.every(r=>Ct(r.n,e)-r.w<=0))return e;let t=null,i=1e18;const s=r=>{const o=(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2;o<i&&(i=o,t=r)};for(const r of n.faces){const o=Ct(r.n,e)-r.w;if(o<=0)continue;const l=[e[0]-r.n[0]*o,e[1]-r.n[1]*o,e[2]-r.n[2]*o];let c=!0;for(let a=0;a<r.v.length;a++){const f=r.v[a],h=r.v[(a+1)%r.v.length],d=[h[0]-f[0],h[1]-f[1],h[2]-f[2]],p=[l[0]-f[0],l[1]-f[1],l[2]-f[2]];if(Ct(zn(d,p),r.n)>=0)continue;c=!1;const u=Math.max(0,Math.min(1,Ct(d,p)/(Ct(d,d)||1)));s([f[0]+d[0]*u,f[1]+d[1]*u,f[2]+d[2]*u])}c&&s(l)}return t||e}function Th(n,e,t=16){const i=o=>[n*Math.cos(o/t*Math.PI*2),n*Math.sin(o/t*Math.PI*2)],s=[...Array(t).keys()].map(i),r=[];for(let o=0;o<t;o++){const[l,c]=[s[o],s[(o+1)%t]],a=Xn([l[0]+c[0],0,l[1]+c[1]]),f=[[l[0],-e,l[1],0,0],[l[0],e,l[1],0,1],[c[0],e,c[1],1,1],[c[0],-e,c[1],1,0]];r.push({n:a,w:a[0]*l[0]+a[2]*l[1],cut:!1,v:f})}for(const o of[1,-1]){const l=s.map(([c,a])=>[c,o*e,a,0,0]);o>0&&l.reverse(),r.push({n:[0,o,0],w:e,cut:!1,v:l})}return{faces:r}}function la(n,e,t,i,s=null){const r=[];for(const c of n.faces)if(!s||s(c))for(let a=0;a<c.v.length;a++){const f=c.v[a],h=c.v[(a+1)%c.v.length],d=Ct(e,f)-t,p=Ct(e,h)-t;if(d<=0&&p>=0||d>=0&&p<=0){const u=Math.abs(d-p)<1e-9?0:d/(d-p);r.push([0,1,2].map(_=>f[_]+(h[_]-f[_])*u))}}if(!r.length)return null;let o=1e9,l=-1e9;for(const c of r){const a=Ct(i,c);o=Math.min(o,a),l=Math.max(l,a)}return[o,l]}const ly=(n,e,t)=>pi(n).map(i=>cy(i,e,t)).filter(i=>i.length);function cy(n,e,t){Co(n.faces.length);const i=[];for(const l of n.faces)for(let c=0;c<l.v.length;c++){const a=l.v[c],f=l.v[(c+1)%l.v.length],h=Ct(e,a)-t,d=Ct(e,f)-t;if(h<=0==d<=0)continue;const p=h/(h-d),u=[0,1,2].map(_=>a[_]+(f[_]-a[_])*p);i.some(_=>mn($t(_,u))<1e-4)||i.push(u)}if(i.length<3)return[];const s=[0,1,2].map(l=>i.reduce((c,a)=>c+a[l],0)/i.length),r=Xn(Math.abs(e[1])<.9?zn(e,[0,1,0]):zn(e,[1,0,0])),o=zn(e,r);return i.map(l=>{const c=$t(l,s);return[Math.atan2(Ct(c,o),Ct(c,r)),l]}).sort((l,c)=>l[0]-c[0]).map(l=>l[1])}const Li=(n,e)=>[n[3]*e[0]+n[0]*e[3]+n[1]*e[2]-n[2]*e[1],n[3]*e[1]-n[0]*e[2]+n[1]*e[3]+n[2]*e[0],n[3]*e[2]+n[0]*e[1]-n[1]*e[0]+n[2]*e[3],n[3]*e[3]-n[0]*e[0]-n[1]*e[1]-n[2]*e[2]];function Jt(n,e){const[t,i,s,r]=n,o=2*(i*e[2]-s*e[1]),l=2*(s*e[0]-t*e[2]),c=2*(t*e[1]-i*e[0]);return[e[0]+r*o+(i*c-s*l),e[1]+r*l+(s*o-t*c),e[2]+r*c+(t*l-i*o)]}function uy(n,e,t){const i=Jt(e,[1,0,0]),s=Jt(e,[0,1,0]),r=Jt(e,[0,0,1]),o=l=>Math.abs(i[l])*t[0]+Math.abs(s[l])*t[1]+Math.abs(r[l])*t[2];return{x0:n[0]-o(0),x1:n[0]+o(0),y0:n[1]-o(1),y1:n[1]+o(1),z0:n[2]-o(2),z1:n[2]+o(2)}}const fy=.01;async function dy({gravity:n=9.8}={}){const e=await no(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url),t=e.default||e;await t.init();const i=new t.World({x:0,y:-n,z:0});i.integrationParameters.numSolverIterations=6;const s=new Map,r=new Map,o=new Map,l=new t.EventQueue(!0),c={x:0,y:0,z:0,w:1},a=u=>({x:u[0],y:u[1],z:u[2]}),f=u=>({x:u[0],y:u[1],z:u[2],w:u[3]});let h=0,d=null;{const u=performance.now();i.step(),h=performance.now()-u}const p={kind:"rapier",warmMs:h,addStatic(u){const _=i.createCollider(t.ColliderDesc.cuboid((u.x1-u.x0)/2,(u.y1-u.y0)/2,(u.z1-u.z0)/2).setTranslation((u.x0+u.x1)/2,(u.y0+u.y1)/2,(u.z0+u.z1)/2).setFriction(.8));_.box=u,s.set(u.id,_)},setStatic(u,_){const g=s.get(u);g&&g.setEnabled(!!_)},removeStatic(u){const _=s.get(u);_&&(i.removeCollider(_,!0),s.delete(u))},addPart(u,{fixed:_=!1,kinematic:g=!1}={}){const m=(g?t.RigidBodyDesc.kinematicPositionBased():t.RigidBodyDesc.dynamic()).setTranslation(...u.p).setCanSleep(!0).setCcdEnabled(u.mass<4||!!u.poly||Math.min(...u.h)<.03);u.q&&m.setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}),m.setLinearDamping(.05).setAngularDamping(.25);const M=i.createRigidBody(m),R=8*u.h[0]*u.h[1]*u.h[2],v=u.poly?wa(u.poly):null;if(u.poly&&u.poly.cells){const E=Xi(u.poly).volume,k=[];for(const I of u.poly.cells){const D=t.ColliderDesc.convexHull(new Float32Array(wa(I).flat()));D&&k.push(i.createCollider(D.setMass(u.mass*Xi(I).volume/E).setFriction(.7).setRestitution(.1),M))}return g||M.sleep(),r.set(u.id,{body:M,col:k[0],cols:k,h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly}),u.id}const y=v&&t.ColliderDesc.convexHull(new Float32Array(v.flat())),T=y||(u.shape==="cyl"?t.ColliderDesc.cylinder(u.h[1],u.h[0]):t.ColliderDesc.cuboid(...u.h));y?T.setMass(u.mass):T.setDensity(u.mass/R),T.setFriction(.7).setRestitution(.1),u.kind==="plate"&&T.setContactSkin&&T.setContactSkin(fy);const b=i.createCollider(T,M);return g||M.sleep(),r.set(u.id,{body:M,col:b,cols:[b],h:u.h,mass:u.mass,fixed:_,held:!1,pts:v,poly:u.poly||null}),u.id},joint(u,_,g,m,M=!0){const R=r.get(_),v=g==="world"?null:r.get(g);if(!R)return;if(!v){o.set(u,{world:!0,a:_}),R.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0);return}const y=R.body.translation(),T=v.body.translation(),b=R.body.rotation(),E=v.body.rotation(),k=Jt([-b.x,-b.y,-b.z,b.w],[m[0]-y.x,m[1]-y.y,m[2]-y.z]),I=Jt([-E.x,-E.y,-E.z,E.w],[m[0]-T.x,m[1]-T.y,m[2]-T.z]),D=Li([-E.x,-E.y,-E.z,E.w],[b.x,b.y,b.z,b.w]),z=t.JointData.fixed({x:k[0],y:k[1],z:k[2]},{x:0,y:0,z:0,w:1},{x:I[0],y:I[1],z:I[2]},{x:D[0],y:D[1],z:D[2],w:D[3]}),X=i.createImpulseJoint(z,R.body,v.body,!0);M||X.setContactsEnabled(!1),o.set(u,{j:X,a:_,b:g})},unjoint(u){const _=o.get(u);if(_){if(o.delete(u),_.world){const g=r.get(_.a);g&&![...o.values()].some(m=>m.world&&m.a===_.a)&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp());return}i.removeImpulseJoint(_.j,!0);for(const g of[_.a,_.b]){const m=r.get(g);m&&m.body.wakeUp()}}},release(u){const _=r.get(u);_&&(_.fixed=!1,_.body.bodyType()!==t.RigidBodyType.Dynamic&&!_.held&&_.body.setBodyType(t.RigidBodyType.Dynamic,!0),_.body.wakeUp())},setKinematic(u,_,g=!1){const m=r.get(u);if(m){m.held=!!_,m.body.setBodyType(_?t.RigidBodyType.KinematicPositionBased:t.RigidBodyType.Dynamic,!0);for(const M of m.cols)M.setSensor(!!_&&g);_||m.body.wakeUp()}},moveKinematic(u,_,g){const m=r.get(u);m&&(m.body.setNextKinematicTranslation({x:_[0],y:_[1],z:_[2]}),g&&m.body.setNextKinematicRotation({x:g[0],y:g[1],z:g[2],w:g[3]}))},setPose(u,_,g,m=!0){const M=r.get(u);M&&(M.body.setTranslation({x:_[0],y:_[1],z:_[2]},!1),g&&M.body.setRotation({x:g[0],y:g[1],z:g[2],w:g[3]},!1),M.body.setLinvel({x:0,y:0,z:0},!1),M.body.setAngvel({x:0,y:0,z:0},!1),m&&M.body.bodyType()===t.RigidBodyType.Dynamic&&M.body.sleep())},impulse(u,_){const g=r.get(u);!g||g.body.bodyType()!==t.RigidBodyType.Dynamic||g.body.applyImpulse({x:_[0],y:_[1],z:_[2]},!0)},impulseAt(u,_,g){const m=r.get(u);!m||m.body.bodyType()!==t.RigidBodyType.Dynamic||m.body.applyImpulseAtPoint({x:_[0],y:_[1],z:_[2]},{x:g[0],y:g[1],z:g[2]},!0)},velocity(u,_){const g=r.get(u);g&&(g.body.setLinvel({x:_[0],y:_[1],z:_[2]},!0),g.body.wakeUp())},remove(u){const _=r.get(u);if(_){for(const[g,m]of o)(m.a===u||m.b===u)&&p.unjoint(g);i.removeRigidBody(_.body),r.delete(u)}},has:u=>r.has(u),wakeAll(){for(const u of r.values())u.body.bodyType()===t.RigidBodyType.Dynamic&&u.body.wakeUp()},setPlayer(u){const m=Math.max(.02,(u.h-.22)/2-.27),M={x:u.x,y:u.y+.22+m+.27,z:u.z};if(!d){d={body:i.createRigidBody(t.RigidBodyDesc.kinematicPositionBased().setTranslation(M.x,M.y,M.z))},d.col=i.createCollider(t.ColliderDesc.capsule(m,.27).setFriction(.2).setCollisionGroups(196607),d.body),d.hh=m;return}Math.abs(d.hh-m)>.001&&(d.col.setHalfHeight(m),d.hh=m);const R=d.body.translation();Math.hypot(R.x-M.x,R.y-M.y,R.z-M.z)>.4?d.body.setTranslation(M,!0):d.body.setNextKinematicTranslation(M)},step(u){i.timestep=Math.min(1/30,u);const _=performance.now();return i.step(l),h=performance.now()-_,h},pose(u){const _=r.get(u);if(!_)return null;const g=_.body.translation(),m=_.body.rotation();return{p:[g.x,g.y,g.z],q:[m.x,m.y,m.z,m.w],sleep:_.body.isSleeping(),v:(()=>{const M=_.body.linvel();return[M.x,M.y,M.z]})()}},aabb(u){const _=r.get(u),g=_&&p.pose(u);if(!g)return null;if(!_.pts)return uy(g.p,g.q,_.h);const m={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const M of _.pts){const R=Jt(g.q,M),v=g.p[0]+R[0],y=g.p[1]+R[1],T=g.p[2]+R[2];v<m.x0&&(m.x0=v),v>m.x1&&(m.x1=v),y<m.y0&&(m.y0=y),y>m.y1&&(m.y1=y),T<m.z0&&(m.z0=T),T>m.z1&&(m.z1=T)}return m},poly:u=>(r.get(u)||{}).poly||null,restsOnStatic(u){const _=r.get(u);if(!_)return!1;let g=!1,m=!1;const M=_.body.translation().y;for(const R of _.cols)i.contactPairsWith(R,v=>{const y=v.parent();!y||!y.isDynamic()?(!d||y!==d.body)&&(g=g||!y):y.translation().y<M-.01&&(m=!0)});return g&&!m},anchor(u,_){const g=r.get(u);if(!g||g.held)return;const m=g.body.bodyType(),M=m===t.RigidBodyType.Dynamic;_&&M?g.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0):!_&&!M&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp())},carry(u,_){const g=r.get(u);if(g)for(const m of g.cols)m.setCollisionGroups(_?131069:4294967295)},pointsAt(u,_,g){const m=r.get(u);return m?(m.pts||m.box||(m.box=[-1,1].flatMap(R=>[-1,1].flatMap(v=>[-1,1].map(y=>[R*m.h[0],v*m.h[1],y*m.h[2]]))))).map(R=>{const v=Jt(g,R);return[_[0]+v[0],_[1]+v[1],_[2]+v[2]]}):[]},overlaps(u,_,g,m){const M=r.get(u),R=[];if(!M)return R;const v=p.pointsAt(u,_,g),y=[0,1,2].map(b=>Math.min(...v.map(E=>E[b]))),T=[0,1,2].map(b=>Math.max(...v.map(E=>E[b])));for(const[b,E]of s){const k=E.box;if(!(!k||T[0]<k.x0||y[0]>k.x1||T[1]<k.y0||y[1]>k.y1||T[2]<k.z0||y[2]>k.z1||!E.isEnabled()||!m(b)))for(const I of M.cols){const D=I.shape.contactShape(a(_),f(g),E.shape,E.translation(),c,0);D&&D.distance<0&&R.push({id:b,depth:-D.distance,n:[-D.normal1.x,-D.normal1.y,-D.normal1.z]})}}return R},bodyOverlaps(u,_,g,m){const M=r.get(u),R=[];if(!M)return R;const v=p.pointsAt(u,_,g),y=[0,1,2].map(b=>Math.min(...v.map(E=>E[b]))),T=[0,1,2].map(b=>Math.max(...v.map(E=>E[b])));for(const[b,E]of r){if(b===u||!m(b))continue;const k=p.aabb(b);if(!(!k||T[0]<k.x0||y[0]>k.x1||T[1]<k.y0||y[1]>k.y1||T[2]<k.z0||y[2]>k.z1))for(const I of E.cols){const D=M.cols.map(z=>[z,z.translationWrtParent?z.translationWrtParent():null]);for(const[z,X]of D){const N=X?Jt(g,[X.x,X.y,X.z]).map((te,j)=>te+_[j]):_,H=z.shape.contactShape(a(N),f(g),I.shape,I.translation(),I.rotation(),0);H&&H.distance<0&&R.push({id:b,depth:-H.distance,n:[-H.normal1.x,-H.normal1.y,-H.normal1.z]})}}}return R},thaw(u){const _=s.get(u);if(_){for(const g of _.all||[_])i.removeCollider(g,!0);s.delete(u)}},freeze(u){const _=r.get(u);if(!_)return;const g=p.pose(u);i.removeRigidBody(_.body),r.delete(u),p.addFrozen({id:u,poly:_.poly,pts:_.pts,p:g.p,q:g.q})},addFrozen(u){const _=(u.poly?pi(u.poly).map(wa):[u.pts]).map(g=>t.ColliderDesc.convexHull(new Float32Array(g.flat()))).filter(Boolean).map(g=>i.createCollider(g.setTranslation(...u.p).setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}).setFriction(.8)));_.length&&(_[0].all=_,s.set(u.id,_[0]))},half:u=>(r.get(u)||{}).h,mass:u=>(r.get(u)||{}).mass,bodies:()=>[...r.keys()],stats(){let u=0,_=0,g=0;for(const m of r.values())m.body.bodyType()===t.RigidBodyType.Dynamic&&g++,m.body.isSleeping()?_++:u++;return{awake:u,asleep:_,total:r.size,dynamic:g,stepMs:h}},dispose(){i.free()}};return p}function hy({bounds:n,bind:e=!0}){e&&Mh({PH:{g:14,gBody:9.8,squeeze:3},playerR:.3,boundsAt:()=>n,placeAt:()=>!0,roomHeight:()=>n.h,spawn:{x:0,z:0,yaw:0,pitch:0},speed:3.2});const t={boxes:[]},i=new Set,s=new Map,r=new Map;let o=0,l=null;const c=()=>({boxes:t.boxes.filter(f=>!i.has(f.id)),circles:[]}),a={kind:"box",warmMs:0,addStatic(f){t.boxes.push(f)},setStatic(f,h){h?i.delete(f):i.add(f)},addPart(f,{fixed:h=!1,kinematic:d=!1}={}){return s.set(f.id,{id:f.id,x:f.p[0],y:f.p[1],z:f.p[2],hx:f.h[0],hy:f.h[1],hz:f.h[2],vx:0,vy:0,vz:0,rest:!0,fixed:h||d,held:!1,mass:f.mass,h:f.h,q:f.q||[0,0,0,1]}),f.id},joint(f,h,d){r.set(f,{a:h,b:d});const p=s.get(h);p&&(p.fixed=!0);const u=d!=="world"&&s.get(d);u&&(u.fixed=!0)},unjoint(f){r.delete(f)},release(f){const h=s.get(f);h&&!h.held&&(h.fixed=!1,h.rest=!1)},setKinematic(f,h){const d=s.get(f);d&&(d.held=!!h,d.fixed=!!h,h||(d.rest=!1))},moveKinematic(f,h,d){const p=s.get(f);p&&(p.x=h[0],p.y=h[1],p.z=h[2],d&&(p.q=d))},setPose(f,h,d){const p=s.get(f);p&&(p.x=h[0],p.y=h[1],p.z=h[2],d&&(p.q=d),p.vx=p.vy=p.vz=0,p.rest=!0)},impulse(f,h){const d=s.get(f);if(!d||d.fixed)return;const p=d.mass||1;d.vx+=h[0]/p,d.vy+=h[1]/p,d.vz+=h[2]/p,d.rest=!1},impulseAt(f,h){a.impulse(f,h)},velocity(f,h){const d=s.get(f);d&&(d.vx=h[0],d.vy=h[1],d.vz=h[2],d.rest=!1)},remove(f){s.delete(f);for(const[h,d]of r)(d.a===f||d.b===f)&&r.delete(h)},has:f=>s.has(f),poly:()=>null,restsOnStatic:()=>!1,freeze(){},addFrozen(){},thaw(){},carry(){},anchor(){},pointsAt(f,h){const d=s.get(f);return d?[-1,1].flatMap(p=>[-1,1].flatMap(u=>[-1,1].map(_=>[h[0]+p*d.hx,h[1]+u*d.hy,h[2]+_*d.hz]))):[]},bodyOverlaps(){return[]},overlaps(f,h,d,p){const u=s.get(f),_=[];if(!u)return _;for(const g of t.boxes){if(i.has(g.id)||!p(g.id))continue;const m=[[h[0]+u.hx-g.x0,[-1,0,0]],[g.x1-h[0]+u.hx,[1,0,0]],[h[1]+u.hy-g.y0,[0,-1,0]],[g.y1-h[1]+u.hy,[0,1,0]],[h[2]+u.hz-g.z0,[0,0,-1]],[g.z1-h[2]+u.hz,[0,0,1]]].sort((M,R)=>M[0]-R[0])[0];m[0]>0&&_.push({id:g.id,depth:m[0],n:m[1]})}return _},wakeAll(){for(const f of s.values())f.fixed||(f.rest=!1)},setPlayer(f){l={x0:f.x-.27,x1:f.x+.27,z0:f.z-.27,z1:f.z+.27,y0:f.y+.22,y1:f.y+f.h}},step(f){const h=performance.now(),d=c(),p=[...s.values()],u=p.map(Cf),_=l?[l]:[];for(let g=0;g<p.length;g++){const m=p[g];m.fixed||m.rest||(m_(m,d,Math.min(1/30,f),u.filter((M,R)=>R!==g).concat(_)),u[g]=Cf(m))}return o=performance.now()-h,o},pose(f){const h=s.get(f);return h?{p:[h.x,h.y,h.z],q:h.q,sleep:h.rest||h.fixed,v:[h.vx,h.vy,h.vz]}:null},aabb(f){const h=s.get(f);return h?{x0:h.x-h.hx,x1:h.x+h.hx,y0:h.y-h.hy,y1:h.y+h.hy,z0:h.z-h.hz,z1:h.z+h.hz}:null},half:f=>(s.get(f)||{}).h,mass:f=>(s.get(f)||{}).mass,bodies:()=>[...s.keys()],stats(){let f=0,h=0,d=0;for(const p of s.values())p.fixed||d++,p.rest||p.fixed?h++:f++;return{awake:f,asleep:h,total:s.size,dynamic:d,stepMs:o}},dispose(){}};return a}async function py(n,e={}){return n==="box"?hy(e):dy(e)}function my({panels:n=W_,cyc:e=()=>0}={}){const t=new Map(n.map(l=>[l.id,l])),i=new Map,s=()=>({fx:["bolt","bolt","bolt","bolt"],cut:[0,0,0,0],plate:"on",weld:0,seamCyc:-1,dirty:!1}),r=l=>t.has(l)?(i.has(l)||i.set(l,s()),i.get(l)):null,o=l=>l.cut.every(c=>c>=1);return{has:l=>t.has(l),cut(l,c,a){const f=r(l);return!f||f.plate!=="on"||c<0||c>3||f.cut[c]>=1?null:(f.cut[c]=Math.min(1,f.cut[c]+a/hn.boltCut),f.cut[c])},loose:l=>{const c=r(l);return!!c&&c.plate==="on"&&o(c)},take(l){const c=r(l);return!c||c.plate!=="on"||!o(c)?!1:(c.plate="off",c.weld=0,c.dirty=!0,!0)},seatable(l,c){const a=r(l),f=t.get(l);if(!a||a.plate!=="off"||!c)return!1;const h=pu[f.face],d=[c[0]-f.x,c[1]-f.y,c[2]-f.z],p=d[0]*h[0]+d[1]*h[1]+d[2]*h[2];return Math.hypot(d[0]-p*h[0],d[1]-p*h[1],d[2]-p*h[2])<hn.seat&&p>-.05&&p<hn.seatOut},blocked(l,c=[]){const a=t.get(l);if(!a)return"";const f=$a(a),h=(c||[]).find(d=>d.x1>f.x0&&d.x0<f.x1&&d.y1>f.y0&&d.y0<f.y1&&d.z1>f.z0&&d.z0<f.z1);return h?h.id||"plot":""},seat(l,c,a=[]){const f=r(l);return!f||!this.seatable(l,c)||this.blocked(l,a)?!1:(f.plate="seat",f.weld=0,!0)},unseat(l){const c=r(l);return!c||c.plate!=="seat"?!1:(c.plate="off",c.weld=0,!0)},weld(l,c){const a=r(l);return!a||a.plate!=="seat"?null:(a.weld=Math.min(1,a.weld+c/hn.weld),a.weld>=1&&(a.plate="on",a.fx=["weld","weld","weld","weld"],a.cut=[0,0,0,0],a.seamCyc=e(),a.dirty=!0),a.weld)},view(l){const c=r(l);if(!c)return null;const a=c.fx[0]==="weld"?c.seamCyc===e()?1:2:0;return{bolts:c.cut.map(f=>f>=1?1:0),fx:c.fx.slice(),plate:c.plate==="off"?"off":"on",seated:c.plate==="seat",weld:+c.weld.toFixed(2),seam:a}},open:l=>{const c=r(l);return!!c&&c.plate==="off"},load(l){for(const[c,a,f]of l||[]){const h=r(c);!h||h.dirty||(a==="off"?(h.plate="off",h.cut=[1,1,1,1]):(h.plate="on",h.cut=[0,0,0,0],f>=0&&(h.fx=["weld","weld","weld","weld"],h.seamCyc=f)))}},shared(){const l=[];for(const[c,a]of i)a.dirty&&(l.push([c,a.plate==="off"?"off":"on"]),a.dirty=!1);return l},state:()=>[...i].map(([l,c])=>({id:l,...c}))}}const Gf=.08,Ss=.75,Ah=n=>[-n[0],-n[1],-n[2],n[3]];function gy(n,e,t,i,s,r){const o=Ah(i),l=Jt(o,[n-t[0],-t[1],e-t[2]]),c=Jt(o,[0,1,0]);let a=-1e9,f=1e9;const h=(d,p)=>{const u=d[0]*c[0]+d[1]*c[1]+d[2]*c[2],_=d[0]*l[0]+d[1]*l[1]+d[2]*l[2]-p;if(Math.abs(u)<1e-9)return _<=1e-9;const g=-_/u;return u>0?f=Math.min(f,g):a=Math.max(a,g),a<=f};if(r){for(const d of r)if(!h(d.n,d.w))return null}else for(let d=0;d<3;d++){const p=[0,0,0];if(p[d]=1,!h(p,s[d])||(p[d]=-1,!h(p,s[d])))return null}return f-a>1e-4?[a,f]:null}const xy=n=>{for(const e of[[1,0,0],[0,1,0],[0,0,1]]){const t=Jt(n,e);if(Math.max(Math.abs(t[0]),Math.abs(t[1]),Math.abs(t[2]))<.9995)return!1}return!0};function Oc(n,e,t,i,s,r,o=null){if(o&&o.cells){const g=[];for(const m of o.cells)g.push(...Oc(n,e,t,i,s,r,m.faces));return g}if(i.x0>s+Ss||i.x1<s-Ss||i.z0>r+Ss||i.z1<r-Ss)return[];if(!o&&xy(e.q))return[{...i,id:n}];const l=[],c=Math.max(i.x0,s-Ss),a=Math.min(i.x1,s+Ss),f=Math.max(i.z0,r-Ss),h=Math.min(i.z1,r+Ss),d=Math.max(1,Math.ceil((a-c)/Gf)),p=Math.max(1,Math.ceil((h-f)/Gf)),u=(a-c)/d,_=(h-f)/p;for(let g=0;g<d;g++)for(let m=0;m<p;m++){const M=gy(c+(g+.5)*u,f+(m+.5)*_,e.p,e.q,t,o);if(!M)continue;const R=l[l.length-1];if(R&&R.i===g&&R.k===m-1&&Math.abs(R.y0-M[0])<.004&&Math.abs(R.y1-M[1])<.004){R.z1=f+(m+1)*_,R.k=m;continue}l.push({x0:c+g*u,x1:c+(g+1)*u,z0:f+m*_,z1:f+(m+1)*_,y0:M[0],y1:M[1],id:n,i:g,k:m})}return l}function Bc(n,e,t,i=null){const s=Jt(Ah(e.q),[n[0]-e.p[0],n[1]-e.p[1],n[2]-e.p[2]]);if(i&&i.cells)return Math.min(...i.cells.map(r=>Bc(n,e,t,r.faces)));if(i){let r=-1e9;for(const o of i)r=Math.max(r,o.n[0]*s[0]+o.n[1]*s[1]+o.n[2]*s[2]-o.w);return Math.max(0,r)}return Math.hypot(...[0,1,2].map(r=>Math.max(0,Math.abs(s[r])-t[r])))}const vy={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1]},Fs={slop:.004,deep:.05,small:.12,give:.004},Vf=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function _y({S:n,C:e,phys:t,mut:i,ev:s}){const[r,o,l]=e.size,c=.4;let a=new Map(e.statics.map(z=>[z.id,z]));const f=()=>{a=new Map(e.statics.map(z=>[z.id,z]))},h=z=>z.kind==="wall"?vy[z.side]:z.kind==="floor"?[0,1,0]:z.kind==="ceil"?[0,-1,0]:null,d=z=>z.side==="W"?0:z.side==="E"?-r:z.side==="S"?0:z.side==="N"?-l:z.kind==="floor"?0:-o,p=z=>z&&z.kind!=="note"&&!(z.kind==="glass"&&(n.windows.get(z.id)||{}).broken)&&!(z.kind==="door"&&(n.doors.get(z.door)||{}).open>.5),u=(z,X,N,H,te,j)=>z==="W"?[-j,0,H,te,X,N]:z==="E"?[r,r+j,H,te,X,N]:z==="S"?[X,N,H,te,-j,0]:[X,N,H,te,l,l+j],_=(z,X)=>z[0]>=X[0]&&z[0]<=X[1]&&z[1]>=X[2]&&z[1]<=X[3]&&z[2]>=X[4]&&z[2]<=X[5],g=z=>z[0]>=0&&z[0]<=r&&z[1]>=0&&z[1]<=o&&z[2]>=0&&z[2]<=l;function m(z,X=!1){if(g(z))return!0;for(const N of e.voids||[])if(z[0]>N.x0-.02&&z[0]<N.x1+.02&&z[1]>N.y0-.02&&z[1]<N.y1+.02&&z[2]>N.z0-.02&&z[2]<N.z1+.02)return!0;for(const N of e.openNiches||[])if(z[0]>N.x0-.02&&z[0]<N.x1+.02&&z[1]>N.y0-.02&&z[1]<N.y1+.02&&z[2]>N.z0-.02&&z[2]<N.z1+.02)return!0;for(const N of e.portals){const H=n.doors.get(N.id);if(!(X&&H&&H.open<=.5&&!H.cut)&&_(z,u(N.side,N.a0,N.a1,N.y0-.05,N.y1+.3,c+1.6)))return!0}for(const N of n.windows.values())if(N.broken&&_(z,u(N.side,N.a0,N.a1,N.y0,N.y1,9)))return!0;for(const N of e.hatches)if((n.hatchOpen.get(N.id)||0)>0&&z[0]>N.x0&&z[0]<N.x1&&z[2]>N.z0&&z[2]<N.z1&&z[1]<.05)return!0;return!1}function M(z,X=p,N=null,H=null){const te=[0,0,0];for(let j=0;j<8;j++){let _e=null,oe=Fs.slop;for(const ye of z){const de=[ye.p[0]+te[0],ye.p[1]+te[1],ye.p[2]+te[2]];for(const Pe of t.overlaps(ye.id,de,ye.q,Ue=>X(a.get(Ue)))){const Ue=a.get(Pe.id),se=h(Ue);let ze=Pe.n,Be=Pe.depth;if(se&&(Be>Fs.small||Vf(ze,se)<-.2)){ze=se,Be=0;const Ye=d(Ue);for(const We of t.pointsAt(ye.id,de,ye.q))Be=Math.max(Be,Ye-Vf(se,We))}Be>oe&&(oe=Be,_e=ze)}if(N&&t.bodyOverlaps)for(const Pe of t.bodyOverlaps(ye.id,de,ye.q,N)){const Ue=Pe.depth-(H&&H.get(Pe.id)||0)-Fs.give;Ue>oe&&(oe=Ue,_e=Pe.n)}}if(!_e)break;for(let ye=0;ye<3;ye++)te[ye]+=_e[ye]*(oe+.001)}return te}function R(z,X,N=null){let H=0;for(const te of z){for(const j of t.overlaps(te.id,te.p,te.q,_e=>p(a.get(_e))))H=Math.max(H,j.depth);if(X&&t.bodyOverlaps)for(const j of t.bodyOverlaps(te.id,te.p,te.q,X))H=Math.max(H,j.depth-(N&&N.get(j.id)||0)-Fs.give)}return H}function v(z,X){const N=z[0];if(m(N.p,X))return[0,0,0];const H={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};for(const j of z)for(const _e of t.pointsAt(j.id,j.p,j.q))for(let oe=0;oe<3;oe++)H.lo[oe]=Math.min(H.lo[oe],_e[oe]),H.hi[oe]=Math.max(H.hi[oe],_e[oe]);const te=[r,o,l];return[0,1,2].map(j=>H.hi[j]-H.lo[j]>=te[j]?te[j]/2-(H.lo[j]+H.hi[j])/2:H.lo[j]<.003?.003-H.lo[j]:H.hi[j]>te[j]-.003?te[j]-.003-H.hi[j]:0)}const y=z=>z.filter(X=>t.has(X)).map(X=>{const N=t.pose(X);return{id:X,p:N.p,q:N.q}}),T=(z,X)=>z.map(N=>({...N,p:N.p.map((H,te)=>H+X[te])})),b=(z,X)=>z.map((N,H)=>N+X[H]);let E={id:null,cur:new Map};function k(z,X){if(i.has("noeject"))return X;const N=y(z),H=N[0],te=T(N,[0,1,2].map(Ye=>X[Ye]-H.p[Ye]));let j=null;if(!i.has("ghostplate")&&t.bodyOverlaps){const Ye=Ze=>!z.includes(Ze),We=new Map;for(const Ze of N)for(const mt of t.bodyOverlaps(Ze.id,Ze.p,Ze.q,Ye))We.set(mt.id,Math.max(We.get(mt.id)||0,mt.depth));if(E.id!==H.id)E={id:H.id,cur:new Map(We),stuck:new Map};else for(const[Ze,mt]of E.cur)E.cur.set(Ze,Math.min(mt,We.get(Ze)||0));for(const[Ze,mt]of E.stuck)mt<=1?E.stuck.delete(Ze):E.stuck.set(Ze,mt-1);for(const[Ze,mt]of We)mt-(E.cur.get(Ze)||0)>Fs.give&&E.stuck.set(Ze,30);E.stuck.size&&(j=Ze=>E.stuck.has(Ze))}const _e=E.cur;let oe=v(te,!0);oe=b(oe,M(T(te,oe),p,j,_e));const ye=[0,1,2].map(Ye=>X[Ye]+oe[Ye]),de=R(T(te,oe),j,_e),Pe=R(N,j,_e),Ue=Math.max(Fs.slop*2,Pe+1e-4);if(de<=Ue)return ye;let se=0,ze=1;const Be=[0,1,2].map(Ye=>ye[Ye]-H.p[Ye]);for(let Ye=0;Ye<6;Ye++){const We=(se+ze)/2;R(T(N,Be.map(Ze=>Ze*We)),j,_e)<=Ue?se=We:ze=We}return[0,1,2].map(Ye=>H.p[Ye]+Be[Ye]*se)}function I(z,X){if(i.has("noeject"))return 0;const N=y(z);if(!N.length)return 0;const H=v(N,!1),te=Math.hypot(...H)>0,j=b(H,M(T(N,H))),_e=Math.hypot(...j);if(_e<.002)return 0;for(const oe of N)t.setPose(oe.id,b(oe.p,j),oe.q,!1);return(te||_e>Fs.deep)&&s("returned",{id:N[0].id,why:X,d:+_e.toFixed(3)}),_e}function D(z){const X=t.pose(z);if(!X)return 0;if(!m(X.p))return 9;const N=t.aabb(z);if(N.x0>0&&N.y0>-.01&&N.z0>0&&N.x1<r&&N.y1<o&&N.z1<l)return 0;let H=0;for(const te of t.overlaps(z,X.p,X.q,j=>{const _e=a.get(j);return!!_e&&!!h(_e)}))H=Math.max(H,te.depth);return H}return{hold:k,eject:I,depth:D,allowed:m,refresh:f}}const oi={cell:.5,gap:.01,t:.012,inset:.07,depth:.28,hull:.1,bolt:.075,mass:9},Or={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1],F:[0,1,0],C:[0,-1,0]},Wf={W:"+x",E:"-x",S:"+z",N:"-z",F:"+y",C:"-y"},yy=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function by(n){const[e,t,i]=n.size,s=oi.cell,r=[],o=new Set([...n.outer||[],...n.windows.map(l=>l.side)]);for(const l of["W","E","S","N","F","C"]){const c="WESN".includes(l),a=l==="W"||l==="E"?i:e,f=c?t:i,h=Math.floor(a/s+1e-6),d=Math.floor(f/s+1e-6),p=new Uint8Array(h*d),u=(g,m,M,R)=>{for(let v=Math.max(0,Math.floor(g/s+.001));v<Math.min(h,Math.ceil(m/s-.001));v++)for(let y=Math.max(0,Math.floor(M/s+.001));y<Math.min(d,Math.ceil(R/s-.001));y++)p[v*d+y]=1},_=g=>l==="W"||l==="E"?[g.z0,g.z1,g.y0,g.y1]:c?[g.x0,g.x1,g.y0,g.y1]:[g.x0,g.x1,g.z0,g.z1];if(c)for(const g of n.holes)g.side===l&&u(g.a0-.13,g.a1+.13,Math.max(0,g.y0-.13),g.y1+.13);for(const g of n.statics){if(["floor","ceil","wall","stub","door","glass","note"].includes(g.kind))continue;({W:g.x0<.12,E:g.x1>e-.12,S:g.z0<.12,N:g.z1>i-.12,F:g.y0<.12,C:g.y1>t-.12})[l]&&u(..._(g))}for(const g of n.parts)if(["monitor","side"].includes(g.kind)){const m={x0:g.p[0]-g.h[0],x1:g.p[0]+g.h[0],y0:g.p[1]-g.h[1],y1:g.p[1]+g.h[1],z0:g.p[2]-g.h[2],z1:g.p[2]+g.h[2]};({W:m.x0<.12,E:m.x1>e-.12,S:m.z0<.12,N:m.z1>i-.12,F:m.y0<.12,C:m.y1>t-.12})[l]&&u(..._(m))}for(const g of n.panels)if(g.face===Wf[l]){const m=l==="W"||l==="E"?[g.z,g.y]:c?[g.x,g.y]:[g.x,g.z];u(m[0]-.24,m[0]+.24,m[1]-.24,m[1]+.24)}if(l==="F")for(const g of n.hatches)u(g.x0-.05,g.x1+.05,g.z0-.05,g.z1+.05);if(l==="C")for(const g of n.fixtures)u(g.x-g.w/2-.05,g.x+g.w/2+.05,g.z-g.l/2-.05,g.z+g.l/2+.05);for(const[g,m]of[[2,2],[2,1],[1,2],[1,1]])for(let M=0;M+g<=h;M++)for(let R=0;R+m<=d;R++){let v=!0;for(let z=0;z<g&&v;z++)for(let X=0;X<m;X++)if(p[(M+z)*d+R+X]){v=!1;break}if(!v||g===2&&M%2||m===2&&R%2)continue;for(let z=0;z<g;z++)for(let X=0;X<m;X++)p[(M+z)*d+R+X]=1;const y=M*s,T=(M+g)*s,b=R*s,E=(R+m)*s,k=(y+T)/2,I=(b+E)/2,D={id:`t${l.toLowerCase()}${M}_${R}`,tile:!0,room:n.id,side:l,face:Wf[l],u0:y,u1:T,v0:b,v1:E,depth:l==="C"?.2:oi.depth,outer:c&&o.has(l)};if([D.x,D.y,D.z]={W:[0,I,k],E:[e,I,k],S:[k,I,0],N:[k,I,i],F:[k,0,I],C:[k,t,I]}[l],r.push(D),D.outer){const z=Or[l],X={...D,id:D.id+".hull",hull:!0,tileOf:D.id,depth:oi.hull,u0:y+.04,u1:T-.04,v0:b+.04,v1:E-.04};X.x-=z[0]*D.depth,X.z-=z[2]*D.depth,r.push(X)}}}return r}const Mr=n=>Or[n.side];function Xs(n,e,t,i=0){const s=Or[n.side],r=[n.x,n.y,n.z],o={},[l,c]=n.side==="W"||n.side==="E"?["z","y"]:"SN".includes(n.side)?["x","y"]:["x","z"];return["x","y","z"].forEach((a,f)=>{if(s[f]){const h=r[f]+s[f]*e,d=r[f]+s[f]*t;o[a+"0"]=Math.min(h,d),o[a+"1"]=Math.max(h,d)}}),o[l+"0"]=n.u0+i,o[l+"1"]=n.u1-i,o[c+"0"]=n.v0+i,o[c+"1"]=n.v1-i,o}const Oa=n=>n.hull?Xs(n,-.14,.001):Xs(n,-n.depth,0,.03);function Sa(n,e){const t=Or[n.side],i=[[0,0],[1,0],[1,1],[0,1]][e],s=oi.inset,r=i[0]?n.u1-s:n.u0+s,o=i[1]?n.v1-s:n.v0+s,l=n.hull?.012:.02;return{W:[n.x,o,r],E:[n.x,o,r],S:[r,o,n.z],N:[r,o,n.z],F:[r,n.y,o],C:[r,n.y,o]}[n.side].map((a,f)=>a+t[f]*l)}const Ea=n=>{const e=Or[n.side],t=(n.u1-n.u0)/2-oi.gap,i=(n.v1-n.v0)/2-oi.gap;return e[1]?[t,oi.t,i]:e[0]?[oi.t,i,t]:[t,i,oi.t]};function My(n,e=!1){if(n.hull)return[];const t=yy(n.id+n.room),i=Or[n.side],s=n.u1-n.u0-.1,r=n.v1-n.v0-.1,o=(n.u0+n.u1)/2,l=(n.v0+n.v1)/2,c=[],a=!i[1],f=(g,m,M)=>({W:[n.x,m,g],E:[n.x,m,g],S:[g,m,n.z],N:[g,m,n.z],F:[g,n.y,m],C:[g,n.y,m]})[n.side].map((R,v)=>R-i[v]*M),h=(g,m,M)=>i[1]?[g,M,m]:i[0]?[M,m,g]:[g,m,M],d=(g,m,M,R,v,y,T,b,E,k,I)=>{const D=f(M,R,v),z=h(y,T,b),X=y>=T;c.push({part:{id:`${n.id}.${g}`,prefab:n.id,fill:!0,kind:m,shape:I?"hull":"box",poly:I,h:z,p:D,yaw:0,mass:E,free:!1,mat:k},clips:[-1,1].map(N=>f(M+(X?N*y*.8:0),R+(X?0:N*T*.8),v-b*.9))})},p=n.depth;d("pad","pad",o,l,p-.035,s/2,r/2,.025,1.2,"pad");const u=(g,m,M,R,v,y,T,b)=>{const E=Th(y,v/2,8),k=T?i[1]?2:1:n.side==="W"||n.side==="E"?2:0,I=z=>k===1?z:k===0?[z[1],z[0],z[2],...z.slice(3)]:[z[0],z[2],z[1],...z.slice(3)],D={faces:E.faces.map(z=>({n:I(z.n),w:z.w,cut:!1,v:k===1?z.v:z.v.map(I).reverse()}))};d(g,"tube",m,M,R,T?y:v/2,T?v/2:y,y,2+v,b,D)};if(e)return c;const _=Math.min(.075,p-.1);return a?(u("tube0",o-s*.3,l,_,r,.04,!0,"copper"),t>.45&&u("tube1",o-s*.3+.13,l,_,r,.028,!0,"steel"),t<.35?d("jbox","jbox",o+s*.18,l+r*.1,_,Math.min(.13,s/4),Math.min(.16,r/4),.05,2.5,"yellow"):d("tray","tray",o+s*.2,l,_,.09,r/2,.025,2,"steelDark")):(d("tray","tray",o,l-r*.22,_,s/2,.08,.02,2,"steelDark"),u("tube0",o,l+r*.2,_,s,.04,!1,t>.5?"copper":"steel"),t<.3&&d("jbox","jbox",o+s*.22,l,Math.min(_+.02,p-.09),.1,.1,.04,2.5,"yellow")),c}const Gs={mass:6,strength:.5,hit:3.4,seat:.4,shards:9,t:.004};function wy({S:n,C:e,room:t,phys:i,ev:s,mut:r,cutter:o}){if(n.screens=new Map,i.kind==="rapier")for(const p of e.screenBoxes||[])n.screens.set(p.id,{id:p.id,side:p.side,p:[(p.x0+p.x1)/2,(p.y0+p.y1)/2,(p.z0+p.z1)/2],broken:!1,v:[0,0,0],n:0});const l=p=>o.jointsOf(p).some(u=>u.kind==="mount"),c=p=>{const u=n.screens.get(p);return!u||l(p)&&!u.broken};function a(p){const u=i.half(p.id),_=[0,1,2].sort((I,D)=>u[I]-u[D]),g=_[0],m=_[2]===1?_[1]:_[2],M=m===1?_[1]:1,R=u[m]*.94,v=u[M]*.9,y=[R*.12,-v*.08],T=[],b={W:1,E:-1,S:1,N:-1}[p.side]||1,E=[],k=Gs.shards;for(let I=0;I<k;I++){const D=(I+.35*Math.sin(I*7.3))/k*Math.PI*2,z=Math.min(R/Math.max(1e-6,Math.abs(Math.cos(D))),v/Math.max(1e-6,Math.abs(Math.sin(D))));E.push([Math.cos(D)*z,Math.sin(D)*z])}for(let I=0;I<k;I++){const D=E[I],z=E[(I+1)%k],X=[y,D,z],N=(ye,de)=>{const Pe=[0,0,0];return Pe[m]=ye[0],Pe[M]=ye[1],Pe[g]=b*(u[g]+.004)+de,Pe},H=[],te=ye=>{const de=ye[1].map((Be,Ye)=>Be-ye[0][Ye]),Pe=ye[2].map((Be,Ye)=>Be-ye[0][Ye]),Ue=[de[1]*Pe[2]-de[2]*Pe[1],de[2]*Pe[0]-de[0]*Pe[2],de[0]*Pe[1]-de[1]*Pe[0]],se=Math.hypot(...Ue)||1,ze=Ue.map(Be=>Be/se);H.push({n:ze,w:ze[0]*ye[0][0]+ze[1]*ye[0][1]+ze[2]*ye[0][2],cut:!1,v:ye.map(Be=>[...Be,0,0])})},j=X.map(ye=>N(ye,-.004)),_e=X.map(ye=>N(ye,Gs.t)),oe=[...j,..._e].reduce((ye,de)=>ye.map((Pe,Ue)=>Pe+de[Ue]/6),[0,0,0]);for(const ye of[[...j],[..._e],...[0,1,2].map(de=>[j[de],j[(de+1)%3],_e[(de+1)%3],_e[de]])]){const de=ye.slice(),Pe=de[1].map((Be,Ye)=>Be-de[0][Ye]),Ue=de[2].map((Be,Ye)=>Be-de[0][Ye]),se=[Pe[1]*Ue[2]-Pe[2]*Ue[1],Pe[2]*Ue[0]-Pe[0]*Ue[2],Pe[0]*Ue[1]-Pe[1]*Ue[0]],ze=de[0].map((Be,Ye)=>Be-oe[Ye]);se[0]*ze[0]+se[1]*ze[1]+se[2]*ze[2]<0&&de.reverse(),te(de)}T.push({faces:H})}return T}function f(p,u=[0,0,0]){const _=n.screens.get(p);if(!_||_.broken||r.has("noshatter"))return!1;_.broken=!0;const g=i.pose(p),m=o.addShards(p,a(_),g,u,`${p}.glass`);return s("shatter",{id:p,shards:m}),!0}function h(){for(const[p,u]of n.screens){if(!i.has(p))continue;const _=i.pose(p),g=Math.hypot(_.v[0]-u.v[0],_.v[1]-u.v[1],_.v[2]-u.v[2]),m=u.v;if(u.v=_.v.slice(),u.calm>0){u.calm--;continue}n.held!==p&&!l(p)&&g>Gs.hit&&f(p,m)}}function d(p){const u=n.screens.get(p);if(!u||l(p))return!1;const _=i.pose(p);if(Math.hypot(..._.p.map((M,R)=>M-u.p[R]))>Gs.seat)return!1;i.setPose(p,u.p,[0,0,0,1],!1);const g={id:`mount:${p}.${++u.n}`,prefab:p,a:p,b:"world",at:u.p.slice(),la:[0,0,0],strength:Gs.strength,kind:"mount"};n.joints.set(g.id,g),i.joint(g.id,g.a,"world",g.at);const m={...g,id:`mount:${p}.h${u.n}`,kind:"hook"};return n.joints.set(m.id,m),i.joint(m.id,m.a,"world",m.at),s("monitor_seat",{id:p,works:!u.broken}),!0}return{mounted:l,on:c,shatter:f,step:h,seat:d,calm:p=>{const u=n.screens.get(p);u&&(u.calm=3)},snapshot:()=>[...n.screens].map(([p,u])=>[p,u.broken,u.n]),restore:p=>{for(const[u,_,g]of p||[]){const m=n.screens.get(u);m&&(m.broken=_,m.n=g)}}}}const Yi=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),ji=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]);function $s(n,e){if(n.length<3)return n.slice();const t=n[0],i=n[n.length-1],s=ji(t,i);let r=0,o=0;for(let l=1;l<n.length-1;l++){const c=s<1e-6?ji(n[l],t):Math.abs(Yi(t,i,n[l]))/s;c>r&&(r=c,o=l)}return r<=e?[t,i]:[...$s(n.slice(0,o+1),e).slice(0,-1),...$s(n.slice(o),e)]}function Sy(n,e,t){let i=0,s=0;for(let r=1;r<n.length;r++){const o=ji(n[r],n[0]);o>s&&(s=o,i=r)}for(let r=e;;r*=1.35){const o=[...$s(n.slice(0,i+1),r).slice(0,-1),...$s([...n.slice(i),n[0]],r).slice(0,-1)];if(o.length<=t||r>1)return o}}const Rh=(n,e,t,i)=>{const s=[e[0]-n[0],e[1]-n[1]],r=[i[0]-t[0],i[1]-t[1]],o=s[0]*r[1]-s[1]*r[0];if(Math.abs(o)<1e-12)return null;const l=[t[0]-n[0],t[1]-n[1]],c=(l[0]*r[1]-l[1]*r[0])/o,a=(l[0]*s[1]-l[1]*s[0])/o;return c>1e-9&&c<1-1e-9&&a>1e-9&&a<1-1e-9?{t:c,u:a,p:[n[0]+s[0]*c,n[1]+s[1]*c]}:null},Di=n=>{let e=0;for(let t=0;t<n.length;t++){const i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-i[1]*s[0]}return e/2},Ch=n=>{for(let e=0;e<n.length;e++)for(let t=e+2;t<n.length;t++)if(!(e===0&&t===n.length-1)&&Rh(n[e],n[(e+1)%n.length],n[t],n[(t+1)%n.length]))return!1;return!0},Ti={tol:.014,straight:.025,close:.08,minArea:.0036,minLen:.28,max:10,flat:.1};function Ey(n){const e=n.length,t=n.slice(1).reduce((r,o,l)=>r+ji(o,n[l]),0);for(let r=0;r<e-1;r++)for(let o=r+2;o<e-1;o++){const l=Rh(n[r],n[r+1],n[o],n[o+1]);if(!l)continue;const c=[l.p,...n.slice(r+1,o+1)];if(Math.abs(Di(c))>Ti.minArea)return Xf(c)}if(t>Ti.minLen&&ji(n[0],n[e-1])<Math.max(.05,Math.min(Ti.close,t*.12))&&Math.abs(Di(n))>Ti.minArea)return Xf(n);let i=Ti.tol,s=$s(n,i);if($s(n,Math.max(Ti.straight,t*.035)).length===2)return{kind:"line",pts:[n[0],n[e-1]]};for(;s.length>Ti.max;)i*=1.35,s=$s(n,i);return{kind:"open",pts:s}}function Xf(n){let e=Sy(n,Ti.tol,Ti.max);if(e=e.filter((r,o)=>ji(r,e[(o+1)%e.length])>.02),e.length<3||Math.abs(Di(e))<Ti.minArea||!Ch(e))return{kind:"bad",pts:e,why:"контур"};const t=Math.sqrt(Math.abs(Di(n)/Di(e))),i=e.reduce((r,o)=>[r[0]+o[0]/e.length,r[1]+o[1]/e.length],[0,0]),s=e.map(r=>[i[0]+(r[0]-i[0])*t,i[1]+(r[1]-i[1])*t]);return{kind:"loop",pts:Di(s)<0?s.reverse():s}}function Ty(n){const t=(d,p)=>{const u=ji(d,p)||1;return[(p[0]-d[0])/u,(p[1]-d[1])/u]},i=n.length,s=t(n[1],n[0]),r=t(n[i-2],n[i-1]),o=[[n[0][0]+s[0]*12,n[0][1]+s[1]*12],...n,[n[i-1][0]+r[0]*12,n[i-1][1]+r[1]*12]],l=o.slice(1).map(()=>!0);let c=Math.atan2(r[1],r[0]),a=Math.atan2(s[1],s[0]);for(;a<=c+1e-6;)a+=Math.PI*2;const f=n.reduce((d,p)=>[d[0]+p[0]/i,d[1]+p[1]/i],[0,0]),h=Math.max(1,Math.ceil((a-c)/.8));for(let d=1;d<h;d++){const p=c+(a-c)*d/h;o.push([f[0]+Math.cos(p)*12*1.4,f[1]+Math.sin(p)*12*1.4]),l.push(!1)}return l.push(!1),Ch(o)&&Di(o)>0?{pts:o,real:l}:null}function Ay(n,e){const t=n.length,i=[...Array(t).keys()],s=[],r=(c,a)=>a===(c+1)%t?e[c]:!1;let o=0;for(;i.length>3&&o++<400;){let c=-1,a=-1;for(let f=0;f<i.length;f++){const h=n[i[(f+i.length-1)%i.length]],d=n[i[f]],p=n[i[(f+1)%i.length]],u=Yi(h,d,p);if(u<=1e-12||i.some(m=>{const M=n[m];return M!==h&&M!==d&&M!==p&&Yi(h,d,M)>=-1e-12&&Yi(d,p,M)>=-1e-12&&Yi(p,h,M)>=-1e-12}))continue;const _=ji(h,d)+ji(d,p)+ji(p,h),g=u/(_*_);g>a&&(a=g,c=f)}if(c<0)return null;s.push([i[(c+i.length-1)%i.length],i[c],i[(c+1)%i.length]]),i.splice(c,1)}s.push(i.slice());let l=s;for(let c=!0;c;){c=!1;for(let a=0;a<l.length&&!c;a++)for(let f=a+1;f<l.length&&!c;f++)for(let h=0;h<l[a].length&&!c;h++){const d=l[a][h],p=l[a][(h+1)%l[a].length],u=l[f].findIndex((M,R)=>M===p&&l[f][(R+1)%l[f].length]===d);if(u<0)continue;const _=[...l[a].slice(h+1),...l[a].slice(0,h+1)],g=[...l[f].slice(u+1),...l[f].slice(0,u+1)],m=[..._.slice(0,-1),...g.slice(0,-1)];m.every((M,R)=>Yi(n[M],n[m[(R+1)%m.length]],n[m[(R+2)%m.length]])>-1e-9)&&(l=l.filter((M,R)=>R!==a&&R!==f),l.push(m),c=!0)}}return l.map(c=>({pts:c.map(a=>n[a]),real:c.map((a,f)=>r(a,c[(f+1)%c.length]))}))}function Ta(n,e){const t=Xn(Math.abs(n[1])<.9?zn([0,1,0],n):[1,0,0]),i=zn(n,t);return{n,o:e,e:t,g:i,to2:s=>{const r=$t(s,e);return[Ct(r,t),Ct(r,i)]},to3:s=>[0,1,2].map(r=>e[r]+t[r]*s[0]+i[r]*s[1])}}function Ry(n,e,t,i){const s=(c,a)=>{const f=Xn($t(e.to3(a),e.to3(c))),h=zn(f,e.n);return{n:h,w:Ct(h,e.to3(c))}},r=[];let o=n.slice();for(const c of t){const a=c.pts.map((h,d)=>({...s(h,c.pts[(d+1)%c.pts.length]),real:c.real[d]}));for(const h of n){let d=h;for(const p of a)if(d=qs(d,p.n,p.w-(p.real?i/2:0),1,p.real),!d)break;d&&r.push(d)}const f=[];for(const h of o){let d=h;for(const p of a){const u=p.w+(p.real?i/2:0),_=qs(d,p.n,u,-1,p.real);if(_&&f.push(_),d=qs(d,p.n,u,1,p.real),!d)break}}o=f}const l=c=>c.filter(a=>Xi(a).volume>2e-7);return{inside:l(r),outside:l(o)}}function Cy(n,e){Co(n.faces.length);for(const t of n.faces)for(const i of e.faces){if(Ct(t.n,i.n)>-.9999||Math.abs(t.w+i.w)>2e-4)continue;const s=Ta(t.n,t.v[0]);let r=t.v.map(l=>s.to2(l)),o=i.v.map(l=>s.to2(l));Di(r)<0&&r.reverse(),Di(o)<0&&o.reverse();for(let l=0;l<o.length&&r.length;l++){const c=o[l],a=o[(l+1)%o.length],f=[];for(let h=0;h<r.length;h++){const d=r[h],p=r[(h+1)%r.length],u=Yi(c,a,d),_=Yi(c,a,p);if(u>=0&&f.push(d),u>0&&_<0||u<0&&_>0){const g=u/(u-_);f.push([d[0]+(p[0]-d[0])*g,d[1]+(p[1]-d[1])*g])}}r=f}if(r.length>=3&&Math.abs(Di(r))>2e-6)return!0}return!1}function ca(n){const e=n.map((i,s)=>s),t=[];for(;e.length;){const i=[e.shift()];for(let s=0;s<i.length;s++)for(let r=e.length-1;r>=0;r--)Cy(n[i[s]],n[e[r]])&&i.push(...e.splice(r,1));t.push(i.map(s=>n[s]))}return t}function qf(n,e,t,i){const s=[];for(const r of n){const o=r.faces.find(f=>Ct(f.n,e.n)>.999&&Math.abs(f.w-Ct(e.n,e.o))<.01);if(!o)continue;let l=o.v.map(f=>e.to2(f));Di(l)<0&&(l=l.reverse());let c=0,a=1;for(let f=0;f<l.length;f++){const h=l[f],d=l[(f+1)%l.length],p=Yi(h,d,t),u=Yi(h,d,i);if(p<0&&u<0){c=2;break}p<0?c=Math.max(c,p/(p-u)):u<0&&(a=Math.min(a,p/(p-u)))}if(a-c>1e-4){const f=h=>e.to3([t[0]+(i[0]-t[0])*h,t[1]+(i[1]-t[1])*h]);s.push([f(c),f(a)])}}return s}const Gt={work:6e4,ms:60,cellsMax:48,cellCost:.3,cap:40,minSpan:.04,minVol:2e-5,kerf:.008,sweep:1.6,beam:.03,near:.1,need:.4,face:.4,deep:2.5,grace:.4,weld:.9,weldGap:.03,pushMax:.15,weldReach:.3,wallReach:.14,snap:.4,calm:20},Hc=new Set(["top","leg","plank","sheet","crate","crateL","plate","leaf","side","pallet","rod","door","pad","tube","tray","grille","outersheet","flight"]),Py={hinge:.075,rivet:.06,weld:.09,dowel:.065,seam:.045,rail:.1,clip:.06,mount:.07},Vi=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],Hi=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Ji=n=>[-n[0],-n[1],-n[2],n[3]],Ln=(n,e)=>Jt(Ji(n.q),$t(e,n.p)),gn=(n,e)=>Vi(Jt(n.q,e),n.p),Ei=n=>+n.toFixed(5),Gc=n=>n.cells?{c:n.cells.map(Gc)}:n.faces.map(e=>[e.n.map(Ei),Ei(e.w),e.cut?1:0,e.v.map(t=>t.map(Ei))]),Vc=n=>n.c?cs(n.c.map(Vc)):{faces:n.map(([e,t,i,s])=>({n:e,w:t,cut:!!i,v:s}))};function ky({S:n,C:e,phys:t,ev:i,mut:s,cap:r=Gt.cap,onSplit:o=()=>{},onMerge:l=()=>{},onBorn:c=()=>{},onWeld:a=()=>{}}){Object.assign(n,{pieces:new Map,merged:[],split:[],splitN:0,weldN:0,stroke:null,weld:null,beads:new Map});const f=t.kind==="rapier",h=new Map,d=C=>{const A=n.pieces.get(C);if(A)return A.poly;if(!h.has(C)){const B=t.half(C),J=e.parts.find(ee=>ee.id===C);h.set(C,J&&J.poly?J.poly:J&&J.shape==="cyl"?Th(B[0],B[1]):Bf(B))}return h.get(C)},p=C=>n.pieces.get(C)||null,u=C=>f&&t.has(C)&&C!==n.held&&Hc.has(n.partKind.get(C)),_=C=>C.la&&t.has(C.a)?gn(t.pose(C.a),C.la):C.at,g=C=>[...n.joints.values()].filter(A=>A.a===C||A.b===C),m=C=>C.id.startsWith("weld:")?"seam":C.kind;function M(C){const A=n.beads.get(C.id);if(A&&t.has(A.a)){const B=t.pose(A.a);return A.pts.map(J=>gn(B,J))}return[_(C)]}const R=(C,A)=>{let B=null,J=1;for(const ee of g(C)){if(ee.kind==="hook")continue;const xe=s.has("anyjoint")&&ee.kind==="hinge"?9:Py[m(ee)]||Gt.near;for(const ve of M(ee)){const ue=mn($t(ve,A))/xe;ue<J&&(J=ue,B=ee)}}return B},v=(C,A)=>((!n.refused||n.t-n.refused.t>.8||n.refused.why!==A)&&i("cut_refused",{id:C,why:A}),n.refused={t:n.t,why:A,id:C},null),y=typeof performance<"u"?()=>performance.now():()=>Date.now();let T=!1,b=0;function E(C,A,B,J){if(T)return B();T=!0;const ee=y(),xe=s.has("nocutcap");qn.n=0,qn.max=xe?1/0:Gt.work,qn.until=xe?1/0:ee+Gt.ms;try{if(s.has("cutfault")&&A!=="plan"&&A!=="weld"&&++b%7===0)throw new Error("проба: сбой в резе");return B()}catch(ve){if(ve&&ve.heavy)return A!=="plan"&&A!=="weld"&&v(C,"сложно"),J("сложно");if(s.has("nocutcatch"))throw ve;return i("cut_error",{id:C,what:A,msg:String(ve&&ve.message||ve).slice(0,160)}),typeof console<"u"&&console.warn("[freecut]",A,C,ve),A!=="plan"&&A!=="weld"&&v(C,"сбой"),J("сбой")}finally{T=!1;const ve=y()-ee;qn.peak=Math.max(qn.peak,qn.n),n.work={what:A,id:C,n:qn.n,ms:ve},qn.max=1/0,qn.until=1/0}}const k=(C,A,B={})=>{n.last={what:C,id:A,t:n.t,...B,n:n.work?n.work.n:0,ms:n.work?+n.work.ms.toFixed(1):0}};function I(C){for(const A of g(C))t.unjoint(A.id),n.joints.delete(A.id),n.beads.delete(A.id);if(n.pieces.delete(C))for(const A of n.pieces.values())A.mate&&A.mate.id===C&&(A.mate=null);n.partKind.delete(C),n.partSm.delete(C),h.delete(C),n.stroke&&n.stroke.id===C&&(n.stroke=null)}function D(C){let A=0,B=null;for(const J of C.faces)A+=J.len,(!B||J.len>B.len)&&(B=J);return B&&B.len>=A*.7?B:null}function z(C){let A=$t(C.p1,C.p0);mn(A)<.02&&(A=C.right);const B=D(C),J=B?Hi(B.n,-1):C.d,ee=zn(A,J),xe=Hi(Vi(C.p0,C.p1),.5),ve=mn(ee)>1e-4?Xn(ee):Xn(zn(C.right,J)),ue=Xn($t(A,Hi(J,Ct(A,J))));return{n:ve,w:Ct(ve,xe),e:ue,d:J}}function X(C){const{n:A,w:B,e:J,d:ee}=z(C),xe=d(C.id),ve=la(xe,A,B,J);if(!ve||ve[1]-ve[0]<1e-4)return{ok:!1,cover:0};const ue=Math.min(Ct(J,C.p0),Ct(J,C.p1))-Gt.beam,Re=Math.max(Ct(J,C.p0),Ct(J,C.p1))+Gt.beam,Se=ve[1]-ve[0],Xe=St=>Math.max(0,Math.min(1,(Math.min(Re,St[1])-Math.max(ue,St[0]))/(St[1]-St[0])));let je=Xe(ve);if(je>=Gt.face)for(const St of C.ns){const Zt=la(xe,A,B,J,vt=>Ct(St,vt.n)>.999);Zt&&Zt[1]-Zt[0]>.02&&(je=Math.max(je,Xe(Zt)))}const Ce=la(xe,A,B,ee),ft=!!Ce&&Ce[1]-Ce[0]>Gt.deep*Se,kt=N(C,xe,J,ue,Re);return kt&&!s.has("wholesec")?(je=Math.max(je,Xe(kt.span)),{ok:je>=Gt.need&&!ft,cover:ft?0:je,lim:kt.many?{e:J,a:kt.span[0]-.004,b:kt.span[1]+.004}:null}):{ok:je>=Gt.need&&!ft,cover:ft?0:je}}function N(C,A,B,J,ee){const xe=D(C);if(!xe||!xe.pts.length)return null;const ve=Ta(xe.n,xe.pts[0]),ue=ve.to2(C.p0),Re=ve.to2(C.p1),Se=Math.hypot(Re[0]-ue[0],Re[1]-ue[1]);if(Se<.02)return null;const Xe=[(Re[0]-ue[0])/Se,(Re[1]-ue[1])/Se],je=6,Ce=[ue[0]-Xe[0]*je,ue[1]-Xe[1]*je],ft=[Re[0]+Xe[0]*je,Re[1]+Xe[1]*je],kt=qf(pi(A),ve,Ce,ft).map(([nn,ut])=>{const en=Ct(B,nn),Mt=Ct(B,ut);return en<Mt?[en,Mt]:[Mt,en]}).sort((nn,ut)=>nn[0]-ut[0]),St=[];for(const nn of kt){const ut=St[St.length-1];ut&&nn[0]<=ut[1]+.003?ut[1]=Math.max(ut[1],nn[1]):St.push(nn.slice())}if(!St.length)return null;const Zt=nn=>Math.min(ee,nn[1])-Math.max(J,nn[0]),vt=St.reduce((nn,ut)=>Zt(ut)>Zt(nn)?ut:nn);return Zt(vt)>0?{span:vt,many:St.length>1}:null}const H=C=>E(C.id,"plan",()=>te(C),A=>({kind:"line",ok:!1,cover:0,why:A,draw:[]}));function te(C){const A=d(C.id),B=pi(A),J=()=>{const Mt=z(C),At=X(C),jt=At.lim?cs(pi(A).filter(Qt=>Pe(Qt,Mt.n,Mt.w,At.lim))):A;return{kind:"line",ok:At.ok&&C.t>.15,cover:At.cover,n:Mt.n,w:Mt.w,lim:At.lim,why:"",draw:ly(jt,Mt.n,Mt.w).flatMap(Qt=>Qt.map((bn,ci)=>[bn,Qt[(ci+1)%Qt.length]]))}},ee=D(C);if(!ee||ee.pts.length<3||s.has("oneplane"))return J();const xe=Ta(ee.n,ee.pts[0]),ve=ee.pts.map(xe.to2),ue=Ey(ve);if(ue.kind==="line")return J();const Re=Hf(A,xe.n),Se=Re[1]-Re[0],Xe=Mt=>Mt.flatMap(([At,jt])=>qf(B,xe,At,jt));if(ue.kind==="bad")return{kind:"bad",ok:!1,cover:.3,why:"контур",F:xe,draw:Xe(ve.slice(1).map((Mt,At)=>[ve[At],Mt]))};if(ue.kind==="loop"){const Mt=ue.pts,At=Mt.map((Qt,bn)=>[Qt,Mt[(bn+1)%Mt.length]]),jt=Se<=Ti.flat||s.has("deephole");return{kind:"loop",ok:jt&&C.t>.15,cover:1,why:jt?"":"объёмная",F:xe,pts:Mt,real:Mt.map(()=>!0),draw:Xe(At)}}const je=Ty(ue.pts),Ce=ue.pts,ft=Ce.length,kt=(Mt,At)=>[At[0]+(At[0]-Mt[0])/(Math.hypot(At[0]-Mt[0],At[1]-Mt[1])||1)*6,At[1]+(At[1]-Mt[1])/(Math.hypot(At[0]-Mt[0],At[1]-Mt[1])||1)*6],St=Xe(Ce.slice(1).map((Mt,At)=>[Ce[At],Mt])),Zt=Xe([[Ce[0],kt(Ce[1],Ce[0])],[Ce[ft-1],kt(Ce[ft-2],Ce[ft-1])]]),vt=Mt=>Mt.reduce((At,[jt,Qt])=>At+mn($t(jt,Qt)),0),nn=vt(St),ut=vt(Zt),en=nn/(nn+ut||1);return{kind:"open",ok:!!je&&en>=Gt.need&&C.t>.15,cover:je?en:.2,why:je?"":"контур",F:xe,pts:je&&je.pts,real:je&&je.real,draw:[...St,...Zt]}}function j(C,A,B,J){const ee=t.pose(C.id),xe=Ln(ee,C.at),ve=Ln(ee,A);let ue=n.stroke;if(ue&&ue.id!==C.id&&n.firing&&t.has(ue.id)){if(ue.ok||ue.faces.reduce((ft,kt)=>ft+kt.len,0)>.1)return ue.seen=n.t,ue.prog;n.stroke=ue=null}ue&&(ue.id!==C.id||!n.firing&&n.t-ue.seen>Gt.grace)&&(_e(),ue=null),ue||(ue=n.stroke={id:C.id,p0:xe,p1:xe,d:Jt(Ji(ee.q),B),right:Jt(Ji(ee.q),Xn(zn(B,Math.abs(B[1])>.98?[1,0,0]:[0,1,0]))),t:0,cover:0,prog:0,path:[xe],ns:[],faces:[],ok:!1});let Re=null;if(C.n){const ft=Jt(Ji(ee.q),C.n),kt=Ct(ft,xe);Re=ue.faces.find(St=>Ct(St.n,ft)>.999&&Math.abs(St.w-kt)<.01),Re||(Re={n:ft,w:kt,len:0,pts:[]},ue.faces.push(Re)),ue.ns.some(St=>Ct(St,ft)>.999)||ue.ns.push(ft)}ue.t+=J,ue.seen=n.t;const Se=$t(xe,ue.p1),Xe=mn(Se),je=ue.p1;if(Xe>1e-5&&(ue.p1=Vi(ue.p1,Hi(Se,Math.min(1,Gt.sweep*J/Xe)))),Re){Re.len+=mn($t(ue.p1,je))+1e-6;const ft=Vi(ue.p1,Hi(Re.n,Re.w-Ct(Re.n,ue.p1))),kt=Re.pts[Re.pts.length-1];(!kt||mn($t(ft,kt))>.012)&&(Re.pts.push(ft),Re.pts.length>400&&Re.pts.shift())}mn($t(ue.p1,ue.path[ue.path.length-1]))>.012&&ue.path.length<400&&(ue.path.push(ue.p1),ue.plan=null),ue.d=Xn($t(Hi(Vi(ue.p0,ue.p1),.5),ve));const Ce=ue.plan&&ue.path.length>2&&ue.t>.4?ue.plan:ue.plan=H(ue);return ue.ok=Ce.ok,ue.cover=Ce.cover,ue.why=Ce.why,ue.kind=Ce.kind,ue.prog=Math.min(1,Ce.cover/Gt.need,ue.t/.15),ue.path.length<=2&&(ue.plan=null),s.has("autocut")&&ue.ok&&ue.cover>.9&&_e(),ue.prog}function _e(){const C=n.stroke;if(n.stroke=null,!C||!t.has(C.id))return;const A=H(C),B=A.pts?A.pts.length:2,J=pi(d(C.id)).length,ee={line:"рез прямой",open:"рез ломаной",loop:"вырез",bad:"рез"}[A.kind]||"рез";if(!A.ok){A.why&&v(C.id,A.why),i("cut_short",{id:C.id,cover:+A.cover.toFixed(2),how:A.kind,why:A.why||""}),k(ee,C.id,{pts:B,cells:J,out:"мало"+(A.why?" ("+A.why+")":"")});return}const xe=A.kind==="line"?de(C.id,A.n,A.w,A.lim):ze(C.id,A.F,A.pts,A.real,A.kind);k(ee,C.id,{pts:B,cells:J,out:xe?xe.length+" куск.":"отказ «"+(n.refused&&n.refused.t===n.t&&n.refused.why||"?")+"»"})}function oe(){const C=n.stroke;if(!C||!t.has(C.id)||s.has("nopreview"))return null;const A=H(C);return{id:C.id,ok:A.ok,kind:A.kind,n:A.n,w:A.w,plan:A.draw,F:A.F,pts:A.pts}}function ye(){n.stroke&&(!t.has(n.stroke.id)||!n.firing&&n.t-n.stroke.seen>.05)&&_e(),n.weld&&n.t-n.weld.seen>Gt.grace&&(n.weld=null)}const de=(C,A,B,J=null)=>E(C,"split",()=>se(C,A,B,J),()=>null),Pe=(C,A,B,J)=>{const ee=la(C,Xn(A),B,J.e);return!!ee&&ee[1]>J.a&&ee[0]<J.b};function Ue(C,A,B,J){const ee=Xn(A),xe=Gt.kerf/2,ve=[],ue=[],Re=[];for(const Ce of d(C).cells){if(!Pe(Ce,ee,B,J)){Re.push([Ce,Ct(ee,Xi(Ce).center)-B<=0?0:1]);continue}const ft=qs(Ce,ee,B-xe,1),kt=qs(Ce,ee,B+xe,-1);ft&&ve.push([ft,0]),kt&&ue.push([kt,1])}if(!ve.length||!ue.length)return v(C,"мелко");const Se=[...ve,...ue,...Re],Xe=new Map(Se),je=ca(Se.map(Ce=>Ce[0])).map(Ce=>({poly:cs(Ce),side:Ce.filter(ft=>Xe.get(ft)).length*2>Ce.length?1:0}));return!s.has("nomin")&&je.some(Ce=>Xi(Ce.poly).volume<Gt.minVol)?v(C,"мелко"):mt(C,je,je.length>1?Ce=>Ct(ee,Ce)-B<=0?0:1:null)}function se(C,A,B,J){if(!u(C))return null;if(J&&d(C).cells)return Ue(C,A,B,J);const ee=oy(d(C),A,B,Gt.kerf);if(!ee)return v(C,"мелко");if(!s.has("nomin"))for(const ue of ee){const Re=Hf(ue,Xn(A));if(Xi(ue).volume<Gt.minVol||Re[1]-Re[0]<Gt.minSpan)return v(C,"мелко")}const xe=Xn(A),ve=ee.flatMap((ue,Re)=>(ue.cells?ca(ue.cells).map(cs):[ue]).map(Se=>({poly:Se,side:Re})));return mt(C,ve,ue=>Ct(xe,ue)-B<=0?0:1)}const ze=(C,A,B,J,ee)=>E(C,"contour",()=>Be(C,A,B,J,ee),()=>null);function Be(C,A,B,J,ee){if(!u(C))return null;const xe=Ay(B,J);if(!xe)return v(C,"контур");const ve=pi(d(C)),ue=Ry(ve,A,xe,Gt.kerf);if(!ue.inside.length||!ue.outside.length)return v(C,"мелко");const Re=[...ca(ue.outside).map(Ce=>({poly:cs(Ce),side:0})),...ca(ue.inside).map(Ce=>({poly:cs(Ce),side:1}))],Se=Re.filter(Ce=>Xi(Ce.poly).volume<Gt.minVol),Xe=Re.filter(Ce=>!Se.includes(Ce));if(Xe.length<2||!Xe.some(Ce=>Ce.side)||!Xe.some(Ce=>!Ce.side))return v(C,"мелко");const je=mt(C,Xe,null,ee);if(je&&ee==="loop")for(let Ce=0;Ce<je.length;Ce++)Xe[Ce].side&&!g(je[Ce]).length&&t.velocity(je[Ce],Hi(Jt(t.pose(je[Ce]).q,A.n),.9));return je}const Ye=()=>[...n.pieces.values()].reduce((C,A)=>C+pi(A.poly).length,0),We=C=>1+(pi(C).length-1)*(s.has("cellcost")?1:Gt.cellCost),Ze=()=>[...n.pieces.values()].reduce((C,A)=>C+We(A.poly),0);function mt(C,A,B,J="line"){const ee=n.pieces.get(C),xe=ee?We(ee.poly):0,ve=A.reduce((ut,en)=>ut+We(en.poly),0)-xe;if(!s.has("nocutcap")&&A.some(ut=>pi(ut.poly).length>Gt.cellsMax))return v(C,"сложно");if(!s.has("nocap")){for(;Ze()+ve>r+1e-9&&Fe(C););if(Ze()+ve>r+1e-9)return v(C,"много кусков")}if(n.carry&&n.carry.has(C))return v(C,"в руках");const ue=A.map(ut=>Xi(ut.poly)),Re=ue.reduce((ut,en)=>ut+en.volume,0),Se=t.pose(C),Xe=t.mass(C)||1,je=n.partSm.get(C)??.3,Ce=n.partKind.get(C),ft=ee||{root:C,mat:(e.parts.find(ut=>ut.id===C)||{}).mat||"steel",prefab:(e.parts.find(ut=>ut.id===C)||{}).prefab||""},kt=g(C).map(ut=>({j:ut,l:Ln(Se,_(ut)),at:_(ut)}));for(const{j:ut}of kt)t.unjoint(ut.id);t.remove(C),ee?n.pieces.delete(C):n.split.push(C),n.partKind.delete(C),n.partSm.delete(C),h.delete(C);for(const ut of n.pieces.values())ut.mate&&ut.mate.id===C&&(ut.mate=null);const St=A.map((ut,en)=>{const Mt=ue[en].center,At=`${ft.root}#${++n.splitN}`,jt=Uc(ut.poly,Mt),Qt=gn(Se,Mt),bn=ue[en].volume/Re,ci={id:At,root:ft.root,prefab:ft.prefab,mat:ft.mat,kind:Ce,poly:jt,born:n.t,mass:Xe*bn,sm:Math.max(.05,je*bn),mate:null};return Qe(ci,Qt,Se.q),n.pieces.set(At,ci),{id:At,p:Qt,c:Mt,side:ut.side,poly:ut.poly}}),Zt=St.find(ut=>ut.side===0),vt=St.find(ut=>ut.side===1);if(Zt&&vt)for(const[ut,en]of[[Zt,vt],[vt,Zt]])n.pieces.get(ut.id).mate={id:en.id,p:$t(ut.c,en.c),q:[0,0,0,1]};const nn=ut=>{const en=B?St.filter(At=>At.side===B(ut)):St,Mt=At=>Eh(ut,At.poly);return en.reduce((At,jt)=>Mt(jt)<Mt(At)?jt:At,en[0]||St[0])};for(const{j:ut,l:en,at:Mt}of kt){if(s.has("noreassign")){n.joints.delete(ut.id),n.beads.delete(ut.id);continue}const At=nn(en),jt={...ut,a:ut.a===C?At.id:ut.a,b:ut.b===C?At.id:ut.b,at:Mt};jt.la=Ln(t.pose(jt.a),Mt),n.joints.set(ut.id,jt),t.joint(ut.id,jt.a,jt.b,Mt,m(jt)!=="seam");const Qt=n.beads.get(ut.id);Qt&&Qt.a===C&&(Qt.pts=Qt.pts.map(bn=>Ln(t.pose(At.id),gn(Se,bn))),Qt.a=At.id)}for(const ut of St)g(ut.id).length||c(ut.id),t.velocity(ut.id,Se.v);return o(C,nn,Se,St.map(ut=>ut.id)),i("split",{id:C,into:St.map(ut=>ut.id),how:J,pieces:n.pieces.size,cells:Ye(),load:+Ze().toFixed(1)}),St.map(ut=>ut.id)}function Qe(C,A,B){t.addPart({id:C.id,shape:"hull",poly:C.poly,h:ay(C.poly),p:A,q:B,mass:C.mass},{}),t.release(C.id),n.partKind.set(C.id,C.kind),n.partSm.set(C.id,C.sm)}function gt(C,A,B,J,ee){let xe=0;for(const ve of A){for(;Ze()+1>r&&Fe(""););if(Ze()+1>r)break;const ue=Xi(ve),Re=ue.center,Se=`${ee}#${++n.splitN}`,Xe={id:Se,root:ee,prefab:C,mat:"glass",kind:"shard",poly:Uc(ve,Re),born:n.t,mass:.06,sm:.05,mate:null};Qe(Xe,gn(B,Re),B.q),n.pieces.set(Se,Xe);const je=Jt(B.q,Re),Ce=mn(je)||1;t.velocity(Se,[0,1,2].map(ft=>J[ft]*.25+je[ft]/Ce*.7+(ft===1?.5:0))),xe++}return xe}const xt=(C,A)=>(t.has(C)||s.has("keepgone"))&&C!==n.held&&!g(C).length&&n.t-n.pieces.get(C).born>=A&&t.pose(C).sleep&&t.restsOnStatic(C);function Fe(C,A=0){for(const B of[...n.pieces.values()].sort((J,ee)=>J.born-ee.born))if(B.id!==C&&xt(B.id,A))return qe(B.id),!0;return!1}function qe(C){const A=n.pieces.get(C),B=t.pose(C);t.freeze(C),n.pieces.delete(C),n.partKind.delete(C),n.partSm.delete(C);for(const J of n.pieces.values())J.mate&&J.mate.id===C&&(J.mate=null);n.merged.push({id:C,root:A.root,mat:A.mat,poly:A.poly,p:B.p,q:B.q,prefab:A.prefab,kind:A.kind,mass:A.mass,sm:A.sm}),l(C,B),i("merged",{id:C,pieces:n.pieces.size,merged:n.merged.length})}function et(C){const A=n.merged.findIndex(ee=>ee.id===C);if(A<0||s.has("nothaw"))return!1;for(;Ze()+We(n.merged[A].poly)>r&&Fe(C););const B=n.merged.splice(A,1)[0];t.thaw(C);const J={id:C,root:B.root,prefab:B.prefab||"",mat:B.mat,kind:B.kind||"crate",poly:B.poly,born:n.t,mass:B.mass||Math.max(.1,Xi(B.poly).volume*300),sm:B.sm??.3,mate:null};return Qe(J,B.p,B.q),n.pieces.set(C,J),i("thawed",{id:C}),!0}let nt=0;function Je(){if(!(n.t<nt)){if(nt=n.t+1,!s.has("keepgone"))for(const C of[...n.pieces.keys()])t.has(C)||I(C);Ze()>r*.75&&Fe("",Gt.calm)}}function bt(C,A,B,J,ee){if(C.cells||B.cells){let ue={gap:9,at:ee};for(const Re of pi(C))for(const Se of pi(B)){const Xe=bt(Re,A,Se,J,ee);(Xe.gap<ue.gap-1e-4||Xe.gap<Gt.weldGap&&mn($t(Xe.at,ee))<mn($t(ue.at,ee)))&&(ue=Xe)}return ue}let xe=ee,ve=ee;for(let ue=0;ue<24;ue++){ve=gn(J,Fc(B,Ln(J,xe)));const Re=gn(A,Fc(C,Ln(A,ve))),Se=mn($t(Re,xe));if(xe=Re,ue&&Se<1e-5)break}return{gap:mn($t(xe,ve)),at:Hi(Vi(xe,ve),.5)}}const Ae=[0,0,0,1],Ve=new Map,lt=C=>(Ve.has(C.id)||Ve.set(C.id,{poly:Bf([(C.x1-C.x0)/2,(C.y1-C.y0)/2,(C.z1-C.z0)/2]),s:{p:[(C.x0+C.x1)/2,(C.y0+C.y1)/2,(C.z0+C.z1)/2],q:Ae}}),Ve.get(C.id)),ct=C=>C.kind!=="glass"&&C.kind!=="door"&&C.kind!=="note",ne=C=>C[1]<.06&&e.hatches.some(A=>C[0]>A.x0-.05&&C[0]<A.x1+.05&&C[2]>A.z0-.05&&C[2]<A.z1+.05),Lt=(C,A)=>s.has("weldall")?"":C.kind==="glass"?"окно":C.kind==="door"?"дверь":C.kind==="floor"&&ne(A)?"люк":"",pt=(C,A,B)=>C.x0>A.x1+B||A.x0>C.x1+B||C.y0>A.y1+B||A.y0>C.y1+B||C.z0>A.z1+B||A.z0>C.z1+B;function yt(C,A){const B=[],J=d(C),ee=t.pose(C),xe=t.aabb(C),ve=Gt.weldGap,ue=(Re,Se,Xe,je=null)=>{const Ce=bt(J,ee,Se,Xe,A);Ce.gap<=ve&&B.push({with:Re,at:Ce.at,gap:Ce.gap,d:mn($t(Ce.at,A)),box:je,no:je?Lt(je,Ce.at):""})};for(const Re of t.bodies())Re!==C&&!pt(xe,t.aabb(Re),ve)&&ue(Re,d(Re),t.pose(Re));for(const Re of e.statics)if(Re.kind!=="note"&&!(Re.kind==="glass"&&(n.windows.get(Re.id)||{}).broken)&&!pt(xe,Re,ve)){const Se=lt(Re);ue("world",Se.poly,Se.s,Re)}for(const Re of n.merged)pt(xe,Ke(Re),ve)||ue("world",Re.poly,Re);return B.sort((Re,Se)=>Re.d-Se.d)}const Ke=C=>{if(!C.bb){const A={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const B of C.poly.faces)for(const J of B.v){const ee=gn(C,J);A.x0=Math.min(A.x0,ee[0]),A.x1=Math.max(A.x1,ee[0]),A.y0=Math.min(A.y0,ee[1]),A.y1=Math.max(A.y1,ee[1]),A.z0=Math.min(A.z0,ee[2]),A.z1=Math.max(A.z1,ee[2])}C.bb=A}return C.bb},Tt=C=>f&&t.has(C)&&n.partKind.get(C)!=="shard"&&(!s.has("weldkind")||Hc.has(n.partKind.get(C))),V=(C,A)=>[C,A].sort().join("|"),Z=(C,A,B)=>[...n.joints.values()].find(J=>V(J.a,J.b)===V(C,A)&&(A!=="world"||Math.min(...M(J).concat([_(J)]).map(ee=>mn($t(ee,B))))<.15))||null,L=C=>E(C&&C.id||n.held||"","weld",()=>P(C),A=>({why:A}));function P(C){if(s.has("weldnone"))return{why:"не варится"};if(n.held&&!n.drag&&f&&t.has(n.held)){const Re=t.pose(n.held).p,Se=n.ray,Xe=Se?Math.max(0,Ct($t(Re,Se.o),Se.d)):0,je=Se?Vi(Se.o,Hi(Se.d,Xe)):Re,Ce=vt=>Se?mn($t(vt.at,Vi(Se.o,Hi(Se.d,Math.max(0,Ct($t(vt.at,Se.o),Se.d)))))):vt.d,ft=yt(n.held,je).filter(vt=>!n.carry.has(vt.with)).sort((vt,nn)=>Ce(vt)-Ce(nn)),kt=ft.filter(vt=>!vt.no);if(!ft.length)return{why:"прижми"};if(!kt.length)return{why:ft[0].no};const St=kt[0],Zt=$(n.held,!1);return Zt.ok?{id:n.held,with:St.with,at:St.at,box:St.box,why:""}:{why:"упирается",into:Zt.into}}if(!C)return{why:""};if((C.kind==="bolt"||C.kind==="plate")&&C.box&&!C.seated&&(C={...C,kind:"static"}),C.kind==="bolt"||C.kind==="cable"||C.kind==="plate"&&!C.seated)return{why:"не тот режим"};if(C.kind==="hatch")return{why:"люк"};if(!f||C.kind==="note"||C.kind==="plate")return{why:"не варится"};let A=C.kind==="part"?C.id:null,B=null;if(C.kind==="static"){if(C.box&&!ct(C.box))return{why:C.box.kind==="glass"?"окно":C.box.kind==="door"?"дверь":"не варится"};for(const Re of t.bodies()){const Se=t.aabb(Re);if(pt(Se,{x0:C.at[0],x1:C.at[0],y0:C.at[1],y1:C.at[1],z0:C.at[2],z1:C.at[2]},Gt.wallReach))continue;const Xe=yt(Re,C.at).filter(je=>je.with==="world"&&je.d<Gt.wallReach);Xe.length&&(!B||Xe[0].d<B[0].d)&&(B=Xe,A=Re)}if(!A)return{why:"нет касания"}}else B=yt(A,C.at);if(!Tt(A))return{why:"не варится"};if(s.has("weldthin")&&(B=B.filter(Re=>Re.d<.04)),!B.length)return{why:"нет касания"};const J=B.filter(Re=>Re.d<=(Re.with==="world"?Gt.wallReach:Gt.weldReach)),ee=J.filter(Re=>!Re.no);if(!ee.length&&(J.length||B.length&&B.every(Re=>Re.no)))return{why:(J[0]||B[0]).no};if(B=B.filter(Re=>!Re.no),!ee.length)return{why:B.length&&B.some(Re=>Re.with!=="world")||B.length&&B[0].d<.6?"далеко от стыка":"нет касания"};const xe=ee.filter(Re=>!Z(A,Re.with,Re.at)),ve=xe.find(Re=>Re.with!=="world"&&Tt(Re.with))||xe[0];if(!ve){const Re=Z(A,ee[0].with,ee[0].at);return{id:A,with:ee[0].with,done:!0,why:m(Re)==="seam"?"сварено":"держится"}}const ue=$(A,!1);return ue.ok?{id:A,with:ve.with,at:ve.at,box:ve.box,why:""}:{why:"упирается",into:ue.into}}function $(C,A){if(s.has("weldthrough")||!t.bodyOverlaps||!t.has(C))return{ok:!0};const B=t.pose(C),J=n.carry&&n.carry.has(C)?[...n.carry]:[C],ee=je=>!J.includes(je),xe=je=>t.bodyOverlaps(C,je,B.q,ee).filter(Ce=>Ce.depth>Gt.weldGap).sort((Ce,ft)=>ft.depth-Ce.depth);let ve=B.p.slice(),ue=xe(ve);if(!ue.length)return{ok:!0};const Re=ue[0].id;for(let je=0;je<8&&ue.length;je++)ve=ve.map((Ce,ft)=>Ce+ue[0].n[ft]*(ue[0].depth-Gt.weldGap*.5)),ue=xe(ve);const Se=$t(ve,B.p),Xe=t.overlaps?t.overlaps(C,ve,B.q,()=>!0).filter(je=>je.depth>Gt.weldGap):[];if(ue.length||Xe.length||mn(Se)>Gt.pushMax)return{ok:!1,into:Re};if(A)for(const je of J){const Ce=t.pose(je);Ce&&t.setPose(je,Vi(Ce.p,Se),Ce.q,!1)}return{ok:!0,shift:Se}}function we(C,A){const B=L(C);if(B.why)return B;const J=V(B.id,B.with);let ee=n.weld;(!ee||ee.key!==J||n.t-ee.seen>Gt.grace)&&(ee=n.weld={key:J,a:B.id,b:B.with,prog:0,path:[]}),ee.seen=n.t,ee.prog+=A/Gt.weld,ee.at=B.at;const xe=t.pose(ee.a),ve=Ln(xe,C&&C.kind==="part"&&C.id===ee.a?C.at:B.at);if((!ee.path.length||mn($t(ve,ee.path[ee.path.length-1]))>.012)&&ee.path.length<32&&ee.path.push(ve),ee.prog<1)return{prog:ee.prog,with:B.with};n.weld=null;const ue=$(ee.a,!0);if(!ue.ok)return{why:"упирается",into:ue.into};ue.shift&&(ee.at=Vi(ee.at,ue.shift)),a(ee.a,ee.b);const Re=`weld:${++n.weldN}`,Se=t.pose(ee.a),Xe={id:Re,prefab:"",a:ee.a,b:ee.b,at:ee.at,la:Ln(Se,ee.at),strength:.9,kind:"seam"};return n.joints.set(Re,Xe),n.beads.set(Re,{a:ee.a,pts:ee.path}),s.has("weldfake")||t.joint(Re,Xe.a,Xe.b,Xe.at,!1),i("weld",{id:Re,a:Xe.a,b:Xe.b}),k("сварка",Xe.a,{pts:ee.path.length,out:"шов с "+(Xe.b==="world"?"миром":Xe.b)}),{prog:1,with:B.with,id:Re}}function pe(C){const A=new Set([C]),B=[C],J={ids:[],mass:0,world:0,bolts:0,seams:0,piece:!1,js:new Set};for(;B.length;){const ee=B.pop();J.ids.push(ee),J.mass+=t.mass(ee)||0,J.piece=J.piece||n.pieces.has(ee);for(const xe of g(ee)){J.js.add(xe);for(const ve of[xe.a,xe.b])ve!=="world"&&!A.has(ve)&&(A.add(ve),B.push(ve))}}for(const ee of J.js)ee.b==="world"&&J.world++,m(ee)==="seam"?J.seams++:J.bolts++;return J}function ke(C){const A=n.pieces.get(C),B=A&&A.mate;if(!B||!t.has(B.id)||g(C).length)return null;const J=t.pose(B.id),ee=t.pose(C),xe=gn(J,B.p),ve=Li(J.q,B.q);return mn($t(xe,ee.p))>Gt.snap||Math.min(...A.poly.faces.flatMap(Re=>Re.v.map(Se=>gn({p:xe,q:ve},Se)[1])))<-.03?null:{p:xe,q:ve}}const Ne=()=>({split:n.split.slice(),splitN:n.splitN,weldN:n.weldN,pieces:[...n.pieces.values()].map(C=>({id:C.id,root:C.root,prefab:C.prefab,mat:C.mat,kind:C.kind,mass:Ei(C.mass),sm:Ei(C.sm),mate:C.mate,poly:Gc(C.poly)})),merged:n.merged.map(C=>({id:C.id,root:C.root,mat:C.mat,prefab:C.prefab,kind:C.kind,mass:Ei(C.mass||0),sm:Ei(C.sm||.3),p:C.p.map(Ei),q:C.q.map(Ei),poly:Gc(C.poly)})),joints:[...n.joints.values()].filter(C=>C.id.startsWith("weld:")||C.id.startsWith("mount:")||n.pieces.has(C.a)||n.pieces.has(C.b)).map(C=>({id:C.id,prefab:C.prefab,a:C.a,b:C.b,la:C.la.map(Ei),strength:C.strength,kind:C.kind})),beads:[...n.beads].map(([C,A])=>[C,A.a,A.pts.map(B=>B.map(Ei))])});function Te(C){if(C){for(const A of C.joints)n.joints.has(A.id)&&(t.unjoint(A.id),n.joints.delete(A.id));for(const A of C.split){for(const B of g(A))t.unjoint(B.id),n.joints.delete(B.id);t.has(A)&&t.remove(A),n.partKind.delete(A),n.partSm.delete(A)}n.split=C.split.slice(),n.splitN=C.splitN,n.weldN=C.weldN;for(const A of C.pieces){const B={...A,poly:Vc(A.poly),born:0};Qe(B,[0,5,0],[0,0,0,1]),n.pieces.set(B.id,B)}for(const A of C.merged){const B={...A,poly:Vc(A.poly)};t.addFrozen(B),n.merged.push(B)}}}function Ie(C){if(C){for(const A of C.joints){if(!t.has(A.a)||A.b!=="world"&&!t.has(A.b))continue;const B=gn(t.pose(A.a),A.la);n.joints.set(A.id,{...A,at:B}),t.joint(A.id,A.a,A.b,B,m(A)!=="seam")}for(const[A,B,J]of C.beads)n.joints.has(A)&&n.beads.set(A,{a:B,pts:J})}}return{can:f,cap:r,load:Ze,costOf:We,forget:I,note:k,polyOf:d,pieceOf:p,canSplit:u,canWeld:Tt,worldAt:_,jointsOf:g,jointKind:m,spots:M,nearJoint:R,stroke:j,finish:_e,preview:oe,plan:H,addShards:gt,refreshStatics:()=>Ve.clear(),idle:ye,splitPart:de,cutContour:ze,cellCount:Ye,holeAt:(C,A,B,J)=>ze(C,Ta(A,B),J,J.map(()=>!0),"loop"),merge:qe,mergeOldest:Fe,thaw:et,calm:Je,weld:we,weldInfo:L,assembly:pe,snapPose:ke,snapshot:Ne,restoreBodies:Te,restoreJoints:Ie}}const Ly=[.105,.15,.006],Iy=.005,Dy={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]};function $f(n,e=[0,1,0]){const t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2];let i=[e[0]-n[0]*t,e[1]-n[1]*t,e[2]-n[2]*t];const s=Math.hypot(...i)||1;i=i.map(a=>a/s);const o=[[i[1]*n[2]-i[2]*n[1],i[2]*n[0]-i[0]*n[2],i[0]*n[1]-i[1]*n[0]],i,n],l=o[0][0]+o[1][1]+o[2][2];let c;if(l>0){const a=Math.sqrt(l+1)*2;c=[(o[1][2]-o[2][1])/a,(o[2][0]-o[0][2])/a,(o[0][1]-o[1][0])/a,a/4]}else if(o[0][0]>o[1][1]&&o[0][0]>o[2][2]){const a=Math.sqrt(1+o[0][0]-o[1][1]-o[2][2])*2;c=[a/4,(o[1][0]+o[0][1])/a,(o[2][0]+o[0][2])/a,(o[1][2]-o[2][1])/a]}else if(o[1][1]>o[2][2]){const a=Math.sqrt(1+o[1][1]-o[0][0]-o[2][2])*2;c=[(o[1][0]+o[0][1])/a,a/4,(o[2][1]+o[1][2])/a,(o[2][0]-o[0][2])/a]}else{const a=Math.sqrt(1+o[2][2]-o[0][0]-o[1][1])*2;c=[(o[2][0]+o[0][2])/a,(o[2][1]+o[1][2])/a,a/4,(o[0][1]-o[1][0])/a]}return c}function zy({S:n,C:e,phys:t,ev:i,mut:s}){n.notes=new Map,n.noteHeld=null;for(const f of e.statics)if(f.kind==="note"){const h=Dy[Os[e.prefabOf[f.prefab].wall]],d=[(f.x0+f.x1)/2,(f.y0+f.y1)/2,(f.z0+f.z1)/2];n.notes.set(f.prefab,{id:f.prefab,on:"world",p:[d[0]+h[0]*.009,d[1],d[2]+h[2]*.009],q:$f(h)})}function r(f){const h=n.notes.get(f);if(!h||n.noteHeld===f)return null;if(h.on==="world")return{p:h.p,q:h.q};const d=t.pose(h.on);return d?{p:gn(d,h.p),q:Li(d.q,h.q)}:null}function o(f){return!n.notes.has(f)||n.noteHeld?!1:(n.noteHeld=f,i("note_take",{id:f}),!0)}function l(f,h){const d=n.noteHeld;if(!d||!f||!f.at||!f.n||s.has("noteloose"))return!1;const p=Math.abs(f.n[1])>.8?[h[0],0,h[2]]:[0,1,0],u=[0,1,2].map(M=>f.at[M]+f.n[M]*Iy),_=$f(f.n,p),g=f.kind==="part"?f.id:null,m=g&&t.pose(g);return n.notes.set(d,m?{id:d,on:g,p:Ln(m,u),q:Li(Ji(m.q),_)}:{id:d,on:"world",p:u,q:_}),n.noteHeld=null,i("note_stick",{id:d,on:g||f.kind+":"+f.id}),!0}function c(f,h,d){for(const p of n.notes.values())if(p.on===f){const u=gn(d,p.p),_=Li(d.q,p.q),g=h(p.p),m=t.pose(g.id);Object.assign(p,{on:g.id,p:Ln(m,u),q:Li(Ji(m.q),_)})}}function a(f,h){for(const d of n.notes.values())d.on===f&&Object.assign(d,{on:"world",p:gn(h,d.p),q:Li(h.q,d.q)})}return{pose:r,take:o,stick:l,split:c,toFixed:a,ids:()=>[...n.notes.keys()],snapshot:()=>[...n.notes.values()].map(f=>({id:f.id,on:f.on,p:f.p.slice(),q:f.q.slice()})),restore(f){for(const h of f||[])n.notes.set(h.id,{...h})}}}const ua={cut:.6,weld:1.2};function Ny({S:n,C:e,ev:t,mut:i,nicheOfPanel:s}){Object.assign(n,{cableBreaks:new Map,cableLinks:[]});for(const v of e.cables)v.broken&&n.cableBreaks.set(v.id,[v.broken.slice()]);const r=()=>{n.cablesCut=new Set([...n.cableBreaks].filter(([,v])=>v.length).map(([v])=>v)),n.cableCutAt=Object.fromEntries([...n.cableBreaks].filter(([,v])=>v.length).map(([v,y])=>[v,y[y.length-1]]))};r();const o=Object.entries(e.nodes).filter(([,v])=>v.kind==="breaker").map(([v])=>v),l=new Map;for(const[v,y]of e.edges)l.set(v,[...l.get(v)||[],y]),l.set(y,[...l.get(y)||[],v]);const c=new Map,a=o.map(v=>(c.set(v,0),v));for(;a.length;){const v=a.shift();for(const y of l.get(v)||[])c.has(y)||(c.set(y,c.get(v)+1),a.push(y))}const f=v=>(l.get(v)||[]).filter(y=>(c.get(y)??99)<(c.get(v)??99)),h=v=>(l.get(v)||[]).filter(y=>(c.get(y)??-1)>(c.get(v)??99)),d=v=>n.cablesCut.has(v);function p(){const v=new Map,y=(E,k)=>{v.set(E,[...v.get(E)||[],k]),v.set(k,[...v.get(k)||[],E])};for(const[E,k]of e.edges)d(E)||d(k)||y(E,k);if(!i.has("cableweldfake"))for(const E of n.cableLinks)for(const k of f(E.from))for(const I of h(E.to))y(k,I);const T=new Set,b=[...n.breakers].filter(([,E])=>E).map(([E])=>E);for(;b.length;){const E=b.shift();if(!T.has(E)){T.add(E);for(const k of v.get(E)||[])!T.has(k)&&!n.breakers.has(k)&&b.push(k)}}return T}function u(v){const y=s(v),T=[];if(!y)return T;const b=E=>E[0]>y.x0-1e-6&&E[0]<y.x1+1e-6&&E[2]>y.z0-1e-6&&E[2]<y.z1+1e-6;for(const E of e.cables){const k=(n.cableBreaks.get(E.id)||[]).find(b);if(k){T.push({id:E.id,at:k,brk:!0,cut:!0});continue}for(let I=1;I<E.pts.length;I++){const D=E.pts[I-1],z=E.pts[I];if(Math.max(D[0],z[0])<y.x0||Math.min(D[0],z[0])>y.x1||Math.max(D[2],z[2])<y.z0||Math.min(D[2],z[2])>y.z1)continue;const X=Math.max(y.x0+.05,Math.min(y.x1-.05,(y.x0+y.x1)/2)),N=Math.max(y.z0+.05,Math.min(y.z1-.05,(y.z0+y.z1)/2));T.push({id:E.id,at:[D[0]===z[0]?D[0]:X,D[1],D[2]===z[2]?D[2]:N],brk:!1,cut:d(E.id)});break}}return T}function _(v,y){if((n.cableBreaks.get(v.id)||[]).some(k=>Math.hypot(k[0]-v.at[0],k[2]-v.at[2])<.1))return 1;const T="cable:"+v.id+":"+v.panel,b=(n.cutProg.get(T)||0)+y;if(n.cutProg.set(T,b),b<ua.cut)return b/ua.cut;n.cutProg.delete(T);const E=n.cableBreaks.get(v.id)||[];return E.push(v.at.slice()),n.cableBreaks.set(v.id,E),r(),t("cable_cut",{id:v.id,under:v.panel}),1}function g(v,y){if(!v||v.kind!=="cable")return null;const T=u(v.panel),b=T.find(E=>E.id===v.id);if(!b)return{why:"не здесь"};if(b.brk){const E=s(v.panel),k=z=>z[0]>E.x0-1e-6&&z[0]<E.x1+1e-6&&z[2]>E.z0-1e-6&&z[2]<E.z1+1e-6,I=(n.cableBreaks.get(v.id)||[]).some(z=>!k(z)),D=T.find(z=>z.id!==v.id&&z.brk&&f(z.id).some(y));return I&&D&&!n.cableLinks.some(z=>z.from===D.id&&z.to===v.id)?{verb:"link",from:D.id,to:v.id,with:D.id}:{verb:"join"}}return{why:b.cut?"не здесь":"цел"}}function m(v,y,T){const b=g(v,T);if(!b||b.why)return{why:b?b.why:"не здесь"};const E="cweld:"+v.id+":"+v.panel,k=(n.cutProg.get(E)||0)+y;if(n.cutProg.set(E,k),k<ua.weld)return{prog:k/ua.weld,verb:b.verb};n.cutProg.delete(E);const I=s(v.panel),D=z=>z[0]>I.x0-1e-6&&z[0]<I.x1+1e-6&&z[2]>I.z0-1e-6&&z[2]<I.z1+1e-6;if(b.verb==="join")i.has("cableweldfake")||(n.cableBreaks.set(v.id,(n.cableBreaks.get(v.id)||[]).filter(z=>!D(z))),r()),t("cable_weld",{id:v.id,how:"join",under:v.panel});else{const z=(n.cableBreaks.get(b.from)||[]).find(D),X=(n.cableBreaks.get(b.to)||[]).find(D);n.cableLinks.push({from:b.from,to:b.to,a:z,b:X}),t("cable_weld",{id:b.to,from:b.from,how:"link",under:v.panel})}return{prog:1,verb:b.verb}}const M=()=>({breaks:[...n.cableBreaks],links:n.cableLinks.map(v=>({...v}))});function R(v){v&&(n.cableBreaks=new Map(v.breaks.map(([y,T])=>[y,T.map(b=>b.slice())])),n.cableLinks=v.links.map(y=>({...y})),r())}return{powered:p,exposed:u,cutAt:_,weld:m,info:g,snapshot:M,restore:R,feedOf:f,loadOf:h}}const jr={crateL:1.9,pallet:1.7,crate:.65,tank:.25,leg:.1,top:.6,leaf:.3,plate:.15,debris:.1,plank:.45,sheet:.4,side:.45,door:1.5,monitor:.35,pad:.1,tube:.2,tray:.2,jbox:.25,shard:.05},qt={wheel:6,reach:2.3,cutRange:2.6,blast:14,cover:.15,pull:40,eject:.45,legKick:1.6,pullMin:3,hatchBurn:.7,light:.3,push:2.4,cableCut:.6,doorTime:.6,cabTime:.45,cabAngle:1.85,body:80,seam:320,arm:.5,impact:5,life:.05,strain:.75,lift:18,drag:1.5,dragForce:700,dragFar:2.4,aimCone:.026},Uy={safe:2.6,perM:22,stun:.35,stunMax:2.5,regen:12,wait:5},Fy=.05,Yf=Math.PI/2,xr=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Kf=n=>[0,Math.sin(n/2),0,Math.cos(n/2)];function Jf(n,e,t,i,s){const r=[-i[0],-i[1],-i[2],i[3]],o=Jt(r,[n[0]-t[0],n[1]-t[1],n[2]-t[2]]),l=Jt(r,e);let c=0,a=1e9;for(let f=0;f<3;f++){if(Math.abs(l[f])<1e-9){if(o[f]<-s[f]||o[f]>s[f])return null;continue}let h=(-s[f]-o[f])/l[f],d=(s[f]-o[f])/l[f];if(h>d&&([h,d]=[d,h]),c=Math.max(c,h),a=Math.min(a,d),c>a)return null}return c>1e-4?c:null}function Zf(n,e){const t=[],i=(f,h,d,p,u,_)=>{h-f>1e-4&&p-d>1e-4&&_-u>1e-4&&t.push({...n,x0:f,x1:h,y0:d,y1:p,z0:u,z1:_})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),o=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),a=Math.min(n.z1,e.z1);return s>=r||o>=l||c>=a?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,a,n.z1),i(s,r,n.y0,o,c,a),i(s,r,l,n.y1,c,a),t)}const zl=(n,e,t,i)=>{const s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],r=s[0]*e[0]+s[1]*e[1]+s[2]*e[2],o=s[0]**2+s[1]**2+s[2]**2-i*i;if(o>0&&r>0)return null;const l=r*r-o;if(l<0)return null;const c=-r-Math.sqrt(l);return c>0?c:.001};function Oy(n,e,t,{log:i=()=>{},mut:s=new Set,pieces:r=0,seam:o=0,fall:l=null,pieceScale:c=1}={}){const a={t:0,joints:new Map,cutProg:new Map,held:null,heldAt:0,opens:new Map,doors:new Map,windows:new Map,tanks:new Map,cablesCut:new Set,breakers:new Map,p:1,kicks:[],removed:[],burned:[],carry:new Set,drag:!1,slide:new Map,anchored:new Set,sparks:[],strain:null,hp:100,hurtT:9,stun:0,peak:null,exit:!1,leaf:new Map,hatchOpen:new Map,plates:new Map,events:[],evN:0,deaths:0,flash:0,ejected:[],partKind:new Map,partSm:new Map},f=(x,w={})=>{const U={t:+a.t.toFixed(2),kind:x,...w};return a.events.push(U),a.evN++,a.events.length>400&&a.events.shift(),i(U),U};if(t.kind==="rapier"&&!n.doorBodies){n.doorBodies=!0;for(const x of n.doors)if(x.kind==="slide"){const w=x.box,U=[(w.x1-w.x0)/2,(w.y1-w.y0)/2,(w.z1-w.z0)/2].map((Y,ge)=>Y-(ge===1?.006:.004)),O=[(w.x0+w.x1)/2,(w.y0+w.y1)/2,(w.z0+w.z1)/2];n.parts.push({id:w.id,prefab:x.id,kind:"door",shape:"box",h:U,p:O,yaw:0,mass:40,free:!1,mat:"steelDark"});for(const[Y,ge]of[-1,1].entries())n.joints.push({id:`${x.id}.rail${Y}`,prefab:x.id,a:w.id,b:"world",at:x.along==="z"?[O[0],w.y1-.06,O[2]+ge*(U[2]-.08)]:[O[0]+ge*(U[0]-.08),w.y1-.06,O[2]],strength:1.2,kind:"rail"})}n.statics=n.statics.filter(x=>!(x.kind==="door"&&n.doors.some(w=>w.id===x.door&&w.kind==="slide"))),n.screenBoxes=n.statics.filter(x=>x.kind==="screen").map(x=>({...x,side:(n.prefabOf[x.prefab]||{}).wall}));for(const x of n.screenBoxes){const w=[(x.x1-x.x0)/2,(x.y1-x.y0)/2,(x.z1-x.z0)/2],U=[(x.x0+x.x1)/2,(x.y0+x.y1)/2,(x.z0+x.z1)/2],O=x.side==="W"||x.side==="E",Y=O?2:0,ge=x.side==="W"||x.side==="S"?-1:1;n.parts.push({id:x.id,prefab:x.prefab,kind:"monitor",shape:"box",h:w,p:U,yaw:0,mass:Gs.mass,free:!1,mat:"steelDark",side:x.side});for(const[K,[G,Me]]of[[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const re=U.slice();re[Y]+=G*(w[Y]-.05),re[1]+=Me*(w[1]-.05),re[O?0:2]-=ge*w[O?0:2],n.joints.push({id:`${x.id}.mt${K}`,prefab:x.prefab,a:x.id,b:"world",at:re,strength:Gs.strength,kind:"mount"})}n.joints.push({id:`${x.id}.hook`,prefab:x.prefab,a:x.id,b:"world",at:U.slice(),strength:.5,kind:"hook"})}n.statics=n.statics.filter(x=>x.kind!=="screen"),n.base=n.statics.slice()}const h=t.kind==="rapier"?by(n):[],d=new Map(h.map(x=>[x.id,x]));n.tiles=h,n.openNiches=[];for(const x of n.statics)x.kind!=="note"&&t.addStatic(x);for(const x of n.parts)t.addPart(x,{fixed:!x.free}),a.partKind.set(x.id,x.kind),a.partSm.set(x.id,jr[x.kind]??.3);for(const x of n.joints)t.joint(x.id,x.a,x.b,x.at),a.joints.set(x.id,{...x,la:t.has(x.a)?Ln(t.pose(x.a),x.at):null});const p=zy({S:a,C:n,phys:t,ev:f,mut:s}),u=ky({S:a,C:n,phys:t,ev:f,mut:s,cap:r||Math.round((e.budget&&e.budget.pieces||Gt.cap)*c),onSplit:(x,w,U,O)=>{p.split(x,w,U),a.plates.has(x)&&a.plates.delete(x),g(x,O),M(x,O),se(x,O)},onMerge:(x,w)=>p.toFixed(x,w),onBorn:x=>_.eject([x],"рождение"),onWeld:(x,w)=>{a.held&&(a.carry.has(x)||a.carry.has(w))&&Tn()}}),_=_y({S:a,C:n,phys:t,mut:s,ev:f});for(const x of n.parts)x.hinge&&a.leaf.set(x.id,{cab:x.prefab,hinge:x.hinge,p:x.p.slice(),q:[0,0,0,1],h:x.h});function g(x,w){const U=a.leaf.get(x);if(!U)return;a.leaf.delete(x);const O=y(U.hinge,(a.opens.get(U.cab)||{}).open||0),Y=Ji(O);for(const ge of w){const K=t.pose(ge),G=Jt(Y,[0,1,2].map(Me=>K.p[Me]-U.hinge.at[Me]));a.leaf.set(ge,{cab:U.cab,hinge:U.hinge,p:G.map((Me,re)=>Me+U.hinge.at[re]),q:Li(Y,K.q),h:t.half(ge)})}}for(const x of n.doors){const w=n.parts.find(U=>U.prefab===x.id&&U.kind==="door");w&&a.slide.set(w.id,{door:x.id,along:x.along,len:x.along==="z"?x.box.z1-x.box.z0:x.box.x1-x.box.x0,p:w.p.slice(),q:[0,0,0,1]})}const m=(x,w)=>{const U=w*(x.len-.1);return[x.p[0]+(x.along==="x"?U:0),x.p[1],x.p[2]+(x.along==="z"?U:0)]};function M(x,w){const U=a.slide.get(x);if(!U)return;a.slide.delete(x);const O=a.doors.get(U.door),Y=O.open*(U.len-.1);O.cut=!0;for(const ge of w){const K=t.pose(ge);a.slide.set(ge,{...U,p:[K.p[0]-(U.along==="x"?Y:0),K.p[1],K.p[2]-(U.along==="z"?Y:0)],q:K.q.slice()})}}const R=x=>a.slide.has(x)&&u.jointsOf(x).some(w=>w.kind==="rail"),v=x=>x?x.kind==="static"&&a.doors.has(x.id)?x.id:x.kind==="part"&&R(x.id)?a.slide.get(x.id).door:"":"",y=(x,w)=>Kf(w*qt.cabAngle*(x.side===0?-1:1)*x.sg*(x.along==="x"?1:-1)),T=x=>a.leaf.has(x)&&u.jointsOf(x).some(w=>w.kind==="hinge"),b=x=>u.jointsOf(x).some(w=>w.kind!=="hinge"),E=x=>{const w=a.leaf.get(x);if(w)return T(x)?w.cab:"";const U=(n.parts.find(O=>O.id===x)||a.pieces.get(x)||{}).prefab;return a.opens.has(U)&&u.jointsOf(x).some(O=>O.kind==="dowel")?U:""};for(const x of n.opens)a.opens.set(x.id,{...x,open:0,want:0});for(const x of n.doors)a.doors.set(x.id,{...x,open:0,want:0});for(const x of n.windows)a.windows.set(x.id,{...x,hp:x.strength,broken:!1});for(const x of n.parts)x.tank&&a.tanks.set(x.id,{id:x.id,...x.tank,heat:0,gone:!1});const k=new Map;for(const x of n.parts)x.lift&&(k.set(x.id,{...x.lift,y:x.lift.y0,want:0,pt:x,stop:""}),t.setKinematic(x.id,!0));const I=x=>x?x.kind==="part"&&k.has(x.id)?x.id:x.kind==="static"&&x.box&&x.box.lift?x.box.lift:"":"";function D(x){const w=k.get(x);return w?qe(x)?(w.want=w.want?0:1,w.stop="",f("lift_go",{id:x,up:!!w.want}),!0):(f("lift_dead",{id:x}),!1):!1}const z=(x,w)=>{const U=x.pt.p,O=x.pt.h;return!!w&&w.x>U[0]-O[0]-.1&&w.x<U[0]+O[0]+.1&&w.z>U[2]-O[2]-.1&&w.z<U[2]+O[2]+.1&&Math.abs(w.y-(x.y+O[1]))<.1};function X(x,w){for(const[U,O]of k){if(!t.has(U)||!qe(U))continue;const Y=O.want?O.y1:O.y0;if(Math.abs(Y-O.y)<1e-4)continue;const ge=Math.sign(Y-O.y)*Math.min(Math.abs(Y-O.y),O.speed*x),K=O.pt.p,G=O.pt.h,Me=[K[0],O.y+ge,K[2]],re=z(O,w),$e=w&&!re&&w.x>K[0]-G[0]-Rn.r&&w.x<K[0]+G[0]+Rn.r&&w.z>K[2]-G[2]-Rn.r&&w.z<K[2]+G[2]+Rn.r&&w.y<O.y&&w.y+(w.h||Rn.stand)>O.y-G[1]+ge,tt=t.bodyOverlaps?t.bodyOverlaps(U,Me,[0,0,0,1],_t=>_t!==U&&(ge<0||a.anchored.has(_t))).filter(_t=>_t.depth>.01):[],Oe=t.overlaps(U,Me,[0,0,0,1],_t=>{const it=n.statics.find(Ot=>Ot.id===_t);return!!it&&it.kind!=="note"&&!it.lift}).filter(_t=>_t.depth>.01);if(ge<0&&$e||tt.length||Oe.length){const _t=$e?"игрок":tt.length?tt[0].id:Oe[0].id;O.stop!==_t&&(O.stop=_t,f("lift_blocked",{id:U,by:_t}));continue}O.stop="",O.y+=ge,t.moveKinematic(U,Me,[0,0,0,1]),re&&(w.y=O.y+G[1],w.vy=0,w.ground=!0),Math.abs(Y-O.y)<1e-4&&f("lift_stop",{id:U,up:!!O.want})}}for(const[x,w]of Object.entries(n.nodes))w.kind==="breaker"&&a.breakers.set(x,w.on!==!1);const N=new Set(e.trap?Y_(e.trap,n.hatches).danger:[]),H=my({panels:[...n.panels,...h]}),te=new Map([...n.panels,...h].map(x=>[x.id,x])),j=(x,w)=>x.tile?Sa(x,w):Dc(x,w),_e=x=>x.tile?Oa(x):$a(x),oe=wy({S:a,C:n,room:e,phys:t,ev:f,mut:s,cutter:u});a.openTiles=[],a.filled=new Set,a.hulls=new Map;function ye(){if(t.kind!=="rapier")return;const x=[...a.openTiles.map(K=>Oa(d.get(K))),...[...a.hulls.values()].map(K=>K.through)],w=K=>["floor","ceil","wall"].includes(K.kind)?x.reduce((G,Me)=>G.flatMap(re=>Zf(re,Me)),[K]):[K],U=n.base.flatMap(K=>{const G=w(K);return G.length===1&&G[0]===K?[K]:G.map((Me,re)=>({...Me,id:`${K.id}~${re}`,of:K.id}))}),O=K=>`${K.id}:${K.x0},${K.x1},${K.y0},${K.y1},${K.z0},${K.z1}`,Y=new Map(n.statics.map(K=>[K.id,O(K)])),ge=new Map(U.map(K=>[K.id,O(K)]));for(const[K,G]of Y)ge.get(K)!==G&&n.statics.find(Me=>Me.id===K).kind!=="note"&&t.removeStatic(K);for(const K of U)Y.get(K.id)!==ge.get(K.id)&&K.kind!=="note"&&t.addStatic(K);n.statics=U,n.openNiches=x,B.key=null,_.refresh(),u.refreshStatics(),a.carveN=(a.carveN||0)+1}function de(x){const w=d.get(x);!w||w.hull||(a.openTiles.includes(x)||a.openTiles.push(x),a.filled.has(x)||(a.filled.add(x),Ue(w)),ye())}function Pe(x){const w=a.openTiles.indexOf(x);w>=0&&(a.openTiles.splice(w,1),ye())}function Ue(x){const w=x.side==="F"&&n.cables.some(U=>U.pts.some((O,Y)=>Y&&!(Math.max(O[0],U.pts[Y-1][0])<x.u0||Math.min(O[0],U.pts[Y-1][0])>x.u1||Math.max(O[2],U.pts[Y-1][2])<x.v0||Math.min(O[2],U.pts[Y-1][2])>x.v1)));if(!s.has("nofill"))for(const{part:U,clips:O}of My(x,w))n.parts.push(U),t.addPart(U,{fixed:!0}),a.partKind.set(U.id,U.kind),a.partSm.set(U.id,jr[U.kind]??.2),O.forEach((Y,ge)=>{const K={id:`${U.id}.c${ge}`,prefab:x.id,a:U.id,b:"world",at:Y,strength:.35,kind:"clip"};K.la=Ln(t.pose(U.id),Y),n.joints.push(K),a.joints.set(K.id,K),t.joint(K.id,K.a,"world",Y)})}function se(x,w){const U=String(x).split("#")[0],O=n.parts.find(_t=>_t.id===U);if(!O||O.kind!=="outersheet"||a.windows.has(U))return;const Y=n.prefabOf[O.prefab]||{},ge=Y.wall||"N",K=ge==="W"||ge==="E"?2:0,G=K===2?0:2,Me=O.p[K]-O.h[K],re=O.p[K]+O.h[K],$e=O.p[1]-O.h[1],tt=O.p[1]+O.h[1],Oe={id:U+".breach",x0:O.p[0]-O.h[0],x1:O.p[0]+O.h[0],y0:$e,y1:tt,z0:O.p[2]-O.h[2],z1:O.p[2]+O.h[2]};for(const _t of w)t.has(_t)&&(pe(_t),a.ejected.push(_t),f("ejected",{id:_t,window:U}));a.windows.set(U,{id:U,side:ge,a0:Me,a1:re,y0:$e,y1:tt,strength:9,hp:0,broken:!0,hull:!0,at:O.p.slice(),box:Oe,face:O.p[G]}),a.flash=Math.max(a.flash,.3),f("hull_off",{id:U,face:G===0?"x":"z",outer:!0})}function ze(x){const w=d.get(x);if(!w||a.hulls.has(x))return;H.take(x);const U=w.tileOf,O=Xs(w,-.4,.02),Y={...O},ge=Mr(w);a.hulls.set(x,{id:x,through:Y});const K=w.side==="W"||w.side==="E"?"x":"z",G=Xs(w,-.06,-.02);a.windows.set(x,{id:x,side:w.side,a0:w.u0,a1:w.u1,y0:w.v0,y1:w.v1,strength:9,hp:0,broken:!0,hull:!0,at:[w.x,(w.v0+w.v1)/2,w.z],box:G}),ye();const Me="plate:"+x,re=Ea({...w}),$e=[w.x-ge[0]*.3,w.y,w.z-ge[2]*.3];t.addPart({id:Me,kind:"plate",shape:"box",h:re,p:$e,q:[0,0,0,1],mass:8},{}),a.partKind.set(Me,"plate"),a.partSm.set(Me,jr.plate),a.plates.set(Me,x),t.release(Me),t.velocity(Me,ge.map(tt=>-tt*6)),a.flash=Math.max(a.flash,.25),f("hull_off",{id:x,face:K,tile:U})}function Be(x){const w=x.side==="W"||x.side==="E"?2:0,U=w===2?0:2,O=x.face??{W:0,E:n.size[0],S:0,N:n.size[2]}[x.side],Y=x.side==="W"||x.side==="S"?1:-1,ge=6;let K=0;const G=t.bodies().filter(Me=>a.anchored.has(Me)&&u.jointsOf(Me).some(re=>u.jointKind(re)==="seam")).map(Me=>({s:t.pose(Me),P:u.polyOf(Me),bb:t.aabb(Me)}));for(let Me=0;Me<ge;Me++)for(let re=0;re<ge;re++){const $e=x.a0+(x.a1-x.a0)*(Me+.5)/ge,tt=x.y0+(x.y1-x.y0)*(re+.5)/ge,Oe=[0,tt,0];Oe[w]=$e,Oe[U]=O+Y*.6;const _t=[0,0,0];_t[U]=-Y,G.some(it=>ao(Ln(it.s,Oe),Jt(Ji(it.s.q),_t),it.P,1.1))&&K++}return K/(ge*ge)}let Ye=0;function We(){if(!(a.t<Ye)){Ye=a.t+.25;for(const x of a.windows.values())if(x.broken){const w=s.has("noseal")?0:Be(x);x.cover=w;const U=w>=.9;U!==!!x.sealed&&(x.sealed=U,f(U?"sealed":"unsealed",{id:x.id,cover:+w.toFixed(2)}))}}}const Ze=(x,w)=>{const U=t.half(x),O=U.map(K=>2*K).sort((K,G)=>G-K),Y=Math.max(w.a1-w.a0,w.y1-w.y0),ge=Math.min(w.a1-w.a0,w.y1-w.y0);return O[1]<Y&&O[2]<ge&&!(O[1]>ge&&O[0]>Y)},mt=n.size[0]*n.size[1]*n.size[2],Qe=Ny({S:a,C:n,ev:f,mut:s,nicheOfPanel:x=>{const w=te.get(x);return w&&w.face==="+y"?_e(w):null}}),gt=()=>Qe.powered();let xt=gt();const Fe=new Set(n.edges.flat()),qe=x=>!Fe.has(x)||xt.has(x),et=()=>{const x=xt;xt=gt();for(const w of Fe)x.has(w)!==xt.has(w)&&!a.breakers.has(w)&&f(xt.has(w)?"power_on":"power_off",{id:w})},nt=x=>[...a.joints.values()].some(w=>w.a===x||w.b===x);function Je(x,w="резак"){const U=a.joints.get(x);if(!U)return!1;a.joints.delete(x),a.beads.delete(x),t.unjoint(x),f("joint_cut",{id:x,prefab:U.prefab,why:w});const O=Y=>[...a.joints.values()].filter(ge=>ge.a===Y||ge.b===Y).length;for(const Y of[U.a,U.b]){if(Y==="world"||!t.has(Y))continue;const ge=a.partKind.get(Y),K=ge==="top"?3:1;if(O(Y)<K&&!(t.kind==="rapier"&&u.assembly(Y).world)){t.release(Y);const G=t.pose(Y),Me=t.mass(Y)||1;if(G&&ge==="leg"&&U.kind==="weld"){const re=n.parts.find(Ot=>Ot.id===U.a)||{},$e=re.p||G.p,tt=G.p[0]-$e[0],Oe=G.p[2]-$e[2],_t=Math.hypot(tt,Oe)||1,it=t.half(Y)[1];a.kicks.push({id:Y,v:[tt/_t*Me*qt.legKick,0,Oe/_t*Me*qt.legKick],at:[G.p[0],G.p[1]-it*.9,G.p[2]]})}G&&ge==="leaf"&&a.kicks.push({id:Y,v:[(Math.random()-.5)*Me*.4,0,(Math.random()-.5)*Me*.4],at:G.p}),f("part_free",{id:Y})}}return!0}let bt="";function Ae(x=!1){if(t.kind!=="rapier")return;const w=`${a.joints.size}:${a.weldN}:${a.splitN}:${a.removed.length}:${a.held}`;if(w===bt&&!x)return;bt=w;for(const Y of[...a.joints.values()])(!t.has(Y.a)||Y.b!=="world"&&!t.has(Y.b))&&(a.joints.delete(Y.id),a.beads.delete(Y.id));const U=new Set,O=new Set;for(const Y of a.joints.values())if(!U.has(Y.a)){const ge=u.assembly(Y.a);for(const K of ge.ids)U.add(K),ge.world&&!a.carry.has(K)&&O.add(K)}for(const Y of O)t.anchor(Y,!0);for(const Y of a.anchored)!O.has(Y)&&t.has(Y)&&t.anchor(Y,!1);a.anchored=O}function Ve(x){if(!x||!x.ground)return null;let w=null,U=.05;for(const O of a.extra||[])O.id&&t.has(O.id)&&x.x>O.x0-.23&&x.x<O.x1+.23&&x.z>O.z0-.23&&x.z<O.z1+.23&&Math.abs(O.y1-x.y)<U&&(U=Math.abs(O.y1-x.y),w=O.id);return w}function lt(x){const w=t.aabb(x),U=[];if(w)for(const O of t.bodies()){if(O===x)continue;const Y=t.aabb(O);Y&&Math.abs(Y.y1-w.y0)<.035&&w.x0<Y.x1&&w.x1>Y.x0&&w.z0<Y.z1&&w.z1>Y.z0&&U.push(O)}return U}function ct(x,w=0){const U=new Map,O=(ge,K,G)=>{U.has(ge)||U.set(ge,[]),U.get(ge).push({m:K,at:G})},Y=Ve(x);if(Y){let ge=qt.body;for(const G of a.carry)a.drag||(ge+=t.mass(G)||0);let K=Y;for(let G=0;G<6&&K&&!a.anchored.has(K);G++)K=lt(K)[0];K&&O(K,ge*(1+w/qt.impact),[x.x,x.y,x.z])}for(const ge of t.bodies()){if(a.anchored.has(ge)||a.carry.has(ge))continue;let K=ge;for(let G=0;G<6&&K&&!a.anchored.has(K);G++)K=lt(K)[0];K&&O(K,t.mass(ge)||0,t.pose(ge).p)}return U}const ne=o||e.budget&&e.budget.seam||qt.seam;function Lt(x,w=0){const U=ct(x,w),O=[],Y=new Set;for(const ge of a.anchored){if(Y.has(ge))continue;const K=u.assembly(ge);for(const re of K.ids)Y.add(re);const G=[...K.js].filter(re=>u.jointKind(re)==="seam"),Me=[...K.js].filter(re=>re.b==="world").length;for(const re of G){let $e=K.ids,tt=1;if(re.b==="world")tt=1/Me;else{const Ot=S=>{const W=new Set([S]),q=[S];let le=!1;for(;q.length;){const fe=q.pop();for(const Q of K.js)if(!(Q===re||Q.a!==fe&&Q.b!==fe)){if(Q.b==="world"){le=!0;continue}for(const me of[Q.a,Q.b])W.has(me)||(W.add(me),q.push(me))}}return{ids:[...W],w:le}},Ht=Ot(re.a),kn=Ot(re.b);if(Ht.w===kn.w)continue;$e=Ht.w?kn.ids:Ht.ids}const Oe=u.worldAt(re);let _t=0;const it=(Ot,Ht)=>{_t+=Ot*(1+Math.hypot(Ht[0]-Oe[0],Ht[2]-Oe[2])/qt.arm)};for(const Ot of $e){it(t.mass(Ot)||0,t.pose(Ot).p);for(const Ht of U.get(Ot)||[])it(Ht.m,Ht.at)}O.push({j:re,at:Oe,load:_t*tt,k:_t*tt/ne})}}return O}let pt=0;function yt(x,w=0){if(!a.beads.size){a.strain=null;return}if(!(a.t<pt&&!w)){pt=a.t+.2,a.strain=null;for(const U of Lt(x,w))U.k>1&&!s.has("strongseam")?(Ke(U.at,34),Je(U.j.id,"перегруз"),f("seam_broke",{id:U.j.id,load:Math.round(U.load),cap:ne,at:U.at.map(O=>+O.toFixed(2))}),a.flash=Math.max(a.flash,.12),Ae(!0)):U.k>qt.strain&&(Ke(U.at,3),(!a.strain||U.k>a.strain.k)&&(a.strain={k:U.k,id:U.j.id,t:a.t}))}}const Ke=(x,w)=>{a.sparks.push({at:x.slice(),n:w,t:a.t,seed:a.sparkN=(a.sparkN||0)+1}),a.sparks.length>6&&a.sparks.shift()},Tt={...Uy,...n.fall||{},...l||{}};function V(x,w){if(!w||w.ground===void 0)return;if(a.stun=Math.max(0,a.stun-x),a.hurtT+=x,a.hurtT>Tt.wait&&a.hp<100&&(a.hp=Math.min(100,a.hp+Tt.regen*x)),!w.ground){a.peak=a.peak===null?w.y:Math.max(a.peak,w.y);return}if(a.peak===null)return;const U=a.peak-w.y,O=Ve(w);if(a.peak=null,U<.05)return;a.anchored.size&&yt(w,Math.sqrt(28*U));const Y=U-Tt.safe;if(Y<=0||s.has("nofall"))return;const ge=Math.round(Y*Tt.perM);a.hp=Math.max(0,a.hp-ge),a.hurtT=0,a.stun=Math.min(Tt.stunMax,Y*Tt.stun+.3),a.hurt=1,f("fall",{h:+U.toFixed(2),dmg:ge,hp:Math.round(a.hp),on:O||"пол"}),a.hp<=0&&(a.deaths++,a.hp=100,a.stun=0,a.held&&xi(),f("death",{cause:"fall",h:+U.toFixed(2)}),w.respawn&&w.respawn())}function Z(x){if(!a.held||s.has("rideheld"))return;const w=Ve(x);if(!w||a.anchored.has(w))return;const U=new Set([w]),O=[w];for(;O.length;){const Y=O.pop();if(a.carry.has(Y)){Tn(),f("ride_off",{id:Y});return}for(const ge of lt(Y))!U.has(ge)&&!a.anchored.has(ge)&&(U.add(ge),O.push(ge))}}function L(){if(a.drag)return{speed:.42,jump:.35};if(!a.held)return{speed:1,jump:1};let x=0;for(const w of a.carry)x+=t.mass(w)||0;return{speed:Math.max(.35,1-.45*(a.partSm.get(a.held)??.3)),jump:Math.max(.45,1-x/45)}}function P(x){if(!a.held||a.drag)return!1;a.turn=((a.turn??-1)+1)%3;const w=t.half(a.held),U=[0,1,2].sort((it,Ot)=>w[Ot]-w[it]),O=Math.abs(Math.sin(x.yaw))>Math.abs(Math.cos(x.yaw))?[-Math.sign(Math.sin(x.yaw)),0,0]:[0,0,-Math.sign(Math.cos(x.yaw))],Y=[0,1,0],ge=[O[1]*Y[2]-O[2]*Y[1],O[2]*Y[0]-O[0]*Y[2],O[0]*Y[1]-O[1]*Y[0]],K=a.turn===0?[O,ge,Y]:a.turn===1?[ge,O,Y]:[Y,ge,O],G=[];U.forEach((it,Ot)=>{G[it]=K[Ot]}),G[0][0]*(G[1][1]*G[2][2]-G[1][2]*G[2][1])-G[0][1]*(G[1][0]*G[2][2]-G[1][2]*G[2][0])+G[0][2]*(G[1][0]*G[2][1]-G[1][1]*G[2][0])<0&&(G[U[2]]=G[U[2]].map(it=>-it));const re=(it,Ot)=>G[Ot][it],$e=re(0,0)+re(1,1)+re(2,2);let tt;if($e>0){const it=Math.sqrt($e+1)*2;tt=[(re(2,1)-re(1,2))/it,(re(0,2)-re(2,0))/it,(re(1,0)-re(0,1))/it,it/4]}else if(re(0,0)>re(1,1)&&re(0,0)>re(2,2)){const it=Math.sqrt(1+re(0,0)-re(1,1)-re(2,2))*2;tt=[it/4,(re(0,1)+re(1,0))/it,(re(0,2)+re(2,0))/it,(re(2,1)-re(1,2))/it]}else if(re(1,1)>re(2,2)){const it=Math.sqrt(1+re(1,1)-re(0,0)-re(2,2))*2;tt=[(re(0,1)+re(1,0))/it,it/4,(re(1,2)+re(2,1))/it,(re(0,2)-re(2,0))/it]}else{const it=Math.sqrt(1+re(2,2)-re(0,0)-re(1,1))*2;tt=[(re(0,2)+re(2,0))/it,(re(1,2)+re(2,1))/it,it/4,(re(1,0)-re(0,1))/it]}const Oe=t.pose(a.held),_t=Li(tt,Ji(Oe.q));for(const it of a.carry){const Ot=t.pose(it),Ht=Jt(_t,[0,1,2].map(kn=>Ot.p[kn]-Oe.p[kn]));t.setPose(it,it===a.held?Oe.p:[0,1,2].map(kn=>Oe.p[kn]+Ht[kn]),it===a.held?tt:Li(_t,Ot.q),!1),it===a.held&&t.moveKinematic(it,Oe.p,tt)}return f("turn",{id:a.held,mode:a.turn}),!0}const $=()=>n.statics.filter(x=>x.kind!=="glass"&&x.kind!=="note"&&!(x.kind==="door"&&(a.doors.get(x.door)||{}).open>.5));function we(x,w){const U=[w[0]-x[0],w[1]-x[1],w[2]-x[2]],O=Math.hypot(...U);if(O<.001)return!1;const Y=U.map(K=>K/O);return!!gr(x,Y,$(),O-.05)}function pe(x){(a.held===x||a.carry&&a.carry.has(x))&&Tn(),t.remove(x),a.removed.push(x),s.has("keepgone")||u.forget(x)}function ke(x){const w=a.tanks.get(x);if(!w||w.gone)return;const U=t.pose(x),O=U?U.p:[0,0,0];w.gone=!0,w.at=O.slice(),(a.held===x||a.carry.has(x))&&Tn(),pe(x);const Y=qt.blast*w.charge,ge=[];for(const K of t.bodies()){const G=t.pose(K);if(!G)continue;const Me=xr(G.p,O),re=we(O,G.p)?qt.cover:1,$e=Y/(1+Me*Me)*re;if(Me>w.radius||$e<.2)continue;const tt=Me>.001?[(G.p[0]-O[0])/Me,(G.p[1]-O[1])/Me+.3,(G.p[2]-O[2])/Me]:[0,1,0];nt(K)||t.release(K),t.impulse(K,tt.map(Oe=>Oe*$e*(t.mass(K)||1))),ge.push(K)}for(const[K,G]of[...a.joints]){const Me=u.worldAt(G),re=xr(Me,O);Y/(1+re*re)*(we(O,Me)?qt.cover:1)>=G.strength*Ll.blastK&&Je(K,"взрыв")}for(const K of a.windows.values()){if(K.broken)continue;const G=xr(K.at,O);Y/(1+G*G)*(we(O,K.at)?qt.cover:1)>=K.strength*Ll.blastK*.8&&Ne(K.id,"взрыв")}a.flash=1,a.blast={at:O,K:Y,t:a.t},f("explode",{id:x,at:O.map(K=>+K.toFixed(2)),hit:ge.length})}function Ne(x,w){const U=a.windows.get(x);!U||U.broken||(U.broken=!0,U.hp=0,t.setStatic(x,!1),f("window_broken",{id:x,why:w}))}function Te(x){const w=a.doors.get(x);return!w||w.open>=1?!1:(w.want=1,w.manual=!0,f("door_wheel",{id:x,powered:qe(x)}),!0)}function Ie(x){const w=a.doors.get(x);return w?w.kind==="sealed"?(f("door_sealed",{id:x}),!1):qe(x)?(w.want=w.want?0:1,f(w.want?"door_open":"door_close",{id:x}),!0):(f("door_dead",{id:x}),!1):!1}function C(x){const w=a.opens.get(x);return w?([...a.leaf].some(([U,O])=>O.cab===x&&T(U)&&b(U))&&f("cab_welded",{id:x}),w.want=w.want?0:1,f(w.want?"cab_open":"cab_close",{id:x}),!0):!1}function A(x){return a.breakers.has(x)?(a.breakers.set(x,!a.breakers.get(x)),f("breaker",{id:x,on:a.breakers.get(x)}),et(),!0):!1}let B={key:null,boxes:null};function J(){const x=n.panels.filter(Y=>H.view(Y.id).plate!=="on").map(Y=>Y.id),w=x.join(",")+"|"+(a.carveN||0);if(B.key===w)return B.boxes;const U=x.map(Y=>_e(te.get(Y)));let O=n.statics;return U.length&&(O=n.statics.flatMap(Y=>Y.kind==="floor"||Y.kind==="ceil"||Y.kind==="wall"?U.reduce((ge,K)=>ge.flatMap(G=>Zf(G,K)),[Y]):[Y])),B={key:w,boxes:O},O}const ee=new Map;for(const x of h)if(!x.hull)for(let w=x.u0+.25;w<x.u1;w+=.5)for(let U=x.v0+.25;U<x.v1;U+=.5)ee.set(`${x.side}:${Math.floor(w/.5)}:${Math.floor(U/.5)}`,x);function xe(x,w,U){const O=x.box.kind;if(!h.length||!["wall","floor","ceil"].includes(O))return x;const Y=[0,1,2].map(Oe=>w[Oe]+U[Oe]*x.t),ge=O==="wall"?x.box.side:O==="floor"?"F":"C",[K,G]=ge==="W"||ge==="E"?[Y[2],Y[1]]:"SN".includes(ge)?[Y[0],Y[1]]:[Y[0],Y[2]],Me={W:Y[0],E:n.size[0]-Y[0],S:Y[2],N:n.size[2]-Y[2],F:Y[1],C:n.size[1]-Y[1]}[ge];if(Math.abs(Me)>.02)return{...x,box:{...x.box,kind:"truss"},id:"truss"};if("WESN".includes(ge)&&n.portals.find(_t=>_t.side===ge&&K>_t.a0-.13&&K<_t.a1+.13&&G>_t.y0-.02&&G<_t.y1+.13))return{...x,box:{...x.box,kind:"gate"},id:"gate"};const re=ee.get(`${ge}:${Math.floor(K/.5)}:${Math.floor(G/.5)}`);if(!re)return{...x,box:{...x.box,kind:"truss"},id:"truss",shell:O};const $e=H.view(re.id);if($e.seated)return{kind:"plate",id:re.id,t:x.t,n:x.n,seated:!0,box:x.box};if($e.plate!=="on")return s.has("rimwall")?x:{...x,box:{...x.box,kind:"truss"},id:"truss"};const tt=[0,1,2,3].find(Oe=>!$e.bolts[Oe]&&xr(Sa(re,Oe),Y)<oi.bolt);return tt!==void 0?{kind:"bolt",id:re.id,i:tt,t:x.t,n:x.n,box:x.box}:{kind:"plate",id:re.id,t:x.t,n:x.n,box:x.box}}function ve(x,w,U=qt.cutRange){const O=[],Y=gr(x,w,J().filter(K=>K.kind!=="note").filter(K=>K.kind!=="glass"||!(a.windows.get(K.id)||{}).broken).filter(K=>!(K.kind==="door"&&(a.doors.get(K.door)||{}).open>.5)),U);Y&&O.push(xe({kind:"static",id:Y.box.prefab||Y.box.of||Y.box.id,box:Y.box,t:Y.t,n:Y.n},x,w));for(const K of a.openTiles){const G=d.get(K+".hull");if(!G)continue;const Me=H.view(G.id);if(Me.plate!=="on")continue;const re=gr(x,w,[Xs(G,-.01,.012)],U);if(!re)continue;const $e=[0,1,2].map(Oe=>x[Oe]+w[Oe]*re.t),tt=[0,1,2,3].find(Oe=>!Me.bolts[Oe]&&xr(Sa(G,Oe),$e)<oi.bolt);O.push(tt!==void 0?{kind:"bolt",id:G.id,i:tt,t:re.t-.001,n:Mr(G)}:{kind:"plate",id:G.id,t:re.t-.001,n:Mr(G)})}for(const K of t.bodies()){if(K===a.held||a.carry.has(K))continue;const G=t.pose(K),Me=t.poly(K);if(!Me&&Jf(x,w,G.p,G.q,t.half(K))===null)continue;const re=ao(Ln(G,x),Jt([-G.q[0],-G.q[1],-G.q[2],G.q[3]],w),Me||u.polyOf(K),U);re&&O.push({kind:"part",id:K,t:re.t,n:Jt(G.q,re.n),cut:re.cut})}for(const K of a.merged){const G=ao(Ln(K,x),Jt([-K.q[0],-K.q[1],-K.q[2],K.q[3]],w),K.poly,U);G&&O.push({kind:"static",id:K.id,box:{kind:"scrap"},t:G.t,n:Jt(K.q,G.n)})}for(const K of p.ids()){const G=p.pose(K);if(!G)continue;const Me=Jf(x,w,G.p,G.q,Ly);Me!==null&&Me<U&&O.push({kind:"note",id:K,t:Me-.004})}for(const K of n.panels){const G=H.view(K.id);if(G.plate==="on"&&!G.seated){for(let $e=0;$e<4;$e++)if(!G.bolts[$e]){const tt=zl(x,w,Dc(K,$e),.06);tt!==null&&tt<U&&O.push({kind:"bolt",id:K.id,i:$e,t:tt-.02})}const Me=If(K),re=gr(x,w,[Me],U);re&&O.push({kind:"plate",id:K.id,t:re.t,n:re.n})}else if(G.seated){const Me=gr(x,w,[If(K)],U);Me&&O.push({kind:"plate",id:K.id,t:Me.t,seated:!0})}else for(const Me of Xe(K.id)){const re=zl(x,w,Me.at,.1);re!==null&&re<U&&O.push({kind:"cable",id:Me.id,panel:K.id,at:Me.at,t:re})}}for(const K of a.openTiles)if(d.get(K).side==="F")for(const G of Xe(K)){const Me=zl(x,w,G.at,.1);Me!==null&&Me<U&&O.push({kind:"cable",id:G.id,panel:K,at:G.at,t:Me})}for(const K of n.hatches){const G=s.has("nohatch")?0:Fy,Me={x0:K.x0-G,x1:K.x1+G,y0:-.02,y1:.012,z0:K.z0-G,z1:K.z1+G},re=gr(x,w,[Me],U);re&&O.push({kind:"hatch",id:K.id,t:re.t,number:K.number,n:[0,1,0]})}O.sort((K,G)=>K.t-G.t);const ge=O[0]||null;return ge&&(ge.at=ge.at||[x[0]+w[0]*ge.t,x[1]+w[1]*ge.t,x[2]+w[2]*ge.t]),ge}function ue(x,w){const U=[-x[2],0,x[0]],O=Math.hypot(...U)||1,Y=Math.hypot(...U)<1e-6?[1,0,0]:U.map(K=>K/O),ge=[Y[1]*x[2]-Y[2]*x[1],Y[2]*x[0]-Y[0]*x[2],Y[0]*x[1]-Y[1]*x[0]];return[...Array(8).keys()].map(K=>{const G=K*Yf/2,Me=[0,1,2].map($e=>x[$e]+w*(Math.cos(G)*Y[$e]+Math.sin(G)*ge[$e])),re=Math.hypot(...Me);return Me.map($e=>$e/re)})}function Re(x,w,U=qt.cutRange){a.ray={o:x,d:w};const O=ve(x,w,U);if(O&&O.kind!=="static"&&!((O.kind==="plate"||O.kind==="bolt")&&O.box)||s.has("seethrough"))return O;let Y=null;for(const ge of ue(w,.012)){const K=ve(x,ge,U);K&&K.kind==="part"&&K.t<(O?O.t:99)-.05&&(!Y||K.t<Y.t)&&(Y=K)}return Y||O}function Se(x,w,U=qt.reach){const O=ve(x,w,U);if(a.held||a.noteHeld||St(O)||s.has("noaid"))return O;const Y=t.bodies().filter(K=>a.pieces.has(K)&&Qt(K)&&Math.min(...t.half(K))<.08&&xr(t.pose(K).p,x)<U+.5);let ge=null;if(Y.length)for(const K of ue(w,qt.aimCone))for(const G of Y){const Me=t.pose(G),re=ao(Ln(Me,x),Jt(Ji(Me.q),K),u.polyOf(G),U);re&&(!ge||re.t<ge.t)&&!(O&&O.t<re.t-.15)&&(ge={kind:"part",id:G,t:re.t,n:Jt(Me.q,re.n),at:x.map(($e,tt)=>$e+K[tt]*re.t)})}return ge||O}const Xe=x=>Qe.exposed(x),je=x=>{const w=d.get(x);w&&w.hull&&H.loose(x)&&ze(x)};function Ce(x,w,U=null,O="cut"){if(O==="weld"&&x&&x.kind==="cable"){const Y=Qe.weld(x,w,qe);return Y.prog>=1&&et(),Y.why?"":"кабель"}if(O==="weld"&&!(x&&x.kind==="plate"&&x.seated))return!x&&!a.held||u.weld(x,w).why?"":"сварка";if(!x)return"";if(x=vt(x),x.kind==="bolt"){const Y=H.cut(x.id,x.i,w);return Y!==null&&Y>=1&&(f("bolt_cut",{id:x.id,i:x.i}),je(x.id)),"болт"}if(x.kind==="plate"){const Y=H.view(x.id);if(Y.seated)return H.weld(x.id,w)>=1&&(f("panel_weld",{id:x.id}),Pe(x.id)),"шов";const ge=Y.bolts.findIndex(K=>!K);return ge>=0&&H.cut(x.id,ge,w)>=1&&(f("bolt_cut",{id:x.id,i:ge}),je(x.id)),"болт"}if(x.kind==="cable")return Qe.cutAt(x,w)>=1&&et(),"кабель";if(x.kind==="static"){const Y=a.windows.get(x.id);return Y&&!Y.broken?(Y.hp-=w,Y.hp<=0&&Ne(Y.id,"резак"),"стекло"):""}if(x.kind==="part"){const Y=a.tanks.get(x.id);if(Y)return Y.heat+=w,Y.heat>=Y.fuse&&ke(Y.id),"баллон";if(a.t-(a.cutT??-9)>.12&&(a.cutLock=null),a.cutT=a.t,a.cutLock&&a.cutLock.has(x.id)&&!s.has("nolock"))return"крепление";const ge=a.evN,K=()=>{for(const tt of a.events.slice(-(a.evN-ge)||a.events.length))if(tt.kind==="split"||tt.kind==="joint_cut")if(a.cutLock=a.cutLock||new Set,tt.kind==="split")for(const Oe of tt.into)a.cutLock.add(Oe);else a.cutLock.add(x.id)},G=u.nearJoint(x.id,x.at),Me=a.stroke&&a.stroke.id===x.id;if(U&&u.canSplit(x.id)&&(Me||!G))return u.stroke(x,U.o,U.d,w),a.evN>ge&&K(),"деталь";const re=G;if(!re)return"";const $e=(a.cutProg.get(re.id)||0)+w*Ll.cutRate;return a.cutProg.set(re.id,$e),$e>=re.strength&&(Je(re.id),u.note("крепление",x.id,{out:re.kind}),U&&K()),"крепление"}return""}function ft(x){if(!x)return"";const w=x.id;if(x.kind==="static")return a.breakers.has(w)?(A(w),"щиток"):x.box&&x.box.kind==="wheel"?(Te(x.box.door),"штурвал"):I(x)?(D(I(x)),"платформа"):v(x)?(Ie(v(x)),"дверь"):a.opens.has(w)?(C(w),"шкаф"):"";if(x.kind==="note")return f("read",{id:w,key:n.prefabOf[w].text}),"запись";if(x.kind==="part"){const U=v(x);if(U)return Ie(U),"дверь";const O=E(w);if(O)return C(O),"шкаф"}return""}function kt(x){if(!x)return"";if(x.kind==="static")return a.breakers.has(x.id)?"breaker":x.box&&x.box.kind==="wheel"?"wheel":I(x)?"lift":a.doors.has(x.id)?a.doors.get(x.id).want?"shut":"open":a.opens.has(x.id)?a.opens.get(x.id).want?"shut":"open":"";if(x.kind==="note")return"read";if(x.kind==="part"){const w=v(x);if(w)return a.doors.get(w).want?"shut":"open";const U=E(x.id);if(U)return a.opens.get(U).want?"shut":"open"}return""}const St=x=>!!x&&!a.held&&!a.noteHeld&&(x.kind==="note"||x.kind==="plate"&&H.loose(x.id)&&!At(x.id)||x.kind==="part"&&Qt(x.id)||Zt(x)),Zt=x=>!!x&&x.kind==="static"&&!!x.box&&x.box.kind==="scrap",vt=x=>Zt(x)&&u.thaw(x.id)?{...x,kind:"part",box:void 0}:x,nn=x=>!!x&&(Zt(x)||x.kind==="part"&&u.canSplit(x.id)||x.kind==="bolt"||x.kind==="cable"||x.kind==="plate"&&H.view(x.id).bolts.some(w=>!w)||x.kind==="static"&&a.windows.has(x.id)&&!a.windows.get(x.id).broken||x.kind==="part"&&(a.tanks.has(x.id)||u.nearJoint(x.id,x.at)));function ut(x){if(!x)return null;if(x.kind==="bolt")return{verb:"снять"};if(x.kind==="plate")return x.seated?{verb:"прихватить"}:H.view(x.id).bolts.some(U=>!U)?{verb:"болты",n:H.view(x.id).bolts.filter(U=>!U).length}:{verb:"сорвать"};if(x.kind==="cable")return{verb:"перерезать"};if(x.kind==="note")return null;if(Zt(x))return{verb:"резать"};if(x.kind==="static"){const U=a.windows.get(x.id);return U&&!U.broken?{verb:"разбить"}:{verb:"нет",shell:!!x.box&&["wall","floor","ceil","stub","truss","gate"].includes(x.box.kind)}}if(x.kind==="hatch")return{verb:"нет"};if(a.tanks.has(x.id))return{verb:"взорвётся"};const w=u.nearJoint(x.id,x.at);return w&&!(a.stroke&&a.stroke.id===x.id)?{verb:"снять",j:w}:jt(x.id)?{verb:"сорвать"}:{verb:u.canSplit(x.id)?"резать":"нет"}}function en(x){if(!x||x.kind!=="part"||!t.has(x.id))return null;const w=u.assembly(x.id);if(!Qt(x.id)){const U=u.jointsOf(x.id).filter(ge=>ge.kind!=="hook"),O=U.length?U:[...w.js],Y=O.length?u.jointKind(O[0]):"";return Y?{why:"держится",kind:Y,n:O.length}:null}return bn(x.id)?{why:"тяжело"}:null}function Mt(x){if(!x)return 0;if(x.kind==="part"&&a.tanks.has(x.id))return a.tanks.get(x.id).heat/a.tanks.get(x.id).fuse;if(a.weld&&x.kind==="part")return a.weld.prog;if(a.stroke&&a.stroke.id===x.id)return a.stroke.prog;if(x.kind==="part"){const w=u.nearJoint(x.id,x.at);return w?(a.cutProg.get(w.id)||0)/w.strength:0}if(x.kind==="cable")return Math.max(a.cutProg.get("cable:"+x.id+":"+x.panel)||0,a.cutProg.get("cweld:"+x.id+":"+x.panel)||0)/qt.cableCut;if(x.kind==="static"&&a.windows.has(x.id)){const w=a.windows.get(x.id);return 1-w.hp/w.strength}return 0}const At=x=>{const w=d.get(x);if(!w)return!1;const U=Xs(w,-.05,.06);return[...a.joints.values()].some(O=>O.b==="world"&&u.jointKind(O)==="seam"&&(Y=>Y[0]>U.x0&&Y[0]<U.x1&&Y[1]>U.y0&&Y[1]<U.y1&&Y[2]>U.z0&&Y[2]<U.z1)(u.worldAt(O)))},jt=x=>a.screens.has(x)&&!oe.mounted(x)&&u.jointsOf(x).every(w=>w.kind==="hook")&&u.jointsOf(x).length>0,Qt=x=>{if(!x||!t.has(x)||k.has(x))return!1;if(jt(x))return!0;const w=u.assembly(x);return!w.world&&(w.ids.length===1||w.piece||!w.bolts)},bn=x=>{const w=u.assembly(x);return w.mass>qt.lift&&(w.ids.length>1||a.pieces.has(x))&&t.kind==="rapier"},ci=x=>!u.jointsOf(x).length;function gs(x,w){a.held=x,a.turn=-1,a.drag=!w,a.carry=new Set(u.assembly(x).ids);for(const U of a.carry)t.carry(U,!0)}function Tn(){for(const U of a.carry)t.carry(U,!1);const x=a.held,w=a.drag;a.carry=new Set,a.held=null,a.drag=!1,x&&t.has(x)&&!w&&t.setKinematic(x,!1)}function Ps(x){if(a.noteHeld)return!1;if(a.held)return xi();if(!x)return!1;if(x=vt(x),x.kind==="note")return p.take(x.id);if(x.kind==="plate"&&H.loose(x.id)&&At(x.id))return f("plate_welded",{id:x.id}),!1;if(x.kind==="plate"&&H.loose(x.id)){H.take(x.id);const w=te.get(x.id),U="plate:"+x.id,O=w.tile||w.face==="+y"||w.face==="-y"?[0,0,0,1]:w.face[1]==="x"?Kf(Yf):[0,0,0,1],Y=w.tile?Ea(w):w.face[1]==="y"?[hn.w/2,.012,hn.w/2]:w.face[1]==="x"?[.012,hn.w/2,hn.w/2]:[hn.w/2,hn.w/2,.012];return t.addPart({id:U,kind:"plate",shape:"box",h:Y,p:w.tile?[0,1,2].map(ge=>[w.x,w.y,w.z][ge]+Mr(w)[ge]*.03):[w.x,w.y+.02,w.z],q:O,mass:w.tile?Math.max(2,oi.mass*(w.u1-w.u0)*(w.v1-w.v0)):3},{}),w.tile&&de(w.id),a.partKind.set(U,"plate"),a.partSm.set(U,jr.plate),a.plates.set(U,x.id),f("panel_off",{id:x.id}),gs(U,!0),t.setKinematic(U,!0,s.has("ghostplate")&&w.tile),!0}if(x.kind==="part"&&Qt(x.id)){const w=x.id;if(jt(w)){for(const O of u.jointsOf(w))Je(O.id,"захват");oe.calm(w)}const U=bn(w);return gs(w,!U),U||t.setKinematic(w,!0,!!(a.pieces.get(w)||{}).mate&&!s.has("rambo")),f(U?"drag":"grab",{id:w}),!0}return!1}function xi(x=null){const w=a.held,U=[...a.carry],O=a.drag;if(!w)return!1;if(Tn(),O)return f("drop",{id:w}),!0;const Y=a.plates.get(w);if(Y&&!x){const K=t.pose(w);if(!(te.get(Y)||{}).hull&&H.seat(Y,K.p))return t.remove(w),a.plates.delete(w),f("panel_seat",{id:Y}),!0}if(!x&&a.screens.has(w)&&oe.seat(w))return!0;a.screens.has(w)&&oe.calm(w);const ge=!x&&u.snapPose(w);return ge?(t.setPose(w,ge.p,ge.q,!1),t.velocity(w,[0,0,0]),f("snap",{id:w,to:a.pieces.get(w).mate.id}),!0):(_.eject(U.length?U:[w],"отпущен"),x&&t.velocity(w,x),f(x?"throw":"drop",{id:w}),!0)}function ks(x,w=1){if(!a.held)return!1;const U=a.held;return xi(N_(x,a.partSm.get(U)??.3,w))}function Ls(x){const w=Math.cos(x.pitch),U=[-Math.sin(x.yaw)*w,Math.sin(x.pitch),-Math.cos(x.yaw)*w],O=t.half(a.held)||[.2,.2,.2],Y=Math.max(...O),ge=kf.dist+Y,K=Math.max(ge*w,Rn.r+Math.hypot(O[0],O[2])*.75+.05),G=Math.max(x.y+Math.min(...O),x.y+x.eye-kf.drop+U[1]*ge);return[x.x-Math.sin(x.yaw)*K,G,x.z-Math.cos(x.yaw)*K]}function Qs(x,w){const U=x.hinge,O=[x.p[0]-U.at[0],x.p[1]-U.at[1],x.p[2]-U.at[2]],Y=y(U,w),ge=Jt(Y,O);return{p:[U.at[0]+ge[0],U.at[1]+ge[1],U.at[2]+ge[2]],q:Li(Y,x.q||[0,0,0,1])}}function Qn(x,w){const U=a.held,O=t.pose(U),Y=Ls(w);if(!O)return Tn();const ge=[Y[0]-O.p[0],Y[2]-O.p[2]],K=Math.hypot(...ge);if(K>qt.dragFar)return f("drop",{id:U,why:"далеко"}),Tn();const G=u.assembly(U).mass,Me=Math.min(qt.drag,K*4),re=K>.02?Me/K:0,$e=[ge[0]*re-O.v[0],ge[1]*re-O.v[2]],tt=Math.hypot(...$e)*G/x,Oe=Math.min(1,qt.dragForce/(tt||1));t.impulse(U,[$e[0]*G*Oe,0,$e[1]*G*Oe])}function er(x,w){a.t+=x;for(const G of a.doors.values()){const Me=G.open,re=G.box;!G.want&&G.open>.5&&w&&w.x>re.x0-Rn.r&&w.x<re.x1+Rn.r&&w.z>re.z0-Rn.r&&w.z<re.z1+Rn.r&&(G.want=1,f("door_blocked",{id:G.id}));const $e=[...a.slide].filter(([tt,Oe])=>Oe.door===G.id&&t.has(tt)&&R(tt));if($e.some(([tt])=>u.jointsOf(tt).some(Oe=>Oe.kind!=="rail"))&&G.want!==G.open&&(G.want=G.open,f("door_welded",{id:G.id})),G.open+=Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/(G.manual&&!qe(G.id)?qt.wheel:qt.doorTime)),Me!==G.open)for(const[tt,Oe]of $e)t.moveKinematic(tt,m(Oe,G.open),Oe.q);Me>.5!=G.open>.5&&t.setStatic(G.box.id,G.open<=.5)}for(const G of a.opens.values()){const Me=G.open+Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/qt.cabTime),re=[];let $e=!1;for(const[tt,Oe]of a.leaf)Oe.cab===G.id&&t.has(tt)&&T(tt)&&(b(tt)&&($e=!0),re.push([tt,Oe,Qs(Oe,Me)]));if($e){G.want=G.open;continue}if(!(w&&Me!==G.open&&!s.has("thruleaf")&&re.some(([,tt,Oe])=>Bc([w.x,Math.max(Oe.p[1]-tt.h[1],Math.min(Oe.p[1]+tt.h[1],w.y+.6)),w.z],Oe,tt.h)<Rn.r-.02))){G.open=Me;for(const[tt,,Oe]of re)t.moveKinematic(tt,Oe.p,Oe.q)}}if(u.idle(),u.calm(),We(),Ae(),X(x,w),Z(w),V(x,w),yt(w),n.climb&&w&&!a.exit){const G=n.portals.find(re=>re.id===n.climb.exit),Me=G&&{W:-w.x,E:w.x-n.size[0],S:-w.z,N:w.z-n.size[2]}[G.side];G&&Me>.2&&w.y>G.y0-.1&&(a.exit=!0,f("exit",{id:G.id}))}a.held&&w&&(a.drag?Qn(x,w):t.moveKinematic(a.held,_.hold([a.held,...[...a.carry].filter(G=>G!==a.held)],Ls(w)),null));let U=0,O=0;for(const G of a.windows.values())G.broken&&!G.sealed&&(U+=(G.a1-G.a0)*(G.y1-G.y0)*(1-.8*(G.cover||0)));for(const G of n.portals){const Me=a.doors.get(G.id);!Me||Me.open>.5?O+=(G.a1-G.a0)*(G.y1-G.y0):Me.cut&&(O+=.4)}const Y=2.4*U*a.p,ge=2.4*O*(1-a.p)*.3;if(a.p=Math.max(0,Math.min(1,a.p+(ge-Y)*x*8/mt)),U===0&&a.p<1&&!s.has("nolife")&&(a.p=Math.min(1,a.p+qt.life*x)),a.flow=Y,U>0&&a.p>.02)for(const G of a.windows.values()){if(!G.broken||G.sealed)continue;const Me=G.box||n.statics.find(re=>re.id===G.id);for(const re of t.bodies()){if(re===a.held||a.anchored.has(re))continue;const $e=t.pose(re),tt=[Math.max(Me.x0,Math.min($e.p[0],Me.x1)),Math.max(Me.y0,Math.min($e.p[1],Me.y1)),Math.max(Me.z0,Math.min($e.p[2],Me.z1))],Oe=[tt[0]-$e.p[0],tt[1]-$e.p[1]+.25,tt[2]-$e.p[2]],_t=Math.hypot(...Oe)||1,it=qt.pull*a.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+_t*_t);it<qt.pullMin||(nt(re)||t.release(re),t.impulse(re,Oe.map(Ot=>Ot/_t*it*x*(t.mass(re)||1))),Math.hypot(tt[0]-$e.p[0],tt[1]-$e.p[1],tt[2]-$e.p[2])<qt.eject&&Ze(re,G)&&(pe(re),a.ejected.push(re),f("ejected",{id:re,window:G.id})))}if(w){const re=[G.at[0]-w.x,G.at[2]-w.z],$e=Math.hypot(...re)||1,tt=qt.pull*.35*a.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+$e*$e);w.kx=(w.kx||0)+re[0]/$e*tt*x,w.kz=(w.kz||0)+re[1]/$e*tt*x}}for(const G of a.windows.values()){if(G.broken)continue;const Me=n.statics.find(re=>re.id===G.id);for(const re of t.bodies()){if(re===a.held)continue;const $e=t.pose(re),tt=Math.hypot(...$e.v),Oe=t.aabb(re);if(tt>5&&Oe.x0<Me.x1+.05&&Oe.x1>Me.x0-.05&&Oe.y0<Me.y1&&Oe.y1>Me.y0&&Oe.z0<Me.z1+.05&&Oe.z1>Me.z0-.05){Ne(G.id,"удар "+re);break}}}for(const G of n.hatches){if(!N.has(G.id)&&!s.has("alltrap"))continue;let Me=a.hatchOpen.get(G.id)||0;for(const re of t.bodies()){if(re===a.held)continue;const $e=t.pose(re);$e.p[0]>G.x0&&$e.p[0]<G.x1&&$e.p[2]>G.z0&&$e.p[2]<G.z1&&$e.p[1]<.6&&(Me||f("hatch_open",{id:G.id,by:re}),Me=Math.max(Me,.01),($e.p[1]<-.05||a.t-(a.hatchSeen?.[re]??a.t)>qt.hatchBurn)&&(pe(re),a.burned.push({id:re,hatch:G.id}),a.flash=Math.max(a.flash,.6),f("burned",{id:re,hatch:G.id})),a.hatchSeen=a.hatchSeen||{},re in a.hatchSeen||(a.hatchSeen[re]=a.t))}w&&w.x>G.x0&&w.x<G.x1&&w.z>G.z0&&w.z<G.z1&&w.y<.1&&(Me||f("hatch_open",{id:G.id,by:"player"}),Me=Math.max(Me,.01),a.deaths++,f("death",{cause:"hatch",id:G.id}),w.respawn&&w.respawn()),Me&&(Me=Math.min(1,Me+x/.35)),Me&&Me>=1&&![...t.bodies()].some(re=>{const $e=t.pose(re);return $e.p[0]>G.x0&&$e.p[0]<G.x1&&$e.p[2]>G.z0&&$e.p[2]<G.z1})&&a.t-(a.hatchClose?.[G.id]??0)>2&&(a.hatchClose=a.hatchClose||{},a.hatchClose[G.id]=a.t,Me=0,f("hatch_close",{id:G.id})),a.hatchOpen.set(G.id,Me)}if(w){const G=w.input||{},Me=Math.abs(G.forward||0)+Math.abs(G.strafe||0)>.1,re=G.forward||0,$e=G.strafe||0,tt=Math.sin(w.yaw),Oe=Math.cos(w.yaw),_t=[-tt*re+Oe*$e,-Oe*re-tt*$e];if(Me)for(const it of t.bodies()){if(it===a.held||(a.partSm.get(it)??1)>qt.light||!ci(it))continue;const Ot=t.aabb(it);if(!Ot||Ot.y0>w.y+.6||Ot.y1<w.y+.02||Ot.x0>w.x+.6||Ot.x1<w.x-.6||Ot.z0>w.z+.6||Ot.z1<w.z-.6)continue;const Ht=t.pose(it),kn=Math.max(Ot.y0,Math.min(Ot.y1,w.y+.3));if(Bc([w.x,kn,w.z],Ht,t.half(it),ce(it))>Rn.r+.05)continue;const W=Ht.p[0]-w.x,q=Ht.p[2]-w.z,le=Math.hypot(W,q)||1,fe=[W/le,q/le];if(fe[0]*_t[0]+fe[1]*_t[1]<.2)continue;const Q=Ht.v[0]*fe[0]+Ht.v[2]*fe[1];Q<qt.push&&!s.has("nopush")&&t.velocity(it,[Ht.v[0]+fe[0]*(qt.push-Q),Math.max(Ht.v[1],.3),Ht.v[2]+fe[1]*(qt.push-Q)])}t.setPlayer({x:w.x,y:w.y,z:w.z,h:w.h||Rn.stand})}const K=t.step(x);if(oe.step(),a.kicks.length)for(const G of a.kicks.splice(0))t.has(G.id)&&t.impulseAt(G.id,G.v,G.at);for(const G of t.bodies()){if(G===a.held||a.carry.has(G)&&!a.drag)continue;const Me=t.aabb(G);if(!Me||Me.x0>-.01&&Me.z0>-.01&&Me.x1<n.size[0]+.01&&Me.z1<n.size[2]+.01&&Me.y0>-.06&&Me.y1<n.size[1]+.01||_.depth(G)<.02)continue;const re=u.assembly(G);!re.world&&!a.ejected.includes(G)&&_.eject(re.ids,"сеть")}for(const G of t.bodies())t.pose(G).p[1]<-3&&(pe(G),f("lost",{id:G}));return a.flash=Math.max(0,a.flash-x*2),K}function F(x){const w=n.statics.filter(O=>!(O.kind==="glass"&&(a.windows.get(O.id)||{}).broken)&&!(O.kind==="door"&&(a.doors.get(O.door)||{}).open>.5)&&O.kind!=="note"),U=[];if(!s.has("ghost"))for(const O of t.bodies()){if((O===a.held||a.carry.has(O))&&!s.has("rideheld"))continue;const Y=t.aabb(O);Y&&U.push(...Oc(O,t.pose(O),t.half(O),Y,x?x.x:0,x?x.z:0,ce(O)))}for(const O of a.merged)O.bb=O.bb||De(O),U.push(...Oc(O.id,O,null,O.bb,x?x.x:0,x?x.z:0,O.poly.cells?O.poly:O.poly.faces));return a.extra=U,{col:{boxes:w,circles:[]},extra:U,soft:[]}}const ce=x=>{const w=t.poly(x);return w?w.cells?w:w.faces:null};function De(x){const w={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const U of x.poly.faces)for(const O of U.v){const Y=gn(x,O);w.x0=Math.min(w.x0,Y[0]),w.x1=Math.max(w.x1,Y[0]),w.y0=Math.min(w.y0,Y[1]),w.y1=Math.max(w.y1,Y[1]),w.z0=Math.min(w.z0,Y[2]),w.z1=Math.max(w.z1,Y[2])}return w}function be(){return{v:1,room:n.id,t:+a.t.toFixed(3),p:+a.p.toFixed(4),joints:[...a.joints.keys()],cut:[...a.cutProg].map(([x,w])=>[x,+w.toFixed(3)]),panels:[...n.panels.map(x=>x.id),...h.filter(x=>{const w=H.view(x.id);return w.plate!=="on"||w.seated||w.bolts.some(U=>U)}).map(x=>x.id)].map(x=>({id:x,...H.view(x)})),tiles:a.openTiles.slice(),filled:[...a.filled],hulls:[...a.hulls.keys()],screens:oe.snapshot(),cables:[...a.cablesCut],cablesNet:Qe.snapshot(),lifts:[...k].map(([x,w])=>[x,+w.y.toFixed(4),w.want]),manual:[...a.doors].filter(([,x])=>x.manual).map(([x])=>x),breakers:[...a.breakers],doors:[...a.doors].map(([x,w])=>[x,w.want]),opens:[...a.opens].map(([x,w])=>[x,w.want]),windows:[...a.windows].filter(([,x])=>x.broken).map(([x])=>x),tanks:[...a.tanks].map(([x,w])=>[x,+w.heat.toFixed(3),w.gone]),hp:Math.round(a.hp),exit:a.exit,cut2:u.snapshot(),notes:p.snapshot(),leaf:[...a.leaf].filter(([x])=>a.pieces.has(x)).map(([x,w])=>[x,w.cab,w.hinge,w.p,w.q]),slide:[...a.slide].filter(([x])=>a.pieces.has(x)),removed:a.removed.slice(),burned:a.burned.slice(),ejected:a.ejected.slice(),plates:[...a.plates],bodies:t.bodies().map(x=>{const w=t.pose(x);return{id:x,p:w.p.map(U=>+U.toFixed(4)),q:w.q.map(U=>+U.toFixed(5)),sleep:w.sleep,free:Qt(x)}})}}function Ee(x){if(!x||x.room!==n.id)throw new Error("снимок другой комнаты");a.t=x.t,a.p=x.p;for(const w of[...a.joints.keys()])x.joints.includes(w)||(a.joints.delete(w),t.unjoint(w));a.cutProg=new Map(x.cut);for(const w of x.panels){for(let U=0;U<4;U++)w.bolts[U]&&H.cut(w.id,U,99);w.plate==="off"&&H.take(w.id),w.plate==="off"&&w.seated}for(const w of x.filled||[]){a.filled.add(w),Ue(d.get(w));for(const U of[...a.joints.values()].filter(O=>O.prefab===w))x.joints.includes(U.id)||(a.joints.delete(U.id),t.unjoint(U.id))}a.openTiles=(x.tiles||[]).slice(),ye();for(const w of x.hulls||[])ze(w),t.remove("plate:"+w),a.plates.delete("plate:"+w);oe.restore(x.screens);for(const[w,U,O]of x.lifts||[]){const Y=k.get(w);Y&&(Y.y=U,Y.want=O,t.moveKinematic(w,[Y.pt.p[0],U,Y.pt.p[2]],[0,0,0,1]))}for(const w of x.manual||[]){const U=a.doors.get(w);U&&(U.manual=!0)}x.cablesNet?Qe.restore(x.cablesNet):(a.cableBreaks=new Map((x.cables||[]).map(w=>[w,[[0,-.16,0]]])),a.cablesCut=new Set(x.cables)),a.breakers=new Map(x.breakers);for(const[w,U]of x.doors){const O=a.doors.get(w);O&&(O.want=O.open=U,t.setStatic(O.box.id,U<=.5))}for(const[w,U]of x.opens){const O=a.opens.get(w);O&&(O.want=O.open=U)}for(const w of x.windows)(x.hulls||[]).includes(w)||rt(w);for(const[w,U,O]of x.tanks){const Y=a.tanks.get(w);Y&&(Y.heat=U,Y.gone=O)}a.removed=x.removed.slice(),a.burned=x.burned.slice(),a.ejected=x.ejected.slice();for(const w of x.removed)t.has(w)&&t.remove(w);for(const[w,U]of x.plates){const O=x.bodies.find(ge=>ge.id===w),Y=te.get(U);!O||!Y||(t.addPart({id:w,kind:"plate",shape:"box",h:Y.tile?Ea(Y):Y.face[1]==="y"?[hn.w/2,.012,hn.w/2]:Y.face[1]==="x"?[.012,hn.w/2,hn.w/2]:[hn.w/2,hn.w/2,.012],p:O.p,q:O.q,mass:3},{}),a.partKind.set(w,"plate"),a.partSm.set(w,jr.plate),a.plates.set(w,U))}u.restoreBodies(x.cut2);for(const w of x.bodies)t.has(w.id)&&(w.free&&t.release(w.id),t.setPose(w.id,w.p,w.q));u.restoreJoints(x.cut2);for(const w of x.bodies)t.has(w.id)&&t.setPose(w.id,w.p,w.q);p.restore(x.notes),Ae(!0),x.hp!==void 0&&(a.hp=x.hp),a.exit=!!x.exit;for(const w of[...a.leaf.keys()])t.has(w)||a.leaf.delete(w);for(const w of[...a.slide.keys()])t.has(w)||(a.doors.get(a.slide.get(w).door).cut=!0,a.slide.delete(w));for(const[w,U]of x.slide||[])t.has(w)&&a.slide.set(w,U);for(const[w,U,O,Y,ge]of x.leaf||[])t.has(w)&&a.leaf.set(w,{cab:U,hinge:O,p:Y,q:ge,h:t.half(w)});et(),f("restored",{bodies:x.bodies.length,joints:x.joints.length})}function rt(x){const w=a.windows.get(x);w&&(w.broken=!0,w.hp=0,t.setStatic(x,!1))}return{S:a,C:n,phys:t,panels:H,danger:N,weld:(x,w)=>u.weld(x,w),cutter:u,notes:p,shell:_,doorOf:v,anchors:Ae,standing:Ve,seamLoads:Lt,seamCap:ne,fallRule:Tt,burden:L,turnHeld:P,grabbable:Qt,heavy:bn,grabInfo:en,cutInfo:ut,aimGrip:Se,aimWeld:Re,isScrap:Zt,boltAt:(x,w)=>j(te.get(x),w),tiles:h,tileOf:x=>d.get(x),monitors:oe,screenOn:x=>qe(x)&&oe.on(x),coverOf:Be,blowHull:ze,letGo:Tn,powered:()=>xt,isOn:qe,aim:ve,cut:Ce,use:ft,grab:Ps,drop:xi,throwHeld:ks,step:er,playerCol:F,usable:kt,canGrab:St,canCut:nn,progress:Mt,explode:ke,cutJoint:Je,toggleDoor:Ie,toggleBreaker:A,toggleCab:C,breakWindow:Ne,snapshot:be,restore:Ee,exposedCables:Xe,holdPoint:Ls,cableInfo:x=>Qe.info(x,qe),cables:Qe,lifts:k,toggleLift:D,crank:Te,liftOf:I}}const By={lineH:.085};function lo(n){if(n.attributes.aMkHalf)return n;n.computeBoundingBox();const e=n.boundingBox,t=n.attributes.position.count,i=new Float32Array(t*3),s=new Float32Array(t*3),r=(e.max.x-e.min.x)/2,o=(e.max.y-e.min.y)/2,l=(e.max.z-e.min.z)/2,c=(e.max.x+e.min.x)/2,a=(e.max.y+e.min.y)/2,f=(e.max.z+e.min.z)/2;for(let h=0;h<t;h++)i[h*3]=r,i[h*3+1]=o,i[h*3+2]=l,s[h*3]=c,s[h*3+1]=a,s[h*3+2]=f;return n.setAttribute("aMkHalf",new xn(i,3)),n.setAttribute("aMkMid",new xn(s,3)),n}const jf=7,Qf=n=>Object.keys(n.attributes).sort().join(",");function Hy(n,e=new Set){const t=new Map,i=new Map,s=new WeakMap;let r=!0;function o(v){let y=s.get(v);return y||(y=v.index?v.toNonIndexed():v,s.set(v,y)),y}function l(v,y){let T=t.get(v);if(T&&T.attrs!==Qf(y))return null;if(!T){const b=new Qp(16,4096,0,v);b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,b.perObjectFrustumCulled=!1,b.sortObjects=!1,b.userData.batch=!0,n.add(b),T={bm:b,attrs:Qf(y),geo:new Map,n:0,verts:0,cap:16,vcap:4096},t.set(v,T)}return T}function c(v,y){if(v.n+1>v.cap&&(v.cap*=2,v.bm.setInstanceCount(v.cap)),v.verts+y>v.vcap){for(;v.verts+y>v.vcap;)v.vcap*=2;v.bm.setGeometrySize(v.vcap,0)}}function a(v){if(!v.isMesh||v.isInstancedMesh||v.userData.batch||i.has(v)||Array.isArray(v.material)||!v.geometry)return;const y=v.material.userData&&v.material.userData.mk?lo(o(v.geometry)):o(v.geometry),T=l(v.material,y);if(!T)return;let b=T.geo.get(y);b===void 0?(c(T,y.attributes.position.count),b=T.bm.addGeometry(y),T.geo.set(y,b),T.verts+=y.attributes.position.count):c(T,0);const E=T.bm.addInstance(b);T.n++,i.set(v,{b:T,iid:E,g:y}),e.has("twice")||v.layers.set(jf)}const f=v=>v.traverse(a);function h(v){const y=i.get(v);if(y){if(y.b.bm.deleteInstance(y.iid),y.b.n--,![...i.values()].some(T=>T!==y&&T.g===y.g)){const T=y.b.geo.get(y.g);T!==void 0&&(y.b.bm.deleteGeometry(T),y.b.geo.delete(y.g),y.b.verts-=y.g.attributes.position.count)}i.delete(v),v.layers.set(0)}}const d=v=>v.traverse(h),p=v=>{for(let y=v;y;y=y.parent)if(!y.visible)return!1;return!0};function u(){if(r){n.updateMatrixWorld();for(const[v,y]of i)y.b.bm.setMatrixAt(y.iid,v.matrixWorld),y.b.bm.setVisibleAt(y.iid,p(v))}}function _(){r=!1;for(const v of t.values())v.bm.visible=!1;for(const v of i.keys())v.layers.set(0)}function g(){r=!0;for(const v of t.values())v.bm.visible=!0;if(!e.has("twice"))for(const v of i.keys())v.layers.set(jf);u()}const m=()=>r?[...i.keys()].filter(v=>v.layers.isEnabled(0)).length:0;return{adopt:f,drop:d,sync:u,off:_,on:g,stats:()=>({batches:[...t.values()].filter(v=>v.n>0).length,members:i.size,doubled:m()}),has:v=>i.has(v)}}const on={plate:.04,top:.05,topEdge:.015,box:.012,windowK:.25,min:.01};function Hs(n,e,t,i=0,s=0){const r=new Va,o=Math.max(0,Math.min(t,n/2-1e-4,e/2-1e-4)),l=i-n/2,c=s-e/2;return r.moveTo(l+o,c),r.lineTo(l+n-o,c),r.quadraticCurveTo(l+n,c,l+n,c+o),r.lineTo(l+n,c+e-o),r.quadraticCurveTo(l+n,c+e,l+n-o,c+e),r.lineTo(l+o,c+e),r.quadraticCurveTo(l,c+e,l,c+e-o),r.lineTo(l,c+o),r.quadraticCurveTo(l,c,l+o,c),r.userData={r:o},r}function hi(n,e,t,i=4){const s=n.indexOf(Math.min(...n)),r=n[s],[o,l]=[0,1,2].filter(g=>g!==s),c=n[o],a=n[l],f=Math.min(t,r/2-1e-4,c/4,a/4),h=Hs(c-2*f,a-2*f,Math.max(0,e-f)),d=new Eo(h,{depth:Math.max(1e-4,r-2*f),bevelEnabled:f>0,bevelThickness:f,bevelSize:f,bevelSegments:1,curveSegments:Math.min(i,3)});d.translate(0,0,-(r-2*f)/2);const p=[new ie(1,0,0),new ie(0,1,0),new ie(0,0,1)],u=new Xt().makeBasis(p[o],p[l],p[s]);u.determinant()<0&&u.makeBasis(p[o],p[l],p[s].clone().negate()),d.applyMatrix4(u);const _=d.index?d.toNonIndexed():d;return _.userData.form={r:Math.min(e,t>0?t:e),rPlan:e,rEdge:f},_}const Gy={top:(n,e)=>hi(n,on.top,on.topEdge,e),leaf:(n,e)=>hi(n,on.box*2,on.box,e),sheet:(n,e)=>hi(n,on.box*3,on.min,e),plank:(n,e)=>hi(n,on.box,on.min,e),plate:(n,e)=>hi(n,on.plate,on.min,e),side:(n,e)=>hi(n,on.box*2,on.box,e),crate:(n,e)=>hi(n,on.box*2,on.box,e),crateL:(n,e)=>hi(n,on.box*2,on.box,e),door:(n,e)=>hi(n,on.box*3,on.box,e),pallet:(n,e)=>hi(n,on.box,on.min,e),tray:(n,e)=>hi(n,on.box*2,on.min,e)};function Vy(n,e,t="desktop"){const i=Gy[e];if(!i||Math.min(...n)<.006)return null;const s=i(n,t==="phone"?1:4);return s.setAttribute("aCut",new Et(new Float32Array(s.attributes.position.count),1)),s.deleteAttribute("uv"),s.setAttribute("uv",new Et(new Float32Array(s.attributes.position.count*2),2)),s}function Wc(n,e,{band:t=.09,depth:i=.07,seg:s=6,r=null}={}){const o=r===null?Math.max(on.windowK*e,.08):r,l=Hs(n+2*t,e+2*t,o+t*.8),c=Hs(n,e,o);l.holes.push(c);const a=new Eo(l,{depth:i,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:s>1?2:1,curveSegments:s}),f=Hs(n+.02,e+.02,o+.01),h=Hs(n-.02,e-.02,Math.max(.01,o-.01));f.holes.push(h);const d=new Eo(f,{depth:i+.012,bevelEnabled:!1,curveSegments:s}),p=new cu((()=>{const m=new Va;return m.moveTo(-n/2,-e/2),m.lineTo(n/2,-e/2),m.lineTo(n/2,e/2),m.lineTo(-n/2,e/2),m.lineTo(-n/2,-e/2),m.holes.push(Hs(n,e,o)),m})(),s),u=[],_=Math.max(8,Math.round((n+e)*2/.22)),g=Hs(n+t,e+t,o+t*.4).getSpacedPoints(_);for(let m=0;m<_;m++)u.push([g[m].x,g[m].y]);return{frame:a,seal:d,cornerFill:p,bolts:u,depth:i,r:o}}function Xc(n,e,t=10){const i=new Ga(n,Math.max(.001,e-2*n),4,t);return i.index?i.toNonIndexed():i}const Dr={plate:.006,bevel:.0026,minV:.2},ed=["vent","handle","label","screen"],Ph=8,qc=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Po={W:["x",1,"z","y"],E:["x",-1,"z","y"],S:["z",1,"x","y"],N:["z",-1,"x","y"],F:["y",1,"x","z"],C:["y",-1,"x","z"]};function vr(n,e,t,i,s,r,o){const[l,c,a,f]=Po[n.side],h={x:n.x,y:n.y,z:n.z}[l],d={},p=h+c*r,u=h+c*o;return d[l+"0"]=Math.min(p,u),d[l+"1"]=Math.max(p,u),d[a+"0"]=e,d[a+"1"]=t,d[f+"0"]=i,d[f+"1"]=s,d}const Qr=(n,e,t,i)=>n.slab(e,t.x0,t.y0,t.z0,t.x1,t.y1,t.z1,i);function Ai(n,e,t,i,s){const[r,o,l,c]=Po[e.side],a={x:e.x,y:e.y,z:e.z}[r],f={x:new ie(1,0,0),y:new ie(0,1,0),z:new ie(0,0,1)},h=f[l].clone(),d=f[c].clone(),p=f[r].clone().multiplyScalar(o);p.clone().cross(h).dot(d)<0&&h.negate();const u={x:0,y:0,z:0};u[l]=t,u[c]=i,u[r]=a+o*s;const _=n.index?n.toNonIndexed():n.clone();return _.applyMatrix4(new Xt().makeBasis(h,d,p).setPosition(u.x,u.y,u.z)),_}const Wy=["wall","ceil","floor"];function td(n){const e={};for(const t of Wy)n[t]&&(e["mk_plate_"+t]=["mk_plate_"+t,n[t][1]]);return e}function Xy(n,e){const[t,i,s,r]=Po[n.side],o=Dr.plate,l=Dr.bevel,c=i>0?e[t+"0"]:e[t+"1"],a=e[s+"0"],f=e[s+"1"],h=e[r+"0"],d=e[r+"1"],p=(E,k,I)=>{const D={x:0,y:0,z:0};return D[s]=E,D[r]=k,D[t]=c+i*I,[D.x,D.y,D.z]},u=[p(a,h,0),p(f,h,0),p(f,d,0),p(a,d,0)],_=[p(a+l,h+l,o),p(f-l,h+l,o),p(f-l,d-l,o),p(a+l,d-l,o)],g=[[_[0],_[1],_[2],_[3]],[u[0],u[1],_[1],_[0]],[u[1],u[2],_[2],_[1]],[u[2],u[3],_[3],_[2]],[u[3],u[0],_[0],_[3]]],m=[],M=[],R={x:0,y:0,z:0};R[t]=i;const v=(E,k)=>[E[0]-k[0],E[1]-k[1],E[2]-k[2]],y=(E,k)=>[E[1]*k[2]-E[2]*k[1],E[2]*k[0]-E[0]*k[2],E[0]*k[1]-E[1]*k[0]],T=[(_[0][0]+_[2][0])/2,(_[0][1]+_[2][1])/2,(_[0][2]+_[2][2])/2];for(const E of g){let k=y(v(E[1],E[0]),v(E[2],E[0]));const I=[(E[0][0]+E[2][0])/2,(E[0][1]+E[2][1])/2,(E[0][2]+E[2][2])/2],D=v(I,[T[0]-R.x*o,T[1]-R.y*o,T[2]-R.z*o]);let z=[0,1,2,0,2,3];k[0]*D[0]+k[1]*D[1]+k[2]*D[2]<0&&(z=[0,2,1,0,3,2],k=k.map(N=>-N));const X=Math.hypot(...k)||1;for(const N of z)m.push(...E[N]),M.push(k[0]/X,k[1]/X,k[2]/X)}const b=new dn;return b.setAttribute("position",new Et(m,3)),b.setAttribute("normal",new Et(M,3)),b}function nd(n,e,t,i,s,r){const o=Math.max(0,Math.min(s,(e-n)/2-1e-4,(i-t)/2-1e-4)),l=[],c=[[e-o,t+o,-Math.PI/2],[e-o,i-o,0],[n+o,i-o,Math.PI/2],[n+o,t+o,Math.PI]];for(const[a,f,h]of c)for(let d=0;d<=r;d++){const p=h+d/r*Math.PI/2;l.push([a+o*Math.cos(p),f+o*Math.sin(p)])}return l}function qy(n,e,{r:t=on.plate,seg:i=2}={}){const[s,r,o,l]=Po[n.side],c=Dr.plate,a=Dr.bevel*1.6,f=r>0?e[s+"0"]:e[s+"1"],h=e[o+"0"],d=e[o+"1"],p=e[l+"0"],u=e[l+"1"],_=(H,te,j)=>{const _e={x:0,y:0,z:0};return _e[o]=H,_e[l]=te,_e[s]=f+r*j,new ie(_e.x,_e.y,_e.z)},g=nd(h,d,p,u,t,i).map(([H,te])=>_(H,te,0)),m=nd(h+a,d-a,p+a,u-a,Math.max(.005,t-a),i).map(([H,te])=>_(H,te,c)),M=(h+d)/2,R=(p+u)/2,v=_(M,R,c);_(M,R,c+1);const y=[],T=g.length;for(let H=0;H<T;H++){const te=(H+1)%T;y.push([v,m[H],m[te]],[g[H],g[te],m[te]],[g[H],m[te],m[H]])}const b=[],E=[],k=new ie,I=new ie,D=new ie,z=new ie,X=new ie;for(let[H,te,j]of y){D.crossVectors(k.subVectors(te,H),I.subVectors(j,H)).normalize(),z.copy(H).add(te).add(j).divideScalar(3),X.subVectors(z,_(M,R,-1)),D.dot(X)<0&&([te,j]=[j,te],D.negate());for(const _e of[H,te,j])b.push(_e.x,_e.y,_e.z),E.push(D.x,D.y,D.z)}const N=new dn;return N.setAttribute("position",new Et(b,3)),N.setAttribute("normal",new Et(E,3)),N}function $y(n,e,t,i,s){const r=t.x1-t.x0,o=t.y1-t.y0,l=t.z1-t.z0,c=(t.x0+t.x1)/2,a=(t.y0+t.y1)/2,f=(t.z0+t.z1)/2,h=s==="phone"?Xy(i,t):qy(i,t),d=h.attributes.position.count,p=new Float32Array(d*3),u=new Float32Array(d*3);for(let _=0;_<d;_++)p.set([r/2,o/2,l/2],_*3),u.set([c,a,f],_*3);h.setAttribute("aMkHalf",new xn(p,3)),h.setAttribute("aMkMid",new xn(u,3)),n.add("mk_plate_"+e,h)}function Yy(n,e=0,t=.35){if(!"WESN".includes(n.side)||n.hull||qc(n.id+":"+e)>=t)return null;const s=ed[Math.floor(qc(n.id+"#"+e)*ed.length)];return s==="screen"&&n.v0<1.2?"label":s==="handle"&&n.v0>1.6?"vent":s}function Ky(n,{tiles:e=[],open:t=new Set,dado:i=.9,seed:s=0,density:r=.35,screens:o=null,keepOpen:l=!1,gap:c=.01,tier:a="desktop"}={}){const f=Dr.plate,h=c,d={plates:0,vent:0,handle:0,label:0,screen:0};let p=0;for(const u of e){if(u.hull||t.has(u.id)&&!l)continue;const _="WESN".includes(u.side),g=_?Math.max(u.v0,i+.03):u.v0,m=u.v1;if(m-g<Dr.minV)continue;const M=_?"wall":u.side==="C"?"ceil":"floor";$y(n,M,vr(u,u.u0+h,u.u1-h,g+h,m-h,0,f),u,a),d.plates++;const R=_&&g===u.v0?Yy(u,s,r):null;if(!R)continue;const v=(u.u0+u.u1)/2,y=(g+m)/2,T=u.u1-u.u0-.16,b=m-g-.16;if(R==="vent"){Qr(n,"steelDark",vr(u,v-T/2+.03,v+T/2-.03,y-b*.3,y+b*.3,f-.004,f+.001),{bevel:0});for(let E=0;E<5;E++){const k=y-b*.3+(E+.5)*b*.6/5;Qr(n,"steel",vr(u,v-T/2+.04,v+T/2-.04,k-.009,k+.009,f,f+.012),{bevel:0})}for(const E of[-1,1])Qr(n,"steel",vr(u,v+E*(T/2-.015)-.015,v+E*(T/2-.015)+.015,y-b*.32,y+b*.32,f,f+.016),{bevel:0})}else if(R==="handle"){const E=v+T*.35,k=Xc(.012,.26,10),I=Xc(.009,.05,8).rotateX(Math.PI/2);n.add("steel",Ai(k,u,E,y,f+.042));for(const D of[-1,1])n.add("steelDark",Ai(I.clone().translate(0,D*.1,.02),u,E,y,f))}else if(R==="label"){const E=u.u0+.12+.11,k=m-.12-.05,I=qc(u.id+"c")<.5?"yellow":"white";Qr(n,I,vr(u,E-.11,E+.11,k-.045,k+.045,f,f+.003),{bevel:0});for(const D of[-1,1])Qr(n,"steelDark",vr(u,E+D*.09-.006,E+D*.09+.006,k-.006,k+.006,f+.003,f+.006),{bevel:0})}else if(R==="screen"&&o){const E=Math.min(.34,T),k=Math.min(.2,b),I=Wc(E,k,{band:.025,depth:.02,r:.02,seg:3});n.add("steelDark",Ai(I.frame,u,v,y,f)),n.add("steelDark",Ai(I.cornerFill,u,v,y,f+.008)),n.add("mk_screen",o.quad(u,v,y,E,k,f+.01,p++%Ph))}else continue;d[R]++}return d}function Jy(n,{lang:e="ru"}={}){const o=typeof document<"u"?document.createElement("canvas"):null;o&&(o.width=512,o.height=256);const l=o?new ho(o):null;l&&(l.colorSpace=In,l.minFilter=$n,l.generateMipmaps=!1);const c=new ms({map:l,color:16777215,toneMapped:!1});c.userData.unlit=!0,c.userData.noShadow=!0,c.userData.mkName="screen";const a=e==="en"?{p:"PRESS",pw:"POWER",t:"TIME",tmp:"TEMP"}:{p:"ДАВЛ",pw:"ПИТ",t:"ВРЕМЯ",tmp:"ТЕМП"};function f(d,p){if(!o)return;const u=o.getContext("2d");u.fillStyle="#041015",u.fillRect(0,0,512,256);const _=p&&p.pressure!==void 0?p.pressure:101,g=p&&p.power!==void 0?p.power:1;for(let m=0;m<Ph;m++){const M=m%4*128,R=Math.floor(m/4)*128,v=m%4,y=.5+.5*Math.sin(d*.7+m);u.strokeStyle="rgba(120,220,230,0.35)",u.strokeRect(M+4,R+4,120,120),u.fillStyle="#7fe3ea",u.font="600 15px monospace";const T=[[a.p,`${(+_).toFixed(0)} kPa`],[a.pw,g?"OK":"--"],[a.t,new Date(d*1e3).toISOString().slice(14,19)],[a.tmp,`${(4+2*y).toFixed(1)}°`]],[b,E]=T[v];u.fillText(b,M+12,R+30),u.font="700 26px monospace",u.fillStyle=v===1&&!g?"#ff5a3a":"#bff6f8",u.fillText(E,M+12,R+66),u.fillStyle="rgba(127,227,234,0.5)";for(let k=0;k<12;k++){const I=6+22*(.5+.5*Math.sin(d*1.3+k*.8+m));u.fillRect(M+12+k*9,R+128-14-I,6,I)}}l.needsUpdate=!0}let h=-1;return{mat:c,quad(d,p,u,_,g,m,M){const R=new $i(1,1),[v,y,T,b]=Po[d.side],E={x:d.x,y:d.y,z:d.z}[v],k=M%4/4,I=1-(Math.floor(M/4)+1)/2,D=R.attributes.uv;for(let _e=0;_e<D.count;_e++)D.setXY(_e,k+D.getX(_e)/4,I+D.getY(_e)/2);const z=new Xt,X={x:new ie(1,0,0),y:new ie(0,1,0),z:new ie(0,0,1)},N=X[T].clone().multiplyScalar(_),H=X[b].clone().multiplyScalar(g),te=X[v].clone().multiplyScalar(y);te.clone().cross(N).dot(H)<0&&N.negate();const j={x:0,y:0,z:0};return j[T]=p,j[b]=u,j[v]=E+y*m,z.makeBasis(N,H,te).setPosition(j.x,j.y,j.z),R.applyMatrix4(z),R},tick(d,p){d-h<.5||(h=d,f(d,p))}}}const Nl={move:.012,turn:.02};function Zy(n,e=new Set){const t=new Map;let i=0;const s=r=>{i++,n(r[0],r[2])};return{see(r,o){const l=t.get(r);if(!o){l&&(t.delete(r),e.has("stillshadow")||s(l.p));return}if(!l){t.set(r,{p:o.p.slice(),q:o.q.slice()}),e.has("stillshadow")||s(o.p);return}const c=Math.hypot(o.p[0]-l.p[0],o.p[1]-l.p[1],o.p[2]-l.p[2]),a=1-Math.abs(o.q[0]*l.q[0]+o.q[1]*l.q[1]+o.q[2]*l.q[2]+o.q[3]*l.q[3]);c<Nl.move&&a<Nl.turn*Nl.turn/8||(e.has("stillshadow")||(s(l.p),c>.5&&s(o.p)),l.p=o.p.slice(),l.q=o.q.slice())},sweep(r){for(const o of[...t.keys()])if(!r(o)){const l=t.get(o);t.delete(o),e.has("stillshadow")||s(l.p)}},touched:()=>i}}const rn={bevel:0},Vn=Math.PI/2,$c=new Pn,fa=new Pn,Ul=new ie,jy={wood:9071173,orange:13132830,teal:3112838,white:14276559,steel:11910338,steelDark:4869458,pad:10129258,copper:11036474,yellow:13672480,glass:10470616,O2:3108792,N2:3948356,H2:12071978};function un(n,e,t){Ws(e[2],n.quaternion),t&&n.quaternion.multiply($c.set(t[0],t[1],t[2],t[3])),ri(e[0],e[1],e[2],n.position)}function zr(n,e,t){const i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new ho(i);return s.colorSpace=In,s.anisotropy=4,s}function id(n,e,t,i){const r=Math.round(e*256),o=Math.round(t*256);return zr(r,o,(l,c,a)=>{if(l.fillStyle=i?"#06121a":"#020304",l.fillRect(0,0,c,a),!i||!n)return;const f=By.lineH*256,h=Math.round(f*.72);l.font=`600 ${h}px ui-monospace, Menlo, monospace`,l.textBaseline="top",l.fillStyle="#ffcf6a",l.fillText(n.title,10,6),l.fillStyle="#9fe3e6",(n.rows||[]).forEach((d,p)=>l.fillText(d,10,6+f*(p+1))),l.fillStyle="rgba(160,230,255,0.05)";for(let d=0;d<a;d+=4)l.fillRect(0,d,c,1)})}function Qy(n,e){return zr(Math.round(n*200),Math.round(e*200),(t,i,s)=>{t.fillStyle="#05070a",t.fillRect(0,0,i,s),t.strokeStyle="rgba(190,215,230,0.55)",t.lineWidth=1.5;const r=[i*.56,s*.54];for(let o=0;o<14;o++){const l=o/14*Math.PI*2+Math.sin(o*5)*.2;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[0]+Math.cos(l)*i*.7,r[1]+Math.sin(l)*i*.7),t.stroke()}for(const o of[.08,.17])t.beginPath(),t.arc(r[0],r[1],i*o,0,7),t.stroke()})}function eb(n){return zr(256,360,(e,t,i)=>{e.fillStyle="#e8e0c8",e.fillRect(0,0,t,i),e.fillStyle="rgba(80,60,30,0.15)";for(let l=0;l<18;l++)e.fillRect(14,30+l*18,t-28,1);e.fillStyle="#2a2a33",e.font="15px Georgia, serif";const s=String(n||"").split(" ");let r="",o=34;for(const l of s){const c=r?r+" "+l:l;if(e.measureText(c).width>t-30){if(e.fillText(r,16,o),o+=18,r=l,o>i-12)break}else r=c}o<=i-12&&e.fillText(r,16,o)})}function tb(n){return zr(256,256,(e,t,i)=>{e.fillStyle="#4a4d52",e.fillRect(0,0,t,i),e.strokeStyle="#c9a227",e.lineWidth=10,e.strokeRect(12,12,t-24,i-24),e.fillStyle="#d8b030",e.font="bold 92px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function nb(n,e,{scene:t,lang:i="ru",tier:s={},mut:r=new Set,mk:o=null}={}){const l=Ro[n.kit],[c,a,f]=n.size,h=e.texts[i]||e.texts.ru,d=jv([0,0,0],[c,a,f]),p={lamp:di(13624063,3.2),lampWarm:di(16765600,3),emerg:di(16722458,2.6),glowWarm:di(16756832,4),lampOff:new wn({color:1776671,roughness:.6,metalness:.2})},u=r.has("nichelamp")?{emissive:2303788,emissiveIntensity:1}:{},_={niche:new wn({color:9080982,roughness:.65,metalness:.3,...u}),nicheFrame:new wn({color:11055288,roughness:.45,metalness:.5})},g={...o?{}:Qv(d),lamp:p.lamp,emerg:p.emerg,glowWarm:p.glowWarm,..._},m=o?o.levelMats():null,M=o?{tints:{...o.tints,...td(o.tints)}}:{};m&&Object.assign(g,m);const R=o?Jy(n.id,{lang:i}):null;if(o){for(const[S,W]of Object.entries(td(o.tints)))g[S]=g[o.tints[S.slice(9)][0]];g.mk_screen=R.mat,g.mk_led_g=di(5832586,3),g.mk_led_r=di(16730682,2.2)}let v=null;const y=new Vs,T=Hy(y,r);y.userData.room=n.id,t.add(y);const b=[],E=new ii(M),k=n.hatches.map(S=>({x0:S.x0,x1:S.x1,y0:-.36,y1:.001,z0:S.z0,z1:S.z1,id:S.id})),I=S=>[...n.portals.filter(W=>W.side===S).map(W=>({a0:W.a0,a1:W.a1,y0:W.y0,y1:W.y1})),...n.windows.filter(W=>W.side===S).map(W=>({a0:W.a0,a1:W.a1,y0:W.y0,y1:W.y1}))],D=l.dado,z=(n.base||n.statics).filter(S=>["floor","ceil","wall","stub"].includes(S.kind));let X=null;function N(S){const W=S&&S.S,q=W?W.openTiles.map(S.tileOf):[],le=new ii(M);ii.holes=[...n.niches.map(Q=>({...Q})),...k,...q.map(Q=>({...Oa(Q),id:Q.id})),...W?[...W.hulls.values()].map(Q=>({...Q.through,id:Q.id})):[]];try{for(const Q of z)Q.kind==="floor"||Q.kind==="stub"&&Q.id.endsWith("_floor")?le.slab("floor",Q.x0,Q.y0,Q.z0,Q.x1,Q.y1,Q.z1,{bevel:0}):Q.kind==="ceil"||Q.kind==="stub"&&Q.id.endsWith("_ceil")?le.slab("ceil",Q.x0,Q.y0,Q.z0,Q.x1,Q.y1,Q.z1,{bevel:0}):(Q.kind==="wall"||Q.kind==="stub")&&le.slab("wall",Q.x0,Q.y0,Q.z0,Q.x1,Q.y1,Q.z1,{bevel:0})}finally{ii.holes=null}o&&!r.has("noplates")&&(v=Ky(le,{tiles:n.tiles||[],open:new Set(q.map(Q=>Q.id)),dado:D,seed:[...n.id].reduce((Q,me)=>Q*31+me.charCodeAt(0)>>>0,7)%1e3,density:r.has("nodress")?0:.35,screens:R,keepOpen:r.has("dresskeep"),gap:oi.gap}));for(const[Q,me,Le,He]of[["W","x",.012,f],["E","x",c-.012,f],["S","z",.012,c],["N","z",f-.012,c]]){const he=q.filter(st=>st.side===Q).map(st=>({a0:st.u0+.02,a1:st.u1-.02,y0:0,y1:9,v0:st.v0,v1:st.v1})),ae=st=>{const wt=st.sort((ht,zt)=>ht.a0-zt.a0),It=[];for(const ht of wt){const zt=It[It.length-1];zt&&ht.a0<=zt.a1+.02?(zt.a1=Math.max(zt.a1,ht.a1),zt.y1=Math.max(zt.y1,ht.y1)):It.push({...ht})}return It},Ge=I(Q).filter(st=>st.y0<D).map(st=>({...st,a0:st.a0-.1,a1:st.a1+.1,y0:0,y1:D+.1})),ot=(st,wt,It)=>ae([...st,...he.filter(ht=>ht.v0<It&&ht.v1>wt)]);le.wall("wallDark",me,Le,0,He,.08,D,.024,ot(Ge,.08,D)),le.wall("steelDark",me,Le,0,He,0,.08,.03,ot(Ge.map(st=>({...st,y1:.2})),0,.08)),le.wall("steel",me,Le,0,He,D,D+.03,.03,ot(I(Q).filter(st=>st.y0<D+.03).map(st=>({...st,a0:st.a0-.12,a1:st.a1+.12,y0:0,y1:9})),D,D+.03))}for(const Q of q){const me=Oa(Q),Le=Mr(Q),He=.012,he=S.tileOf(Q.id+".hull"),ae=he&&W.hulls.has(he.id);for(const[Rt,Mn]of[["x",0],["y",1],["z",2]]){const ei=me[Rt+"0"],vn=me[Rt+"1"],vi=(es,xs)=>{const vs={...me};vs[Rt+"0"]=es,vs[Rt+"1"]=xs,le.slab("niche",vs.x0,vs.y0,vs.z0,vs.x1,vs.y1,vs.z1,{bevel:0})};if(Le[Mn]){const es=Le[Mn]>0?ei:vn;ae||vi(es-He/2,es+He/2)}else vi(ei,ei+He),vi(vn-He,vn)}if(he&&!ae){const Rt=Xs(he,.004,.02);le.slab("steel",Rt.x0,Rt.y0,Rt.z0,Rt.x1,Rt.y1,Rt.z1,{bevel:0})}const Ge=Le.findIndex(Rt=>Rt),ot="xyz"[Ge],st=Le[Ge]>0?me[ot+"1"]:me[ot+"0"],wt=["x","y","z"].filter(Rt=>Rt!==ot),It=.04,ht=.035,zt=(Rt,Mn,ei)=>{const vn={...me};vn[ot+"0"]=Le[Ge]>0?st-ht:st,vn[ot+"1"]=Le[Ge]>0?st:st+ht,vn[Rt+"0"]=Mn,vn[Rt+"1"]=ei,le.slab("nicheFrame",vn.x0,vn.y0,vn.z0,vn.x1,vn.y1,vn.z1,{bevel:0})};for(const Rt of wt)zt(Rt,me[Rt+"0"]+He,me[Rt+"0"]+He+It),zt(Rt,me[Rt+"1"]-He-It,me[Rt+"1"]-He);if(!Le[1]&&r.has("nichelamp")){const Rt={...me},Mn=wt.find(ei=>ei!=="y");Rt.y0=me.y1-He-.016,Rt.y1=me.y1-He,Rt[Mn+"0"]=me[Mn+"0"]+.05,Rt[Mn+"1"]=me[Mn+"1"]-.05,Rt[ot+"0"]=Le[Ge]>0?st-.05:st+.03,Rt[ot+"1"]=Le[Ge]>0?st-.03:st+.05,le.slab("lamp",Rt.x0,Rt.y0,Rt.z0,Rt.x1,Rt.y1,Rt.z1,{bevel:0})}}const fe=le.build(g);fe.userData.room=n.id;for(const Q of fe.children)Q.name.startsWith("mk_plate_")&&(Q.renderOrder=-1);X&&(y.remove(X),X.traverse(Q=>{Q.isMesh&&Q.geometry.dispose()})),X=fe,y.add(fe)}N(null);for(let S=l.beam/2;S<c;S+=l.beam)E.box("steelDark",S,a-.06,f/2,.14,.12,f,rn);E.pipe("steel",[.25,a-.22,.2],[.25,a-.22,f-.2],.05,{seg:10}),E.pipe("copper",[.42,a-.18,.2],[.42,a-.18,f-.2],.03,{seg:8});for(const S of n.portals){const le=(S.a0+S.a1)/2,fe=S.a1-S.a0,Q=(Le,He,he,ae)=>{if(S.along==="z"){const Ge=S.side==="W"?.025:c-.025;E.box("orange",Ge,He,Le,.05,ae,he,rn)}else{const Ge=S.side==="S"?.025:f-.025;E.box("orange",Le,He,Ge,he,ae,.05,rn)}};Q(S.a0-.12/2,(S.y0+S.y1)/2,.12,S.y1-S.y0),Q(S.a1+.12/2,(S.y0+S.y1)/2,.12,S.y1-S.y0),Q(le,S.y1+.12/2,fe+2*.12,.12);const me=S.along==="z"?[S.side==="W"?.03:c-.03,S.y0+.3,S.a0-.3]:[S.a0-.3,S.y0+.3,S.side==="S"?.03:f-.03];E.box("emerg",me[0],me[1],me[2],S.along==="z"?.02:.2,.05,S.along==="z"?.2:.02,rn)}for(const S of n.windows){if(o){const he={W:0,E:c,S:0,N:f}[S.side],ae={side:S.side,x:he,y:0,z:he},Ge=(S.a0+S.a1)/2,ot=(S.y0+S.y1)/2,st=Wc(S.a1-S.a0,S.y1-S.y0,{seg:o.tier==="phone"?3:6});E.add("steel",Ai(st.frame,ae,Ge,ot,0)),E.add("steel",Ai(st.cornerFill,ae,Ge,ot,.004)),E.add("rubber",Ai(st.seal,ae,Ge,ot,0));const wt=new mi(.011,.013,.02,6).rotateX(Math.PI/2);for(const[It,ht]of st.bolts)E.add("steelDark",Ai(wt.clone().translate(It,ht,0),ae,Ge,ot,st.depth+.01));continue}const W=.06,q=S.side==="W"||S.side==="E"?"z":"x",le={W:0,E:c,S:0,N:f}[S.side],fe=S.side==="W"||S.side==="S"?1:-1,Q=.04,me=(S.a0+S.a1)/2,Le=S.a1-S.a0,He=(he,ae,Ge,ot)=>q==="z"?E.box("steel",le+fe*Q/2,ae,he,Q,ot,Ge,rn):E.box("steel",he,ae,le+fe*Q/2,Ge,ot,Q,rn);He(S.a0-W/2,(S.y0+S.y1)/2,W,S.y1-S.y0+2*W),He(S.a1+W/2,(S.y0+S.y1)/2,W,S.y1-S.y0+2*W),He(me,S.y0-W/2,Le+2*W,W),He(me,S.y1+W/2,Le+2*W,W),He(me,S.y0-.1,Le+.3,.05)}for(const S of n.statics)S.kind==="screen"&&E.slab("steelDark",S.x0-(S.x1-S.x0>.2?.03:0),S.y0-.03,S.z0-(S.z1-S.z0>.2?.03:0),S.x1+(S.x1-S.x0>.2?.03:0),S.y1+.03,S.z1+(S.z1-S.z0>.2?.03:0),rn),S.kind==="cabinet"&&E.slab(S.mat,S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,rn);for(const S of n.parts)if(S.hinge){const W=S.hinge,q=W.sg;((fe,Q,me)=>{for(const Le of W.ys){const He=(W.along==="x"?W.at[0]:W.at[2])+fe,he=W.along==="x"?W.at[2]:W.at[0],ae=he-q*.036,Ge=ae+q*me;W.along==="x"?E.slab("steel",He-Q/2,W.at[1]+Le-.05,Math.min(ae,Ge),He+Q/2,W.at[1]+Le+.05,Math.max(ae,Ge),rn):E.slab("steel",Math.min(ae,Ge),W.at[1]+Le-.05,He-Q/2,Math.max(ae,Ge),W.at[1]+Le+.05,He+Q/2,rn)}})(W.side===0?-.006:.006,.012,.04)}for(const S of n.joints)S.kind==="rivet"&&E.box("steelDark",S.at[0],S.at[1],S.at[2],.05,.05,.05,rn);for(const S of n.fixtures)E.box("steelDark",S.x,S.y-.04,S.z,S.w+.1,.08,S.l+.1,rn);const H=new Set(n.keys.map(S=>S.id)),te=new Map,j=S=>{const W=H.has(S.id)?S.id:H.has(S.prefab)?S.prefab:null;if(!W)return E;te.has(W)||te.set(W,new ii(M));const q=te.get(W),le=.002;return{slab:(fe,Q,me,Le,He,he,ae,Ge)=>{E.slab(fe,Q,me,Le,He,he,ae,Ge),q.slab(fe,Q-le,me-le,Le-le,He+le,he+le,ae+le,Ge)}}};for(const S of n.statics){const W=j(S);if(S.kind==="shelf"&&E.slab(S.mat||"steel",S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,{bevel:.006}),S.kind==="button"&&(W.slab("steelDark",S.x0+.03,S.y0,S.z0+.03,S.x1-.03,S.y1-.1,S.z1-.03,rn),W.slab("red",S.x0,S.y1-.1,S.z0,S.x1,S.y1,S.z1,rn)),S.kind==="wheel"){const q=[S.x1-S.x0,S.y1-S.y0,S.z1-S.z0],le=q.indexOf(Math.min(...q)),[fe,Q]=[0,1,2].filter(ot=>ot!==le),me=[S.x0,S.y0,S.z0],Le=[S.x1,S.y1,S.z1],He=.035,he=(ot,st,wt,It)=>{const ht=me.slice(),zt=Le.slice();ht[fe]=ot,zt[fe]=st,ht[Q]=wt,zt[Q]=It,W.slab("yellow",ht[0],ht[1],ht[2],zt[0],zt[1],zt[2],rn)},ae=(me[fe]+Le[fe])/2,Ge=(me[Q]+Le[Q])/2;he(me[fe],Le[fe],me[Q],me[Q]+He),he(me[fe],Le[fe],Le[Q]-He,Le[Q]),he(me[fe],me[fe]+He,me[Q],Le[Q]),he(Le[fe]-He,Le[fe],me[Q],Le[Q]),he(ae-.012,ae+.012,me[Q],Le[Q]),he(me[fe],Le[fe],Ge-.012,Ge+.012)}if(S.kind==="rail"){const q=S.x1-S.x0>S.z1-S.z0?"x":"z",le=S[q+"0"],fe=S[q+"1"],Q=S.draw||"steel",me=(Le,He,he,ae)=>q==="x"?W.slab(Q,Le,he,S.z0,He,ae,S.z1,rn):W.slab(Q,S.x0,he,Le,S.x1,ae,He,rn);me(le,fe,S.y1-.05,S.y1),me(le,fe,S.y0+.48,S.y0+.52);for(let Le=le;Le<=fe-.03+1e-6;Le+=Math.max(.3,(fe-le)/Math.max(1,Math.round((fe-le)/.5))))me(Le,Math.min(fe,Le+.04),S.y0,S.y1);me(fe-.04,fe,S.y0,S.y1)}else S.draw&&W.slab(S.draw,S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,S.bevel?{bevel:S.bevel}:rn);if(S.kind==="pipe"){const q={W:[S.off,null],E:[c-S.off,null],S:[null,S.off],N:[null,f-S.off]}[S.side],le=fe=>q[0]!==null?[q[0],S.y,fe]:[fe,S.y,q[1]];E.pipe(S.mat==="copper"?"copper":S.mat,le(S.a0),le(S.a1),S.r,{seg:10});for(let fe=S.a0+.25;fe<S.a1;fe+=1){const Q=le(fe),me={W:[0,null],E:[c,null],S:[null,0],N:[null,f]}[S.side];me[0]!==null?E.slab("steelDark",Math.min(me[0],Q[0]),S.y-.02,fe-.03,Math.max(me[0],Q[0]),S.y+.02,fe+.03,rn):E.slab("steelDark",fe-.03,S.y-.02,Math.min(me[1],Q[2]),fe+.03,S.y+.02,Math.max(me[1],Q[2]),rn)}}}for(const S of n.hatches){const q=k.find(le=>le.id===S.id);E.slab("steel",S.x0-.05,-.004,S.z0-.05,S.x1+.05,.006,S.z0,rn),E.slab("steel",S.x0-.05,-.004,S.z1,S.x1+.05,.006,S.z1+.05,rn),E.slab("steel",S.x0-.05,-.004,S.z0,S.x0,.006,S.z1,rn),E.slab("steel",S.x1,-.004,S.z0,S.x1+.05,.006,S.z1,rn);for(const[le,fe,Q,me]of[[q.x0,q.x1,q.z0,q.z0+.012],[q.x0,q.x1,q.z1-.012,q.z1],[q.x0,q.x0+.012,q.z0,q.z1],[q.x1-.012,q.x1,q.z0,q.z1]])E.slab("steelDark",le,q.y0,Q,fe,-.004,me,rn);E.slab("steelDark",q.x0,q.y0,q.z0,q.x1,q.y0+.012,q.z1,rn)}for(const S of n.panels){const W=$a(S),q={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]}[S.face],le=.012;for(const[fe,Q]of[["x",0],["y",1],["z",2]]){const me=W[fe+"0"],Le=W[fe+"1"],He=(he,ae)=>{const Ge={...W};Ge[fe+"0"]=he,Ge[fe+"1"]=ae,E.slab("steelDark",Ge.x0,Ge.y0,Ge.z0,Ge.x1,Ge.y1,Ge.z1,{bevel:0})};if(q[Q]){const he=q[Q]>0?me:Le;He(he-le/2,he+le/2)}else He(me,me+le),He(Le-le,Le)}}const _e=E.build(g);_e.userData.room=n.id,y.add(_e);const oe=new Map;for(const[S,W]of te){const q=W.build(g);q.userData.room=n.id,q.userData.key=S,q.visible=!1,y.add(q),oe.set(S,q)}const ye=S=>{for(const W of oe.values())W.visible=S},de=new u_(t,{spots:3,points:3});s.spots&&de.setTier(s);const Pe=new Map;for(const S of n.lights)Pe.set(S.id,de.add({...S,pos:S.pos.slice(),to:S.to.slice(),reach:30}));for(const S of n.portals){const W={W:[-1.2,S.y1-.2,(S.a0+S.a1)/2],E:[c+1.2,S.y1-.2,(S.a0+S.a1)/2],S:[(S.a0+S.a1)/2,S.y1-.2,-1.2],N:[(S.a0+S.a1)/2,S.y1-.2,f+1.2]}[S.side];de.add({kind:"point",pos:W,color:l.stub.light,power:3,dist:5,reach:30})}if(a>5)for(let S=1.6;S<a-1;S+=3.2)de.add({kind:"point",pos:[c/2,S,f-.25],color:13623551,power:4,dist:6,reach:30});de.add({kind:"point",pos:[c/2,.4,f/2],color:16724e3,power:1.6,dist:9,reach:30,prio:.5,name:"emergency"});const Ue=S=>{const W=(n.voids||[]).find(q=>S.x0>=q.x0-.1&&S.x1<=q.x1+.1);return W?(W.z0+W.z1)/2:(S.z0+S.z1)/2},se=r.has("ductdark")?[]:n.statics.filter(S=>S.kind==="ductlamp").map(S=>de.add({kind:"point",pos:[(S.x0+S.x1)/2,S.y0-.12,Ue(S)],color:16738888,power:3.2,dist:3.2,reach:30,prio:5,name:"duct",off:!0})),ze=S=>!!S&&(n.voids||[]).some(W=>S[0]>W.x0&&S[0]<W.x1&&S[2]>W.z0&&S[2]<W.z1&&S[1]>W.y0-.2&&S[1]<W.y1+.5),Be=new Map;for(const S of n.fixtures){const W=n.lights.find(le=>le.id===S.id),q=new Ut(new Kt(S.w-.06,.02,S.l-.06),W&&W.color===16765600?p.lampWarm:p.lamp);un(q,[S.x,S.y-.09,S.z]),y.add(q),Be.set(S.id,{m:q,on:q.material})}const Ye=new Map,We=new Map,Ze=o?null:yh(),mt=S=>{if(We.has(S))return We.get(S);if(o){const fe=o.material(S);return We.set(S,fe),fe}const W=jy[S]??(Ic[S]?Ic[S][1]:9080726),q=["steel","steelDark","O2","N2","H2"].includes(S),le=new wn({color:W,roughness:q?.45:.7,metalness:q?.7:.1,map:q?Ze.metal.map:Ze.paint.map,normalMap:q?Ze.metal.normalMap:Ze.paint.normalMap});return We.set(S,le),le},Qe={wood:["#b98d55","#7d5a30","#d9b27a"],board:["#cbb488","#8f7a52","#e6d4a8"],metal:["#9aa3ab","#5c646c","#dfe6ea"]},gt=new Map;function xt(S){if(gt.has(S))return gt.get(S);const[W,q,le]=Qe[S],fe=zr(128,128,(Q,me,Le)=>{Q.fillStyle=W,Q.fillRect(0,0,me,Le);let He=7;const he=()=>(He=He*16807%2147483647,He/2147483647);if(S==="metal")for(let ae=0;ae<260;ae++)Q.fillStyle=he()<.5?q:le,Q.globalAlpha=.12+he()*.25,Q.fillRect(he()*me,Math.floor(he()*Le),10+he()*50,1);else for(let ae=0;ae<420;ae++)Q.fillStyle=he()<.6?q:le,Q.globalAlpha=.2+he()*.4,S==="wood"?Q.fillRect(he()*me,he()*Le,1+he()*2,8+he()*26):Q.fillRect(he()*me,he()*Le,2+he()*6,1+he()*3);Q.globalAlpha=1});return fe&&(fe.wrapS=fe.wrapT=Rr,b.push(fe)),gt.set(S,fe),fe}const Fe=S=>["steel","steelDark","copper","glass"].includes(S)?"metal":S==="white"?"board":"wood",qe=new Map;function et(S){if(qe.has(S))return qe.get(S);if(o){const le=o.material(S,{cut:!0});return qe.set(S,le),le}const W=mt(S).clone(),q=xt(Fe(S));return W.onBeforeCompile=le=>{le.uniforms.uCutMap={value:q},le.vertexShader=`attribute float aCut;
varying float vCut;
varying vec2 vCutUv;
`+le.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vCut = aCut; vCutUv = uv;`),le.fragmentShader=`uniform sampler2D uCutMap;
varying float vCut;
varying vec2 vCutUv;
`+le.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if (vCut > 0.5) diffuseColor.rgb = texture2D(uCutMap, vCutUv).rgb;`)},W.customProgramCacheKey=()=>"roomcut",qe.set(S,W),W}function nt(S){const W=[],q=[],le=[],fe=[],Q=new Ft,me=new ie;for(const{poly:He,m:he}of S){he&&Q.getNormalMatrix(he);for(const ae of He.faces){const Ge=me.set(...ae.n);he&&Ge.applyMatrix3(Q).normalize();const ot=Ge.x,st=Ge.y,wt=Ge.z;for(let It=1;It+1<ae.v.length;It++)for(const ht of[ae.v[0],ae.v[It],ae.v[It+1]])me.set(ht[0],ht[1],ht[2]),he&&me.applyMatrix4(he),W.push(me.x,me.y,me.z),q.push(ot,st,wt),le.push(ht[3],ht[4]),fe.push(ae.cut?1:0)}}const Le=new dn;return Le.setAttribute("position",new Et(W,3)),Le.setAttribute("normal",new Et(q,3)),Le.setAttribute("uv",new Et(le,2)),Le.setAttribute("aCut",new Et(fe,1)),Le}const Je=new Map;let bt=!1;const Ae=new Set;function Ve(S){let W;if(S.shape==="cyl"){const le=S.h[0],fe=S.h[1],Q=[new mi(le,le,fe*2-.1,18,1),new Wi(le,18,8,0,Math.PI*2,0,Vn),new mi(.025,.03,.08,10)];Q[1].translate(0,fe-.05,0),Q[2].translate(0,fe+.03,0),W=new dn;const me=Q.map(ae=>ae.toNonIndexed()),Le=[],He=[],he=[];for(const ae of me)Le.push(...ae.attributes.position.array),He.push(...ae.attributes.normal.array),he.push(...ae.attributes.uv.array);W.setAttribute("position",new Et(Le,3)),W.setAttribute("normal",new Et(He,3)),W.setAttribute("uv",new Et(he,2))}else{const le=S.h.map(fe=>fe.toFixed(3)).join(",")+(o?"|"+S.kind:"");W=Ye.get(le),!W&&o&&(W=Vy(S.h.map(fe=>fe*2),S.kind,o.tier)),W||(W=new Kt(S.h[0]*2,S.h[1]*2,S.h[2]*2),W.setAttribute("aCut",new Et(new Float32Array(W.attributes.position.count),1))),Ye.set(le,W)}const q=new Ut(W,Hc.has(S.kind)?et(S.mat||S.kind):mt(S.mat||S.kind));return q.castShadow=!0,q.receiveShadow=!0,q.userData.part=S.id,q.userData.prefab=S.prefab,y.add(q),Je.set(S.id,q),q}function lt(S,W){const q=S.hinge,le=q.along==="x",fe=le?S.h[0]:S.h[2],Q=S.h[1],me=q.sg,Le=S.h[le?2:0],He=q.side===0?1:-1,he=Rt=>{const Mn=[],ei=[],vn=[];for(const es of Rt){const xs=es.toNonIndexed();Mn.push(...xs.attributes.position.array),ei.push(...xs.attributes.normal.array),vn.push(...xs.attributes.uv.array)}const vi=new dn;return vi.setAttribute("position",new Et(Mn,3)),vi.setAttribute("normal",new Et(ei,3)),vi.setAttribute("uv",new Et(vn,2)),vi},ae=(Rt,Mn,ei,vn,vi,es)=>{const xs=le?new Kt(vn,vi,es):new Kt(es,vi,vn);return xs.translate(le?Rt:ei,Mn,le?ei:Rt),xs},Ge=me*(Le+.004),ot=.035,st=he([ae(0,Q-ot,Ge,2*fe,2*ot,.008),ae(0,-Q+ot,Ge,2*fe,2*ot,.008),ae(-fe+ot,0,Ge,2*ot,2*Q,.008),ae(fe-ot,0,Ge,2*ot,2*Q,.008)]),wt=new Ut(st,W.material);wt.castShadow=!1,wt.receiveShadow=!0,W.add(wt);const It=le?q.at[0]-S.p[0]:q.at[2]-S.p[2];le?q.at[2]-S.p[2]:q.at[0]-S.p[0];const ht=[ae(He*(fe-.07),.05,me*(Le+.035),.018,.16,.018),ae(He*(fe-.07),.12,me*(Le+.018),.014,.014,.036),ae(He*(fe-.07),-.02,me*(Le+.018),.014,.014,.036)];for(const Rt of q.ys)ht.push(ae(It+He*.035,Rt,me*(Le+.004),.06,.09,.006));const zt=new Ut(he(ht),mt("yellow"));zt.castShadow=!1,zt.receiveShadow=!0,W.add(zt)}for(const S of n.parts){const W=Ve(S);S.hinge&&lt(S,W),T.adopt(W)}const ct=new Map;for(const S of n.doors){if(n.parts.some(le=>le.prefab===S.id&&le.kind==="door"))continue;const W=S.box,q=new Ut(new Kt(W.x1-W.x0,W.y1-W.y0,W.z1-W.z0),mt(S.kind==="sealed"?"red":"steelDark"));q.castShadow=!0,q.receiveShadow=!0,q.userData.door=S.id,y.add(q),T.adopt(q),ct.set(S.id,{m:q,d:S})}const ne=new Map,Lt=l.wallT;for(const S of n.portals){const W=S.a1-S.a0,q=S.along==="z"?new Kt(Lt+.1,.012,W):new Kt(W,.012,Lt+.1),le={W:[-Lt/2,(S.a0+S.a1)/2],E:[c+Lt/2,(S.a0+S.a1)/2],S:[(S.a0+S.a1)/2,-Lt/2],N:[(S.a0+S.a1)/2,f+Lt/2]}[S.side],fe=S.y0>0,Q=fe?S.along==="z"?new Kt(.05,.16,W):new Kt(W,.16,.05):q,me=new Ut(Q,fe?p.lampWarm:mt("yellow"));me.receiveShadow=!0,un(me,fe?S.along==="z"?[S.side==="W"?.02:c-.02,S.y0-.09,le[1]]:[le[0],S.y0-.09,S.side==="S"?.02:f-.02]:[le[0],.006,le[1]]),y.add(me),ne.set(S.id,me)}const pt=new wn({color:10470616,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),yt=new Map;for(const S of n.windows){const W=n.statics.find(le=>le.id===S.id),q=new Ut(new Kt(W.x1-W.x0,W.y1-W.y0,W.z1-W.z0),pt);un(q,[(W.x0+W.x1)/2,(W.y0+W.y1)/2,(W.z0+W.z1)/2]),q.userData.window=S.id,y.add(q),yt.set(S.id,q)}const Ke=zr(512,256,(S,W,q)=>{S.fillStyle="#01030a",S.fillRect(0,0,W,q);for(let le=0;le<260;le++){const fe=Math.random();S.fillStyle=`rgba(${200+fe*55},${210+fe*45},255,${.3+fe*.7})`,S.fillRect(Math.random()*W,Math.random()*q,fe>.92?2:1,fe>.92?2:1)}});for(const S of n.windows){const W=new Ut(new $i((S.a1-S.a0)*3,(S.y1-S.y0)*3),new ms({map:Ke,toneMapped:!1})),q=3,le={W:[-q,null],E:[c+q,null],S:[null,-q],N:[null,f+q]}[S.side],fe=(S.a0+S.a1)/2,Q=(S.y0+S.y1)/2,me=le[0]!==null?[le[0],Q,fe]:[fe,Q,le[1]],Le={W:Vn,E:-Vn,S:0,N:Math.PI}[S.side];un(W,me,[0,Math.sin(Le/2),0,Math.cos(Le/2)]),y.add(W)}const Tt=new Map;for(const S of n.texts){const W=n.statics.find(he=>he.id===S.id)||(n.screenBoxes||[]).find(he=>he.id===S.id),q=n.prefabOf[S.id],le=q.wall,fe={W:Vn,E:-Vn,S:0,N:Math.PI}[le],Q=.004,me={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[le],Le=le==="W"?W.x1:le==="E"?W.x0:(W.x0+W.x1)/2,He=le==="S"?W.z1:le==="N"?W.z0:(W.z0+W.z1)/2;if(S.kind==="screen"){const he=id(h[S.key],S.w,S.h,!0),ae=new Ut(new $i(S.w,S.h),new ms({map:he,toneMapped:!1,color:16777215}));un(ae,[Le+me[0]*Q,(W.y0+W.y1)/2,He+me[1]*Q],[0,Math.sin(fe/2),0,Math.cos(fe/2)]),ae.userData.screen=S.id,y.add(ae),Tt.set(S.id,{m:ae,texOn:he,texOff:id(null,S.w,S.h,!1),texBad:Qy(S.w,S.h),t:S,at:[Le+me[0]*Q,(W.y0+W.y1)/2,He+me[1]*Q],yaw:[0,Math.sin(fe/2),0,Math.cos(fe/2)],body:n.parts.some(Ge=>Ge.id===S.id&&Ge.kind==="monitor")?S.id:null,home:[(W.x0+W.x1)/2,(W.y0+W.y1)/2,(W.z0+W.z1)/2]}),he&&b.push(he)}else{const he=eb(h[S.key]),ae=new Ut(new $i(.21,.3),new wn({map:he,roughness:.9,metalness:0,emissive:2761750,emissiveIntensity:.4}));un(ae,[Le+me[0]*Q,(W.y0+W.y1)/2,He+me[1]*Q],[0,Math.sin(fe/2),0,Math.cos(fe/2)]),ae.userData.note=S.id,y.add(ae),Tt.set(S.id,{m:ae,note:!0,t:S})}}const V=new Map,Z=new Map;for(const S of n.statics.filter(W=>W.kind==="breaker")){const W=new Ut(o?Xc(.02,.16,10):new Kt(.05,.16,.05),mt("red")),q=n.prefabOf[S.prefab],le={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[q.wall],fe=q.wall==="W"?S.x1:q.wall==="E"?S.x0:(S.x0+S.x1)/2,Q=q.wall==="S"?S.z1:q.wall==="N"?S.z0:(S.z0+S.z1)/2;W.userData.base=[fe+le[0]*.04,(S.y0+S.y1)/2,Q+le[1]*.04],W.userData.side=q.wall;const me=new Ut(new Kt(q.wall==="W"||q.wall==="E"?.005:S.x1-S.x0,.04,q.wall==="W"||q.wall==="E"?S.z1-S.z0:.005),mt("yellow"));un(me,[fe+le[0]*.003,S.y1-.05,Q+le[1]*.003]),y.add(me),y.add(W),V.set(S.prefab,W);const Le=new Ut(o?hi([S.x1-S.x0,S.y1-S.y0,S.z1-S.z0],on.box*3,on.box,o.tier==="phone"?1:4):new Kt(S.x1-S.x0,S.y1-S.y0,S.z1-S.z0),mt("steelDark"));if(o){const He={side:q.wall,x:q.wall==="W"?S.x1:S.x0,y:0,z:q.wall==="S"?S.z1:S.z0},he=q.wall==="W"||q.wall==="E",ae=he?(S.z0+S.z1)/2:(S.x0+S.x1)/2,Ge=(S.y0+S.y1)/2,ot=he?S.z1-S.z0:S.x1-S.x0,st=S.y1-S.y0,wt=new ii(M),It=Wc(ot-.06,st-.08,{band:.012,depth:.006,r:.02,seg:3});wt.add("steel",Ai(It.frame,He,ae,Ge,0));for(const[zt,Rt]of[[0,"mk_led_g"],[1,"mk_led_r"]])wt.add(Rt,Ai(new Wi(.011,10,6),He,ae-ot/2+.06+zt*.04,Ge+st/2-.06,.004));wt.add("steelDark",Ai(new mi(.03,.034,.08,12),He,ae+ot/4,S.y0-.03,-.03));const ht=wt.build(g);ht.userData.room=n.id,y.add(ht)}un(Le,[(S.x0+S.x1)/2,(S.y0+S.y1)/2,(S.z0+S.z1)/2]),Le.castShadow=!0,Le.receiveShadow=!0,y.add(Le),Z.set(S.prefab,Le)}const L=new Map;for(const S of n.hatches){const W=tb(S.number),q=new Ut(new Kt(S.x1-S.x0-.02,.03,S.z1-S.z0-.02),new wn({map:W,roughness:.6,metalness:.5}));q.receiveShadow=!0,q.userData.hatch=S.id,y.add(q),L.set(S.id,{m:q,h:S})}const P=new Ut(new $i(.85,.85),p.glowWarm);P.visible=!1,y.add(P);const $={plate:new wn({color:8094344,metalness:.55,roughness:.5,vertexColors:!0}),bolt:new wn({color:11910338,metalness:.8,roughness:.35}),head:new wn({color:2369323,metalness:.4,roughness:.5})};o&&($.plate=o.material("steel_bare",{vertex:!0}),$.bolt=o.material("steel_bare"),$.head=o.material("steel_bare:dark"));const we=(()=>{const S=hn.w,W=.03,q=[[S,S,.018,0,0,.009,8094344]];for(const he of[-1,1])q.push([S+2*W,W,.004,0,he*(S/2+W/2),.002,14856732]),q.push([W,S,.004,he*(S/2+W/2),0,.002,14856732]);const le=[],fe=[],Q=[],me=[],Le=new Pt;for(const[he,ae,Ge,ot,st,wt,It]of q){const ht=new Kt(he,ae,Ge).toNonIndexed();ht.translate(ot,st,wt),le.push(...ht.attributes.position.array),fe.push(...ht.attributes.normal.array),me.push(...ht.attributes.uv.array),Le.set(It);for(let zt=0;zt<ht.attributes.position.count;zt++)Q.push(Le.r/.48,Le.g/.51,Le.b/.53)}const He=new dn;return He.setAttribute("position",new Et(le,3)),He.setAttribute("normal",new Et(fe,3)),He.setAttribute("uv",new Et(me,2)),He.setAttribute("color",new Et(Q,3)),He})(),pe=(()=>{const S=hn.w,W=.035,q=[[S,W,.02,0,S/2-W/2,.01],[S,W,.02,0,-S/2+W/2,.01],[W,S,.02,S/2-W/2,0,.01],[W,S,.02,-S/2+W/2,0,.01]];for(let he=0;he<5;he++)q.push([S-2*W,.022,.012,0,-S/2+W+(he+.5)*(S-2*W)/5,.012,!0]);const le=[],fe=[],Q=[],me=[],Le=new Pt(6120555);for(const[he,ae,Ge,ot,st,wt,It]of q){const ht=new Kt(he,ae,Ge).toNonIndexed();It&&ht.rotateX(.6),ht.translate(ot,st,wt),le.push(...ht.attributes.position.array),fe.push(...ht.attributes.normal.array),me.push(...ht.attributes.uv.array);for(let zt=0;zt<ht.attributes.position.count;zt++)Q.push(Le.r/.48,Le.g/.51,Le.b/.53)}const He=new dn;return He.setAttribute("position",new Et(le,3)),He.setAttribute("normal",new Et(fe,3)),He.setAttribute("uv",new Et(me,2)),He.setAttribute("color",new Et(Q,3)),He})(),ke=new Map,Ne=S=>{if(S&&S.tile){const W=Ea(S),q=W.map(le=>le.toFixed(3)).join();if(!ke.has(q)){const le=new Kt(W[0]*2,W[1]*2,W[2]*2);le.setAttribute("color",new Et(new Float32Array(le.attributes.position.count*3).fill(1),3)),ke.set(q,le)}return ke.get(q)}return S&&S.panel==="vent"?pe:we},Te=(S,W)=>n.panels.find(q=>q.id===W)||S.tileOf(W),Ie={"+y":[-Vn,0],"-y":[Vn,0],"+x":[0,Vn],"-x":[0,-Vn],"+z":[0,0],"-z":[0,Math.PI]},C=new Map;for(const S of n.panels){const W=new Ut(Ne(S),$.plate),[q,le]=Ie[S.face],fe=new Hn(q,le,0,"YXZ"),Q=new Pn().setFromEuler(fe),me={"+y":[0,.003,0],"-y":[0,-.003,0],"+x":[.003,0,0],"-x":[-.003,0,0],"+z":[0,0,.003],"-z":[0,0,-.003]}[S.face];un(W,[S.x+me[0],S.y+me[1],S.z+me[2]],[Q.x,Q.y,Q.z,Q.w]),W.receiveShadow=!0,W.userData.panel=S.id,y.add(W),T.adopt(W),C.set(S.id,{m:W,q:[Q.x,Q.y,Q.z,Q.w]})}const A=new wi(new mi(hn.bolt*.6,hn.bolt*.72,.014,6),$.head,Math.max(1,n.panels.length*4));A.count=n.panels.length*4,y.add(A);const B=n.tiles||[];B.filter(S=>!S.hull);const J=new wi(new mi(.017,.021,.012,6),$.head,Math.max(1,B.length*4));J.castShadow=!1,J.frustumCulled=!1,y.add(J);const ee=new ie(0,1,0),xe=new ie;let ve="";function ue(S){const W=S.S,q=`${W.evN}:${W.carveN||0}`;if(q===ve)return;ve=q;let le=0;for(const fe of B){if(fe.hull&&!(W.openTiles.includes(fe.tileOf)&&!W.hulls.has(fe.id)))continue;const Q=S.panels.view(fe.id);if(Q.plate==="on")for(let me=0;me<4;me++){if(Q.bolts[me])continue;const Le=Sa(fe,me),He=Mr(fe);vt.position.copy(ri(Le[0]-He[0]*.014,Le[1]-He[1]*.014,Le[2]-He[2]*.014,Ul)),vt.quaternion.copy(Ws(Le[2])).multiply($c.setFromUnitVectors(ee,xe.set(He[0],He[1],He[2]))),vt.scale.setScalar(1),vt.updateMatrix(),J.setMatrixAt(le++,vt.matrix)}}J.count=le,J.instanceMatrix.needsUpdate=!0,Re!==(W.carveN||0)&&(Re=W.carveN||0,N(S),Mt=!0)}let Re=0;const Se={pad:[new Kt(1,1,1),"pad"],tray:[new Kt(1,1,1),"steelDark"],jbox:[new Kt(1,1,1),"yellow"],tubeC:[new mi(.5,.5,1,8),"copper"],tubeS:[new mi(.5,.5,1,8),"steel"]},Xe={};for(const S of Object.keys(Se)){const W=new wi(Se[S][0],mt(Se[S][1]),160);W.frustumCulled=!1,W.castShadow=!1,W.receiveShadow=!0,W.visible=!1,W.count=0,y.add(W),Xe[S]=W}function je(S){const W={};for(const q of Object.keys(Se))W[q]=0;for(const q of n.parts){if(!q.fill)continue;const le=S.phys.pose(q.id);if(!le)continue;const fe=q.kind==="tube"?q.mat==="copper"?"tubeC":"tubeS":q.kind;if(W[fe]>=160)continue;un(vt,le.p,le.q);const Q=q.h;if(q.kind==="tube"){const me=Q.indexOf(Math.max(...Q));me===0&&vt.quaternion.multiply(fa.setFromAxisAngle(K,-Vn)),me===2&&vt.quaternion.multiply(fa.setFromAxisAngle(xe.set(1,0,0),Vn));const Le=Math.min(...Q)*2;vt.scale.set(Le,Math.max(...Q)*2,Le)}else vt.scale.set(Q[0]*2,Q[1]*2,Q[2]*2);vt.updateMatrix(),Xe[fe].setMatrixAt(W[fe]++,vt.matrix)}for(const q of Object.keys(Se))Xe[q].count=W[q],Xe[q].visible=W[q]>0,W[q]&&(Xe[q].instanceMatrix.needsUpdate=!0)}const Ce=new Map;function ft(S){for(const[W]of S.S.hulls){if(Ce.has(W))continue;const q=S.S.windows.get(W),le=new Ut(new $i((q.a1-q.a0)*6,(q.y1-q.y0)*6),new ms({map:Ke,toneMapped:!1})),fe=3,Q={W:[-fe,null],E:[c+fe,null],S:[null,-fe],N:[null,f+fe]}[q.side],me=(q.a0+q.a1)/2,Le=(q.y0+q.y1)/2,He={W:Vn,E:-Vn,S:0,N:Math.PI}[q.side];un(le,Q[0]!==null?[Q[0],Le,me]:[me,Le,Q[1]],[0,Math.sin(He/2),0,Math.cos(He/2)]),y.add(le),Ce.set(W,le)}}const kt={live:new wn({color:12071978,roughness:.5,metalness:.1}),dead:new wn({color:2761252,roughness:.8})};let St=null;function Zt(S=new Map,W=[]){St&&(y.remove(St),St.geometry.dispose());const q=new ii(o?{tints:{...o.tints,rubber:["mk_cable",12071978]}}:{}),le=(Q,me,Le)=>Math.abs((Q[0]===me[0]?Q[0]:Le[0])-Le[0])<.001&&Math.abs((Q[2]===me[2]?Q[2]:Le[2])-Le[2])<.001&&Le[0]>=Math.min(Q[0],me[0])-.001&&Le[0]<=Math.max(Q[0],me[0])+.001&&Le[2]>=Math.min(Q[2],me[2])-.001&&Le[2]<=Math.max(Q[2],me[2])+.001;for(const Q of n.cables){const me=Q.pts,Le=S.get(Q.id)||[];for(let He=1;He<me.length;He++){const he=me[He-1],ae=me[He],Ge=[ae[0]-he[0],0,ae[2]-he[2]],ot=Math.hypot(Ge[0],Ge[2])||1,st=[Ge[0]/ot,0,Ge[2]/ot],wt=Le.filter(ht=>le(he,ae,ht)).map(ht=>(ht[0]-he[0])*st[0]+(ht[2]-he[2])*st[2]).sort((ht,zt)=>ht-zt);let It=0;for(const ht of[...wt,ot+.04]){const zt=Math.min(ot,ht-.04);zt>It+.001&&q.pipe("rubber",[he[0]+st[0]*It,he[1],he[2]+st[2]*It],[he[0]+st[0]*zt,he[1],he[2]+st[2]*zt],.022,{seg:8}),It=ht+.04}}}for(const Q of W)Q.a&&Q.b&&q.pipe("rubber",[Q.a[0],Q.a[1]+.03,Q.a[2]],[Q.b[0],Q.b[1]+.03,Q.b[2]],.016,{seg:6});const fe=q.build(o?{mk_cable:m.mk_cable}:{cloth:kt.live});St=fe.children[0]||null,St&&(fe.remove(St),St.castShadow=!1,y.add(St))}Zt(),new Xt;const vt=new yn;let nn="",ut="",en=0,Mt=!1;const At=Zy((S,W)=>de.touch(S,W),r),jt=[],Qt=new wn({color:11121079,roughness:.45,metalness:.3,emissive:2759180,emissiveIntensity:.8}),bn=di(16756832,5),ci=Math.max(1,n.joints.filter(S=>S.kind==="hinge").length),gs=Math.max(1,n.joints.filter(S=>S.kind!=="hinge"&&S.kind!=="rivet").length),Tn=new wi(new mi(.013,.013,.1,10),mt("yellow"),ci),Ps=new wi(new Wi(.011,8,6),$.bolt,gs),xi=new wi(new Wi(.021,12,8),di(16753722,6),64);for(const S of[Tn,Ps,xi])S.frustumCulled=!1,S.castShadow=!1,S.visible=!1,S.count=0,y.add(S);let ks=[];const Ls=S=>{ks=S},Qs=120,Qn=new wi(new Wi(.016,6,4),di(16760944,9),Qs);Qn.frustumCulled=!1,Qn.castShadow=!1,Qn.visible=!1,Qn.count=0,y.add(Qn);function er(S){const W=S.S;let q=0;for(const le of W.sparks){const fe=W.t-le.t;if(!(fe<0||fe>.9))for(let Q=0;Q<le.n&&q<Qs;Q++){const me=Ge=>{const ot=Math.sin((Q+1)*12.9898+le.seed*78.233+Ge*37.719)*43758.5453;return ot-Math.floor(ot)},Le=me(0)*Math.PI*2,He=.6+me(1)*2.2,he=-.5+me(2)*2.6,ae=.35+me(3)*.55;fe>ae||(un(vt,[le.at[0]+Math.cos(Le)*He*fe,le.at[1]+he*fe-4.9*fe*fe,le.at[2]+Math.sin(Le)*He*fe],null),vt.scale.setScalar(1.2-fe/ae),vt.updateMatrix(),Qn.setMatrixAt(q++,vt.matrix))}}Qn.count=q,Qn.visible=q>0,q&&(Qn.instanceMatrix.needsUpdate=!0)}function F(S,W){const q=(me,Le,He,he,ae)=>{un(vt,He,he),vt.scale.setScalar(ae),vt.updateMatrix(),me.setMatrixAt(Le,vt.matrix)};let le=0,fe=0,Q=0;for(const me of S.S.joints.values())Ae.has(me.prefab)||(me.kind==="hinge"&&le<ci?q(Tn,le++,S.cutter.worldAt(me),null,1):me.kind==="dowel"&&fe<gs&&q(Ps,fe++,S.cutter.worldAt(me),null,1));for(const me of ks)Q<64&&q(xi,Q++,me.at,null,me.hot?1.35+.25*Math.sin(W*9):.85);for(const[me,Le]of[[Tn,le],[Ps,fe],[xi,Q]])me.count=Le,me.visible=Le>0,Le&&(me.instanceMatrix.needsUpdate=!0)}const ce=new Wi(.0075,8,6),De=480,be=96,Ee=new wi(ce,Qt,De),rt=new wi(new Wi(.006,6,4),bn,be);for(const S of[Ee,rt])S.frustumCulled=!1,S.castShadow=!1,S.visible=!1,S.count=0,y.add(S);const x=480,w=new wi(new Kt(1,1,1),di(5832602,4),x),U=di(13623551,2.2),O=w.material;w.frustumCulled=!1,w.castShadow=!1,w.visible=!1,w.count=0,y.add(w);const Y=new ie,ge=new ie,K=new ie(0,0,1),G=new ie,Me={ok:{k:.0075,dash:0,gap:0},short:{k:.0035,dash:.018,gap:.016}};let re="";function $e(S){const W=S.cutter.preview?S.cutter.preview():null,q=W&&S.phys.pose(W.id),le=Me[W&&W.ok?"ok":"short"];let fe=0;const Q=(me,Le)=>{const He=me.distanceTo(Le);He<1e-4||fe>=x||(vt.position.copy(me).add(Le).multiplyScalar(.5),vt.quaternion.setFromUnitVectors(K,G.copy(Le).sub(me).normalize()),vt.scale.set(le.k,le.k,He),vt.updateMatrix(),w.setMatrixAt(fe++,vt.matrix))};if(q)for(const[me,Le]of W.plan){const He=gn(q,me),he=gn(q,Le);if(ri(He[0],He[1],He[2],Y),ri(he[0],he[1],he[2],ge),!le.dash){Q(Y,ge);continue}const ae=Y.distanceTo(ge),Ge=le.dash+le.gap,ot=Y.clone(),st=ge.clone();for(let wt=0;wt<ae&&fe<x;wt+=Ge)Q(Y.copy(ot).lerp(st,wt/ae),ge.copy(ot).lerp(st,Math.min(ae,wt+le.dash)/ae))}w.material=W&&W.ok?O:U,re=fe?W.ok?"ok":"short":"",w.count=fe,w.visible=fe>0,fe&&(w.instanceMatrix.needsUpdate=!0)}function tt(S){const W=S.S;for(const[He,he]of W.pieces)if(!Je.has(He)){const ae=new Ut(nt([{poly:he.poly}]),et(he.mat));ae.castShadow=!0,ae.receiveShadow=!0,ae.userData.part=He,ae.userData.prefab=he.prefab,ae.userData.piece=!0,y.add(ae),T.adopt(ae),Je.set(He,ae)}for(const[He,he]of Je)he.userData.piece&&!W.pieces.has(He)&&(T.drop(he),y.remove(he),he.geometry.dispose(),Je.delete(He));if(W.merged.length!==en){en=W.merged.length,Mt=!0;for(const ae of jt.splice(0))y.remove(ae),ae.geometry.dispose();const He=new Map,he=new yn;for(const ae of W.merged){un(he,ae.p,ae.q),he.updateMatrix();const Ge=et(ae.mat);He.has(Ge)||He.set(Ge,[]),He.get(Ge).push({poly:ae.poly,m:he.matrix.clone()})}for(const[ae,Ge]of He){const ot=new Ut(nt(Ge),ae);ot.receiveShadow=!0,ot.castShadow=!0,y.add(ot),jt.push(ot)}}const q=(He,he,ae)=>{vt.position.copy(ri(ae[0],ae[1],ae[2],Ul)),vt.quaternion.identity(),vt.scale.setScalar(1),vt.updateMatrix(),He.setMatrixAt(he,vt.matrix)};let le=0;const fe=(He,he)=>{const ae=S.phys.pose(He);if(ae)for(let Ge=0;Ge<he.length;Ge++){const ot=he[Ge],st=he[Ge+1]||ot,wt=Math.hypot(ot[0]-st[0],ot[1]-st[1],ot[2]-st[2]),It=Math.max(1,Math.round(wt/.004));for(let ht=0;ht<It&&le<De;ht++)q(Ee,le++,gn(ae,[0,1,2].map(zt=>ot[zt]+(st[zt]-ot[zt])*ht/It)))}};for(const[,He]of W.beads)fe(He.a,He.pts);Ee.count=le,Ee.visible=le>0,le&&(Ee.instanceMatrix.needsUpdate=!0),le=0;const Q=W.stroke,me=W.weld,Le=Q?S.phys.pose(Q.id):me?S.phys.pose(me.a):null;if($e(S),Q&&Le){const He=Math.max(1,Math.ceil(Q.path.length/be));for(let he=0;he<Q.path.length&&le<be;he+=He)q(rt,le++,gn(Le,Q.path[he]))}else if(me&&Le)for(const He of me.path)le<be&&q(rt,le++,gn(Le,He));rt.count=le,rt.visible=le>0,le&&(rt.instanceMatrix.needsUpdate=!0)}function Oe(S,W,q,le){R&&R.tick(W,{pressure:101.3*(S.S.p??1),power:(S.S.p??1)>.3});const fe=S.S,Q=S.phys;tt(S),F(S,W),er(S),ue(S),je(S),ft(S);for(const[he,ae]of Tt)if(ae.body){const Ge=Q.pose(he);if(!Ge){ae.m.visible=!1;continue}ae.m.visible=!Ae.has(he);const ot=gn(Ge,[0,1,2].map(ht=>ae.at[ht]-ae.home[ht])),st=new Pn(...Ge.q).multiply(fa.set(...ae.yaw));un(ae.m,ot,[st.x,st.y,st.z,st.w]);const wt=fe.screens.get(he),It=wt&&wt.broken?"b":S.screenOn(he)?"1":"0";ae.st!==It&&(ae.st=It,ae.m.material.map=It==="b"?ae.texBad:It==="1"?ae.texOn:ae.texOff,ae.m.material.needsUpdate=!0)}for(const he of S.notes.ids()){const ae=Tt.get(he),Ge=S.notes.pose(he);if(ae)if(fe.noteHeld===he&&q&&le){const ot=Math.cos(le.pitch),st=[-Math.sin(le.yaw)*ot,Math.sin(le.pitch),-Math.cos(le.yaw)*ot],wt=[Math.cos(le.yaw),0,-Math.sin(le.yaw)],It=new Pn().setFromEuler(new Hn(le.pitch,le.yaw,0,"YXZ"));ae.m.visible=!0,un(ae.m,[0,1,2].map(ht=>q[ht]+st[ht]*.5+wt[ht]*.16-(ht===1?.14:0)),[It.x,It.y,It.z,It.w])}else ae.m.visible=!!Ge&&!Ae.has(he),Ge&&un(ae.m,Ge.p,Ge.q)}for(const[he,ae]of Je){const Ge=Q.pose(he);if(!Ge||Ae.has(ae.userData.prefab)){ae.visible=!1;continue}ae.visible=!0,un(ae,Ge.p,Ge.q)}for(const[he]of fe.plates)if(!Je.has(he)){const ae=new Ut(Ne(Te(S,fe.plates.get(he))),$.plate);ae.castShadow=!0,y.add(ae),T.adopt(ae),Je.set(he,ae),ae.userData.part=he,ae.userData.plateLocal=!0}for(const[he,ae]of Je)if(ae.userData.plateLocal){const Ge=Q.pose(he);if(!Ge){T.drop(ae),y.remove(ae),Je.delete(he);continue}const ot=Te(S,fe.plates.get(he));if(ot.tile){ae.visible=!0,un(ae,Ge.p,Ge.q);continue}const st=C.get(ot.id).q,wt=new Pn(...Ge.q).multiply(fa.set(...st));ae.visible=!0,un(ae,Ge.p,[wt.x,wt.y,wt.z,wt.w])}for(const[he,{m:ae,d:Ge}]of ct){const ot=fe.doors.get(he),st=Ge.box,wt=ot.open*((Ge.along==="z"?st.z1-st.z0:st.x1-st.x0)-.1);un(ae,[(st.x0+st.x1)/2+(Ge.along==="x"?wt:0),(st.y0+st.y1)/2,(st.z0+st.z1)/2+(Ge.along==="z"?wt:0)])}for(const[he,ae]of yt)ae.visible=!fe.windows.get(he).broken;const me=[...S.powered()].sort().join(",")+"|"+[...fe.breakers].map(([he,ae])=>he+ae).join(",");if(me!==nn){nn=me;for(const[he,ae]of Pe)ae.off=bt||!S.isOn(he);for(const[he,ae]of Be)ae.m.material=S.isOn(he)?ae.on:p.lampOff;for(const[he,ae]of Tt)!ae.note&&!ae.body&&(ae.m.material.map=S.isOn(he)?ae.texOn:ae.texOff,ae.m.material.needsUpdate=!0);for(const[he,ae]of V){const Ge=fe.breakers.get(he)?-.5:.5,ot=ae.userData.side;un(ae,ae.userData.base,ot==="W"||ot==="E"?[0,0,Math.sin(Ge/2),Math.cos(Ge/2)]:[Math.sin(Ge/2),0,0,Math.cos(Ge/2)])}}const Le=JSON.stringify([[...fe.cableBreaks||[]],(fe.cableLinks||[]).length]);Le!==ut&&(ut=Le,Zt(fe.cableBreaks||new Map,fe.cableLinks||[]));for(const[he,{m:ae,h:Ge}]of L){const ot=fe.hatchOpen.get(he)||0,st=Ge.x0+.01,wt=ot*1.75,It=(Ge.x0+Ge.x1)/2,ht=(Ge.z0+Ge.z1)/2,zt=(Ge.x1-Ge.x0)/2,Rt=[0,0,Math.sin(-wt/2),Math.cos(-wt/2)];if(un(ae,[st+Math.cos(wt)*zt,-.016-Math.sin(wt)*zt,ht],Rt),S.danger.has(he)){P.visible=ot>.05;const Mn=new Pn().setFromEuler(new Hn(-Vn,0,0));un(P,[It,-.34,ht],[Mn.x,Mn.y,Mn.z,Mn.w])}}let He=0;for(const he of n.panels){const ae=S.panels.view(he.id),Ge=C.get(he.id);Ge.m.visible=ae.plate==="on";for(let ot=0;ot<4;ot++){const st=ae.plate==="on"&&!ae.bolts[ot],wt=Dc(he,ot),[It,ht]=Ie[he.face],zt={"+y":[0,1,0],"-y":[0,-1,0],"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]}[he.face],Rt=.0075;vt.position.copy(ri(wt[0]+zt[0]*Rt,wt[1]+zt[1]*Rt,wt[2]+zt[2]*Rt,Ul)),vt.quaternion.copy(Ws(wt[2])).multiply($c.setFromEuler(new Hn(It+Vn,ht,0,"YXZ"))),vt.scale.setScalar(st?1:1e-4),vt.updateMatrix(),A.setMatrixAt(He++,vt.matrix)}}if(A.instanceMatrix.needsUpdate=!0,de.spots.some(he=>he.castShadow&&he.visible)){for(const[he,ae]of Je)ae.castShadow&&At.see(he,ae.visible?Q.pose(he):null);At.sweep(he=>Je.has(he)||he.startsWith("door:")||he.startsWith("lid:"));for(const[he]of ct){const ae=fe.doors.get(he),Ge=ae.box;At.see("door:"+he,{p:[(Ge.x0+Ge.x1)/2+ae.open*(Ge.x1-Ge.x0),0,(Ge.z0+Ge.z1)/2+ae.open*(Ge.z1-Ge.z0)],q:[0,0,0,1]})}for(const[he,{h:ae}]of L)At.see("lid:"+he,{p:[(ae.x0+ae.x1)/2,-(fe.hatchOpen.get(he)||0),(ae.z0+ae.z1)/2],q:[0,0,0,1]});Mt&&(Mt=!1,r.has("stillshadow")||de.touch(c/2,f/2))}if(T.sync(),se.length&&!bt){const he=ze(q)?se.map(ae=>[Math.hypot(ae.pos[0]-q[0],ae.pos[1]-q[1],ae.pos[2]-q[2]),ae]).sort((ae,Ge)=>ae[0]-Ge[0]).slice(0,3).map(ae=>ae[1]):[];for(const ae of se)ae.off=!he.includes(ae)}de.update(q?q[0]:c/2,q?q[2]:f/2,W)}function _t(){const S=new Map,W=(q,le)=>{le&&(S.has(q)||S.set(q,[]),S.get(q).push(le))};for(const q of n.keys){q.portal&&(W(q.id,(ct.get(q.id)||{}).m),W(q.id,ne.get(q.id)));for(const[ae,Ge]of Je)Ge.userData.prefab===q.id&&W(q.id,Ge);const le=Tt.get(q.id);le&&W(q.id,le.m);const fe=L.get(q.id);fe&&W(q.id,fe.m);const Q=yt.get(q.id);Q&&W(q.id,Q);const me=V.get(q.id);me&&W(q.id,me);const Le=C.get(q.id);Le&&W(q.id,Le.m);const He=Z.get(q.id);He&&W(q.id,He);const he=oe.get(q.id);he&&he.traverse(ae=>{ae.isMesh&&W(q.id,ae)})}return S}function it(){let S=0,W=0;return y.traverse(q=>{if(q.isMesh&&q.visible&&!q.userData.batch){W++;const le=q.geometry,fe=le.index?le.index.count/3:le.attributes.position.count/3;S+=q.isInstancedMesh?fe*q.count:fe}}),{tris:Math.round(S),meshes:W,plan:re,planN:w.count,...T.stats()}}function Ot(){t.remove(y),y.traverse(S=>{S.isMesh&&S.geometry.dispose()});for(const S of b)S.dispose();for(const S of[...de.spots,...de.points])t.remove(S),S.target&&t.remove(S.target),S.shadow&&S.shadow.map&&S.shadow.map.dispose()}function Ht(){bt=!0;for(const S of de.defs)S.off=!0;y.traverse(S=>{S.isMesh&&S.material&&(S.material.isMeshBasicMaterial||S.material.userData.unlit)&&(S.visible=!1)}),_e.traverse(S=>{S.isMesh&&S.material.userData.unlit&&(S.visible=!1)})}function kn(S){for(const W of S){Ae.add(W);for(const q of _t().get(W)||[])q.visible=!1,q.userData.gateHidden=!0}}return{group:y,staticGroup:_e,pool:de,update:Oe,keyMeshes:_t,stats:it,dispose:Ot,marks:Ls,shade:At,partMesh:Je,mats:g,darken:Ht,hide:kn,batch:T,idOnly:ye,dress:()=>v}}const Ci={cutter:'<svg viewBox="0 0 40 40"><path d="M8 26 L22 12 L28 18 L14 32 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 10 l6 -4 M30 14 l6 -2 M24 6 l2 -4" stroke="#ffb060" stroke-width="2.4" stroke-linecap="round"/></svg>',jump:'<svg viewBox="0 0 40 40"><path d="M20 30 V10 M11 18 L20 9 L29 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',crouch:'<svg viewBox="0 0 40 40"><path d="M20 9 V29 M11 21 L20 30 L29 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 34 H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',kick:'<svg viewBox="0 0 40 40"><path d="M12 8 L16 22 L28 26 L30 31 L14 31 L8 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M31 14 l4 -3 M32 19 h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 40 40"><path d="M14 11 V29 M26 11 V29" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',full:'<svg viewBox="0 0 40 40"><path d="M9 16 V9 H16 M24 9 H31 V16 M31 24 V31 H24 M16 31 H9 V24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',hand:'<svg viewBox="0 0 40 40"><path d="M12 22 V12 a2.5 2.5 0 0 1 5 0 V20 V9 a2.5 2.5 0 0 1 5 0 V20 V11 a2.5 2.5 0 0 1 5 0 V22 V16 a2.5 2.5 0 0 1 5 0 V25 c0 6 -4 10 -10 10 h-2 c-4 0 -7 -2 -9 -6 l-4 -7 a2.4 2.4 0 0 1 4 -2.5 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',use:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="20" r="3.5" fill="currentColor"/></svg>',throwI:'<svg viewBox="0 0 40 40"><path d="M9 30 Q14 12 31 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7 L32 10 L28 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',put:'<svg viewBox="0 0 40 40"><rect x="12" y="10" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 24 V31 M15 27 L20 32 L25 27 M8 35 H32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'},ib=`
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
`;function Cn(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function sd(n,e,t,i){const s=2*Math.PI*n;return`<svg class="ring" viewBox="0 0 ${2*n+i+2} ${2*n+i+2}"><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="rgba(223,230,238,.18)"/><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="${t}" stroke-dasharray="${(s*e).toFixed(1)} ${s.toFixed(1)}" stroke-linecap="round"/></svg>`}function sb(n,e,{sim:t=null}={}){if(!document.getElementById("thud-css")){const r=Cn("style");r.id="thud-css",r.textContent=ib,document.head.appendChild(r)}const i=Cn("div");if(i.id="thud",t){const[r,o,l,c]=t;for(const[a,f]of[["l",r],["r",o],["b",l],["t",c]])n.style.setProperty("--sim-"+a,f+"px")}const s={cut:Cn("div","tbn cut",Ci.cutter),jmp:Cn("div","tbn jmp",Ci.jump),cro:Cn("div","tbn cro",Ci.crouch),kck:Cn("div","tbn kck",Ci.kick),pz:Cn("div","tbn pz",Ci.pause),ghost:Cn("div","ghost"),ctx:Cn("div","ctx")};s.cut.dataset.act="cutter",s.jmp.dataset.act="jump",s.cro.dataset.act="crouch",s.kck.dataset.act="kick",s.pz.dataset.act="pause";for(const[r,o]of[["fire",s.cut],["jump",s.jmp],["crouch",s.cro],["kick",s.kck],["pause",s.pz]])o.dataset.key=r,o.classList.add("tb");return i.append(s.ghost,s.ctx,s.kck,s.cro,s.jmp,s.cut,s.pz),n.appendChild(i),{hud:i,E:s}}const wr={key:"drift.mob.v1",def:{sens:1,inv:!1,k:1,op:.9,mir:!1,txt:1},lim:{sens:[.4,2.5],k:[.85,1.3],op:[.35,1],txt:[.9,1.5]}};function rd(n){const e={...wr.def};try{const t=JSON.parse(n&&n.getItem(wr.key)||"null");if(t&&typeof t=="object")for(const i of Object.keys(e))typeof t[i]==typeof e[i]&&(e[i]=t[i])}catch{}for(const[t,[i,s]]of Object.entries(wr.lim))e[t]=Math.max(i,Math.min(s,+e[t]||wr.def[t]));return e}const Bn={radius:56,deadIn:.12,deadOut:.08,runOn:.92,runOff:.8,runHold:.25,look:1.6,accel:.6,accelV:1500,ladderCone:.6,dbl:.3},od="drift.mob.tut.v1",eo=["move","look","jump","crouch","use"];function rb(n,e,{input:t,onPause:i,onFull:s=null,haptic:r=()=>{},store:o=null,sim:l=null,mut:c=[]}={}){const a=new Set(c),{hud:f,E:h}=sb(n,e,{sim:a.has("nosafe")?null:l}),d=Cn("div","szone",'<div class="stick"></div>'),p=Cn("div","stk","<i></i>"),u=p.firstChild;h.ghost.remove(),f.prepend(d),f.appendChild(p);const _=Cn("div","",sd(43,0,"#ffb060",4)).firstChild;_.setAttribute("class","hr"),h.cut.appendChild(_);const g=_.lastChild,m=2*Math.PI*43,M=Cn("span","tag");M.hidden=!0,h.cro.appendChild(M);const R=Cn("div","hpb","<i></i>");f.appendChild(R);const v=Cn("div","tbn fsb off",Ci.full);v.dataset.act="full",v.dataset.key="full",v.classList.add("tb"),f.appendChild(v);const y=Ae=>{Ae.stopPropagation(),Ae.cancelable&&Ae.preventDefault(),!v.classList.contains("off")&&s&&s()};v.addEventListener("pointerdown",Ae=>{Ae.stopPropagation(),t.setDevice("touch"),Ae.cancelable&&Ae.preventDefault()}),v.addEventListener("pointerup",y),v.addEventListener("click",y);let T=rd(o);const b=()=>{a.has("noset")||(f.style.setProperty("--k",a.has("smallbtn")?.5:T.k),f.style.setProperty("--op",T.op),n.style.setProperty("--txt",T.txt),f.classList.toggle("mir",!!T.mir),n.classList.toggle("mir",!!T.mir))};b();const E={act:"",text:"",hold:!1,ring:0,held:!1,ladder:!1,heat:0,over:!1,kickCd:0,slow:1,hp:1},k=new Map,I={downs:0,cancels:0,roles:{}};let D=!1,z=!1,X=-1,N=-1,H=!1,te=[0,0];const j=()=>performance.now()/1e3,_e=(Ae,Ve)=>{try{Ae.setPointerCapture(Ve)}catch{}};function oe(Ae){let Ve=(Ae.x-Ae.ox)/Bn.radius,lt=(Ae.y-Ae.oy)/Bn.radius,ct=Math.hypot(Ve,lt);ct>1&&(Ve/=ct,lt/=ct,ct=1),u.style.transform=`translate(${(Ve*Bn.radius).toFixed(1)}px, ${(lt*Bn.radius).toFixed(1)}px)`,!H&&ct>Bn.deadIn?H=!0:H&&ct<Bn.deadOut&&(H=!1),a.has("nodead")&&(H=ct>0);const ne=H?Math.min(1,(ct-Bn.deadOut)/(1-Bn.deadOut))/Math.max(ct,1e-6):0;let Lt=Ve*ne*ct,pt=-lt*ne*ct;E.ladder&&Math.abs(Lt)<Bn.ladderCone&&!a.has("noladdersnap")&&(Lt=0),te=[Lt,pt];const yt=j();ct>=Bn.runOn?N<0&&(N=yt):ct<Bn.runOff&&(N=-1);const Ke=N>=0&&yt-N>=Bn.runHold&&!a.has("norun");p.classList.toggle("run",Ke),t.stick(Lt,pt,Ke)}function ye(){H=!1,N=-1,te=[0,0],t.stick(0,0,!1),p.classList.remove("on","run"),u.style.transform=""}function de(Ae,Ve,lt){const ct=j(),ne=Math.max(.001,ct-Ae.t),Lt=Ve-Ae.x,pt=lt-Ae.y,yt=Math.hypot(Lt,pt)/ne,Ke=1+Bn.accel*Math.min(1,yt/Bn.accelV),Tt=Bn.look*T.sens*Ke*(a.has("noslow")?1:E.slow);t.look(Lt*Tt,(T.inv?-pt:pt)*Tt),Fe+=Math.abs(Lt)+Math.abs(pt),Ae.t=ct}function Pe(Ae,Ve,lt){if(Ae.pointerType==="mouse"||a.has("onefinger")&&k.size)return;t.setDevice("touch"),I.downs++,I.roles[Ve]=(I.roles[Ve]||0)+1;const ct={role:Ve,el:lt,x:Ae.clientX,y:Ae.clientY,t:j(),ox:Ae.clientX,oy:Ae.clientY};if(k.set(Ae.pointerId,ct),lt&&_e(lt,Ae.pointerId),Ve==="stick"){const ne=innerWidth,Lt=innerHeight,pt=64;ct.ox=Math.max(pt+20,Math.min(ne-pt-20,Ae.clientX)),ct.oy=Math.max(pt+20,Math.min(Lt-pt-20,Ae.clientY)),p.style.left=ct.ox+"px",p.style.top=ct.oy+"px",p.classList.add("on"),oe(ct)}if(Ve==="cutter"&&(t.hold("cutter",!0),h.cut.classList.add("on")),Ve==="jump"&&(t.press("jump"),ze(h.jmp)),Ve==="kick"&&(t.press("kick"),ze(h.kck),r("kick")),Ve==="crouch"){const ne=j();z?(z=!1,D=!1):D&&X>=0&&ne-X<Bn.dbl&&!a.has("nocrawl")?z=!0:D=!D,X=ne,t.hold("crouch",D),t.hold("crawl",z),Be()}Ve==="pause"&&i&&i(),Ve==="use"&&(Qe.used=!0,E.hold?t.hold("interactHold",!0):t.press("interact"),lt.classList.add("on")),(Ve==="grab"||Ve==="put")&&(t.press("grab"),Ve==="put"&&r("throw")),Ve==="throw"&&(t.press("throw"),t.hold("throwHold",!0),r("throw")),Ve==="off"&&t.press("jump"),Ae.preventDefault()}function Ue(Ae){const Ve=k.get(Ae.pointerId);if(Ve){if(Ve.role==="stick"){Ve.x=Ae.clientX,Ve.y=Ae.clientY,oe(Ve);return}(Ve.role==="look"||Ve.role==="cutter")&&(de(Ve,Ae.clientX,Ae.clientY),Ve.x=Ae.clientX,Ve.y=Ae.clientY)}}function se(Ae){const Ve=k.get(Ae.pointerId);Ve&&(Ae.type==="pointercancel"&&I.cancels++,k.delete(Ae.pointerId),Ve.role==="stick"&&ye(),Ve.role==="cutter"&&(t.hold("cutter",!1),h.cut.classList.remove("on")),Ve.role==="use"&&(t.hold("interactHold",!1),Ve.el&&Ve.el.classList.remove("on")),Ve.role==="throw"&&t.hold("throwHold",!1))}function ze(Ae){Ae.classList.add("on"),setTimeout(()=>Ae.classList.remove("on"),140)}function Be(){M.hidden=!(D||z),M.textContent=e(z?"mob.tag.crawl":"mob.tag.crouch"),h.cro.classList.toggle("on",D||z)}d.addEventListener("pointerdown",Ae=>Pe(Ae,"stick",d));for(const[Ae,Ve]of[[h.cut,"cutter"],[h.jmp,"jump"],[h.cro,"crouch"],[h.kck,"kick"],[h.pz,"pause"]])Ae.addEventListener("pointerdown",lt=>{lt.stopPropagation(),Pe(lt,Ve,Ae)});addEventListener("pointerdown",Ae=>{Ae.pointerType!=="touch"||k.has(Ae.pointerId)||(t.setDevice("touch"),!(Ae.target.closest&&Ae.target.closest("#thud .szone, #thud .tbn, #thud .pill, #thud .tut, .panel, .mscr, button, a, input"))&&(!n.classList.contains("mob")||n.classList.contains("paused")||Pe(Ae,"look",null)))},!0),addEventListener("pointermove",Ue,!0),addEventListener("pointerup",se,!0),a.has("nocancel")||addEventListener("pointercancel",se,!0);const Ye=()=>{if(!a.has("noreset"))for(const[Ae]of[...k])se({pointerId:Ae,type:"pointercancel"})};for(const Ae of["dblclick","contextmenu"])f.addEventListener(Ae,Ve=>Ve.preventDefault());let We="";function Ze(Ae,Ve,lt,ct,ne,Lt){const pt=Cn("div","pill tb "+Ae,`<span class="ic">${Ve}${Lt?sd(18,0,"#84cbcd",3.5):""}</span><span>${lt}${ct?`<span class="pv">${ct}</span>`:""}</span>`);return pt.dataset.key=ne==="use"?"e":ne,pt.dataset.act=ne,pt.addEventListener("pointerdown",yt=>{yt.stopPropagation(),Pe(yt,ne,pt)}),pt}function mt(){const Ae=[E.act,E.text,E.hold,E.held,E.ladder].join("|");if(Ae!==We){We=Ae;for(const[Ve,lt]of[...k])(lt.role==="use"||lt.role==="grab"||lt.role==="throw"||lt.role==="put"||lt.role==="off")&&se({pointerId:Ve,type:"pointerup"});h.ctx.textContent="",!a.has("noctx")&&(E.act==="e"&&E.text&&h.ctx.appendChild(Ze(E.hold?"hold":"",Ci.use,E.text,E.hold?e("mob.btn.hold"):"","use",E.hold)),E.held?(h.ctx.appendChild(Ze("",Ci.throwI,e("mob.btn.throw"),"","throw")),h.ctx.appendChild(Ze("alt",Ci.put,e("mob.btn.put"),"","put"))):E.act==="grip"&&h.ctx.appendChild(Ze("alt",Ci.hand,e("mob.btn.grab"),E.text,"grab")),E.ladder&&h.ctx.appendChild(Ze("alt",Ci.jump,e("mob.btn.off"),"","off")))}}const Qe={i:-1,done:!1,log:[]};try{Qe.done=!!(o&&o.getItem(od))}catch{Qe.done=!1}let gt=null,xt=0,Fe=0,qe=0;function et(){if(gt&&gt.remove(),Qe.i>=eo.length){Qe.done=!0,gt=null;try{o&&o.setItem(od,"1")}catch{}return}gt=Cn("div","tut",`<p>${e("mob.tut."+eo[Qe.i])}</p>`),gt.dataset.step=eo[Qe.i];const Ae=Cn("button","",e("mob.tut.skip"));Ae.type="button",Ae.addEventListener("pointerdown",Ve=>{Ve.stopPropagation(),Qe.log.push("skip"),Qe.i=eo.length,et()}),gt.appendChild(Ae),f.appendChild(gt),xt=Fe=qe=0}function nt(Ae){if(Qe.done||a.has("notut"))return;if(Qe.i<0){Qe.i=0,et();return}const Ve=eo[Qe.i];let lt=!1;qe+=Ae,Ve==="move"&&(Math.hypot(te[0],te[1])>.3&&(xt+=Ae),lt=xt>1),Ve==="look"&&(lt=Fe>120),Ve==="jump"&&(lt=!!Qe.jumped),Ve==="crouch"&&(lt=!!Qe.crouched),Ve==="use"&&(lt=!!Qe.used||qe>25),lt&&(Qe.log.push(Ve),Qe.i++,et())}d.addEventListener("pointerdown",()=>{},!0),h.jmp.addEventListener("pointerdown",()=>{Qe.jumped=!0}),h.cro.addEventListener("pointerdown",()=>{Qe.crouched=!0});let Je=j();return{hud:f,E:h,zone:d,update(Ae){Object.assign(E,Ae);const Ve=j(),lt=Math.min(.5,Ve-Je);if(Je=Ve,mt(),E.act==="e"&&E.hold){const ct=h.ctx.querySelector(".pill.hold .ring circle:last-child");if(ct){const ne=2*Math.PI*18;ct.setAttribute("stroke-dasharray",`${(ne*Math.max(0,Math.min(1,E.ring))).toFixed(1)} ${ne.toFixed(1)}`)}}g.setAttribute("stroke-dasharray",`${(m*Math.max(0,Math.min(1,E.heat))).toFixed(1)} ${m.toFixed(1)}`),g.setAttribute("stroke",E.over?"#ff5a3a":"#ffb060"),h.cut.classList.toggle("over",!!E.over),h.cut.classList.toggle("hint",E.act==="cut"),h.kck.classList.toggle("cd",E.kickCd>0),R.firstChild.style.width=(Math.max(0,Math.min(1,E.hp))*100).toFixed(0)+"%";for(const ct of k.values())ct.role==="stick"&&oe(ct);E.used&&(Qe.used=!0),n.classList.contains("mob")&&!n.classList.contains("paused")&&nt(lt),f.dataset.ctx=h.ctx.children.length?[...h.ctx.children].map(ct=>ct.dataset.act).join(","):"",f.dataset.touches=String(k.size),f.dataset.crouch=z?"crawl":D?"1":"0"},settings:()=>({...T}),set(Ae,Ve){Ae==="reset"?T={...wr.def}:T={...T,[Ae]:Ve},T=rd({getItem:()=>JSON.stringify(T)}),b();try{o&&o.setItem(wr.key,JSON.stringify(T))}catch{}},releaseAll:Ye,setFull(Ae){const Ve=a.has("fsbtnalways")?!1:!Ae||a.has("nofsbtn");v.classList.toggle("off",Ve),n.style.setProperty("--fsw",Ve?"0px":"60px"),f.dataset.full=Ve?"":"1"},crouchState:()=>({crouch:D,crawl:z}),clearCrouch(){D=z=!1,t.hold("crouch",!1),t.hold("crawl",!1),Be()},tut:Qe,stats:()=>({...I,touches:k.size,roles:[...k.values()].map(Ae=>Ae.role),stick:te.slice()})}}const ob={"mob.mock.zone.move":"стик: где лёг палец","mob.mock.zone.look":"обзор: веди пальцем","mob.mock.verb.use":"Открыть","mob.mock.verb.use.sub":"торговый терминал","mob.mock.verb.wheel":"Крутить","mob.mock.verb.wheel.sub":"держи палец","mob.mock.crouch.tag":"вкл","mob.btn.grab":"Схватить","mob.btn.throw":"Бросить","mob.btn.put":"Положить","mob.btn.use":"Взаимодействовать","mob.btn.off":"Слезть","mob.btn.hold":"держи","mob.tag.crouch":"вкл","mob.tag.crawl":"ползу","mob.start.title":"Нажми, чтобы начать","mob.start.sub":"Касание включит звук и полный экран","mob.resume":"Нажми, чтобы продолжить","mob.rotate.title":"Поверни устройство","mob.rotate.sub":"ДРЕЙФ играется в альбомной ориентации","mob.a2hs":"Полный экран в Safari: «Поделиться», потом «На экран Домой», и открывай игру оттуда","mob.a2hs.close":"Понятно","mob.inapp":"Для полного экрана откройте игру кнопкой ▶️ в боте или в Safari","mob.tut.move":"Стик слева: положи палец и веди, чтобы идти. До упора - бег","mob.tut.look":"Правая половина экрана: веди пальцем, чтобы оглядеться","mob.tut.jump":"Кнопка со стрелкой вверх: прыжок","mob.tut.crouch":"Кнопка со стрелкой вниз: присесть. Двойное касание: ползти","mob.tut.use":"Когда рядом что-то можно сделать, над кнопками появится кнопка с действием","mob.tut.skip":"Пропустить","tab.controls":"Управление","mob.set.title":"Управление","mob.set.sens":"Чувствительность обзора","mob.set.inv":"Инверсия по вертикали","mob.set.size":"Размер кнопок","mob.set.alpha":"Прозрачность кнопок","mob.set.mirror":"Кнопки слева, стик справа","mob.set.text":"Размер текста","mob.set.on":"вкл","mob.set.off":"выкл","mob.set.reset":"Сбросить управление","mob.lost.title":"Картинка остановилась","mob.lost.sub":"Видеокарта сбросила игру. Прогресс сохранён на входе в последнюю комнату","mob.lost.restart":"Перезапустить","mob.lost.wait":"Восстанавливаю картинку…"},ab={"mob.mock.zone.move":"stick: wherever your thumb lands","mob.mock.zone.look":"look: drag","mob.mock.verb.use":"Open","mob.mock.verb.use.sub":"trade terminal","mob.mock.verb.wheel":"Turn","mob.mock.verb.wheel.sub":"keep holding","mob.mock.crouch.tag":"on","mob.btn.grab":"Grab","mob.btn.throw":"Throw","mob.btn.put":"Put down","mob.btn.use":"Interact","mob.btn.off":"Let go","mob.btn.hold":"hold","mob.tag.crouch":"on","mob.tag.crawl":"crawl","mob.start.title":"Tap to start","mob.start.sub":"This tap turns on sound and full screen","mob.resume":"Tap to continue","mob.rotate.title":"Rotate your device","mob.rotate.sub":"DRIFT is played in landscape","mob.a2hs":"Full screen in Safari: tap Share, then Add to Home Screen, and open the game from there","mob.a2hs.close":"Got it","mob.inapp":"For full screen, open the game with the ▶️ button in the bot or in Safari","mob.tut.move":"Stick on the left: put your thumb down and slide to walk. All the way: run","mob.tut.look":"Right half of the screen: drag to look around","mob.tut.jump":"Button pointing up: jump","mob.tut.crouch":"Button pointing down: crouch. Double tap: crawl","mob.tut.use":"When there is something to do nearby, a button with the action appears above the others","mob.tut.skip":"Skip","tab.controls":"Controls","mob.set.title":"Controls","mob.set.sens":"Look sensitivity","mob.set.inv":"Invert vertical look","mob.set.size":"Button size","mob.set.alpha":"Button opacity","mob.set.mirror":"Buttons left, stick right","mob.set.text":"Text size","mob.set.on":"on","mob.set.off":"off","mob.set.reset":"Reset controls","mob.lost.title":"The picture stopped","mob.lost.sub":"The graphics card reset the game. Progress is saved at the entrance to the last room","mob.lost.restart":"Restart","mob.lost.wait":"Restoring the picture…"},ad={ru:{grip:"Захват",cut:"Резак",weld:"Сварка",toWeld:"Режим: рез",toCut:"Режим: сварка",snap:"отпусти: встанет на место среза",refuse:{мелко:"слишком мелко","много кусков":"много обрезков - убери лишние на пол или в люк","в руках":"сначала положи",контур:"контур сам себя пересекает",объёмная:"вырез - только в плоской детали",сложно:"слишком сложный рез: веди линию проще",сбой:"рез не вышел, деталь цела"},short:"мало - доведи линию до края детали",cablev:{join:"кабель - сварить концы",link:"кабель - сварить с кабелем «{with}»",цел:"кабель цел","не здесь":"разрыв не здесь"},cutv:{снять:"снять",резать:"резать",прихватить:"прихватить",сорвать:"болты сняты: сорви захватом ({F})",перерезать:"перерезать",разбить:"разбить",взорвётся:"нагреть, взорвётся",нет:"не режется",болты:"болтов осталось {n}, они светятся"},shell:"не режется",weldv:"варить",seamHere:"стык: {R} - сварка",keyR:"R",keyF:"F",touchR:"«Режим»",touchF:"«Схватить»",world:"неподвижное",tooFar:"далеко",lead:"веди резаком: линия будущего реза",release:"отпусти - разрежет по линии",poly:"отпусти - разрежет по ломаной",hole:"отпусти - вырежет отверстие",weldno:{упирается:"не варится: упирается в {B}","нет касания":"не варится: нет касания","далеко от стыка":"не варится: далеко от стыка","не тот режим":"не тот режим: {R} - рез","не варится":"это не варится",окно:"к окну не варится",дверь:"к двери не варится",люк:"к люку не варится",прижми:"прижми деталь к стене или к другой детали",сварено:"сварено",держится:"уже держится",далеко:"не варится: далеко"},holds:"держится на {k} ({n})",heavy:"тяжело: потащишь волоком",dragging:"тяжело: тащишь волоком",strain:"шов трещит: {k} %",broke:"Шов порвался",fell:"Падение с {h} м: -{d}",died:"Разбилась. Начать сначала.",exit:"Выход. Отсек пройден.",done:"Отсек пройден",doneT:"Время {t} · путь: {p}",again:"Ещё раз",route:{weld:"сварка вверх",duct:"воздуховод",power:"питание",link:"перемычка",other:"свой"},ride:"На своей ноше не стоят: отпущена",turn:"Повернуть",hint:"WASD ход · мышь взгляд · F инструмент · R рез или сварка, с ношей - повернуть · ЛКМ действие · Q бросок · E взаимодействие · любая панель снимается с четырёх болтов",dead:"нет питания",close:"E или касание: закрыть",dying:"Люк открылся. Начать сначала.",touch:"слева ход, справа взгляд, Резак - срезать болты панелей, бросок на люк - проверить его",v:{open:"Открыть",shut:"Закрыть",breaker:"Рубильник",read:"Читать",wheel:"Крутить штурвал",lift:"Платформа"}},en:{grip:"Grab",cut:"Cutter",weld:"Welder",toWeld:"Mode: cut",toCut:"Mode: weld",snap:"release: it fits back on the cut",refuse:{мелко:"too small to cut","много кусков":"too many offcuts - clear some to the floor or the hatch","в руках":"put it down first",контур:"the outline crosses itself",объёмная:"holes only in flat parts",сложно:"too complex a cut: draw a simpler line",сбой:"the cut failed, the part is intact"},short:"too short - take the line to the edge of the part",cablev:{join:"cable - weld the ends",link:"cable - weld to «{with}»",цел:"the cable is whole","не здесь":"the break is not here"},cutv:{снять:"remove",резать:"cut",прихватить:"tack",сорвать:"bolts are off: pull it with the grip ({F})",перерезать:"sever",разбить:"break",взорвётся:"heat it, it will blow",нет:"cannot be cut",болты:"bolts left {n}, they glow"},shell:"cannot be cut",weldv:"weld",seamHere:"seam: {R} to weld",keyR:"R",keyF:"F",touchR:'"Mode"',touchF:'"Grab"',world:"fixed structure",tooFar:"too far",lead:"move the cutter: the line of the cut",release:"release to cut along the line",poly:"release to cut along the path",hole:"release to cut the hole out",weldno:{упирается:"no weld: it sits inside {B}","нет касания":"no weld: not touching","далеко от стыка":"no weld: far from the seam","не тот режим":"wrong mode: {R} to cut","не варится":"cannot be welded",окно:"no weld to a window",дверь:"no weld to a door",люк:"no weld to a hatch",прижми:"press the part against a wall or another part",сварено:"welded",держится:"already held",далеко:"no weld: too far"},holds:"held by {k} ({n})",heavy:"heavy: you will drag it",dragging:"heavy: dragging",strain:"the seam is cracking: {k}%",broke:"The seam tore",fell:"Fell {h} m: -{d}",died:"The fall was fatal. Starting over.",exit:"Exit. The compartment is cleared.",done:"Compartment cleared",doneT:"Time {t} · route: {p}",again:"Again",route:{weld:"welded steps",duct:"air duct",power:"power",link:"jumper cable",other:"your own"},ride:"You cannot stand on what you carry: dropped",turn:"Rotate",hint:"WASD move · mouse look · F tool · R cut or weld, rotate when carrying · LMB act · Q throw · E use · panels come off after four bolts",dead:"no power",close:"E or tap to close",dying:"The hatch opened. Starting over.",touch:"left side moves, right side looks, Cutter cuts panel bolts, throw something on a hatch to test it",v:{open:"Open",shut:"Close",breaker:"Breaker",read:"Read",wheel:"Turn the wheel",lift:"Lift"}}},ld="drift.room.hint.v1",cd="drift.mob.tut.v1";function lb(n,e,{fps:t=!1,input:i,coarse:s=!1,sim:r=null}={}){const o=ad[e]||ad.ru,l=n.createElement("div");l.id="rhud",l.innerHTML=`<div id="rx"></div><div id="rtgt"></div><div id="rbar"><i></i></div><div id="rhp"><i></i></div><div id="rtool"></div><div id="rhelp">${o.hint}</div>
    <div id="rnote" class="panel" hidden><div id="rnotet"></div><div id="rnotec">${o.close}</div></div><div id="rflash"></div><div id="rmsg" hidden></div><div id="rdone" hidden><b id="rdonet"></b><div id="rdones"></div><button id="rdoneb" type="button">${o.again}</button></div>
    <div id="rhint" hidden></div><button id="rmode" type="button">${o.toWeld}</button><button id="rturn" type="button">${o.turn}</button><pre id="rfps" ${t?"":"hidden"}></pre>`,n.body.appendChild(l);const c=v=>l.querySelector("#"+v),a=n.createElement("style");a.textContent=`#rhud{position:fixed;inset:0;pointer-events:none;font:13px/1.35 system-ui,sans-serif;color:#cfe2ff;z-index:5}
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
  #rdone{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);min-width:min(320px,86vw);max-width:86vw;padding:18px 22px;text-align:center;background:rgba(6,10,15,.9);border:1px solid #ffb060;border-radius:8px;color:#f1e6d6;pointer-events:auto}
  #rdonet{display:block;font:600 22px/1.2 system-ui,sans-serif;color:#ffb060}#rdones{margin-top:8px;font-size:15px}
  #rdoneb{margin-top:14px;min-height:44px;padding:0 18px;border-radius:22px;border:1.5px solid #ffb060;background:transparent;color:#ffd8a8;font:600 15px system-ui,sans-serif;cursor:pointer}
  #rfps[hidden],#rnote[hidden],#rmsg[hidden],#rhint[hidden],#rdone[hidden]{display:none}
  #rturn{display:none}#rhud.mob.carry #rturn{display:block;position:absolute;left:50%;bottom:calc(max(12px,env(safe-area-inset-bottom,0px)) + 58px);transform:translateX(-50%);min-height:48px;padding:0 16px;border-radius:24px;border:1.5px solid rgba(223,230,238,.5);background:rgba(6,10,15,.62);color:#e9f4f4;font:600 14px system-ui,sans-serif;pointer-events:auto;touch-action:none}
  #rmode{display:none}#rhud.mob #rmode{display:block;position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom,0px));transform:translateX(-50%);min-height:48px;padding:0 16px;border-radius:24px;border:1.5px solid rgba(223,230,238,.5);background:rgba(6,10,15,.62);color:#e9f4f4;font:600 14px system-ui,sans-serif;pointer-events:auto;touch-action:none}
  #rhud.mob #rmode.weld{border-color:#ffb060}
  #rhud.mob #rhelp,#rhud.mob #rtool{display:none}
  #ui{position:fixed;inset:0;pointer-events:none;z-index:6;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  #ui #thud .kck,#ui #thud .pz,#ui #thud .hpb{display:none}#ui #thud .fsb{right:var(--R)}
  html,body,canvas{touch-action:none;overscroll-behavior:none}`,n.head.appendChild(a);const f=n.createElement("div");f.id="ui",n.body.appendChild(f);const h=e==="en"?ab:ob,d=(()=>{try{return localStorage}catch{return null}})(),p={getItem:v=>v===cd?"1":d?d.getItem(v):null,setItem:(v,y)=>{v!==cd&&d&&d.setItem(v,y)}},u=n.documentElement,_=()=>!!(u.requestFullscreen&&n.fullscreenEnabled&&!n.fullscreenElement),g=rb(f,v=>h[v]??v,{input:i,onPause:()=>{},onFull:()=>{const v=u.requestFullscreen&&u.requestFullscreen();v&&v.catch&&v.catch(()=>{})},store:p,sim:r});g.setFull(_()),n.addEventListener("fullscreenchange",()=>g.setFull(_()));const m=v=>{const y=v==="touch";f.classList.toggle("mob",y),l.classList.toggle("mob",y),n.documentElement.dataset.roomInput=v};if(m(i.device),i.onDevice(m),s){let v=!1;try{v=!!(d&&d.getItem(ld))}catch{}if(!v){const y=c("rhint");y.textContent=o.touch,y.hidden=!1,setTimeout(()=>{y.hidden=!0},14e3);try{d&&d.setItem(ld,"1")}catch{}}}let M=!1;const R={root:l,ui:f,touch:g,tool(v,y){c("rtool").textContent=v==="cut"?y==="weld"?o.weld:o.cut:o.grip,c("rmode").textContent=y==="weld"?o.toCut:o.toWeld,c("rmode").classList.toggle("weld",y==="weld")},onMode(v){c("rmode").addEventListener("click",v)},target(v,y,T,b){c("rtgt").classList.toggle("no",!!b);const E=v?v+(T?" · "+o.dead:y&&i.device!=="touch"?" · E: "+y.toLowerCase():""):"";c("rtgt").textContent!==E&&(c("rtgt").textContent=E)},bar(v){const y=c("rbar");y.style.display=v>0&&v<1?"block":"none",y.firstChild.style.width=Math.round(v*100)+"%"},note(v){M=!!v,c("rnote").hidden=!v,c("rnotet").textContent=v||""},get noteOpen(){return M},hp(v){c("rhp").style.display=v<99.5?"block":"none",c("rhp").firstChild.style.width=Math.max(0,v)+"%"},carry(v){R.carrying!==v&&(R.carrying=v,l.classList.toggle("carry",v))},onTurn(v){c("rturn").addEventListener("click",v)},flash(v){c("rflash").style.opacity=String(Math.min(.85,v))},msg(v){const y=c("rmsg");y.hidden=!v,y.textContent=v||""},done(v,y){const T=Math.floor(v/60),b=Math.floor(v%60);c("rdonet").textContent=o.done,c("rdones").textContent=o.doneT.replace("{t}",T+":"+String(b).padStart(2,"0")).replace("{p}",o.route[y]||o.route.other),c("rdone").hidden=!1},fps(v){c("rfps").textContent=v},L:o};return c("rnote").addEventListener("click",()=>R.note("")),c("rdoneb").addEventListener("click",()=>location.reload()),R}const ud={ru:{flight:"пролёт трапа",gallery:"пол галереи",rail:"перила галереи",stairstub:"остаток трапа",coldbox:"холодильная камера",grille:"решётка воздуховода",outerwall:"внешний лист",ductlamp:"аварийный огонь",lift:"грузовая платформа",button:"кнопка платформы",wheel:"штурвал гермодвери",hermetic:"гермодверь",duct:"воздуховод",ductwall:"стенка воздуховода",outersheet:"внешний лист",wall:"обшивка",floor:"пол",ceil:"потолок",stub:"обшивка тамбура",door:"дверь",glass:"окно",breaker:"щиток",screen:"табло",note:"записка",cabinet:"каркас шкафа",shelf:"стеллаж",pipe:"труба",crate:"ящик",crateL:"большой ящик",tank:"баллон",top:"столешница",leg:"ножка стола",rod:"обрезок ножки",monitor:"табло",shard:"осколок",pad:"утеплитель",tube:"труба",tray:"кабельный лоток",jbox:"распредкоробка",truss:"несущий каркас",gate:"рама шлюза",tileW:"панель стены",tileF:"панель пола",tileC:"панель потолка",hull:"внешняя обшивка",hullBolt:"болт внешней обшивки",leaf:"дверца шкафа",side:"стенка шкафа",pallet:"поддон",plate:"снятая панель",plank:"полка",sheet:"лист обшивки",scrap:"обломок",piece:"{s}, кусок",frame:"{s}, каркас",hatch:"люк {n}",bolt:"болт панели",panel:"панель",vent:"вентрешётка",ventBolt:"винт решётки",cable:"кабель"},en:{flight:"stair flight",gallery:"gallery deck",rail:"gallery rail",stairstub:"stair remains",coldbox:"cold chamber",grille:"duct grille",outerwall:"outer skin",ductlamp:"emergency light",lift:"cargo lift",button:"lift button",wheel:"blast door wheel",hermetic:"blast door",duct:"air duct",ductwall:"duct wall",outersheet:"outer skin",wall:"plating",floor:"floor",ceil:"ceiling",stub:"passage plating",door:"door",glass:"window",breaker:"breaker",screen:"screen",note:"note",cabinet:"cabinet frame",shelf:"rack",pipe:"pipe",crate:"crate",crateL:"large crate",tank:"gas tank",top:"table top",leg:"table leg",rod:"rod offcut",monitor:"screen",shard:"shard",pad:"insulation",tube:"pipe",tray:"cable tray",jbox:"junction box",truss:"load-bearing frame",gate:"gate frame",tileW:"wall panel",tileF:"floor panel",tileC:"ceiling panel",hull:"outer plating",hullBolt:"outer plating bolt",leaf:"cabinet door",side:"cabinet wall",pallet:"pallet",plate:"loose panel",plank:"shelf",sheet:"plating sheet",scrap:"scrap",piece:"{s}, piece",frame:"{s}, frame",hatch:"hatch {n}",bolt:"panel bolt",panel:"panel",vent:"vent grille",ventBolt:"grille screw",cable:"cable"}},da={ru:{hinge:"петля",rivet:"заклёпка",weld:"крепление",dowel:"крепление",seam:"шов",rail:"рельс",clip:"хомут",mount:"болт кронштейна",many:{hinge:"петлях",rivet:"заклёпках",weld:"креплениях",dowel:"креплениях",seam:"шве",rail:"рельсе",clip:"хомутах",mount:"болтах кронштейна"}},en:{hinge:"hinge",rivet:"rivet",weld:"fastening",dowel:"fastening",seam:"seam",rail:"rail",clip:"clip",mount:"bracket bolt",many:{hinge:"hinges",rivet:"rivets",weld:"fastenings",dowel:"fastenings",seam:"the seam",rail:"the rail",clip:"clips",mount:"bracket bolts"}}};function cb(n,e,t,i,s){if(!i)return"";const r=ud[t]||ud.ru,o=l=>{const c=((e.texts||{})[t]||{})["name."+l];return typeof c=="string"?c:""};if(i.kind==="hatch")return o(i.id)||r.hatch.replace("{n}",String(i.number));if((i.kind==="bolt"||i.kind==="plate")&&/^t[wesnfc]\d/.test(i.id)){const l=i.id.endsWith(".hull"),c=i.id[1];return i.kind==="bolt"?l?r.hullBolt:r.bolt:l?r.hull:c==="f"?r.tileF:c==="c"?r.tileC:r.tileW}if(i.kind==="bolt"||i.kind==="plate"){const l=n.panels.find(a=>a.id===i.id),c=l&&l.panel==="vent";return i.kind==="bolt"?c?r.ventBolt:r.bolt:o(i.id)||(c?r.vent:r.panel)}if(i.kind==="cable")return o(i.id)||r.cable;if(i.kind==="note")return o(i.id)||r.note;if(i.kind==="part"){const l=String(i.id).split("#")[0],c=s&&s.get(i.id)==="door"?n.parts.find(f=>f.id===l):null,a=o(l)||c&&o(c.prefab)||r[s&&s.get(i.id)]||"";return a&&l!==i.id?r.piece.replace("{s}",a):a}return i.kind==="static"&&i.box&&i.box.kind==="cabinet"?o(i.id)?r.frame.replace("{s}",o(i.id)):r.cabinet:i.kind==="static"&&i.box&&i.box.kind==="door"&&n.doors.some(l=>l.id===i.box.door&&l.kind==="hermetic")?o(i.id)||r.hermetic:i.kind==="static"&&(o(i.id)||r[i.box?i.box.kind:""])||""}const ub=["ring.sec07.coldstore"],kh=["panel_off","bolt_cut","joint_cut","split","part_free","cable_cut","cable_weld","weld","plate_welded","panel_weld","panel_seat","door_welded","grab","drop","turn","lift_go","lift_blocked","lift_dead","door_wheel","door_open","door_dead","hull_off","sealed","death","hatch_open","breaker","explode","window_broken","cut_refused","note_take","read"],_r={stall:180,stalls:4,seq:48,lift:1.5,duct:4,up:.25},fb=new Set(["bolt_cut","joint_cut","split","cable_cut"]),db=new Set(["weld","cable_weld","plate_welded","panel_weld","door_welded"]),hb=new Set(kh.filter(n=>!["grab","drop","turn","read","note_take","cut_refused","door_dead","lift_dead","lift_blocked"].includes(n)));function pb({C:n,S:e,lifts:t=null,mut:i=new Set}){const s=!!(n&&n.climb&&Array.isArray(n.climb.paths)),r=s&&ub.includes(n.id),o=s&&n.portals.find(Ue=>Ue.id===n.climb.exit),l=s&&n.statics.find(Ue=>Ue.kind==="gallery"),c=s?l?l.y1:o&&o.y0||0:0,a=s&&n.voids||[];let f=0,h=0,d=!1,p=-99,u=-99,_=!1,g="",m=0,M=0,R=0,v=0,y=0,T=0,b=0,E=null,k=!1;const I=[],D=[],z=new Uint32Array(201),X=(Ue,se)=>se.x>Ue.x0&&se.x<Ue.x1&&se.z>Ue.z0&&se.z<Ue.z1&&se.y+.3>Ue.y0&&se.y<Ue.y1,N=Ue=>{if(!t)return!1;for(const se of t.values()){const ze=se.pt.p,Be=se.pt.h;if(Ue.x>ze[0]-Be[0]-.1&&Ue.x<ze[0]+Be[0]+.1&&Ue.z>ze[2]-Be[2]-.1&&Ue.z<ze[2]+Be[2]+.1&&Math.abs(Ue.y-(se.y+Be[1]))<.2)return!0}return!1},H=()=>i.has("telpath")?"other":f-p<_r.lift?d?"link":"power":f-u<_r.duct?"duct":m>0?"weld":"other";function te(Ue){const se=Ue.kind;if(fb.has(se)&&M++,db.has(se)&&m++,se==="hull_off"&&R++,se==="sealed"&&v++,se==="death"&&y++,se==="cable_weld"&&Ue.how==="link"&&(d=!0),hb.has(se)&&j(),!kh.includes(se))return;const ze=D[D.length-1];ze&&ze[0]===se?ze[1]++:(D.push([se,1]),D.length>_r.seq&&D.shift())}function j(){b=f,E=null}function _e(Ue,se,ze){if(!s||k)return;f+=Ue,ze>0&&z[Math.min(200,Math.round(ze))]++;const Be=e.evN||0;if(Be>h){const We=e.events.slice(-Math.min(Be-h,e.events.length));h=Be;for(const Ze of We)te(Ze)}if(!se)return;N(se)&&(p=f),a.some(We=>X(We,se))&&(u=f);const Ye=se.y>c-_r.up;if(Ye&&!_&&(g=H()),_=Ye,se.y>T+.3&&(T=se.y,j()),f-b>=_r.stall&&(!E&&I.length<_r.stalls&&(E=[Math.round(se.x*10),Math.round(se.y*10),Math.round(se.z*10),0],I.push(E)),E&&(E[3]=Math.min(86400,Math.round(f-b)))),e.exit)return Pe("exit")}function oe(){let Ue=0;for(const ze of z)Ue+=ze;if(!Ue)return 0;let se=0;for(let ze=0;ze<=200;ze++)if(se+=z[ze],se>=.95*Ue)return ze;return 200}function ye(Ue){const se={v:1,room:n.id,path:Ue,sec:Math.min(86400,Math.round(f)),cuts:Math.min(1e5,M),welds:Math.min(1e5,m),breaches:Math.min(1e3,R),seals:Math.min(1e3,v),deaths:Math.min(1e3,y),fp95:oe(),stalls:I.map(ze=>ze.slice())};return Ue==="other"&&(se.seq=D.map(([ze,Be])=>Be>1?`${ze}*${Math.min(9999,Be)}`:ze).join(",")),se}let de=null;function Pe(Ue){if(!s||k||Ue!=="exit"&&f<5)return null;k=!0;const se=ye(Ue==="exit"?g||H():"none");return de&&de(se,Ue),se}return{on:s,known:r,frame:_e,packet:ye,finish:Pe,get sent(){return k},set onSend(Ue){de=Ue},path:()=>g}}function mb({cfg:n,dev:e,tier:t,send:i=null}){const s=String(n&&n.api||"").replace(/\/+$/,""),r=String(n&&n.bot||"");return!s||!r?null:(o,l)=>{const c=JSON.stringify({...o,bot:r,dev:e,tier:t});if(i)return i(s+"/drift/rev",c);try{l!=="exit"&&navigator.sendBeacon?navigator.sendBeacon(s+"/drift/rev",c):fetch(s+"/drift/rev",{method:"POST",body:c,keepalive:!0}).catch(()=>{})}catch{}return!0}}var Fl={api:"https://rtc.harma.cc",bot:"theundertaker_test_bot",flavor:"test",url:"https://hara-apps.github.io/drift-test/",net:"https://net.harma.cc",ver:"a47d113"};function gb(n=typeof location<"u"?location:null){const e=typeof Fl<"u"&&Fl?{...Fl}:{api:"",bot:"",flavor:"none"};try{if(n&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname)){const t=new URLSearchParams(n.search);t.get("api")&&(e.api=t.get("api")),t.get("bot")&&(e.bot=t.get("bot"))}}catch{}return e.api=String(e.api||"").replace(/\/+$/,""),e}function xb(n=typeof location<"u"?location:null,{bench:e=!1,game:t=!0}={}){if(!t||!n)return!1;let i=!1;try{i=new URLSearchParams(n.search).has("api")}catch{i=!1}return/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname||"")||e?i:!0}const fd=["всё","без теней","без постобработки","простой шейдер","без света комнаты","всё снова"];async function vb(n){const{renderer:e,scene:t,post:i,el:s}=n,r=e.getContext(),o=new Uint8Array(4),l=T=>new Promise(b=>setTimeout(b,T)),c=(T,b)=>{b(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,o);const E=[];for(let k=0;k<T;k++){const I=performance.now();b(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,o),E.push(performance.now()-I)}return E.sort((k,I)=>k-I),E[E.length>>1]},a=new ms({color:8421504}),f=n.lights.filter(T=>T.castShadow),h=n.lights.map(T=>[T,T.visible]),d=T=>{for(const b of f)b.castShadow=T!=="без теней";t.overrideMaterial=T==="простой шейдер"?a:null;for(const[b,E]of h)b.visible=T==="без света комнаты"?!1:E;for(const b of f)b.shadow&&(b.shadow.needsUpdate=!0)},p=T=>()=>{for(const b of f)b.shadow&&(b.shadow.needsUpdate=!0);T==="без постобработки"?(e.setRenderTarget(null),e.clear(),e.render(t,n.camera)):n.renderScene()},u=[1,1.5,2].filter(T=>T<=Math.max(1,n.dprMax)+1e-6),_=[],g=n.views.length*u.length*fd.length,m=T=>{s.textContent=T};for(const T of n.views)for(const b of u){e.setPixelRatio(b),e.setSize(innerWidth,innerHeight),i&&i.resize&&i.resize(),n.pose(T);for(const E of fd){d(E),await l(30);const k=c(n.frames||15,p(E));_.push([T,b,E,k]),m(`ЗАМЕР ${_.length}/${g}
`+_.slice(-6).map(I=>`${I[0]}  ${I[1]}  ${I[2]}  ${I[3].toFixed(1)}`).join(`
`))}}d("всё");const M=r.getExtension("WEBGL_debug_renderer_info"),v=`ЗАМЕР КАДРА КОМНАТЫ (мс, без синхронизации с экраном; 16,7 мс = 60 к/с)
${M?r.getParameter(M.UNMASKED_RENDERER_WEBGL):r.getParameter(r.VERSION)}
экран ${innerWidth}x${innerHeight}, devicePixelRatio ${devicePixelRatio}, комната ${n.roomId}, уровень ${n.tier}
`+_.map(([T,b,E,k])=>`${String(T).padEnd(6)} dpr ${String(b).padEnd(3)} ${E.padEnd(20)} ${k.toFixed(1).padStart(6)}`).join(`
`)+`

Скопируйте этот текст или сделайте снимок экрана.`;document.documentElement.dataset.roomProbe=JSON.stringify(_),m(v);const y=document.createElement("button");return y.textContent="Скопировать таблицу",y.style.cssText="position:fixed;left:8px;bottom:40px;padding:8px 14px;font:14px system-ui;background:#05090d;color:#dfe6ee;border:1px solid #84cbcd;border-radius:5px;z-index:10",y.onclick=async()=>{try{await navigator.clipboard.writeText(v),y.textContent="Скопировано"}catch{const T=document.createElement("textarea");T.value=v,document.body.appendChild(T),T.select();try{document.execCommand("copy"),y.textContent="Скопировано"}catch{y.textContent="Выделите текст"}T.remove()}},document.body.appendChild(y),_}const _b={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"wood_board",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},yb={paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c3c6bf",contrast:.12,ao:.2,rough:[.6,.66],metal:0,normal:.15,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"primer"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#3d4247"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#579294",brand:"#84CBCD",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},primer:{class:"metal",set:"steel",tint:!0,color:"#8b9095",contrast:.3,rough:[.55,.7],metal:.25,normal:.4,wear:{corner:.4},core:"steel"},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.55,.75],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},bb={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},Si={aliases:_b,materials:yb,cores:bb},Mb={paint:{source:"https://ambientcg.com/view?id=Paint004",license:"CC0-1.0",credit:"ambientCG (Paint004), CC0",from:"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.7216,files:[{path:"mat/paint_512_c.webp",size:512,kind:"c",bytes:1954,sha256:"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{path:"mat/paint_512_n.webp",size:512,kind:"n",bytes:51638,sha256:"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{path:"mat/paint_512_orm.webp",size:512,kind:"orm",bytes:79328,sha256:"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{path:"mat/paint_1024_c.webp",size:1024,kind:"c",bytes:6134,sha256:"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{path:"mat/paint_1024_n.webp",size:1024,kind:"n",bytes:244270,sha256:"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{path:"mat/paint_1024_orm.webp",size:1024,kind:"orm",bytes:291056,sha256:"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},steel:{source:"https://ambientcg.com/view?id=Metal009",license:"CC0-1.0",credit:"ambientCG (Metal009), CC0",from:"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2976,files:[{path:"mat/steel_512_c.webp",size:512,kind:"c",bytes:15272,sha256:"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{path:"mat/steel_512_n.webp",size:512,kind:"n",bytes:3058,sha256:"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{path:"mat/steel_512_orm.webp",size:512,kind:"orm",bytes:32378,sha256:"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{path:"mat/steel_1024_c.webp",size:1024,kind:"c",bytes:54110,sha256:"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{path:"mat/steel_1024_n.webp",size:1024,kind:"n",bytes:52266,sha256:"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{path:"mat/steel_1024_orm.webp",size:1024,kind:"orm",bytes:116954,sha256:"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},tread:{source:"https://ambientcg.com/view?id=DiamondPlate001",license:"CC0-1.0",credit:"ambientCG (DiamondPlate001), CC0",from:"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2064,files:[{path:"mat/tread_512_c.webp",size:512,kind:"c",bytes:24566,sha256:"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{path:"mat/tread_512_n.webp",size:512,kind:"n",bytes:60100,sha256:"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{path:"mat/tread_512_orm.webp",size:512,kind:"orm",bytes:104578,sha256:"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{path:"mat/tread_1024_c.webp",size:1024,kind:"c",bytes:72022,sha256:"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{path:"mat/tread_1024_n.webp",size:1024,kind:"n",bytes:276818,sha256:"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{path:"mat/tread_1024_orm.webp",size:1024,kind:"orm",bytes:316304,sha256:"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},alu:{source:"https://ambientcg.com/view?id=Metal032",license:"CC0-1.0",credit:"ambientCG (Metal032), CC0",from:"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2424,files:[{path:"mat/alu_512_c.webp",size:512,kind:"c",bytes:1754,sha256:"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{path:"mat/alu_512_n.webp",size:512,kind:"n",bytes:548,sha256:"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{path:"mat/alu_512_orm.webp",size:512,kind:"orm",bytes:2542,sha256:"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{path:"mat/alu_1024_c.webp",size:1024,kind:"c",bytes:15470,sha256:"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{path:"mat/alu_1024_n.webp",size:1024,kind:"n",bytes:1948,sha256:"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{path:"mat/alu_1024_orm.webp",size:1024,kind:"orm",bytes:11818,sha256:"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},plastic:{source:"https://ambientcg.com/view?id=Plastic010",license:"CC0-1.0",credit:"ambientCG (Plastic010), CC0",from:"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.3813,files:[{path:"mat/plastic_512_c.webp",size:512,kind:"c",bytes:716,sha256:"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{path:"mat/plastic_512_n.webp",size:512,kind:"n",bytes:720,sha256:"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{path:"mat/plastic_512_orm.webp",size:512,kind:"orm",bytes:20420,sha256:"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{path:"mat/plastic_1024_c.webp",size:1024,kind:"c",bytes:2572,sha256:"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{path:"mat/plastic_1024_n.webp",size:1024,kind:"n",bytes:4656,sha256:"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{path:"mat/plastic_1024_orm.webp",size:1024,kind:"orm",bytes:88034,sha256:"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},fabric:{source:"https://ambientcg.com/view?id=Fabric045",license:"CC0-1.0",credit:"ambientCG (Fabric045), CC0",from:"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:.6,mean:.5477,files:[{path:"mat/fabric_512_c.webp",size:512,kind:"c",bytes:77034,sha256:"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{path:"mat/fabric_512_n.webp",size:512,kind:"n",bytes:156840,sha256:"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{path:"mat/fabric_512_orm.webp",size:512,kind:"orm",bytes:51314,sha256:"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{path:"mat/fabric_1024_c.webp",size:1024,kind:"c",bytes:305958,sha256:"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{path:"mat/fabric_1024_n.webp",size:1024,kind:"n",bytes:648394,sha256:"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{path:"mat/fabric_1024_orm.webp",size:1024,kind:"orm",bytes:186704,sha256:"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},wood:{source:"https://ambientcg.com/view?id=Wood049",license:"CC0-1.0",credit:"ambientCG (Wood049), CC0",from:"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1.2,mean:.1375,files:[{path:"mat/wood_512_c.webp",size:512,kind:"c",bytes:37248,sha256:"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{path:"mat/wood_512_n.webp",size:512,kind:"n",bytes:52082,sha256:"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{path:"mat/wood_512_orm.webp",size:512,kind:"orm",bytes:58066,sha256:"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{path:"mat/wood_1024_c.webp",size:1024,kind:"c",bytes:128480,sha256:"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{path:"mat/wood_1024_n.webp",size:1024,kind:"n",bytes:245894,sha256:"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{path:"mat/wood_1024_orm.webp",size:1024,kind:"orm",bytes:315146,sha256:"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},rubber:{source:"https://ambientcg.com/view?id=Rubber004",license:"CC0-1.0",credit:"ambientCG (Rubber004), CC0",from:"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:.8,mean:.0248,files:[{path:"mat/rubber_512_c.webp",size:512,kind:"c",bytes:51756,sha256:"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{path:"mat/rubber_512_n.webp",size:512,kind:"n",bytes:106114,sha256:"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{path:"mat/rubber_512_orm.webp",size:512,kind:"orm",bytes:54540,sha256:"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{path:"mat/rubber_1024_c.webp",size:1024,kind:"c",bytes:217106,sha256:"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{path:"mat/rubber_1024_n.webp",size:1024,kind:"n",bytes:565042,sha256:"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{path:"mat/rubber_1024_orm.webp",size:1024,kind:"orm",bytes:366618,sha256:"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]}},Lh={sets:Mb},Ol=(n,e)=>!!n&&Object.prototype.hasOwnProperty.call(n,e);function to(n,e){if(!e||typeof e!="string")return null;let t=e,i=0;for(;Ol(n.aliases,t)&&i++<4;)t=n.aliases[t];const[s,r="",o]=t.split(":");if(o!==void 0||!Ol(n.materials,s))return null;const l=n.materials[s];if(r&&!Ol(l.variants,r))return null;const c=r?{...l,...l.variants[r]}:{...l};return delete c.variants,{key:e,name:s,variant:r,def:c}}const Ya=8,wb={none:0,scratch:1,grain:2,fibre:3,pores:4},Sb=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,Eb=`
#include <worldpos_vertex>
#ifdef MK_FLAT
  // лист обшивки (src/matkit/dress.js) несёт полуразмеры и середину в плоских координатах; остальное неподвижное - нули
  vMkP = aFlat; vMkN = aFlatN; vMkR = aFlat; vMkH = aMkHalf; vMkM = aMkMid; vMkO = aMkMid;
#else
  vMkP = transformed; vMkN = objectNormal; vMkH = aMkHalf; vMkM = aMkMid;
  vec4 mkW = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
  mkW = batchingMatrix * mkW;
  #endif
  #ifdef USE_INSTANCING
  mkW = instanceMatrix * mkW;
  #endif
  mkW = modelMatrix * mkW;
  // начало координат самой детали в мире: у плиток обшивки одного размера геометрия одна, а лист к листу - разный
  vec4 mkO = vec4(0.0, 0.0, 0.0, 1.0);
  #ifdef USE_BATCHING
  mkO = batchingMatrix * mkO;
  #endif
  #ifdef USE_INSTANCING
  mkO = instanceMatrix * mkO;
  #endif
  vMkO = (modelMatrix * mkO).xyz;
  // обратный изгиб кольца (engine/builder.js bendPoint, RING = 42 м): плоские координаты комнаты
  float mkRr = length(vec2(mkW.z, 42.0 - mkW.y));
  vMkR = vec3(mkW.x, 42.0 - mkRr, atan(mkW.z, 42.0 - mkW.y) * 42.0);
#endif
#ifdef MK_CUT
  vMkCut = aCut;
#else
  vMkCut = 0.0;
#endif
`,Tb=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform float uMkAOk; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${Ya}];
uniform float uMkOff;
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
float mkHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float mkNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(mkHash(i), mkHash(i + vec3(1, 0, 0)), f.x), mix(mkHash(i + vec3(0, 1, 0)), mkHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(mkHash(i + vec3(0, 0, 1)), mkHash(i + vec3(1, 0, 1)), f.x), mix(mkHash(i + vec3(0, 1, 1)), mkHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float mkFbm(vec3 p) { return 0.5 * mkNoise(p) + 0.25 * mkNoise(p * 2.03 + 7.1) + 0.125 * mkNoise(p * 4.07 + 3.3) + 0.125 * mkNoise(p * 8.1 + 1.7); }
// нормаль по производным экрана (как perturbNormal2Arb three.js): касательных у геометрии нет и не нужно
vec3 mkPerturb(vec3 N, vec3 q0, vec3 q1, vec2 st0, vec2 st1, vec3 tn) {
  vec3 q1perp = cross(q1, N), q0perp = cross(N, q0);
  vec3 T = q1perp * st0.x + q0perp * st1.x, B = q1perp * st0.y + q0perp * st1.y;
  float det = max(dot(T, T), dot(B, B)), s = det == 0.0 ? 0.0 : inversesqrt(det);
  return normalize(T * (tn.x * s) + B * (tn.y * s) + N * tn.z);
}
`,Ab=`
  vec3 mkAn = abs(normalize(vMkN));
  // проекция по главной оси грани; uv в плитках набора
  vec2 mkUv = (mkAn.x > mkAn.y && mkAn.x > mkAn.z) ? vMkP.zy : (mkAn.y > mkAn.z ? vMkP.xz : vMkP.xy);
  mkUv /= uMkTile;
  // производные ДО любых ветвлений (fwidth внутри ветки не определён: GPU Apple, см. materials.js)
  vec3 mkQ0 = dFdx(-vViewPosition), mkQ1 = dFdy(-vViewPosition);
  vec2 mkS0 = dFdx(mkUv), mkS1 = dFdy(mkUv);
  vec4 mkCs = texture2D(uMkC, mkUv), mkOs = texture2D(uMkORM, mkUv);
  vec3 mkTN = texture2D(uMkN, mkUv).xyz * 2.0 - 1.0;
#ifdef MK_TRI
  // компьютер: цвет и шероховатость смешаны по трём осям - без шва на трубах и баллонах. Только где главная ось не
  // преобладает: стены, пол, потолок выровнены по осям, и шесть лишних выборок там не нужны (этап 2, замер 29.11:
  // шейдер библиотеки стоил +48 % кадра стенда). Внутри ветки - выборка по производным, посчитанным ДО неё
  vec3 mkPx = dFdx(vMkP) / uMkTile, mkPy = dFdy(vMkP) / uMkTile;
  if (max(mkAn.x, max(mkAn.y, mkAn.z)) < 0.97) {
    vec3 mkW3 = pow(mkAn, vec3(4.0)); mkW3 /= (mkW3.x + mkW3.y + mkW3.z);
    vec3 q = vMkP / uMkTile;
    mkCs = textureGrad(uMkC, q.zy, mkPx.zy, mkPy.zy) * mkW3.x + textureGrad(uMkC, q.xz, mkPx.xz, mkPy.xz) * mkW3.y + textureGrad(uMkC, q.xy, mkPx.xy, mkPy.xy) * mkW3.z;
    mkOs = textureGrad(uMkORM, q.zy, mkPx.zy, mkPy.zy) * mkW3.x + textureGrad(uMkORM, q.xz, mkPx.xz, mkPy.xz) * mkW3.y + textureGrad(uMkORM, q.xy, mkPx.xy, mkPy.xy) * mkW3.z;
  }
#endif
  vec3 mkCl = mkCs.rgb;
  float mkLum = dot(mkCl, vec3(0.2126, 0.7152, 0.0722));
  vec3 mkBase = uMkColor;
#ifdef USE_COLOR
  mkBase = vColor.rgb;          // оттенок варианта в вершинах (неподвижное: один меш на материал, вариант - цветом)
#endif
  // оттенок: яркость набора относительно его средней, сжатая до uMkContrast (тёмный набор иначе раздувал свои пятна)
  vec3 mkAlb = uMkTint > 0.5 ? mkBase * clamp(mix(1.0, mkLum / max(uMkMean, 0.02), uMkContrast), 0.0, 1.6) : mkCl * mkBase;
  // затенение набора - с силой материала (у краски Paint004 в нём потёки: плейтест 29.11 «фанера»)
  float mkRough = mix(uMkRough.x, uMkRough.y, mkOs.g), mkMetal = uMkMetal, mkAO = mix(1.0, mkOs.r, uMkAOk);
  // лист к листу: у неподвижного - ячейка 1 м (по грани), у тела - сама деталь (по её месту в мире):
  // тон ±7 %, блеск ±0.06. Одинаково ровные поверхности - половина «нарисованного» вида (этап 1, отличие 4)
#ifdef MK_FLAT
  float mkSheet = vMkH.x > 0.0 ? mkHash(floor(vMkM * 3.0) + 0.37) : mkHash(floor(vMkP + vMkN * 0.5) + 0.37);      // лист обшивки - сам лист
#else
  float mkSheet = mkHash(floor(vMkO * 3.0) + 1.91);
#endif
  // плейтест Рена 29.11: тон лист к листу 3-5 %, не «белая рядом с коричневой»
  mkAlb *= 0.98 + 0.04 * mkSheet;
  mkRough = clamp(mkRough + (mkSheet - 0.5) * 0.06, 0.02, 1.0);
  mkTN.xy *= uMkNormal;

  // ── маски износа ──
  vec3 mkPn = vMkP * 7.0;
  float mkN1 = mkFbm(mkPn), mkN2 = mkFbm(vMkP * 23.0 + 5.0);
  // кромка: второе по малости расстояние до граней коробки (на грани одно из трёх - ноль)
  float mkEdge = 0.0, mkSeam = 1.0;
  if (vMkH.x > 0.0) {
    vec3 d = max(vMkH - abs(vMkP - vMkM), 0.0);
    float m1 = min(d.x, min(d.y, d.z)), m3 = max(d.x, max(d.y, d.z)), m2 = d.x + d.y + d.z - m1 - m3;
    mkEdge = 1.0 - smoothstep(0.004, 0.012 + 0.05 * mkN1, m2);
    mkSeam = mix(0.42, 1.0, smoothstep(0.0012, 0.0045, m2));      // затенение в фаске: шов между листами читается линией
  }
  float mkH = vMkR.y - uRoomMin.y;
  // «пол» - низ ВЕРТИКАЛЬНЫХ граней (стены, ножки, ящики у пола); сама плоскость пола грязнится только у стен (углы)
  float mkFloor = (1.0 - smoothstep(0.0, 0.25 + 0.35 * mkN1, mkH)) * (1.0 - mkAn.y);
  vec3 mkD0 = max(vMkR - uRoomMin, 0.0), mkD1 = max(uRoomMax - vMkR, 0.0);
  float mkCorner = clamp(exp(-mkD0.x * 5.0) + exp(-mkD1.x * 5.0) + exp(-mkD0.z * 5.0) + exp(-mkD1.z * 5.0) + exp(-mkD1.y * 4.0), 0.0, 1.0)
                 * (1.0 - mkAn.y * 0.5);
  float mkTouch = 0.0;
  for (int i = 0; i < ${Ya}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

  // ── краска на подложке: скол по маскам и шуму ──
  // кромка облезает УЧАСТКАМИ: крупный шум вдоль ребра гасит часть длины (29.11 этап 2: сплошная светлая линия по
  // каждому листу обшивки читалась как обводка, а не как износ)
  float mkEdgeRun = smoothstep(0.42, 0.68, mkFbm(vMkP * 2.3 + 11.0));
  // руки краску до грунта не сбивают (плейтест 29.11: клякса посреди столешницы) - они её затирают, это ниже
  float mkWearM = max(max(mkEdge * uMkWear.x * mkEdgeRun, mkFloor * uMkWear.y * 0.8), mkCorner * uMkWear.z * 0.6);
  float mkScuff = mkTouch * uMkWear.w;
  float mkChip = 0.0;
#ifdef MK_PAINT
  float mkT = mkWearM * 1.25 + (mkN2 - 0.5) * 0.9 + (mkN1 - 0.5) * 0.5;
  // скол только там, где есть износ: без маски шум сам по себе порога не переходит (29.11: точки по всей стене)
  mkChip = smoothstep(0.62, 0.66, mkT) * smoothstep(0.08, 0.25, mkWearM);
  float mkRim = smoothstep(0.52, 0.62, mkT) * smoothstep(0.08, 0.25, mkWearM) * (1.0 - mkChip);          // край краски у скола: темнее, толщина слоя
  vec3 mkUnder = uMkUnder * (0.75 + 0.5 * mkN2);
  mkAlb = mix(mkAlb * (1.0 - 0.35 * mkRim), mkUnder, mkChip);
  mkRough = mix(mkRough, uMkUnderRM.x + 0.15 * mkN1, mkChip);
  mkMetal = mix(mkMetal, uMkUnderRM.y, mkChip);
  mkTN = mix(mkTN, vec3(0.0, 0.0, 1.0), mkChip * 0.8);
  // затёрто руками: краска матовее и чуть темнее, без скола
  mkAlb *= 1.0 - 0.12 * mkScuff * (0.6 + 0.4 * mkN2);
  mkRough = mix(mkRough, min(1.0, mkRough + 0.15), mkScuff);
#else
  // голый металл и прочее: там, где трут, - блеск и светлее; на кромке - тоже
  float mkPolish = max(mkTouch * uMkWear.w, mkEdge * uMkWear.x) * (0.6 + 0.4 * mkN2);
  mkRough = mix(mkRough, mkRough * 0.45, mkPolish);
  mkAlb *= 1.0 + 0.25 * mkPolish * mkMetal;
#endif
  // кольца от посуды и следы ладоней: верх горизонтальных поверхностей на высоте стола (0,6-1,3 м), бледно
  if (vMkN.y > 0.0 && mkAn.y > 0.9 && mkH > 0.6 && mkH < 1.3) {
    vec2 rc = vMkP.xz / 0.22, rf = fract(rc) - 0.5; vec2 ri = floor(rc);
    float rh = mkHash(vec3(ri, 3.7)), rr = 0.17 + 0.06 * mkHash(vec3(ri, 9.1));
    float ring = (1.0 - smoothstep(0.0, 0.025, abs(length(rf + (vec2(mkHash(vec3(ri, 1.3)), mkHash(vec3(ri, 2.9))) - 0.5) * 0.3) - rr))) * step(rh, 0.35);
    mkAlb *= 1.0 - 0.10 * ring;
    mkRough = mix(mkRough, mkRough * 0.7, ring);
  }
  // грязь: у пола и в углах, пятнами; гуще в низинах рельефа (AO набора)
  float mkDirt = clamp(mkFloor * uMkWear.y + mkCorner * uMkWear.z * 0.7, 0.0, 1.0) * smoothstep(0.25, 0.75, mkN1 + (1.0 - mkAO) * 0.4) * (1.0 - mkChip * 0.5);
  mkAlb = mix(mkAlb, mkAlb * vec3(0.52, 0.47, 0.40), mkDirt * 0.85);
  mkRough = mix(mkRough, max(mkRough, 0.82), mkDirt * 0.7);
  mkMetal *= 1.0 - mkDirt * 0.6;

  // ── грань среза: сердцевина в метрах мира ──
#ifdef MK_CUT
  if (vMkCut > 0.5) {
    vec3 cP = vMkP;
    vec3 cc = length(uMkCore) > 0.0 ? uMkCore : mkBase;
    float pat = 1.0;
    if (uMkCorePat > 0.5 && uMkCorePat < 1.5) pat = 0.82 + 0.18 * mkNoise(vec3(cP.x * 3.0, cP.y * 400.0, cP.z * 3.0));                       // сталь: штрихи
    else if (uMkCorePat < 2.5 && uMkCorePat > 1.5) pat = 0.72 + 0.28 * (0.5 + 0.5 * sin(length(cP.xy * vec2(1.0, 0.3)) * 90.0 + mkFbm(cP * 8.0) * 9.0)); // дерево
    else if (uMkCorePat < 3.5 && uMkCorePat > 2.5) pat = 0.65 + 0.45 * mkFbm(cP * 90.0);                                                     // вата
    else if (uMkCorePat > 3.5) pat = 0.8 + 0.2 * step(0.45, mkNoise(cP * 160.0));                                                            // поролон
    mkAlb = cc * pat; mkRough = uMkCoreRM.x; mkMetal = uMkCoreRM.y; mkTN = vec3(0.0, 0.0, 1.0); mkAO = 1.0;
  }
#endif
  if (uMkOff > 0.5) { mkAlb = uMkColor; mkRough = mix(uMkRough.x, uMkRough.y, 0.5); mkMetal = uMkMetal; mkTN = vec3(0.0, 0.0, 1.0); mkAO = 1.0; }
  mkAO *= mkSeam;
  diffuseColor.rgb = mkAlb * mix(1.0, mkSeam, 0.6);
`;function Rb(n,e){Object.assign(n.uniforms,e.userData.mk),n.vertexShader=Sb+n.vertexShader.replace("#include <worldpos_vertex>",Eb),n.fragmentShader=Tb+n.fragmentShader.replace("#include <map_fragment>",Ab).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`)}function Cb(n){return"mk1:"+Object.keys(n).sort().join(",")}const Pb={c:()=>Bl([204,204,204,255],!0),n:()=>Bl([128,128,255,255],!1),orm:()=>Bl([255,140,0,255],!1)};function Bl(n,e){const t=new Tr(new Uint8Array(n),1,1,li);return t.colorSpace=e?In:Pi,t.needsUpdate=!0,t}const Yc={phone:{size:512,tri:!1,aniso:2},desktop:{size:1024,tri:!0,aniso:8},high:{size:1024,tri:!0,aniso:16},cine:{size:1024,tri:!0,aniso:16}},dd=(n,e)=>Yc[e]?e:n==="lite"?"phone":"desktop",Hl=n=>new Pt(n),Gl=new Map,Kc=new Set;function Vl(n,e,t,i,s){const r=`${e}:${t}:${i}`;if(Gl.has(r))return Gl.get(r);const o=Lh.sets[e],l=o&&o.files.find(a=>a.size===t&&a.kind===i),c={value:Pb[i]()};if(l&&typeof Image<"u"){const a=new Promise(f=>{const h=new Image;h.decoding="async",h.onload=()=>{const d=new Nn(h);d.colorSpace=i==="c"?In:Pi,d.wrapS=d.wrapT=Rr,d.anisotropy=s,d.needsUpdate=!0;const p=c.value;c.value=d,p.dispose(),f(!0)},h.onerror=()=>f(!1),h.src=n+l.path});Kc.add(a),a.then(()=>Kc.delete(a))}return Gl.set(r,c),c}function hd({tier:n="desktop",size:e=null,touch:t=[],base:i=""}={}){const s=Yc[n]||Yc.desktop,r={uRoomMin:{value:new ie(0,0,0)},uRoomMax:{value:e?new ie(...e):new ie(1e3,1e3,1e3)}},o={value:Array.from({length:Ya},(u,_)=>t[_]?new ln(t[_][0],t[_][1],t[_][2],t[_][3]||.35):new ln(0,-100,0,0))},l={value:0},c=new Map,a=[];function f(u,{flat:_=!1,cut:g=!1,vertex:m=!1}={}){const M=u.def;if(M.class==="glow"){const D=di(M.color,M.power);return D.userData.mkName=u.name,D}if(M.class==="glass"){const D=new wn({color:M.color,roughness:M.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return D.userData.mkName=u.name,D}const R=Lh.sets[M.set],v=Si.cores[M.core],y=M.wear&&M.wear.under?to(Si,M.wear.under).def:null,T={};M.class==="paint"&&(T.MK_PAINT=""),_&&(T.MK_FLAT=""),g&&(T.MK_CUT=""),s.tri&&(T.MK_TRI="");const b=M.wear||{},E={uMkC:Vl(i,M.set,s.size,"c",s.aniso),uMkN:Vl(i,M.set,s.size,"n",s.aniso),uMkORM:Vl(i,M.set,s.size,"orm",s.aniso),uMkTile:{value:R.tile},uMkColor:{value:Hl(M.color)},uMkRough:{value:new at(M.rough[0],M.rough[1])},uMkMetal:{value:M.metal},uMkNormal:{value:M.normal??1},uMkTint:{value:M.tint?1:0},uMkMean:{value:R.mean||.6},uMkContrast:{value:M.contrast??.6},uMkAOk:{value:M.ao??1},uMkWear:{value:new ln(b.edge||0,b.floor||0,b.corner||0,b.touch||0)},uMkUnder:{value:Hl(y?y.color:"#000000")},uMkUnderRM:{value:new at(y?y.rough[0]:.5,y?y.metal:0)},uMkCore:{value:v.color?Hl(v.color):new Pt(0,0,0)},uMkCoreRM:{value:new at(v.rough,v.metal)},uMkCorePat:{value:wb[v.pattern]||0},uRoomMin:r.uRoomMin,uRoomMax:r.uRoomMax,uMkTouch:o,uMkOff:l},k=new wn({color:16777215,roughness:1,metalness:1,vertexColors:m});k.defines=T,k.userData.mk=E,k.userData.mkName=u.name,k.userData.mkKey=u.key,k.onBeforeCompile=D=>Rb(D,k);const I=Cb(T);return k.customProgramCacheKey=()=>I,a.push(k),k}function h(u,{cut:_=!1,vertex:g=!1}={}){const m=(_?"cut|":"body|")+(g?"v|":"")+u;if(c.has(m))return c.get(m);const M=to(Si,u);if(!M)throw new Error("matkit: нет материала "+u);const R=f(M,{cut:_&&M.def.class!=="glow"&&M.def.class!=="glass",vertex:g&&M.def.class!=="glow"&&M.def.class!=="glass"});return c.set(m,R),R}const d={};for(const u of[...Object.keys(Si.aliases),...Object.keys(Si.materials)]){const _=to(Si,u);_&&_.def.class!=="glow"&&(d[u]=["mk_"+_.name,new Pt(_.def.color).getHex()])}for(const[u,_]of Object.entries(Si.materials))for(const g of Object.keys(_.variants||{})){const m=to(Si,u+":"+g);m.def.class!=="glow"&&(d[u+":"+g]=["mk_"+u,new Pt(m.def.color).getHex()])}function p(){const u={};for(const _ of Object.keys(Si.materials)){const g=to(Si,_);g.def.class!=="glow"&&(u["mk_"+_]=f(g,{flat:!0,vertex:g.def.class!=="glass"}))}return u}return{tier:n,material:h,tints:d,levelMats:p,ready:()=>Promise.all([...Kc]),setOff(u){l.value=u?1:0},names:()=>[...c.keys()],dispose(){for(const u of a)u.dispose()}}}function kb(n){const e=[];for(const t of n.keys||[])Array.isArray(t.at)&&e.push([t.at[0],t.at[1],t.at[2],.35]);for(const t of n.portals||[])t.door&&t.inside&&e.push([t.inside[0],1.05,t.inside[1],.45]);return e.slice(0,Ya)}const as=1.6;function Lb({scene:n,mk:e,lib:t}){const i=Object.keys(t.materials).filter(d=>!["glow"].includes(t.materials[d].class)),s=new Vs;n.add(s);const r=lo(new Wi(.28,48,32)),o=lo(new qa(.62,.62,.05,3,.012)),l=lo(new Kt(as*i.length+8,.04,3.2)),c=lo(new Kt(as*i.length+8,2.6,.06)),a=new Ut(l,e.material("steel_tread"));a.position.set(as*(i.length-1)/2,-.02,.6),a.receiveShadow=!0,s.add(a);const f=new Ut(c,e.material("paint_worn_cream"));f.position.set(as*(i.length-1)/2,1.3,-.6),f.receiveShadow=!0,s.add(f),i.forEach((d,p)=>{const u=e.material(d),_=p*as,g=new Ut(r,u);g.position.set(_-.32,.29,.3),g.castShadow=g.receiveShadow=!0,s.add(g);const m=new Ut(o,u);m.position.set(_+.36,.33,.1),m.rotation.y=-.35,m.castShadow=m.receiveShadow=!0,s.add(m)});const h=i.map((d,p)=>{const u=new oh(16765600,9,7,.75,.6,1.6);return u.position.set(p*as+.7,2.3,1.6),u.target.position.set(p*as,.3,.2),u.castShadow=p===0,u.shadow.mapSize.set(1024,1024),u.visible=p===0,s.add(u,u.target),u});return{names:i,group:s,focus(d,p){const u=d*as;h.forEach((_,g)=>{_.visible=g===d,_.castShadow=g===d}),p.position.set(u+.05,.85,1.75),p.lookAt(u+.02,.32,.1)}}}const pd={g:14,gBody:9.8,jumpH:1.15,stand:1.3,crouch:.72,eye:1.2,eyeCrouch:.66,step:.28,ledge:.12,crouchSpeed:.5,crawl:kl.body,eyeCrawl:kl.eye,crawlSpeed:kl.speed,squeeze:3},md=Object.assign({"../rooms/ring.sec07.coldstore.json":()=>no(()=>import("./ring.sec07.coldstore-BGNzCitf.js"),[],import.meta.url),"../rooms/ring.sec07.corridor.json":()=>no(()=>import("./ring.sec07.corridor-L7GKCMCB.js"),[],import.meta.url),"../rooms/ring.sec07.galley.json":()=>no(()=>import("./ring.sec07.galley-DmIsS2DK.js"),[],import.meta.url),"../rooms/ring.sec07.shaft.json":()=>no(()=>import("./ring.sec07.shaft-BROt9FpV.js"),[],import.meta.url)}),fn=new URLSearchParams(location.search),Ri=document.documentElement,Ib=fn.get("room")||"ring.sec07.galley",Es=fn.get("lang")==="en"?"en":"ru",gd=fn.get("fps")==="1",co=fn.get("bench")==="1",xd=fn.get("probe")==="1"&&!co,Db=fn.get("mk")!=="0",zb=fn.get("matlib")==="1",ha=fn.get("phys")==="box"?"box":"rapier",Aa=fn.get("touch")==="1"||fn.get("touch")!=="0"&&matchMedia("(pointer: coarse)").matches,Gi=["high","medium","lite"].includes(fn.get("q"))?fn.get("q"):Aa?"lite":"high",Nb=Math.max(0,Math.min(200,parseInt(fn.get("pieces")||"0",10)||0)),Ub={high:2,medium:1.5,lite:1},Fb=Math.max(0,Math.min(5e3,parseInt(fn.get("seam")||"0",10)||0)),pa=(fn.get("fall")||"").split(",").map(Number),Ob=pa.length===2&&pa.every(Number.isFinite)?{safe:pa[0],perM:pa[1]}:null,os=new Set((fn.get("mut")||"").split(",").filter(Boolean));Ri.dataset.room="loading";const Bb=n=>{Ri.dataset.room="error",Ri.dataset.roomError=String(n&&n.message||n);const e=document.getElementById("err");e&&(e.hidden=!1,e.textContent="Комната не загрузилась: "+Ri.dataset.roomError),console.error(n)};async function Hb(n){const e=`../rooms/${n}.json`;if(!md[e])throw new Error("нет комнаты "+n);const t=await md[e]();return JSON.parse(JSON.stringify(t.default||t))}async function Gb(){const n=document.createElement("canvas");document.body.appendChild(n);const e=new Uv({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:co}),t={lost:0,restored:0};n.addEventListener("webglcontextlost",V=>{t.lost++,Ri.dataset.roomGlLost=String(t.lost),V.preventDefault()}),n.addEventListener("webglcontextrestored",()=>{t.restored++}),e.shadowMap.enabled=!0,e.shadowMap.type=uo,e.toneMapping=Zi,e.autoClear=!1,e.info.autoReset=!1;const i={...E_[Gi]},s=Gi==="lite"?Math.min(devicePixelRatio,1.5)*.8:R_(innerWidth,innerHeight,devicePixelRatio);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight);const r=new Hd;r.fog=new ou(724242,.012);const o=new To(e),l=o.fromScene(new Fv,.04).texture;o.dispose(),r.environment=os.has("dark")?null:l,r.environmentIntensity=.06;const c=new B0(16763024,2365970,os.has("dark")?0:.2);r.add(c);const a=new si(70,innerWidth/innerHeight,.05,200);r.add(a);const f=S_(e,r,a,null);if(f.configure({msaa:i.msaa,bloom:i.bloom,hdr:i.hdr,prepass:!1,ldr:!1}),f.uniforms.uTint.value.set(1.05,1,.93),zb){const V=hd({tier:dd(Gi,fn.get("mkq")),size:[as*16,2.6,3.2],base:"./"}),Z=Lb({scene:r,mk:V,lib:Si});Z.group.position.z=.63,await V.ready();let L=Math.max(0,Math.min(Z.names.length-1,parseInt(fn.get("i")||"0",10)||0));const P=$=>{L=($+Z.names.length)%Z.names.length,Z.focus(L,a),a.position.z+=.63,f.render(),Ri.dataset.matlib=Z.names[L]};window.__matlib={names:Z.names,show:P,off:$=>{V.setOff($),f.render()}},addEventListener("keydown",$=>{$.code==="ArrowRight"&&P(L+1),$.code==="ArrowLeft"&&P(L-1)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),f.resize(),P(L)}),P(L),Ri.dataset.room="ready";return}const h=L_({coarse:Aa});I_(window,document,h);const d=(fn.get("sa")||"").split(",").map(Number),p=lb(document,Es,{fps:gd,input:h,coarse:Aa,sim:d.length===4&&d.every(Number.isFinite)?d:null});co&&fn.get("hud")!=="1"&&(p.root.style.display="none",p.ui.style.display="none");let u=null,_=null,g=null,m=0;async function M(V,Z=null){const L=performance.now(),P=ey(V);if(P.length)throw new Error("схема: "+P.slice(0,3).map(ee=>ee.path+" "+ee.msg).join("; "));const $=q_(V),[we,pe,ke]=$.size,Ne={x0:-2.4,x1:we+2.4,z0:-2.4,z1:ke+2.4,h:pe},Te=await py(ha,{bounds:Ne,bind:!1});Mh({PH:pd,playerR:Rn.r,spawn:{x:$.spawn.x,z:$.spawn.z,yaw:$.spawn.yaw,pitch:0},speed:3.2,boundsAt:()=>Ne,placeAt:()=>!0,roomHeight:()=>pe});const Ie=Oy($,V,Te,{mut:os,pieces:Nb,seam:Fb,fall:Ob,pieceScale:Ub[Gi]||1}),C=Db?hd({tier:dd(Gi,fn.get("mkq")),size:$.size,touch:kb($),base:"./"}):null,A=nb($,V,{scene:r,lang:Es,mut:os,mk:C,tier:os.has("dark")?{...i,spots:0,points:0}:i});C&&await C.ready(),os.has("dark")&&A.darken(),A.hide((fn.get("hide")||"").split(",").filter(Boolean));const B=h_($.spawn.x,$.spawn.z);B.yaw=$.spawn.yaw,B.pitch=-.08,B.respawn=()=>{B.x=$.spawn.x,B.z=$.spawn.z,B.y=0,B.vy=0,B.yaw=$.spawn.yaw},Z&&Ie.restore(Z);const J=performance.now()-L;return{room:V,C:$,phys:Te,sys:Ie,view:A,pl:B,mk:C,buildMs:J}}function R(){u&&(u.view.dispose(),u.phys.dispose(),u.mk&&u.mk.dispose(),u=null)}let v="grip",y=null;const T=U_();p.tool(v);let b="cut";const E=V=>{b=V,p.tool(v,b)},k=()=>{if(u&&v==="grip"&&u.sys.S.held){u.sys.turnHeld(u.pl);return}v!=="cut"&&(v="cut"),E(b==="cut"?"weld":"cut")};p.onMode(()=>E(b==="cut"?"weld":"cut")),p.onTurn(()=>{u&&u.sys.turnHeld(u.pl)});const I={press:new Set,fire:!1,rmb:!1},D=(V,Z)=>{u&&(u.pl.yaw-=V*.0022,u.pl.pitch=Math.max(-1.45,Math.min(1.45,u.pl.pitch-Z*.0022)))};addEventListener("keydown",V=>{V.repeat||(h.setDevice("kbm"),h.keyDown(V.code),V.code==="KeyR"&&k(),["Space","KeyQ","KeyF","KeyE"].includes(V.code)&&V.preventDefault())}),addEventListener("keyup",V=>h.keyUp(V.code)),addEventListener("pointermove",V=>{V.pointerType==="mouse"&&(V.movementX||V.movementY)&&h.setDevice("kbm")},{passive:!0}),n.addEventListener("mousedown",V=>{if(h.device!=="touch"){if(p.noteOpen){p.note("");return}if(document.pointerLockElement!==n){try{const Z=n.requestPointerLock();Z&&Z.catch&&Z.catch(()=>{})}catch{}return}V.button===0&&(I.fire=!0,I.press.add("fire")),V.button===2&&(I.press.add("throw"),I.rmb=!0)}}),addEventListener("mouseup",V=>{V.button===0&&(I.fire=!1),V.button===2&&(I.rmb=!1)}),addEventListener("blur",()=>{I.fire=!1,I.rmb=!1}),addEventListener("contextmenu",V=>V.preventDefault()),addEventListener("mousemove",V=>{document.pointerLockElement===n&&D(V.movementX,V.movementY)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),f.resize()});const z=V=>[V.x,V.y+V.eye,V.z],X=V=>{const Z=Math.cos(V.pitch);return[-Math.sin(V.yaw)*Z,Math.sin(V.pitch),-Math.cos(V.yaw)*Z]},N=V=>cb(u.C,u.room,Es,V,u.sys.S.partKind);function H(V,Z,L){const{sys:P}=u,$=P.S,we=p.L,pe=N(V);if($.drag)return{text:we.dragging};if($.held&&P.cutter.snapPose($.held))return{text:we.snap};const ke=!!(V&&V.kind==="static"&&V.box&&["truss","gate"].includes(V.box.kind));if(v==="grip"){const C=!$.held&&!$.noteHeld?P.grabInfo(V):null;return ke?{text:`${pe} - ${we.shell}`,no:!0}:C?C.why==="тяжело"?{text:`${pe} · ${we.heavy}`}:{text:`${pe} · ${we.holds.replace("{k}",da[Es].many[C.kind]||da[Es].many.weld).replace("{n}",C.n)}`,no:!0}:{text:pe}}if($.strain&&$.t-$.strain.t<.4)return{text:we.strain.replace("{k}",Math.round($.strain.k*100)),no:!0};if($.stroke&&I.fire&&b==="cut"){const C=$.stroke,A=N({kind:"part",id:C.id});return C.why?{text:`${A} · ${we.refuse[C.why]||C.why}`,no:!0}:C.ok?{text:`${A} · ${C.kind==="loop"?we.hole:C.kind==="open"?we.poly:we.release}`}:{text:`${A} · ${C.t>.45?we.short:we.lead}`,no:C.t>.45}}if(!V&&!(b==="weld"&&$.held)){const C=P.aim(Z,L,6);return C&&C.kind==="part"?{text:`${N(C)} · ${b==="weld"?we.weldno.далеко:we.tooFar}`,no:!0}:{text:""}}if(b==="weld"&&V&&V.kind==="cable"){const C=P.cableInfo(V);return C.why?{text:`${pe} · ${we.cablev[C.why]}`,no:!0}:{text:C.verb==="join"?we.cablev.join:we.cablev.link.replace("{with}",N({kind:"cable",id:C.with}))}}if(b==="weld"&&!(V&&V.kind==="plate"&&V.seated)){const C=P.cutter.weldInfo(V);return C.why?{text:`${$.held?N({kind:"part",id:$.held}):pe} · ${(we.weldno[C.why]||C.why).replace("{B}",C.into?N({kind:"part",id:C.into}):"")}`,no:!C.done}:{text:`${N({kind:"part",id:C.id})} + ${C.with==="world"?C.box&&N({kind:"static",id:C.box.prefab||C.box.id,box:C.box})||we.world:N({kind:"part",id:C.with})} - ${we.weldv}`}}if($.refused&&$.t-$.refused.t<1.2&&I.fire)return{text:`${pe} · ${we.refuse[$.refused.why]}`,no:!0};const Ne=P.cutInfo(V);if(!Ne)return{text:pe};if(Ne.j)return{text:`${da[Es][P.cutter.jointKind(Ne.j)]||da[Es].weld} - ${we.cutv[Ne.verb]}`};if(Ne.verb==="нет")return{text:`${pe} ${ke?"-":"·"} ${Ne.shell?we.shell:we.cutv.нет}`,no:!0};if(Ne.verb==="болты")return{text:`${pe} · ${we.cutv.болты.replace("{n}",Ne.n)}`};const Te=Ne.verb==="резать"&&V.kind==="part"?P.cutter.weldInfo(V):null,Ie=Te&&!Te.why&&Te.with!=="world"&&Math.hypot(...Te.at.map((C,A)=>C-V.at[A]))<.05;return{text:`${pe} - ${we.cutv[Ne.verb]}${Ie?" · "+we.seamHere:""}`}}function te(V){if(v!=="cut"||b!=="cut"||!V)return[];const{sys:Z}=u,L=[];if(V.kind==="bolt"||V.kind==="plate"){const P=Z.panels.view(V.id);if(P.plate==="on"&&!P.seated)for(let $=0;$<4;$++)P.bolts[$]||L.push({at:Z.boltAt(V.id,$),hot:V.kind==="bolt"?V.i===$:$===P.bolts.findIndex(we=>!we)})}else if(V.kind==="part"){const P=Z.cutter.nearJoint(V.id,V.at);for(const $ of Z.cutter.jointsOf(V.id))if(Z.cutter.jointKind($)!=="seam"||$===P)for(const we of Z.cutter.spots($))L.push({at:we,hot:$===P})}return L}let j="grip",_e={text:""},oe="",ye=-1;const de=V=>{const Z=u.sys.usable(V);return Z?p.L.v[Z]:""},Pe={frame:[],phys:[],gap:[]},Ue=(V,Z)=>{V.push(Z),V.length>240&&V.shift()},se=V=>{if(!V.length)return 0;const Z=V.slice().sort((L,P)=>L-P);return Z[Math.floor(.95*(Z.length-1))]},ze=8,Be={cut:null,blast:null};let Ye=0;function We(V,Z){const L=u.sys.S;for(;Ye<L.evN;Ye++){const P=L.events[L.events.length-(L.evN-Ye)];if(!P)continue;const $=P.kind==="explode"?"blast":P.kind==="joint_cut"||P.kind==="split"?"cut":"";$&&(Be[$]={until:L.t+ze,f:Be[$]&&L.t<Be[$].until?Be[$].f:[],p:Be[$]&&L.t<Be[$].until?Be[$].p:[]})}for(const P of Object.values(Be))P&&L.t<P.until&&P.f.length<2e3&&(P.f.push(V),P.p.push(Z))}let Ze=0,mt=-9;const Qe=V=>{p.msg(V),mt=u.sys.S.t};function gt(){const V=u.sys.S,Z=p.L;for(Ze>V.evN&&(Ze=0);Ze<V.evN;Ze++){const L=V.events[V.events.length-(V.evN-Ze)];L&&(L.kind==="seam_broke"?Qe(Z.broke):L.kind==="fall"?Qe(Z.fell.replace("{h}",L.h.toFixed(1)).replace("{d}",L.dmg)):L.kind==="death"?Qe(L.cause==="fall"?Z.died:Z.dying):L.kind==="exit"?_?p.done(V.t,_.path()||"other"):Qe(Z.exit):L.kind==="ride_off"?Qe(Z.ride):L.kind==="cut_short"&&!L.why?Qe(Z.short):L.kind==="cut_refused"?Qe(Z.refuse[L.why]||L.why):L.kind==="cut_error"&&Qe(Z.refuse.сбой))}mt>-5&&(V.t-mt>2.5||V.t<mt)&&(p.msg(""),mt=-9),p.hp(V.hp),p.carry(!!V.held&&!V.drag)}function xt(V){if(!u)return;const{sys:Z,pl:L}=u;h.frame(I,D),T.sense(I),p.noteOpen&&((I.press.has("e")||I.fireNew)&&p.note(""),I.press.clear(),I.fire=!1);for(const ve of T.modes(I,v))v=ve,p.tool(v,b);L.input.forward=I.fwd||0,L.input.strafe=I.strafe||0,L.input.jump=I.press.has("jump"),L.input.crouch=!!I.crouch,L.input.crawl=!!I.crawl;const P=Z.burden(),$=Z.S.stun>0;L.speed=(I.run?5.2:3.2)*P.speed*($?.25:1),L.jumpH=pd.jumpH*P.jump,$&&(L.input.jump=!1),Fe(V);const we=z(L),pe=X(L);if(y=v!=="cut"?Z.aimGrip(we,pe,2.3):b==="weld"?Z.aimWeld(we,pe,2.6):Z.aim(we,pe,2.6),I.press.has("e")&&Z.use(y)==="запись"){const ue=u.C.prefabOf[y.id];p.note((u.room.texts[Es]||u.room.texts.ru)[ue.text])}const ke=T.grip(I,{able:v==="grip"&&!p.noteOpen,holding:!!(Z.S.held||Z.S.noteHeld),t:Z.S.t});I.fireNew&&(j=v);const Ne=()=>Z.S.noteHeld?Z.notes.stick(y,pe):Z.drop();ke==="take"?Z.grab(y)&&T.took(Z.S.t):ke==="drop"&&j==="grip"&&Ne();const Te=T.throw(I,{holding:!!(Z.S.held||Z.S.noteHeld),t:Z.S.t});Te&&(Z.S.noteHeld?Ne():Z.throwHeld(pe,Te)),Z.S.firing=T.cutting(I,v)&&b==="cut";const Ie=T.cutting(I,v)&&(y||b==="weld"&&Z.S.held)?Z.cut(y,V,{o:we,d:pe},b):"",C=Z.step(V,L);_&&_.frame(V,L,m),Ue(Pe.phys,C),gt(),I.press.clear();const A=!!(y&&Z.doorOf(y)&&!Z.isOn(Z.doorOf(y))),B=N(y),J=de(y),ee=Z.canGrab(y),xe=[y&&y.kind+y.id+(y.i??""),v,b,Z.S.held,Z.S.drag].join("|");return(xe!==oe||Z.S.t-ye>.1||Z.S.t<ye)&&(_e=H(y,we,pe),oe=xe,ye=Z.S.t),p.target(_e.text.replace(/\{([RF])\}/g,(ve,ue)=>p.L[(h.device==="touch"?"touch":"key")+ue]),J,A,_e.no),u.view.marks(te(y)),p.touch.update({act:J?"e":ee?"grip":y&&Z.canCut(y)?"cut":"",text:J||(ee?B:""),hold:!1,ring:0,held:!!(Z.S.held||Z.S.noteHeld),ladder:!1,heat:0,over:!1,kickCd:0,slow:y&&y.kind==="bolt"?.55:1,hp:1}),p.bar(Ie?Z.S.stroke?Z.S.stroke.prog:Z.progress(y):0),p.flash(Z.S.flash),C}function Fe(V){const{sys:Z,pl:L}=u,P=Z.playerCol(L);if(p_(L,P.col,V,P.extra,P.soft),L.kx||L.kz){const $=L.x,we=L.z;L.x+=L.kx*V,L.z+=L.kz*V,Na(L,$,we,[P.col.boxes,P.extra],[],Rn.r,pe=>pe.y1>L.y+Rn.step&&pe.y0<L.y+L.h),L.kx*=Math.pow(.05,V),L.kz*=Math.pow(.05,V)}}function qe(V){if(!u)return;const{pl:Z,view:L}=u,P=z(Z);return ri(P[0],P[1],P[2],a.position),Ws(P[2],a.quaternion).multiply(new Pn().setFromEuler(new Hn(Z.pitch,Z.yaw,0,"YXZ"))),L.update(u.sys,V,P,Z),e.info.reset(),f.render(),e.info.render}function et(){const V=u.sys.S,Z=V.last,L=V.work;let P="";return Z&&(P+=`
последнее: ${Z.what} · ${N({kind:"part",id:Z.id})||Z.id} (${Z.id})${Z.pts?` · точек ${Z.pts}`:""}${Z.cells?`, ячеек ${Z.cells}`:""} -> ${Z.out||"?"} · ${Z.ms} мс, шагов ${Z.n} · ${(V.t-Z.t).toFixed(0)} с назад`),L&&L.ms>8&&(P+=`
расчёт: ${L.what} ${L.ms.toFixed(1)} мс, шагов ${L.n}`),nt.n&&(P+=`
ошибка кадра (${nt.n}): ${nt.msg}`),P}const nt={n:0,msg:""},Je=V=>{nt.n++,nt.msg=String(V&&V.message||V).slice(0,120),Ri.dataset.roomFault=nt.n,nt.n<5&&console.error("[room] кадр:",V)};let bt=0,Ae=0,Ve=0,lt=0;function ct(V){if(Ae++,V-bt<500)return;Ve=Ae*1e3/(V-bt),Ae=0,bt=V;const Z=u.phys.stats(),L=u.view.stats(),P=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" МБ":"н/д",$=(pe,ke)=>{const Ne=Be[pe];return Ne&&Ne.f.length?`
после ${ke} (${ze} с): кадр p95 ${se(Ne.f).toFixed(1)}, худший ${Math.max(...Ne.f).toFixed(1)} мс; физика p95 ${se(Ne.p).toFixed(2)}, худший ${Math.max(...Ne.p).toFixed(2)} мс`:""},we=`${u.room.id} · ${ha} · ${Gi}
кадр ${Ve.toFixed(0)} к/с, p95 ${se(Pe.frame).toFixed(1)} мс · физика p95 ${se(Pe.phys).toFixed(2)} мс
тела: не спят ${Z.awake}, спят ${Z.asleep} из ${Z.total} · куски ${u.sys.S.pieces.size} (ячеек ${u.sys.cutter.cellCount()}), запас ${u.sys.cutter.load().toFixed(1)} из ${u.sys.cutter.cap}, слито ${u.sys.S.merged.length}${et()}
вызовы ${lt}, треуг. ${L.tris}, память ${P}, геом. ${e.info.memory.geometries}, текст. ${e.info.memory.textures}
кадр в кадр p95 ${se(Pe.gap).toFixed(1)} мс, экран ${innerWidth}x${innerHeight} x${devicePixelRatio.toFixed(2)}${$("cut","реза")}${$("blast","взрыва")}`;p.fps(we),Ri.dataset.roomFps=Ve.toFixed(1)}const ne=fn.get("src");u=await M(ne&&/^[a-z0-9_./-]+\.json$/i.test(ne)&&!ne.includes("..")?await(await fetch(ne,{cache:"no-store"})).json():await Hb(Ib));{const V=pb({C:u.C,S:u.sys.S,lifts:u.sys.lifts||null,mut:os}),Z=V.known&&!os.has("notel")&&xb(location,{bench:co})&&mb({cfg:gb(),dev:Aa?"touch":"pc",tier:Gi});V.on&&(_=V,_.onSend=(L,P)=>{g=L,Z&&Z(L,P)},Z&&addEventListener("pagehide",()=>_.finish("leave"))),Ri.dataset.roomTel=_?Z?"on":"local":"off"}p.note("");let Lt=performance.now(),pt=Lt,yt=0;if(!co&&!xd){const V=Z=>{const L=!os.has("noloopguard");L&&requestAnimationFrame(V);const P=Math.min(.05,(Z-Lt)/1e3);Lt=Z;const $=performance.now();Ue(Pe.gap,Z-pt),pt=Z;let we=0;try{we=xt(P),yt+=P;const ke=qe(yt);lt=ke?ke.calls:0}catch(ke){if(!L)throw ke;Je(ke)}const pe=performance.now()-$;if(Ue(Pe.frame,pe),We(pe,we||0),m=pe,gd)try{ct(Z)}catch(ke){Je(ke)}L||requestAnimationFrame(V)};requestAnimationFrame(V)}const Ke=1/60,Tt={get id(){return u&&u.room.id},tel(){return _?{path:_.path(),sent:g,now:_.packet(_.path()||"none")}:null},state(){const V=u.sys.S;return{id:u.room.id,phys:ha,tier:Gi,t:+V.t.toFixed(2),player:{x:+u.pl.x.toFixed(3),y:+u.pl.y.toFixed(3),ground:u.pl.ground,z:+u.pl.z.toFixed(3),yaw:+u.pl.yaw.toFixed(3),pitch:+u.pl.pitch.toFixed(3),crouch:!!u.pl.crouch,crawl:!!u.pl.crawl,eye:+u.pl.eye.toFixed(3)},tool:v,held:V.held,target:y&&{kind:y.kind,id:y.id},lit:u.C.lights.map(Z=>[Z.id,u.sys.isOn(Z.id)]),joints:[...V.joints.keys()],cables:[...V.cablesCut],windows:[...V.windows].map(([Z,L])=>[Z,L.broken]),p:+V.p.toFixed(3),doors:[...V.doors].map(([Z,L])=>[Z,+L.open.toFixed(2)]),hp:+V.hp.toFixed(1),stun:+V.stun.toFixed(2),exit:V.exit,anchored:[...V.anchored],strain:V.strain,pieces:[...V.pieces.keys()],merged:V.merged.map(Z=>Z.id),noteHeld:V.noteHeld,notes:[...V.notes.values()].map(Z=>[Z.id,Z.on]),panels:u.C.panels.map(Z=>[Z.id,u.sys.panels.view(Z.id).plate]),burned:V.burned,ejected:V.ejected,deaths:V.deaths,events:V.events.slice(-40),bodies:u.phys.stats()}},put(V,Z){const L=u.pl;if(L.x=V[0],L.z=V[1],L.y=V[2]||0,L.vy=0,L.ground=!V[2],u.sys.S.peak=null,Z){const P=z(L),$=[Z[0]-P[0],Z[1]-P[1],Z[2]-P[2]];L.yaw=Math.atan2(-$[0],-$[2]),L.pitch=Math.atan2($[1],Math.hypot($[0],$[2]))}return Tt.aim()},frameIn(V){const Z=u.pl;V.yaw!==void 0&&(Z.yaw=V.yaw),V.pitch!==void 0&&(Z.pitch=V.pitch),V.tool&&V.tool!==v&&(v=V.tool,p.tool(v,b)),V.mode&&V.mode!==b&&E(V.mode),V.turn&&u.sys.turnHeld(Z);const L={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",crouch:"KeyC"};for(const $ in L)V[$]?h.keyDown(L[$]):h.keyUp(L[$]);V.jump&&h.press("jump"),V.use&&h.press("interact");const P=I.fire;I.fire=!!V.fire,V.fire&&!P&&I.press.add("fire"),xt(Ke),yt+=Ke},frameEnd(){for(const V of["KeyW","KeyS","KeyA","KeyD","KeyC"])h.keyUp(V);I.fire=!1},aim(){return y=u.sys.aim(z(u.pl),X(u.pl),v==="cut"?2.6:2.3),y&&{kind:y.kind,id:y.id,t:+y.t.toFixed(2),i:y.i}},tool(V,Z){return v=V,Z&&(b=Z),p.tool(V,b),v},act(V,Z=0){const L=()=>z(u.pl),P=()=>X(u.pl);if(V==="cut"){v="cut";let $=0;for(let we=0;we<Math.round(Z/Ke);we++)y=u.sys.aim(L(),P(),2.6),y&&(u.sys.cut(y,Ke,{o:L(),d:P()},b),$++),u.sys.step(Ke,u.pl);return $}return V==="grab"?(v="grip",y=u.sys.aimGrip(L(),P(),2.3),u.sys.grab(y)):V==="use"?(y=u.sys.aim(L(),P(),2.3),u.sys.use(y)):V==="throw"?u.sys.throwHeld(P(),Z||1):null},advance(V){const Z=Math.round(V/1e3/Ke);for(let L=0;L<Z;L++)u.pl.input.forward=0,u.pl.input.strafe=0,u.pl.input.jump=!1,Fe(Ke),u.sys.step(Ke,u.pl);return yt+=Z*Ke,Z},drive(V,Z={}){const L=Math.max(1,Math.round(V/1e3/Ke)),P={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",crouch:"KeyC"},$=Object.keys(P).filter(pe=>Z[pe]);for(const pe of $)h.keyDown(P[pe]);Z.fire&&(I.fire=!0,I.press.add("fire"));for(const pe of Z.press||[])h.press(pe);const we=pe=>{const ke=z(u.pl),Ne=[pe[0]-ke[0],pe[1]-ke[1],pe[2]-ke[2]];u.pl.yaw=Math.atan2(-Ne[0],-Ne[2]),u.pl.pitch=Math.atan2(Ne[1],Math.hypot(Ne[0],Ne[2]))};for(let pe=0;pe<L;pe++){if(Z.from){const ke=L>1?pe/(L-1):1;we(Z.to?Z.from.map((Ne,Te)=>Ne+(Z.to[Te]-Ne)*ke):Z.from)}xt(Ke)}for(const pe of $)h.keyUp(P[pe]);return Z.fire&&(I.fire=!1),yt+=L*Ke,L},frame(){const V=qe(yt);return{calls:V.calls,triangles:V.triangles}},frameFrom(V,Z){const L=u.pl;Tt.ghost||(Tt.ghost=new Ut(new Ga(.26,.78,6,16),new wn({color:14263361,roughness:.5,emissive:3810308})),r.add(Tt.ghost));const P=Tt.ghost;P.visible=!0,ri(L.x,L.y+.65,L.z,P.position),Ws(L.z,P.quaternion),u.view.update(u.sys,yt,V,L),ri(V[0],V[1],V[2],a.position);const $=ri(Z[0],Z[1],Z[2],new ie);a.up.set(0,1,0).applyQuaternion(Ws(V[2])),a.lookAt($),e.info.reset(),f.render(),P.visible=!1,a.up.set(0,1,0)},idFrame(){u.view.batch.off(),u.view.idOnly(!0);try{return Tt.idFrameRaw()}finally{u.view.idOnly(!1),u.view.batch.on()}},idFrameRaw(){const V=u.view.keyMeshes(),Z=[],L=[...V.keys()],P=new Map;r.traverse(A=>{(A.isMesh||A.isInstancedMesh)&&Z.push([A,A.material,A.visible])});const $=new ms({color:0});for(const[A]of Z)A.material=$;L.forEach((A,B)=>{const J=new Pt().setHSL(B/L.length,1,.5),ee=new ms({color:J});P.set(A,J);for(const xe of V.get(A))xe.visible&&(xe.material=ee)});const we=r.fog;r.fog=null;const pe=new at;e.getDrawingBufferSize(pe);const ke=new jn(Math.max(1,pe.x>>1),Math.max(1,pe.y>>1));e.setRenderTarget(ke),e.setClearColor(0,1),e.clear();const Ne=z(u.pl);ri(Ne[0],Ne[1],Ne[2],a.position),Ws(Ne[2],a.quaternion).multiply(new Pn().setFromEuler(new Hn(u.pl.pitch,u.pl.yaw,0,"YXZ"))),u.view.update(u.sys,yt,Ne,u.pl);for(const[A]of Z)A.isMesh&&A.material===$&&A.material.transparent&&(A.visible=!1);e.render(r,a);const Te=new Uint8Array(ke.width*ke.height*4);e.readRenderTargetPixels(ke,0,0,ke.width,ke.height,Te),e.setRenderTarget(null),ke.dispose(),r.fog=we;for(const[A,B,J]of Z)A.material=B,A.visible=J;const Ie=Object.fromEntries(L.map(A=>[A,0])),C=L.map(A=>P.get(A)).map(A=>[A.r*255,A.g*255,A.b*255]);for(let A=0;A<Te.length;A+=4){if(Te[A]+Te[A+1]+Te[A+2]<30)continue;let B=-1,J=1e9;C.forEach((ee,xe)=>{const ve=Math.abs(ee[0]-Te[A])+Math.abs(ee[1]-Te[A+1])+Math.abs(ee[2]-Te[A+2]);ve<J&&(J=ve,B=xe)}),B>=0&&J<60&&Ie[L[B]]++}return{px:Ie,total:ke.width*ke.height}},passCalls(){qe(yt),e.info.reset(),e.setRenderTarget(null);const V=[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate];e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1;for(const L of u.view.pool.spots)L.shadow.needsUpdate=!1;e.render(r,a),[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate]=V;const Z={calls:e.info.render.calls,triangles:e.info.render.triangles};return qe(yt),Z},weldMany(V,Z=10){const L=u.sys,P=L.cutter,$=L.phys,we=L.S,[pe,ke,Ne]=u.C.size;Tt.cutMany(V+Z);const Te=[...we.pieces.keys()].sort((ee,xe)=>Math.max(...$.half(ee))-Math.max(...$.half(xe))),Ie=Te.length&&V>30?.5:.8,C=Math.floor((pe-.8)/Ie),A=Math.floor((Ne-.8)/Ie);for(const ee of Te)for(const xe of P.jointsOf(ee))L.cutJoint(xe.id);u.sys.step(Ke,null);let B=0,J=0;for(const ee of Te){if(J>=V||B>=C*A)break;const xe=$.half(ee),ve=.6+B%C*Ie,ue=.6+Math.floor(B/C)*Ie,Re=$.pose(ee);B++,$.setPose(ee,[ve,ke-xe[1]-.004,ue],[0,0,0,1],!1);let Se={};for(let Xe=0;Xe<70&&!Se.id&&!Se.why;Xe++)Se=P.weld({kind:"part",id:ee,at:[ve,ke-.001,ue]},Ke),we.t+=Ke;Se.id?J++:$.setPose(ee,Re.p,Re.q,!1)}return L.anchors(!0),J},stripRoom(V=10,Z=3,L=!0){const P=u.sys,$=P.phys,we=P.S,pe=P.tiles,ke={panels:0,holes:0,breach:!1},Ne=A=>{for(let J=0;J<4;J++)P.panels.cut(A.id,J,99);P.grab({kind:"plate",id:A.id});const B=we.held;B&&(P.letGo(),$.setPose(B,[1.5+ke.panels%5*1.05,.05+.03*Math.floor(ke.panels/5),3.2],[0,0,0,1],!1),ke.panels++)},Te=pe.filter(A=>!A.hull&&A.u1-A.u0>.9&&A.v1-A.v0>.9),Ie=["W","N","E","F","C","S"].flatMap(A=>Te.filter(B=>B.side===A).slice(0,2));for(const A of Ie)ke.panels<V&&Ne(A);const C=(A,B,J,ee,xe)=>[...Array(10).keys()].map(ve=>{const ue=ve/10*Math.PI*2;return[Math.cos(ue)*xe,Math.sin(ue)*xe]});for(const A of["sheet1","table.top","door_a.door","cupboard.leaf0","cupboard.l"]){if(ke.holes>=Z||!$.has(A))continue;const B=$.half(A),J=B.indexOf(Math.min(...B)),ee=[0,0,0];ee[J]=1;const xe=[0,0,0];xe[J]=B[J];const ve=Math.min(...B.filter((ue,Re)=>Re!==J))*.55;P.cutter.holeAt(A,ee,xe,C(0,0,0,0,ve))&&ke.holes++}if(L){const A=pe.find(B=>B.hull&&we.openTiles.includes(B.tileOf));A&&(P.blowHull(A.id),ke.breach=!0)}return ke},stats(){const V=u.phys.stats(),Z=u.view.stats();return{phys:ha,tier:Gi,bodies:V,tris:Z.tris,meshes:Z.meshes,batches:Z.batches,members:Z.members,doubled:Z.doubled,plan:Z.plan,planN:Z.planN,buildMs:+u.buildMs.toFixed(1),geometries:e.info.memory.geometries,textures:e.info.memory.textures,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null,physP95:+se(Pe.phys).toFixed(3),frameP95:+se(Pe.frame).toFixed(2),fps:Ve?+Ve.toFixed(1):null}},nan(){const V=[];return r.updateMatrixWorld(!0),r.traverse(Z=>{Z.matrixWorld.elements.some(L=>!Number.isFinite(L))&&V.push(Z.type+":"+(Z.userData.part||Z.userData.door||Z.userData.hatch||Z.name||""))}),{objects:V.slice(0,20),cam:a.matrixWorld.elements.every(Number.isFinite),lights:u.view.pool.spots.concat(u.view.pool.points).map(Z=>[+Z.intensity.toFixed(2),Z.position.toArray().every(Number.isFinite)])}},gl(){return{lost:t.lost,restored:t.restored,programs:(e.info.programs||[]).length,shadows:u.view.pool.spots.map(V=>V.shadow.needsUpdate),calls:lt}},perfReset(){Pe.frame.length=0,Pe.phys.length=0},perfRun(V=120){const Z=[];for(let L=0;L<V;L++)xt(Ke),yt+=Ke,Z.push(Pe.phys[Pe.phys.length-1]);return{physP95:+se(Z).toFixed(3),physMax:+Math.max(...Z).toFixed(3)}},frameRun(V=10){const Z=[],L=[],P=e.getContext(),$=new Uint8Array(4);for(let pe=0;pe<V;pe++){const ke=performance.now();xt(Ke),yt+=Ke;const Ne=qe(yt);L.push(performance.now()-ke),P.readPixels(0,0,1,1,P.RGBA,P.UNSIGNED_BYTE,$),Z.push(performance.now()-ke),lt=Ne.calls}const we=Z.slice().sort((pe,ke)=>pe-ke);return{frameP95:+se(Z).toFixed(1),frameP50:+we[Math.floor(V/2)].toFixed(1),cpuP50:+L.slice().sort((pe,ke)=>pe-ke)[Math.floor(V/2)].toFixed(1),cpuP95:+se(L).toFixed(1),calls:lt}},cutMany(V){const Z=u.sys.cutter,L=u.sys.phys,P=u.sys.S;for(let $=0;$<400&&P.pieces.size<V;$++){const we=L.bodies().filter(ke=>Z.canSplit(ke)).map(ke=>({id:ke,h:L.half(ke)})).sort((ke,Ne)=>Ne.h[0]*Ne.h[1]*Ne.h[2]-ke.h[0]*ke.h[1]*ke.h[2]);if(!we.length)break;let pe=!1;for(const{id:ke,h:Ne}of we){const Te=Ne.indexOf(Math.max(...Ne)),Ie=[.25,.2,.15];if(Ie[Te]=1,Z.splitPart(ke,Ie,0)){pe=!0;break}}if(!pe)break}return P.pieces.size},snapshot(){return JSON.stringify(u.sys.snapshot())},async reload(V){const Z=u.room,L={x:u.pl.x,z:u.pl.z,yaw:u.pl.yaw,pitch:u.pl.pitch},P=performance.now();R();const $=performance.now();return u=await M(Z,V?JSON.parse(V):null),Object.assign(u.pl,L),qe(yt),{unloadMs:+($-P).toFixed(1),loadMs:+(performance.now()-$).toFixed(1)}},fpsNow(){return bt=-1e9,Ae=Math.max(Ae,1),ct(performance.now()),document.getElementById("rfps").textContent},hud:()=>({target:document.getElementById("rtgt").textContent,hint:document.getElementById("rhint").hidden?"":document.getElementById("rhint").textContent,note:document.getElementById("rnote").hidden?"":document.getElementById("rnotet").textContent,msg:document.getElementById("rmsg").hidden?"":document.getElementById("rmsg").textContent,fps:(document.getElementById("rfps")||{}).textContent||"",fault:nt.n}),sys:()=>u.sys,view:()=>u.view};if(window.__room=Tt,qe(0),Ri.dataset.room="ready",xd){const V=document.getElementById("rfps");V.hidden=!1,V.style.userSelect="text",V.style.pointerEvents="auto";const Z=u.pl,L=Z.yaw;await vb({renderer:e,scene:r,camera:a,post:f,el:V,roomId:u.room.id,tier:Gi,dprMax:devicePixelRatio,frames:Math.max(1,Math.min(30,parseInt(fn.get("pn")||"15",10)||15)),lights:[...u.view.pool.spots,...u.view.pool.points,c],views:["вход","назад"],pose:P=>{Z.yaw=P==="назад"?L+Math.PI:L,qe(yt)},renderScene:()=>qe(yt)})}}Gb().catch(Bb);
