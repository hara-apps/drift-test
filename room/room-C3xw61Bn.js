(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Zd="modulepreload",Qd=function(n,e){return new URL(n,e).href},qc={},qr=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let o=function(f){return Promise.all(f.map(p=>Promise.resolve(p).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=o(t.map(f=>{if(f=Qd(f,i),f in qc)return;qc[f]=!0;const p=f.endsWith(".css"),d=p?'[rel="stylesheet"]':"";if(i)for(let u=a.length-1;u>=0;u--){const v=a[u];if(v.href===f&&(!p||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const h=document.createElement("link");if(h.rel=p?"stylesheet":Zd,p||(h.as="script"),h.crossOrigin="",h.href=f,c&&h.setAttribute("nonce",c),document.head.appendChild(h),p)return new Promise((u,v)=>{h.addEventListener("load",u),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};const Ac="187",eh=0,$c=1,th=2,Qr=1,nh=2,$r=3,Ws=0,qn=1,ss=2,vr=0,eo=1,Yc=2,Kc=3,Jc=4,ih=5,pr=100,sh=101,rh=102,oh=103,ah=104,lh=200,ch=201,uh=202,fh=203,Wf=204,Xf=205,dh=206,hh=207,ph=208,mh=209,gh=210,xh=211,vh=212,_h=213,yh=214,El=0,Tl=1,Al=2,oo=3,Rl=4,Cl=5,Pl=6,kl=7,Rc=0,bh=1,Mh=2,qi=0,qf=1,$f=2,Yf=3,Kf=4,Jf=5,jf=6,Zf=7,Qf=300,br=301,ao=302,Pa=303,ka=304,Mr=1e3,os=1001,Ll=1002,Ln=1003,wh=1004,go=1005,Xn=1006,La=1007,as=1008,Kn=1009,ed=1010,td=1011,lo=1012,Cc=1013,Pi=1014,si=1015,ki=1016,Pc=1017,kc=1018,wr=1020,nd=35902,id=35899,sd=1021,rd=1022,ri=1023,Es=1026,Ss=1027,Lc=1028,wa=1029,Xs=1030,Ic=1031,Dc=1033,Zo=33776,Qo=33777,ea=33778,ta=33779,Il=35840,Dl=35841,zl=35842,Nl=35843,Ul=36196,Fl=37492,Ol=37496,Bl=37488,Gl=37489,fa=37490,Hl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,$l=37812,Yl=37813,Kl=37814,Jl=37815,jl=37816,Zl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,da=36285,lc=36286,Sh=3200,ha=0,Eh=1,Si="",kn="srgb",pa="srgb-linear",ma="linear",en="srgb",Ia=7680,Th=519,Ah=512,Rh=513,Ch=514,od=515,Ph=516,kh=517,ad=518,ld=519,Lh=35044,jc="300 es",Ai=2e3,co=2001;function Ih(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dh(){const n=ga("canvas");return n.style.display="block",n}const Zc={};function Qc(...n){const e="THREE."+n.shift();console.log(e,...n)}function cd(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Rt(...n){n=cd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Yt(...n){n=cd(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function na(...n){const e=n.join(" ");e in Zc||(Zc[e]=!0,Rt(...n))}function zh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Nh={[El]:El,[Al]:Pl,[Rl]:Rl,[oo]:Cl,[Tl]:Tl,[Pl]:Al,[kl]:kl,[Cl]:oo};class $s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Da=Math.PI/180,xa=180/Math.PI;function fo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function Uh(n,e){return(n%e+e)%e}function za(n,e,t){return(1-t)*n+t*e}function Fh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oh(n,e){if(e.constructor===Float32Array)return n;const t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Bh(n,e){if(e.constructor===Float32Array)return n;const t=zc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}class ht{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let c=i[s+0],o=i[s+1],f=i[s+2],p=i[s+3],d=r[a+0],h=r[a+1],u=r[a+2],v=r[a+3];if(p!==v||c!==d||o!==h||f!==u){let g=c*d+o*h+f*u+p*v;g<0&&(d=-d,h=-h,u=-u,v=-v,g=-g);let m=1-l;if(g<.9995){const w=Math.acos(g),P=Math.sin(w);m=Math.sin(m*w)/P,l=Math.sin(l*w)/P,c=c*m+d*l,o=o*m+h*l,f=f*m+u*l,p=p*m+v*l}else{c=c*m+d*l,o=o*m+h*l,f=f*m+u*l,p=p*m+v*l;const w=1/Math.sqrt(c*c+o*o+f*f+p*p);c*=w,o*=w,f*=w,p*=w}}e[t]=c,e[t+1]=o,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){const l=i[s],c=i[s+1],o=i[s+2],f=i[s+3],p=r[a],d=r[a+1],h=r[a+2],u=r[a+3];return e[t]=l*u+f*p+c*h-o*d,e[t+1]=c*u+f*d+o*p-l*h,e[t+2]=o*u+f*h+l*d-c*p,e[t+3]=f*u-l*p-c*d-o*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(i/2),f=l(s/2),p=l(r/2),d=c(i/2),h=c(s/2),u=c(r/2);switch(a){case"XYZ":this._x=d*f*p+o*h*u,this._y=o*h*p-d*f*u,this._z=o*f*u+d*h*p,this._w=o*f*p-d*h*u;break;case"YXZ":this._x=d*f*p+o*h*u,this._y=o*h*p-d*f*u,this._z=o*f*u-d*h*p,this._w=o*f*p+d*h*u;break;case"ZXY":this._x=d*f*p-o*h*u,this._y=o*h*p+d*f*u,this._z=o*f*u+d*h*p,this._w=o*f*p-d*h*u;break;case"ZYX":this._x=d*f*p-o*h*u,this._y=o*h*p+d*f*u,this._z=o*f*u-d*h*p,this._w=o*f*p+d*h*u;break;case"YZX":this._x=d*f*p+o*h*u,this._y=o*h*p+d*f*u,this._z=o*f*u-d*h*p,this._w=o*f*p-d*h*u;break;case"XZY":this._x=d*f*p-o*h*u,this._y=o*h*p-d*f*u,this._z=o*f*u+d*h*p,this._w=o*f*p+d*h*u;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],f=t[6],p=t[10],d=i+l+p;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-o)*h,this._z=(a-s)*h}else if(i>l&&i>p){const h=2*Math.sqrt(1+i-l-p);this._w=(f-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+o)/h}else if(l>p){const h=2*Math.sqrt(1+l-i-p);this._w=(r-o)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+f)/h}else{const h=2*Math.sqrt(1+p-i-l);this._w=(a-s)/h,this._x=(r+o)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,f=t._w;return this._x=i*f+a*l+s*o-r*c,this._y=s*f+a*c+r*l-i*o,this._z=r*f+a*o+i*c-s*l,this._w=a*f-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){const o=Math.acos(l),f=Math.sin(o);c=Math.sin(c*o)/f,t=Math.sin(t*o)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class oe{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*i),f=2*(l*t-r*s),p=2*(r*i-a*t);return this.x=t+c*o+a*p-l*f,this.y=i+c*f+l*o-r*p,this.z=s+c*p+r*f-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Na.copy(this).projectOnVector(e),this.sub(Na)}reflect(e){return this.sub(Na.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Na=new oe,eu=new Rn;class Dt{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o)}set(e,t,i,s,r,a,l,c,o){const f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],f=i[4],p=i[7],d=i[2],h=i[5],u=i[8],v=s[0],g=s[3],m=s[6],w=s[1],P=s[4],_=s[7],b=s[2],T=s[5],y=s[8];return r[0]=a*v+l*w+c*b,r[3]=a*g+l*P+c*T,r[6]=a*m+l*_+c*y,r[1]=o*v+f*w+p*b,r[4]=o*g+f*P+p*T,r[7]=o*m+f*_+p*y,r[2]=d*v+h*w+u*b,r[5]=d*g+h*P+u*T,r[8]=d*m+h*_+u*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8];return t*a*f-t*l*o-i*r*f+i*l*c+s*r*o-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8],p=f*a-l*o,d=l*c-f*r,h=o*r-a*c,u=t*p+i*d+s*h;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/u;return e[0]=p*v,e[1]=(s*o-f*i)*v,e[2]=(l*i-s*a)*v,e[3]=d*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-l*t)*v,e[6]=h*v,e[7]=(i*c-o*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){const c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new Dt,tu=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gh(){const n={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===en&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===en&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pa]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:en,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}const Vt=Gh();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Js;class Hh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Js===void 0&&(Js=ga("canvas")),Js.width=e.width,Js.height=e.height;const s=Js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ga("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vh=0;class Nc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Fa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}let Wh=0;const Oa=new oe;class Dn extends $s{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=os,s=os,r=Xn,a=as,l=ri,c=Kn,o=Dn.DEFAULT_ANISOTROPY,f=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=fo(),this.name="",this.source=new Nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case os:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case os:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Qf;Dn.DEFAULT_ANISOTROPY=1;class an{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,o=c[0],f=c[4],p=c[8],d=c[1],h=c[5],u=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(f-d)<.01&&Math.abs(p-v)<.01&&Math.abs(u-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+v)<.1&&Math.abs(u+g)<.1&&Math.abs(o+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(o+1)/2,_=(h+1)/2,b=(m+1)/2,T=(f+d)/4,y=(p+v)/4,E=(u+g)/4;return P>_&&P>b?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=T/i,r=y/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=y/r,s=E/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-u)*(g-u)+(p-v)*(p-v)+(d-f)*(d-f));return Math.abs(w)<.001&&(w=1),this.x=(g-u)/w,this.y=(p-v)/w,this.z=(d-f)/w,this.w=Math.acos((o+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ht(this.x,e.x,t.x),this.y=Ht(this.y,e.y,t.y),this.z=Ht(this.z,e.z,t.z),this.w=Ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ht(this.x,e,t),this.y=Ht(this.y,e,t),this.z=Ht(this.z,e,t),this.w=Ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xh extends $s{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends Xh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ud extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qh extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class qt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,l,c,o,f,p,d,h,u,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,c,o,f,p,d,h,u,v,g)}set(e,t,i,s,r,a,l,c,o,f,p,d,h,u,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=f,m[10]=p,m[14]=d,m[3]=h,m[7]=u,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){const d=a*f,h=a*p,u=l*f,v=l*p;t[0]=c*f,t[4]=-c*p,t[8]=o,t[1]=h+u*o,t[5]=d-v*o,t[9]=-l*c,t[2]=v-d*o,t[6]=u+h*o,t[10]=a*c}else if(e.order==="YXZ"){const d=c*f,h=c*p,u=o*f,v=o*p;t[0]=d+v*l,t[4]=u*l-h,t[8]=a*o,t[1]=a*p,t[5]=a*f,t[9]=-l,t[2]=h*l-u,t[6]=v+d*l,t[10]=a*c}else if(e.order==="ZXY"){const d=c*f,h=c*p,u=o*f,v=o*p;t[0]=d-v*l,t[4]=-a*p,t[8]=u+h*l,t[1]=h+u*l,t[5]=a*f,t[9]=v-d*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const d=a*f,h=a*p,u=l*f,v=l*p;t[0]=c*f,t[4]=u*o-h,t[8]=d*o+v,t[1]=c*p,t[5]=v*o+d,t[9]=h*o-u,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,h=a*o,u=l*c,v=l*o;t[0]=c*f,t[4]=v-d*p,t[8]=u*p+h,t[1]=p,t[5]=a*f,t[9]=-l*f,t[2]=-o*f,t[6]=h*p+u,t[10]=d-v*p}else if(e.order==="XZY"){const d=a*c,h=a*o,u=l*c,v=l*o;t[0]=c*f,t[4]=-p,t[8]=o*f,t[1]=d*p+v,t[5]=a*f,t[9]=h*p-u,t[2]=u*p-h,t[6]=l*f,t[10]=v*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($h,e,Yh)}lookAt(e,t,i){const s=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ms.crossVectors(i,Qn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ms.crossVectors(i,Qn)),ms.normalize(),xo.crossVectors(Qn,ms),s[0]=ms.x,s[4]=xo.x,s[8]=Qn.x,s[1]=ms.y,s[5]=xo.y,s[9]=Qn.y,s[2]=ms.z,s[6]=xo.z,s[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],f=i[1],p=i[5],d=i[9],h=i[13],u=i[2],v=i[6],g=i[10],m=i[14],w=i[3],P=i[7],_=i[11],b=i[15],T=s[0],y=s[4],E=s[8],L=s[12],I=s[1],z=s[5],D=s[9],W=s[13],U=s[2],K=s[6],ie=s[10],ee=s[14],Ee=s[3],le=s[7],_e=s[11],pe=s[15];return r[0]=a*T+l*I+c*U+o*Ee,r[4]=a*y+l*z+c*K+o*le,r[8]=a*E+l*D+c*ie+o*_e,r[12]=a*L+l*W+c*ee+o*pe,r[1]=f*T+p*I+d*U+h*Ee,r[5]=f*y+p*z+d*K+h*le,r[9]=f*E+p*D+d*ie+h*_e,r[13]=f*L+p*W+d*ee+h*pe,r[2]=u*T+v*I+g*U+m*Ee,r[6]=u*y+v*z+g*K+m*le,r[10]=u*E+v*D+g*ie+m*_e,r[14]=u*L+v*W+g*ee+m*pe,r[3]=w*T+P*I+_*U+b*Ee,r[7]=w*y+P*z+_*K+b*le,r[11]=w*E+P*D+_*ie+b*_e,r[15]=w*L+P*W+_*ee+b*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],f=e[2],p=e[6],d=e[10],h=e[14],u=e[3],v=e[7],g=e[11],m=e[15],w=c*h-o*d,P=l*h-o*p,_=l*d-c*p,b=a*h-o*f,T=a*d-c*f,y=a*p-l*f;return t*(v*w-g*P+m*_)-i*(u*w-g*b+m*T)+s*(u*P-v*b+m*y)-r*(u*_-v*T+g*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],f=e[10];return t*(a*f-l*o)-i*(r*f-l*c)+s*(r*o-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],f=e[8],p=e[9],d=e[10],h=e[11],u=e[12],v=e[13],g=e[14],m=e[15],w=t*l-i*a,P=t*c-s*a,_=t*o-r*a,b=i*c-s*l,T=i*o-r*l,y=s*o-r*c,E=f*v-p*u,L=f*g-d*u,I=f*m-h*u,z=p*g-d*v,D=p*m-h*v,W=d*m-h*g,U=w*W-P*D+_*z+b*I-T*L+y*E;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/U;return e[0]=(l*W-c*D+o*z)*K,e[1]=(s*D-i*W-r*z)*K,e[2]=(v*y-g*T+m*b)*K,e[3]=(d*T-p*y-h*b)*K,e[4]=(c*I-a*W-o*L)*K,e[5]=(t*W-s*I+r*L)*K,e[6]=(g*_-u*y-m*P)*K,e[7]=(f*y-d*_+h*P)*K,e[8]=(a*D-l*I+o*E)*K,e[9]=(i*I-t*D-r*E)*K,e[10]=(u*T-v*_+m*w)*K,e[11]=(p*_-f*T-h*w)*K,e[12]=(l*L-a*z-c*E)*K,e[13]=(t*z-i*L+s*E)*K,e[14]=(v*P-u*b-g*w)*K,e[15]=(f*b-p*P+d*w)*K,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,c=e.z,o=r*a,f=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,f*l+i,f*c-s*a,0,o*c-s*l,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,f=a+a,p=l+l,d=r*o,h=r*f,u=r*p,v=a*f,g=a*p,m=l*p,w=c*o,P=c*f,_=c*p,b=i.x,T=i.y,y=i.z;return s[0]=(1-(v+m))*b,s[1]=(h+_)*b,s[2]=(u-P)*b,s[3]=0,s[4]=(h-_)*T,s[5]=(1-(d+m))*T,s[6]=(g+w)*T,s[7]=0,s[8]=(u+P)*y,s[9]=(g-w)*y,s[10]=(1-(d+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=js.set(s[0],s[1],s[2]).length();const l=js.set(s[4],s[5],s[6]).length(),c=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);const o=1/a,f=1/l,p=1/c;return pi.elements[0]*=o,pi.elements[1]*=o,pi.elements[2]*=o,pi.elements[4]*=f,pi.elements[5]*=f,pi.elements[6]*=f,pi.elements[8]*=p,pi.elements[9]*=p,pi.elements[10]*=p,t.setFromRotationMatrix(pi),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,s,r,a,l=Ai,c=!1){const o=this.elements,f=2*r/(t-e),p=2*r/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s);let u,v;if(c)u=r/(a-r),v=a*r/(a-r);else if(l===Ai)u=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===co)u=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=f,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=p,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=v,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Ai,c=!1){const o=this.elements,f=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),h=-(i+s)/(i-s);let u,v;if(c)u=1/(a-r),v=a/(a-r);else if(l===Ai)u=-2/(a-r),v=-(a+r)/(a-r);else if(l===co)u=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=f,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=p,o[9]=0,o[13]=h,o[2]=0,o[6]=0,o[10]=u,o[14]=v,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const js=new oe,pi=new qt,$h=new oe(0,0,0),Yh=new oe(1,1,1),ms=new oe,xo=new oe,Qn=new oe,iu=new qt,su=new Rn;class On{constructor(e=0,t=0,i=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(Ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,o),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class fd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kh=0;const ru=new oe,Zs=new Rn,Ki=new qt,vo=new oe,kr=new oe,Jh=new oe,jh=new Rn,ou=new oe(1,0,0),au=new oe(0,1,0),lu=new oe(0,0,1),cu={type:"added"},Zh={type:"removed"},Qs={type:"childadded",child:null},Ba={type:"childremoved",child:null};class vn extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const e=new oe,t=new On,i=new Rn,s=new oe(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Dt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vo.copy(e):vo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(kr,vo,this.up):Ki.lookAt(vo,kr,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Ki),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zh),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Jh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let o=0,f=c.length;o<f;o++){const p=c[o];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),o=a(e.textures),f=a(e.images),p=a(e.shapes),d=a(e.skeletons),h=a(e.animations),u=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),u.length>0&&(i.nodes=u)}return i.object=s,i;function a(l){const c=[];for(const o in l){const f=l[o];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vn.DEFAULT_UP=new oe(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Os extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qh={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),m=this._getHandJoint(o,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const f=o.joints["index-finger-tip"],p=o.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,u=.005;o.inputState.pinching&&d>h+u?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=h-u&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qh)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Os;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class St{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Vt.workingColorSpace){if(e=Uh(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ha(a,r,e+1/3),this.g=Ha(a,r,e),this.b=Ha(a,r,e-1/3)}return Vt.colorSpaceToWorking(this,s),this}setStyle(e,t=kn){function i(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){const i=dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return Vt.workingToColorSpace(Nn.copy(this),e),Math.round(Ht(Nn.r*255,0,255))*65536+Math.round(Ht(Nn.g*255,0,255))*256+Math.round(Ht(Nn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(Nn.copy(this),t);const i=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let c,o;const f=(l+a)/2;if(l===a)c=0,o=0;else{const p=a-l;switch(o=f<=.5?p/(a+l):p/(2-a-l),a){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=o,e.l=f,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=kn){Vt.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,i=Nn.g,s=Nn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(_o);const i=za(gs.h,_o.h,t),s=za(gs.s,_o.s,t),r=za(gs.l,_o.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new St;St.NAMES=dd;class Uc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(e),this.density=t}clone(){return new Uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hd extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new oe,Ji=new oe,Va=new oe,ji=new oe,er=new oe,tr=new oe,uu=new oe,Wa=new oe,Xa=new oe,qa=new oe,$a=new an,Ya=new an,Ka=new an;class Ei{constructor(e=new oe,t=new oe,i=new oe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mi.subVectors(s,t),Ji.subVectors(i,t),Va.subVectors(e,t);const a=mi.dot(mi),l=mi.dot(Ji),c=mi.dot(Va),o=Ji.dot(Ji),f=Ji.dot(Va),p=a*o-l*l;if(p===0)return r.set(0,0,0),null;const d=1/p,h=(o*c-l*f)*d,u=(a*f-l*c)*d;return r.set(1-h-u,u,h)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,a,l,c){return this.getBarycoord(e,t,i,s,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ji.x),c.addScaledVector(a,ji.y),c.addScaledVector(l,ji.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return $a.setScalar(0),Ya.setScalar(0),Ka.setScalar(0),$a.fromBufferAttribute(e,t),Ya.fromBufferAttribute(e,i),Ka.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($a,r.x),a.addScaledVector(Ya,r.y),a.addScaledVector(Ka,r.z),a}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Ji.subVectors(e,t),mi.cross(Ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Ei.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,l;er.subVectors(s,i),tr.subVectors(r,i),Wa.subVectors(e,i);const c=er.dot(Wa),o=tr.dot(Wa);if(c<=0&&o<=0)return t.copy(i);Xa.subVectors(e,s);const f=er.dot(Xa),p=tr.dot(Xa);if(f>=0&&p<=f)return t.copy(s);const d=c*p-f*o;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(i).addScaledVector(er,a);qa.subVectors(e,r);const h=er.dot(qa),u=tr.dot(qa);if(u>=0&&h<=u)return t.copy(r);const v=h*o-c*u;if(v<=0&&o>=0&&u<=0)return l=o/(o-u),t.copy(i).addScaledVector(tr,l);const g=f*u-h*p;if(g<=0&&p-f>=0&&h-u>=0)return uu.subVectors(r,s),l=(p-f)/(p-f+(h-u)),t.copy(s).addScaledVector(uu,l);const m=1/(g+v+d);return a=v*m,l=d*m,t.copy(i).addScaledVector(er,a).addScaledVector(tr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ci{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),bo.subVectors(this.max,Lr),nr.subVectors(e.a,Lr),ir.subVectors(e.b,Lr),sr.subVectors(e.c,Lr),xs.subVectors(ir,nr),vs.subVectors(sr,ir),Ps.subVectors(nr,sr);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-Ps.z,Ps.y,xs.z,0,-xs.x,vs.z,0,-vs.x,Ps.z,0,-Ps.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-Ps.y,Ps.x,0];return!Ja(t,nr,ir,sr,bo)||(t=[1,0,0,0,1,0,0,0,1],!Ja(t,nr,ir,sr,bo))?!1:(Mo.crossVectors(xs,vs),t=[Mo.x,Mo.y,Mo.z],Ja(t,nr,ir,sr,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],gi=new oe,yo=new Ci,nr=new oe,ir=new oe,sr=new oe,xs=new oe,vs=new oe,Ps=new oe,Lr=new oe,bo=new oe,Mo=new oe,ks=new oe;function Ja(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ks.fromArray(n,r);const l=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),c=e.dot(ks),o=t.dot(ks),f=i.dot(ks);if(Math.max(-Math.max(c,o,f),Math.min(c,o,f))>l)return!1}return!0}const xn=new oe,wo=new ht;let ep=0;class mn extends $s{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?zc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Oh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bh(e,this.array)}}class pd extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class md extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Pt extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const tp=new Ci,Ir=new oe,ja=new oe;class cs{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):tp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);const t=Ir.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(ja)),this.expandByPoint(Ir.copy(e.center).sub(ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let np=0;const ai=new qt,Za=new vn,rr=new oe,ei=new Ci,Dr=new Ci,En=new oe;class pn extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ih(e)?md:pd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Dt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return Za.lookAt(e),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];Dr.setFromBufferAttribute(l),this.morphTargetsRelative?(En.addVectors(ei.min,Dr.min),ei.expandByPoint(En),En.addVectors(ei.max,Dr.max),ei.expandByPoint(En)):(ei.expandByPoint(Dr.min),ei.expandByPoint(Dr.max))}ei.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){const l=t[r],c=this.morphTargetsRelative;for(let o=0,f=l.count;o<f;o++)En.fromBufferAttribute(l,o),c&&(rr.fromBufferAttribute(e,o),En.add(rr)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[],o=new Uint8Array(i.count);for(let L=0;L<i.count;L++)l[L]=new oe,c[L]=new oe;const f=new oe,p=new oe,d=new oe,h=new ht,u=new ht,v=new ht,g=new oe,m=new oe;function w(L,I,z){o[L]=o[I]=o[z]=1,f.fromBufferAttribute(i,L),p.fromBufferAttribute(i,I),d.fromBufferAttribute(i,z),h.fromBufferAttribute(r,L),u.fromBufferAttribute(r,I),v.fromBufferAttribute(r,z),p.sub(f),d.sub(f),u.sub(h),v.sub(h);const D=1/(u.x*v.y-v.x*u.y);isFinite(D)&&(g.copy(p).multiplyScalar(v.y).addScaledVector(d,-u.y).multiplyScalar(D),m.copy(d).multiplyScalar(u.x).addScaledVector(p,-v.x).multiplyScalar(D),l[L].add(g),l[I].add(g),l[z].add(g),c[L].add(m),c[I].add(m),c[z].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let L=0,I=P.length;L<I;++L){const z=P[L],D=z.start,W=z.count;for(let U=D,K=D+W;U<K;U+=3)w(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new oe,b=new oe,T=new oe,y=new oe;function E(L){T.fromBufferAttribute(s,L),y.copy(T);const I=l[L];_.copy(I),_.sub(T.multiplyScalar(T.dot(I))).normalize(),b.crossVectors(y,I);const D=b.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,D)}for(let L=0,I=i.count;L<I;++L)o[L]&&E(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new oe,r=new oe,a=new oe,l=new oe,c=new oe,o=new oe,f=new oe,p=new oe;if(e)for(let d=0,h=e.count;d<h;d+=3){const u=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,u),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),l.fromBufferAttribute(i,u),c.fromBufferAttribute(i,v),o.fromBufferAttribute(i,g),l.add(f),c.add(f),o.add(f),i.setXYZ(u,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(l,c){const o=l.array,f=l.itemSize,p=l.normalized,d=new o.constructor(c.length*f);let h=0,u=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?h=c[v]*l.data.stride+l.offset:h=c[v]*f;for(let m=0;m<f;m++)d[u++]=o[h++]}return new mn(d,f,p)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],o=e(c,i);t.setAttribute(l,o)}const r=this.morphAttributes;for(const l in r){const c=[],o=r[l];for(let f=0,p=o.length;f<p;f++){const d=o[f],h=e(d,i);c.push(h)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const o=i[c];e.data.attributes[c]=o.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const o=this.morphAttributes[c],f=[];for(let p=0,d=o.length;p<d;p++){const h=o[p];f.push(h.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const o in s){const f=s[o];this.setAttribute(o,f.clone(t))}const r=e.morphAttributes;for(const o in r){const f=[],p=r[o];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(t));this.morphAttributes[o]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,f=a.length;o<f;o++){const p=a[o];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qa=new oe,ip=new oe,sp=new Dt;class ws{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Qa.subVectors(i,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Qa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||sp.getNormalMatrix(e),s=this.coplanarPoint(Qa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let rp=0;class Rr extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=eo,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wf,this.blendDst=Xf,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Rt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new St().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ws().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qi=new oe,el=new oe,So=new oe,Eo=new oe;class op{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){el.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(el);const r=e.distanceTo(t)*.5,a=-this.direction.dot(So),l=Eo.dot(this.direction),c=-Eo.dot(So),o=Eo.lengthSq(),f=Math.abs(1-a*a);let p,d,h,u;if(f>0)if(p=a*c-l,d=a*l-c,u=r*f,p>=0)if(d>=-u)if(d<=u){const v=1/f;p*=v,d*=v,h=p*(p+a*d+2*l)+d*(a*p+d+2*c)+o}else d=r,p=Math.max(0,-(a*d+l)),h=-p*p+d*(d+2*c)+o;else d=-r,p=Math.max(0,-(a*d+l)),h=-p*p+d*(d+2*c)+o;else d<=-u?(p=Math.max(0,-(-a*r+l)),d=p>0?-r:Math.min(Math.max(-r,-c),r),h=-p*p+d*(d+2*c)+o):d<=u?(p=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+o):(p=Math.max(0,-(a*r+l)),d=p>0?r:Math.min(Math.max(-r,-c),r),h=-p*p+d*(d+2*c)+o);else d=a>0?-r:r,p=Math.max(0,-(a*d+l)),h=-p*p+d*(d+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(el).addScaledVector(So,d),h}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const i=Qi.dot(this.direction),s=Qi.dot(Qi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,c;const o=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return o>=0?(i=(e.min.x-d.x)*o,s=(e.max.x-d.x)*o):(i=(e.max.x-d.x)*o,s=(e.min.x-d.x)*o),f>=0?(r=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(l=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,l=this.direction,c=l.x,o=l.y,f=l.z,p=e.x-a.x,d=e.y-a.y,h=e.z-a.z,u=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=i.x-a.x,w=i.y-a.y,P=i.z-a.z,_=Math.abs(c),b=Math.abs(o),T=Math.abs(f);let y,E,L,I,z,D,W,U,K,ie,ee,Ee;if(_>=b&&_>=T?(L=c,D=p,K=u,Ee=m,c>=0?(y=o,E=f,I=d,z=h,W=v,U=g,ie=w,ee=P):(y=f,E=o,I=h,z=d,W=g,U=v,ie=P,ee=w)):b>=T?(L=o,D=d,K=v,Ee=w,o>=0?(y=f,E=c,I=h,z=p,W=g,U=u,ie=P,ee=m):(y=c,E=f,I=p,z=h,W=u,U=g,ie=m,ee=P)):(L=f,D=h,K=g,Ee=P,f>=0?(y=c,E=o,I=p,z=d,W=u,U=v,ie=m,ee=w):(y=o,E=c,I=d,z=p,W=v,U=u,ie=w,ee=m)),L===0)return null;const le=y/L,_e=E/L,pe=1/L,ke=I-le*D,Fe=z-_e*D,te=W-le*K,ze=U-_e*K,Ue=ie-le*Ee,Xe=ee-_e*Ee,Ve=Ue*ze-Xe*te,Je=ke*Xe-Fe*Ue,lt=te*Fe-ze*ke;if(s){if(Ve<0||Je<0||lt<0)return null}else if((Ve<0||Je<0||lt<0)&&(Ve>0||Je>0||lt>0))return null;const Ye=Ve+Je+lt;if(Ye===0)return null;const vt=pe*(Ve*D+Je*K+lt*Ee);return(Ye>0?vt<0:vt>0)?null:this.at(vt/Ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class us extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fu=new qt,Ls=new op,To=new cs,du=new oe,Ao=new oe,Ro=new oe,Co=new oe,tl=new oe,Po=new oe,hu=new oe,ko=new oe;class kt extends vn{constructor(e=new pn,t=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){Po.set(0,0,0);for(let c=0,o=r.length;c<o;c++){const f=l[c],p=r[c];f!==0&&(tl.fromBufferAttribute(p,e),a?Po.addScaledVector(tl,f):Po.addScaledVector(tl.sub(t),f))}t.add(Po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(To.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(To,du)===null||Ls.origin.distanceToSquared(du)>(e.far-e.near)**2))&&(fu.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(fu),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,d=r.groups,h=r.drawRange;if(l!==null)if(Array.isArray(a))for(let u=0,v=d.length;u<v;u++){const g=d[u],m=a[g.materialIndex],w=Math.max(g.start,h.start),P=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=w,b=P;_<b;_+=3){const T=l.getX(_),y=l.getX(_+1),E=l.getX(_+2);s=Lo(this,m,e,i,o,f,p,T,y,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=u,m=v;g<m;g+=3){const w=l.getX(g),P=l.getX(g+1),_=l.getX(g+2);s=Lo(this,a,e,i,o,f,p,w,P,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,v=d.length;u<v;u++){const g=d[u],m=a[g.materialIndex],w=Math.max(g.start,h.start),P=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let _=w,b=P;_<b;_+=3){const T=_,y=_+1,E=_+2;s=Lo(this,m,e,i,o,f,p,T,y,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const u=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let g=u,m=v;g<m;g+=3){const w=g,P=g+1,_=g+2;s=Lo(this,a,e,i,o,f,p,w,P,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function ap(n,e,t,i,s,r,a,l){let c;if(e.side===qn?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===Ws,l),c===null)return null;ko.copy(l),ko.applyMatrix4(n.matrixWorld);const o=t.ray.origin.distanceTo(ko);return o<t.near||o>t.far?null:{distance:o,point:ko.clone(),object:n}}function Lo(n,e,t,i,s,r,a,l,c,o){n.getVertexPosition(l,Ao),n.getVertexPosition(c,Ro),n.getVertexPosition(o,Co);const f=ap(n,e,t,i,Ao,Ro,Co,hu);if(f){const p=new oe;Ei.getBarycoord(hu,Ao,Ro,Co,p),s&&(f.uv=Ei.getInterpolatedAttribute(s,l,c,o,p,new ht)),r&&(f.uv1=Ei.getInterpolatedAttribute(r,l,c,o,p,new ht)),a&&(f.normal=Ei.getInterpolatedAttribute(a,l,c,o,p,new oe),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:l,b:c,c:o,normal:new oe,materialIndex:0};Ei.getNormal(Ao,Ro,Co,d.normal),f.face=d,f.barycoord=p}return f}class yr extends Dn{constructor(e=null,t=1,i=1,s,r,a,l,c,o=Ln,f=Ln,p,d){super(null,a,l,c,o,f,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pu extends mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const or=new qt,mu=new qt,Io=[],gu=new Ci,lp=new qt,zr=new kt,Nr=new cs;class vi extends kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),gu.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(gu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Nr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),mu.multiplyMatrices(i,or),zr.matrixWorld=mu,zr.raycast(e,Io);for(let a=0,l=Io.length;a<l;a++){const c=Io[a];c.instanceId=r,c.object=this,t.push(c)}Io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,Lc,si));const r=this.morphTexture.source.data.data;let a=0;for(let o=0;o<i.length;o++)a+=i[o];const l=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=l,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Is=new cs,cp=new ht(.5,.5),Do=new oe;class Sr{constructor(e=new ws,t=new ws,i=new ws,s=new ws,r=new ws,a=new ws){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],f=r[4],p=r[5],d=r[6],h=r[7],u=r[8],v=r[9],g=r[10],m=r[11],w=r[12],P=r[13],_=r[14],b=r[15];if(s[0].setComponents(o-a,h-f,m-u,b-w).normalize(),s[1].setComponents(o+a,h+f,m+u,b+w).normalize(),s[2].setComponents(o+l,h+p,m+v,b+P).normalize(),s[3].setComponents(o-l,h-p,m-v,b-P).normalize(),i)s[4].setComponents(c,d,g,_).normalize(),s[5].setComponents(o-c,h-d,m-g,b-_).normalize();else if(s[4].setComponents(o-c,h-d,m-g,b-_).normalize(),t===Ai)s[5].setComponents(o+c,h+d,m+g,b+_).normalize();else if(t===co)s[5].setComponents(c,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);const t=cp.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Do.x=s.normal.x>0?e.max.x:e.min.x,Do.y=s.normal.y>0?e.max.y:e.min.y,Do.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const xu=new qt;class Sa{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Sr),i[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Sr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new Sa().copy(this)}}function nl(n,e){return n-e}function up(n,e){return n.z-e.z}function fp(n,e){return e.z-n.z}class dp{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){const r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});const l=r[this.index];a.push(l),this.index++,l.start=e,l.count=t,l.z=i,l.index=s}reset(){this.list.length=0,this.index=0}}const $n=new qt,hp=new St(1,1,1),pp=new Sr,mp=new Sa,zo=new Ci,Ds=new cs,il=new oe,vu=new oe,_u=new oe,gp=new oe,sl=new dp,Un=new kt,No=[];function xp(n,e,t=0){const i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){const s=n.count;for(let r=0;r<s;r++)for(let a=0;a<i;a++)e.setComponent(r+t,a,n.getComponent(r,a))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Li(n,e){if(n.constructor!==e.constructor){const t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{const t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}class vp extends kt{constructor(e,t,i=t*2,s){super(new pn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4),i=new yr(t,e,e,ri,si);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Uint32Array(e*e),i=new yr(t,e,e,wa,Pi);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);const t=new Float32Array(e*e*4).fill(1),i=new yr(t,e,e,ri,si);i.colorSpace=Vt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){const t=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in e.attributes){const a=e.getAttribute(r),{array:l,itemSize:c,normalized:o}=a,f=new l.constructor(i*c),p=new mn(f,c,o);t.setAttribute(r,p)}if(e.getIndex()!==null){const r=i>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new mn(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){const t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=e.getAttribute(i),r=t.getAttribute(i);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${i}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){const t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){const t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,$n),this.getBoundingBoxAt(r,zo).applyMatrix4($n),e.union(zo)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);const e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,s=t.length;i<s;i++){if(t[i].active===!1)continue;const r=t[i].geometryIndex;this.getMatrixAt(i,$n),this.getBoundingSphereAt(r,Ds).applyMatrix4($n),e.union(Ds)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:e};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(nl),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const r=this._matricesTexture;$n.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;const a=this._colorsTexture;return a&&(hp.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;const a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?a.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(nl),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);const i=this.geometry,s=i.getIndex()!==null,r=i.getIndex(),a=t.getIndex(),l=this._geometryInfo[e];if(s&&a.count>l.reservedIndexCount||t.attributes.position.count>l.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const c=l.vertexStart,o=l.reservedVertexCount;l.vertexCount=t.getAttribute("position").count;for(const f in i.attributes){const p=t.getAttribute(f),d=i.getAttribute(f);xp(p,d,c);const h=p.itemSize;for(let u=p.count,v=o;u<v;u++){const g=c+u;for(let m=0;m<h;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(c*h,o*h)}if(s){const f=l.indexStart,p=l.reservedIndexCount;l.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)r.setX(f+d,c+a.getX(d));for(let d=a.count,h=p;d<h;d++)r.setX(f+d,c);r.needsUpdate=!0,r.addUpdateRange(f,l.reservedIndexCount)}return l.start=s?l.indexStart:l.vertexStart,l.count=s?l.indexCount:l.vertexCount,l.boundingBox=null,t.boundingBox!==null&&(l.boundingBox=t.boundingBox.clone()),l.boundingSphere=null,t.boundingSphere!==null&&(l.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){const t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;const i=this._instanceInfo;for(let s=0,r=i.length;s<r;s++)i[s].active&&i[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0;const i=this._geometryInfo,s=i.map((a,l)=>l).sort((a,l)=>i[a].vertexStart-i[l].vertexStart),r=this.geometry;for(let a=0,l=i.length;a<l;a++){const c=s[a],o=i[c];if(o.active!==!1){if(r.index!==null){if(o.indexStart!==t){const{indexStart:f,vertexStart:p,reservedIndexCount:d}=o,h=r.index,u=h.array,v=e-p;for(let g=f;g<f+d;g++)u[g]=u[g]+v;h.array.copyWithin(t,f,f+d),h.addUpdateRange(t,d),h.needsUpdate=!0,o.indexStart=t}t+=o.reservedIndexCount}if(o.vertexStart!==e){const{vertexStart:f,reservedVertexCount:p}=o,d=r.attributes;for(const h in d){const u=d[h],{array:v,itemSize:g}=u;v.copyWithin(e*g,f*g,(f+p)*g),u.addUpdateRange(e*g,p*g),u.needsUpdate=!0}o.vertexStart=e}e+=o.reservedVertexCount,o.start=r.index?o.indexStart:o.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){const r=new Ci,a=i.index,l=i.attributes.position;for(let c=s.start,o=s.start+s.count;c<o;c++){let f=c;a&&(f=a.getX(f)),r.expandByPoint(il.fromBufferAttribute(l,f))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){const r=new cs;this.getBoundingBoxAt(e,zo),zo.getCenter(r.center);const a=i.index,l=i.attributes.position;let c=0;for(let o=s.start,f=s.start+s.count;o<f;o++){let p=o;a&&(p=a.getX(p)),il.fromBufferAttribute(l,p),c=Math.max(c,r.center.distanceToSquared(il))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);const i=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);const i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){const t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(nl);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);const s=new Int32Array(e),r=new Int32Array(e);Li(this._multiDrawCounts,s),Li(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;const a=new Int32Array(e),l=new Int32Array(e),c=new Int32Array(e);Li(this._mergedDrawCounts,a),Li(this._mergedDrawStarts,l),Li(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=a,this._mergedDrawStarts=l,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;const o=this._indirectTexture,f=this._matricesTexture,p=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Li(o.image.data,this._indirectTexture.image.data),f.dispose(),this._initMatricesTexture(),Li(f.image.data,this._matricesTexture.image.data),p&&(p.dispose(),this._initColorsTexture(),Li(p.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){const i=[...this._geometryInfo].filter(l=>l.active);if(Math.max(...i.map(l=>l.vertexStart+l.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);const r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new pn,this._initializeGeometry(r));const a=this.geometry;r.index&&Li(r.index.array,a.index.array);for(const l in r.attributes)Li(r.attributes[l].array,a.attributes[l].array);this._visibilityChanged=!0}raycast(e,t){const i=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;Un.material=this.material,Un.geometry.index=a.index,Un.geometry.attributes=a.attributes,Un.geometry.boundingBox===null&&(Un.geometry.boundingBox=new Ci),Un.geometry.boundingSphere===null&&(Un.geometry.boundingSphere=new cs);for(let l=0,c=i.length;l<c;l++){if(!i[l].visible||!i[l].active)continue;const o=i[l].geometryIndex,f=s[o];Un.geometry.setDrawRange(f.start,f.count),this.getMatrixAt(l,Un.matrixWorld).premultiply(r),this.getBoundingBoxAt(o,Un.geometry.boundingBox),this.getBoundingSphereAt(o,Un.geometry.boundingSphere),Un.raycast(e,No);for(let p=0,d=No.length;p<d;p++){const h=No[p];h.object=this,h.batchId=l,t.push(h)}No.length=0}Un.material=null,Un.geometry.index=null,Un.geometry.attributes={},Un.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,i,s="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=t.getIndex();let a=r===null?1:r.array.BYTES_PER_ELEMENT,l=1;i.wireframe&&(l=2,a=t.attributes.position.count>65535?4:2);const c=this._instanceInfo,o=this._multiDrawStarts,f=this._multiDrawCounts,p=this._mergedDrawStarts,d=this._mergedDrawCounts,h=this._mergedDrawInstanceCounts,u=this._geometryInfo,v=this.perObjectFrustumCulled,g=this._indirectTexture,m=g.image.data,w=e.isArrayCamera?mp:pp;v&&(e.isArrayCamera?w.setFromArrayCamera(e):($n.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),w.setFromProjectionMatrix($n,e.coordinateSystem,e.reversedDepth)));let P=0,_=0;if(this.sortObjects){$n.copy(this.matrixWorld).invert(),vu.setFromMatrixPosition(e.matrixWorld).applyMatrix4($n),_u.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection($n);for(let y=0,E=c.length;y<E;y++)if(c[y].visible&&c[y].active){const L=c[y].geometryIndex;this.getMatrixAt(y,$n),this.getBoundingSphereAt(L,Ds).applyMatrix4($n);let I=!1;if(v&&(I=!w.intersectsSphere(Ds)),!I){const z=u[L],D=gp.subVectors(Ds.center,vu).dot(_u);sl.push(z.start,z.count,D,y)}}const b=sl.list,T=this.customSort;T===null?b.sort(i.transparent?fp:up):T.call(this,b,e);for(let y=0,E=b.length;y<E;y++){const L=b[y],I=L.start*a*l,z=L.count*l;s==="merged"?_>0&&p[_-1]===I&&d[_-1]===z?h[_-1]++:(p[_]=I,d[_]=z,h[_]=1,_++):(o[P]=I,f[P]=z),m[P]=L.index,P++}sl.reset()}else for(let b=0,T=c.length;b<T;b++)if(c[b].visible&&c[b].active){const y=c[b].geometryIndex;let E=!1;if(v&&(this.getMatrixAt(b,$n),this.getBoundingSphereAt(y,Ds).applyMatrix4($n),E=!w.intersectsSphere(Ds)),!E){const L=u[y],I=L.start*a*l,z=L.count*l;s==="merged"?_>0&&p[_-1]===I&&d[_-1]===z?h[_-1]++:(p[_]=I,d[_]=z,h[_]=1,_++):(o[P]=I,f[P]=z),m[P]=b,P++}}g.needsUpdate=!0,this._multiDrawCount=P,this._mergedDrawCount=_,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,i,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(i,s,r)}onBeforeShadow(e,t,i,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}}class gd extends Dn{constructor(e=[],t=br,i,s,r,a,l,c,o,f){super(e,t,i,s,r,a,l,c,o,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class to extends Dn{constructor(e,t,i,s,r,a,l,c,o){super(e,t,i,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Er extends Dn{constructor(e,t,i=Pi,s,r,a,l=Ln,c=Ln,o,f=Es,p=1){if(f!==Es&&f!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:p};super(d,s,r,a,l,c,f,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xd extends Er{constructor(e,t=Pi,i=br,s,r,a=Ln,l=Ln,c,o=Es){const f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,l,c,o),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vd extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $t extends pn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],o=[],f=[],p=[];let d=0,h=0;u("z","y","x",-1,-1,i,t,e,a,r,0),u("z","y","x",1,-1,i,t,-e,a,r,1),u("x","z","y",1,1,e,i,t,s,a,2),u("x","z","y",1,-1,e,i,-t,s,a,3),u("x","y","z",1,-1,e,t,i,s,r,4),u("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(p,2));function u(v,g,m,w,P,_,b,T,y,E,L){const I=_/y,z=b/E,D=_/2,W=b/2,U=T/2,K=y+1,ie=E+1;let ee=0,Ee=0;const le=new oe;for(let _e=0;_e<ie;_e++){const pe=_e*z-W;for(let ke=0;ke<K;ke++){const Fe=ke*I-D;le[v]=Fe*w,le[g]=pe*P,le[m]=U,o.push(le.x,le.y,le.z),le[v]=0,le[g]=0,le[m]=T>0?1:-1,f.push(le.x,le.y,le.z),p.push(ke/y),p.push(1-_e/E),ee+=1}}for(let _e=0;_e<E;_e++)for(let pe=0;pe<y;pe++){const ke=d+pe+K*_e,Fe=d+pe+K*(_e+1),te=d+(pe+1)+K*(_e+1),ze=d+(pe+1)+K*_e;c.push(ke,Fe,ze),c.push(Fe,te,ze),Ee+=6}l.addGroup(h,Ee,L),h+=Ee,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fc extends pn{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],l=[],c=[],o=[],f=t/2,p=Math.PI/2*e,d=t,h=2*p+d,u=i*2+r,v=s+1,g=new oe,m=new oe;for(let w=0;w<=u;w++){let P=0,_=0,b=0,T=0;if(w<=i){const L=w/i,I=L*Math.PI/2;_=-f-e*Math.cos(I),b=e*Math.sin(I),T=-e*Math.cos(I),P=L*p}else if(w<=i+r){const L=(w-i)/r;_=-f+L*t,b=e,T=0,P=p+L*d}else{const L=(w-i-r)/i,I=L*Math.PI/2;_=f+e*Math.sin(I),b=e*Math.cos(I),T=e*Math.sin(I),P=p+d+L*p}const y=Math.max(0,Math.min(1,P/h));let E=0;w===0?E=.5/s:w===u&&(E=-.5/s);for(let L=0;L<=s;L++){const I=L/s,z=I*Math.PI*2,D=Math.sin(z),W=Math.cos(z);m.x=-b*W,m.y=_,m.z=b*D,l.push(m.x,m.y,m.z),g.set(-b*W,T,b*D),g.normalize(),c.push(g.x,g.y,g.z),o.push(I+E,y)}if(w>0){const L=(w-1)*v;for(let I=0;I<s;I++){const z=L+I,D=L+I+1,W=w*v+I,U=w*v+I+1;a.push(z,D,W),a.push(D,U,W)}}}this.setIndex(a),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Oi extends pn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};const o=this;s=Math.floor(s),r=Math.floor(r);const f=[],p=[],d=[],h=[];let u=0;const v=[],g=i/2;let m=0;w(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2));function w(){const _=new oe,b=new oe;let T=0;const y=(t-e)/i;for(let E=0;E<=r;E++){const L=[],I=E/r,z=I*(t-e)+e;for(let D=0;D<=s;D++){const W=D/s,U=W*c+l,K=Math.sin(U),ie=Math.cos(U);b.x=z*K,b.y=-I*i+g,b.z=z*ie,p.push(b.x,b.y,b.z),_.set(K,y,ie).normalize(),d.push(_.x,_.y,_.z),h.push(W,1-I),L.push(u++)}v.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){const I=v[L][E],z=v[L+1][E],D=v[L+1][E+1],W=v[L][E+1];(e>0||L!==0)&&(f.push(I,z,W),T+=3),(t>0||L!==r-1)&&(f.push(z,D,W),T+=3)}o.addGroup(m,T,0),m+=T}function P(_){const b=u,T=new ht,y=new oe;let E=0;const L=_===!0?e:t,I=_===!0?1:-1;for(let D=1;D<=s;D++)p.push(0,g*I,0),d.push(0,I,0),h.push(.5,.5),u++;const z=u;for(let D=0;D<=s;D++){const U=D/s*c+l,K=Math.cos(U),ie=Math.sin(U);y.x=L*ie,y.y=g*I,y.z=L*K,p.push(y.x,y.y,y.z),d.push(0,I,0),T.x=K*.5+.5,T.y=ie*.5*I+.5,h.push(T.x,T.y),u++}for(let D=0;D<s;D++){const W=b+D,U=z+D;_===!0?f.push(U,U+1,W):f.push(U+1,U,W),E+=3}o.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fs{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const f=i[s],d=i[s+1]-f,h=(a-f)/d;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new ht:new oe);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new oe,s=[],r=[],a=[],l=new oe,c=new qt;for(let h=0;h<=e;h++){const u=h/e;s[h]=this.getTangentAt(u,new oe)}r[0]=new oe,a[0]=new oe;let o=Number.MAX_VALUE;const f=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=o&&(o=f,i.set(1,0,0)),p<=o&&(o=p,i.set(0,1,0)),d<=o&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),l.crossVectors(s[h-1],s[h]),l.length()>Number.EPSILON){l.normalize();const u=Math.acos(Ht(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(l,u))}a[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(Ht(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(h=-h);for(let u=1;u<=e;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],h*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class _d extends fs{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new ht){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=c-this.aX,h=o-this.aY;c=d*f-h*p+this.aX,o=d*p+h*f+this.aY}return i.set(c,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _p extends _d{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oc(){let n=0,e=0,t=0,i=0;function s(r,a,l,c){n=r,e=l,t=-3*r+3*a-2*l-c,i=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,f,p){let d=(a-r)/o-(l-r)/(o+f)+(l-a)/f,h=(l-a)/f-(c-a)/(f+p)+(c-l)/p;d*=f,h*=f,s(a,l,d,h)},calc:function(r){const a=r*r,l=a*r;return n+e*r+t*a+i*l}}}const yu=new oe,bu=new oe,rl=new Oc,ol=new Oc,al=new Oc;class yd extends fs{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new oe){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,f;this.closed||l>0?o=s[(l-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),o=bu);const p=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=yu),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let u=Math.pow(o.distanceToSquared(p),h),v=Math.pow(p.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);v<1e-4&&(v=1),u<1e-4&&(u=v),g<1e-4&&(g=v),rl.initNonuniformCatmullRom(o.x,p.x,d.x,f.x,u,v,g),ol.initNonuniformCatmullRom(o.y,p.y,d.y,f.y,u,v,g),al.initNonuniformCatmullRom(o.z,p.z,d.z,f.z,u,v,g)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(o.x,p.x,d.x,f.x,this.tension),ol.initCatmullRom(o.y,p.y,d.y,f.y,this.tension),al.initCatmullRom(o.z,p.z,d.z,f.z,this.tension));return i.set(rl.calc(c),ol.calc(c),al.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new oe().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mu(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,l=n*n,c=n*l;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*l+r*n+t}function yp(n,e){const t=1-n;return t*t*e}function bp(n,e){return 2*(1-n)*n*e}function Mp(n,e){return n*n*e}function no(n,e,t,i){return yp(n,e)+bp(n,t)+Mp(n,i)}function wp(n,e){const t=1-n;return t*t*t*e}function Sp(n,e){const t=1-n;return 3*t*t*n*e}function Ep(n,e){return 3*(1-n)*n*n*e}function Tp(n,e){return n*n*n*e}function io(n,e,t,i,s){return wp(n,e)+Sp(n,t)+Ep(n,i)+Tp(n,s)}class Ap extends fs{constructor(e=new ht,t=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ht){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(io(e,s.x,r.x,a.x,l.x),io(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rp extends fs{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){const i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(io(e,s.x,r.x,a.x,l.x),io(e,s.y,r.y,a.y,l.y),io(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cp extends fs{constructor(e=new ht,t=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ht){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ht){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pp extends fs{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kp extends fs{constructor(e=new ht,t=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ht){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(no(e,s.x,r.x,a.x),no(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bd extends fs{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(no(e,s.x,r.x,a.x),no(e,s.y,r.y,a.y),no(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lp extends fs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ht){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Mu(l,c.x,o.x,f.x,p.x),Mu(l,c.y,o.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ht().fromArray(s))}return this}}var Ip=Object.freeze({__proto__:null,ArcCurve:_p,CatmullRomCurve3:yd,CubicBezierCurve:Ap,CubicBezierCurve3:Rp,EllipseCurve:_d,LineCurve:Cp,LineCurve3:Pp,QuadraticBezierCurve:kp,QuadraticBezierCurve3:bd,SplineCurve:Lp});class Hi extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,l=Math.floor(i),c=Math.floor(s),o=l+1,f=c+1,p=e/l,d=t/c,h=[],u=[],v=[],g=[];for(let m=0;m<f;m++){const w=m*d-a;for(let P=0;P<o;P++){const _=P*p-r;u.push(_,-w,0),v.push(0,0,1),g.push(P/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let w=0;w<l;w++){const P=w+o*m,_=w+o*(m+1),b=w+1+o*(m+1),T=w+1+o*m;h.push(P,_,T),h.push(_,b,T)}this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class is extends pn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let o=0;const f=[],p=new oe,d=new oe,h=[],u=[],v=[],g=[];for(let m=0;m<=i;m++){const w=[],P=m/i,_=a+P*l,b=e*Math.cos(_),T=Math.sqrt(e*e-b*b);let y=0;m===0&&a===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const L=E/t,I=s+L*r;p.x=-T*Math.cos(I),p.y=b,p.z=T*Math.sin(I),u.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),g.push(L+y,1-P),w.push(o++)}f.push(w)}for(let m=0;m<i;m++)for(let w=0;w<t;w++){const P=f[m][w+1],_=f[m][w],b=f[m+1][w],T=f[m+1][w+1];(m!==0||a>0)&&h.push(P,_,T),(m!==i-1||c<Math.PI)&&h.push(_,b,T)}this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bc extends pn{constructor(e=new bd(new oe(-1,-1,0),new oe(-1,1,0),new oe(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const l=new oe,c=new oe,o=new ht;let f=new oe;const p=[],d=[],h=[],u=[];v(),this.setIndex(u),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2));function v(){for(let P=0;P<t;P++)g(P);g(r===!1?t:0),w(),m()}function g(P){f=e.getPointAt(P/t,f);const _=a.normals[P],b=a.binormals[P];for(let T=0;T<=s;T++){const y=T/s*Math.PI*2,E=Math.sin(y),L=-Math.cos(y);c.x=L*_.x+E*b.x,c.y=L*_.y+E*b.y,c.z=L*_.z+E*b.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=f.x+i*c.x,l.y=f.y+i*c.y,l.z=f.z+i*c.z,p.push(l.x,l.y,l.z)}}function m(){for(let P=1;P<=t;P++)for(let _=1;_<=s;_++){const b=(s+1)*(P-1)+(_-1),T=(s+1)*P+(_-1),y=(s+1)*P+_,E=(s+1)*(P-1)+_;u.push(b,T,E),u.push(T,y,E)}}function w(){for(let P=0;P<=t;P++)for(let _=0;_<=s;_++)o.x=P/t,o.y=_/s,h.push(o.x,o.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bc(new Ip[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Tr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(wu(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wu(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Hn(n){const e={};for(let t=0;t<n.length;t++){const i=Tr(n[t]);for(const s in i)e[s]=i[s]}return e}function wu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Md(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const zp={clone:Tr,merge:Hn};var Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ts extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=Dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"v4":this.uniforms[i].value=new an().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Fp extends Ts{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bn extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Op extends Rr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bp extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gp extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gc extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new St(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Hp extends Gc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ll=new qt,Su=new oe,Eu=new oe;class wd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ll,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;e.coordinateSystem===co||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uo=new oe,Fo=new Rn,Ii=new oe;class Sd extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Fo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Uo,Fo,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _s=new oe,Tu=new ht,Au=new ht;class ti extends Sd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,Au),t.subVectors(Au,Tu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Da*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Vp extends wd{constructor(){super(new ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=xa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ed extends Gc{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Vp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Wp extends wd{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}}class Td extends Gc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ad extends Sd{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ar=-90,lr=1;class cc extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ti(ar,lr,e,t);s.layers=this.layers,this.add(s);const r=new ti(ar,lr,e,t);r.layers=this.layers,this.add(r);const a=new ti(ar,lr,e,t);a.layers=this.layers,this.add(a);const l=new ti(ar,lr,e,t);l.layers=this.layers,this.add(l);const c=new ti(ar,lr,e,t);c.layers=this.layers,this.add(c);const o=new ti(ar,lr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,c]=t;for(const o of t)this.remove(o);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,o,f]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,d,h),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}}class Xp extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Ru(n,e,t,i){const s=qp(i);switch(t){case sd:return n*e;case Lc:return n*e/s.components*s.byteLength;case wa:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case Ic:return n*e*2/s.components*s.byteLength;case rd:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case Dc:return n*e*4/s.components*s.byteLength;case Zo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Nl:return Math.max(n,16)*Math.max(e,8)/4;case Il:case zl:return Math.max(n,8)*Math.max(e,8)/2;case Ul:case Fl:case Bl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:case fa:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case oc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case da:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qp(n){switch(n){case Kn:case ed:return{byteLength:1,components:1};case lo:case td:case ki:return{byteLength:2,components:1};case Pc:case kc:return{byteLength:2,components:4};case Pi:case Cc:case si:return{byteLength:4,components:1};case nd:case id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);function Rd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $p(n){const e=new WeakMap;function t(l,c){const o=l.array,f=l.usage,p=o.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,o,f),l.onUploadCallback();let h;if(o instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=n.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=n.SHORT;else if(o instanceof Uint32Array)h=n.UNSIGNED_INT;else if(o instanceof Int32Array)h=n.INT;else if(o instanceof Int8Array)h=n.BYTE;else if(o instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,o){const f=c.array,p=c.updateRanges;if(n.bindBuffer(o,l),p.length===0)n.bufferSubData(o,0,f);else{p.sort((h,u)=>h.start-u.start);let d=0;for(let h=1;h<p.length;h++){const u=p[d],v=p[h];v.start<=u.start+u.count+1?u.count=Math.max(u.count,v.start+v.count-u.start):(++d,p[d]=v)}p.length=d+1;for(let h=0,u=p.length;h<u;h++){const v=p[h];n.bufferSubData(o,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,t(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var Yp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`uniform sampler2D dfgLUT;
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
}`,q0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,im=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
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
#endif`,lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gm=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`uniform float backgroundBlurriness;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,ng=`#define DISTANCE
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,pg=`#define NORMAL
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
}`,mg=`#define PHONG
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
}`,gg=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,yg=`#define TOON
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
}`,Mg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Yp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:jp,alphatest_fragment:Zp,alphatest_pars_fragment:Qp,aomap_fragment:e0,aomap_pars_fragment:t0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:d0,color_fragment:h0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:v0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:b0,emissivemap_pars_fragment:M0,colorspace_fragment:w0,colorspace_pars_fragment:S0,envmap_fragment:E0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:O0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:k0,fog_fragment:L0,fog_pars_fragment:I0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:z0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:U0,lights_pars_begin:F0,lights_toon_fragment:B0,lights_toon_pars_fragment:G0,lights_phong_fragment:H0,lights_phong_pars_fragment:V0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:$0,lights_fragment_end:Y0,lightprobes_pars_fragment:K0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:Q0,map_fragment:em,map_pars_fragment:tm,map_particle_fragment:nm,map_particle_pars_fragment:im,metalnessmap_fragment:sm,metalnessmap_pars_fragment:rm,morphinstance_vertex:om,morphcolor_vertex:am,morphnormal_vertex:lm,morphtarget_pars_vertex:cm,morphtarget_vertex:um,normal_fragment_begin:fm,normal_fragment_maps:dm,normal_pars_fragment:hm,normal_pars_vertex:pm,normal_vertex:mm,normalmap_pars_fragment:gm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:ym,opaque_fragment:bm,packing:Mm,premultiplied_alpha_fragment:wm,project_vertex:Sm,dithering_fragment:Em,dithering_pars_fragment:Tm,roughnessmap_fragment:Am,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Cm,shadowmap_pars_vertex:Pm,shadowmap_vertex:km,shadowmask_pars_fragment:Lm,skinbase_vertex:Im,skinning_pars_vertex:Dm,skinning_vertex:zm,skinnormal_vertex:Nm,specularmap_fragment:Um,specularmap_pars_fragment:Fm,tonemapping_fragment:Om,tonemapping_pars_fragment:Bm,transmission_fragment:Gm,transmission_pars_fragment:Hm,uv_pars_fragment:Vm,uv_pars_vertex:Wm,uv_vertex:Xm,worldpos_vertex:qm,background_vert:$m,background_frag:Ym,backgroundCube_vert:Km,backgroundCube_frag:Jm,cube_vert:jm,cube_frag:Zm,depth_vert:Qm,depth_frag:eg,distance_vert:tg,distance_frag:ng,equirect_vert:ig,equirect_frag:sg,linedashed_vert:rg,linedashed_frag:og,meshbasic_vert:ag,meshbasic_frag:lg,meshlambert_vert:cg,meshlambert_frag:ug,meshmatcap_vert:fg,meshmatcap_frag:dg,meshnormal_vert:hg,meshnormal_frag:pg,meshphong_vert:mg,meshphong_frag:gg,meshphysical_vert:xg,meshphysical_frag:vg,meshtoon_vert:_g,meshtoon_frag:yg,points_vert:bg,points_frag:Mg,shadow_vert:wg,shadow_frag:Sg,sprite_vert:Eg,sprite_frag:Tg},st={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Gi={basic:{uniforms:Hn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Hn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Hn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Hn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Hn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new St(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Hn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Hn([st.points,st.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Hn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Hn([st.common,st.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Hn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Hn([st.sprite,st.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distance:{uniforms:Hn([st.common,st.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distance_vert,fragmentShader:Ft.distance_frag},shadow:{uniforms:Hn([st.lights,st.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Gi.physical={uniforms:Hn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Oo={r:0,b:0,g:0},Ag=new qt,Cd=new Dt;Cd.set(-1,0,0,0,1,0,0,0,1);function Rg(n,e,t,i,s,r){const a=new St(0);let l=s===!0?0:1,c,o,f=null,p=0,d=null;function h(w){let P=w.isScene===!0?w.background:null;if(P&&P.isTexture){const _=w.backgroundBlurriness>0;P=e.get(P,_)}return P}function u(w){let P=!1;const _=h(w);_===null?g(a,l):_&&_.isColor&&(g(_,1),P=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,P){const _=h(P);_&&_.isCubeTexture?(o===void 0&&(o=new kt(new $t(1,1,1),new Ts({name:"BackgroundCubeMaterial",uniforms:Tr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(b,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=_,o.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(P.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Cd),o.material.toneMapped=Vt.getTransfer(_.colorSpace)!==en,(f!==_||p!==_.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,f=_,p=_.version,d=n.toneMapping),o.layers.enableAll(),w.unshift(o,o.geometry,o.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new kt(new Hi(2,2),new Ts({name:"BackgroundMaterial",uniforms:Tr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(_.colorSpace)!==en,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||p!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,p=_.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function g(w,P){w.getRGB(Oo,Md(n)),t.buffers.color.setClear(Oo.r,Oo.g,Oo.b,P,r)}function m(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,P=1){a.set(w),l=P,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,g(a,l)},render:u,addToRenderList:v,dispose:m}}function Cg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function l(z,D,W,U,K){let ie=!1;const ee=p(z,U,W,D);r!==ee&&(r=ee,o(r.object)),ie=h(z,U,W,K),ie&&u(z,U,W,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,_(z,D,W,U),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function o(z){return n.bindVertexArray(z)}function f(z){return n.deleteVertexArray(z)}function p(z,D,W,U){const K=U.wireframe===!0;let ie=i[D.id];ie===void 0&&(ie={},i[D.id]=ie);const ee=z.isInstancedMesh===!0?z.id:0;let Ee=ie[ee];Ee===void 0&&(Ee={},ie[ee]=Ee);let le=Ee[W.id];le===void 0&&(le={},Ee[W.id]=le);let _e=le[K];return _e===void 0&&(_e=d(c()),le[K]=_e),_e}function d(z){const D=[],W=[],U=[];for(let K=0;K<t;K++)D[K]=0,W[K]=0,U[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:U,object:z,attributes:{},index:null}}function h(z,D,W,U){const K=r.attributes,ie=D.attributes;let ee=0;const Ee=W.getAttributes();for(const le in Ee)if(Ee[le].location>=0){const pe=K[le];let ke=ie[le];if(ke===void 0&&(le==="instanceMatrix"&&z.instanceMatrix&&(ke=z.instanceMatrix),le==="instanceColor"&&z.instanceColor&&(ke=z.instanceColor)),pe===void 0||pe.attribute!==ke||ke&&pe.data!==ke.data)return!0;ee++}return r.attributesNum!==ee||r.index!==U}function u(z,D,W,U){const K={},ie=D.attributes;let ee=0;const Ee=W.getAttributes();for(const le in Ee)if(Ee[le].location>=0){let pe=ie[le];pe===void 0&&(le==="instanceMatrix"&&z.instanceMatrix&&(pe=z.instanceMatrix),le==="instanceColor"&&z.instanceColor&&(pe=z.instanceColor));const ke={};ke.attribute=pe,pe&&pe.data&&(ke.data=pe.data),K[le]=ke,ee++}r.attributes=K,r.attributesNum=ee,r.index=U}function v(){const z=r.newAttributes;for(let D=0,W=z.length;D<W;D++)z[D]=0}function g(z){m(z,0)}function m(z,D){const W=r.newAttributes,U=r.enabledAttributes,K=r.attributeDivisors;W[z]=1,U[z]===0&&(n.enableVertexAttribArray(z),U[z]=1),K[z]!==D&&(n.vertexAttribDivisor(z,D),K[z]=D)}function w(){const z=r.newAttributes,D=r.enabledAttributes;for(let W=0,U=D.length;W<U;W++)D[W]!==z[W]&&(n.disableVertexAttribArray(W),D[W]=0)}function P(z,D,W,U,K,ie,ee){ee===!0?n.vertexAttribIPointer(z,D,W,K,ie):n.vertexAttribPointer(z,D,W,U,K,ie)}function _(z,D,W,U){v();const K=U.attributes,ie=W.getAttributes(),ee=D.defaultAttributeValues;for(const Ee in ie){const le=ie[Ee];if(le.location>=0){let _e=K[Ee];if(_e===void 0&&(Ee==="instanceMatrix"&&z.instanceMatrix&&(_e=z.instanceMatrix),Ee==="instanceColor"&&z.instanceColor&&(_e=z.instanceColor)),_e!==void 0){const pe=_e.normalized,ke=_e.itemSize,Fe=e.get(_e);if(Fe===void 0)continue;const te=Fe.buffer,ze=Fe.type,Ue=Fe.bytesPerElement,Xe=ze===n.INT||ze===n.UNSIGNED_INT||_e.gpuType===Cc;if(_e.isInterleavedBufferAttribute){const Ve=_e.data,Je=Ve.isInterleavedBuffer===!0?Ve.stride:Ve.itemSize,lt=_e.offset;if(Ve.isInstancedInterleavedBuffer||Ve.isInstancedBufferAttribute){for(let Ye=0;Ye<le.locationSize;Ye++)m(le.location+Ye,Ve.meshPerAttribute);z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let Ye=0;Ye<le.locationSize;Ye++)g(le.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ye=0;Ye<le.locationSize;Ye++)P(le.location+Ye,ke/le.locationSize,ze,pe,Je*Ue,(lt+ke/le.locationSize*Ye)*Ue,Xe)}else{if(_e.isInstancedBufferAttribute){for(let Ve=0;Ve<le.locationSize;Ve++)m(le.location+Ve,_e.meshPerAttribute);z.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ve=0;Ve<le.locationSize;Ve++)g(le.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ve=0;Ve<le.locationSize;Ve++)P(le.location+Ve,ke/le.locationSize,ze,pe,ke*Ue,ke/le.locationSize*Ve*Ue,Xe)}}else if(ee!==void 0){const pe=ee[Ee];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(le.location,pe);break;case 3:n.vertexAttrib3fv(le.location,pe);break;case 4:n.vertexAttrib4fv(le.location,pe);break;default:n.vertexAttrib1fv(le.location,pe)}}}}w()}function b(){L();for(const z in i){const D=i[z];for(const W in D){const U=D[W];for(const K in U){const ie=U[K];for(const ee in ie)f(ie[ee].object),delete ie[ee];delete U[K]}}delete i[z]}}function T(z){if(i[z.id]===void 0)return;const D=i[z.id];for(const W in D){const U=D[W];for(const K in U){const ie=U[K];for(const ee in ie)f(ie[ee].object),delete ie[ee];delete U[K]}}delete i[z.id]}function y(z){for(const D in i){const W=i[D];for(const U in W){const K=W[U];if(K[z.id]===void 0)continue;const ie=K[z.id];for(const ee in ie)f(ie[ee].object),delete ie[ee];delete K[z.id]}}}function E(z){for(const D in i){const W=i[D],U=z.isInstancedMesh===!0?z.id:0,K=W[U];if(K!==void 0){for(const ie in K){const ee=K[ie];for(const Ee in ee)f(ee[Ee].object),delete ee[Ee];delete K[ie]}delete W[U],Object.keys(W).length===0&&delete i[D]}}}function L(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function Pg(n,e,t){let i;function s(c){i=c}function r(c,o){n.drawArrays(i,c,o),t.update(o,i,1)}function a(c,o,f){f!==0&&(n.drawArraysInstanced(i,c,o,f),t.update(o,i,f))}function l(c,o,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,f);let d=0;for(let h=0;h<f;h++)d+=o[h];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function kg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ri&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){const E=y===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Kn&&y!==si&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const f=c(o);f!==o&&(Rt("WebGLRenderer:",o,"not supported, using",f,"instead."),o=f);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:u,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:P,maxFragmentUniforms:_,maxSamples:b,samples:T}}function Lg(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new ws,l=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=f(p,d,0)},this.setState=function(p,d,h){const u=p.clippingPlanes,v=p.clipIntersection,g=p.clipShadows,m=n.get(p);if(!s||u===null||u.length===0||r&&!g)r?f(null):o();else{const w=r?0:i,P=w*4;let _=m.clippingState||null;c.value=_,_=f(u,d,P,h);for(let b=0;b!==P;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,d,h,u){const v=p!==null?p.length:0;let g=null;if(v!==0){if(g=c.value,u!==!0||g===null){const m=h+v*4,w=d.matrixWorldInverse;l.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let P=0,_=h;P!==v;++P,_+=4)a.copy(p[P]).applyMatrix4(w,l),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class Hc extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new Ts({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:vr});r.uniforms.tEquirect.value=t;const a=new kt(s,r),l=t.minFilter;return t.minFilter===as&&(t.minFilter=Xn),new cc(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Cu=256,Ig=3,Dg=20,Pd=256,kd=16,zg=3,Ng=new oe,Ug=new St;class uo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cc(1,10,null),this._boxMesh=new kt(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:l=Ng}=r,c=this._renderer;this._setSize(a);const o=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,d=c.autoClearColor,h=c.autoClearDepth,u=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Ug));const g=new cc(i,s,f);return g.position.copy(l),g.update(c,e),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=h,c.autoClearStencil=u,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cu,Fh(e))}_fromTexture(e,t){e.mapping===br||e.mapping===ao?this._setSize(e.image.length===0?Cu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Pu(e,!1,!1),i=Math.log2(e)-Ig;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===ao?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fg(),this._integrationMaterial=Og());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kd);for(let a=0;a<=i;a++){const l=uo.lodToRoughness(a,i);if(a>i-zg)r.roughness.value=l,this._renderCube(e,a,this._integrationMaterial);else{const c=l>0?Math.log2(t)+.5*Math.log2(6/(Pd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Pu(n,e,t){return new Hc(n,{minFilter:as,generateMipmaps:e,type:ki,colorSpace:pa,depthBuffer:t})}function ho(n,e,t){return new Ts({name:n,uniforms:e,vertexShader:Ft.cube_vert,fragmentShader:t,side:qn,blending:vr,depthTest:!1,depthWrite:!1})}function Fg(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function Og(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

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
	`)}function Bg(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function ku(){return ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lu(){return ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===Pa||h===ka)if(e.has(d)){const u=e.get(d).texture;return l(u,d.mapping)}else{const u=d.image;if(u&&u.height>0){const v=new Hc(u.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",o),l(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,u=h===Pa||h===ka,v=h===br||h===ao;if(u||v){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new uo(n)),g=u?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const w=d.image;return u&&w&&w.height>0||v&&w&&c(w)?(i===null&&(i=new uo(n)),g=u?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function l(d,h){return h===Pa?d.mapping=br:h===ka&&(d.mapping=ao),d}function c(d){let h=0;const u=6;for(let v=0;v<u;v++)d[v]!==void 0&&h++;return h===u}function o(d){const h=d.target;h.removeEventListener("dispose",o);const u=e.get(h);u!==void 0&&(e.delete(h),u.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const u=t.get(h);u!==void 0&&(t.delete(h),u.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Hg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&na("WebGLRenderer: "+i+" extension not supported."),s}}}function Vg(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function l(u){c(u.target)}function c(u){u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",l),delete s[u.id],a.unregister(u);const v=r.get(u);v&&(e.remove(v),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(u,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function f(u){const v=u.attributes;for(const g in v)e.update(v[g],n.ARRAY_BUFFER)}function p(u){const v=u.index,g=u.attributes.position;let m=0;if(g===void 0)return;const w=v!==null?v.array.length:g.array.length/3-1,P=g.count>=65535?md:pd,_=new P(Math.ceil(w/3)*6,1),b=_.array;if(v!==null){const y=v.array;m=v.version;for(let E=0,L=0;E<w;E+=3){const I=y[E+0],z=y[E+1],D=y[E+2];b[L++]=I,b[L++]=z,b[L++]=z,b[L++]=D,b[L++]=D,b[L++]=I}}else{m=g.version;for(let y=0,E=0;y<w;y+=3){const L=y+0,I=y+1,z=y+2;b[E++]=L,b[E++]=I,b[E++]=I,b[E++]=z,b[E++]=z,b[E++]=L}}_.version=m;const T=r.get(u);T&&e.remove(T),r.set(u,_)}function d(u){const v=r.get(u);if(v){const g=u.index;g!==null&&v.version<g.version&&p(u)}else p(u);return r.get(u)}function h(){for(const u in s){const v=s[u].deref();v!==void 0&&c(v)}}return{get:o,update:f,getWireframeAttribute:d,dispose:h}}function Wg(n,e,t){let i;function s(p){i=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*a),t.update(d,i,1)}function o(p,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,p*a,h),t.update(d,i,h))}function f(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,h);let v=0;for(let g=0;g<h;g++)v+=d[g];t.update(v,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=f}function Xg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function qg(n,e,t){const i=new WeakMap,s=new an;function r(a,l,c){const o=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0;let d=i.get(l);if(d===void 0||d.count!==p){let L=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();const h=l.morphAttributes.position!==void 0,u=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],w=l.morphAttributes.color||[];let P=0;h===!0&&(P=1),u===!0&&(P=2),v===!0&&(P=3);let _=l.attributes.position.count*P,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*b*4*p),y=new ud(T,_,b,p);y.type=si,y.needsUpdate=!0;const E=P*4;for(let I=0;I<p;I++){const z=g[I],D=m[I],W=w[I],U=_*b*4*I;for(let K=0;K<z.count;K++){const ie=K*E;h===!0&&(s.fromBufferAttribute(z,K),T[U+ie+0]=s.x,T[U+ie+1]=s.y,T[U+ie+2]=s.z,T[U+ie+3]=0),u===!0&&(s.fromBufferAttribute(D,K),T[U+ie+4]=s.x,T[U+ie+5]=s.y,T[U+ie+6]=s.z,T[U+ie+7]=0),v===!0&&(s.fromBufferAttribute(W,K),T[U+ie+8]=s.x,T[U+ie+9]=s.y,T[U+ie+10]=s.z,T[U+ie+11]=W.itemSize===4?s.w:1)}}d={count:p,texture:y,size:new ht(_,b)},i.set(l,d),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let h=0;for(let v=0;v<o.length;v++)h+=o[v];const u=l.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",u),c.getUniforms().setValue(n,"morphTargetInfluences",o)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $g(n,e,t,i,s){let r=new WeakMap;function a(o){const f=s.render.frame,p=o.geometry,d=e.get(o,p);if(r.get(d)!==f&&(e.update(d),r.set(d,f)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==f&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,f))),o.isSkinnedMesh){const h=o.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return d}function l(){r=new WeakMap}function c(o){const f=o.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}const Yg={[qf]:"LINEAR_TONE_MAPPING",[$f]:"REINHARD_TONE_MAPPING",[Yf]:"CINEON_TONE_MAPPING",[Kf]:"ACES_FILMIC_TONE_MAPPING",[jf]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[Jf]:"CUSTOM_TONE_MAPPING"};function Kg(n,e,t,i,s,r){const a=new Jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null,o=null;const f=new pn;f.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Pt([0,2,0,0,2,0],2));const p=new Fp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new kt(f,p),h=new Ad(-1,1,1,-1,0,1);let u=null,v=null,g=!1,m,w=null,P=[],_=!1;this.setSize=function(b,T){a.setSize(b,T),l!==null&&l.setSize(b,T),c!==null&&c.setSize(b,T);for(let y=0;y<P.length;y++){const E=P[y];E.setSize&&E.setSize(b,T)}},this.setEffects=function(b){P=b,_=P.length>0&&P[0].isRenderPass===!0;const T=a.width,y=a.height;P.length>0&&l===null&&(l=new Jn(T,y,{type:ki,depthBuffer:!1,stencilBuffer:!1}),c=new Jn(T,y,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&P.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&o===null&&(o=new Er(T,y),r===!0&&(o.format=Ss,o.type=wr)),a.dispose(),a.depthTexture=E?o:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<P.length;L++){const I=P[L];I.setSize&&I.setSize(T,y),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(o)}},this.begin=function(b,T){if(g||b.toneMapping===qi&&P.length===0)return!1;if(w=T,T!==null){const y=T.width,E=T.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return _===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=qi,!0},this.hasRenderPass=function(){return _},this.end=function(b,T){b.toneMapping=m,g=!0;let y=a,E=l;for(let L=0;L<P.length;L++){const I=P[L];I.enabled!==!1&&(I.render(b,E,y,T),I.needsSwap!==!1&&(y=E,E=E===l?c:l))}if(u!==b.outputColorSpace||v!==b.toneMapping){u=b.outputColorSpace,v=b.toneMapping,p.defines={},Vt.getTransfer(u)===en&&(p.defines.SRGB_TRANSFER="");const L=Yg[v];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(w),b.render(d,h),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}const Ld=new Dn,Id=new Er(1,1),Dd=new xd(1),zd=new ud,Nd=new qh,Ud=new gd,Iu=[],Du=[],zu=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function Cr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ea(n,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function Zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function Qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function ex(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;Uu.set(i),n.uniformMatrix2fv(this.addr,!1,Uu),wn(t,i)}}function tx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),wn(t,i)}}function nx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Mn(t,i))return;zu.set(i),n.uniformMatrix4fv(this.addr,!1,zu),wn(t,i)}}function ix(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function ax(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function lx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function cx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function ux(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function Ta(n){return n.version===0&&(n.compareFunction=ld,n.needsUpdate=!0),n}function fx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ta(Id):r=Ld,t.setTexture2D(e||r,s)}function dx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nd,s)}function hx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ta(Dd):r=Ud,t.setTextureCube(e||r,s)}function px(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||zd,s)}function mx(n){switch(n){case 5126:return Jg;case 35664:return jg;case 35665:return Zg;case 35666:return Qg;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return lx;case 36295:return cx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(n,e){n.uniform1fv(this.addr,e)}function xx(n,e){const t=Cr(e,this.size,2);n.uniform2fv(this.addr,t)}function vx(n,e){const t=Cr(e,this.size,3);n.uniform3fv(this.addr,t)}function _x(n,e){const t=Cr(e,this.size,4);n.uniform4fv(this.addr,t)}function yx(n,e){const t=Cr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bx(n,e){const t=Cr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mx(n,e){const t=Cr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wx(n,e){n.uniform1iv(this.addr,e)}function Sx(n,e){n.uniform2iv(this.addr,e)}function Ex(n,e){n.uniform3iv(this.addr,e)}function Tx(n,e){n.uniform4iv(this.addr,e)}function Ax(n,e){n.uniform1uiv(this.addr,e)}function Rx(n,e){n.uniform2uiv(this.addr,e)}function Cx(n,e){n.uniform3uiv(this.addr,e)}function Px(n,e){n.uniform4uiv(this.addr,e)}function kx(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ta(Id):a=Ld;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Lx(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nd,r[a])}function Ix(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ta(Dd):a=Ud;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Dx(n,e,t){const i=this.cache,s=e.length,r=Ea(t,s);Mn(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zd,r[a])}function zx(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return _x;case 35674:return yx;case 35675:return bx;case 35676:return Mx;case 5124:case 35670:return wx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Dx}}class Nx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mx(t.type)}}class Ux{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zx(t.type)}}class Fx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,t[l.id],i)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function Fu(n,e){n.seq.push(e),n.map[e.id]=e}function Ox(n,e,t){const i=n.name,s=i.length;for(cl.lastIndex=0;;){const r=cl.exec(i),a=cl.lastIndex;let l=r[1];const c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Fu(t,o===void 0?new Nx(l,n,e):new Ux(l,n,e));break}else{let p=t.map[l];p===void 0&&(p=new Fx(l),Fu(t,p)),t=p}}}class ia{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);Ox(l,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const l=t[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Ou(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Bx=37297;let Gx=0;function Hx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const Bu=new Dt;function Vx(n){Vt._getMatrix(Bu,Vt.workingColorSpace,n);const e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(n)){case ma:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hx(n.getShaderSource(e),l)}else return r}function Wx(n,e){const t=Vx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Xx={[qf]:"Linear",[$f]:"Reinhard",[Yf]:"Cineon",[Kf]:"ACESFilmic",[jf]:"AgX",[Zf]:"Neutral",[Jf]:"Custom"};function qx(n,e){const t=Xx[e];return t===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bo=new oe;function $x(){Vt.getLuminanceCoefficients(Bo);const n=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Kx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Jx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Yr(n){return n!==""}function Hu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(n){return n.replace(jx,Zx)}function Zx(n,e){const t=Ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uc(t)}const Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(n){return n.replace(Qx,e1)}function e1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const t1={[Qr]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function n1(n){return t1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const i1={[ao]:"ENVMAP_MODE_REFRACTION"};function s1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const r1={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[bh]:"ENVMAP_BLENDING_MIX",[Mh]:"ENVMAP_BLENDING_ADD"};function o1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":r1[n.combine]||"ENVMAP_BLENDING_NONE"}function a1(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=n1(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=s1(t),p=o1(t),d=Yx(t),h=Kx(r),u=s.createProgram();let v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Yr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Yr).join(`
`),g.length>0&&(g+=`
`)):(v=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),g=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Ft.tonemapping_pars_fragment:"",t.toneMapping!==qi?qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Wx("linearToOutputTexel",t.outputColorSpace),$x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),a=uc(a),a=Hu(a,t),a=Vu(a,t),l=uc(l),l=Hu(l,t),l=Vu(l,t),a=Wu(a),l=Wu(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=m+v+a,P=m+g+l,_=Ou(s,s.VERTEX_SHADER,w),b=Ou(s,s.FRAGMENT_SHADER,P);s.attachShader(u,_),s.attachShader(u,b),t.index0AttributeName!==void 0?s.bindAttribLocation(u,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function T(I){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(u)||"",D=s.getShaderInfoLog(_)||"",W=s.getShaderInfoLog(b)||"",U=z.trim(),K=D.trim(),ie=W.trim();let ee=!0,Ee=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,u,_,b);else{const le=Gu(s,_,"vertex"),_e=Gu(s,b,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+le+`
`+_e)}else U!==""?Rt("WebGLProgram: Program Info Log:",U):(K===""||ie==="")&&(Ee=!1);Ee&&(I.diagnostics={runnable:ee,programLog:U,vertexShader:{log:K,prefix:v},fragmentShader:{log:ie,prefix:g}})}s.deleteShader(_),s.deleteShader(b),y=new ia(s,u),E=Jx(s,u)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(u,Bx)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gx++,this.cacheKey=e,this.usedTimes=1,this.program=u,this.vertexShader=_,this.fragmentShader=b,this}let l1=0;class c1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new u1(e),t.set(e,i)),i}}class u1{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}}function f1(n){return n===Xs||n===fa||n===da}function d1(n,e,t,i,s,r){const a=new fd,l=new c1,c=new Set,o=[],f=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return c.add(y),y===0?"uv":`uv${y}`}function u(y,E,L,I,z,D){const W=I.fog,U=z.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,ie=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ee=e.get(y.envMap||K,ie),Ee=d[y.type];let le=i.precision;y.precision!==null&&(le=i.getMaxPrecision(y.precision),le!==y.precision&&Rt("WebGLProgram.getParameters:",y.precision,"not supported, using",le,"instead."));const _e=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pe=_e!==void 0?_e.length:0;let ke=0;U.morphAttributes.position!==void 0&&(ke=1),U.morphAttributes.normal!==void 0&&(ke=2),U.morphAttributes.color!==void 0&&(ke=3);let Fe,te,ze,Ue;if(Ee){const Re=Gi[Ee];Fe=Re.vertexShader,te=Re.fragmentShader}else{Fe=y.vertexShader,te=y.fragmentShader;const Re=l.getVertexShaderStage(y),nt=l.getFragmentShaderStage(y);l.update(y,Re,nt),ze=Re.id,Ue=nt.id}const Xe=n.getRenderTarget(),Ve=n.state.buffers.depth.getReversed(),Je=z.isInstancedMesh===!0,lt=z.isBatchedMesh===!0,Ye=!!y.map,vt=!!y.matcap,_t=!!ee,ct=_t&&ee.isPMREMTexture===!0,bt=!!y.aoMap,Nt=!!y.lightMap,Ot=!!y.bumpMap&&y.wireframe===!1,pt=!!y.normalMap,tn=!!y.displacementMap,He=!!y.emissiveMap,Ke=!!y.metalnessMap,ut=!!y.roughnessMap,dt=y.anisotropy>0,ne=y.clearcoat>0,Ut=y.diffuseRoughness>0,gt=y.dispersion>0,ft=y.retroreflectivity>0,qe=y.iridescence>0,Et=y.sheen>0,H=y.transmission>0,j=dt&&!!y.anisotropyMap,k=ne&&!!y.clearcoatMap,C=ne&&!!y.clearcoatNormalMap,X=ne&&!!y.clearcoatRoughnessMap,Me=Ut&&!!y.diffuseRoughnessMap,de=qe&&!!y.iridescenceMap,Ce=qe&&!!y.iridescenceThicknessMap,De=Et&&!!y.sheenColorMap,Te=Et&&!!y.sheenRoughnessMap,Le=!!y.specularMap,R=!!y.specularColorMap,A=!!y.specularIntensityMap,B=H&&!!y.transmissionMap,J=H&&!!y.thicknessMap,Q=!!y.gradientMap,xe=!!y.alphaMap,ve=y.alphaTest>0,ue=!!y.alphaHash,Ae=!!y.extensions;let we=qi;y.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(we=n.toneMapping);const Ge=ct?ee.isCompressedCubeTexture?ee.image[0].mipmaps:ee.mipmaps:null,$e={shaderID:Ee,shaderType:y.type,shaderName:y.name,vertexShader:Fe,fragmentShader:te,defines:y.defines,customVertexShaderID:ze,customFragmentShaderID:Ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:le,batching:lt,batchingColor:lt&&z._colorsTexture!==null,instancing:Je,instancingColor:Je&&z.instanceColor!==null,instancingMorph:Je&&z.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:vt,envMap:_t,envMapMode:_t&&ee.mapping,envMapPMREM:ct,envMapMaxLod:ct?Ge.length-1:null,envMapSize:ct?Ge[0].width:null,aoMap:bt,lightMap:Nt,bumpMap:Ot,normalMap:pt,displacementMap:tn,emissiveMap:He,normalMapObjectSpace:pt&&y.normalMapType===Eh,normalMapTangentSpace:pt&&y.normalMapType===ha,packedNormalMap:pt&&y.normalMapType===ha&&f1(y.normalMap.format),metalnessMap:Ke,roughnessMap:ut,anisotropy:dt,anisotropyMap:j,clearcoat:ne,clearcoatMap:k,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:Ut,diffuseRoughnessMap:Me,dispersion:gt,retroreflection:ft,iridescence:qe,iridescenceMap:de,iridescenceThicknessMap:Ce,sheen:Et,sheenColorMap:De,sheenRoughnessMap:Te,specularMap:Le,specularColorMap:R,specularIntensityMap:A,transmission:H,transmissionMap:B,thicknessMap:J,gradientMap:Q,opaque:y.transparent===!1&&y.blending===eo&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:ve,alphaHash:ue,combine:y.combine,mapUv:Ye&&h(y.map.channel),aoMapUv:bt&&h(y.aoMap.channel),lightMapUv:Nt&&h(y.lightMap.channel),bumpMapUv:Ot&&h(y.bumpMap.channel),normalMapUv:pt&&h(y.normalMap.channel),displacementMapUv:tn&&h(y.displacementMap.channel),emissiveMapUv:He&&h(y.emissiveMap.channel),metalnessMapUv:Ke&&h(y.metalnessMap.channel),roughnessMapUv:ut&&h(y.roughnessMap.channel),anisotropyMapUv:j&&h(y.anisotropyMap.channel),clearcoatMapUv:k&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:de&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:De&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&h(y.sheenRoughnessMap.channel),specularMapUv:Le&&h(y.specularMap.channel),specularColorMapUv:R&&h(y.specularColorMap.channel),specularIntensityMapUv:A&&h(y.specularIntensityMap.channel),transmissionMapUv:B&&h(y.transmissionMap.channel),thicknessMapUv:J&&h(y.thicknessMap.channel),alphaMapUv:xe&&h(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pt||dt),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(Ye||xe),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&pt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ve,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ke,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:D.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&Vt.getTransfer(y.map.colorSpace)===en,decodeVideoTextureEmissive:He&&y.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(y.emissiveMap.colorSpace)===en,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ss,flipSided:y.side===qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ae&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&y.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function v(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)E.push(L),E.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(E,y),m(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function g(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function m(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function w(y){const E=d[y.type];let L;if(E){const I=Gi[E];L=zp.clone(I.uniforms)}else L=y.uniforms;return L}function P(y,E){let L=f.get(E);return L!==void 0?++L.usedTimes:(L=new a1(n,E,y,s),o.push(L),f.set(E,L)),L}function _(y){if(--y.usedTimes===0){const E=o.indexOf(y);o[E]=o[o.length-1],o.pop(),f.delete(y.cacheKey),y.destroy()}}function b(y){l.remove(y)}function T(){l.dispose()}return{getParameters:u,getProgramCacheKey:v,getUniforms:w,acquireProgram:P,releaseProgram:_,releaseShaderCache:b,programs:o,dispose:T}}function h1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,c){n.get(a)[l]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function p1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $u(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function l(d,h,u,v,g,m){let w=n[e];return w===void 0?(w={id:d.id,object:d,geometry:h,material:u,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},n[e]=w):(w.id=d.id,w.object=d,w.geometry=h,w.material=u,w.materialVariant=a(d),w.groupOrder=v,w.renderOrder=d.renderOrder,w.z=g,w.group=m),e++,w}function c(d,h,u,v,g,m,w){w.reversedDepth===!0&&(g=-g);const P=l(d,h,u,v,g,m);u.transmission>0?i.push(P):u.transparent===!0?s.push(P):t.push(P)}function o(d,h,u,v,g,m){const w=l(d,h,u,v,g,m);u.transmission>0?i.unshift(w):u.transparent===!0?s.unshift(w):t.unshift(w)}function f(d,h){t.length>1&&t.sort(d||p1),i.length>1&&i.sort(h||qu),s.length>1&&s.sort(h||qu)}function p(){for(let d=e,h=n.length;d<h;d++){const u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:p,sort:f}}function m1(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new $u,n.set(i,[a])):s>=r.length?(a=new $u,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function g1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new St};break;case"SpotLight":t={position:new oe,direction:new oe,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return n[e.id]=t,t}}}function x1(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let v1=0;function _1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function y1(n){const e=new g1,t=x1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new oe);const s=new oe,r=new qt,a=new qt;function l(o){let f=0,p=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let h=0,u=0,v=0,g=0,m=0,w=0,P=0,_=0,b=0,T=0,y=0,E=0,L=0,I=0;o.sort(_1);for(let D=0,W=o.length;D<W;D++){const U=o[D],K=U.color,ie=U.intensity,ee=U.distance;let Ee=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Xs?Ee=U.shadow.map.texture:Ee=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=K.r*ie,p+=K.g*ie,d+=K.b*ie;else if(U.isLightProbe){for(let le=0;le<9;le++)i.probe[le].addScaledVector(U.sh.coefficients[le],ie);I++}else if(U.isSunLight){const le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const _e=U.shadow,pe=t.get(U);pe.shadowIntensity=_e.intensity,pe.shadowBias=_e.bias,pe.shadowNormalBias=_e.normalBias,pe.shadowRadius=_e.radius,pe.shadowMapSize.copy(_e.mapSize).multiply(_e.getFrameExtents()),i.sunShadow[u]=pe,i.sunShadowMap[u]=Ee;const ke=_e.getViewportCount();for(let Fe=0;Fe<ke;Fe++)i.sunShadowMatrix[v+Fe]=_e.getMatrix(Fe),i.sunShadowCascade[v+Fe]=_e._cascadeData[Fe];v+=ke,u++}i.sun[h]=le,h++}else if(U.isDirectionalLight){const le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const _e=U.shadow,pe=t.get(U);pe.shadowIntensity=_e.intensity,pe.shadowBias=_e.bias,pe.shadowNormalBias=_e.normalBias,pe.shadowRadius=_e.radius,pe.shadowMapSize=_e.mapSize,i.directionalShadow[g]=pe,i.directionalShadowMap[g]=Ee,i.directionalShadowMatrix[g]=U.shadow.matrix,b++}i.directional[g]=le,g++}else if(U.isSpotLight){const le=e.get(U);le.position.setFromMatrixPosition(U.matrixWorld),le.color.copy(K).multiplyScalar(ie),le.distance=ee,le.coneCos=Math.cos(U.angle),le.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),le.decay=U.decay,i.spot[w]=le;const _e=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,_e.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[w]=_e.matrix,U.castShadow){const pe=t.get(U);pe.shadowIntensity=_e.intensity,pe.shadowBias=_e.bias,pe.shadowNormalBias=_e.normalBias,pe.shadowRadius=_e.radius,pe.shadowMapSize=_e.mapSize,i.spotShadow[w]=pe,i.spotShadowMap[w]=Ee,y++}w++}else if(U.isRectAreaLight){const le=e.get(U);le.color.copy(K).multiplyScalar(ie),le.halfWidth.set(U.width*.5,0,0),le.halfHeight.set(0,U.height*.5,0),i.rectArea[P]=le,P++}else if(U.isPointLight){const le=e.get(U);if(le.color.copy(U.color).multiplyScalar(U.intensity),le.distance=U.distance,le.decay=U.decay,U.castShadow){const _e=U.shadow,pe=t.get(U);pe.shadowIntensity=_e.intensity,pe.shadowBias=_e.bias,pe.shadowNormalBias=_e.normalBias,pe.shadowRadius=_e.radius,pe.shadowMapSize=_e.mapSize,pe.shadowCameraNear=_e.camera.near,pe.shadowCameraFar=_e.camera.far,i.pointShadow[m]=pe,i.pointShadowMap[m]=Ee,i.pointShadowMatrix[m]=U.shadow.matrix,T++}i.point[m]=le,m++}else if(U.isHemisphereLight){const le=e.get(U);le.skyColor.copy(U.color).multiplyScalar(ie),le.groundColor.copy(U.groundColor).multiplyScalar(ie),i.hemi[_]=le,_++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;const z=i.hash;(z.sunLength!==h||z.directionalLength!==g||z.pointLength!==m||z.spotLength!==w||z.rectAreaLength!==P||z.hemiLength!==_||z.numSunShadows!==u||z.numDirectionalShadows!==b||z.numPointShadows!==T||z.numSpotShadows!==y||z.numSpotMaps!==E||z.numLightProbes!==I)&&(i.sun.length=h,i.directional.length=g,i.spot.length=w,i.rectArea.length=P,i.point.length=m,i.hemi.length=_,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=I,z.sunLength=h,z.directionalLength=g,z.pointLength=m,z.spotLength=w,z.rectAreaLength=P,z.hemiLength=_,z.numSunShadows=u,z.numDirectionalShadows=b,z.numPointShadows=T,z.numSpotShadows=y,z.numSpotMaps=E,z.numLightProbes=I,i.version=v1++)}function c(o,f){let p=0,d=0,h=0,u=0,v=0,g=0;const m=f.matrixWorldInverse;for(let w=0,P=o.length;w<P;w++){const _=o[w];if(_.isSunLight){const b=i.sun[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),p++}else if(_.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(_.isSpotLight){const b=i.spot[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(_.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Yu(n){const e=new y1(n),t=[],i=[],s=[];function r(p){f.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function l(p){i.push(p)}function c(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function o(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function b1(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new Yu(n),e.set(s,[l])):r>=a.length?(l=new Yu(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`,S1=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],E1=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],Ku=new qt,Ur=new oe,ul=new oe;function T1(n,e,t){let i=new Sr;const s=new ht,r=new ht,a=new an,l=new Bp,c=new Gp,o={},f=t.maxTextureSize,p={[Ws]:qn,[qn]:Ws,[ss]:ss},d=new Ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:M1,fragmentShader:w1}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const u=new pn;u.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new kt(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let m=this.type;this.render=function(T,y,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===nh&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);const L=n.getRenderTarget(),I=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),D=n.state;D.setBlending(vr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const W=m!==this.type;W&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(K=>K.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,K=T.length;U<K;U++){const ie=T[U],ee=ie.shadow;if(ee===void 0){Rt("WebGLShadowMap:",ie,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);const Ee=ee.getFrameExtents();s.multiply(Ee),r.copy(ee.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Ee.x),s.x=r.x*Ee.x,ee.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Ee.y),s.y=r.y*Ee.y,ee.mapSize.y=r.y));const le=n.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=le,ee.map===null||W===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===$r){if(ie.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new Jn(s.x,s.y,{format:Xs,type:ki,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),ee.map.texture.name=ie.name+".shadowMap",ee.map.depthTexture=new Er(s.x,s.y,si),ee.map.depthTexture.name=ie.name+".shadowMapDepth",ee.map.depthTexture.format=Es,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Ln,ee.map.depthTexture.magFilter=Ln}else ie.isPointLight?(ee.map=new Hc(s.x),ee.map.depthTexture=new xd(s.x,Pi)):(ee.map=new Jn(s.x,s.y),ee.map.depthTexture=new Er(s.x,s.y,Pi)),ee.map.depthTexture.name=ie.name+".shadowMap",ee.map.depthTexture.format=Es,this.type===Qr?(ee.map.depthTexture.compareFunction=le?ad:od,ee.map.depthTexture.minFilter=Xn,ee.map.depthTexture.magFilter=Xn):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=Ln,ee.map.depthTexture.magFilter=Ln);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==s.x||ee.map.height!==s.y)&&ee.map.setSize(s.x,s.y);const _e=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();ie.isPointLight!==!0&&ee.updateMatrices(ie,E);const pe=(ee.camera.layers.mask&4294967294)!==0?ee.camera.layers:E.layers;for(let ke=0;ke<_e;ke++){const Fe=ee.getCamera(ke);if(ie.isPointLight){const te=ee.camera,ze=ee.matrix,Ue=ie.distance||te.far;Ue!==te.far&&(te.far=Ue,te.updateProjectionMatrix()),Ur.setFromMatrixPosition(ie.matrixWorld),te.position.copy(Ur),ul.copy(te.position),ul.add(S1[ke]),te.up.copy(E1[ke]),te.lookAt(ul),te.updateMatrixWorld(),ze.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Ku.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(Ku,te.coordinateSystem,te.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)n.setRenderTarget(ee.map,ke),n.clear();else{ke===0&&(n.setRenderTarget(ee.map),n.clear());const te=ee.getViewport(ke);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),D.viewport(a)}i=ee.getFrustum(ke),_(y,E,Fe,ie,pe,this.type)}ee.isPointLightShadow!==!0&&this.type===$r&&w(ee,E),ee.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(L,I,z)};function w(T,y){const E=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new Jn(s.x,s.y,{format:Xs,type:ki}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,E,d,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,E,h,v,null)}function P(T,y,E,L){let I=null;const z=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)I=z;else if(I=E.isPointLight===!0?c:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const D=I.uuid,W=y.uuid;let U=o[D];U===void 0&&(U={},o[D]=U);let K=U[W];K===void 0&&(K=I.clone(),U[W]=K,y.addEventListener("dispose",b)),I=K}if(I.visible=y.visible,I.wireframe=y.wireframe,L===$r?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:p[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const D=n.properties.get(I);D.light=E}return I}function _(T,y,E,L,I,z){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&z===$r)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const U=e.update(T),K=T.material;if(Array.isArray(K)){const ie=U.groups;for(let ee=0,Ee=ie.length;ee<Ee;ee++){const le=ie[ee],_e=K[le.materialIndex];if(_e&&_e.visible){const pe=P(T,_e,L,z);T.onBeforeShadow(n,T,y,E,U,pe,le),n.renderBufferDirect(E,null,U,pe,T,le),T.onAfterShadow(n,T,y,E,U,pe,le)}}}else if(K.visible){const ie=P(T,K,L,z);T.onBeforeShadow(n,T,y,E,U,ie,null),n.renderBufferDirect(E,null,U,ie,T,null),T.onAfterShadow(n,T,y,E,U,ie,null)}}const W=T.children;for(let U=0,K=W.length;U<K;U++)_(W[U],y,E,L,I,z)}function b(T){T.target.removeEventListener("dispose",b);for(const E in o){const L=o[E],I=T.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function A1(n,e){function t(){let A=!1;const B=new an;let J=null;const Q=new an(0,0,0,0);return{setMask:function(xe){J!==xe&&!A&&(n.colorMask(xe,xe,xe,xe),J=xe)},setLocked:function(xe){A=xe},setClear:function(xe,ve,ue,Ae,we){we===!0&&(xe*=Ae,ve*=Ae,ue*=Ae),B.set(xe,ve,ue,Ae),Q.equals(B)===!1&&(n.clearColor(xe,ve,ue,Ae),Q.copy(B))},reset:function(){A=!1,J=null,Q.set(-1,0,0,0)}}}function i(){let A=!1,B=!1,J=null,Q=null,xe=null;return{setReversed:function(ve){if(B!==ve){const ue=e.get("EXT_clip_control");ve?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),B=ve;const Ae=xe;xe=null,this.setClear(Ae)}},getReversed:function(){return B},setTest:function(ve){ve?Ve(n.DEPTH_TEST):Je(n.DEPTH_TEST)},setMask:function(ve){J!==ve&&!A&&(n.depthMask(ve),J=ve)},setFunc:function(ve){if(B&&(ve=Nh[ve]),Q!==ve){switch(ve){case El:n.depthFunc(n.NEVER);break;case Tl:n.depthFunc(n.ALWAYS);break;case Al:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Pl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ve}},setLocked:function(ve){A=ve},setClear:function(ve){xe!==ve&&(xe=ve,B&&(ve=1-ve),n.clearDepth(ve))},reset:function(){A=!1,J=null,Q=null,xe=null,B=!1}}}function s(){let A=!1,B=null,J=null,Q=null,xe=null,ve=null,ue=null,Ae=null,we=null;return{setTest:function(Ge){A||(Ge?Ve(n.STENCIL_TEST):Je(n.STENCIL_TEST))},setMask:function(Ge){B!==Ge&&!A&&(n.stencilMask(Ge),B=Ge)},setFunc:function(Ge,$e,Re){(J!==Ge||Q!==$e||xe!==Re)&&(n.stencilFunc(Ge,$e,Re),J=Ge,Q=$e,xe=Re)},setOp:function(Ge,$e,Re){(ve!==Ge||ue!==$e||Ae!==Re)&&(n.stencilOp(Ge,$e,Re),ve=Ge,ue=$e,Ae=Re)},setLocked:function(Ge){A=Ge},setClear:function(Ge){we!==Ge&&(n.clearStencil(Ge),we=Ge)},reset:function(){A=!1,B=null,J=null,Q=null,xe=null,ve=null,ue=null,Ae=null,we=null}}}const r=new t,a=new i,l=new s;let c={};const o=new WeakMap;let f={},p={},d={},h=new WeakMap,u=[],v=null,g=!1,m=null,w=null,P=null,_=null,b=null,T=null,y=null,E=new St(0,0,0),L=0,I=!1,z=null,D=null,W=null,U=null,K=null;const ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ee=!1,Ee=0;const le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(Ee=parseFloat(/^WebGL (\d)/.exec(le)[1]),ee=Ee>=1):le.indexOf("OpenGL ES")!==-1&&(Ee=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),ee=Ee>=2);let _e=null,pe={};const ke=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),te=new an().fromArray(ke),ze=new an().fromArray(Fe);function Ue(A,B,J,Q){const xe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(A,ve),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<J;ue++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(B+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ve}const Xe={};Xe[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ve(n.DEPTH_TEST),a.setFunc(oo),Ot(!1),pt($c),Ve(n.CULL_FACE),bt(vr);function Ve(A){f[A]!==!0&&(n.enable(A),f[A]=!0)}function Je(A){f[A]!==!1&&(n.disable(A),f[A]=!1)}function lt(A,B){return d[A]!==B?(n.bindFramebuffer(A,B),d[A]=B,A===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=B),A===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=B),!0):!1}function Ye(A,B){let J=u,Q=!1;if(A){J=h.get(B),J===void 0&&(J=[],h.set(B,J));const xe=A.textures;if(J.length!==xe.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,ue=xe.length;ve<ue;ve++)J[ve]=n.COLOR_ATTACHMENT0+ve;J.length=xe.length,Q=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,Q=!0);Q&&n.drawBuffers(J)}function vt(A){return v!==A?(n.useProgram(A),v=A,!0):!1}const _t={[pr]:n.FUNC_ADD,[sh]:n.FUNC_SUBTRACT,[rh]:n.FUNC_REVERSE_SUBTRACT};_t[oh]=n.MIN,_t[ah]=n.MAX;const ct={[lh]:n.ZERO,[ch]:n.ONE,[uh]:n.SRC_COLOR,[Wf]:n.SRC_ALPHA,[gh]:n.SRC_ALPHA_SATURATE,[ph]:n.DST_COLOR,[dh]:n.DST_ALPHA,[fh]:n.ONE_MINUS_SRC_COLOR,[Xf]:n.ONE_MINUS_SRC_ALPHA,[mh]:n.ONE_MINUS_DST_COLOR,[hh]:n.ONE_MINUS_DST_ALPHA,[xh]:n.CONSTANT_COLOR,[vh]:n.ONE_MINUS_CONSTANT_COLOR,[_h]:n.CONSTANT_ALPHA,[yh]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(A,B,J,Q,xe,ve,ue,Ae,we,Ge){if(A===vr){g===!0&&(Je(n.BLEND),g=!1);return}if(g===!1&&(Ve(n.BLEND),g=!0),A!==ih){if(A!==m||Ge!==I){if((w!==pr||b!==pr)&&(n.blendEquation(n.FUNC_ADD),w=pr,b=pr),Ge)switch(A){case eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yc:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",A);break}else switch(A){case eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",A);break}P=null,_=null,T=null,y=null,E.set(0,0,0),L=0,m=A,I=Ge}return}xe=xe||B,ve=ve||J,ue=ue||Q,(B!==w||xe!==b)&&(n.blendEquationSeparate(_t[B],_t[xe]),w=B,b=xe),(J!==P||Q!==_||ve!==T||ue!==y)&&(n.blendFuncSeparate(ct[J],ct[Q],ct[ve],ct[ue]),P=J,_=Q,T=ve,y=ue),(Ae.equals(E)===!1||we!==L)&&(n.blendColor(Ae.r,Ae.g,Ae.b,we),E.copy(Ae),L=we),m=A,I=!1}function Nt(A,B){A.side===ss?Je(n.CULL_FACE):Ve(n.CULL_FACE);let J=A.side===qn;B&&(J=!J),Ot(J),A.blending===eo&&A.transparent===!1?bt(vr):bt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);const Q=A.stencilWrite;l.setTest(Q),Q&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),He(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Ve(n.SAMPLE_ALPHA_TO_COVERAGE):Je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(A){z!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),z=A)}function pt(A){A!==eh?(Ve(n.CULL_FACE),A!==D&&(A===$c?n.cullFace(n.BACK):A===th?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Je(n.CULL_FACE),D=A}function tn(A){A!==W&&(ee&&n.lineWidth(A),W=A)}function He(A,B,J){A?(Ve(n.POLYGON_OFFSET_FILL),(U!==B||K!==J)&&(U=B,K=J,a.getReversed()&&(B=-B,J=-J),n.polygonOffset(B,J))):Je(n.POLYGON_OFFSET_FILL)}function Ke(A){A?Ve(n.SCISSOR_TEST):Je(n.SCISSOR_TEST)}function ut(A){A===void 0&&(A=n.TEXTURE0+ie-1),_e!==A&&(n.activeTexture(A),_e=A)}function dt(A,B,J){J===void 0&&(_e===null?J=n.TEXTURE0+ie-1:J=_e);let Q=pe[J];Q===void 0&&(Q={type:void 0,texture:void 0},pe[J]=Q),(Q.type!==A||Q.texture!==B)&&(_e!==J&&(n.activeTexture(J),_e=J),n.bindTexture(A,B||Xe[A]),Q.type=A,Q.texture=B)}function ne(){const A=pe[_e];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ut(){try{n.compressedTexImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function ft(){try{n.texSubImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function qe(){try{n.texSubImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function H(){try{n.compressedTexSubImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function j(){try{n.texStorage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function k(){try{n.texStorage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function C(){try{n.texImage2D(...arguments)}catch(A){Yt("WebGLState:",A)}}function X(){try{n.texImage3D(...arguments)}catch(A){Yt("WebGLState:",A)}}function Me(A){return p[A]!==void 0?p[A]:n.getParameter(A)}function de(A,B){p[A]!==B&&(n.pixelStorei(A,B),p[A]=B)}function Ce(A){te.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),te.copy(A))}function De(A){ze.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),ze.copy(A))}function Te(A,B){let J=o.get(B);J===void 0&&(J=new WeakMap,o.set(B,J));let Q=J.get(A);Q===void 0&&(Q=n.getUniformBlockIndex(B,A.name),n.uniformBlockBinding(B,Q,Q),J.set(A,Q))}function Le(A,B,J){const xe=o.get(B).get(A);c[xe]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,J),c[xe]=J)}function R(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},p={},_e=null,pe={},d={},c={},h=new WeakMap,u=[],v=null,g=!1,m=null,w=null,P=null,_=null,b=null,T=null,y=null,E=new St(0,0,0),L=0,I=!1,z=null,D=null,W=null,U=null,K=null,te.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Ve,disable:Je,bindFramebuffer:lt,drawBuffers:Ye,useProgram:vt,setBlending:bt,setMaterial:Nt,setFlipSided:Ot,setCullFace:pt,setLineWidth:tn,setPolygonOffset:He,setScissorTest:Ke,activeTexture:ut,bindTexture:dt,unbindTexture:ne,compressedTexImage2D:Ut,compressedTexImage3D:gt,texImage2D:C,texImage3D:X,pixelStorei:de,getParameter:Me,updateUBOMapping:Te,uniformBlockBinding:Le,texStorage2D:j,texStorage3D:k,texSubImage2D:ft,texSubImage3D:qe,compressedTexSubImage2D:Et,compressedTexSubImage3D:H,scissor:Ce,viewport:De,reset:R}}function R1(n,e,t,i,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new ht,f=new WeakMap,p=new Set;let d;const h=new WeakMap,u=new Set,v=new FinalizationRegistry(k=>u.delete(k));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,C){return g?new OffscreenCanvas(k,C):ga("canvas")}function w(k,C,X){let Me=1;const de=j(k);if((de.width>X||de.height>X)&&(Me=X/Math.max(de.width,de.height)),Me<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const Ce=Math.floor(Me*de.width),De=Math.floor(Me*de.height);d===void 0&&(d=m(Ce,De));const Te=C?m(Ce,De):d;return Te.width=Ce,Te.height=De,Te.getContext("2d").drawImage(k,0,0,Ce,De),Rt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Ce+"x"+De+")."),Te}else return"data"in k&&Rt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),k;return k}function P(k){return k.generateMipmaps}function _(k){n.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(k,C,X,Me,de,Ce=!1){if(k!==null){if(n[k]!==void 0)return n[k];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let De;Me&&(De=e.get("EXT_texture_norm16"),De||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Te=C;if(C===n.RED&&(X===n.FLOAT&&(Te=n.R32F),X===n.HALF_FLOAT&&(Te=n.R16F),X===n.UNSIGNED_BYTE&&(Te=n.R8),X===n.UNSIGNED_SHORT&&De&&(Te=De.R16_EXT),X===n.SHORT&&De&&(Te=De.R16_SNORM_EXT)),C===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Te=n.R8UI),X===n.UNSIGNED_SHORT&&(Te=n.R16UI),X===n.UNSIGNED_INT&&(Te=n.R32UI),X===n.BYTE&&(Te=n.R8I),X===n.SHORT&&(Te=n.R16I),X===n.INT&&(Te=n.R32I)),C===n.RG&&(X===n.FLOAT&&(Te=n.RG32F),X===n.HALF_FLOAT&&(Te=n.RG16F),X===n.UNSIGNED_BYTE&&(Te=n.RG8),X===n.UNSIGNED_SHORT&&De&&(Te=De.RG16_EXT),X===n.SHORT&&De&&(Te=De.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Te=n.RG8UI),X===n.UNSIGNED_SHORT&&(Te=n.RG16UI),X===n.UNSIGNED_INT&&(Te=n.RG32UI),X===n.BYTE&&(Te=n.RG8I),X===n.SHORT&&(Te=n.RG16I),X===n.INT&&(Te=n.RG32I)),C===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Te=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Te=n.RGB16UI),X===n.UNSIGNED_INT&&(Te=n.RGB32UI),X===n.BYTE&&(Te=n.RGB8I),X===n.SHORT&&(Te=n.RGB16I),X===n.INT&&(Te=n.RGB32I)),C===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Te=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Te=n.RGBA16UI),X===n.UNSIGNED_INT&&(Te=n.RGBA32UI),X===n.BYTE&&(Te=n.RGBA8I),X===n.SHORT&&(Te=n.RGBA16I),X===n.INT&&(Te=n.RGBA32I)),C===n.RGB&&(X===n.UNSIGNED_SHORT&&De&&(Te=De.RGB16_EXT),X===n.SHORT&&De&&(Te=De.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Te=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Te=n.R11F_G11F_B10F)),C===n.RGBA){const Le=Ce?ma:Vt.getTransfer(de);X===n.FLOAT&&(Te=n.RGBA32F),X===n.HALF_FLOAT&&(Te=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Te=Le===en?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&De&&(Te=De.RGBA16_EXT),X===n.SHORT&&De&&(Te=De.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Te=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Te=n.RGB5_A1)}return(Te===n.R16F||Te===n.R32F||Te===n.RG16F||Te===n.RG32F||Te===n.RGBA16F||Te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Te}function y(k,C){let X;return k?C===null||C===Pi||C===wr?X=n.DEPTH24_STENCIL8:C===si?X=n.DEPTH32F_STENCIL8:C===lo&&(X=n.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Pi||C===wr?X=n.DEPTH_COMPONENT24:C===si?X=n.DEPTH_COMPONENT32F:C===lo&&(X=n.DEPTH_COMPONENT16),X}function E(k,C){return P(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ln&&k.minFilter!==Xn?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function L(k){const C=new WeakRef(k);i.get(k).__ref=C,u.add(C),v.register(k,C,C)}function I(k){const C=i.get(k).__ref;C!==void 0&&(u.delete(C),v.unregister(C))}function z(k){W(k.target)}function D(k){U(k.target)}function W(k){k.removeEventListener("dispose",z),I(k),ie(k),k.isVideoTexture&&f.delete(k),k.isHTMLTexture&&p.delete(k)}function U(k){k.removeEventListener("dispose",D),I(k),Ee(k)}function K(){for(const k of u){const C=k.deref();C!==void 0&&(C.isRenderTarget===!0?U(C):W(C))}u.clear(),p.clear()}function ie(k){const C=i.get(k);if(C.__webglInit===void 0)return;const X=k.source,Me=h.get(X);if(Me){const de=Me[C.__cacheKey];de.usedTimes--,de.usedTimes===0&&ee(k),Object.keys(Me).length===0&&h.delete(X)}i.remove(k)}function ee(k){const C=i.get(k);n.deleteTexture(C.__webglTexture);const X=k.source,Me=h.get(X);delete Me[C.__cacheKey],a.memory.textures--}function Ee(k){const C=i.get(k);C.__depthDisposeCallback&&C.__depthDisposeCallback();const X=k.depthTexture;if(X&&X.renderTarget===k&&W(X),k.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(C.__webglFramebuffer[de]))for(let Ce=0;Ce<C.__webglFramebuffer[de].length;Ce++)n.deleteFramebuffer(C.__webglFramebuffer[de][Ce]);else n.deleteFramebuffer(C.__webglFramebuffer[de]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[de])}else{if(Array.isArray(C.__webglFramebuffer))for(let de=0;de<C.__webglFramebuffer.length;de++)n.deleteFramebuffer(C.__webglFramebuffer[de]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let de=0;de<C.__webglColorRenderbuffer.length;de++)C.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[de]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const Me=k.textures;for(let de=0,Ce=Me.length;de<Ce;de++){const De=i.get(Me[de]);De.__webglTexture&&(n.deleteTexture(De.__webglTexture),a.memory.textures--),i.remove(Me[de])}i.remove(k)}let le=0;function _e(){le=0}function pe(){return le}function ke(k){le=k}function Fe(){const k=le;return k>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),le+=1,k}function te(k){const C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.mipmapsAutoUpdate),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function ze(k,C){const X=i.get(k);if(k.isVideoTexture&&Et(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&X.__version!==k.version){const Me=k.image;if(Me===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(X,k,C);return}}else k.isExternalTexture&&(X.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+C)}function Ue(k,C){const X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){Nt(X,k,C);return}else k.isExternalTexture&&(X.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+C)}function Xe(k,C){const X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){Nt(X,k,C);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+C)}function Ve(k,C){const X=i.get(k);if(k.version>0&&X.__version!==k.version){Ot(X,k,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+C)}const Je={[Mr]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Ll]:n.MIRRORED_REPEAT},lt={[Ln]:n.NEAREST,[wh]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[La]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},Ye={[Ah]:n.NEVER,[ld]:n.ALWAYS,[Rh]:n.LESS,[od]:n.LEQUAL,[Ch]:n.EQUAL,[ad]:n.GEQUAL,[Ph]:n.GREATER,[kh]:n.NOTEQUAL};function vt(k,C){if(C.type===si&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Xn||C.magFilter===La||C.magFilter===go||C.magFilter===as||C.minFilter===Xn||C.minFilter===La||C.minFilter===go||C.minFilter===as)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,Je[C.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,Je[C.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,Je[C.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,lt[C.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,lt[C.minFilter]),C.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,Ye[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ln||C.minFilter!==go&&C.minFilter!==as||C.type===si&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function _t(k,C){let X=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",z),L(C));const Me=C.source;let de=h.get(Me);de===void 0&&(de={},h.set(Me,de));const Ce=te(C);if(Ce!==k.__cacheKey){de[Ce]===void 0&&(de[Ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),de[Ce].usedTimes++;const De=de[k.__cacheKey];De!==void 0&&(de[k.__cacheKey].usedTimes--,De.usedTimes===0&&ee(C)),k.__cacheKey=Ce,k.__webglTexture=de[Ce].texture}return X}function ct(k,C,X){return Math.floor(Math.floor(k/X)/C)}function bt(k,C,X,Me){const Ce=k.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,X,Me,C.data);else{Ce.sort((A,B)=>A.start-B.start);let De=0;for(let A=1;A<Ce.length;A++){const B=Ce[De],J=Ce[A],Q=B.start+B.count,xe=ct(J.start,C.width,4),ve=ct(B.start,C.width,4);J.start<=Q+1&&xe===ve&&ct(J.start+J.count-1,C.width,4)===xe?B.count=Math.max(B.count,J.start+J.count-B.start):(++De,Ce[De]=J)}Ce.length=De+1;const Te=t.getParameter(n.UNPACK_ROW_LENGTH),Le=t.getParameter(n.UNPACK_SKIP_PIXELS),R=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let A=0,B=Ce.length;A<B;A++){const J=Ce[A],Q=Math.floor(J.start/4),xe=Math.ceil(J.count/4),ve=Q%C.width,ue=Math.floor(Q/C.width),Ae=xe,we=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,ve,ue,Ae,we,X,Me,C.data)}k.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(n.UNPACK_SKIP_ROWS,R)}}function Nt(k,C,X){let Me=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Me=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Me=n.TEXTURE_3D);const de=_t(k,C),Ce=C.source;t.bindTexture(Me,k.__webglTexture,n.TEXTURE0+X);const De=i.get(Ce);if(Ce.version!==De.__version||de===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const we=Vt.getPrimaries(Vt.workingColorSpace),Ge=C.colorSpace===Si?null:Vt.getPrimaries(C.colorSpace),$e=C.colorSpace===Si||we===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Le=w(C.image,!1,s.maxTextureSize);Le=H(C,Le);const R=r.convert(C.format,C.colorSpace),A=r.convert(C.type);let B=T(C.internalFormat,R,A,C.normalized,C.colorSpace,C.isVideoTexture);vt(Me,C);let J;const Q=C.mipmaps,xe=C.isVideoTexture!==!0,ve=De.__version===void 0||de===!0,ue=Ce.dataReady,Ae=E(C,Le);if(C.isDepthTexture)B=y(C.format===Ss,C.type),ve&&(xe?t.texStorage2D(n.TEXTURE_2D,1,B,Le.width,Le.height):t.texImage2D(n.TEXTURE_2D,0,B,Le.width,Le.height,0,R,A,null));else if(C.isDataTexture)if(Q.length>0){xe&&ve&&t.texStorage2D(n.TEXTURE_2D,Ae,B,Q[0].width,Q[0].height);for(let we=0,Ge=Q.length;we<Ge;we++)J=Q[we],xe?ue&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,J.width,J.height,R,A,J.data):t.texImage2D(n.TEXTURE_2D,we,B,J.width,J.height,0,R,A,J.data);C.generateMipmaps=!1}else xe?(ve&&t.texStorage2D(n.TEXTURE_2D,Ae,B,Le.width,Le.height),ue&&bt(C,Le,R,A)):t.texImage2D(n.TEXTURE_2D,0,B,Le.width,Le.height,0,R,A,Le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){xe&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,B,Q[0].width,Q[0].height,Le.depth);for(let we=0,Ge=Q.length;we<Ge;we++)if(J=Q[we],C.format!==ri)if(R!==null)if(xe){if(ue)if(C.layerUpdates.size>0){const $e=Ru(J.width,J.height,C.format,C.type);for(const Re of C.layerUpdates){const nt=J.data.subarray(Re*$e/J.data.BYTES_PER_ELEMENT,(Re+1)*$e/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,Re,J.width,J.height,1,R,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,J.width,J.height,Le.depth,R,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,B,J.width,J.height,Le.depth,0,J.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,J.width,J.height,Le.depth,R,A,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,B,J.width,J.height,Le.depth,0,R,A,J.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{xe&&ve&&t.texStorage2D(n.TEXTURE_2D,Ae,B,Q[0].width,Q[0].height);for(let we=0,Ge=Q.length;we<Ge;we++)J=Q[we],C.format!==ri?R!==null?xe?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,J.width,J.height,R,J.data):t.compressedTexImage2D(n.TEXTURE_2D,we,B,J.width,J.height,0,J.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ue&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,J.width,J.height,R,A,J.data):t.texImage2D(n.TEXTURE_2D,we,B,J.width,J.height,0,R,A,J.data)}else if(C.isDataArrayTexture)if(xe){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,B,Le.width,Le.height,Le.depth),ue)if(C.layerUpdates.size>0){const we=Ru(Le.width,Le.height,C.format,C.type);for(const Ge of C.layerUpdates){const $e=Le.data.subarray(Ge*we/Le.data.BYTES_PER_ELEMENT,(Ge+1)*we/Le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,Le.width,Le.height,1,R,A,$e)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Le.width,Le.height,Le.depth,R,A,Le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,B,Le.width,Le.height,Le.depth,0,R,A,Le.data);else if(C.isData3DTexture)xe?(ve&&t.texStorage3D(n.TEXTURE_3D,Ae,B,Le.width,Le.height,Le.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Le.width,Le.height,Le.depth,R,A,Le.data)):t.texImage3D(n.TEXTURE_3D,0,B,Le.width,Le.height,Le.depth,0,R,A,Le.data);else if(C.isFramebufferTexture){if(ve)if(xe)t.texStorage2D(n.TEXTURE_2D,Ae,B,Le.width,Le.height);else{let we=Le.width,Ge=Le.height;for(let $e=0;$e<Ae;$e++)t.texImage2D(n.TEXTURE_2D,$e,B,we,Ge,0,R,A,null),we>>=1,Ge>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const we=n.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),Le.parentNode!==we){we.appendChild(Le),p.add(C),we.onpaint=Ge=>{const $e=Ge.changedElements;for(const Re of p)$e.includes(Re.image)&&(Re.needsUpdate=!0)},we.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Le);else{const $e=n.RGBA,Re=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,Re,nt,Le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Q.length>0){if(xe&&ve){const we=j(Q[0]);t.texStorage2D(n.TEXTURE_2D,Ae,B,we.width,we.height)}for(let we=0,Ge=Q.length;we<Ge;we++)J=Q[we],xe?ue&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,R,A,J):t.texImage2D(n.TEXTURE_2D,we,B,R,A,J);C.generateMipmaps=!1}else if(xe){if(ve){const we=j(Le);t.texStorage2D(n.TEXTURE_2D,Ae,B,we.width,we.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,R,A,Le)}else t.texImage2D(n.TEXTURE_2D,0,B,R,A,Le);P(C)&&C.mipmapsAutoUpdate===!0&&_(Me),De.__version=Ce.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function Ot(k,C,X){if(C.image.length!==6)return;const Me=_t(k,C),de=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+X);const Ce=i.get(de);if(de.version!==Ce.__version||Me===!0){t.activeTexture(n.TEXTURE0+X);const De=Vt.getPrimaries(Vt.workingColorSpace),Te=C.colorSpace===Si?null:Vt.getPrimaries(C.colorSpace),Le=C.colorSpace===Si||De===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const R=C.isCompressedTexture||C.image[0].isCompressedTexture,A=C.image[0]&&C.image[0].isDataTexture,B=[];for(let Re=0;Re<6;Re++)!R&&!A?B[Re]=w(C.image[Re],!0,s.maxCubemapSize):B[Re]=A?C.image[Re].image:C.image[Re],B[Re]=H(C,B[Re]);const J=B[0],Q=r.convert(C.format,C.colorSpace),xe=r.convert(C.type);let ve=T(C.internalFormat,Q,xe,C.normalized,C.colorSpace);const ue=C.isVideoTexture!==!0,Ae=Ce.__version===void 0||Me===!0,we=de.dataReady;let Ge=E(C,J);vt(n.TEXTURE_CUBE_MAP,C);let $e;if(C.isDepthTexture){if(ve=y(C.format===Ss,C.type),Ae)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ve,J.width,J.height,0,Q,xe,null)}else if(R){ue&&Ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ve,J.width,J.height);for(let Re=0;Re<6;Re++){$e=B[Re].mipmaps;for(let nt=0;nt<$e.length;nt++){const Tt=$e[nt];C.format!==ri?Q!==null?ue?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Tt.width,Tt.height,Q,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,ve,Tt.width,Tt.height,0,Tt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Tt.width,Tt.height,Q,xe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,ve,Tt.width,Tt.height,0,Q,xe,Tt.data)}}}else{if($e=C.mipmaps,ue&&Ae){$e.length>0&&Ge++;const Re=j(B[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ve,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(A){ue?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,B[Re].width,B[Re].height,Q,xe,B[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ve,B[Re].width,B[Re].height,0,Q,xe,B[Re].data);for(let nt=0;nt<$e.length;nt++){const xt=$e[nt].image[Re].image;ue?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,xt.width,xt.height,Q,xe,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,ve,xt.width,xt.height,0,Q,xe,xt.data)}}else{ue?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Q,xe,B[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,ve,Q,xe,B[Re]);for(let nt=0;nt<$e.length;nt++){const Tt=$e[nt];ue?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,Q,xe,Tt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,ve,Q,xe,Tt.image[Re])}}}P(C)&&C.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Ce.__version=de.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function pt(k,C,X,Me,de,Ce){const De=r.convert(X.format,X.colorSpace),Te=r.convert(X.type),Le=T(X.internalFormat,De,Te,X.normalized,X.colorSpace),R=i.get(C),A=i.get(X);if(A.__renderTarget=C,!R.__hasExternalTextures){const B=Math.max(1,C.width>>Ce),J=Math.max(1,C.height>>Ce);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Ce,Le,B,J,C.depth,0,De,Te,null):t.texImage2D(de,Ce,Le,B,J,0,De,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),qe(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Me,de,A.__webglTexture,0,ft(C)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Me,de,A.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tn(k,C,X){if(n.bindRenderbuffer(n.RENDERBUFFER,k),C.depthBuffer){const Me=C.depthTexture,de=Me&&Me.isDepthTexture?Me.type:null,Ce=y(C.stencilBuffer,de),De=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;qe(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(C),Ce,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(C),Ce,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,k)}else{const Me=C.textures;for(let de=0;de<Me.length;de++){const Ce=Me[de],De=r.convert(Ce.format,Ce.colorSpace),Te=r.convert(Ce.type),Le=T(Ce.internalFormat,De,Te,Ce.normalized,Ce.colorSpace);qe(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(C),Le,C.width,C.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(C),Le,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Le,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function He(k,C,X){const Me=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const de=i.get(C.depthTexture);de.__renderTarget=C;const Ce=Me?C.depthTexture.image[0]:C.depthTexture.image;(!de.__webglTexture||Ce.width!==C.width||Ce.height!==C.height)&&(Ce.width=C.width,Ce.height=C.height,C.depthTexture.needsUpdate=!0),Me?Ve(C.depthTexture,0):ze(C.depthTexture,0);const De=de.__webglTexture,Te=ft(C),Le=Me?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,R=C.depthTexture.format===Ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Es)qe(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,Le,De,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,R,Le,De,0);else if(C.depthTexture.format===Ss)qe(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,R,Le,De,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,R,Le,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(k){const C=i.get(k),X=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){const Me=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Me){const de=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Me.removeEventListener("dispose",de)};Me.addEventListener("dispose",de),C.__depthDisposeCallback=de}C.__boundDepthTexture=Me}if(k.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let Me=0;Me<6;Me++)He(C.__webglFramebuffer[Me],k,Me);else k.texture.mipmaps.length>0?He(C.__webglFramebuffer[0],k,0):He(C.__webglFramebuffer,k,0);else if(X){C.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Me]),C.__webglDepthbuffer[Me]===void 0)C.__webglDepthbuffer[Me]=n.createRenderbuffer(),tn(C.__webglDepthbuffer[Me],k,!1);else{const de=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=C.__webglDepthbuffer[Me];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ce)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),tn(C.__webglDepthbuffer,k,!1);else{const de=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(k,C,X){const Me=i.get(k);C!==void 0&&pt(Me.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ke(k)}function dt(k){const C=k.texture,X=i.get(k),Me=i.get(C);k.addEventListener("dispose",D),L(k);const de=k.textures,Ce=k.isWebGLCubeRenderTarget===!0,De=de.length>1;if(De||(Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture()),Me.__version=C.version,a.memory.textures++),Ce){X.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(C.mipmaps.length>0){X.__webglFramebuffer[Te]=[];for(let Le=0;Le<C.mipmaps.length;Le++)X.__webglFramebuffer[Te][Le]=n.createFramebuffer()}else X.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let Te=0;Te<C.mipmaps.length;Te++)X.__webglFramebuffer[Te]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(De)for(let Te=0,Le=de.length;Te<Le;Te++){const R=i.get(de[Te]);R.__webglTexture===void 0&&(R.__webglTexture=n.createTexture(),a.memory.textures++)}if(k.samples>0&&qe(k)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Te=0;Te<de.length;Te++){const Le=de[Te];X.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Te]);const R=r.convert(Le.format,Le.colorSpace),A=r.convert(Le.type),B=T(Le.internalFormat,R,A,Le.normalized,Le.colorSpace,k.isXRRenderTarget===!0),J=ft(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,B,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,X.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),tn(X.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,Me.__webglTexture),vt(n.TEXTURE_CUBE_MAP,C);for(let Te=0;Te<6;Te++)if(C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)pt(X.__webglFramebuffer[Te][Le],k,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Le);else pt(X.__webglFramebuffer[Te],k,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);P(C)?_(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(De){for(let Te=0,Le=de.length;Te<Le;Te++){const R=de[Te],A=i.get(R);let B=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(B=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,A.__webglTexture),vt(B,R),pt(X.__webglFramebuffer,k,R,n.COLOR_ATTACHMENT0+Te,B,0),P(R)&&_(B)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Te=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,Me.__webglTexture),vt(Te,C),C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)pt(X.__webglFramebuffer[Le],k,C,n.COLOR_ATTACHMENT0,Te,Le);else pt(X.__webglFramebuffer,k,C,n.COLOR_ATTACHMENT0,Te,0);P(C)?_(Te):C.mipmaps.length>0&&n.texParameteri(Te,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&Ke(k)}function ne(k){const C=k.textures;for(let X=0,Me=C.length;X<Me;X++){const de=C[X];if(P(de)&&de.mipmapsAutoUpdate===!0){const Ce=b(k),De=i.get(de).__webglTexture;t.bindTexture(Ce,De),_(Ce),t.unbindTexture()}}}const Ut=[];function gt(k){if(k.samples>0){if(qe(k)===!1){const C=k.textures,X=k.width,Me=k.height;let de=n.COLOR_BUFFER_BIT;const Ce=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(k),Te=C.length>1;if(Te)for(let R=0;R<C.length;R++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let R=0;R<C.length;R++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[R]);const A=i.get(C[R]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,X,Me,0,0,X,Me,de,n.NEAREST),c===!0&&(Ut.length=0,Ut.push(n.COLOR_ATTACHMENT0+R),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Ut.push(Ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let R=0;R<C.length;R++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,De.__webglColorRenderbuffer[R]);const A=i.get(C[R]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,A,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&c){const C=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ft(k){return Math.min(s.maxSamples,k.samples)}function qe(k){const C=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Et(k){const C=a.render.frame;f.get(k)!==C&&(f.set(k,C),k.update())}function H(k,C){const X=k.colorSpace,Me=k.format,de=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||X!==pa&&X!==Si&&(Vt.getTransfer(X)===en?(Me!==ri||de!==Kn)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",X)),C}function j(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(o.width=k.naturalWidth||k.width,o.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(o.width=k.displayWidth,o.height=k.displayHeight):(o.width=k.width,o.height=k.height),o}this.allocateTextureUnit=Fe,this.resetTextureUnits=_e,this.getTextureUnits=pe,this.setTextureUnits=ke,this.setTexture2D=ze,this.setTexture2DArray=Ue,this.setTexture3D=Xe,this.setTextureCube=Ve,this.rebindTextures=ut,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=qe,this.dispose=K}function C1(n,e){function t(i,s=Si){let r;const a=Vt.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ed)return n.BYTE;if(i===td)return n.SHORT;if(i===lo)return n.UNSIGNED_SHORT;if(i===Cc)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===ki)return n.HALF_FLOAT;if(i===sd)return n.ALPHA;if(i===rd)return n.RGB;if(i===ri)return n.RGBA;if(i===Es)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===wa)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Dc)return n.RGBA_INTEGER;if(i===Zo||i===Qo||i===ea||i===ta)if(a===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Il||i===Dl||i===zl||i===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl||i===Gl||i===fa||i===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ul||i===Fl)return a===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ol)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bl)return r.COMPRESSED_R11_EAC;if(i===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fa)return r.COMPRESSED_RG11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vl||i===Wl||i===Xl||i===ql||i===$l||i===Yl||i===Kl||i===Jl||i===jl||i===Zl||i===Ql||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zl)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oc||i===ac||i===da||i===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`;class L1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ts({vertexShader:P1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I1 extends $s{constructor(e,t){super();const i=this;let s=null,r=1,a=null,l="local-floor",c=1,o=null,f=null,p=null,d=null,h=null,u=null;const v=typeof XRWebGLBinding<"u",g=new L1,m={},w=t.getContextAttributes();let P=null,_=null;const b=[],T=[],y=new ht;let E=null,L=null;const I=new ti;I.viewport=new an;const z=new ti;z.viewport=new an;const D=[I,z],W=new Xp;let U=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ze=b[te];return ze===void 0&&(ze=new Ga,b[te]=ze),ze.getTargetRaySpace()},this.getControllerGrip=function(te){let ze=b[te];return ze===void 0&&(ze=new Ga,b[te]=ze),ze.getGripSpace()},this.getHand=function(te){let ze=b[te];return ze===void 0&&(ze=new Ga,b[te]=ze),ze.getHandSpace()};function ie(te){const ze=T.indexOf(te.inputSource);if(ze===-1)return;const Ue=b[ze];Ue!==void 0&&(Ue.update(te.inputSource,te.frame,o||a),Ue.dispatchEvent({type:te.type,data:te.inputSource}))}function ee(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",Ee);for(let te=0;te<b.length;te++){const ze=T[te];ze!==null&&(T[te]=null,b[te].disconnect(ze))}U=null,K=null,g.reset();for(const te in m)delete m[te];if(e.setRenderTarget(P),h=null,d=null,p=null,s=null,_=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),L!==null){const te=L.camera;te.fov=L.fov,te.zoom=L.zoom,te.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,i.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(te){o=te},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",Ee),w.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Xe=null,Ve=null;w.depth&&(Ve=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=w.stencil?Ss:Es,Xe=w.stencil?wr:Pi);const Je={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Jn(d.textureWidth,d.textureHeight,{format:ri,type:Kn,depthTexture:new Er(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ue={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Jn(h.framebufferWidth,h.framebufferHeight,{format:ri,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Ee(te){for(let ze=0;ze<te.removed.length;ze++){const Ue=te.removed[ze],Xe=T.indexOf(Ue);Xe>=0&&(T[Xe]=null,b[Xe].disconnect(Ue))}for(let ze=0;ze<te.added.length;ze++){const Ue=te.added[ze];let Xe=T.indexOf(Ue);if(Xe===-1){for(let Je=0;Je<b.length;Je++)if(Je>=T.length){T.push(Ue),Xe=Je;break}else if(T[Je]===null){T[Je]=Ue,Xe=Je;break}if(Xe===-1)break}const Ve=b[Xe];Ve&&Ve.connect(Ue)}}function le(te,ze){ze===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ze.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ze=te.near,Ue=te.far;g.texture!==null&&(g.depthNear>0&&(ze=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),W.near=z.near=I.near=ze,W.far=z.far=I.far=Ue,(U!==W.near||K!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),U=W.near,K=W.far),W.layers.mask=te.layers.mask|6,I.layers.mask=W.layers.mask&-5,z.layers.mask=W.layers.mask&-3;const Xe=te.parent,Ve=W.cameras;le(W,Xe);for(let Je=0;Je<Ve.length;Je++)le(Ve[Je],Xe);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&te.isPerspectiveCamera&&(L={camera:te,fov:te.fov,zoom:te.zoom}),_e(te,W,Xe)};function _e(te,ze,Ue){Ue===null?te.matrix.copy(ze.matrixWorld):(te.matrix.copy(Ue.matrixWorld),te.matrix.invert(),te.matrix.multiply(ze.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ze.projectionMatrix),te.projectionMatrixInverse.copy(ze.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=xa*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(te){c=te,d!==null&&(d.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(te){return m[te]};let pe=null;function ke(te,ze){if(f=ze.getViewerPose(o||a),u=ze,f!==null){const Ue=f.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Xe=!1;Ue.length!==W.cameras.length&&(W.cameras.length=0,Xe=!0);for(let Ye=0;Ye<Ue.length;Ye++){const vt=Ue[Ye];let _t=null;if(h!==null)_t=h.getViewport(vt);else{const bt=p.getViewSubImage(d,vt);_t=bt.viewport,Ye===0&&(e.setRenderTargetTextures(_,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(_))}let ct=D[Ye];ct===void 0&&(ct=new ti,ct.layers.enable(Ye),ct.viewport=new an,D[Ye]=ct),ct.matrix.fromArray(vt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(vt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(_t.x,_t.y,_t.width,_t.height),Ye===0&&(W.matrix.copy(ct.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Xe===!0&&W.cameras.push(ct)}const Ve=s.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=i.getBinding();const Ye=p.getDepthInformation(Ue[0]);Ye&&Ye.isValid&&Ye.texture&&g.init(Ye,s.renderState)}if(Ve&&Ve.includes("camera-access")&&v){e.state.unbindTexture(),p=i.getBinding();for(let Ye=0;Ye<Ue.length;Ye++){const vt=Ue[Ye].camera;if(vt){let _t=m[vt];_t||(_t=new vd,m[vt]=_t);const ct=p.getCameraImage(vt);_t.sourceTexture=ct}}}}for(let Ue=0;Ue<b.length;Ue++){const Xe=T[Ue],Ve=b[Ue];Xe!==null&&Ve!==void 0&&Ve.update(Xe,ze,o||a)}pe&&pe(te,ze),ze.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ze}),u=null}const Fe=new Rd;Fe.setAnimationLoop(ke),this.setAnimationLoop=function(te){pe=te},this.dispose=function(){}}}const D1=new qt,Fd=new Dt;Fd.set(-1,0,0,0,1,0,0,0,1);function z1(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Md(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,w,P,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&h(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,w,P):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const w=e.get(m),P=w.envMap,_=w.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(_)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,w,P){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=P*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,w){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const w=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N1(n,e,t,i){let s={},r={};function a(w,P){const _=P.program;i.uniformBlockBinding(w,_,s[w.id])}function l(w,P){let _=s[w.id];_===void 0&&(u(w),_=c(w),s[w.id]=_,w.addEventListener("dispose",g));const b=P.program;i.updateUBOMapping(w,b);const T=e.render.frame;r[w.id]!==T&&(o(w),r[w.id]=T)}function c(w){const P=n.createBuffer(),_=w.__size,b=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function o(w){const P=s[w.id],_=w.uniforms,b=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let T=0,y=_.length;T<y;T++){const E=_[T];if(Array.isArray(E))for(let L=0,I=E.length;L<I;L++)f(E[L],T,L,b);else f(E,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,P,_,b){if(d(w,P,_,b)===!0){const T=w.__offset,y=w.value;if(Array.isArray(y)){let E=0;for(let L=0;L<y.length;L++){const I=y[L],z=v(I,!0);p(I,w.__data,E),E+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,w.__data)}}function p(w,P,_){typeof w=="number"||typeof w=="boolean"?P[_]=w:w.isMatrix3?(P[_]=w.elements[0],P[_+1]=w.elements[1],P[_+2]=w.elements[2],P[_+3]=0,P[_+4]=w.elements[3],P[_+5]=w.elements[4],P[_+6]=w.elements[5],P[_+7]=0,P[_+8]=w.elements[6],P[_+9]=w.elements[7],P[_+10]=w.elements[8],P[_+11]=0):ArrayBuffer.isView(w)?P.set(w.subarray(0,P.length-_),_):w.toArray(P,_)}function d(w,P,_,b){const T=w.value,y=P+"_"+_;if(Array.isArray(T)){b[y]===void 0&&(b[y]=[]);const E=b[y];let L=!1;for(let I=0;I<T.length;I++)h(T[I],E,I)===!0&&(L=!0);return L}return h(T,b,y)}function h(w,P,_){if(P[_]===void 0)return typeof w=="number"||typeof w=="boolean"?P[_]=w:ArrayBuffer.isView(w)?P[_]=w.slice():P[_]=w.clone(),!0;{const b=P[_];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return P[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function u(w){const P=w.uniforms;let _=0;const b=16;for(let y=0,E=P.length;y<E;y++){const L=Array.isArray(P[y])?P[y]:[P[y]];for(let I=0,z=L.length;I<z;I++){const D=L[I],W=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(P[y])||Array.isArray(D.value);let K=_;for(let ee=0,Ee=W.length;ee<Ee;ee++){const le=W[ee],_e=v(le,U),pe=_%b,ke=pe%_e.boundary,Fe=pe+ke;_+=ke,Fe!==0&&b-Fe<_e.storage&&(_+=b-Fe),ee===0&&(K=_),_+=_e.storage}const ie=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new ie((_-K)/Float32Array.BYTES_PER_ELEMENT),D.__offset=K}}const T=_%b;return T>0&&(_+=b-T),w.__size=_,w.__cache={},this}function v(w,P){const _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",w),P===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(w){const P=w.target;P.removeEventListener("dispose",g),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(const w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:l,dispose:m}}const U1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function F1(){return Di===null&&(Di=new yr(U1,16,16,Xs,ki),Di.name="DFG_LUT",Di.minFilter=Xn,Di.magFilter=Xn,Di.wrapS=os,Di.wrapT=os,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class O1{constructor(e={}){const{canvas:t=Dh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Kn}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;const v=h,g=new Set([Dc,Ic,wa]),m=new Set([Kn,Pi,lo,wr,Pc,kc]),w=new Uint32Array(4),P=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let b=null,T=null;const y=[],E=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let z=!1,D=null,W=null,U=null,K=null;this._outputColorSpace=kn;let ie=0,ee=0,Ee=null,le=-1,_e=null;const pe=new an,ke=new an;let Fe=null;const te=new St(0);let ze=0,Ue=t.width,Xe=t.height,Ve=1,Je=null,lt=null;const Ye=new an(0,0,Ue,Xe),vt=new an(0,0,Ue,Xe);let _t=!1;const ct=new Sr,bt=new Sa;let Nt=!1,Ot=!1;const pt=new qt,tn=new oe,He=new an,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function dt(){return Ee===null?Ve:1}let ne=i;function Ut(F,ae){return t.getContext(F,ae)}let gt,ft,qe,Et,H,j,k,C,X,Me,de,Ce,De,Te,Le,R,A,B,J,Q,xe,ve,ue;try{const F={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ac}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Re,!1),ne===null){const ae="webgl2";if(ne=Ut(ae,F),ne===null)throw Ut(ae)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(F){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Yt("WebGLRenderer: "+F.message),F}function Ae(){gt=new Hg(ne),gt.init(),xe=new C1(ne,gt),ft=new kg(ne,gt,e,xe),qe=new A1(ne,gt),ft.reversedDepthBuffer&&d&&qe.buffers.depth.setReversed(!0),W=ne.createFramebuffer(),U=ne.createFramebuffer(),K=ne.createFramebuffer(),Et=new Xg(ne),H=new h1,j=new R1(ne,gt,qe,H,ft,xe,Et),k=new Gg(I),C=new $p(ne),ve=new Cg(ne,C),X=new Vg(ne,C,Et,ve),Me=new $g(ne,X,C,ve,Et),B=new qg(ne,ft,j),Le=new Lg(H),de=new d1(I,k,gt,ft,ve,Le),Ce=new z1(I,H),De=new m1,Te=new b1(gt),A=new Rg(I,k,qe,Me,u,c),R=new T1(I,Me,ft),ue=new N1(ne,Et,ft,qe),J=new Pg(ne,gt,Et),Q=new Wg(ne,gt,Et),Et.programs=de.programs,I.capabilities=ft,I.extensions=gt,I.properties=H,I.renderLists=De,I.shadowMap=R,I.state=qe,I.info=Et}v!==Kn&&(L=new Kg(v,t.width,t.height,l,s,r));const we=new I1(I,ne);this.xr=we,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){const F=gt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=gt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(F){F!==void 0&&(Ve=F,this.setSize(Ue,Xe,!1))},this.getSize=function(F){return F.set(Ue,Xe)},this.setSize=function(F,ae,Ie=!0){if(we.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=F,Xe=ae,t.width=Math.floor(F*Ve),t.height=Math.floor(ae*Ve),Ie===!0&&(t.style.width=F+"px",t.style.height=ae+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,F,ae)},this.getDrawingBufferSize=function(F){return F.set(Ue*Ve,Xe*Ve).floor()},this.setDrawingBufferSize=function(F,ae,Ie){Ue=F,Xe=ae,Ve=Ie,t.width=Math.floor(F*Ie),t.height=Math.floor(ae*Ie),this.setViewport(0,0,F,ae)},this.setEffects=function(F){if(v===Kn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let ae=0;ae<F.length;ae++)if(F[ae].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(pe)},this.getViewport=function(F){return F.copy(Ye)},this.setViewport=function(F,ae,Ie,ye){F.isVector4?Ye.set(F.x,F.y,F.z,F.w):Ye.set(F,ae,Ie,ye),qe.viewport(pe.copy(Ye).multiplyScalar(dt()).round())},this.getScissor=function(F){return F.copy(vt)},this.setScissor=function(F,ae,Ie,ye){F.isVector4?vt.set(F.x,F.y,F.z,F.w):vt.set(F,ae,Ie,ye),qe.scissor(ke.copy(vt).multiplyScalar(dt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(F){qe.setScissorTest(_t=F)},this.setOpaqueSort=function(F){Je=F},this.setTransparentSort=function(F){lt=F},this.getClearColor=function(F){return F.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(F=!0,ae=!0,Ie=!0){let ye=0;if(F){let Se=!1;if(Ee!==null){const Qe=Ee.texture.format;Se=g.has(Qe)}if(Se){const Qe=Ee.texture.type,x=m.has(Qe),M=A.getClearColor(),N=A.getClearAlpha(),O=M.r,q=M.g,ge=M.b;x?(w[0]=O,w[1]=q,w[2]=ge,w[3]=N,ne.clearBufferuiv(ne.COLOR,0,w)):(P[0]=O,P[1]=q,P[2]=ge,P[3]=N,ne.clearBufferiv(ne.COLOR,0,P))}else ye|=ne.COLOR_BUFFER_BIT}ae&&(ye|=ne.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ie&&(ye|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ye!==0&&ne.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),D=F},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),A.dispose(),De.dispose(),Te.dispose(),j.dispose(),H.dispose(),k.dispose(),Me.dispose(),X.dispose(),ve.dispose(),ue.dispose(),de.dispose(),we.dispose(),we.removeEventListener("sessionstart",tt),we.removeEventListener("sessionend",Qt),mt.stop()};function Ge(F){F.preventDefault(),Qc("WebGLRenderer: Context Lost."),z=!0}function $e(){Qc("WebGLRenderer: Context Restored."),z=!1;const F=Et.autoReset,ae=R.enabled,Ie=R.autoUpdate,ye=R.needsUpdate,Se=R.type;Ae(),Et.autoReset=F,R.enabled=ae,R.autoUpdate=Ie,R.needsUpdate=ye,R.type=Se}function Re(F){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function nt(F){const ae=F.target;ae.removeEventListener("dispose",nt),Tt(ae)}function Tt(F){xt(F),H.remove(F)}function xt(F){const ae=H.get(F).programs;ae!==void 0&&(ae.forEach(function(Ie){de.releaseProgram(Ie)}),F.isShaderMaterial&&de.releaseShaderCache(F))}this.renderBufferDirect=function(F,ae,Ie,ye,Se,Qe){ae===null&&(ae=Ke);const x=Se.isMesh&&Se.matrixWorld.determinantAffine()<0,M=Cs(F,ae,Ie,ye,Se);qe.setMaterial(ye,x);let N=Ie.index,O=1;if(ye.wireframe===!0){if(N=X.getWireframeAttribute(Ie),N===void 0)return;O=2}const q=Ie.drawRange,ge=Ie.attributes.position;let Y=q.start*O,G=(q.start+q.count)*O;Qe!==null&&(Y=Math.max(Y,Qe.start*O),G=Math.min(G,(Qe.start+Qe.count)*O)),N!==null?(Y=Math.max(Y,0),G=Math.min(G,N.count)):ge!=null&&(Y=Math.max(Y,0),G=Math.min(G,ge.count));const be=G-Y;if(be<0||be===1/0)return;ve.setup(Se,ye,M,Ie,N);let se,We=J;if(N!==null&&(se=C.get(N),We=Q,We.setIndex(se)),Se.isMesh)ye.wireframe===!0?(qe.setLineWidth(ye.wireframeLinewidth*dt()),We.setMode(ne.LINES)):We.setMode(ne.TRIANGLES);else if(Se.isLine){let je=ye.linewidth;je===void 0&&(je=1),qe.setLineWidth(je*dt()),Se.isLineSegments?We.setMode(ne.LINES):Se.isLineLoop?We.setMode(ne.LINE_LOOP):We.setMode(ne.LINE_STRIP)}else Se.isPoints?We.setMode(ne.POINTS):Se.isSprite&&We.setMode(ne.TRIANGLES);if(Se.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))We.renderMultiDraw(Se._multiDrawStarts,Se._multiDrawCounts,Se._multiDrawCount);else{const je=Se._multiDrawStarts,Ne=Se._multiDrawCounts,at=Se._multiDrawCount,Ze=N?C.get(N).bytesPerElement:1,zt=H.get(ye).currentProgram.getUniforms();for(let Bt=0;Bt<at;Bt++)zt.setValue(ne,"_gl_DrawID",Bt),We.render(je[Bt]/Ze,Ne[Bt])}else if(Se.isInstancedMesh)We.renderInstances(Y,be,Se.count);else if(Ie.isInstancedBufferGeometry){const je=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,Ne=Math.min(Ie.instanceCount,je);We.renderInstances(Y,be,Ne)}else We.render(Y,be)};function Jt(F,ae,Ie,ye){D!==null&&F.isNodeMaterial&&D.setObject(ye,F),Nt===!0&&Le.setState(F,Ie,!1),F.transparent===!0&&F.side===ss&&F.forceSinglePass===!1?(F.side=qn,F.needsUpdate=!0,Sn(F,ae,ye),F.side=Ws,F.needsUpdate=!0,Sn(F,ae,ye),F.side=ss):Sn(F,ae,ye)}this.compile=function(F,ae,Ie=null){Ie===null&&(Ie=F),D!==null&&D.renderStart(F,ae,Ie),T=Te.get(Ie),T.init(ae),E.push(T),Ie.traverseVisible(function(Se){Se.isLight&&Se.layers.test(ae.layers)&&(T.pushLight(Se),Se.castShadow&&T.pushShadow(Se))}),F!==Ie&&F.traverseVisible(function(Se){Se.isLight&&Se.layers.test(ae.layers)&&(T.pushLight(Se),Se.castShadow&&T.pushShadow(Se))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Ot=this.localClippingEnabled,Nt=Le.init(this.clippingPlanes,Ot),Nt===!0&&Le.setGlobalState(this.clippingPlanes,ae),D!==null&&R.render(T.state.shadowsArray,Ie,ae);const ye=new Set;return F.traverse(function(Se){if(!(Se.isMesh||Se.isPoints||Se.isLine||Se.isSprite))return;const Qe=Se.material;if(Qe)if(Array.isArray(Qe))for(let x=0;x<Qe.length;x++){const M=Qe[x];Jt(M,Ie,ae,Se),ye.add(M)}else Jt(Qe,Ie,ae,Se),ye.add(Qe)}),T=E.pop(),D!==null&&D.renderEnd(),ye},this.compileAsync=function(F,ae,Ie=null){const ye=this.compile(F,ae,Ie);return new Promise(Se=>{function Qe(){if(ye.forEach(function(x){const N=H.get(x).currentProgram;(N===void 0||N.isReady())&&ye.delete(x)}),ye.size===0){Se(F);return}setTimeout(Qe,10)}gt.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let ot=null;function nn(F){ot&&ot(F)}function tt(){mt.stop()}function Qt(){mt.start()}const mt=new Rd;mt.setAnimationLoop(nn),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(F){ot=F,we.setAnimationLoop(F),F===null?mt.stop():mt.start()},we.addEventListener("sessionstart",tt),we.addEventListener("sessionend",Qt),this.render=function(F,ae){if(ae!==void 0&&ae.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;D!==null&&D.renderStart(F,ae);const Ie=we.enabled===!0&&we.isPresenting===!0,ye=L!==null&&(Ee===null||Ie)&&L.begin(I,Ee);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(ae),ae=we.getCamera()),F.isScene===!0&&F.onBeforeRender(I,F,ae,Ee),T=Te.get(F,E.length),T.init(ae),T.state.textureUnits=j.getTextureUnits(),E.push(T),pt.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ae.isArrayCamera?bt.setFromArrayCamera(ae):ct.setFromProjectionMatrix(pt,Ai,ae.reversedDepth),Ot=this.localClippingEnabled,Nt=Le.init(this.clippingPlanes,Ot),b=De.get(F,y.length),b.init(),y.push(b),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){const x=I.xr.getDepthSensingMesh();x!==null&&yt(x,ae,-1/0,I.sortObjects)}yt(F,ae,0,I.sortObjects),b.finish(),D!==null&&D.updateLights(T.state.lightsArray),I.sortObjects===!0&&b.sort(Je,lt),ut=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ut&&A.addToRenderList(b,F),this.info.autoReset===!0&&this.info.reset(),Nt===!0&&Le.beginShadows();const Se=T.state.shadowsArray;if(R.render(Se,F,ae),Nt===!0&&Le.endShadows(),(ye&&L.hasRenderPass())===!1){const x=b.opaque,M=b.transmissive;if(T.setupLights(),ae.isArrayCamera){const N=ae.cameras;if(M.length>0)for(let O=0,q=N.length;O<q;O++){const ge=N[O];Zt(x,M,F,ge)}ut&&A.render(F);for(let O=0,q=N.length;O<q;O++){const ge=N[O];jt(b,F,ge,ge.viewport)}}else M.length>0&&Zt(x,M,F,ae),ut&&A.render(F),jt(b,F,ae)}Ee!==null&&ee===0&&(j.updateMultisampleRenderTarget(Ee),j.updateRenderTargetMipmap(Ee)),ye&&L.end(I),F.isScene===!0&&F.onAfterRender(I,F,ae),ve.resetDefaultState(),le=-1,_e=null,E.pop(),E.length>0?(T=E[E.length-1],j.setTextureUnits(T.state.textureUnits),Nt===!0&&Le.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,D!==null&&D.renderEnd()};function yt(F,ae,Ie,ye){if(F.visible===!1)return;if(F.layers.test(ae.layers)){if(F.isGroup)Ie=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ae);else if(F.isLight)T.pushLight(F),F.castShadow&&T.pushShadow(F);else if(F.isSprite){const x=ae.isArrayCamera?bt:ct;if(!F.frustumCulled||F.intersectsFrustum(x)){ye&&He.setFromMatrixPosition(F.matrixWorld).applyMatrix4(pt);const M=Me.update(F),N=F.material;N.visible&&b.push(F,M,N,Ie,He.z,null,ae)}}else if(F.isMesh||F.isLine||F.isPoints){const x=ae.isArrayCamera?bt:ct;if(!F.frustumCulled||F.intersectsFrustum(x)){const M=Me.update(F),N=F.material;if(ye&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),He.copy(F.boundingSphere.center)):(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)),He.applyMatrix4(F.matrixWorld).applyMatrix4(pt)),Array.isArray(N)){const O=M.groups;for(let q=0,ge=O.length;q<ge;q++){const Y=O[q],G=N[Y.materialIndex];G&&G.visible&&b.push(F,M,G,Ie,He.z,Y,ae)}}else N.visible&&b.push(F,M,N,Ie,He.z,null,ae)}}}const Qe=F.children;for(let x=0,M=Qe.length;x<M;x++)yt(Qe[x],ae,Ie,ye)}function jt(F,ae,Ie,ye){const{opaque:Se,transmissive:Qe,transparent:x}=F;T.setupLightsView(Ie),Nt===!0&&Le.setGlobalState(I.clippingPlanes,Ie),ye&&qe.viewport(pe.copy(ye)),Se.length>0&&_n(Se,ae,Ie),Qe.length>0&&_n(Qe,ae,Ie),x.length>0&&_n(x,ae,Ie),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function Zt(F,ae,Ie,ye){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ye.id]===void 0){const Y=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ye.id]=new Jn(1,1,{generateMipmaps:!0,type:Y?ki:Kn,minFilter:as,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}const Qe=T.state.transmissionRenderTarget[ye.id],x=ye.viewport||pe;Qe.setSize(x.z*I.transmissionResolutionScale,x.w*I.transmissionResolutionScale);const M=I.getRenderTarget(),N=I.getActiveCubeFace(),O=I.getActiveMipmapLevel();I.setRenderTarget(Qe),I.getClearColor(te),ze=I.getClearAlpha(),ze<1&&I.setClearColor(16777215,.5),I.clear(),ut&&A.render(Ie);const q=I.toneMapping;I.toneMapping=qi;const ge=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),T.setupLightsView(ye),Nt===!0&&Le.setGlobalState(I.clippingPlanes,ye),_n(F,Ie,ye),j.updateMultisampleRenderTarget(Qe),j.updateRenderTargetMipmap(Qe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Y=!1;for(let G=0,be=ae.length;G<be;G++){const se=ae[G],{object:We,geometry:je,material:Ne,group:at}=se;if(Ne.side===ss&&We.layers.test(ye.layers)){const Ze=Ne.side;Ne.side=qn,Ne.needsUpdate=!0,oi(We,Ie,ye,je,Ne,at),Ne.side=Ze,Ne.needsUpdate=!0,Y=!0}}Y===!0&&(j.updateMultisampleRenderTarget(Qe),j.updateRenderTargetMipmap(Qe))}I.setRenderTarget(M,N,O),I.setClearColor(te,ze),ge!==void 0&&(ye.viewport=ge),I.toneMapping=q}function _n(F,ae,Ie){const ye=ae.isScene===!0?ae.overrideMaterial:null;for(let Se=0,Qe=F.length;Se<Qe;Se++){const x=F[Se],{object:M,geometry:N,group:O}=x;let q=x.material;q.allowOverride===!0&&ye!==null&&(q=ye),M.layers.test(Ie.layers)&&oi(M,ae,Ie,N,q,O)}}function oi(F,ae,Ie,ye,Se,Qe){D!==null&&Se.isNodeMaterial&&D.setObject(F,Se),F.onBeforeRender(I,ae,Ie,ye,Se,Qe),F.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Se.onBeforeRender(I,ae,Ie,ye,F,Qe),Se.transparent===!0&&Se.side===ss&&Se.forceSinglePass===!1?(Se.side=qn,Se.needsUpdate=!0,I.renderBufferDirect(Ie,ae,ye,Se,F,Qe),Se.side=Ws,Se.needsUpdate=!0,I.renderBufferDirect(Ie,ae,ye,Se,F,Qe),Se.side=ss):I.renderBufferDirect(Ie,ae,ye,Se,F,Qe),F.onAfterRender(I,ae,Ie,ye,Se,Qe)}function ds(F){let ae=0;for(const Ie of F)Ie.texture!==null&&ae++;return ae}function Sn(F,ae,Ie){ae.isScene!==!0&&(ae=Ke);const ye=H.get(F),Se=T.state.lights,Qe=T.state.shadowsArray,x=Se.state.version,M=de.getParameters(F,Se.state,Qe,ae,Ie,T.state.lightProbeGridArray),N=de.getProgramCacheKey(M);let O=ye.programs;ye.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?ae.environment:null,ye.fog=ae.fog;const q=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;ye.envMap=k.get(F.envMap||ye.environment,q),ye.envMapRotation=ye.environment!==null&&F.envMap===null?ae.environmentRotation:F.envMapRotation,O===void 0&&(F.addEventListener("dispose",nt),O=new Map,ye.programs=O,ye.programVariants=new Map);let ge=O.get(N);if(ge!==void 0){if(ye.currentProgram===ge&&ye.lightsStateVersion===x)return Rs(F,M),ge}else M.uniforms=de.getUniforms(F),D!==null&&F.isNodeMaterial&&D.build(F,Ie,M),F.onBeforeCompile(M,I),ge=de.acquireProgram(M,N),O.set(N,ge),ye.uniforms=M.uniforms;const Y=ye.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Y.clippingPlanes=Le.uniform),Rs(F,M),ye.needsLights=jn(F),ye.lightsStateVersion=x,ye.needsLights&&(Y.ambientLightColor.value=Se.state.ambient,Y.lightProbe.value=Se.state.probe,Y.sunLights.value=Se.state.sun,Y.sunLightShadows.value=Se.state.sunShadow,Y.directionalLights.value=Se.state.directional,Y.directionalLightShadows.value=Se.state.directionalShadow,Y.spotLights.value=Se.state.spot,Y.spotLightShadows.value=Se.state.spotShadow,Y.rectAreaLights.value=Se.state.rectArea,Y.ltc_1.value=Se.state.rectAreaLTC1,Y.ltc_2.value=Se.state.rectAreaLTC2,Y.pointLights.value=Se.state.point,Y.pointLightShadows.value=Se.state.pointShadow,Y.hemisphereLights.value=Se.state.hemi,Y.sunShadowMatrix.value=Se.state.sunShadowMatrix,Y.sunShadowCascade.value=Se.state.sunShadowCascade,Y.directionalShadowMatrix.value=Se.state.directionalShadowMatrix,Y.spotLightMatrix.value=Se.state.spotLightMatrix,Y.spotLightMap.value=Se.state.spotLightMap,Y.pointShadowMatrix.value=Se.state.pointShadowMatrix),ye.numLightProbeGrids=ds(T.state.lightProbeGridArray),ye.currentProgram=ge,ye.uniformsList=null,ge}function As(F,ae,Ie,ye,Se){const Qe=H.get(F),x=Qe.currentProgram.id+","+ye+","+Se;let M=Qe.programVariants.get(x);return M===void 0?(M=Sn(F,ae,Ie),Qe.programVariants.set(x,M)):(Qe.currentProgram=M,Qe.uniformsList=null,Qe.outputColorSpace=ye,Qe.toneMapping=Se),M}function di(F){if(F.uniformsList===null){const ae=F.currentProgram.getUniforms();F.uniformsList=ia.seqWithValue(ae.seq,F.uniforms)}return F.uniformsList}function Rs(F,ae){const Ie=H.get(F);Ie.outputColorSpace=ae.outputColorSpace,Ie.batching=ae.batching,Ie.batchingColor=ae.batchingColor,Ie.instancing=ae.instancing,Ie.instancingColor=ae.instancingColor,Ie.instancingMorph=ae.instancingMorph,Ie.skinning=ae.skinning,Ie.morphTargets=ae.morphTargets,Ie.morphNormals=ae.morphNormals,Ie.morphColors=ae.morphColors,Ie.morphTargetsCount=ae.morphTargetsCount,Ie.numClippingPlanes=ae.numClippingPlanes,Ie.numIntersection=ae.numClipIntersection,Ie.vertexAlphas=ae.vertexAlphas,Ie.vertexTangents=ae.vertexTangents,Ie.toneMapping=ae.toneMapping}function Cs(F,ae,Ie,ye,Se){ae.isScene!==!0&&(ae=Ke),j.resetTextureUnits();const Qe=ae.fog,x=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial?ae.environment:null,M=Ee===null?I.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Vt.workingColorSpace,N=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial&&!ye.envMap||ye.isMeshPhongMaterial&&!ye.envMap,O=k.get(ye.envMap||x,N),q=ye.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,ge=!!Ie.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Y=!!Ie.morphAttributes.position,G=!!Ie.morphAttributes.normal,be=!!Ie.morphAttributes.color;let se=qi;ye.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(se=I.toneMapping);const We=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,je=We!==void 0?We.length:0,Ne=H.get(ye),at=T.state.lights;if(Nt===!0&&(Ot===!0||F!==_e)){const Z=F===_e&&ye.id===le;Le.setState(ye,F,Z)}let Ze=!1,zt=!1;ye.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==at.state.version||Se.isBatchedMesh&&Ne.batching===!1||!Se.isBatchedMesh&&Ne.batching===!0||Se.isBatchedMesh&&Ne.batchingColor===!0&&Se._colorsTexture===null||Se.isBatchedMesh&&Ne.batchingColor===!1&&Se._colorsTexture!==null||Se.isInstancedMesh&&Ne.instancing===!1||!Se.isInstancedMesh&&Ne.instancing===!0||Se.isSkinnedMesh&&Ne.skinning===!1||!Se.isSkinnedMesh&&Ne.skinning===!0||Se.isInstancedMesh&&Ne.instancingColor===!0&&Se.instanceColor===null||Se.isInstancedMesh&&Ne.instancingColor===!1&&Se.instanceColor!==null||Se.isInstancedMesh&&Ne.instancingMorph===!0&&Se.morphTexture===null||Se.isInstancedMesh&&Ne.instancingMorph===!1&&Se.morphTexture!==null||Ne.envMap!==O||ye.fog===!0&&Ne.fog!==Qe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Le.numPlanes||Ne.numIntersection!==Le.numIntersection)||Ne.vertexAlphas!==q||Ne.vertexTangents!==ge||Ne.morphTargets!==Y||Ne.morphNormals!==G||Ne.morphColors!==be||Ne.morphTargetsCount!==je||Ne.numLightProbeGrids!==ds(T.state.lightProbeGridArray)?Ze=!0:(Ne.outputColorSpace!==M||Ne.toneMapping!==se)&&(zt=!0):(Ze=!0,Ne.__version=ye.version);let Bt=Ne.currentProgram;(Ze===!0||zt===!0)&&(Bt=zt===!0?As(ye,ae,Se,M,se):Sn(ye,ae,Se),D&&ye.isNodeMaterial&&D.onUpdateProgram(ye,Bt,Ne));let Cn=!1,S=!1,$=!1;const V=Bt.getUniforms(),re=Ne.uniforms;if(qe.useProgram(Bt.program)&&(Cn=!0,S=!0,$=!0),ye.id!==le&&(le=ye.id,S=!0),Cn||_e!==F){qe.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),V.setValue(ne,"projectionMatrix",F.projectionMatrix),V.setValue(ne,"viewMatrix",F.matrixWorldInverse);const he=V.map.cameraPosition;he!==void 0&&he.setValue(ne,tn.setFromMatrixPosition(F.matrixWorld)),ft.logarithmicDepthBuffer&&V.setValue(ne,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&V.setValue(ne,"isOrthographic",F.isOrthographicCamera===!0),_e!==F&&(_e=F,S=!0,$=!0)}if(Ne.needsLights&&(at.state.sunShadowMap.length>0&&V.setValue(ne,"sunShadowMap",at.state.sunShadowMap,j),at.state.directionalShadowMap.length>0&&V.setValue(ne,"directionalShadowMap",at.state.directionalShadowMap,j),at.state.spotShadowMap.length>0&&V.setValue(ne,"spotShadowMap",at.state.spotShadowMap,j),at.state.pointShadowMap.length>0&&V.setValue(ne,"pointShadowMap",at.state.pointShadowMap,j)),Se.isSkinnedMesh){V.setOptional(ne,Se,"bindMatrix"),V.setOptional(ne,Se,"bindMatrixInverse");const Z=Se.skeleton;Z&&(Z.boneTexture===null&&Z.computeBoneTexture(),V.setValue(ne,"boneTexture",Z.boneTexture,j))}Se.isBatchedMesh&&(V.setOptional(ne,Se,"batchingTexture"),V.setValue(ne,"batchingTexture",Se._matricesTexture,j),V.setOptional(ne,Se,"batchingIdTexture"),V.setValue(ne,"batchingIdTexture",Se._indirectTexture,j),V.setOptional(ne,Se,"batchingColorTexture"),Se._colorsTexture!==null&&V.setValue(ne,"batchingColorTexture",Se._colorsTexture,j));const fe=Ie.morphAttributes;if((fe.position!==void 0||fe.normal!==void 0||fe.color!==void 0)&&B.update(Se,Ie,Bt),(S||Ne.receiveShadow!==Se.receiveShadow)&&(Ne.receiveShadow=Se.receiveShadow,V.setValue(ne,"receiveShadow",Se.receiveShadow)),(ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial)&&ye.envMap===null&&ae.environment!==null&&(re.envMapIntensity.value=ae.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=F1()),S){if(V.setValue(ne,"toneMappingExposure",I.toneMappingExposure),Ne.needsLights&&Ys(re,$),Qe&&ye.fog===!0&&Ce.refreshFogUniforms(re,Qe),Ce.refreshMaterialUniforms(re,ye,Ve,Xe,T.state.transmissionRenderTarget[F.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Z=_;let he=0;for(const Pe of T.state.lightProbeGridArray)Pe.texture!==null&&(Z.textures[he]=Pe.texture,Z.min[he]=Pe.boundingBox.min,Z.max[he]=Pe.boundingBox.max,Z.resolution[he]=Pe.resolution,he++);for(const Pe in Z)Z[Pe].length=he;re.probesSH.value=Z.textures,re.probesMin.value=Z.min,re.probesMax.value=Z.max,re.probesResolution.value=Z.resolution}ia.upload(ne,di(Ne),re,j)}if(ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(ia.upload(ne,di(Ne),re,j),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&V.setValue(ne,"center",Se.center),V.setValue(ne,"modelViewMatrix",Se.modelViewMatrix),V.setValue(ne,"normalMatrix",Se.normalMatrix),V.setValue(ne,"modelMatrix",Se.matrixWorld),ye.uniformsGroups!==void 0){const Z=ye.uniformsGroups;for(let he=0,Pe=Z.length;he<Pe;he++){const Oe=Z[he];ue.update(Oe,Bt),ue.bind(Oe,Bt)}}return Bt}function Ys(F,ae){F.ambientLightColor.needsUpdate=ae,F.lightProbe.needsUpdate=ae,F.sunLights.needsUpdate=ae,F.sunLightShadows.needsUpdate=ae,F.directionalLights.needsUpdate=ae,F.directionalLightShadows.needsUpdate=ae,F.pointLights.needsUpdate=ae,F.pointLightShadows.needsUpdate=ae,F.spotLights.needsUpdate=ae,F.spotLightShadows.needsUpdate=ae,F.rectAreaLights.needsUpdate=ae,F.hemisphereLights.needsUpdate=ae}function jn(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return Ee},this.setRenderTargetTextures=function(F,ae,Ie){const ye=H.get(F);ye.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),H.get(F.texture).__webglTexture=ae,H.get(F.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:Ie,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,ae){const Ie=H.get(F);Ie.__webglFramebuffer=ae,Ie.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(F,ae=0,Ie=0){Ee=F,ie=ae,ee=Ie;let ye=null,Se=!1,Qe=!1;if(F){const M=H.get(F);if(M.__useDefaultFramebuffer!==void 0){qe.bindFramebuffer(ne.FRAMEBUFFER,M.__webglFramebuffer),pe.copy(F.viewport),ke.copy(F.scissor),Fe=F.scissorTest,qe.viewport(pe),qe.scissor(ke),qe.setScissorTest(Fe),le=-1;return}else if(M.__webglFramebuffer===void 0)j.setupRenderTarget(F);else if(M.__hasExternalTextures)j.rebindTextures(F,H.get(F.texture).__webglTexture,H.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const q=F.depthTexture;if(M.__boundDepthTexture!==q){if(q!==null&&H.has(q)&&(F.width!==q.image.width||F.height!==q.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(F)}}const N=F.texture;(N.isData3DTexture||N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Qe=!0);const O=H.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(O[ae])?ye=O[ae][Ie]:ye=O[ae],Se=!0):F.samples>0&&j.useMultisampledRTT(F)===!1?ye=H.get(F).__webglMultisampledFramebuffer:Array.isArray(O)?ye=O[Ie]:ye=O,pe.copy(F.viewport),ke.copy(F.scissor),Fe=F.scissorTest}else pe.copy(Ye).multiplyScalar(Ve).floor(),ke.copy(vt).multiplyScalar(Ve).floor(),Fe=_t;if(Ie!==0&&(ye=W),qe.bindFramebuffer(ne.FRAMEBUFFER,ye)&&qe.drawBuffers(F,ye),qe.viewport(pe),qe.scissor(ke),qe.setScissorTest(Fe),Se){const M=H.get(F.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+ae,M.__webglTexture,Ie)}else if(Qe){const M=ae;for(let N=0;N<F.textures.length;N++){const O=H.get(F.textures[N]);ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0+N,O.__webglTexture,Ie,M)}}else if(F!==null&&Ie!==0){const M=H.get(F.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,M.__webglTexture,Ie)}le=-1};function Ks(F){const ae=H.get(F);return(ae.__readFormat!==F.format||ae.__readType!==F.type)&&(ae.__readFormat=F.format,ae.__readType=F.type,ae.__formatReadable=ft.textureFormatReadable(F.format),ae.__typeReadable=ft.textureTypeReadable(F.type)),ae}this.readRenderTargetPixels=function(F,ae,Ie,ye,Se,Qe,x,M=0){if(!(F&&F.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let N=H.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&x!==void 0&&(N=N[x],Array.isArray(N)&&(N=N[0])),N){qe.bindFramebuffer(ne.FRAMEBUFFER,N);try{const O=F.textures[M],q=O.format,ge=O.type;F.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+M);const Y=Ks(O);if(Y.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Y.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=F.width-ye&&Ie>=0&&Ie<=F.height-Se&&ne.readPixels(ae,Ie,ye,Se,xe.convert(q),xe.convert(ge),Qe)}finally{const O=Ee!==null?H.get(Ee).__webglFramebuffer:null;qe.bindFramebuffer(ne.FRAMEBUFFER,O)}}},this.readRenderTargetPixelsAsync=async function(F,ae,Ie,ye,Se,Qe,x,M=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let N=H.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&x!==void 0&&(N=N[x],Array.isArray(N)&&(N=N[0])),N)if(ae>=0&&ae<=F.width-ye&&Ie>=0&&Ie<=F.height-Se){qe.bindFramebuffer(ne.FRAMEBUFFER,N);const O=F.textures[M],q=O.format,ge=O.type;F.textures.length>1&&ne.readBuffer(ne.COLOR_ATTACHMENT0+M);const Y=Ks(O);if(Y.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Y.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const G=ne.createBuffer();ne.bindBuffer(ne.PIXEL_PACK_BUFFER,G),ne.bufferData(ne.PIXEL_PACK_BUFFER,Qe.byteLength,ne.STREAM_READ),ne.readPixels(ae,Ie,ye,Se,xe.convert(q),xe.convert(ge),0),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null);const be=Ee!==null?H.get(Ee).__webglFramebuffer:null;qe.bindFramebuffer(ne.FRAMEBUFFER,be);const se=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);return ne.flush(),await zh(ne,se,4),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,G),ne.getBufferSubData(ne.PIXEL_PACK_BUFFER,0,Qe),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,null),ne.deleteBuffer(G),ne.deleteSync(se),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,ae=null,Ie=0){const ye=Math.pow(2,-Ie),Se=Math.floor(F.image.width*ye),Qe=Math.floor(F.image.height*ye),x=ae!==null?ae.x:0,M=ae!==null?ae.y:0;j.setTexture2D(F,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,Ie,0,0,x,M,Se,Qe),qe.unbindTexture()},this.copyTextureToTexture=function(F,ae,Ie=null,ye=null,Se=0,Qe=0){let x,M,N,O,q,ge,Y,G,be;const se=F.isCompressedTexture?F.mipmaps[Qe]:F.image;if(Ie!==null)x=Ie.max.x-Ie.min.x,M=Ie.max.y-Ie.min.y,N=Ie.isBox3?Ie.max.z-Ie.min.z:1,O=Ie.min.x,q=Ie.min.y,ge=Ie.isBox3?Ie.min.z:0;else{const V=Math.pow(2,-Se);x=Math.floor(se.width*V),M=Math.floor(se.height*V),F.isDataArrayTexture?N=se.depth:F.isData3DTexture?N=Math.floor(se.depth*V):N=1,O=0,q=0,ge=0}ye!==null?(Y=ye.x,G=ye.y,be=ye.z):(Y=0,G=0,be=0);const We=xe.convert(ae.format),je=xe.convert(ae.type);let Ne;ae.isData3DTexture?(j.setTexture3D(ae,0),Ne=ne.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(j.setTexture2DArray(ae,0),Ne=ne.TEXTURE_2D_ARRAY):(j.setTexture2D(ae,0),Ne=ne.TEXTURE_2D),qe.activeTexture(ne.TEXTURE0),qe.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ae.flipY),qe.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),qe.pixelStorei(ne.UNPACK_ALIGNMENT,ae.unpackAlignment);const at=qe.getParameter(ne.UNPACK_ROW_LENGTH),Ze=qe.getParameter(ne.UNPACK_IMAGE_HEIGHT),zt=qe.getParameter(ne.UNPACK_SKIP_PIXELS),Bt=qe.getParameter(ne.UNPACK_SKIP_ROWS),Cn=qe.getParameter(ne.UNPACK_SKIP_IMAGES);qe.pixelStorei(ne.UNPACK_ROW_LENGTH,se.width),qe.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,se.height),qe.pixelStorei(ne.UNPACK_SKIP_PIXELS,O),qe.pixelStorei(ne.UNPACK_SKIP_ROWS,q),qe.pixelStorei(ne.UNPACK_SKIP_IMAGES,ge);const S=F.isDataArrayTexture||F.isData3DTexture,$=ae.isDataArrayTexture||ae.isData3DTexture;if(F.isDepthTexture){const V=H.get(F),re=H.get(ae),fe=H.get(V.__renderTarget),Z=H.get(re.__renderTarget);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,fe.__webglFramebuffer),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let he=0;he<N;he++)S&&(ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,H.get(F).__webglTexture,Se,ge+he),ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,H.get(ae).__webglTexture,Qe,be+he)),ne.blitFramebuffer(O,q,O+x,q+M,Y,G,Y+x,G+M,ne.DEPTH_BUFFER_BIT,ne.NEAREST);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,null),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else if(Se!==0||F.isRenderTargetTexture||H.has(F)){const V=H.get(F),re=H.get(ae);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,U),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,K);for(let fe=0;fe<N;fe++)S?ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,V.__webglTexture,Se,ge+fe):ne.framebufferTexture2D(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,V.__webglTexture,Se),$?ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,re.__webglTexture,Qe,be+fe):ne.framebufferTexture2D(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_2D,re.__webglTexture,Qe),Se!==0?ne.blitFramebuffer(O,q,O+x,q+M,Y,G,Y+x,G+M,ne.COLOR_BUFFER_BIT,ne.NEAREST):$?ne.copyTexSubImage3D(Ne,Qe,Y,G,be+fe,O,q,x,M):ne.copyTexSubImage2D(Ne,Qe,Y,G,O,q,x,M);qe.bindFramebuffer(ne.READ_FRAMEBUFFER,null),qe.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else $?F.isDataTexture||F.isData3DTexture?ne.texSubImage3D(Ne,Qe,Y,G,be,x,M,N,We,je,se.data):ae.isCompressedArrayTexture?ne.compressedTexSubImage3D(Ne,Qe,Y,G,be,x,M,N,We,se.data):ne.texSubImage3D(Ne,Qe,Y,G,be,x,M,N,We,je,se):F.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,Qe,Y,G,x,M,We,je,se.data):F.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,Qe,Y,G,se.width,se.height,We,se.data):ne.texSubImage2D(ne.TEXTURE_2D,Qe,Y,G,x,M,We,je,se);qe.pixelStorei(ne.UNPACK_ROW_LENGTH,at),qe.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ze),qe.pixelStorei(ne.UNPACK_SKIP_PIXELS,zt),qe.pixelStorei(ne.UNPACK_SKIP_ROWS,Bt),qe.pixelStorei(ne.UNPACK_SKIP_IMAGES,Cn),Qe===0&&ae.generateMipmaps===!0&&ae.mipmapsAutoUpdate===!0&&ne.generateMipmap(Ne),qe.unbindTexture()},this.initRenderTarget=function(F){H.get(F).__webglFramebuffer===void 0&&j.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?j.setTextureCube(F,0):F.isData3DTexture?j.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?j.setTexture2DArray(F,0):j.setTexture2D(F,0),qe.unbindTexture()},this.resetState=function(){ie=0,ee=0,Ee=null,qe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}}class B1 extends hd{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new $t;e.deleteAttribute("uv");const t=new bn({side:qn}),i=new bn,s=new Td(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new kt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new vi(e,i,6),l=new vn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);const c=new kt(e,cr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const o=new kt(e,cr(50));o.position.set(-16.109,18.021,-8.207),o.scale.set(.1,2.425,2.751),this.add(o);const f=new kt(e,cr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const p=new kt(e,cr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const d=new kt(e,cr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new kt(e,cr(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function cr(n){return new Op({color:0,emissive:16777215,emissiveIntensity:n})}function G1(n){let e=n>>>0||2654435769;return function(){e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function ur(n,e=n){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function H1(n,e,t){const i=new Float32Array(t*t);for(let a=0;a<i.length;a++)i[a]=n();const s=new Float32Array(e*e),r=a=>a*a*(3-2*a);for(let a=0;a<e;a++)for(let l=0;l<e;l++){const c=l/e*t,o=a/e*t,f=Math.floor(c),p=Math.floor(o),d=r(c-f),h=r(o-p),u=i[p%t*t+f%t],v=i[p%t*t+(f+1)%t],g=i[(p+1)%t*t+f%t],m=i[(p+1)%t*t+(f+1)%t];s[a*e+l]=(u*(1-d)+v*d)*(1-h)+(g*(1-d)+m*d)*h}return s}function Ju(n,e,t=4,i=5){const s=new Float32Array(e*e);let r=.5,a=0;for(let l=0;l<i;l++){const c=H1(n,e,t<<l);for(let o=0;o<s.length;o++)s[o]+=c[o]*r;a+=r,r*=.5}for(let l=0;l<s.length;l++)s[l]/=a;return s}function fl(n,e,t=!0){return n.colorSpace=e?kn:Si,t&&(n.wrapS=n.wrapT=Mr),n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=as,n.needsUpdate=!0,n}function Fr(n,e,t,{bump:i=2,grime:s=.35}={}){const r=G1(n),a=ur(e),l=ur(e),c=ur(e),o=ur(e),f=a.getContext("2d"),p=l.getContext("2d"),d=c.getContext("2d"),h=o.getContext("2d");p.fillStyle="#808080",p.fillRect(0,0,e,e),t(f,p,d,h,e,r);const u=f.getImageData(0,0,e,e),v=p.getImageData(0,0,e,e),g=d.getImageData(0,0,e,e),m=h.getImageData(0,0,e,e),w=Ju(r,e,4,6),P=Ju(r,e,32,3),_=new Float32Array(e*e);for(let I=0;I<e*e;I++){const z=1-s*Math.max(0,w[I]*1.6-.45);u.data[I*4]*=z,u.data[I*4+1]*=z,u.data[I*4+2]*=z*.98,_[I]=v.data[I*4]/255+(P[I]-.5)*.06,g.data[I*4]=Math.max(0,Math.min(255,g.data[I*4]+(w[I]-.5)*90+(P[I]-.5)*40))}f.putImageData(u,0,0);const b=new Uint8ClampedArray(e*e*4),T=new Uint8ClampedArray(e*e*4),y=(I,z)=>_[(z+e)%e*e+(I+e)%e];for(let I=0;I<e;I++)for(let z=0;z<e;z++){const D=(y(z+1,I)-y(z-1,I))*i*e/512*4,W=(y(z,I+1)-y(z,I-1))*i*e/512*4,U=1/Math.hypot(D,W,1),K=(I*e+z)*4;b[K]=(-D*U*.5+.5)*255,b[K+1]=(W*U*.5+.5)*255,b[K+2]=(U*.5+.5)*255,b[K+3]=255,T[K]=255,T[K+1]=g.data[K],T[K+2]=m.data[K],T[K+3]=255}const E=ur(e),L=ur(e);return E.getContext("2d").putImageData(new ImageData(b,e,e),0,0),L.getContext("2d").putImageData(new ImageData(T,e,e),0,0),{map:fl(new to(a),!0),normalMap:fl(new to(E),!1),orm:fl(new to(L),!1)}}const on=n=>{const e=Math.round(Math.max(0,Math.min(1,n))*255);return`rgb(${e},${e},${e})`};function qs(n,e,t,i,s,r=.2,a=1){n.strokeStyle=s,n.lineCap="round";for(let l=0;l<i;l++){const c=e()*t,o=e()*t,f=e()*Math.PI,p=(.02+e()*r)*t;n.lineWidth=a*(.4+e()),n.globalAlpha=.15+e()*.5,n.beginPath(),n.moveTo(c,o),n.lineTo(c+Math.cos(f)*p,o+Math.sin(f)*p),n.stroke()}n.globalAlpha=1}function fc(n,e,t,i,s){for(let r=0;r<i;r++){const a=e()*t,l=e()*t*.6,c=(.15+e()*.5)*t,o=2+e()*10,f=n.createLinearGradient(0,l,0,l+c);f.addColorStop(0,s),f.addColorStop(1,"rgba(0,0,0,0)"),n.globalAlpha=.12+e()*.25,n.fillStyle=f,n.fillRect(a,l,o,c)}n.globalAlpha=1}function V1(n,e,t,i,s,r){n.fillStyle="#8f9690",n.fillRect(0,0,s,s),t.fillStyle=on(.62),t.fillRect(0,0,s,s),i.fillStyle=on(.25),i.fillRect(0,0,s,s);const a=s/2;for(let l=0;l<2;l++)for(let c=0;c<2;c++){const o=c*a,f=l*a,p=.88+r()*.2;n.fillStyle=`rgb(${132*p|0},${141*p|0},${136*p|0})`,n.fillRect(o+3,f+3,a-6,a-6);const d=a*.12;e.fillStyle=on(.56),e.fillRect(o+d,f+d,a-2*d,a-2*d),e.strokeStyle=on(.36),e.lineWidth=3,e.strokeRect(o+d,f+d,a-2*d,a-2*d),n.strokeStyle="rgba(30,34,36,0.5)",n.lineWidth=2,n.strokeRect(o+d,f+d,a-2*d,a-2*d),e.strokeStyle=on(.12),e.lineWidth=5,e.strokeRect(o,f,a,a),n.strokeStyle="#1a1d1f",n.lineWidth=4,n.strokeRect(o,f,a,a),t.strokeStyle=on(.9),t.lineWidth=6,t.strokeRect(o,f,a,a);for(let h=0;h<6;h++)for(const[u,v]of[[o+d*.5+(a-d)*h/6+6,f+d*.5],[o+d*.5+(a-d)*h/6+6,f+a-d*.5],[o+d*.5,f+d*.5+(a-d)*h/6+6],[o+a-d*.5,f+d*.5+(a-d)*h/6+6]])e.fillStyle=on(.85),e.beginPath(),e.arc(u,v,3.2,0,7),e.fill(),n.fillStyle="rgba(200,205,200,0.5)",n.beginPath(),n.arc(u-.6,v-.6,2.2,0,7),n.fill(),i.fillStyle=on(.9),i.beginPath(),i.arc(u,v,3.2,0,7),i.fill()}for(let l=0;l<260;l++){const c=r()<.5,o=Math.round(r()*2)*a+(r()-.5)*22,f=r()*s,p=1+r()*5,d=c?o:f,h=c?f:o;n.fillStyle=`rgba(${70+r()*40|0},${72+r()*30|0},${70+r()*30|0},0.9)`,n.beginPath(),n.ellipse(d,h,p,p*(.4+r()),r()*3,0,7),n.fill(),i.fillStyle=on(1),i.beginPath(),i.arc(d,h,p,0,7),i.fill(),t.fillStyle=on(.35),t.beginPath(),t.arc(d,h,p,0,7),t.fill()}fc(n,r,s,46,"rgba(40,30,22,0.9)"),fc(t,r,s,30,"rgba(255,255,255,0.8)"),qs(n,r,s,150,"#cfd3cf",.12,1),qs(e,r,s,80,"#606060",.12,1.4)}function W1(n,e,t,i,s,r){n.fillStyle="#3a3d40",n.fillRect(0,0,s,s),t.fillStyle=on(.5),t.fillRect(0,0,s,s),i.fillStyle=on(.85),i.fillRect(0,0,s,s);const a=s/2;for(let o=0;o<2;o++)for(let f=0;f<2;f++){const p=f*a,d=o*a,h=.8+r()*.35;n.fillStyle=`rgb(${58*h|0},${61*h|0},${64*h|0})`,n.fillRect(p+2,d+2,a-4,a-4);const u=a/14;for(let v=0;v<14;v++)for(let g=0;g<14;g++){const m=p+(v+.5)*u,w=d+(g+.5)*u,P=(v+g)%2?.785:-.785;e.fillStyle=on(.78),e.beginPath(),e.ellipse(m,w,u*.36,u*.11,P,0,7),e.fill(),n.fillStyle="rgba(120,124,128,0.35)",n.beginPath(),n.ellipse(m-.5,w-.5,u*.34,u*.09,P,0,7),n.fill(),t.fillStyle=on(.3),t.beginPath(),t.ellipse(m,w,u*.34,u*.1,P,0,7),t.fill()}e.strokeStyle=on(.1),e.lineWidth=6,e.strokeRect(p,d,a,a),n.strokeStyle="#0c0d0e",n.lineWidth=5,n.strokeRect(p,d,a,a);for(const[v,g]of[[p+14,d+14],[p+a-14,d+14],[p+14,d+a-14],[p+a-14,d+a-14]])e.fillStyle=on(.25),e.beginPath(),e.arc(v,g,5,0,7),e.fill(),n.fillStyle="#17181a",n.beginPath(),n.arc(v,g,5,0,7),n.fill()}const l=n.createLinearGradient(0,0,s,0);l.addColorStop(.2,"rgba(150,155,160,0)"),l.addColorStop(.5,"rgba(150,155,160,0.16)"),l.addColorStop(.8,"rgba(150,155,160,0)"),n.fillStyle=l,n.fillRect(0,0,s,s);const c=t.createLinearGradient(0,0,s,0);c.addColorStop(.2,"rgba(0,0,0,0)"),c.addColorStop(.5,"rgba(0,0,0,0.35)"),c.addColorStop(.8,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(0,0,s,s),qs(n,r,s,260,"#8d9196",.2,1.2),qs(t,r,s,200,"#202020",.2,2);for(let o=0;o<26;o++){const f=r()*s,p=r()*s,d=6+r()*34,h=n.createRadialGradient(f,p,0,f,p,d);h.addColorStop(0,"rgba(8,8,10,0.55)"),h.addColorStop(1,"rgba(8,8,10,0)"),n.fillStyle=h,n.fillRect(f-d,p-d,2*d,2*d);const u=t.createRadialGradient(f,p,0,f,p,d);u.addColorStop(0,"rgba(0,0,0,0.6)"),u.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=u,t.fillRect(f-d,p-d,2*d,2*d)}}function X1(n,e,t,i,s,r){n.fillStyle="#6c7074",n.fillRect(0,0,s,s),t.fillStyle=on(.42),t.fillRect(0,0,s,s),i.fillStyle=on(1),i.fillRect(0,0,s,s);for(let a=0;a<1400;a++){const l=r()*s,c=r()*s,o=20+r()*160,f=90+r()*70|0;n.strokeStyle=`rgba(${f},${f+3},${f+6},0.25)`,n.lineWidth=1,n.beginPath(),n.moveTo(c,l),n.lineTo(c+o,l+(r()-.5)*2),n.stroke()}for(let a=0;a<60;a++){const l=r()*s,c=r()*s,o=8+r()*46,f=n.createRadialGradient(l,c,0,l,c,o);f.addColorStop(0,r()<.5?"rgba(92,52,28,0.5)":"rgba(20,20,24,0.5)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-o,c-o,2*o,2*o);const p=t.createRadialGradient(l,c,0,l,c,o);p.addColorStop(0,"rgba(255,255,255,0.5)"),p.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=p,t.fillRect(l-o,c-o,2*o,2*o)}qs(n,r,s,200,"#c2c6ca",.15,1),qs(e,r,s,120,"#555",.15,1.5)}function q1(n,e,t,i,s,r){n.fillStyle="#e4e4e0",n.fillRect(0,0,s,s),t.fillStyle=on(.55),t.fillRect(0,0,s,s),i.fillStyle=on(.1),i.fillRect(0,0,s,s);for(let a=0;a<300;a++){const l=r()*s,c=r()*s,o=.8+r()*r()*r()*9;n.fillStyle=`rgba(${100+r()*50|0},${100+r()*45|0},${104+r()*40|0},0.8)`,n.beginPath(),n.ellipse(l,c,o,o*(.3+r()*.8),r()*3,0,7),n.fill(),i.fillStyle=on(.5),i.beginPath(),i.arc(l,c,o,0,7),i.fill(),e.fillStyle=on(.42),e.beginPath(),e.arc(l,c,o,0,7),e.fill(),t.fillStyle=on(.3),t.beginPath(),t.arc(l,c,o,0,7),t.fill()}fc(n,r,s,30,"rgba(50,38,28,0.8)"),qs(n,r,s,200,"#70706c",.1,1)}function $1(n,e,t,i,s,r){n.fillStyle="#d8d6d0",n.fillRect(0,0,s,s),t.fillStyle=on(.92),t.fillRect(0,0,s,s),i.fillStyle=on(0),i.fillRect(0,0,s,s);for(let a=0;a<s;a+=4)e.fillStyle=on(.44),e.fillRect(0,a,s,2);for(let a=0;a<s;a+=4)e.fillStyle="rgba(160,160,160,0.5)",e.fillRect(a,0,2,s);for(let a=0;a<40;a++){const l=r()*s,c=6+r()*20,o=e.createLinearGradient(0,l,0,l+c);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.5,"rgba(255,255,255,0.5)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.fillRect(0,l,s,c),n.fillStyle="rgba(0,0,0,0.07)",n.fillRect(0,l+c*.6,s,c*.5)}for(let a=0;a<50;a++){const l=r()*s,c=r()*s,o=10+r()*50,f=n.createRadialGradient(l,c,0,l,c,o);f.addColorStop(0,"rgba(40,34,28,0.3)"),f.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(l-o,c-o,2*o,2*o)}}let Go=null;function Od(){return Go||(Go={panel:Fr(11,1024,V1,{bump:2.4}),floor:Fr(23,1024,W1,{bump:3,grime:.45}),metal:Fr(37,512,X1,{bump:1.2}),paint:Fr(41,512,q1,{bump:1.6}),cloth:Fr(53,256,$1,{bump:2.2,grime:.2})},Go)}const ju={neonViolet:14242287,turquoise:8702925},sa=6,Y1={uWake:{value:0},uTime:{value:0},uUzQ:{value:2},uUzOff:{value:0},uAO:{value:.5},uWakeA:{value:new St(ju.turquoise)},uWakeB:{value:new St(ju.neonViolet)}},K1=`
attribute vec3 aFlat; attribute vec3 aFlatN;
varying vec3 vFlat; varying vec3 vFlatN;
`,J1=`
varying vec3 vFlat; varying vec3 vFlatN;
uniform vec4 uFrost[${sa}];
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
  for (int i = 0; i < ${sa}; i++) {
    vec3 d = vFlat - uFrost[i].xyz; float r = uFrost[i].w * (1.0 + 0.4 * uWake) * 1.45;
    m0 = max(m0, 1.0 - dot(d, d) / (r * r));
  }
  if (m0 <= 0.0) return;
  float n1 = uzNoise(p * 2.3), n2 = uzNoise(p * 7.1), n3 = uzNoise(p * 23.0);
  float nz = n1 * 0.55 + n2 * 0.3 + n3 * 0.15;
  float m = 0.0;
  for (int i = 0; i < ${sa}; i++) {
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
`,j1=`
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
`,Z1=`
#include <aomap_fragment>
reflectedLight.indirectDiffuse *= uzAO;
reflectedLight.indirectSpecular *= uzAO;
`;function Q1(n){Object.assign(n.uniforms,Y1,this.userData.room),n.vertexShader=K1+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFlat = aFlat; vFlatN = aFlatN;`),n.fragmentShader=J1+n.fragmentShader.replace("#include <normal_fragment_maps>",j1).replace("#include <aomap_fragment>",Z1)}function ev(n,e){return{uFrost:{value:Array.from({length:sa},()=>new an(0,-100,0,.001))},uRoomMin:{value:new oe(...n)},uRoomMax:{value:new oe(...e)}}}function Or(n,e,{color:t=16777215,rough:i=1,metal:s=1,normal:r=1}={}){const a=Od()[n],l=new bn({map:a.map,normalMap:a.normalMap,roughnessMap:a.orm,metalnessMap:a.orm,color:t,roughness:i,metalness:s,vertexColors:!0});return l.normalScale.set(r,r),l.userData.room=e,l.onBeforeCompile=Q1,l.customProgramCacheKey=()=>"uzor2",l}const dc={wall:["panel",16777215],wallDark:["panel",6120555],ceil:["panel",4014663],floor:["floor",16777215],steel:["metal",16777215],steelDark:["metal",4869458],bronze:["metal",12092746],copper:["metal",13662538],weld:["metal",15133938],orange:["paint",13132830],yellow:["paint",13214247],teal:["paint",3112838],white:["paint",14276559],paper:["paint",6118229],red:["paint",9316898],rubber:["cloth",1776671],cloth:["cloth",7305827],clothBlue:["cloth",3952491],clothWarm:["cloth",10123861]};function Ui(n,e=1,t=null){const i=new us({color:new St(n).multiplyScalar(e),map:t,toneMapped:!1});return i.userData.unlit=!0,i.userData.noShadow=!0,i}function tv(n){return{panel:Or("panel",n),floor:Or("floor",n,{rough:.85}),metal:Or("metal",n),paint:Or("paint",n),cloth:Or("cloth",n)}}const ui={max:.45,thin:.012,vol:.035,gap:.014,touch:.006,item:.6},Kr=n=>[n.x1-n.x0,n.y1-n.y0,n.z1-n.z0],nv=n=>{const[e,t,i]=Kr(n);return Math.max(e,t,i)<=ui.max&&t>=ui.thin&&Math.min(e,i)>=ui.thin&&e*t*i<=ui.vol};function iv(n,{floors:e=[0]}={}){const i=new Map,s=(m,w)=>m+","+w,r=(m,w)=>{if(!(m.x1-m.x0>60||m.z1-m.z0>200))for(let P=Math.floor((m.x0-.01)/.5);P<=Math.floor((m.x1+.01)/.5);P++)for(let _=Math.floor((m.z0-.01)/.5);_<=Math.floor((m.z1+.01)/.5);_++)w(s(P,_))},a=[];n.forEach((m,w)=>{m._n=w,m._small=nv(m),m.x1-m.x0>60||m.z1-m.z0>200?a.push(m):r(m,P=>(i.get(P)||i.set(P,[]).get(P)).push(m))});const l=m=>{const w=new Set(a);return r(m,P=>{for(const _ of i.get(P)||[])w.add(_)}),w.delete(m),w},c=[],o=new Set;for(const m of n){if(!m._small||m.fix||m.loose||m.soft===!1)continue;const w=(m.x0+m.x1)/2,P=(m.y0+m.y1)/2,_=(m.z0+m.z1)/2,b=(m.x1-m.x0)*(m.z1-m.z0);let T=e.some(L=>Math.abs(m.y0-L)<=ui.gap),y=!1,E=!1;for(const L of l(m)){const I=(L.x1-L.x0)*(L.z1-L.z0),z=w>=L.x0-.005&&w<=L.x1+.005&&_>=L.z0-.005&&_<=L.z1+.005;if(z&&!L._small&&P>L.y0&&P<L.y1-.004){y=!0;break}z&&!T&&Math.abs(m.y0-L.y1)<=ui.gap&&(!L._small||I>=b*2.5)&&(T=!0),Math.abs(L.y0-m.y1)<=ui.gap&&I>b*1.5&&L.x0<m.x1&&L.x1>m.x0&&L.z0<m.z1&&L.z1>m.z0&&(E=!0)}y||E||(c.push(m),T&&o.add(m))}const f=new Map(c.map(m=>[m,m])),p=new Map(c.map(m=>[m,{x0:m.x0,x1:m.x1,y0:m.y0,y1:m.y1,z0:m.z0,z1:m.z1}])),d=m=>{for(;f.get(m)!==m;)f.set(m,f.get(f.get(m))),m=f.get(m);return m},h=new Set(c),u=ui.touch;for(const m of c)for(const w of l(m)){if(!h.has(w)||w._n<m._n||m.x0>w.x1+u||w.x0>m.x1+u||m.y0>w.y1+u||w.y0>m.y1+u||m.z0>w.z1+u||w.z0>m.z1+u||m.solo&&w.solo&&o.has(m)&&o.has(w))continue;const P=d(m),_=d(w);if(P===_)continue;const b=p.get(P),T=p.get(_),y={x0:Math.min(b.x0,T.x0),x1:Math.max(b.x1,T.x1),y0:Math.min(b.y0,T.y0),y1:Math.max(b.y1,T.y1),z0:Math.min(b.z0,T.z0),z1:Math.max(b.z1,T.z1)};Math.max(...Kr(y))>ui.item||(f.set(_,P),p.set(P,y))}const v=new Map;for(const m of c){const w=d(m);(v.get(w)||v.set(w,[]).get(w)).push(m)}const g=[];for(const m of v.values()){if(!m.some(T=>o.has(T)))continue;const w=p.get(d(m[0])),P=new Set(m);let _=!1;const b=[];for(const T of m)for(const y of l(T))if(!(P.has(y)||h.has(y)||y.fix||y.loose||Math.max(...Kr(y))>ui.max)&&!(T.x0>y.x1+u||y.x0>T.x1+u||T.y0>y.y1+u||y.y0>T.y1+u||T.z0>y.z1+u||y.z0>T.z1+u)){if(y.soft===!1){_=!0;break}y.y0>=w.y0+.008&&!y._small&&Math.max(Math.max(w.x1,y.x1)-Math.min(w.x0,y.x0),Math.max(w.z1,y.z1)-Math.min(w.z0,y.z0))<=ui.item&&(P.add(y),b.push(y))}if(!_){for(const T of b)w.x0=Math.min(w.x0,T.x0),w.x1=Math.max(w.x1,T.x1),w.y1=Math.max(w.y1,T.y1),w.z0=Math.min(w.z0,T.z0),w.z1=Math.max(w.z1,T.z1);g.push({parts:[...m,...b].map(T=>T._n),box:w})}}for(let m=g.length-1;m>=0;m--){const w=g[m].box;if(Math.max(...Kr(w))>.07)continue;const P=(w.x0+w.x1)/2,_=(w.z0+w.z1)/2,b=g.find(T=>T!==g[m]&&Math.max(...Kr(T.box))>.07&&P>T.box.x0&&P<T.box.x1&&_>T.box.z0&&_<T.box.z1&&w.y0>=T.box.y0+.015&&w.y0<=T.box.y1+ui.gap+.01);b&&(b.parts.push(...g[m].parts),b.box.y1=Math.max(b.box.y1,w.y1),g.splice(m,1))}return g.sort((m,w)=>m.parts[0]-w.parts[0]),g}function sv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,c=new pn;c.morphTargetsRelative=l;let o=0;for(let f=0;f<n.length;++f){const p=n[f];let d=0,h=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in p.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in p.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[u].length!==n[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(p.morphAttributes[u]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let u;if(t)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(o,u,f),o+=u}}if(t){let f=0;const p=[];for(let d=0;d<n.length;++d){const h=n[d].index;for(let u=0;u<h.count;++u)p.push(h.getX(u)+f);f+=n[d].attributes.position.count}c.setIndex(p)}for(const f in r){const p=Zu(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,p)}for(const f in a){const p=a[f][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<p;++d){const h=[];for(let v=0;v<a[f].length;++v)h.push(a[f][v][d]);const u=Zu(h);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(u)}}}return c}function Zu(n){let e,t,i,s=-1,r=0;for(let o=0;o<n.length;++o){const f=n[o];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const a=new e(r),l=new mn(a,t,i);let c=0;for(let o=0;o<n.length;++o){const f=n[o];if(f.isInterleavedBufferAttribute){const p=c/t;for(let d=0,h=f.count;d<h;d++)for(let u=0;u<t;u++){const v=f.getComponent(d,u);l.setComponent(d+p,u,v)}}else a.set(f.array,c);c+=f.count*t}return s!==void 0&&(l.gpuType=s),l}const Br=new oe;function li(n,e,t,i,s,r){const a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Br.copy(e),Br[i]=0,Br.normalize();const o=.5*a/(a+l),f=1-Br.angleTo(n)/c;return Math.sign(Br[t])===1?f*o:l/(a+l)+o+o*(1-f)}class Aa extends $t{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const c=new oe,o=new oe,f=new oe(e,t,i).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,u=p.length/6,v=new oe,g=.5/a;for(let m=0,w=0;m<p.length;m+=3,w+=2)switch(c.fromArray(p,m),o.copy(c),o.x-=Math.sign(o.x)*g,o.y-=Math.sign(o.y)*g,o.z-=Math.sign(o.z)*g,o.normalize(),p[m+0]=f.x*Math.sign(c.x)+o.x*r,p[m+1]=f.y*Math.sign(c.y)+o.y*r,p[m+2]=f.z*Math.sign(c.z)+o.z*r,d[m+0]=o.x,d[m+1]=o.y,d[m+2]=o.z,Math.floor(m/u)){case 0:v.set(1,0,0),h[w+0]=li(v,o,"z","y",r,i),h[w+1]=1-li(v,o,"y","z",r,t);break;case 1:v.set(-1,0,0),h[w+0]=1-li(v,o,"z","y",r,i),h[w+1]=1-li(v,o,"y","z",r,t);break;case 2:v.set(0,1,0),h[w+0]=1-li(v,o,"x","z",r,e),h[w+1]=li(v,o,"z","x",r,i);break;case 3:v.set(0,-1,0),h[w+0]=1-li(v,o,"x","z",r,e),h[w+1]=1-li(v,o,"z","x",r,i);break;case 4:v.set(0,0,1),h[w+0]=1-li(v,o,"x","y",r,e),h[w+1]=1-li(v,o,"y","x",r,t);break;case 5:v.set(0,0,-1),h[w+0]=li(v,o,"x","y",r,e),h[w+1]=1-li(v,o,"y","x",r,t);break}}static fromJSON(e){return new Aa(e.width,e.height,e.depth,e.segments,e.radius)}}const so=42,Ho=new St,rv=new oe(1,0,0);function Bd(n){const e=n.z/so,t=so-n.y;return n.set(n.x,so-t*Math.cos(e),t*Math.sin(e))}function Bs(n,e=new Rn){return e.setFromAxisAngle(rv,-n/so)}function ni(n,e,t,i=new oe){return Bd(i.set(n,e,t))}function ov(n){const e=n.attributes.position,t=n.attributes.normal,i=new Float32Array(e.count*3),s=new Float32Array(e.count*3),r=new oe;for(let a=0;a<e.count;a++){const l=e.getX(a),c=e.getY(a),o=e.getZ(a);i[a*3]=l,i[a*3+1]=c,i[a*3+2]=o;const f=t.getX(a),p=t.getY(a),d=t.getZ(a);s[a*3]=f,s[a*3+1]=p,s[a*3+2]=d,Bd(r.set(l,c,o)),e.setXYZ(a,r.x,r.y,r.z);const h=o/so,u=Math.cos(h),v=Math.sin(h);t.setXYZ(a,f,p*u+d*v,-p*v+d*u)}return n.setAttribute("aFlat",new mn(i,3)),n.setAttribute("aFlatN",new mn(s,3)),n.computeBoundingSphere(),n.computeBoundingBox(),n}new qt;const av=new On,lv=new oe,cv=new oe(1,1,1),Qu=[],uv={floors:[0]};function fv(n,e){const t=[],i=(f,p,d,h,u,v)=>{p-f>1e-4&&h-d>1e-4&&v-u>1e-4&&t.push({x0:f,x1:p,y0:d,y1:h,z0:u,z1:v})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}class fi{constructor({record:e=!1,tints:t=null}={}){this.bins=new Map,this.record=e,this.fix="",this.solo=!1,this.parts=[],this.tints=t||dc}fixed(e,t){const i=this.fix;this.fix=e||"закреплено";try{t()}finally{this.fix=i}return this}note(e,t){if(!this.record)return;t.computeBoundingBox();const i=t.boundingBox,s=this.tints[e],r={mat:e,fix:this.fix,solo:this.solo,soft:!!s,at:fi.trace?fi.trace():"",x0:i.min.x,x1:i.max.x,y0:i.min.y,y1:i.max.y,z0:i.min.z,z1:i.max.z};this.parts.push({p:r,g:t,bin:s?s[0]:e})}takeLoose(){const e=this.parts,t=iv(e.map(s=>s.p),{floors:uv.floors}),i=new Set;for(const s of t){const r=s.box,a=(r.x0+r.x1)/2,l=(r.y0+r.y1)/2,c=(r.z0+r.z1)/2,o="lz"+Qu.length,f=s.parts.map(p=>{const d=e[p];return i.add(d.g),d.p.loose=o,d.g.translate(-a,-l,-c),{mat:d.p.mat,faktura:d.bin,g:d.g}});Qu.push({id:o,x:a,y:l,z:c,h:[Math.max(.02,(r.x1-r.x0)/2),Math.max(.012,(r.y1-r.y0)/2),Math.max(.02,(r.z1-r.z0)/2)],vol:(r.x1-r.x0)*(r.y1-r.y0)*(r.z1-r.z0),geos:f})}if(i.size)for(const[s,r]of[...this.bins]){const a=r.filter(l=>!i.has(l));a.length?this.bins.set(s,a):this.bins.delete(s)}this.parts=[]}add(e,t,i){let s=t.index?t.toNonIndexed():t.clone();for(const a of Object.keys(s.attributes))!["position","normal","uv"].includes(a)&&!a.startsWith("aMk")&&s.deleteAttribute(a);s.attributes.uv||s.setAttribute("uv",new mn(new Float32Array(s.attributes.position.count*2),2)),i&&s.applyMatrix4(i),this.note(e,s);const r=this.tints[e];if(r){Ho.set(r[1]);const a=s.attributes.position.count,l=new Float32Array(a*3);for(let c=0;c<a;c++)l[c*3]=Ho.r,l[c*3+1]=Ho.g,l[c*3+2]=Ho.b;s.setAttribute("color",new mn(l,3)),e=r[0]}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(s),this}addColored(e,t){const i=t.index?t.toNonIndexed():t.clone();for(const s of Object.keys(i.attributes))["position","normal","uv","color"].includes(s)||i.deleteAttribute(s);if(i.attributes.uv||i.setAttribute("uv",new mn(new Float32Array(i.attributes.position.count*2),2)),!i.attributes.color){const s=i.attributes.position.count,r=new Float32Array(s*3).fill(1);i.setAttribute("color",new mn(r,3))}return this.bins.has(e)||this.bins.set(e,[]),this.bins.get(e).push(i),this}mtx(e,t,i,s=0,r=0,a=0,l=1,c=1,o=1){return new qt().compose(lv.set(e,t,i),new Rn().setFromEuler(av.set(s,r,a,"YXZ")),cv.set(l,c,o)).clone()}box(e,t,i,s,r,a,l,{rx:c=0,ry:o=0,rz:f=0,tile:p=2,uo:d=0,vo:h=0,bevel:u}={}){const v=c||o||f;if(fi.holes&&fi.holes.length&&!v&&!this.noHoles){const L={x0:t-r/2,x1:t+r/2,y0:i-a/2,y1:i+a/2,z0:s-l/2,z1:s+l/2},I=fi.holes.filter(z=>z.x0<L.x1&&z.x1>L.x0&&z.y0<L.y1&&z.y1>L.y0&&z.z0<L.z1&&z.z1>L.z0);if(I.length){let z=[L];for(const D of I)z=z.flatMap(W=>fv(W,D));this.noHoles=!0;try{for(const D of z)this.box(e,(D.x0+D.x1)/2,(D.y0+D.y1)/2,(D.z0+D.z1)/2,D.x1-D.x0,D.y1-D.y0,D.z1-D.z0,{tile:p,uo:d,vo:h,bevel:0})}finally{this.noHoles=!1}return this}}const g=v?1:Math.max(1,Math.ceil(l/.8)),m=v&&Math.abs(Math.abs(o)-Math.PI/2)<.01?Math.max(1,Math.ceil(r/.8)):1,w=Math.min(r,a,l),P=Math.max(r,a,l);u===void 0&&(u=w>=.1&&P<=2.2&&g<=3?Math.min(.022,w*.14):0);const _=u?new Aa(r,a,l,1,u):new $t(r,a,l,m,1,g),b=_.index?_.toNonIndexed():_,T=b.attributes.position,y=b.attributes.normal,E=b.attributes.uv;for(let L=0;L<T.count;L++){const I=T.getX(L)+(v?0:t),z=T.getY(L)+(v?0:i),D=T.getZ(L)+(v?0:s),W=Math.abs(y.getX(L)),U=Math.abs(y.getY(L));W>.5?E.setXY(L,D/p+d,z/p+h):U>.5?E.setXY(L,I/p+d,D/p+h):E.setXY(L,I/p+d,z/p+h)}return this.add(e,b,this.mtx(t,i,s,c,o,f))}slab(e,t,i,s,r,a,l,c){return this.box(e,(t+r)/2,(i+a)/2,(s+l)/2,Math.abs(r-t),Math.abs(a-i),Math.abs(l-s),c)}pipe(e,t,i,s,{seg:r=12,cap:a=!1}={}){const l=new oe(...t),c=new oe(...i),o=l.distanceTo(c),f=new Oi(s,s,o,r,Math.max(1,Math.ceil(o/.8)),!a),p=f.attributes.uv;for(let h=0;h<p.count;h++)p.setXY(h,p.getX(h)*Math.max(1,Math.round(s*12)),p.getY(h)*o/2);const d=new Rn().setFromUnitVectors(new oe(0,1,0),c.clone().sub(l).normalize());return this.add(e,f,new qt().compose(l.clone().add(c).multiplyScalar(.5),d,new oe(1,1,1)))}cable(e,t,i=.025,{seg:s=6,tension:r=.5}={}){const a=new yd(t.map(c=>new oe(...c)),!1,"catmullrom",r),l=Math.max(8,Math.ceil(a.getLength()/.12));return this.add(e,new Bc(a,l,i,s,!1))}wall(e,t,i,s,r,a,l,c,o=[],f){const p=o.slice().sort((v,g)=>v.a0-g.a0),d=(v,g,m,w)=>{g-v<1e-4||w-m<1e-4||(t==="x"?this.slab(e,i-c/2,m,v,i+c/2,w,g,f):this.slab(e,v,m,i-c/2,g,w,i+c/2,f))},h=.003;let u=s;for(const v of p)d(u,v.a0-h,a,l),d(v.a0-h,v.a1+h,a,v.y0-h),d(v.a0-h,v.a1+h,v.y1+h,l),u=v.a1+h;return d(u,r,a,l),this}build(e,{shadows:t=!0}={}){this.record&&this.takeLoose();const i=new Os;for(const[s,r]of this.bins){const a=e[s];if(!a)throw new Error("нет материала "+s);const l=ov(sv(r,!1));for(const o of r)o.dispose();const c=new kt(l,a);c.name=s,c.castShadow=t&&!a.transparent&&!a.userData.noShadow,c.receiveShadow=!a.userData.unlit,i.add(c)}return this.bins.clear(),i}}class dv{constructor(e,{spots:t=3,points:i=3}={}){this.defs=[],this.spots=[],this.points=[],this.slotDef=[],this.dirty=[],this.rr=0,this.shadowsPerFrame=3,this.forceShadows=!1;for(let s=0;s<t;s++){const r=new Ed(16777215,0,30,.6,.5,1.6);r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-.0015,r.shadow.normalBias=.03,r.shadow.camera.near=.2,r.shadow.autoUpdate=!1,e.add(r,r.target),this.spots.push(r),this.slotDef.push(null),this.dirty.push(!0)}for(let s=0;s<i;s++){const r=new Td(16777215,0,12,1.8);e.add(r),this.points.push(r)}this.nSpots=t,this.nPoints=i}setTier({spots:e,shadowSpots:t,shadowSize:i,points:s,shadowsPerFrame:r}){this.nSpots=Math.min(e,this.spots.length),this.nPoints=Math.min(s,this.points.length),this.shadowsPerFrame=r,this.spots.forEach((a,l)=>{a.visible=l<this.nSpots,a.castShadow=l<t,a.shadow.mapSize.x!==i&&(a.shadow.mapSize.set(i,i),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)),this.dirty[l]=!0}),this.points.forEach((a,l)=>{a.visible=l<this.nPoints})}add(e){return e.world=ni(...e.pos),e.to&&(e.worldTo=ni(...e.to)),e.reach=e.reach||26,e.col=new St(e.color),this.defs.push(e),e}touch(e,t){this.spots.forEach((i,s)=>{const r=this.slotDef[s];r&&Math.hypot(r.pos[0]-e,r.pos[2]-t)<(r.dist||14)+1&&(this.dirty[s]=!0)})}update(e,t,i,s=0,r=null){const a=(o,f,p)=>{const d=[];for(const h of this.defs){if(h.kind!==o||h.off)continue;const u=Math.hypot(h.pos[0]-e,h.pos[2]-t),v=1-Math.min(1,Math.max(0,(u-(h.reach-5))/5));v>0&&d.push([v*(h.prio||1),v,h])}d.sort((h,u)=>u[0]-h[0]);for(let h=0;h<f.length;h++){const u=f[h],v=h<p?d[h]:null;if(!v){u.intensity=0,o==="spot"&&(this.slotDef[h]=null);continue}const g=v[2],m=g.wakeKeep??.16;u.color.copy(g.col),s>0&&r&&u.color.lerp(r,s*.75),u.intensity=g.power*v[1]*(g.flicker?g.flicker(i):1)*(1-s*(1-m)),u.position.copy(g.world),u.distance=g.dist||14,u.decay=g.decay??(o==="spot"?1.6:1.8),o==="spot"&&(u.target.position.copy(g.worldTo),u.target.updateMatrixWorld(),u.angle=g.angle||.6,u.penumbra=g.penumbra??.6,u.shadow.camera.far=u.distance,u.shadow.camera.near=g.near||.2,this.slotDef[h]!==g&&(this.slotDef[h]=g,this.dirty[h]=!0))}};a("spot",this.spots,this.nSpots),a("point",this.points,this.nPoints);let l=this.forceShadows?99:this.shadowsPerFrame,c=0;for(let o=0;o<this.spots.length&&l>0;o++){const f=(this.rr+o)%this.spots.length,p=this.spots[f];!p.castShadow||!p.visible||(this.forceShadows||this.dirty[f]&&p.intensity>0)&&(p.shadow.needsUpdate=!0,this.dirty[f]=!1,l--,c++,this.rr=f+1)}return c}}let Ct=null;function Gd(n){Ct=n}function fr(n,e,t,i=1e9){let s=null,r=i,a=0,l=0;for(const o of t){let f=0,p=r,d=-1,h=0,u=!1;for(let v=0;v<3&&!u;v++){const g=v===0?o.x0:v===1?o.y0:o.z0,m=v===0?o.x1:v===1?o.y1:o.z1,w=n[v],P=e[v];if(Math.abs(P)<1e-9){(w<g||w>m)&&(u=!0);continue}let _=(g-w)/P,b=(m-w)/P,T=-1;if(_>b){const y=_;_=b,b=y,T=1}_>f&&(f=_,d=v,h=T),b<p&&(p=b),f>p&&(u=!0)}!u&&d>=0&&f>1e-4&&f<r&&(r=f,s=o,a=d,l=h)}if(!s)return null;const c=[0,0,0];return c[a]=l,{box:s,t:r,n:c}}const hv=(n,e,t)=>n>t.x0&&n<t.x1&&e>t.z0&&e<t.z1;function pv(n,e,t,i,s){let r=0,a=1;const l=t-n,c=i-e;for(const[o,f]of[[-l,n-s.x0],[l,s.x1-n],[-c,e-s.z0],[c,s.z1-e]]){if(Math.abs(o)<1e-12){if(f<0)return!1;continue}const p=f/o;if(o<0){if(p>a)return!1;p>r&&(r=p)}else{if(p<r)return!1;p<a&&(a=p)}}return r<a}function va(n,e,t,i,s,r,a,l=Ct.PH){if(l.legacyPush){for(const h of i)for(const u of h){if(!a(u))continue;const v=Math.max(u.x0,Math.min(n.x,u.x1)),g=Math.max(u.z0,Math.min(n.z,u.z1)),m=n.x-v,w=n.z-g,P=Math.hypot(m,w);if(P<r&&P>1e-6)n.x=v+m/P*r,n.z=g+w/P*r;else if(P<=1e-6){const _=[[u.x0-r-n.x,0],[u.x1+r-n.x,0],[0,u.z0-r-n.z],[0,u.z1+r-n.z]].sort((b,T)=>Math.abs(b[0]+b[1])-Math.abs(T[0]+T[1]))[0];n.x+=_[0],n.z+=_[1]}}return!1}const c=(h,u)=>{for(const v of i)for(const g of v)if(a(g)&&hv(h,u,g))return g;return null},o=c(e,t);if(!o)for(const h of i)for(const u of h)a(u)&&pv(e,t,n.x,n.z,u)&&(n.x=e,n.z=t);for(let h=0;h<2;h++){for(const u of s){if(!a(u))continue;const v=n.x-u.x,g=n.z-u.z,m=Math.hypot(v,g),w=u.r+r;m<w&&m>1e-6&&(n.x=u.x+v/m*w,n.z=u.z+g/m*w)}for(const u of i)for(const v of u){if(!a(v))continue;const g=Math.max(v.x0,Math.min(n.x,v.x1)),m=Math.max(v.z0,Math.min(n.z,v.z1)),w=n.x-g,P=n.z-m,_=Math.hypot(w,P);_<r&&_>1e-6&&(n.x=g+w/_*r,n.z=m+P/_*r)}}const f=c(n.x,n.z);if(!f)return!1;if(!o)return n.x=e,n.z=t,!0;const p=.01,d=[[f.x0-r-p,n.z],[f.x1+r+p,n.z],[n.x,f.z0-r-p],[n.x,f.z1+r+p]].filter(h=>!c(h[0],h[1])&&(l.exitAnywhere||Ct.placeAt(h[0],h[1],.02,n.y||0))).sort((h,u)=>Math.hypot(h[0]-n.x,h[1]-n.z)-Math.hypot(u[0]-n.x,u[1]-n.z));return d.length?(n.x=d[0][0],n.z=d[0][1]):(n.x=e,n.z=t),!0}function ef(n,e,t,i=.3,s=.6,r=n.x,a=n.z){return va(n,r,a,[e.boxes],e.circles,t,l=>l.y1>i&&l.y0<s)}const tf=n=>({x0:n.x-n.hx,x1:n.x+n.hx,z0:n.z-n.hz,z1:n.z+n.hz,y0:n.y-n.hy,y1:n.y+n.hy,body:n});function Hd(n,e,t,i,s=[],r=Ct.playerR*.75){let a=0;const l=c=>{c.y1>a&&c.y1<=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y1)};for(const c of i.boxes)c.y1<50&&l(c);for(const c of s)l(c);return a}function Vo(n,e,t,i,s=[],r=Ct.playerR*.9){let a=99;const l=c=>{c.y0<a&&c.y0>=t&&n>c.x0-r&&n<c.x1+r&&e>c.z0-r&&e<c.z1+r&&(a=c.y0)};for(const c of i.boxes)c.y0>0&&l(c);for(const c of s)l(c);return a}function mv(n=Ct.spawn.x,e=Ct.spawn.z){return{x:n,z:e,y:0,vy:0,ground:!0,crouch:!1,crawl:!1,h:Ct.PH.stand,eye:Ct.PH.eye,landed:0,yaw:Ct.spawn.yaw,pitch:Ct.spawn.pitch,input:{forward:0,strafe:0,jump:!1,crouch:!1},speed:Ct.speed}}function gv(n,e,t,i=[],s=[]){const r=Math.max(-1,Math.min(1,n.input.forward)),a=Math.max(-1,Math.min(1,n.input.strafe)),l=Math.sin(n.yaw),c=Math.cos(n.yaw);n.crawl&&!n.input.crawl&&Vo(n.x,n.z,n.y+Ct.PH.crawl-.05,e,i,Ct.playerR+.06)>=n.y+Ct.PH.crouch&&(n.crawl=!1),n.input.crawl&&n.ground&&!n.noCrawl&&(n.crawl=!0),n.input.crouch||n.crawl?n.crouch=!0:n.crouch&&Vo(n.x,n.z,n.y+Ct.PH.crouch-.05,e,i)>=n.y+Ct.PH.stand&&(n.crouch=!1),n.h=n.crawl?Ct.PH.crawl:n.crouch?Ct.PH.crouch:Ct.PH.stand,n.eye+=((n.crawl?Ct.PH.eyeCrawl:n.crouch?Ct.PH.eyeCrouch:Ct.PH.eye)-n.eye)*Math.min(1,t*12);const o=n.crawl?Math.min(n.speed,Ct.PH.crawlSpeed):n.speed*(n.crouch?Ct.PH.crouchSpeed:1),f=n.ground||Ct.PH.legacyPush?Ct.PH.step:Ct.PH.ledge,p=n.y+f;let d=n.y+n.h;const h=b=>b.y1>p&&b.y0<d,u=Math.max(1,Math.ceil(o*t/.15)),v=n.y;for(let b=0;b<u;b++){const T=n.x,y=n.z;if(n.x+=(-l*r+c*a)*o*t/u,n.z+=(-c*r-l*a)*o*t/u,va(n,T,y,[e.boxes,i],e.circles,Ct.playerR,h),n.crouch&&!n.crawl&&n.ground&&!n.noCrawl&&(r||a)){const E=o*t/u;if(Math.hypot(n.x-T,n.z-y)<E*.6){const I=n.x,z=n.z;d=n.y+Ct.PH.crawl,n.x=T+(-l*r+c*a)*E,n.z=y+(-c*r-l*a)*E,va(n,T,y,[e.boxes,i],e.circles,Ct.playerR,h),Math.hypot(n.x-T,n.z-y)>E*.9?(n.crawl=!0,n.h=Ct.PH.crawl):(d=n.y+n.h,n.x=I,n.z=z)}}}{const b=Ct.boundsAt(n.x);n.x=Math.max(b.x0+Ct.playerR,Math.min(b.x1-Ct.playerR,n.x)),n.z=Math.max(b.z0+Ct.playerR,Math.min(b.z1-Ct.playerR,n.z))}const g=n.g||Ct.PH.g,m=n.jumpH||Ct.PH.jumpH;n.landed=0,n.input.jump&&n.ground&&Vo(n.x,n.z,n.y+n.h-.05,e,i)>n.y+n.h+.15&&(n.vy=Math.sqrt(2*g*m),n.ground=!1,n.jumped=!0),n.input.jump=!1,n.vy-=g*t;let w=n.y+n.vy*t;const P=Hd(n.x,n.z,n.y+(Ct.PH.legacyPush&&!n.ground?.02:f),e,i.concat(s));w<=P?(!n.ground&&n.vy<-1.5&&(n.landed=Math.min(1,-n.vy/6)),w=P,n.vy=0,n.ground=!0):w>P+.02&&(n.ground=!1);const _=Math.min(Vo(n.x,n.z,n.y+n.h-.05,e,i),Ct.roomHeight(n.x,n.z,v));w+n.h>_&&(w=_-n.h,n.vy>0&&(n.vy=0)),n.y=Math.max(0,w)}function xv(n,e,t,i=[]){n.vy-=Ct.PH.gBody*t;let s=0;const r=Math.max(n.hx,n.hz),a=n.x,l=n.z;n.x+=n.vx*t,n.z+=n.vz*t;const c={x:n.x,z:n.z,y:n.y};ef(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l);let o=null,f=!1;for(const v of i){if(v.y1<=n.y-n.hy+.05||v.y0>=n.y+n.hy)continue;const g=Math.min(c.x+n.hx-v.x0,v.x1-(c.x-n.hx)),m=Math.min(c.z+n.hz-v.z0,v.z1-(c.z-n.hz));g>0&&m>0&&(o=v,f=g<m,g<m?c.x+=c.x<(v.x0+v.x1)/2?-g:g:c.z+=c.z<(v.z0+v.z1)/2?-m:m)}let p=0;if(o){const v=c.x,g=c.z;ef(c,e,r,n.y-n.hy+.05,n.y+n.hy,a,l),Math.hypot(c.x-v,c.z-g)>.01&&(p=f?c.z<(o.z0+o.z1)/2?-1:1:c.x<(o.x0+o.x1)/2?-1:1)}Math.abs(c.x-n.x)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vx)/8)),n.vx*=-.25),Math.abs(c.z-n.z)>1e-5&&(s=Math.max(s,Math.min(1,Math.abs(n.vz)/8)),n.vz*=-.25),p&&(s=0,f?n.vz=p*Ct.PH.squeeze:n.vx=p*Ct.PH.squeeze);{const v=Ct.boundsAt(c.x);n.x=Math.max(v.x0+r,Math.min(v.x1-r,c.x)),n.z=Math.max(v.z0+r,Math.min(v.z1-r,c.z))}const d=n.y-n.hy,h=n.y+n.vy*t,u=Hd(n.x,n.z,d+.03,e,i,r*.7);if(h-n.hy<=u){n.vy<-1.2&&(s=Math.max(s,Math.min(1,-n.vy/7))),n.y=u+n.hy,n.vy=n.vy<-2.5?-n.vy*.2:0;const v=Math.pow(.004,t);n.vx*=v,n.vz*=v,Math.abs(n.vx)+Math.abs(n.vz)<.05&&n.vy===0&&(n.vx=n.vz=0,n.rest=!0)}else n.y=h;return s}const vv=new Ad(-1,1,1,-1,0,1);class _v extends pn{constructor(){super(),this.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pt([0,2,0,0,2,0],2))}}const yv=new _v;class bv{constructor(e){this._mesh=new kt(yv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Mv="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",wv=`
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
  }`,Sv=`
  uniform sampler2D tDiffuse; uniform vec2 uTexel; varying vec2 vUv;
  vec3 tap(vec2 o) { return min(max(texture2D(tDiffuse, vUv + o * uTexel).rgb, vec3(0.0)), vec3(48.0)); }
  void main() {
    vec3 c = (tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0))) * 0.25;
    float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(0.95, 1.7, l), 1.0);
  }`,Ev=`
  uniform sampler2D tDiffuse; uniform vec2 uDir; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
    c += (texture2D(tDiffuse, vUv + uDir * 1.3846154).rgb + texture2D(tDiffuse, vUv - uDir * 1.3846154).rgb) * 0.3162162;
    c += (texture2D(tDiffuse, vUv + uDir * 3.2307692).rgb + texture2D(tDiffuse, vUv - uDir * 3.2307692).rgb) * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }`;function Tv(n,e,t,i){const s={tDiffuse:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},uBloom:{value:0},uExposure:{value:1},uTint:{value:new oe(1,1,1)},uTime:{value:0},uGrain:{value:.03},uVig:{value:.42},uWake:{value:0},uHurt:{value:0},uFade:{value:1},uWarp:{value:0}},r=w=>new bv(new Ts({...w,vertexShader:Mv,depthTest:!1,depthWrite:!1})),a=r({uniforms:s,fragmentShader:wv}),l={tDiffuse:{value:null},uTexel:{value:new ht}},c={tDiffuse:{value:null},uDir:{value:new ht}},o=r({uniforms:l,fragmentShader:Sv}),f=r({uniforms:c,fragmentShader:Ev}),p=new ht;let d=null,h=null,u=[];const v=new St(0);function g(){d&&d.dispose();for(const _ of u)_.a.dispose(),_.b.dispose();u=[],n.getDrawingBufferSize(p);const w=h.hdr&&!h.ldr?ki:Kn;d=new Jn(p.x,p.y,{type:w,samples:h.msaa});const P=h.bloomFrom||2;if(l.uTexel.value.set(P>1?1/p.x:0,P>1?1/p.y:0),h.bloom)for(let _=0;_<3;_++){const b=Math.max(8,p.x>>_+P),T=Math.max(8,p.y>>_+P),y={type:w,depthBuffer:!1};u.push({a:new Jn(b,T,y),b:new Jn(b,T,y),w:b,h:T})}}function m(w,P){c.tDiffuse.value=w.texture,c.uDir.value.set(1/P.w,0),n.setRenderTarget(P.b),f.render(n),c.tDiffuse.value=P.b.texture,c.uDir.value.set(0,1/P.h),n.setRenderTarget(P.a),f.render(n)}return{uniforms:s,configure(w){h={...w},g()},resize(){h&&g()},render(){n.setRenderTarget(d),n.setClearColor(v,1),n.clear(),h.prepass,n.render(e,t),s.tDiffuse.value=d.texture,u.length?(l.tDiffuse.value=d.texture,n.setRenderTarget(u[0].a),o.render(n),m(u[0].a,u[0]),m(u[0].a,u[1]),m(u[1].a,u[2]),s.tB0.value=u[0].a.texture,s.tB1.value=u[1].a.texture,s.tB2.value=u[2].a.texture,s.uBloom.value=.75):(s.tB0.value=s.tB1.value=s.tB2.value=d.texture,s.uBloom.value=0),n.setRenderTarget(null),a.render(n)}}}const Av={high:{msaa:2,bloom:!0,hdr:!0,spots:3,shadowSpots:3,shadowSize:1024,points:3,shadowsPerFrame:3,mirror:1,mirrorWorld:!0,prepass:!0,env:!0,uzor:2,sunSteps:24,particles:1,shafts:!0},medium:{msaa:0,bloom:!0,hdr:!0,spots:3,shadowSpots:2,shadowSize:512,points:3,shadowsPerFrame:1,mirror:.5,mirrorWorld:!0,prepass:!0,env:!0,uzor:1,sunSteps:12,particles:.5,shafts:!0},lite:{msaa:0,bloom:!1,hdr:!0,spots:3,shadowSpots:0,shadowSize:512,points:3,shadowsPerFrame:0,mirror:0,mirrorWorld:!0,prepass:!1,habMirror:.5,env:!0,uzor:0,sunSteps:0,particles:.25,shafts:!0}},Rv={KeyE:"e",KeyF:"f",Space:"jump",KeyQ:"throw",KeyV:"kick"};function Cv(n){return{fwd:(n("KeyW")||n("ArrowUp")?1:0)-(n("KeyS")||n("ArrowDown")?1:0),strafe:(n("KeyD")?1:0)-(n("KeyA")?1:0),run:n("ShiftLeft")||n("ShiftRight"),wheel:(n("KeyD")?1:0)-(n("KeyA")?1:0),eHeld:n("KeyE"),crouch:n("KeyC")}}const Pv={e:"interact",f:"mode",jump:"jump",throw:"throw",kick:"kick"},nf={interact:"e",mode:"f",jump:"jump",throw:"throw",kick:"kick"};function kv({coarse:n=!1,mut:e=[]}={}){const t=new Set,i=new Set(e),s={x:0,y:0,sprint:!1,lookX:0,lookY:0,cutter:!1,crouch:!1,crawl:!1,interactHold:!1,throwHold:!1,tool:""},r=new Set;let a=n?"touch":"kbm";const l=[];return{keys:t,touch:s,get device(){return a},setDevice(o){if(!(o!=="touch"&&o!=="kbm")&&!(i.has("nodevswitch")&&a!==o&&l.length)&&o!==a){a=o;for(const f of l)try{f(o)}catch{}}},onDevice(o){l.push(o)},keyDown(o){t.add(o);const f=Rv[o];f&&r.add(Pv[f])},keyUp(o){t.delete(o)},press(o){r.add(o)},drop(){r.clear(),s.lookX=s.lookY=0},stick(o,f,p=!1){s.x=o,s.y=f,s.sprint=!!p},look(o,f){s.lookX+=o,s.lookY+=f},hold(o,f){o in s&&o!=="tool"&&(s[o]=!!f)},want(o){(o==="cut"||o==="grip")&&(s.tool=o)},reset(){i.has("noreset")||(t.clear(),r.clear(),s.x=s.y=0,s.sprint=!1,s.lookX=s.lookY=0,s.cutter=!1,s.interactHold=!1,s.throwHold=!1,s.tool="")},frame(o,f){const p=h=>t.has(h),d=Cv(p);o.fwd=d.fwd,o.strafe=d.strafe,o.run=d.run,o.wheel=d.wheel,o.eHeld=d.eHeld,o.crouch=d.crouch,o.tool="",o.crawl=!1,o.touch=a==="touch",(s.x||s.y)&&(o.fwd=s.y,o.strafe=s.x,o.run=s.sprint,o.wheel=Math.abs(s.x)>.3?Math.sign(s.x):0),(s.lookX||s.lookY)&&(f(s.lookX,s.lookY),s.lookX=s.lookY=0),s.crouch&&(o.crouch=!0),s.crawl&&(o.crawl=!0,o.crouch=!0),s.interactHold&&(o.eHeld=!0),o.throwHeld=p("KeyQ")||!!o.rmb||s.throwHold,s.tool&&(o.tool=s.tool,s.tool=""),s.cutter?(o.fire=!0,o.tool="cut",o.touchFire=!0):o.touchFire&&(o.fire=!1,o.touchFire=!1);for(const h of r)h==="grab"?(o.tool="grip",o.press.add("fire")):nf[h]&&o.press.add(nf[h]);return r.clear(),o}}}function Lv(n,e,t,i){const s=()=>{t.reset()};n.addEventListener("blur",()=>t.reset()),n.addEventListener("pagehide",s),e.addEventListener("visibilitychange",()=>{e.hidden&&s()})}const sf={dist:.9,drop:.26},Wi={tap:.15,full:.65,kMax:1.3,v0:11.5,vMass:5,up:1.6};function Iv(n){const e=Math.max(0,Math.min(1,(n-Wi.tap)/(Wi.full-Wi.tap)));return 1+(Wi.kMax-1)*e}const Dv=(n,e=1)=>(Wi.v0-Wi.vMass*n)*e;function zv(n,e,t=1){const i=Dv(e,t);return[n[0]*i,n[1]*i+Wi.up,n[2]*i]}function Nv({mut:n=[]}={}){const e=new Set(n),t={lastFire:!1,gripFire:!1,gripAt:-1,q:-1,charge:0};return{s:t,sense(i){return i.fireNew=i.fire&&!t.lastFire||i.press.has("fire"),t.lastFire=i.fire,i.fireNew},modes(i,s,r=!0){const a=[];let l=s;return i.press.has("f")&&r&&(l=l==="grip"?"cut":"grip",a.push(l)),i.tool&&r&&l!==i.tool&&!e.has("notouchtool")&&(l=i.tool,a.push(l)),a},grip(i,{able:s=!0,holding:r=!1,t:a=0}={}){const l=s&&i.fireNew,c=!i.fire&&t.gripFire;return t.gripFire=i.fire,l?r?(t.gripAt=-1,"drop"):"take":c&&r&&t.gripAt>=0&&(a-t.gripAt>=.3||e.has("holdgrip"))?"drop":""},took(i){t.gripAt=i,t.q=-1,t.charge=0},throw(i,{holding:s=!1,t:r=0}={}){if(!s)return t.q=-1,t.charge=0,0;if(i.press.has("throw")&&t.q<0&&(t.q=r),t.q<0)return t.charge=0,0;if(i.throwHeld&&!e.has("nocharge"))return t.charge=Math.max(0,Math.min(1,(r-t.q-Wi.tap)/(Wi.full-Wi.tap))),0;const a=e.has("nocharge")?1:Iv(r-t.q);return t.q=-1,t.charge=0,a},cutting:(i,s)=>s==="cut"&&!!i.fire,use:i=>!!i.eHeld}}const dl={body:.42,eye:.3,speed:1.15},po={hab_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[3,16],y:[2.5,4],z:[3,16]}},shaft_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[2,4],y:[6,12],z:[2,4]}},hold_v1:{wallT:.4,floorT:.4,ceilT:.3,niche:{floor:.3,wall:.3,ceil:.22},stub:{depth:1.6,light:10467024},dado:.9,beam:2,mats:{wall:"wall",floor:"floor",ceil:"ceil",trim:"steelDark",dado:"wallDark"},sizes:{x:[6,12],y:[5,8],z:[4,10]}}},Uv=Object.keys(po),_a=["W","E","S","N"],Ns={W:"+x",E:"-x",S:"+z",N:"-z"},ra=n=>n==="W"||n==="E"?"z":"x",sn=(n,e,t,i,s,r,a,l,c)=>({id:n,kind:e,x0:Math.min(t,i),x1:Math.max(t,i),y0:Math.min(s,r),y1:Math.max(s,r),z0:Math.min(a,l),z1:Math.max(a,l),...c});function Fv(n,e,t=[]){const i=po[n],[s,r,a]=e,l=i.wallT,c=[sn("floor","floor",-l,s+l,-i.floorT,0,-l,a+l),sn("ceil","ceil",-l,s+l,r,r+i.ceilT,-l,a+l)];for(const o of _a){const f=ra(o),p=f==="z"?a:s,d=t.filter(w=>w.side===o).sort((w,P)=>w.a0-P.a0),h=(w,P,_,b,T)=>{_-P<1e-4||T-b<1e-4||(o==="W"&&c.push(sn(w,"wall",-l,0,b,T,P,_,{side:o})),o==="E"&&c.push(sn(w,"wall",s,s+l,b,T,P,_,{side:o})),o==="S"&&c.push(sn(w,"wall",P,_,b,T,-l,0,{side:o})),o==="N"&&c.push(sn(w,"wall",P,_,b,T,a,a+l,{side:o})))},u=f==="x"?-l:0,v=f==="x"?p+l:p;let g=u,m=0;for(const w of d)h(`wall${o}${m++}`,g,w.a0,0,r),h(`wall${o}${m++}`,w.a0,w.a1,0,w.y0),h(`wall${o}${m++}`,w.a0,w.a1,w.y1,r),g=w.a1;h(`wall${o}${m++}`,g,v,0,r)}return c}function Ov(n,e,t){const i=po[n],[s,,r]=e,a=i.wallT,l=i.stub.depth,c=t.y1+.3,o=t.y0||0,f=[],p=v=>`stub_${t.id}_${v}`,d=t.side==="W"||t.side==="S"?-a:t.side==="E"?s+a:r+a,h=t.side==="W"||t.side==="S"?-1:1,u=(v,g,m,w,P,_,b)=>{const[T,y]=[d+h*w,d+h*P];t.side==="W"||t.side==="E"?f.push(sn(p(v),"stub",T,y,_,b,g,m)):f.push(sn(p(v),"stub",g,m,_,b,T,y))};return u("floor",t.a0-.2,t.a1+.2,0,l+.2,o-.2,o),u("ceil",t.a0-.2,t.a1+.2,0,l+.2,c,c+.2),u("l",t.a0-.2,t.a0,0,l,o,c),u("r",t.a1,t.a1+.2,0,l,o,c),u("end",t.a0-.2,t.a1+.2,l,l+.2,o,c),f}const hl={cutRate:1,blastK:3.2},Bn=(n,e)=>({type:"integer",minimum:n,maximum:e}),xi=(n,e)=>({type:"number",minimum:n,maximum:e}),rf={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},pl={type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},Yn=(n,e)=>e===90||e===270?[n[1],n[0]]:n;function Gr(n,e,t,i,s,r,a){const[l,,c]=n.size;return e==="W"?{x0:0,x1:a,z0:t,z1:i,y0:s,y1:r}:e==="E"?{x0:l-a,x1:l,z0:t,z1:i,y0:s,y1:r}:e==="S"?{x0:t,x1:i,z0:0,z1:a,y0:s,y1:r}:{x0:t,x1:i,z0:c-a,z1:c,y0:s,y1:r}}function Hr(n,e,t,i){const[s,,r]=n.size;return e==="W"?[i,t]:e==="E"?[s-i,t]:e==="S"?[t,i]:[t,r-i]}const ln=(n,e)=>(n+e)/2,Vc={crate:{mount:"floor",cells:n=>n.size==="large"?[2,2]:[1,1],key:!1,params:{color:{type:"string",enum:["orange","teal","white"]},size:{type:"string",enum:["small","large"]}},compile(n,e){const t=n.size==="large",i=t?2:1,s=(n.at[0]+i/2)*e.G,r=(n.at[1]+i/2)*e.G,a=t?.42:.22;return{parts:[{id:n.id,prefab:n.id,kind:t?"crateL":"crate",shape:"box",h:[a,a,a],p:[s,a,r],yaw:0,mass:t?30:8,free:!0,mat:n.color||"orange"}]}}},shelf:{mount:"floor",cells:n=>Yn([n.width||3,1],n.rot||0),key:!1,params:{width:Bn(2,4),levels:Bn(2,4),load:Bn(0,6),color:{type:"string",enum:["steel","steelDark","orange"]}},compile(n,e){const[t,i]=Yn([n.width||3,1],n.rot||0),s=e.G,r=n.levels||3,a=.55,l=.12+r*a,c=n.at[0]*s+.03,o=(n.at[0]+t)*s-.03,f=n.at[1]*s+.03,p=(n.at[1]+i)*s-.03,d=.04,h=[],u=[],v=[];for(const[_,b]of[[c,f],[o-d,f],[c,p-d],[o-d,p-d]])h.push(sn(`${n.id}.post${h.length}`,"shelf",_,_+d,0,l,b,b+d,{prefab:n.id,mat:n.color||"steel"}));const g=[];for(let _=0;_<r;_++){const b=.1+_*a,T=`${n.id}.plank${_}`;g.push(b+.03),u.push({id:T,prefab:n.id,kind:"plank",shape:"box",h:[(o-c)/2,.015,(p-f)/2],p:[(c+o)/2,b+.015,(f+p)/2],yaw:0,mass:4*Math.max(t,i)/2,free:!1,mat:"steelDark"}),[[c,f],[o,f],[c,p],[o,p]].forEach(([y,E],L)=>v.push({id:`${T}.w${L}`,prefab:n.id,a:T,b:"world",at:[y,b+.015,E],strength:.8,kind:"weld"}))}const m=t>=i?"x":"z",w=Math.max(t,i),P=.16;for(let _=0;_<Math.min(n.load||0,w*r);_++){const b=Math.floor(_/w),T=_%w,y=(T+.5)*s+(m==="x"?n.at[0]*s:n.at[1]*s),E=m==="x"?(f+p)/2:(c+o)/2;u.push({id:`${n.id}.box${_}`,prefab:n.id,kind:"crate",shape:"box",h:[P,P,P],p:m==="x"?[y,g[b]+P,E]:[E,g[b]+P,y],yaw:0,mass:5,free:!0,mat:["orange","teal","white"][_%3]})}return{statics:h,parts:u,joints:v}}},sheet:{mount:"wall",cells:n=>n.size||[2,2],key:!1,params:{size:{type:"array",prefixItems:[Bn(1,4),Bn(1,3)],minItems:2,maxItems:2},mat:{type:"string",enum:["steel","steelDark","white","teal"]},strength:xi(.5,3)},compile(n,e){const[t,i]=n.size||[2,2],s=e.G,r=n.at[0]*s+.02,a=(n.at[0]+t)*s-.02,l=n.at[1]*s+.02,c=(n.at[1]+i)*s-.02,o=.012,f=.02+o,[p,,d]=e.size,h=ln(r,a),u=ln(l,c),v=ra(n.wall),g=n.strength??.8,m={W:[f,h],E:[p-f,h],S:[h,f],N:[h,d-f]}[n.wall],w=(b,T)=>({W:[f,T,b],E:[p-f,T,b],S:[b,T,f],N:[b,T,d-f]})[n.wall],P=[{id:n.id,prefab:n.id,kind:"sheet",shape:"box",h:v==="z"?[o,(c-l)/2,(a-r)/2]:[(a-r)/2,(c-l)/2,o],p:[m[0],u,m[1]],yaw:0,mass:Math.max(2,(a-r)*(c-l)*9),free:!1,mat:n.mat||"steel"}],_=[[r+.05,l+.05],[a-.05,l+.05],[r+.05,c-.05],[a-.05,c-.05]].map(([b,T],y)=>({id:`${n.id}.r${y}`,prefab:n.id,a:n.id,b:"world",at:w(b,T),strength:g,kind:"rivet"}));return{parts:P,joints:_}}},offcuts:{mount:"floor",cells:n=>Yn([2,1],n.rot||0),key:!0,params:{rods:Bn(0,12),sheets:Bn(0,4)},compile(n,e){const[t,i]=Yn([2,1],n.rot||0),s=e.G,r=t>i,a=(n.at[0]+t/2)*s,l=(n.at[1]+i/2)*s,c=[],o=3;for(let p=0;p<(n.rods??6);p++){const d=Math.floor(p/o),h=(p%o-(o-1)/2)*.12,u=.031+d*.062;c.push({id:`${n.id}.rod${p}`,prefab:n.id,kind:"rod",shape:"box",h:r?[.32,.03,.03]:[.03,.03,.32],p:r?[a,u,l+h]:[a+h,u,l],yaw:0,mass:2,free:!0,mat:"steelDark"})}const f=Math.ceil((n.rods??6)/o)*.062+.002;for(let p=0;p<(n.sheets||0);p++){const h=f+.012+p*.025;c.push({id:`${n.id}.sheet${p}`,prefab:n.id,kind:"sheet",shape:"box",h:r?[.36,.012,.2]:[.2,.012,.36],p:[a,h,l],yaw:0,mass:3,free:!0,mat:p%2?"white":"steel"})}return{parts:c,keys:[{id:n.id,at:[a,.1,l]}]}}},pallet:{mount:"floor",cells:()=>[2,2],key:!1,params:{load:Bn(0,4)},compile(n,e){const t=e.G,i=(n.at[0]+1)*t,s=(n.at[1]+1)*t,r=.07,a=[{id:n.id,prefab:n.id,kind:"pallet",shape:"box",h:[.47,r,.47],p:[i,r,s],yaw:0,mass:18,free:!0,mat:"wood"}];return[[-1,-1],[1,-1],[-1,1],[1,1]].slice(0,n.load||0).forEach(([l,c],o)=>a.push({id:`${n.id}.box${o}`,prefab:n.id,kind:"crate",shape:"box",h:[.2,.2,.2],p:[i+l*.23,2*r+.2,s+c*.23],yaw:0,mass:6,free:!0,mat:["teal","white","orange","teal"][o]})),{parts:a}}},pipe:{mount:"wall",cells:n=>[n.len||4,1],key:!1,params:{len:Bn(2,32),r:{type:"number",enum:[.04,.06,.1]},mat:{type:"string",enum:["steel","copper","steelDark"]}},compile(n,e){const t=e.G,i=n.r||.06,s=n.at[0]*t,r=(n.at[0]+(n.len||4))*t,a=(n.at[1]+.5)*t,l=i+.05,c=Gr(e,n.wall,s,r,a-i,a+i,l+i);return{statics:[sn(n.id,"pipe",c.x0,c.x1,c.y0,c.y1,c.z0,c.z1,{prefab:n.id,r:i,off:l,mat:n.mat||"steel",side:n.wall,a0:s,a1:r,y:a})]}}},vent:{mount:"wall",cells:()=>[1,1],key:!0,params:{},compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,[r,,a]=e.size,l=Hr(e,n.wall,i,.8),c={W:[0,s,i],E:[r,s,i],S:[i,s,0],N:[i,s,a]}[n.wall];return{panels:[{id:n.id,room:"",face:Ns[n.wall],x:c[0],y:c[1],z:c[2],depth:e.kit.niche.wall,panel:"vent"}],keys:[{id:n.id,at:[l[0],s,l[1]],face:Ns[n.wall]}]}}},gas_tank:{mount:"floor",cells:()=>[1,1],key:!0,params:{content:{type:"string",enum:["O2","N2","H2"]},charge:xi(.5,2),fuse:xi(.5,3)},required:["content"],compile(n,e){const t=(n.at[0]+.5)*e.G,i=(n.at[1]+.5)*e.G;return{parts:[{id:n.id,prefab:n.id,kind:"tank",shape:"cyl",h:[.12,.32,.12],p:[t,.32,i],yaw:0,mass:12,free:!0,mat:n.content,tank:{charge:n.charge??1,fuse:n.fuse??1.2,radius:4.5}}],keys:[{id:n.id,at:[t,.5,i]}]}}},table_cuttable:{mount:"floor",cells:n=>n.size||[3,2],key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:4},minItems:2,maxItems:2},strength:xi(.5,3),top:{type:"string",enum:["white","steel"]}},compile(n,e){const[t,i]=Yn(n.size||[3,2],n.rot||0),s=e.G,r=n.at[0]*s+.05,a=(n.at[0]+t)*s-.05,l=n.at[1]*s+.05,c=(n.at[1]+i)*s-.05,o=.76,f=.05,p=ln(r,a),d=ln(l,c),h=o-f,u=n.strength??1.2,v=[{id:n.id+".top",prefab:n.id,kind:"top",shape:"box",h:[(a-r)/2,f/2,(c-l)/2],p:[p,o-f/2,d],yaw:0,mass:14,free:!1,mat:n.top||"white"}],g=[];return[[r+.08,l+.08],[a-.08,l+.08],[r+.08,c-.08],[a-.08,c-.08]].forEach(([m,w],P)=>{const _=`${n.id}.leg${P}`;v.push({id:_,prefab:n.id,kind:"leg",shape:"box",h:[.03,h/2,.03],p:[m,h/2,w],yaw:0,mass:2,free:!1,mat:"steelDark"}),g.push({id:`${n.id}.cut${P}`,prefab:n.id,a:n.id+".top",b:_,at:[m,h,w],strength:u,kind:"weld"})}),{parts:v,joints:g,keys:[{id:n.id,at:[p,o,d]}]}}},cabinet:{mount:"floor",cells:()=>[2,1],key:!0,params:{color:{type:"string",enum:["white","teal","steel"]},strength:xi(.5,3)},compile(n,e){const t=n.rot||0,[i,s]=Yn([2,1],t),r=e.G,a=1.9,l=n.strength??1.5,c=n.at[0]*r+.02,o=(n.at[0]+i)*r-.02,f=n.at[1]*r+.02,p=(n.at[1]+s)*r-.02,d={0:"+z",90:"+x",180:"-z",270:"-x"}[t],h=d[1]==="z"?"x":"z",u=d[0]==="+"?1:-1,v=.03,g=.003,m=.025,w=.05,P=.03,_=h==="x"?c:f,b=h==="x"?o:p,T=ln(_,b),y=d==="+z"?p:d==="-z"?f:d==="+x"?o:c,E=d==="+z"?f:d==="-z"?p:d==="+x"?c:o,L=y-u*(v+g),I=[],z=n.color==="teal"?"teal":n.color==="steel"?"steel":"white",D=(pe,ke,Fe,te,ze,Ue,Xe,Ve)=>I.push(h==="x"?sn(pe,"cabinet",ke,Fe,te,ze,Ue,Xe,{prefab:n.id,mat:Ve}):sn(pe,"cabinet",Ue,Xe,te,ze,ke,Fe,{prefab:n.id,mat:Ve})),W=[],U=[],K=.002,ie=(pe,ke,Fe,te,ze,Ue,Xe,Ve,Je,lt)=>{const[Ye,vt]=[Math.min(Xe,Ve),Math.max(Xe,Ve)],_t=(Nt,Ot,pt)=>h==="x"?[Nt,Ot,pt]:[pt,Ot,Nt],ct=_t((te-Fe)/2-K,(Ue-ze)/2-K,(vt-Ye)/2-K),bt=_t(ln(Fe,te),ln(ze,Ue),ln(Ye,vt));W.push({id:pe,prefab:n.id,kind:ke,shape:"box",h:ct,p:bt,yaw:0,mass:Math.max(1.5,+(8*ct[0]*ct[1]*ct[2]*600).toFixed(1)),free:!1,mat:Je}),lt.forEach(([Nt,Ot,pt],tn)=>U.push({id:`${pe}.d${tn}`,prefab:n.id,a:pe,b:"world",at:_t(Nt,Ot,pt),strength:l*.5,kind:"dowel"}))},ee=E+u*m,Ee=(pe,ke)=>pe.flatMap(Fe=>ke.map(te=>[Fe,te])),le=.05;ie(`${n.id}.back`,"side",_,b,0,a,E,ee,"steelDark",Ee([_+le,b-le],[le,a-le]).map(([pe,ke])=>[pe,ke,ee])),ie(`${n.id}.l`,"side",_,_+m,0,a,ee,L,z,Ee([le,a-le],[ee+u*le,L-u*le]).map(([pe,ke])=>[_,pe,ke])),ie(`${n.id}.r`,"side",b-m,b,0,a,ee,L,z,Ee([le,a-le],[ee+u*le,L-u*le]).map(([pe,ke])=>[b,pe,ke])),ie(`${n.id}.bottom`,"side",_+m,b-m,0,.08,ee,L,z,Ee([_+m+le,b-m-le],[ee+u*le,L-u*le]).map(([pe,ke])=>[pe,.08,ke])),ie(`${n.id}.top`,"side",_+m,b-m,a-m,a,ee,L,z,Ee([_+m+le,b-m-le],[ee+u*le,L-u*le]).map(([pe,ke])=>[pe,a,ke]));for(const[pe,ke]of[.65,1.25].entries())ie(`${n.id}.shelf${pe}`,"plank",_+m,b-m,ke,ke+.024,ee+u*P,L-u*P,"wood",Ee([_+m+.04,b-m-.04],[ee+u*(P+.03),L-u*(P+.03)]).map(([Fe,te])=>[Fe,ke+.024,te]));D(`${n.id}.bl`,_+m,_+w,.08,a-m,ee,ee+u*P,"steel"),D(`${n.id}.br`,b-w,b-m,.08,a-m,ee,ee+u*P,"steel"),D(`${n.id}.bt`,_+w,b-w,a-w,a-m,ee,ee+u*P,"steel"),D(`${n.id}.fl`,_+m,_+w,.08,a-m,L-u*P,L,"steel"),D(`${n.id}.fr`,b-w,b-m,.08,a-m,L-u*P,L,"steel"),D(`${n.id}.ft`,_+w,b-w,a-w,a-m,L-u*P,L,"steel"),[[_,T,0],[T,b,1]].forEach(([pe,ke,Fe])=>{const te=(ke-pe)/2-.004,ze=ln(pe,ke),Ue=Fe===0?pe+.004:ke-.004,Xe=a/2-.03,Ve=L+u*(g+v/2),Je=L+u*(g+v),lt=h==="x"?[ze,a/2,Ve]:[Ve,a/2,ze],Ye=h==="x"?[Ue,a/2,Je]:[Je,a/2,Ue],vt=`${n.id}.leaf${Fe}`;W.push({id:vt,prefab:n.id,kind:"leaf",shape:"box",h:h==="x"?[te,Xe,v/2]:[v/2,Xe,te],p:lt,yaw:0,mass:3,free:!1,mat:n.color||"white",hinge:{at:Ye,side:Fe,along:h,sg:u,ys:[-Xe+.22,0,Xe-.22]}});for(const[_t,ct]of[-Xe+.22,0,Xe-.22].entries())U.push({id:`${n.id}.hinge${Fe}.${_t}`,prefab:n.id,a:vt,b:"world",at:[Ye[0],Ye[1]+ct,Ye[2]],strength:l*.5,kind:"hinge"})});const _e=d[1]==="z"?[ln(c,o),L+u*.8]:[L+u*.8,ln(f,p)];return{statics:I,parts:W,joints:U,keys:[{id:n.id,at:[_e[0],1,_e[1]],face:d}],opens:[{id:n.id,leaves:W.filter(pe=>pe.hinge).map(pe=>pe.id),face:d}]}}},trap_hatch:{mount:"floor",cells:()=>[2,2],key:!0,params:{number:Bn(100,999)},required:["number"],compile(n,e){const t=e.G,i=n.at[0]*t,s=n.at[1]*t,r=i+2*t,a=s+2*t;return{hatches:[{id:n.id,number:n.number,x0:i+.05,x1:r-.05,z0:s+.05,z1:a-.05}],keys:[{id:n.id,at:[ln(i,r),.05,ln(s,a)]}]}}},breaker:{mount:"wall",cells:()=>[1,2],key:!0,net:"source",params:{on:{type:"boolean"}},compile(n,e){const t=e.G,i=n.at[0]*t+.05,s=(n.at[0]+1)*t-.05,r=n.at[1]*t,a=r+2*t-.1,l=Gr(e,n.wall,i,s,r,a,.14),c=Hr(e,n.wall,ln(i,s),.9);return{statics:[sn(n.id,"breaker",l.x0,l.x1,l.y0,l.y1,l.z0,l.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"breaker",on:n.on!==!1}},keys:[{id:n.id,at:[c[0],ln(r,a),c[1]],face:Ns[n.wall]}]}}},screen:{mount:"wall",cells:n=>n.size||[2,1],key:!0,net:"consumer",text:["text"],params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:4},minItems:2,maxItems:2},text:rf},required:["text"],compile(n,e){const[t,i]=n.size||[2,1],s=e.G,r=n.at[0]*s+.03,a=(n.at[0]+t)*s-.03,l=n.at[1]*s+.03,c=(n.at[1]+i)*s-.03,o=Gr(e,n.wall,r,a,l,c,.05),f=Hr(e,n.wall,ln(r,a),1.1);return{statics:[sn(n.id,"screen",o.x0,o.x1,o.y0,o.y1,o.z0,o.z1,{prefab:n.id})],nodes:{[n.id]:{kind:"screen"}},texts:[{id:n.id,key:n.text,kind:"screen",w:a-r,h:c-l}],keys:[{id:n.id,at:[f[0],ln(l,c),f[1]],face:Ns[n.wall]}]}}},note:{mount:"wall",cells:()=>[1,1],key:!0,text:["text"],params:{text:rf},required:["text"],compile(n,e){const t=e.G,i=(n.at[0]+.5)*t,s=(n.at[1]+.5)*t,r=Gr(e,n.wall,i-.105,i+.105,s-.15,s+.15,.01),a=Hr(e,n.wall,i,.8);return{statics:[sn(n.id,"note",r.x0,r.x1,r.y0,r.y1,r.z0,r.z1,{prefab:n.id,thin:!0})],texts:[{id:n.id,key:n.text,kind:"note"}],keys:[{id:n.id,at:[a[0],s,a[1]],face:Ns[n.wall]}]}}},window:{mount:"wall",cells:n=>n.size||[3,2],key:!0,hole:!0,params:{size:{type:"array",prefixItems:[Bn(2,6),Bn(2,4)],minItems:2,maxItems:2},strength:xi(.5,4)},compile(n,e){const[t,i]=n.size||[3,2],s=e.G,r=n.at[0]*s,a=(n.at[0]+t)*s,l=n.at[1]*s,c=(n.at[1]+i)*s,o=e.kit.wallT,f=Gr(e,n.wall,r,a,l,c,0),p=Hr(e,n.wall,ln(r,a),1),d={W:[-o/2,null],E:[e.size[0]+o/2,null],S:[null,-o/2],N:[null,e.size[2]+o/2]}[n.wall],h=d[0]!==null?sn(n.id,"glass",d[0]-.02,d[0]+.02,l,c,r,a,{prefab:n.id}):sn(n.id,"glass",r,a,l,c,d[1]-.02,d[1]+.02,{prefab:n.id});return{holes:[{side:n.wall,a0:r,a1:a,y0:l,y1:c,id:n.id}],statics:[h],windows:[{id:n.id,side:n.wall,a0:r,a1:a,y0:l,y1:c,strength:n.strength??2,at:[ln(f.x0,f.x1),ln(l,c),ln(f.z0,f.z1)]}],keys:[{id:n.id,at:[p[0],ln(l,c),p[1]],face:Ns[n.wall]}]}}},lamp:{mount:"ceil",cells:n=>Yn([1,2],n.rot||0),net:"consumer",params:{color:{type:"string",enum:["cool","warm"]},power:xi(.5,3)},compile(n,e){const[t,i]=Yn([1,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=e.size[1];return{nodes:{[n.id]:{kind:"lamp"}},lights:[{id:n.id,kind:"spot",pos:[r,l-.12,a],to:[r,0,a],color:n.color==="warm"?16765600:14083839,power:14*(n.power??1.2)*Math.max(1,(l/3)**1.5),dist:Math.max(9,l+4),angle:l>5?.6:1.05,penumbra:.7}],fixtures:[{id:n.id,x:r,z:a,w:t*s-.16,l:i*s-.16,y:l}]}}},lift:{mount:"floor",cells:n=>Yn(n.size||[3,3],n.rot||0),net:"consumer",key:!0,params:{size:{type:"array",items:{type:"integer",minimum:2,maximum:6},minItems:2,maxItems:2},top:xi(1,6),speed:xi(.2,1),button:pl},required:["top","button"],compile(n,e){const[t,i]=Yn(n.size||[3,3],n.rot||0),s=e.G,r=n.at[0]*s+.04,a=(n.at[0]+t)*s-.04,l=n.at[1]*s+.04,c=(n.at[1]+i)*s-.04,o=ln(r,a),f=ln(l,c),p=.06,d=(n.button[0]+.5)*s,h=(n.button[1]+.5)*s;return{nodes:{[n.id]:{kind:"lift"}},parts:[{id:n.id,prefab:n.id,kind:"lift",shape:"box",h:[(a-r)/2,p/2,(c-l)/2],p:[o,p/2,f],yaw:0,mass:300,free:!1,mat:"yellow",lift:{y0:p/2,y1:n.top+p/2,speed:n.speed??.45}}],statics:[sn(n.id+".btn","button",d-.07,d+.07,0,1.15,h-.07,h+.07,{prefab:n.id,lift:n.id})],keys:[{id:n.id,at:[o,.4,f]},{id:n.id+".btn",at:[d,1.05,h]}]}}},duct:{mount:"wall",cells:n=>[Math.ceil((1+Math.ceil(n.top/.25)*.42+1)/.5),Math.ceil((n.top+.75)/.5)],key:!0,params:{top:xi(1,5)},required:["top"],compile(n,e){const t=e.G,[i,,s]=e.size,r=e.kit.wallT,a=.8,l=.7,c=.25,o=.42,f=.9,p=Math.ceil(n.top/c),d=n.top/p,h=n.at[0]*t,u=h+.05,v=u+f+.1,g=v+p*o,m=g+f+.1,w=ra(n.wall),P={W:0,E:i,S:0,N:s}[n.wall],_=n.wall==="W"||n.wall==="S"?-1:1,b=W=>P+_*W,T=(W,U,K,ie,ee,Ee,le,_e,pe)=>{const ke=[b(le),b(_e)].sort((Fe,te)=>Fe-te);return w==="z"?sn(`${n.id}.${W}`,U,ke[0],ke[1],ee,Ee,K,ie,{prefab:n.id,...pe}):sn(`${n.id}.${W}`,U,K,ie,ee,Ee,ke[0],ke[1],{prefab:n.id,...pe})},y=[],E=[],L=[],I=[[u-.05,v,0],...[...Array(p).keys()].map(W=>[v+W*o,v+(W+1)*o,(W+1)*d]),[g,m+.05,n.top]];I.forEach(([W,U,K],ie)=>{y.push(T("f"+ie,"ductwall",W,U,K-.06,K,r,r+a,{draw:"steelDark"})),y.push(T("c"+ie,"ductwall",W,U,K+l,K+l+.06,r,r+a,{draw:"steelDark"}))}),y.push(T("e0","ductwall",u-.11,u-.05,0,l+.06,r,r+a,{draw:"steelDark"}),T("e1","ductwall",m+.05,m+.11,n.top,n.top+l+.06,r,r+a,{draw:"steelDark"})),y.push(T("far0","outerwall",u+f,m+.11,0,n.top+l+.06,r+a,r+a+.06,{draw:"steel"}),T("far1","outerwall",u-.11,u+f,l,n.top+l+.06,r+a,r+a+.06,{draw:"steel"})),I.forEach(([W,U,K],ie)=>{K>.06&&y.push(T("u"+ie,"outerwall",W,U,0,K-.06,r,r+a+.06))});const z=(W,U,K,ie,ee,Ee,le,_e,pe,ke,Fe)=>{const te=(K+ie)/2,ze=(ee+Ee)/2,Ue=b(le),Xe=w==="z"?[_e/2,(Ee-ee)/2,(ie-K)/2]:[(ie-K)/2,(Ee-ee)/2,_e/2];E.push({id:`${n.id}.${W}`,prefab:n.id,kind:U,shape:"box",h:Xe,p:w==="z"?[Ue,ze,te]:[te,ze,Ue],yaw:0,mass:Fe,free:!1,mat:pe}),ke&&[[K+.06,ee+.06],[ie-.06,ee+.06],[K+.06,Ee-.06],[ie-.06,Ee-.06]].forEach(([Ve,Je],lt)=>L.push({id:`${n.id}.${W}.r${lt}`,prefab:n.id,a:`${n.id}.${W}`,b:"world",at:w==="z"?[Ue,Je,Ve]:[Ve,Je,Ue],strength:.8,kind:ke}))};z("cover","sheet",u,u+f,.02,l,.012,.024,"steel","rivet",6),z("pad","pad",u+.02,u+f-.02,.04,l-.02,r/2,.08,"pad","clip",1.2),z("inner","sheet",u,u+f,.02,l,r-.012,.024,"steelDark","rivet",6),z("outer","outersheet",u-.05,u+f,0,l,r+a+.03,.04,"steel","rivet",12),z("grille","grille",g+.05,g+f,n.top+.02,n.top+l,.012,.024,"steelDark","rivet",4);for(let W=u+.5;W<m;W+=1){const U=I.reduce((K,ie)=>W>=ie[0]&&W<ie[1]?ie[2]:K,0);y.push(T("m"+Math.round(W*10),"ductlamp",W-.05,W+.05,U+l-.03,U+l,r+a-.08,r+a-.02,{draw:"emerg"}))}const D=[T("void","void",u-.05,m+.05,0,n.top+l,0,r+a)].map(({id:W,x0:U,x1:K,y0:ie,y1:ee,z0:Ee,z1:le})=>({id:W,x0:U,x1:K,y0:ie,y1:ee,z0:Ee,z1:le}));return{statics:y,parts:E,joints:L,voids:D,holes:[{side:n.wall,a0:u,a1:u+f,y0:0,y1:l,id:n.id+".in"},{side:n.wall,a0:g+.05,a1:g+f,y0:n.top,y1:n.top+l,id:n.id+".out"}],keys:[{id:n.id,at:w==="z"?[b(-.3),.4,u+f/2]:[u+f/2,.4,b(-.3)]}]}}},gallery:{mount:"wall",cells:()=>[0,0],key:!0,params:{len:Bn(2,32),depth:Bn(2,6),gaps:{type:"array",maxItems:4,items:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2}},stub:{type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:2,maxItems:2},down:xi(.5,2),intact:{type:"boolean"}},required:["len","depth"],compile(n,e){const t=e.G,[i,,s]=e.size,r=ra(n.wall),a=n.at[0]*t,l=(n.at[0]+n.len)*t,c=n.at[1]*t,o=n.depth*t,f=.15,p={W:1,E:-1,S:1,N:-1}[n.wall],d={W:0,E:i,S:0,N:s}[n.wall],h=d+p*o,u=Math.min(d,h),v=Math.max(d,h),g=(b,T,y,E,L,I,z,D,W)=>r==="z"?sn(`${n.id}.${b}`,T,z,D,L,I,y,E,{prefab:n.id,...W}):sn(`${n.id}.${b}`,T,y,E,L,I,z,D,{prefab:n.id,...W}),m=[g("deck","gallery",a,l,c-f,c,u,v,{draw:"floor"})];for(let b=a+.4;b<l;b+=2)m.push(g("post"+Math.round(b*10),"gallery",b-.06,b+.06,0,c-f,h-p*.12-.06,h-p*.12+.06,{draw:"steelDark"}));const w=(n.gaps||[]).map(([b,T])=>[b*t,T*t]).sort((b,T)=>b[0]-T[0]);let P=a;const _=(b,T)=>{T-b>.05&&m.push(g("rail"+Math.round(b*10),"rail",b,T,c,c+1,h-.03,h+.03,{draw:"steel"}))};for(const[b,T]of w)_(P,b),P=T;if(_(P,l),n.stub&&n.intact){const b=n.stub[0]*t,T=n.stub[1]*t,y=Math.ceil(c/.25);for(let E=1;E<y;E++){const L=c-E*c/y,I=h+p*.3*(E-1),z=h+p*.3*E;m.push(g("step"+E,"stairstub",b,T,0,L,Math.min(I,z),Math.max(I,z),{draw:"steelDark"}))}}if(n.stub){const b=n.stub[0]*t,T=n.stub[1]*t,y=n.down??1;for(let E=0;E<3;E++){const L=c-(E+1)*y/3,I=h+p*(.3*E),z=h+p*(.3*(E+1));m.push(g("stub"+E,"stairstub",b,T,L-.05,L,Math.min(I,z),Math.max(I,z),{draw:"steelDark"}))}}return{statics:m,keys:[{id:n.id,at:r==="z"?[(u+v)/2,c+.5,(a+l)/2]:[(a+l)/2,c+.5,(u+v)/2],high:c}]}}},coldbox:{mount:"floor",cells:n=>Yn(n.size||[2,4],n.rot||0),key:!1,params:{size:{type:"array",items:{type:"integer",minimum:1,maximum:8},minItems:2,maxItems:2}},compile(n,e){const[t,i]=Yn(n.size||[2,4],n.rot||0),s=e.G;return{statics:[sn(n.id,"coldbox",n.at[0]*s,(n.at[0]+t)*s,0,e.size[1],n.at[1]*s,(n.at[1]+i)*s,{prefab:n.id,draw:"white"})]}}},stair_debris:{mount:"floor",cells:n=>Yn([4,2],n.rot||0),key:!1,params:{count:Bn(1,3)},compile(n,e){const[t,i]=Yn([4,2],n.rot||0),s=e.G,r=(n.at[0]+t/2)*s,a=(n.at[1]+i/2)*s,l=t>=i,c=[];for(let o=0;o<(n.count??2);o++)c.push({id:`${n.id}.f${o}`,prefab:n.id,kind:"flight",shape:"box",h:l?[.85,.04,.3]:[.3,.04,.85],p:[r,.04+o*.081,a+(o-.5)*.08],yaw:0,mass:14,free:!0,mat:"steelDark"});return{parts:c}}},cable:{mount:"path",key:!1,net:"conductor",params:{path:{type:"array",items:pl,minItems:2,maxItems:32},under:{type:"string",enum:["floor"]},broken:pl},required:["path"],compile(n,e){const t=e.G,i=n.path.map(([r,a])=>[(r+.5)*t,-.16,(a+.5)*t]),s=n.broken?[(n.broken[0]+.5)*t,-.16,(n.broken[1]+.5)*t]:null;return{nodes:{[n.id]:{kind:"cable"}},cables:[{id:n.id,pts:i,broken:s}]}}}},Bv=Object.keys(Vc),Gv={floor_plate:["+y"],wall_plate:["+x","-x","+z","-z"],ceil_plate:["-y"]},Hv=["slide","none","sealed","hermetic"],fn={w:.5,niche:.4,bolt:.035,boltCut:1,weld:2,seat:.25,seatOut:.7},Vv=[{id:"pn_airlock_1",room:"airlock",face:"+y",x:-.05,y:0,z:3.35,depth:.35},{id:"pn_airlock_2",room:"airlock",face:"+y",x:-1.05,y:0,z:1.1,depth:.35},{id:"pn_airlock_3",room:"airlock",face:"+y",x:-1.05,y:0,z:5.6,depth:.35},{id:"pn_airlock_4",room:"airlock",face:"-y",x:.95,y:2.5,z:1.35,depth:.35},{id:"pn_airlock_5",room:"airlock",face:"-y",x:.95,y:2.5,z:5.35,depth:.35},{id:"pn_airlock_6",room:"airlock",face:"-y",x:-1.05,y:2.5,z:2.35,depth:.35},{id:"pn_corridor_1",room:"corridor",face:"+y",x:-.05,y:0,z:-20.05,depth:.35},{id:"pn_corridor_2",room:"corridor",face:"+y",x:-1.55,y:0,z:-.55,depth:.35},{id:"pn_corridor_3",room:"corridor",face:"+y",x:-1.55,y:0,z:-39.55,depth:.35},{id:"pn_corridor_4",room:"corridor",face:"-x",x:2,y:1.55,z:-10.05,depth:.32},{id:"pn_corridor_5",room:"corridor",face:"+x",x:-2,y:1.55,z:-29.8,depth:.32},{id:"pn_corridor_6",room:"corridor",face:"-x",x:2,y:1.55,z:-34.55,depth:.32},{id:"pn_corridor_7",room:"corridor",face:"+x",x:-2,y:1.55,z:-6.05,depth:.32},{id:"pn_corridor_8",room:"corridor",face:"-y",x:-1.55,y:3,z:-14.55,depth:.35},{id:"pn_hab_1",room:"hab",face:"+y",x:6.85,y:0,z:-10.4,depth:.35},{id:"pn_hab_2",room:"hab",face:"+y",x:3.1,y:0,z:-5.15,depth:.35},{id:"pn_hab_3",room:"hab",face:"+y",x:10.85,y:0,z:-5.65,depth:.35},{id:"pn_hab_4",room:"hab",face:"-x",x:11.4,y:1.55,z:-15.15,depth:.32},{id:"pn_hab_5",room:"hab",face:"+z",x:3.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_6",room:"hab",face:"-x",x:11.4,y:1.55,z:-10.4,depth:.32},{id:"pn_hab_7",room:"hab",face:"+z",x:7.1,y:1.55,z:-15.6,depth:.32},{id:"pn_hab_8",room:"hab",face:"-y",x:2.85,y:2.8,z:-9.4,depth:.35},{id:"pn_comm_1",room:"comm",face:"+y",x:14,y:0,z:-8.15,depth:.35},{id:"pn_comm_2",room:"comm",face:"+y",x:15.75,y:0,z:-10.15,depth:.35},{id:"pn_comm_3",room:"comm",face:"+y",x:12.75,y:0,z:-6.15,depth:.35},{id:"pn_comm_4",room:"comm",face:"-x",x:16.4,y:1.55,z:-6.15,depth:.32},{id:"pn_comm_5",room:"comm",face:"+x",x:11.8,y:1.55,z:-10.15,depth:.32},{id:"pn_comm_6",room:"comm",face:"+x",x:11.8,y:1.55,z:-6.65,depth:.32},{id:"pn_comm_7",room:"comm",face:"-y",x:14,y:2.8,z:-10.15,depth:.35},{id:"pn_bay_1",room:"bay",face:"+y",x:7.85,y:0,z:-24.3,depth:.35},{id:"pn_bay_2",room:"bay",face:"+y",x:15.85,y:0,z:-17.55,depth:.35},{id:"pn_bay_3",room:"bay",face:"+y",x:15.85,y:0,z:-30.55,depth:.35},{id:"pn_bay_4",room:"bay",face:"-z",x:2.85,y:1.55,z:-17,depth:.32},{id:"pn_bay_5",room:"bay",face:"+z",x:2.85,y:1.55,z:-31,depth:.32},{id:"pn_bay_6",room:"bay",face:"+z",x:9.35,y:1.55,z:-31,depth:.32},{id:"pn_bay_7",room:"bay",face:"-z",x:9.35,y:1.55,z:-17,depth:.32},{id:"pn_store_1",room:"store",face:"+y",x:22.75,y:0,z:-24.05,depth:.35},{id:"pn_store_2",room:"store",face:"+y",x:28.25,y:0,z:-29.55,depth:.35},{id:"pn_store_3",room:"store",face:"+y",x:27.25,y:0,z:-18.55,depth:.35},{id:"pn_store_4",room:"store",face:"-x",x:28.8,y:1.55,z:-21.8,depth:.32},{id:"pn_store_5",room:"store",face:"-x",x:28.8,y:1.55,z:-26.55,depth:.32},{id:"pn_store_6",room:"store",face:"-x",x:28.8,y:1.55,z:-19.55,depth:.32},{id:"pn_store_7",room:"store",face:"-x",x:28.8,y:1.55,z:-17.55,depth:.32},{id:"pn_mind_1",room:"mind",face:"+y",x:23.15,y:0,z:-13.65,depth:.35},{id:"pn_mind_2",room:"mind",face:"+y",x:20.65,y:0,z:-15.65,depth:.35},{id:"pn_mind_3",room:"mind",face:"+y",x:25.15,y:0,z:-11.15,depth:.35},{id:"pn_mind_4",room:"mind",face:"-x",x:26.2,y:1.55,z:-16.15,depth:.32},{id:"pn_mind_5",room:"mind",face:"+x",x:20.2,y:1.55,z:-12.15,depth:.32},{id:"pn_mind_6",room:"mind",face:"-x",x:26.2,y:1.55,z:-12.65,depth:.32},{id:"pn_mind_7",room:"mind",face:"+x",x:20.2,y:1.55,z:-13.9,depth:.32},{id:"pn_mind_8",room:"mind",face:"-y",x:22.9,y:3.2,z:-11.4,depth:.35},{id:"pn_gallery_1",room:"gallery",face:"+y",x:31.9,y:0,z:-23.9,depth:.35},{id:"pn_gallery_2",room:"gallery",face:"+y",x:29.65,y:0,z:-27.15,depth:.35},{id:"pn_gallery_3",room:"gallery",face:"+y",x:34.15,y:0,z:-27.15,depth:.35},{id:"pn_gallery_4",room:"gallery",face:"-z",x:29.65,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_5",room:"gallery",face:"-z",x:34.15,y:1.55,z:-20.4,depth:.32},{id:"pn_gallery_6",room:"gallery",face:"+z",x:31.9,y:1.55,z:-27.6,depth:.32},{id:"pn_gallery_7",room:"gallery",face:"+x",x:29.2,y:1.55,z:-21.9,depth:.32},{id:"pn_gallery_8",room:"gallery",face:"-y",x:34.15,y:3.4,z:-24.65,depth:.35}],Wc={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]};function Vd(n,e,t,i){const s=Wc[n.face],r=[n.x,n.y,n.z],a={};return["x","y","z"].forEach((l,c)=>{if(s[c]){const o=r[c]+s[c]*e,f=r[c]+s[c]*t;a[l+"0"]=Math.min(o,f),a[l+"1"]=Math.max(o,f)}else a[l+"0"]=r[c]-i,a[l+"1"]=r[c]+i}),a}const Ra=n=>Vd(n,-n.depth,0,fn.niche/2),of=n=>Vd(n,0,.022,fn.w/2);function hc(n,e){const t=Wc[n.face],i=fn.w/2-.05,s=[[-1,-1],[1,-1],[1,1],[-1,1]][e],r=t[0]?[0,0,1]:t[2]?[1,0,0]:[1,0,0],a=t[1]?[0,0,1]:[0,1,0];return[n.x+r[0]*s[0]*i+a[0]*s[1]*i+t[0]*.02,n.y+r[1]*s[0]*i+a[1]*s[1]*i+t[1]*.02,n.z+r[2]*s[0]*i+a[2]*s[1]*i+t[2]*.02]}const Tn={r:.3,stand:1.3,eye:1.2,step:.28};function Wv(n,e){const t=n.grid,[i,s,r]=n.shell.size,[a,l,c]=e.cell,o=f=>(f+.5)*t;switch(e.face){case"+y":return[o(a),0,o(c)];case"-y":return[o(a),s,o(c)];case"+x":return[0,o(l),o(c)];case"-x":return[i,o(l),o(c)];case"+z":return[o(a),o(l),0];default:return[o(a),o(l),r]}}function Xv(n){const e=n.grid,t=n.shell.size,i=n.shell.kit,s=po[i],[r,a,l]=t,c={G:e,size:t,kit:s},o={id:n.id,G:e,size:t,kit:i,voids:[],statics:[],parts:[],joints:[],panels:[],portals:[],nodes:{},edges:[],lights:[],fixtures:[],windows:[],hatches:[],cables:[],texts:[],keys:[],opens:[],views:[],holes:[],doors:[],prefabOf:{}};for(const u of n.portals||[]){const v=u.at*e,g=(u.at+u.w)*e,m=(u.y||0)*e,w=m+u.h*e,P=u.wall==="W"||u.wall==="E"?"z":"x",_=(v+g)/2,b={W:[.7,_],E:[r-.7,_],S:[_,.7],N:[_,l-.7]}[u.wall],T={W:-Math.PI/2,E:Math.PI/2,S:Math.PI,N:0}[u.wall],y={id:u.id,side:u.wall,a0:v,a1:g,y0:m,y1:w,to:u.to,door:u.door,inside:b,yaw:T,along:P};if(o.portals.push(y),o.holes.push({side:u.wall,a0:v,a1:g,y0:m,y1:w,id:u.id}),o.statics.push(...Ov(i,t,y)),u.door!=="none"){const E=s.wallT,L={W:-E/2,E:r+E/2,S:-E/2,N:l+E/2}[u.wall],I=P==="z"?sn(u.id+".door","door",L-.04,L+.04,m,w,v,g,{prefab:u.id,door:u.id}):sn(u.id+".door","door",v,g,m,w,L-.04,L+.04,{prefab:u.id,door:u.id});if(o.statics.push(I),o.doors.push({id:u.id,kind:u.door,box:I,along:P,wheel:!!u.wheel}),u.wheel){const z=g+.28,D=m+1.1,W={W:.12,E:r-.12,S:.12,N:l-.12}[u.wall],U=.17,K=.05;o.statics.push(P==="z"?sn(u.id+".wheel","wheel",W-K,W+K,D-U,D+U,z-U,z+U,{prefab:u.id,door:u.id}):sn(u.id+".wheel","wheel",z-U,z+U,D-U,D+U,W-K,W+K,{prefab:u.id,door:u.id})),o.keys.push({id:u.id+".wheel",at:P==="z"?[W,D,z]:[z,D,W]})}o.nodes[u.id]={kind:"door"}}o.keys.push({id:u.id,at:[b[0],m+1,b[1]],portal:!0,...m?{high:m}:{}}),o.prefabOf[u.id]={id:u.id,type:"portal"}}for(const u of n.prefabs||[]){const v=Vc[u.type];if(!v)continue;o.prefabOf[u.id]=u;const g=v.compile(u,c)||{};for(const m of["statics","parts","joints","lights","fixtures","windows","hatches","cables","texts","keys","opens","holes","voids"])g[m]&&o[m].push(...g[m]);if(g.panels)for(const m of g.panels)o.panels.push({...m,room:n.id});g.nodes&&Object.assign(o.nodes,g.nodes)}o.statics.unshift(...Fv(i,t,o.holes));for(const u of n.slots||[]){const[v,g,m]=Wv(n,u),w=u.face==="+y"?s.niche.floor:u.face==="-y"?s.niche.ceil:s.niche.wall;o.panels.push({id:u.id,room:n.id,face:u.face,x:v,y:g,z:m,depth:w,panel:u.panel})}for(const[u,v]of n.net&&n.net.power||[])o.edges.push([u,v]);const f=r/2,p=l/2;for(const u of o.portals)o.views.push(u.y0?{id:"portal_"+u.id,eye:[f+(u.side==="W"?.6:u.side==="E"?-.6:0),Tn.eye,p+(u.side==="S"?.6:u.side==="N"?-.6:0)],look:[u.side==="W"?0:u.side==="E"?r:(u.a0+u.a1)/2,u.y0+.2,u.side==="S"?0:u.side==="N"?l:(u.a0+u.a1)/2]}:{id:"portal_"+u.id,eye:[u.inside[0],Tn.eye,u.inside[1]],look:[f,.9,p]});o.views.push({id:"corner_sw",eye:[.6,1.6,.6],look:[r-.6,.6,l-.6]}),o.views.push({id:"corner_ne",eye:[r-.6,1.6,l-.6],look:[.6,.6,.6]}),o.views.push({id:"corner_nw",eye:[.6,1.6,l-.6],look:[r-.6,.6,.6]}),o.views.push({id:"corner_se",eye:[r-.6,1.6,.6],look:[.6,.6,l-.6]}),o.views=o.views.slice(0,6);const d=o.portals[0],h=n.spawn;return o.climb=n.climb||null,o.outer=n.shell.outer||[],o.fall=n.fall||null,o.spawn=h?{x:(h.at[0]+.5)*e,z:(h.at[1]+.5)*e,yaw:(h.yaw||0)*Math.PI/180}:d?{x:d.inside[0],z:d.inside[1],yaw:d.yaw}:{x:f,z:p,yaw:0},o.niches=o.panels.map(u=>({...Ra(u),id:u.id})),o}const qv=n=>{if(n<2)return!1;for(let e=2;e*e<=n;e++)if(n%e===0)return!1;return!0};function Wo(n){for(let e=2;e<=n;e++){if(!qv(e)||n%e)continue;let t=n,i=0;for(;t%e===0;)t/=e,i++;return t===1?{p:e,k:i}:null}return null}const af=n=>String(n).split("").reduce((e,t)=>e+ +t,0),ya={prime_power:{params:{minExp:{type:"integer",minimum:1,maximum:5}},test:(n,e={})=>{const t=Wo(n);return!!t&&t.k>=(e.minExp??2)},why:(n,e={})=>{const t=Wo(n);return t&&t.k>=(e.minExp??2)?`${n} = ${t.p}^${t.k}`:`${n}: не степень простого`},hint:{ru:[["степен"],["прост"]],en:[["power"],["prime"]]}},prime_or_power:{off:!0,params:{},test:n=>!!Wo(n),why:n=>{const e=Wo(n);return e?e.k===1?`${n}: простое`:`${n} = ${e.p}^${e.k}`:`${n}: не простое и не степень простого`},hint:{ru:[["прост"]],en:[["prime"]]}},digit_sum:{params:{sum:{type:"integer",minimum:1,maximum:27}},test:(n,e={})=>af(n)===(e.sum??10),why:(n,e={})=>`${n}: сумма цифр ${af(n)}, нужна ${e.sum??10}`,hint:{ru:[["сумм"],["цифр"]],en:[["sum"],["digit"]]}}},lf=Object.keys(ya).filter(n=>!ya[n].off);function $v(n,e){const t=ya[n.rule];if(!t)return null;const i=[],s={};for(const r of e)s[r.id]=t.why(r.number,n.param||{}),t.test(r.number,n.param||{})&&i.push(r.id);return{danger:i,why:s}}const cf="drift.room/0",mr={type:"string",pattern:"^[a-z][a-z0-9_]{0,31}$"},uf={type:"string",pattern:"^[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*){0,3}$",maxLength:64},ml={type:"string",pattern:"^[a-z][a-z0-9_.]{0,47}$"},ro=n=>({type:"array",items:{type:"integer",minimum:0,maximum:64},minItems:n,maxItems:n}),Yv={floor:{at:ro(2),rot:{type:"integer",enum:[0,90,180,270]}},wall:{wall:{type:"string",enum:_a},at:ro(2)},ceil:{at:ro(2),rot:{type:"integer",enum:[0,90,180,270]}},path:{}},Kv={floor:["at"],wall:["wall","at"],ceil:["at"],path:[]};function Jv(n){const e=Vc[n];return{type:"object",additionalProperties:!1,properties:{type:{const:n},id:mr,...Yv[e.mount],...e.params,note:{type:"string",maxLength:200}},required:["type","id",...Kv[e.mount],...e.required||[]]}}const ff={oneOf:[{type:"string",minLength:1,maxLength:600},{type:"object",additionalProperties:!1,properties:{title:{type:"string",minLength:1,maxLength:40},rows:{type:"array",items:{type:"string",maxLength:48},maxItems:8}},required:["title","rows"]}]};function jv(){return{$schema:"https://json-schema.org/draft/2020-12/schema",$id:cf,title:"ДРЕЙФ: файл комнаты",type:"object",additionalProperties:!1,required:["schema","id","grid","shell","portals","prefabs","texts","budget"],properties:{schema:{const:cf},id:uf,grid:{type:"number",enum:[.5]},shell:{type:"object",additionalProperties:!1,required:["size","kit"],properties:{size:{type:"array",prefixItems:[{type:"number",minimum:2,maximum:16},{type:"number",minimum:2.5,maximum:12},{type:"number",minimum:2,maximum:16}],minItems:3,maxItems:3},kit:{type:"string",enum:Uv},outer:{type:"array",items:{type:"string",enum:_a},maxItems:4}}},portals:{type:"array",minItems:1,maxItems:4,items:{type:"object",additionalProperties:!1,required:["id","wall","at","w","h","to","door"],properties:{id:mr,wall:{type:"string",enum:_a},at:{type:"integer",minimum:0,maximum:64},w:{type:"integer",minimum:2,maximum:4},h:{type:"integer",minimum:4,maximum:5},y:{type:"integer",minimum:0,maximum:18},to:uf,door:{type:"string",enum:Hv},wheel:{type:"boolean"}}}},slots:{type:"array",maxItems:16,items:{type:"object",additionalProperties:!1,required:["id","cell","face","panel","screws"],properties:{id:mr,cell:ro(3),face:{type:"string",enum:["+y","-y","+x","-x","+z","-z"]},panel:{type:"string",enum:Object.keys(Gv)},screws:{type:"integer",enum:[4]}}}},prefabs:{type:"array",maxItems:48,items:{oneOf:Bv.map(Jv)}},spawn:{type:"object",additionalProperties:!1,required:["at"],properties:{at:ro(2),yaw:{type:"integer",enum:[0,90,180,270]}}},climb:{type:"object",additionalProperties:!1,required:["exit"],properties:{exit:mr,paths:{type:"array",minItems:1,maxItems:3,uniqueItems:!0,items:{type:"string",enum:["weld","duct","power"]}}}},fall:{type:"object",additionalProperties:!1,properties:{safe:{type:"number",minimum:1,maximum:6},perM:{type:"number",minimum:0,maximum:100}}},net:{type:"object",additionalProperties:!1,properties:{power:{type:"array",maxItems:32,items:{type:"array",items:mr,minItems:2,maxItems:2}}}},trap:{type:"object",additionalProperties:!1,required:["rule","hatches","hints"],properties:{rule:{type:"string",enum:lf},param:{type:"object",additionalProperties:!1,properties:Object.assign({},...lf.map(n=>ya[n].params))},hatches:{type:"array",items:mr,minItems:2,maxItems:4},hints:{type:"array",items:ml,minItems:1,maxItems:4}}},texts:{type:"object",additionalProperties:!1,required:["ru","en"],properties:{ru:{type:"object",propertyNames:ml,additionalProperties:ff},en:{type:"object",propertyNames:ml,additionalProperties:ff}}},budget:{type:"object",additionalProperties:!1,required:["drawCalls","dynamicBodies","tris"],properties:{drawCalls:{type:"integer",minimum:10,maximum:200},dynamicBodies:{type:"integer",minimum:1,maximum:200},tris:{type:"integer",minimum:1e3,maximum:3e5},pieces:{type:"integer",minimum:4,maximum:80},seam:{type:"integer",minimum:80,maximum:2e3}}},note:{type:"string",maxLength:400}}}}const Zv=n=>n===null?"null":Array.isArray(n)?"array":Number.isInteger(n)?"integer":typeof n;function df(n,e){return n==="integer"?Number.isInteger(e):n==="number"?typeof e=="number"&&Number.isFinite(e):n==="array"?Array.isArray(e):n==="object"?e!==null&&typeof e=="object"&&!Array.isArray(e):typeof e===n}function Us(n,e,t="$",i=[]){if(n===!0||n===void 0)return i;if(n===!1)return i.push({path:t,msg:"лишний элемент"}),i;if(n.oneOf){if(n.oneOf.every(a=>a.properties&&a.properties.type&&"const"in a.properties.type)&&e&&typeof e=="object"){const a=n.oneOf.find(l=>l.properties.type.const===e.type);return a?Us(a,e,t,i):(i.push({path:t+".type",msg:`неизвестный тип ${JSON.stringify(e.type)}; есть: ${n.oneOf.map(l=>l.properties.type.const).join(", ")}`}),i)}const r=n.oneOf.map(a=>Us(a,e,t,[]));return r.some(a=>!a.length)||i.push(...r.reduce((a,l)=>l.length<a.length?l:a)),i}if("const"in n&&e!==n.const)return i.push({path:t,msg:`нужно ${JSON.stringify(n.const)}, стоит ${JSON.stringify(e)}`}),i;if(n.type&&!df(n.type,e))return i.push({path:t,msg:`тип ${Zv(e)}, нужен ${n.type}`}),i;if(n.enum&&!n.enum.includes(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не из списка ${JSON.stringify(n.enum)}`}),typeof e=="number"&&(n.minimum!==void 0&&e<n.minimum&&i.push({path:t,msg:`${e} меньше ${n.minimum}`}),n.maximum!==void 0&&e>n.maximum&&i.push({path:t,msg:`${e} больше ${n.maximum}`})),typeof e=="string"&&(n.minLength!==void 0&&e.length<n.minLength&&i.push({path:t,msg:`строка короче ${n.minLength}`}),n.maxLength!==void 0&&e.length>n.maxLength&&i.push({path:t,msg:`строка длиннее ${n.maxLength} (${e.length})`}),n.pattern&&!new RegExp(n.pattern).test(e)&&i.push({path:t,msg:`${JSON.stringify(e)} не по образцу ${n.pattern}`})),Array.isArray(e)&&(n.minItems!==void 0&&e.length<n.minItems&&i.push({path:t,msg:`элементов ${e.length}, нужно не меньше ${n.minItems}`}),n.maxItems!==void 0&&e.length>n.maxItems&&i.push({path:t,msg:`элементов ${e.length}, можно не больше ${n.maxItems}`}),e.forEach((s,r)=>Us(n.prefixItems&&r<n.prefixItems.length?n.prefixItems[r]:n.items,s,`${t}[${r}]`,i))),df("object",e)&&(n.properties||n.required||n.additionalProperties!==void 0||n.propertyNames)){for(const s of n.required||[])s in e||i.push({path:t,msg:`нет поля ${s}`});for(const[s,r]of Object.entries(e))n.propertyNames&&Us(n.propertyNames,s,`${t}{${s}}`,i),n.properties&&s in n.properties?Us(n.properties[s],r,`${t}.${s}`,i):n.additionalProperties===!1?i.push({path:`${t}.${s}`,msg:"поля нет в схеме"}):n.additionalProperties&&typeof n.additionalProperties=="object"&&Us(n.additionalProperties,r,`${t}.${s}`,i)}return i}const Qv=n=>Us(jv(),n),wt=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Xt=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],In=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],dn=n=>Math.hypot(n[0],n[1],n[2]),Vn=n=>{const e=dn(n)||1;return[n[0]/e,n[1]/e,n[2]/e]},pc=1e-6,Wn={n:0,max:1/0,until:1/0,peak:0};class e_ extends Error{constructor(e){super("рез сложнее потолка: "+e+" шагов"),this.heavy=!0}}const t_=typeof performance<"u"?()=>performance.now():()=>Date.now();function mo(n=1){if(Wn.n+=n,Wn.n>Wn.max||(Wn.n&127)<n&&t_()>Wn.until)throw new e_(Wn.n)}function hf(n){const e=[];for(const[t,i,s,r,a,l]of[[0,1,2,-1,1,1],[0,-1,2,1,1,1],[1,1,0,1,2,-1],[1,-1,0,1,2,1],[2,1,0,1,1,1],[2,-1,0,-1,1,1]]){const c=[0,0,0];c[t]=i;const o=[[0,0],[1,0],[1,1],[0,1]].map(([f,p])=>{const d=[0,0,0];return d[t]=i*n[t],d[s]=r*(f*2-1)*n[s],d[a]=l*(p*2-1)*n[a],[...d,f,p]});wt(In(Xt(o[1],o[0]),Xt(o[2],o[0])),c)<0&&o.reverse(),e.push({n:c,w:n[t],cut:!1,v:o})}return{faces:e}}function n_(n,e,t,i){const s=[],r=n.v.map(a=>{const l=(wt(e,a)-t)*i;return Math.abs(l)<pc?0:l});for(let a=0;a<n.v.length;a++){const l=(a+1)%n.v.length,c=n.v[a],o=n.v[l];if(r[a]<=0&&s.push(c),r[a]<0&&r[l]>0||r[a]>0&&r[l]<0){const f=r[a]/(r[a]-r[l]);s.push(c.map((p,d)=>p+(o[d]-p)*f))}}return s.length>=3?{...n,v:s}:null}const ci=n=>n.cells||[n],rs=n=>n.length===1?n[0]:{faces:n.flatMap(e=>e.faces),cells:n};function i_(n,e,t,i,s=!0){const r=[];for(const d of n)for(const h of d.v)Math.abs(wt(e,h)-t)<5e-6&&!r.some(u=>Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2])<1e-5)&&r.push([h[0],h[1],h[2]]);if(r.length<3)return null;const a=r.reduce((d,h)=>[d[0]+h[0]/r.length,d[1]+h[1]/r.length,d[2]+h[2]/r.length],[0,0,0]),l=Vn(Math.abs(e[1])<.9?In(e,[0,1,0]):In(e,[1,0,0])),c=In(e,l),f=r.map(d=>{const h=Xt(d,a);return{p:d,a:Math.atan2(wt(h,c),wt(h,l)),u:wt(h,l),v:wt(h,c)}}).sort((d,h)=>d.a-h.a).map(d=>[...d.p,d.u*2,d.v*2]),p=e.map(d=>d*i);return wt(In(Xt(f[1],f[0]),Xt(f[2],f[0])),p)<0&&f.reverse(),{n:p,w:t*i,cut:s,v:f}}function Hs(n,e,t,i,s=!0){mo(n.faces.length);let r=1e9,a=-1e9;for(const l of n.faces)for(const c of l.v){const o=(wt(e,c)-t)*i;r=Math.min(r,o),a=Math.max(a,o)}return a<=pc*10?n:r>=-pc*10?null:mc(n,e,t,i,s)}function mc(n,e,t,i,s=!0){mo(n.faces.length);const r=n.faces.map(l=>n_(l,e,t,i)).filter(Boolean),a=i_(r,e,t,i,s);return!a||r.length<3?null:{faces:[...r.filter(l=>s_(l)>1e-9),a]}}const s_=n=>{let e=[0,0,0];for(let t=1;t+1<n.v.length;t++){const i=In(Xt(n.v[t],n.v[0]),Xt(n.v[t+1],n.v[0]));e=[e[0]+i[0],e[1]+i[1],e[2]+i[2]]}return dn(e)/2};function r_(n,e,t,i=0){const s=Vn(e);if(n.cells){const l=[],c=[];for(const o of n.cells){const f=Hs(o,s,t-i/2,1),p=Hs(o,s,t+i/2,-1);f&&l.push(f),p&&c.push(p)}return l.length&&c.length?[rs(l),rs(c)]:null}const r=mc(n,s,t-i/2,1),a=mc(n,s,t+i/2,-1);return r&&a?[r,a]:null}function Bi(n){let e=0;const t=[0,0,0];for(const i of n.faces)for(let s=1;s+1<i.v.length;s++){const r=i.v[0],a=i.v[s],l=i.v[s+1],c=wt(r,In(a,l))/6;e+=c;for(let o=0;o<3;o++)t[o]+=c*(r[o]+a[o]+l[o])/4}return{volume:e,center:e>1e-12?t.map(i=>i/e):[0,0,0]}}const gc=(n,e)=>n.cells?rs(n.cells.map(t=>gc(t,e))):{faces:n.faces.map(t=>({...t,w:t.w-wt(t.n,e),v:t.v.map(i=>[i[0]-e[0],i[1]-e[1],i[2]-e[2],i[3],i[4]])}))};function oa(n){const e=[];for(const t of n.faces)for(const i of t.v)e.some(s=>Math.abs(s[0]-i[0])+Math.abs(s[1]-i[1])+Math.abs(s[2]-i[2])<1e-5)||e.push([i[0],i[1],i[2]]);return e}const o_=n=>oa(n).reduce((e,t)=>[Math.max(e[0],Math.abs(t[0])),Math.max(e[1],Math.abs(t[1])),Math.max(e[2],Math.abs(t[2]))],[0,0,0]);function pf(n,e){let t=1e9,i=-1e9;for(const s of n.faces)for(const r of s.v){const a=wt(e,r);t=Math.min(t,a),i=Math.max(i,a)}return[t,i]}function Jr(n,e,t,i=1e9){if(t.cells){let l=null;for(const c of t.cells){const o=Jr(n,e,c,l?l.t:i);o&&(l=o)}return l}let s=1e-4,r=i,a=null;for(const l of t.faces){const c=wt(l.n,e),o=l.w-wt(l.n,n);if(Math.abs(c)<1e-9){if(o<0)return null;continue}const f=o/c;if(c<0?f>s&&(s=f,a=l):r=Math.min(r,f),s>r)return null}return a?{t:s,n:a.n,cut:a.cut}:null}const Wd=(n,e)=>e.cells?Math.min(...e.cells.map(t=>Wd(n,t))):Math.max(0,e.faces.reduce((t,i)=>Math.max(t,wt(i.n,n)-i.w),-1e9));function xc(n,e){if(n.cells){let r=null,a=1e18;for(const l of n.cells){const c=xc(l,e),o=(c[0]-e[0])**2+(c[1]-e[1])**2+(c[2]-e[2])**2;o<a&&(a=o,r=c)}return r}if(mo(n.faces.length),n.faces.every(r=>wt(r.n,e)-r.w<=0))return e;let t=null,i=1e18;const s=r=>{const a=(r[0]-e[0])**2+(r[1]-e[1])**2+(r[2]-e[2])**2;a<i&&(i=a,t=r)};for(const r of n.faces){const a=wt(r.n,e)-r.w;if(a<=0)continue;const l=[e[0]-r.n[0]*a,e[1]-r.n[1]*a,e[2]-r.n[2]*a];let c=!0;for(let o=0;o<r.v.length;o++){const f=r.v[o],p=r.v[(o+1)%r.v.length],d=[p[0]-f[0],p[1]-f[1],p[2]-f[2]],h=[l[0]-f[0],l[1]-f[1],l[2]-f[2]];if(wt(In(d,h),r.n)>=0)continue;c=!1;const u=Math.max(0,Math.min(1,wt(d,h)/(wt(d,d)||1)));s([f[0]+d[0]*u,f[1]+d[1]*u,f[2]+d[2]*u])}c&&s(l)}return t||e}function Xd(n,e,t=16){const i=a=>[n*Math.cos(a/t*Math.PI*2),n*Math.sin(a/t*Math.PI*2)],s=[...Array(t).keys()].map(i),r=[];for(let a=0;a<t;a++){const[l,c]=[s[a],s[(a+1)%t]],o=Vn([l[0]+c[0],0,l[1]+c[1]]),f=[[l[0],-e,l[1],0,0],[l[0],e,l[1],0,1],[c[0],e,c[1],1,1],[c[0],-e,c[1],1,0]];r.push({n:o,w:o[0]*l[0]+o[2]*l[1],cut:!1,v:f})}for(const a of[1,-1]){const l=s.map(([c,o])=>[c,a*e,o,0,0]);a>0&&l.reverse(),r.push({n:[0,a,0],w:e,cut:!1,v:l})}return{faces:r}}function Xo(n,e,t,i,s=null){const r=[];for(const c of n.faces)if(!s||s(c))for(let o=0;o<c.v.length;o++){const f=c.v[o],p=c.v[(o+1)%c.v.length],d=wt(e,f)-t,h=wt(e,p)-t;if(d<=0&&h>=0||d>=0&&h<=0){const u=Math.abs(d-h)<1e-9?0:d/(d-h);r.push([0,1,2].map(v=>f[v]+(p[v]-f[v])*u))}}if(!r.length)return null;let a=1e9,l=-1e9;for(const c of r){const o=wt(i,c);a=Math.min(a,o),l=Math.max(l,o)}return[a,l]}const a_=(n,e,t)=>ci(n).map(i=>l_(i,e,t)).filter(i=>i.length);function l_(n,e,t){mo(n.faces.length);const i=[];for(const l of n.faces)for(let c=0;c<l.v.length;c++){const o=l.v[c],f=l.v[(c+1)%l.v.length],p=wt(e,o)-t,d=wt(e,f)-t;if(p<=0==d<=0)continue;const h=p/(p-d),u=[0,1,2].map(v=>o[v]+(f[v]-o[v])*h);i.some(v=>dn(Xt(v,u))<1e-4)||i.push(u)}if(i.length<3)return[];const s=[0,1,2].map(l=>i.reduce((c,o)=>c+o[l],0)/i.length),r=Vn(Math.abs(e[1])<.9?In(e,[0,1,0]):In(e,[1,0,0])),a=In(e,r);return i.map(l=>{const c=Xt(l,s);return[Math.atan2(wt(c,a),wt(c,r)),l]}).sort((l,c)=>l[0]-c[0]).map(l=>l[1])}const Ti=(n,e)=>[n[3]*e[0]+n[0]*e[3]+n[1]*e[2]-n[2]*e[1],n[3]*e[1]-n[0]*e[2]+n[1]*e[3]+n[2]*e[0],n[3]*e[2]+n[0]*e[1]-n[1]*e[0]+n[2]*e[3],n[3]*e[3]-n[0]*e[0]-n[1]*e[1]-n[2]*e[2]];function Kt(n,e){const[t,i,s,r]=n,a=2*(i*e[2]-s*e[1]),l=2*(s*e[0]-t*e[2]),c=2*(t*e[1]-i*e[0]);return[e[0]+r*a+(i*c-s*l),e[1]+r*l+(s*a-t*c),e[2]+r*c+(t*l-i*a)]}function c_(n,e,t){const i=Kt(e,[1,0,0]),s=Kt(e,[0,1,0]),r=Kt(e,[0,0,1]),a=l=>Math.abs(i[l])*t[0]+Math.abs(s[l])*t[1]+Math.abs(r[l])*t[2];return{x0:n[0]-a(0),x1:n[0]+a(0),y0:n[1]-a(1),y1:n[1]+a(1),z0:n[2]-a(2),z1:n[2]+a(2)}}const u_=.01;async function f_({gravity:n=9.8}={}){const e=await qr(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url),t=e.default||e;await t.init();const i=new t.World({x:0,y:-n,z:0});i.integrationParameters.numSolverIterations=6;const s=new Map,r=new Map,a=new Map,l=new t.EventQueue(!0),c={x:0,y:0,z:0,w:1},o=u=>({x:u[0],y:u[1],z:u[2]}),f=u=>({x:u[0],y:u[1],z:u[2],w:u[3]});let p=0,d=null;{const u=performance.now();i.step(),p=performance.now()-u}const h={kind:"rapier",warmMs:p,addStatic(u){const v=i.createCollider(t.ColliderDesc.cuboid((u.x1-u.x0)/2,(u.y1-u.y0)/2,(u.z1-u.z0)/2).setTranslation((u.x0+u.x1)/2,(u.y0+u.y1)/2,(u.z0+u.z1)/2).setFriction(.8));v.box=u,s.set(u.id,v)},setStatic(u,v){const g=s.get(u);g&&g.setEnabled(!!v)},removeStatic(u){const v=s.get(u);v&&(i.removeCollider(v,!0),s.delete(u))},addPart(u,{fixed:v=!1,kinematic:g=!1}={}){const m=(g?t.RigidBodyDesc.kinematicPositionBased():t.RigidBodyDesc.dynamic()).setTranslation(...u.p).setCanSleep(!0).setCcdEnabled(u.mass<4||!!u.poly||Math.min(...u.h)<.03);u.q&&m.setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}),m.setLinearDamping(.05).setAngularDamping(.25);const w=i.createRigidBody(m),P=8*u.h[0]*u.h[1]*u.h[2],_=u.poly?oa(u.poly):null;if(u.poly&&u.poly.cells){const E=Bi(u.poly).volume,L=[];for(const I of u.poly.cells){const z=t.ColliderDesc.convexHull(new Float32Array(oa(I).flat()));z&&L.push(i.createCollider(z.setMass(u.mass*Bi(I).volume/E).setFriction(.7).setRestitution(.1),w))}return g||w.sleep(),r.set(u.id,{body:w,col:L[0],cols:L,h:u.h,mass:u.mass,fixed:v,held:!1,pts:_,poly:u.poly}),u.id}const b=_&&t.ColliderDesc.convexHull(new Float32Array(_.flat())),T=b||(u.shape==="cyl"?t.ColliderDesc.cylinder(u.h[1],u.h[0]):t.ColliderDesc.cuboid(...u.h));b?T.setMass(u.mass):T.setDensity(u.mass/P),T.setFriction(.7).setRestitution(.1),u.kind==="plate"&&T.setContactSkin&&T.setContactSkin(u_);const y=i.createCollider(T,w);return g||w.sleep(),r.set(u.id,{body:w,col:y,cols:[y],h:u.h,mass:u.mass,fixed:v,held:!1,pts:_,poly:u.poly||null}),u.id},joint(u,v,g,m,w=!0){const P=r.get(v),_=g==="world"?null:r.get(g);if(!P)return;if(!_){a.set(u,{world:!0,a:v}),P.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0);return}const b=P.body.translation(),T=_.body.translation(),y=P.body.rotation(),E=_.body.rotation(),L=Kt([-y.x,-y.y,-y.z,y.w],[m[0]-b.x,m[1]-b.y,m[2]-b.z]),I=Kt([-E.x,-E.y,-E.z,E.w],[m[0]-T.x,m[1]-T.y,m[2]-T.z]),z=Ti([-E.x,-E.y,-E.z,E.w],[y.x,y.y,y.z,y.w]),D=t.JointData.fixed({x:L[0],y:L[1],z:L[2]},{x:0,y:0,z:0,w:1},{x:I[0],y:I[1],z:I[2]},{x:z[0],y:z[1],z:z[2],w:z[3]}),W=i.createImpulseJoint(D,P.body,_.body,!0);w||W.setContactsEnabled(!1),a.set(u,{j:W,a:v,b:g})},unjoint(u){const v=a.get(u);if(v){if(a.delete(u),v.world){const g=r.get(v.a);g&&![...a.values()].some(m=>m.world&&m.a===v.a)&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp());return}i.removeImpulseJoint(v.j,!0);for(const g of[v.a,v.b]){const m=r.get(g);m&&m.body.wakeUp()}}},release(u){const v=r.get(u);v&&(v.fixed=!1,v.body.bodyType()!==t.RigidBodyType.Dynamic&&!v.held&&v.body.setBodyType(t.RigidBodyType.Dynamic,!0),v.body.wakeUp())},setKinematic(u,v,g=!1){const m=r.get(u);if(m){m.held=!!v,m.body.setBodyType(v?t.RigidBodyType.KinematicPositionBased:t.RigidBodyType.Dynamic,!0);for(const w of m.cols)w.setSensor(!!v&&g);v||m.body.wakeUp()}},moveKinematic(u,v,g){const m=r.get(u);m&&(m.body.setNextKinematicTranslation({x:v[0],y:v[1],z:v[2]}),g&&m.body.setNextKinematicRotation({x:g[0],y:g[1],z:g[2],w:g[3]}))},setPose(u,v,g,m=!0){const w=r.get(u);w&&(w.body.setTranslation({x:v[0],y:v[1],z:v[2]},!1),g&&w.body.setRotation({x:g[0],y:g[1],z:g[2],w:g[3]},!1),w.body.setLinvel({x:0,y:0,z:0},!1),w.body.setAngvel({x:0,y:0,z:0},!1),m&&w.body.bodyType()===t.RigidBodyType.Dynamic&&w.body.sleep())},impulse(u,v){const g=r.get(u);!g||g.body.bodyType()!==t.RigidBodyType.Dynamic||g.body.applyImpulse({x:v[0],y:v[1],z:v[2]},!0)},impulseAt(u,v,g){const m=r.get(u);!m||m.body.bodyType()!==t.RigidBodyType.Dynamic||m.body.applyImpulseAtPoint({x:v[0],y:v[1],z:v[2]},{x:g[0],y:g[1],z:g[2]},!0)},velocity(u,v){const g=r.get(u);g&&(g.body.setLinvel({x:v[0],y:v[1],z:v[2]},!0),g.body.wakeUp())},remove(u){const v=r.get(u);if(v){for(const[g,m]of a)(m.a===u||m.b===u)&&h.unjoint(g);i.removeRigidBody(v.body),r.delete(u)}},has:u=>r.has(u),wakeAll(){for(const u of r.values())u.body.bodyType()===t.RigidBodyType.Dynamic&&u.body.wakeUp()},setPlayer(u){const m=Math.max(.02,(u.h-.22)/2-.27),w={x:u.x,y:u.y+.22+m+.27,z:u.z};if(!d){d={body:i.createRigidBody(t.RigidBodyDesc.kinematicPositionBased().setTranslation(w.x,w.y,w.z))},d.col=i.createCollider(t.ColliderDesc.capsule(m,.27).setFriction(.2).setCollisionGroups(196607),d.body),d.hh=m;return}Math.abs(d.hh-m)>.001&&(d.col.setHalfHeight(m),d.hh=m);const P=d.body.translation();Math.hypot(P.x-w.x,P.y-w.y,P.z-w.z)>.4?d.body.setTranslation(w,!0):d.body.setNextKinematicTranslation(w)},step(u){i.timestep=Math.min(1/30,u);const v=performance.now();return i.step(l),p=performance.now()-v,p},pose(u){const v=r.get(u);if(!v)return null;const g=v.body.translation(),m=v.body.rotation();return{p:[g.x,g.y,g.z],q:[m.x,m.y,m.z,m.w],sleep:v.body.isSleeping(),v:(()=>{const w=v.body.linvel();return[w.x,w.y,w.z]})()}},aabb(u){const v=r.get(u),g=v&&h.pose(u);if(!g)return null;if(!v.pts)return c_(g.p,g.q,v.h);const m={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const w of v.pts){const P=Kt(g.q,w),_=g.p[0]+P[0],b=g.p[1]+P[1],T=g.p[2]+P[2];_<m.x0&&(m.x0=_),_>m.x1&&(m.x1=_),b<m.y0&&(m.y0=b),b>m.y1&&(m.y1=b),T<m.z0&&(m.z0=T),T>m.z1&&(m.z1=T)}return m},poly:u=>(r.get(u)||{}).poly||null,restsOnStatic(u){const v=r.get(u);if(!v)return!1;let g=!1,m=!1;const w=v.body.translation().y;for(const P of v.cols)i.contactPairsWith(P,_=>{const b=_.parent();!b||!b.isDynamic()?(!d||b!==d.body)&&(g=g||!b):b.translation().y<w-.01&&(m=!0)});return g&&!m},anchor(u,v){const g=r.get(u);if(!g||g.held)return;const m=g.body.bodyType(),w=m===t.RigidBodyType.Dynamic;v&&w?g.body.setBodyType(t.RigidBodyType.KinematicPositionBased,!0):!v&&!w&&(g.body.setBodyType(t.RigidBodyType.Dynamic,!0),g.body.wakeUp())},carry(u,v){const g=r.get(u);if(g)for(const m of g.cols)m.setCollisionGroups(v?131069:4294967295)},pointsAt(u,v,g){const m=r.get(u);return m?(m.pts||m.box||(m.box=[-1,1].flatMap(P=>[-1,1].flatMap(_=>[-1,1].map(b=>[P*m.h[0],_*m.h[1],b*m.h[2]]))))).map(P=>{const _=Kt(g,P);return[v[0]+_[0],v[1]+_[1],v[2]+_[2]]}):[]},overlaps(u,v,g,m){const w=r.get(u),P=[];if(!w)return P;const _=h.pointsAt(u,v,g),b=[0,1,2].map(y=>Math.min(..._.map(E=>E[y]))),T=[0,1,2].map(y=>Math.max(..._.map(E=>E[y])));for(const[y,E]of s){const L=E.box;if(!(!L||T[0]<L.x0||b[0]>L.x1||T[1]<L.y0||b[1]>L.y1||T[2]<L.z0||b[2]>L.z1||!E.isEnabled()||!m(y)))for(const I of w.cols){const z=I.shape.contactShape(o(v),f(g),E.shape,E.translation(),c,0);z&&z.distance<0&&P.push({id:y,depth:-z.distance,n:[-z.normal1.x,-z.normal1.y,-z.normal1.z]})}}return P},bodyOverlaps(u,v,g,m){const w=r.get(u),P=[];if(!w)return P;const _=h.pointsAt(u,v,g),b=[0,1,2].map(y=>Math.min(..._.map(E=>E[y]))),T=[0,1,2].map(y=>Math.max(..._.map(E=>E[y])));for(const[y,E]of r){if(y===u||!m(y))continue;const L=h.aabb(y);if(!(!L||T[0]<L.x0||b[0]>L.x1||T[1]<L.y0||b[1]>L.y1||T[2]<L.z0||b[2]>L.z1))for(const I of E.cols){const z=w.cols.map(D=>[D,D.translationWrtParent?D.translationWrtParent():null]);for(const[D,W]of z){const U=W?Kt(g,[W.x,W.y,W.z]).map((ie,ee)=>ie+v[ee]):v,K=D.shape.contactShape(o(U),f(g),I.shape,I.translation(),I.rotation(),0);K&&K.distance<0&&P.push({id:y,depth:-K.distance,n:[-K.normal1.x,-K.normal1.y,-K.normal1.z]})}}}return P},thaw(u){const v=s.get(u);if(v){for(const g of v.all||[v])i.removeCollider(g,!0);s.delete(u)}},freeze(u){const v=r.get(u);if(!v)return;const g=h.pose(u);i.removeRigidBody(v.body),r.delete(u),h.addFrozen({id:u,poly:v.poly,pts:v.pts,p:g.p,q:g.q})},addFrozen(u){const v=(u.poly?ci(u.poly).map(oa):[u.pts]).map(g=>t.ColliderDesc.convexHull(new Float32Array(g.flat()))).filter(Boolean).map(g=>i.createCollider(g.setTranslation(...u.p).setRotation({x:u.q[0],y:u.q[1],z:u.q[2],w:u.q[3]}).setFriction(.8)));v.length&&(v[0].all=v,s.set(u.id,v[0]))},half:u=>(r.get(u)||{}).h,mass:u=>(r.get(u)||{}).mass,bodies:()=>[...r.keys()],stats(){let u=0,v=0,g=0;for(const m of r.values())m.body.bodyType()===t.RigidBodyType.Dynamic&&g++,m.body.isSleeping()?v++:u++;return{awake:u,asleep:v,total:r.size,dynamic:g,stepMs:p}},dispose(){i.free()}};return h}function d_({bounds:n,bind:e=!0}){e&&Gd({PH:{g:14,gBody:9.8,squeeze:3},playerR:.3,boundsAt:()=>n,placeAt:()=>!0,roomHeight:()=>n.h,spawn:{x:0,z:0,yaw:0,pitch:0},speed:3.2});const t={boxes:[]},i=new Set,s=new Map,r=new Map;let a=0,l=null;const c=()=>({boxes:t.boxes.filter(f=>!i.has(f.id)),circles:[]}),o={kind:"box",warmMs:0,addStatic(f){t.boxes.push(f)},setStatic(f,p){p?i.delete(f):i.add(f)},addPart(f,{fixed:p=!1,kinematic:d=!1}={}){return s.set(f.id,{id:f.id,x:f.p[0],y:f.p[1],z:f.p[2],hx:f.h[0],hy:f.h[1],hz:f.h[2],vx:0,vy:0,vz:0,rest:!0,fixed:p||d,held:!1,mass:f.mass,h:f.h,q:f.q||[0,0,0,1]}),f.id},joint(f,p,d){r.set(f,{a:p,b:d});const h=s.get(p);h&&(h.fixed=!0);const u=d!=="world"&&s.get(d);u&&(u.fixed=!0)},unjoint(f){r.delete(f)},release(f){const p=s.get(f);p&&!p.held&&(p.fixed=!1,p.rest=!1)},setKinematic(f,p){const d=s.get(f);d&&(d.held=!!p,d.fixed=!!p,p||(d.rest=!1))},moveKinematic(f,p,d){const h=s.get(f);h&&(h.x=p[0],h.y=p[1],h.z=p[2],d&&(h.q=d))},setPose(f,p,d){const h=s.get(f);h&&(h.x=p[0],h.y=p[1],h.z=p[2],d&&(h.q=d),h.vx=h.vy=h.vz=0,h.rest=!0)},impulse(f,p){const d=s.get(f);if(!d||d.fixed)return;const h=d.mass||1;d.vx+=p[0]/h,d.vy+=p[1]/h,d.vz+=p[2]/h,d.rest=!1},impulseAt(f,p){o.impulse(f,p)},velocity(f,p){const d=s.get(f);d&&(d.vx=p[0],d.vy=p[1],d.vz=p[2],d.rest=!1)},remove(f){s.delete(f);for(const[p,d]of r)(d.a===f||d.b===f)&&r.delete(p)},has:f=>s.has(f),poly:()=>null,restsOnStatic:()=>!1,freeze(){},addFrozen(){},thaw(){},carry(){},anchor(){},pointsAt(f,p){const d=s.get(f);return d?[-1,1].flatMap(h=>[-1,1].flatMap(u=>[-1,1].map(v=>[p[0]+h*d.hx,p[1]+u*d.hy,p[2]+v*d.hz]))):[]},bodyOverlaps(){return[]},overlaps(f,p,d,h){const u=s.get(f),v=[];if(!u)return v;for(const g of t.boxes){if(i.has(g.id)||!h(g.id))continue;const m=[[p[0]+u.hx-g.x0,[-1,0,0]],[g.x1-p[0]+u.hx,[1,0,0]],[p[1]+u.hy-g.y0,[0,-1,0]],[g.y1-p[1]+u.hy,[0,1,0]],[p[2]+u.hz-g.z0,[0,0,-1]],[g.z1-p[2]+u.hz,[0,0,1]]].sort((w,P)=>w[0]-P[0])[0];m[0]>0&&v.push({id:g.id,depth:m[0],n:m[1]})}return v},wakeAll(){for(const f of s.values())f.fixed||(f.rest=!1)},setPlayer(f){l={x0:f.x-.27,x1:f.x+.27,z0:f.z-.27,z1:f.z+.27,y0:f.y+.22,y1:f.y+f.h}},step(f){const p=performance.now(),d=c(),h=[...s.values()],u=h.map(tf),v=l?[l]:[];for(let g=0;g<h.length;g++){const m=h[g];m.fixed||m.rest||(xv(m,d,Math.min(1/30,f),u.filter((w,P)=>P!==g).concat(v)),u[g]=tf(m))}return a=performance.now()-p,a},pose(f){const p=s.get(f);return p?{p:[p.x,p.y,p.z],q:p.q,sleep:p.rest||p.fixed,v:[p.vx,p.vy,p.vz]}:null},aabb(f){const p=s.get(f);return p?{x0:p.x-p.hx,x1:p.x+p.hx,y0:p.y-p.hy,y1:p.y+p.hy,z0:p.z-p.hz,z1:p.z+p.hz}:null},half:f=>(s.get(f)||{}).h,mass:f=>(s.get(f)||{}).mass,bodies:()=>[...s.keys()],stats(){let f=0,p=0,d=0;for(const h of s.values())h.fixed||d++,h.rest||h.fixed?p++:f++;return{awake:f,asleep:p,total:s.size,dynamic:d,stepMs:a}},dispose(){}};return o}async function h_(n,e={}){return n==="box"?d_(e):f_(e)}function p_({panels:n=Vv,cyc:e=()=>0}={}){const t=new Map(n.map(l=>[l.id,l])),i=new Map,s=()=>({fx:["bolt","bolt","bolt","bolt"],cut:[0,0,0,0],plate:"on",weld:0,seamCyc:-1,dirty:!1}),r=l=>t.has(l)?(i.has(l)||i.set(l,s()),i.get(l)):null,a=l=>l.cut.every(c=>c>=1);return{has:l=>t.has(l),cut(l,c,o){const f=r(l);return!f||f.plate!=="on"||c<0||c>3||f.cut[c]>=1?null:(f.cut[c]=Math.min(1,f.cut[c]+o/fn.boltCut),f.cut[c])},loose:l=>{const c=r(l);return!!c&&c.plate==="on"&&a(c)},take(l){const c=r(l);return!c||c.plate!=="on"||!a(c)?!1:(c.plate="off",c.weld=0,c.dirty=!0,!0)},seatable(l,c){const o=r(l),f=t.get(l);if(!o||o.plate!=="off"||!c)return!1;const p=Wc[f.face],d=[c[0]-f.x,c[1]-f.y,c[2]-f.z],h=d[0]*p[0]+d[1]*p[1]+d[2]*p[2];return Math.hypot(d[0]-h*p[0],d[1]-h*p[1],d[2]-h*p[2])<fn.seat&&h>-.05&&h<fn.seatOut},blocked(l,c=[]){const o=t.get(l);if(!o)return"";const f=Ra(o),p=(c||[]).find(d=>d.x1>f.x0&&d.x0<f.x1&&d.y1>f.y0&&d.y0<f.y1&&d.z1>f.z0&&d.z0<f.z1);return p?p.id||"plot":""},seat(l,c,o=[]){const f=r(l);return!f||!this.seatable(l,c)||this.blocked(l,o)?!1:(f.plate="seat",f.weld=0,!0)},unseat(l){const c=r(l);return!c||c.plate!=="seat"?!1:(c.plate="off",c.weld=0,!0)},weld(l,c){const o=r(l);return!o||o.plate!=="seat"?null:(o.weld=Math.min(1,o.weld+c/fn.weld),o.weld>=1&&(o.plate="on",o.fx=["weld","weld","weld","weld"],o.cut=[0,0,0,0],o.seamCyc=e(),o.dirty=!0),o.weld)},view(l){const c=r(l);if(!c)return null;const o=c.fx[0]==="weld"?c.seamCyc===e()?1:2:0;return{bolts:c.cut.map(f=>f>=1?1:0),fx:c.fx.slice(),plate:c.plate==="off"?"off":"on",seated:c.plate==="seat",weld:+c.weld.toFixed(2),seam:o}},open:l=>{const c=r(l);return!!c&&c.plate==="off"},load(l){for(const[c,o,f]of l||[]){const p=r(c);!p||p.dirty||(o==="off"?(p.plate="off",p.cut=[1,1,1,1]):(p.plate="on",p.cut=[0,0,0,0],f>=0&&(p.fx=["weld","weld","weld","weld"],p.seamCyc=f)))}},shared(){const l=[];for(const[c,o]of i)o.dirty&&(l.push([c,o.plate==="off"?"off":"on"]),o.dirty=!1);return l},state:()=>[...i].map(([l,c])=>({id:l,...c}))}}const mf=.08,ys=.75,qd=n=>[-n[0],-n[1],-n[2],n[3]];function m_(n,e,t,i,s,r){const a=qd(i),l=Kt(a,[n-t[0],-t[1],e-t[2]]),c=Kt(a,[0,1,0]);let o=-1e9,f=1e9;const p=(d,h)=>{const u=d[0]*c[0]+d[1]*c[1]+d[2]*c[2],v=d[0]*l[0]+d[1]*l[1]+d[2]*l[2]-h;if(Math.abs(u)<1e-9)return v<=1e-9;const g=-v/u;return u>0?f=Math.min(f,g):o=Math.max(o,g),o<=f};if(r){for(const d of r)if(!p(d.n,d.w))return null}else for(let d=0;d<3;d++){const h=[0,0,0];if(h[d]=1,!p(h,s[d])||(h[d]=-1,!p(h,s[d])))return null}return f-o>1e-4?[o,f]:null}const g_=n=>{for(const e of[[1,0,0],[0,1,0],[0,0,1]]){const t=Kt(n,e);if(Math.max(Math.abs(t[0]),Math.abs(t[1]),Math.abs(t[2]))<.9995)return!1}return!0};function vc(n,e,t,i,s,r,a=null){if(a&&a.cells){const g=[];for(const m of a.cells)g.push(...vc(n,e,t,i,s,r,m.faces));return g}if(i.x0>s+ys||i.x1<s-ys||i.z0>r+ys||i.z1<r-ys)return[];if(!a&&g_(e.q))return[{...i,id:n}];const l=[],c=Math.max(i.x0,s-ys),o=Math.min(i.x1,s+ys),f=Math.max(i.z0,r-ys),p=Math.min(i.z1,r+ys),d=Math.max(1,Math.ceil((o-c)/mf)),h=Math.max(1,Math.ceil((p-f)/mf)),u=(o-c)/d,v=(p-f)/h;for(let g=0;g<d;g++)for(let m=0;m<h;m++){const w=m_(c+(g+.5)*u,f+(m+.5)*v,e.p,e.q,t,a);if(!w)continue;const P=l[l.length-1];if(P&&P.i===g&&P.k===m-1&&Math.abs(P.y0-w[0])<.004&&Math.abs(P.y1-w[1])<.004){P.z1=f+(m+1)*v,P.k=m;continue}l.push({x0:c+g*u,x1:c+(g+1)*u,z0:f+m*v,z1:f+(m+1)*v,y0:w[0],y1:w[1],id:n,i:g,k:m})}return l}function _c(n,e,t,i=null){const s=Kt(qd(e.q),[n[0]-e.p[0],n[1]-e.p[1],n[2]-e.p[2]]);if(i&&i.cells)return Math.min(...i.cells.map(r=>_c(n,e,t,r.faces)));if(i){let r=-1e9;for(const a of i)r=Math.max(r,a.n[0]*s[0]+a.n[1]*s[1]+a.n[2]*s[2]-a.w);return Math.max(0,r)}return Math.hypot(...[0,1,2].map(r=>Math.max(0,Math.abs(s[r])-t[r])))}const x_={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1]},zs={slop:.004,deep:.05,small:.12,give:.004},gf=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function v_({S:n,C:e,phys:t,mut:i,ev:s}){const[r,a,l]=e.size,c=.4;let o=new Map(e.statics.map(D=>[D.id,D]));const f=()=>{o=new Map(e.statics.map(D=>[D.id,D]))},p=D=>D.kind==="wall"?x_[D.side]:D.kind==="floor"?[0,1,0]:D.kind==="ceil"?[0,-1,0]:null,d=D=>D.side==="W"?0:D.side==="E"?-r:D.side==="S"?0:D.side==="N"?-l:D.kind==="floor"?0:-a,h=D=>D&&D.kind!=="note"&&!(D.kind==="glass"&&(n.windows.get(D.id)||{}).broken)&&!(D.kind==="door"&&(n.doors.get(D.door)||{}).open>.5),u=(D,W,U,K,ie,ee)=>D==="W"?[-ee,0,K,ie,W,U]:D==="E"?[r,r+ee,K,ie,W,U]:D==="S"?[W,U,K,ie,-ee,0]:[W,U,K,ie,l,l+ee],v=(D,W)=>D[0]>=W[0]&&D[0]<=W[1]&&D[1]>=W[2]&&D[1]<=W[3]&&D[2]>=W[4]&&D[2]<=W[5],g=D=>D[0]>=0&&D[0]<=r&&D[1]>=0&&D[1]<=a&&D[2]>=0&&D[2]<=l;function m(D,W=!1){if(g(D))return!0;for(const U of e.voids||[])if(D[0]>U.x0-.02&&D[0]<U.x1+.02&&D[1]>U.y0-.02&&D[1]<U.y1+.02&&D[2]>U.z0-.02&&D[2]<U.z1+.02)return!0;for(const U of e.openNiches||[])if(D[0]>U.x0-.02&&D[0]<U.x1+.02&&D[1]>U.y0-.02&&D[1]<U.y1+.02&&D[2]>U.z0-.02&&D[2]<U.z1+.02)return!0;for(const U of e.portals){const K=n.doors.get(U.id);if(!(W&&K&&K.open<=.5&&!K.cut)&&v(D,u(U.side,U.a0,U.a1,U.y0-.05,U.y1+.3,c+1.6)))return!0}for(const U of n.windows.values())if(U.broken&&v(D,u(U.side,U.a0,U.a1,U.y0,U.y1,9)))return!0;for(const U of e.hatches)if((n.hatchOpen.get(U.id)||0)>0&&D[0]>U.x0&&D[0]<U.x1&&D[2]>U.z0&&D[2]<U.z1&&D[1]<.05)return!0;return!1}function w(D,W=h,U=null,K=null){const ie=[0,0,0];for(let ee=0;ee<8;ee++){let Ee=null,le=zs.slop;for(const _e of D){const pe=[_e.p[0]+ie[0],_e.p[1]+ie[1],_e.p[2]+ie[2]];for(const ke of t.overlaps(_e.id,pe,_e.q,Fe=>W(o.get(Fe)))){const Fe=o.get(ke.id),te=p(Fe);let ze=ke.n,Ue=ke.depth;if(te&&(Ue>zs.small||gf(ze,te)<-.2)){ze=te,Ue=0;const Xe=d(Fe);for(const Ve of t.pointsAt(_e.id,pe,_e.q))Ue=Math.max(Ue,Xe-gf(te,Ve))}Ue>le&&(le=Ue,Ee=ze)}if(U&&t.bodyOverlaps)for(const ke of t.bodyOverlaps(_e.id,pe,_e.q,U)){const Fe=ke.depth-(K&&K.get(ke.id)||0)-zs.give;Fe>le&&(le=Fe,Ee=ke.n)}}if(!Ee)break;for(let _e=0;_e<3;_e++)ie[_e]+=Ee[_e]*(le+.001)}return ie}function P(D,W,U=null){let K=0;for(const ie of D){for(const ee of t.overlaps(ie.id,ie.p,ie.q,Ee=>h(o.get(Ee))))K=Math.max(K,ee.depth);if(W&&t.bodyOverlaps)for(const ee of t.bodyOverlaps(ie.id,ie.p,ie.q,W))K=Math.max(K,ee.depth-(U&&U.get(ee.id)||0)-zs.give)}return K}function _(D,W){const U=D[0];if(m(U.p,W))return[0,0,0];const K={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};for(const ee of D)for(const Ee of t.pointsAt(ee.id,ee.p,ee.q))for(let le=0;le<3;le++)K.lo[le]=Math.min(K.lo[le],Ee[le]),K.hi[le]=Math.max(K.hi[le],Ee[le]);const ie=[r,a,l];return[0,1,2].map(ee=>K.hi[ee]-K.lo[ee]>=ie[ee]?ie[ee]/2-(K.lo[ee]+K.hi[ee])/2:K.lo[ee]<.003?.003-K.lo[ee]:K.hi[ee]>ie[ee]-.003?ie[ee]-.003-K.hi[ee]:0)}const b=D=>D.filter(W=>t.has(W)).map(W=>{const U=t.pose(W);return{id:W,p:U.p,q:U.q}}),T=(D,W)=>D.map(U=>({...U,p:U.p.map((K,ie)=>K+W[ie])})),y=(D,W)=>D.map((U,K)=>U+W[K]);let E={id:null,cur:new Map};function L(D,W){if(i.has("noeject"))return W;const U=b(D),K=U[0],ie=T(U,[0,1,2].map(Xe=>W[Xe]-K.p[Xe]));let ee=null;if(!i.has("ghostplate")&&t.bodyOverlaps){const Xe=Je=>!D.includes(Je),Ve=new Map;for(const Je of U)for(const lt of t.bodyOverlaps(Je.id,Je.p,Je.q,Xe))Ve.set(lt.id,Math.max(Ve.get(lt.id)||0,lt.depth));if(E.id!==K.id)E={id:K.id,cur:new Map(Ve),stuck:new Map};else for(const[Je,lt]of E.cur)E.cur.set(Je,Math.min(lt,Ve.get(Je)||0));for(const[Je,lt]of E.stuck)lt<=1?E.stuck.delete(Je):E.stuck.set(Je,lt-1);for(const[Je,lt]of Ve)lt-(E.cur.get(Je)||0)>zs.give&&E.stuck.set(Je,30);E.stuck.size&&(ee=Je=>E.stuck.has(Je))}const Ee=E.cur;let le=_(ie,!0);le=y(le,w(T(ie,le),h,ee,Ee));const _e=[0,1,2].map(Xe=>W[Xe]+le[Xe]),pe=P(T(ie,le),ee,Ee),ke=P(U,ee,Ee),Fe=Math.max(zs.slop*2,ke+1e-4);if(pe<=Fe)return _e;let te=0,ze=1;const Ue=[0,1,2].map(Xe=>_e[Xe]-K.p[Xe]);for(let Xe=0;Xe<6;Xe++){const Ve=(te+ze)/2;P(T(U,Ue.map(Je=>Je*Ve)),ee,Ee)<=Fe?te=Ve:ze=Ve}return[0,1,2].map(Xe=>K.p[Xe]+Ue[Xe]*te)}function I(D,W){if(i.has("noeject"))return 0;const U=b(D);if(!U.length)return 0;const K=_(U,!1),ie=Math.hypot(...K)>0,ee=y(K,w(T(U,K))),Ee=Math.hypot(...ee);if(Ee<.002)return 0;for(const le of U)t.setPose(le.id,y(le.p,ee),le.q,!1);return(ie||Ee>zs.deep)&&s("returned",{id:U[0].id,why:W,d:+Ee.toFixed(3)}),Ee}function z(D){const W=t.pose(D);if(!W)return 0;if(!m(W.p))return 9;const U=t.aabb(D);if(U.x0>0&&U.y0>-.01&&U.z0>0&&U.x1<r&&U.y1<a&&U.z1<l)return 0;let K=0;for(const ie of t.overlaps(D,W.p,W.q,ee=>{const Ee=o.get(ee);return!!Ee&&!!p(Ee)}))K=Math.max(K,ie.depth);return K}return{hold:L,eject:I,depth:z,allowed:m,refresh:f}}const ii={cell:.5,gap:.01,t:.012,inset:.07,depth:.28,hull:.1,bolt:.075,mass:9},Pr={W:[1,0,0],E:[-1,0,0],S:[0,0,1],N:[0,0,-1],F:[0,1,0],C:[0,-1,0]},xf={W:"+x",E:"-x",S:"+z",N:"-z",F:"+y",C:"-y"},__=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function y_(n){const[e,t,i]=n.size,s=ii.cell,r=[],a=new Set([...n.outer||[],...n.windows.map(l=>l.side)]);for(const l of["W","E","S","N","F","C"]){const c="WESN".includes(l),o=l==="W"||l==="E"?i:e,f=c?t:i,p=Math.floor(o/s+1e-6),d=Math.floor(f/s+1e-6),h=new Uint8Array(p*d),u=(g,m,w,P)=>{for(let _=Math.max(0,Math.floor(g/s+.001));_<Math.min(p,Math.ceil(m/s-.001));_++)for(let b=Math.max(0,Math.floor(w/s+.001));b<Math.min(d,Math.ceil(P/s-.001));b++)h[_*d+b]=1},v=g=>l==="W"||l==="E"?[g.z0,g.z1,g.y0,g.y1]:c?[g.x0,g.x1,g.y0,g.y1]:[g.x0,g.x1,g.z0,g.z1];if(c)for(const g of n.holes)g.side===l&&u(g.a0-.13,g.a1+.13,Math.max(0,g.y0-.13),g.y1+.13);for(const g of n.statics){if(["floor","ceil","wall","stub","door","glass","note"].includes(g.kind))continue;({W:g.x0<.12,E:g.x1>e-.12,S:g.z0<.12,N:g.z1>i-.12,F:g.y0<.12,C:g.y1>t-.12})[l]&&u(...v(g))}for(const g of n.parts)if(["monitor","side"].includes(g.kind)){const m={x0:g.p[0]-g.h[0],x1:g.p[0]+g.h[0],y0:g.p[1]-g.h[1],y1:g.p[1]+g.h[1],z0:g.p[2]-g.h[2],z1:g.p[2]+g.h[2]};({W:m.x0<.12,E:m.x1>e-.12,S:m.z0<.12,N:m.z1>i-.12,F:m.y0<.12,C:m.y1>t-.12})[l]&&u(...v(m))}for(const g of n.panels)if(g.face===xf[l]){const m=l==="W"||l==="E"?[g.z,g.y]:c?[g.x,g.y]:[g.x,g.z];u(m[0]-.24,m[0]+.24,m[1]-.24,m[1]+.24)}if(l==="F")for(const g of n.hatches)u(g.x0-.05,g.x1+.05,g.z0-.05,g.z1+.05);if(l==="C")for(const g of n.fixtures)u(g.x-g.w/2-.05,g.x+g.w/2+.05,g.z-g.l/2-.05,g.z+g.l/2+.05);for(const[g,m]of[[2,2],[2,1],[1,2],[1,1]])for(let w=0;w+g<=p;w++)for(let P=0;P+m<=d;P++){let _=!0;for(let D=0;D<g&&_;D++)for(let W=0;W<m;W++)if(h[(w+D)*d+P+W]){_=!1;break}if(!_||g===2&&w%2||m===2&&P%2)continue;for(let D=0;D<g;D++)for(let W=0;W<m;W++)h[(w+D)*d+P+W]=1;const b=w*s,T=(w+g)*s,y=P*s,E=(P+m)*s,L=(b+T)/2,I=(y+E)/2,z={id:`t${l.toLowerCase()}${w}_${P}`,tile:!0,room:n.id,side:l,face:xf[l],u0:b,u1:T,v0:y,v1:E,depth:l==="C"?.2:ii.depth,outer:c&&a.has(l)};if([z.x,z.y,z.z]={W:[0,I,L],E:[e,I,L],S:[L,I,0],N:[L,I,i],F:[L,0,I],C:[L,t,I]}[l],r.push(z),z.outer){const D=Pr[l],W={...z,id:z.id+".hull",hull:!0,tileOf:z.id,depth:ii.hull,u0:b+.04,u1:T-.04,v0:y+.04,v1:E-.04};W.x-=D[0]*z.depth,W.z-=D[2]*z.depth,r.push(W)}}}return r}const gr=n=>Pr[n.side];function Gs(n,e,t,i=0){const s=Pr[n.side],r=[n.x,n.y,n.z],a={},[l,c]=n.side==="W"||n.side==="E"?["z","y"]:"SN".includes(n.side)?["x","y"]:["x","z"];return["x","y","z"].forEach((o,f)=>{if(s[f]){const p=r[f]+s[f]*e,d=r[f]+s[f]*t;a[o+"0"]=Math.min(p,d),a[o+"1"]=Math.max(p,d)}}),a[l+"0"]=n.u0+i,a[l+"1"]=n.u1-i,a[c+"0"]=n.v0+i,a[c+"1"]=n.v1-i,a}const ba=n=>n.hull?Gs(n,-.14,.001):Gs(n,-n.depth,0,.03);function aa(n,e){const t=Pr[n.side],i=[[0,0],[1,0],[1,1],[0,1]][e],s=ii.inset,r=i[0]?n.u1-s:n.u0+s,a=i[1]?n.v1-s:n.v0+s,l=n.hull?.012:.02;return{W:[n.x,a,r],E:[n.x,a,r],S:[r,a,n.z],N:[r,a,n.z],F:[r,n.y,a],C:[r,n.y,a]}[n.side].map((o,f)=>o+t[f]*l)}const la=n=>{const e=Pr[n.side],t=(n.u1-n.u0)/2-ii.gap,i=(n.v1-n.v0)/2-ii.gap;return e[1]?[t,ii.t,i]:e[0]?[ii.t,i,t]:[t,i,ii.t]};function b_(n,e=!1){if(n.hull)return[];const t=__(n.id+n.room),i=Pr[n.side],s=n.u1-n.u0-.1,r=n.v1-n.v0-.1,a=(n.u0+n.u1)/2,l=(n.v0+n.v1)/2,c=[],o=!i[1],f=(g,m,w)=>({W:[n.x,m,g],E:[n.x,m,g],S:[g,m,n.z],N:[g,m,n.z],F:[g,n.y,m],C:[g,n.y,m]})[n.side].map((P,_)=>P-i[_]*w),p=(g,m,w)=>i[1]?[g,w,m]:i[0]?[w,m,g]:[g,m,w],d=(g,m,w,P,_,b,T,y,E,L,I)=>{const z=f(w,P,_),D=p(b,T,y),W=b>=T;c.push({part:{id:`${n.id}.${g}`,prefab:n.id,fill:!0,kind:m,shape:I?"hull":"box",poly:I,h:D,p:z,yaw:0,mass:E,free:!1,mat:L},clips:[-1,1].map(U=>f(w+(W?U*b*.8:0),P+(W?0:U*T*.8),_-y*.9))})},h=n.depth;d("pad","pad",a,l,h-.035,s/2,r/2,.025,1.2,"pad");const u=(g,m,w,P,_,b,T,y)=>{const E=Xd(b,_/2,8),L=T?i[1]?2:1:n.side==="W"||n.side==="E"?2:0,I=D=>L===1?D:L===0?[D[1],D[0],D[2],...D.slice(3)]:[D[0],D[2],D[1],...D.slice(3)],z={faces:E.faces.map(D=>({n:I(D.n),w:D.w,cut:!1,v:L===1?D.v:D.v.map(I).reverse()}))};d(g,"tube",m,w,P,T?b:_/2,T?_/2:b,b,2+_,y,z)};if(e)return c;const v=Math.min(.075,h-.1);return o?(u("tube0",a-s*.3,l,v,r,.04,!0,"copper"),t>.45&&u("tube1",a-s*.3+.13,l,v,r,.028,!0,"steel"),t<.35?d("jbox","jbox",a+s*.18,l+r*.1,v,Math.min(.13,s/4),Math.min(.16,r/4),.05,2.5,"yellow"):d("tray","tray",a+s*.2,l,v,.09,r/2,.025,2,"steelDark")):(d("tray","tray",a,l-r*.22,v,s/2,.08,.02,2,"steelDark"),u("tube0",a,l+r*.2,v,s,.04,!1,t>.5?"copper":"steel"),t<.3&&d("jbox","jbox",a+s*.22,l,Math.min(v+.02,h-.09),.1,.1,.04,2.5,"yellow")),c}const Fs={mass:6,strength:.5,hit:3.4,seat:.4,shards:9,t:.004};function M_({S:n,C:e,room:t,phys:i,ev:s,mut:r,cutter:a}){if(n.screens=new Map,i.kind==="rapier")for(const h of e.screenBoxes||[])n.screens.set(h.id,{id:h.id,side:h.side,p:[(h.x0+h.x1)/2,(h.y0+h.y1)/2,(h.z0+h.z1)/2],broken:!1,v:[0,0,0],n:0});const l=h=>a.jointsOf(h).some(u=>u.kind==="mount"),c=h=>{const u=n.screens.get(h);return!u||l(h)&&!u.broken};function o(h){const u=i.half(h.id),v=[0,1,2].sort((I,z)=>u[I]-u[z]),g=v[0],m=v[2]===1?v[1]:v[2],w=m===1?v[1]:1,P=u[m]*.94,_=u[w]*.9,b=[P*.12,-_*.08],T=[],y={W:1,E:-1,S:1,N:-1}[h.side]||1,E=[],L=Fs.shards;for(let I=0;I<L;I++){const z=(I+.35*Math.sin(I*7.3))/L*Math.PI*2,D=Math.min(P/Math.max(1e-6,Math.abs(Math.cos(z))),_/Math.max(1e-6,Math.abs(Math.sin(z))));E.push([Math.cos(z)*D,Math.sin(z)*D])}for(let I=0;I<L;I++){const z=E[I],D=E[(I+1)%L],W=[b,z,D],U=(_e,pe)=>{const ke=[0,0,0];return ke[m]=_e[0],ke[w]=_e[1],ke[g]=y*(u[g]+.004)+pe,ke},K=[],ie=_e=>{const pe=_e[1].map((Ue,Xe)=>Ue-_e[0][Xe]),ke=_e[2].map((Ue,Xe)=>Ue-_e[0][Xe]),Fe=[pe[1]*ke[2]-pe[2]*ke[1],pe[2]*ke[0]-pe[0]*ke[2],pe[0]*ke[1]-pe[1]*ke[0]],te=Math.hypot(...Fe)||1,ze=Fe.map(Ue=>Ue/te);K.push({n:ze,w:ze[0]*_e[0][0]+ze[1]*_e[0][1]+ze[2]*_e[0][2],cut:!1,v:_e.map(Ue=>[...Ue,0,0])})},ee=W.map(_e=>U(_e,-.004)),Ee=W.map(_e=>U(_e,Fs.t)),le=[...ee,...Ee].reduce((_e,pe)=>_e.map((ke,Fe)=>ke+pe[Fe]/6),[0,0,0]);for(const _e of[[...ee],[...Ee],...[0,1,2].map(pe=>[ee[pe],ee[(pe+1)%3],Ee[(pe+1)%3],Ee[pe]])]){const pe=_e.slice(),ke=pe[1].map((Ue,Xe)=>Ue-pe[0][Xe]),Fe=pe[2].map((Ue,Xe)=>Ue-pe[0][Xe]),te=[ke[1]*Fe[2]-ke[2]*Fe[1],ke[2]*Fe[0]-ke[0]*Fe[2],ke[0]*Fe[1]-ke[1]*Fe[0]],ze=pe[0].map((Ue,Xe)=>Ue-le[Xe]);te[0]*ze[0]+te[1]*ze[1]+te[2]*ze[2]<0&&pe.reverse(),ie(pe)}T.push({faces:K})}return T}function f(h,u=[0,0,0]){const v=n.screens.get(h);if(!v||v.broken||r.has("noshatter"))return!1;v.broken=!0;const g=i.pose(h),m=a.addShards(h,o(v),g,u,`${h}.glass`);return s("shatter",{id:h,shards:m}),!0}function p(){for(const[h,u]of n.screens){if(!i.has(h))continue;const v=i.pose(h),g=Math.hypot(v.v[0]-u.v[0],v.v[1]-u.v[1],v.v[2]-u.v[2]),m=u.v;if(u.v=v.v.slice(),u.calm>0){u.calm--;continue}n.held!==h&&!l(h)&&g>Fs.hit&&f(h,m)}}function d(h){const u=n.screens.get(h);if(!u||l(h))return!1;const v=i.pose(h);if(Math.hypot(...v.p.map((w,P)=>w-u.p[P]))>Fs.seat)return!1;i.setPose(h,u.p,[0,0,0,1],!1);const g={id:`mount:${h}.${++u.n}`,prefab:h,a:h,b:"world",at:u.p.slice(),la:[0,0,0],strength:Fs.strength,kind:"mount"};n.joints.set(g.id,g),i.joint(g.id,g.a,"world",g.at);const m={...g,id:`mount:${h}.h${u.n}`,kind:"hook"};return n.joints.set(m.id,m),i.joint(m.id,m.a,"world",m.at),s("monitor_seat",{id:h,works:!u.broken}),!0}return{mounted:l,on:c,shatter:f,step:p,seat:d,calm:h=>{const u=n.screens.get(h);u&&(u.calm=3)},snapshot:()=>[...n.screens].map(([h,u])=>[h,u.broken,u.n]),restore:h=>{for(const[u,v,g]of h||[]){const m=n.screens.get(u);m&&(m.broken=v,m.n=g)}}}}const Vi=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),$i=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]);function Vs(n,e){if(n.length<3)return n.slice();const t=n[0],i=n[n.length-1],s=$i(t,i);let r=0,a=0;for(let l=1;l<n.length-1;l++){const c=s<1e-6?$i(n[l],t):Math.abs(Vi(t,i,n[l]))/s;c>r&&(r=c,a=l)}return r<=e?[t,i]:[...Vs(n.slice(0,a+1),e).slice(0,-1),...Vs(n.slice(a),e)]}function w_(n,e,t){let i=0,s=0;for(let r=1;r<n.length;r++){const a=$i(n[r],n[0]);a>s&&(s=a,i=r)}for(let r=e;;r*=1.35){const a=[...Vs(n.slice(0,i+1),r).slice(0,-1),...Vs([...n.slice(i),n[0]],r).slice(0,-1)];if(a.length<=t||r>1)return a}}const $d=(n,e,t,i)=>{const s=[e[0]-n[0],e[1]-n[1]],r=[i[0]-t[0],i[1]-t[1]],a=s[0]*r[1]-s[1]*r[0];if(Math.abs(a)<1e-12)return null;const l=[t[0]-n[0],t[1]-n[1]],c=(l[0]*r[1]-l[1]*r[0])/a,o=(l[0]*s[1]-l[1]*s[0])/a;return c>1e-9&&c<1-1e-9&&o>1e-9&&o<1-1e-9?{t:c,u:o,p:[n[0]+s[0]*c,n[1]+s[1]*c]}:null},Ri=n=>{let e=0;for(let t=0;t<n.length;t++){const i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-i[1]*s[0]}return e/2},Yd=n=>{for(let e=0;e<n.length;e++)for(let t=e+2;t<n.length;t++)if(!(e===0&&t===n.length-1)&&$d(n[e],n[(e+1)%n.length],n[t],n[(t+1)%n.length]))return!1;return!0},bi={tol:.014,straight:.025,close:.08,minArea:.0036,minLen:.28,max:10,flat:.1};function S_(n){const e=n.length,t=n.slice(1).reduce((r,a,l)=>r+$i(a,n[l]),0);for(let r=0;r<e-1;r++)for(let a=r+2;a<e-1;a++){const l=$d(n[r],n[r+1],n[a],n[a+1]);if(!l)continue;const c=[l.p,...n.slice(r+1,a+1)];if(Math.abs(Ri(c))>bi.minArea)return vf(c)}if(t>bi.minLen&&$i(n[0],n[e-1])<Math.max(.05,Math.min(bi.close,t*.12))&&Math.abs(Ri(n))>bi.minArea)return vf(n);let i=bi.tol,s=Vs(n,i);if(Vs(n,Math.max(bi.straight,t*.035)).length===2)return{kind:"line",pts:[n[0],n[e-1]]};for(;s.length>bi.max;)i*=1.35,s=Vs(n,i);return{kind:"open",pts:s}}function vf(n){let e=w_(n,bi.tol,bi.max);if(e=e.filter((r,a)=>$i(r,e[(a+1)%e.length])>.02),e.length<3||Math.abs(Ri(e))<bi.minArea||!Yd(e))return{kind:"bad",pts:e,why:"контур"};const t=Math.sqrt(Math.abs(Ri(n)/Ri(e))),i=e.reduce((r,a)=>[r[0]+a[0]/e.length,r[1]+a[1]/e.length],[0,0]),s=e.map(r=>[i[0]+(r[0]-i[0])*t,i[1]+(r[1]-i[1])*t]);return{kind:"loop",pts:Ri(s)<0?s.reverse():s}}function E_(n){const t=(d,h)=>{const u=$i(d,h)||1;return[(h[0]-d[0])/u,(h[1]-d[1])/u]},i=n.length,s=t(n[1],n[0]),r=t(n[i-2],n[i-1]),a=[[n[0][0]+s[0]*12,n[0][1]+s[1]*12],...n,[n[i-1][0]+r[0]*12,n[i-1][1]+r[1]*12]],l=a.slice(1).map(()=>!0);let c=Math.atan2(r[1],r[0]),o=Math.atan2(s[1],s[0]);for(;o<=c+1e-6;)o+=Math.PI*2;const f=n.reduce((d,h)=>[d[0]+h[0]/i,d[1]+h[1]/i],[0,0]),p=Math.max(1,Math.ceil((o-c)/.8));for(let d=1;d<p;d++){const h=c+(o-c)*d/p;a.push([f[0]+Math.cos(h)*12*1.4,f[1]+Math.sin(h)*12*1.4]),l.push(!1)}return l.push(!1),Yd(a)&&Ri(a)>0?{pts:a,real:l}:null}function T_(n,e){const t=n.length,i=[...Array(t).keys()],s=[],r=(c,o)=>o===(c+1)%t?e[c]:!1;let a=0;for(;i.length>3&&a++<400;){let c=-1,o=-1;for(let f=0;f<i.length;f++){const p=n[i[(f+i.length-1)%i.length]],d=n[i[f]],h=n[i[(f+1)%i.length]],u=Vi(p,d,h);if(u<=1e-12||i.some(m=>{const w=n[m];return w!==p&&w!==d&&w!==h&&Vi(p,d,w)>=-1e-12&&Vi(d,h,w)>=-1e-12&&Vi(h,p,w)>=-1e-12}))continue;const v=$i(p,d)+$i(d,h)+$i(h,p),g=u/(v*v);g>o&&(o=g,c=f)}if(c<0)return null;s.push([i[(c+i.length-1)%i.length],i[c],i[(c+1)%i.length]]),i.splice(c,1)}s.push(i.slice());let l=s;for(let c=!0;c;){c=!1;for(let o=0;o<l.length&&!c;o++)for(let f=o+1;f<l.length&&!c;f++)for(let p=0;p<l[o].length&&!c;p++){const d=l[o][p],h=l[o][(p+1)%l[o].length],u=l[f].findIndex((w,P)=>w===h&&l[f][(P+1)%l[f].length]===d);if(u<0)continue;const v=[...l[o].slice(p+1),...l[o].slice(0,p+1)],g=[...l[f].slice(u+1),...l[f].slice(0,u+1)],m=[...v.slice(0,-1),...g.slice(0,-1)];m.every((w,P)=>Vi(n[w],n[m[(P+1)%m.length]],n[m[(P+2)%m.length]])>-1e-9)&&(l=l.filter((w,P)=>P!==o&&P!==f),l.push(m),c=!0)}}return l.map(c=>({pts:c.map(o=>n[o]),real:c.map((o,f)=>r(o,c[(f+1)%c.length]))}))}function ca(n,e){const t=Vn(Math.abs(n[1])<.9?In([0,1,0],n):[1,0,0]),i=In(n,t);return{n,o:e,e:t,g:i,to2:s=>{const r=Xt(s,e);return[wt(r,t),wt(r,i)]},to3:s=>[0,1,2].map(r=>e[r]+t[r]*s[0]+i[r]*s[1])}}function A_(n,e,t,i){const s=(c,o)=>{const f=Vn(Xt(e.to3(o),e.to3(c))),p=In(f,e.n);return{n:p,w:wt(p,e.to3(c))}},r=[];let a=n.slice();for(const c of t){const o=c.pts.map((p,d)=>({...s(p,c.pts[(d+1)%c.pts.length]),real:c.real[d]}));for(const p of n){let d=p;for(const h of o)if(d=Hs(d,h.n,h.w-(h.real?i/2:0),1,h.real),!d)break;d&&r.push(d)}const f=[];for(const p of a){let d=p;for(const h of o){const u=h.w+(h.real?i/2:0),v=Hs(d,h.n,u,-1,h.real);if(v&&f.push(v),d=Hs(d,h.n,u,1,h.real),!d)break}}a=f}const l=c=>c.filter(o=>Bi(o).volume>2e-7);return{inside:l(r),outside:l(a)}}function R_(n,e){mo(n.faces.length);for(const t of n.faces)for(const i of e.faces){if(wt(t.n,i.n)>-.9999||Math.abs(t.w+i.w)>2e-4)continue;const s=ca(t.n,t.v[0]);let r=t.v.map(l=>s.to2(l)),a=i.v.map(l=>s.to2(l));Ri(r)<0&&r.reverse(),Ri(a)<0&&a.reverse();for(let l=0;l<a.length&&r.length;l++){const c=a[l],o=a[(l+1)%a.length],f=[];for(let p=0;p<r.length;p++){const d=r[p],h=r[(p+1)%r.length],u=Vi(c,o,d),v=Vi(c,o,h);if(u>=0&&f.push(d),u>0&&v<0||u<0&&v>0){const g=u/(u-v);f.push([d[0]+(h[0]-d[0])*g,d[1]+(h[1]-d[1])*g])}}r=f}if(r.length>=3&&Math.abs(Ri(r))>2e-6)return!0}return!1}function qo(n){const e=n.map((i,s)=>s),t=[];for(;e.length;){const i=[e.shift()];for(let s=0;s<i.length;s++)for(let r=e.length-1;r>=0;r--)R_(n[i[s]],n[e[r]])&&i.push(...e.splice(r,1));t.push(i.map(s=>n[s]))}return t}function _f(n,e,t,i){const s=[];for(const r of n){const a=r.faces.find(f=>wt(f.n,e.n)>.999&&Math.abs(f.w-wt(e.n,e.o))<.01);if(!a)continue;let l=a.v.map(f=>e.to2(f));Ri(l)<0&&(l=l.reverse());let c=0,o=1;for(let f=0;f<l.length;f++){const p=l[f],d=l[(f+1)%l.length],h=Vi(p,d,t),u=Vi(p,d,i);if(h<0&&u<0){c=2;break}h<0?c=Math.max(c,h/(h-u)):u<0&&(o=Math.min(o,h/(h-u)))}if(o-c>1e-4){const f=p=>e.to3([t[0]+(i[0]-t[0])*p,t[1]+(i[1]-t[1])*p]);s.push([f(c),f(o)])}}return s}const Gt={work:6e4,ms:60,cellsMax:48,cellCost:.3,cap:40,minSpan:.04,minVol:2e-5,kerf:.008,sweep:1.6,beam:.03,near:.1,need:.4,face:.4,deep:2.5,grace:.4,weld:.9,weldGap:.03,pushMax:.15,weldReach:.3,wallReach:.14,snap:.4,calm:20},yc=new Set(["top","leg","plank","sheet","crate","crateL","plate","leaf","side","pallet","rod","door","pad","tube","tray","grille","outersheet","flight"]),C_={hinge:.075,rivet:.06,weld:.09,dowel:.065,seam:.045,rail:.1,clip:.06,mount:.07},Fi=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],zi=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Xi=n=>[-n[0],-n[1],-n[2],n[3]],Pn=(n,e)=>Kt(Xi(n.q),Xt(e,n.p)),hn=(n,e)=>Fi(Kt(n.q,e),n.p),yi=n=>+n.toFixed(5),bc=n=>n.cells?{c:n.cells.map(bc)}:n.faces.map(e=>[e.n.map(yi),yi(e.w),e.cut?1:0,e.v.map(t=>t.map(yi))]),Mc=n=>n.c?rs(n.c.map(Mc)):{faces:n.map(([e,t,i,s])=>({n:e,w:t,cut:!!i,v:s}))};function P_({S:n,C:e,phys:t,ev:i,mut:s,cap:r=Gt.cap,onSplit:a=()=>{},onMerge:l=()=>{},onBorn:c=()=>{},onWeld:o=()=>{}}){Object.assign(n,{pieces:new Map,merged:[],split:[],splitN:0,weldN:0,stroke:null,weld:null,beads:new Map});const f=t.kind==="rapier",p=new Map,d=R=>{const A=n.pieces.get(R);if(A)return A.poly;if(!p.has(R)){const B=t.half(R),J=e.parts.find(Q=>Q.id===R);p.set(R,J&&J.poly?J.poly:J&&J.shape==="cyl"?Xd(B[0],B[1]):hf(B))}return p.get(R)},h=R=>n.pieces.get(R)||null,u=R=>f&&t.has(R)&&R!==n.held&&yc.has(n.partKind.get(R)),v=R=>R.la&&t.has(R.a)?hn(t.pose(R.a),R.la):R.at,g=R=>[...n.joints.values()].filter(A=>A.a===R||A.b===R),m=R=>R.id.startsWith("weld:")?"seam":R.kind;function w(R){const A=n.beads.get(R.id);if(A&&t.has(A.a)){const B=t.pose(A.a);return A.pts.map(J=>hn(B,J))}return[v(R)]}const P=(R,A)=>{let B=null,J=1;for(const Q of g(R)){if(Q.kind==="hook")continue;const xe=s.has("anyjoint")&&Q.kind==="hinge"?9:C_[m(Q)]||Gt.near;for(const ve of w(Q)){const ue=dn(Xt(ve,A))/xe;ue<J&&(J=ue,B=Q)}}return B},_=(R,A)=>((!n.refused||n.t-n.refused.t>.8||n.refused.why!==A)&&i("cut_refused",{id:R,why:A}),n.refused={t:n.t,why:A,id:R},null),b=typeof performance<"u"?()=>performance.now():()=>Date.now();let T=!1,y=0;function E(R,A,B,J){if(T)return B();T=!0;const Q=b(),xe=s.has("nocutcap");Wn.n=0,Wn.max=xe?1/0:Gt.work,Wn.until=xe?1/0:Q+Gt.ms;try{if(s.has("cutfault")&&A!=="plan"&&A!=="weld"&&++y%7===0)throw new Error("проба: сбой в резе");return B()}catch(ve){if(ve&&ve.heavy)return A!=="plan"&&A!=="weld"&&_(R,"сложно"),J("сложно");if(s.has("nocutcatch"))throw ve;return i("cut_error",{id:R,what:A,msg:String(ve&&ve.message||ve).slice(0,160)}),typeof console<"u"&&console.warn("[freecut]",A,R,ve),A!=="plan"&&A!=="weld"&&_(R,"сбой"),J("сбой")}finally{T=!1;const ve=b()-Q;Wn.peak=Math.max(Wn.peak,Wn.n),n.work={what:A,id:R,n:Wn.n,ms:ve},Wn.max=1/0,Wn.until=1/0}}const L=(R,A,B={})=>{n.last={what:R,id:A,t:n.t,...B,n:n.work?n.work.n:0,ms:n.work?+n.work.ms.toFixed(1):0}};function I(R){for(const A of g(R))t.unjoint(A.id),n.joints.delete(A.id),n.beads.delete(A.id);if(n.pieces.delete(R))for(const A of n.pieces.values())A.mate&&A.mate.id===R&&(A.mate=null);n.partKind.delete(R),n.partSm.delete(R),p.delete(R),n.stroke&&n.stroke.id===R&&(n.stroke=null)}function z(R){let A=0,B=null;for(const J of R.faces)A+=J.len,(!B||J.len>B.len)&&(B=J);return B&&B.len>=A*.7?B:null}function D(R){let A=Xt(R.p1,R.p0);dn(A)<.02&&(A=R.right);const B=z(R),J=B?zi(B.n,-1):R.d,Q=In(A,J),xe=zi(Fi(R.p0,R.p1),.5),ve=dn(Q)>1e-4?Vn(Q):Vn(In(R.right,J)),ue=Vn(Xt(A,zi(J,wt(A,J))));return{n:ve,w:wt(ve,xe),e:ue,d:J}}function W(R){const{n:A,w:B,e:J,d:Q}=D(R),xe=d(R.id),ve=Xo(xe,A,B,J);if(!ve||ve[1]-ve[0]<1e-4)return{ok:!1,cover:0};const ue=Math.min(wt(J,R.p0),wt(J,R.p1))-Gt.beam,Ae=Math.max(wt(J,R.p0),wt(J,R.p1))+Gt.beam,we=ve[1]-ve[0],Ge=xt=>Math.max(0,Math.min(1,(Math.min(Ae,xt[1])-Math.max(ue,xt[0]))/(xt[1]-xt[0])));let $e=Ge(ve);if($e>=Gt.face)for(const xt of R.ns){const Jt=Xo(xe,A,B,J,ot=>wt(xt,ot.n)>.999);Jt&&Jt[1]-Jt[0]>.02&&($e=Math.max($e,Ge(Jt)))}const Re=Xo(xe,A,B,Q),nt=!!Re&&Re[1]-Re[0]>Gt.deep*we,Tt=U(R,xe,J,ue,Ae);return Tt&&!s.has("wholesec")?($e=Math.max($e,Ge(Tt.span)),{ok:$e>=Gt.need&&!nt,cover:nt?0:$e,lim:Tt.many?{e:J,a:Tt.span[0]-.004,b:Tt.span[1]+.004}:null}):{ok:$e>=Gt.need&&!nt,cover:nt?0:$e}}function U(R,A,B,J,Q){const xe=z(R);if(!xe||!xe.pts.length)return null;const ve=ca(xe.n,xe.pts[0]),ue=ve.to2(R.p0),Ae=ve.to2(R.p1),we=Math.hypot(Ae[0]-ue[0],Ae[1]-ue[1]);if(we<.02)return null;const Ge=[(Ae[0]-ue[0])/we,(Ae[1]-ue[1])/we],$e=6,Re=[ue[0]-Ge[0]*$e,ue[1]-Ge[1]*$e],nt=[Ae[0]+Ge[0]*$e,Ae[1]+Ge[1]*$e],Tt=_f(ci(A),ve,Re,nt).map(([nn,tt])=>{const Qt=wt(B,nn),mt=wt(B,tt);return Qt<mt?[Qt,mt]:[mt,Qt]}).sort((nn,tt)=>nn[0]-tt[0]),xt=[];for(const nn of Tt){const tt=xt[xt.length-1];tt&&nn[0]<=tt[1]+.003?tt[1]=Math.max(tt[1],nn[1]):xt.push(nn.slice())}if(!xt.length)return null;const Jt=nn=>Math.min(Q,nn[1])-Math.max(J,nn[0]),ot=xt.reduce((nn,tt)=>Jt(tt)>Jt(nn)?tt:nn);return Jt(ot)>0?{span:ot,many:xt.length>1}:null}const K=R=>E(R.id,"plan",()=>ie(R),A=>({kind:"line",ok:!1,cover:0,why:A,draw:[]}));function ie(R){const A=d(R.id),B=ci(A),J=()=>{const mt=D(R),yt=W(R),jt=yt.lim?rs(ci(A).filter(Zt=>ke(Zt,mt.n,mt.w,yt.lim))):A;return{kind:"line",ok:yt.ok&&R.t>.15,cover:yt.cover,n:mt.n,w:mt.w,lim:yt.lim,why:"",draw:a_(jt,mt.n,mt.w).flatMap(Zt=>Zt.map((_n,oi)=>[_n,Zt[(oi+1)%Zt.length]]))}},Q=z(R);if(!Q||Q.pts.length<3||s.has("oneplane"))return J();const xe=ca(Q.n,Q.pts[0]),ve=Q.pts.map(xe.to2),ue=S_(ve);if(ue.kind==="line")return J();const Ae=pf(A,xe.n),we=Ae[1]-Ae[0],Ge=mt=>mt.flatMap(([yt,jt])=>_f(B,xe,yt,jt));if(ue.kind==="bad")return{kind:"bad",ok:!1,cover:.3,why:"контур",F:xe,draw:Ge(ve.slice(1).map((mt,yt)=>[ve[yt],mt]))};if(ue.kind==="loop"){const mt=ue.pts,yt=mt.map((Zt,_n)=>[Zt,mt[(_n+1)%mt.length]]),jt=we<=bi.flat||s.has("deephole");return{kind:"loop",ok:jt&&R.t>.15,cover:1,why:jt?"":"объёмная",F:xe,pts:mt,real:mt.map(()=>!0),draw:Ge(yt)}}const $e=E_(ue.pts),Re=ue.pts,nt=Re.length,Tt=(mt,yt)=>[yt[0]+(yt[0]-mt[0])/(Math.hypot(yt[0]-mt[0],yt[1]-mt[1])||1)*6,yt[1]+(yt[1]-mt[1])/(Math.hypot(yt[0]-mt[0],yt[1]-mt[1])||1)*6],xt=Ge(Re.slice(1).map((mt,yt)=>[Re[yt],mt])),Jt=Ge([[Re[0],Tt(Re[1],Re[0])],[Re[nt-1],Tt(Re[nt-2],Re[nt-1])]]),ot=mt=>mt.reduce((yt,[jt,Zt])=>yt+dn(Xt(jt,Zt)),0),nn=ot(xt),tt=ot(Jt),Qt=nn/(nn+tt||1);return{kind:"open",ok:!!$e&&Qt>=Gt.need&&R.t>.15,cover:$e?Qt:.2,why:$e?"":"контур",F:xe,pts:$e&&$e.pts,real:$e&&$e.real,draw:[...xt,...Jt]}}function ee(R,A,B,J){const Q=t.pose(R.id),xe=Pn(Q,R.at),ve=Pn(Q,A);let ue=n.stroke;if(ue&&ue.id!==R.id&&n.firing&&t.has(ue.id)){if(ue.ok||ue.faces.reduce((nt,Tt)=>nt+Tt.len,0)>.1)return ue.seen=n.t,ue.prog;n.stroke=ue=null}ue&&(ue.id!==R.id||!n.firing&&n.t-ue.seen>Gt.grace)&&(Ee(),ue=null),ue||(ue=n.stroke={id:R.id,p0:xe,p1:xe,d:Kt(Xi(Q.q),B),right:Kt(Xi(Q.q),Vn(In(B,Math.abs(B[1])>.98?[1,0,0]:[0,1,0]))),t:0,cover:0,prog:0,path:[xe],ns:[],faces:[],ok:!1});let Ae=null;if(R.n){const nt=Kt(Xi(Q.q),R.n),Tt=wt(nt,xe);Ae=ue.faces.find(xt=>wt(xt.n,nt)>.999&&Math.abs(xt.w-Tt)<.01),Ae||(Ae={n:nt,w:Tt,len:0,pts:[]},ue.faces.push(Ae)),ue.ns.some(xt=>wt(xt,nt)>.999)||ue.ns.push(nt)}ue.t+=J,ue.seen=n.t;const we=Xt(xe,ue.p1),Ge=dn(we),$e=ue.p1;if(Ge>1e-5&&(ue.p1=Fi(ue.p1,zi(we,Math.min(1,Gt.sweep*J/Ge)))),Ae){Ae.len+=dn(Xt(ue.p1,$e))+1e-6;const nt=Fi(ue.p1,zi(Ae.n,Ae.w-wt(Ae.n,ue.p1))),Tt=Ae.pts[Ae.pts.length-1];(!Tt||dn(Xt(nt,Tt))>.012)&&(Ae.pts.push(nt),Ae.pts.length>400&&Ae.pts.shift())}dn(Xt(ue.p1,ue.path[ue.path.length-1]))>.012&&ue.path.length<400&&(ue.path.push(ue.p1),ue.plan=null),ue.d=Vn(Xt(zi(Fi(ue.p0,ue.p1),.5),ve));const Re=ue.plan&&ue.path.length>2&&ue.t>.4?ue.plan:ue.plan=K(ue);return ue.ok=Re.ok,ue.cover=Re.cover,ue.why=Re.why,ue.kind=Re.kind,ue.prog=Math.min(1,Re.cover/Gt.need,ue.t/.15),ue.path.length<=2&&(ue.plan=null),s.has("autocut")&&ue.ok&&ue.cover>.9&&Ee(),ue.prog}function Ee(){const R=n.stroke;if(n.stroke=null,!R||!t.has(R.id))return;const A=K(R),B=A.pts?A.pts.length:2,J=ci(d(R.id)).length,Q={line:"рез прямой",open:"рез ломаной",loop:"вырез",bad:"рез"}[A.kind]||"рез";if(!A.ok){A.why&&_(R.id,A.why),i("cut_short",{id:R.id,cover:+A.cover.toFixed(2),how:A.kind,why:A.why||""}),L(Q,R.id,{pts:B,cells:J,out:"мало"+(A.why?" ("+A.why+")":"")});return}const xe=A.kind==="line"?pe(R.id,A.n,A.w,A.lim):ze(R.id,A.F,A.pts,A.real,A.kind);L(Q,R.id,{pts:B,cells:J,out:xe?xe.length+" куск.":"отказ «"+(n.refused&&n.refused.t===n.t&&n.refused.why||"?")+"»"})}function le(){const R=n.stroke;if(!R||!t.has(R.id)||s.has("nopreview"))return null;const A=K(R);return{id:R.id,ok:A.ok,kind:A.kind,n:A.n,w:A.w,plan:A.draw,F:A.F,pts:A.pts}}function _e(){n.stroke&&(!t.has(n.stroke.id)||!n.firing&&n.t-n.stroke.seen>.05)&&Ee(),n.weld&&n.t-n.weld.seen>Gt.grace&&(n.weld=null)}const pe=(R,A,B,J=null)=>E(R,"split",()=>te(R,A,B,J),()=>null),ke=(R,A,B,J)=>{const Q=Xo(R,Vn(A),B,J.e);return!!Q&&Q[1]>J.a&&Q[0]<J.b};function Fe(R,A,B,J){const Q=Vn(A),xe=Gt.kerf/2,ve=[],ue=[],Ae=[];for(const Re of d(R).cells){if(!ke(Re,Q,B,J)){Ae.push([Re,wt(Q,Bi(Re).center)-B<=0?0:1]);continue}const nt=Hs(Re,Q,B-xe,1),Tt=Hs(Re,Q,B+xe,-1);nt&&ve.push([nt,0]),Tt&&ue.push([Tt,1])}if(!ve.length||!ue.length)return _(R,"мелко");const we=[...ve,...ue,...Ae],Ge=new Map(we),$e=qo(we.map(Re=>Re[0])).map(Re=>({poly:rs(Re),side:Re.filter(nt=>Ge.get(nt)).length*2>Re.length?1:0}));return!s.has("nomin")&&$e.some(Re=>Bi(Re.poly).volume<Gt.minVol)?_(R,"мелко"):lt(R,$e,$e.length>1?Re=>wt(Q,Re)-B<=0?0:1:null)}function te(R,A,B,J){if(!u(R))return null;if(J&&d(R).cells)return Fe(R,A,B,J);const Q=r_(d(R),A,B,Gt.kerf);if(!Q)return _(R,"мелко");if(!s.has("nomin"))for(const ue of Q){const Ae=pf(ue,Vn(A));if(Bi(ue).volume<Gt.minVol||Ae[1]-Ae[0]<Gt.minSpan)return _(R,"мелко")}const xe=Vn(A),ve=Q.flatMap((ue,Ae)=>(ue.cells?qo(ue.cells).map(rs):[ue]).map(we=>({poly:we,side:Ae})));return lt(R,ve,ue=>wt(xe,ue)-B<=0?0:1)}const ze=(R,A,B,J,Q)=>E(R,"contour",()=>Ue(R,A,B,J,Q),()=>null);function Ue(R,A,B,J,Q){if(!u(R))return null;const xe=T_(B,J);if(!xe)return _(R,"контур");const ve=ci(d(R)),ue=A_(ve,A,xe,Gt.kerf);if(!ue.inside.length||!ue.outside.length)return _(R,"мелко");const Ae=[...qo(ue.outside).map(Re=>({poly:rs(Re),side:0})),...qo(ue.inside).map(Re=>({poly:rs(Re),side:1}))],we=Ae.filter(Re=>Bi(Re.poly).volume<Gt.minVol),Ge=Ae.filter(Re=>!we.includes(Re));if(Ge.length<2||!Ge.some(Re=>Re.side)||!Ge.some(Re=>!Re.side))return _(R,"мелко");const $e=lt(R,Ge,null,Q);if($e&&Q==="loop")for(let Re=0;Re<$e.length;Re++)Ge[Re].side&&!g($e[Re]).length&&t.velocity($e[Re],zi(Kt(t.pose($e[Re]).q,A.n),.9));return $e}const Xe=()=>[...n.pieces.values()].reduce((R,A)=>R+ci(A.poly).length,0),Ve=R=>1+(ci(R).length-1)*(s.has("cellcost")?1:Gt.cellCost),Je=()=>[...n.pieces.values()].reduce((R,A)=>R+Ve(A.poly),0);function lt(R,A,B,J="line"){const Q=n.pieces.get(R),xe=Q?Ve(Q.poly):0,ve=A.reduce((tt,Qt)=>tt+Ve(Qt.poly),0)-xe;if(!s.has("nocutcap")&&A.some(tt=>ci(tt.poly).length>Gt.cellsMax))return _(R,"сложно");if(!s.has("nocap")){for(;Je()+ve>r+1e-9&&ct(R););if(Je()+ve>r+1e-9)return _(R,"много кусков")}if(n.carry&&n.carry.has(R))return _(R,"в руках");const ue=A.map(tt=>Bi(tt.poly)),Ae=ue.reduce((tt,Qt)=>tt+Qt.volume,0),we=t.pose(R),Ge=t.mass(R)||1,$e=n.partSm.get(R)??.3,Re=n.partKind.get(R),nt=Q||{root:R,mat:(e.parts.find(tt=>tt.id===R)||{}).mat||"steel",prefab:(e.parts.find(tt=>tt.id===R)||{}).prefab||""},Tt=g(R).map(tt=>({j:tt,l:Pn(we,v(tt)),at:v(tt)}));for(const{j:tt}of Tt)t.unjoint(tt.id);t.remove(R),Q?n.pieces.delete(R):n.split.push(R),n.partKind.delete(R),n.partSm.delete(R),p.delete(R);for(const tt of n.pieces.values())tt.mate&&tt.mate.id===R&&(tt.mate=null);const xt=A.map((tt,Qt)=>{const mt=ue[Qt].center,yt=`${nt.root}#${++n.splitN}`,jt=gc(tt.poly,mt),Zt=hn(we,mt),_n=ue[Qt].volume/Ae,oi={id:yt,root:nt.root,prefab:nt.prefab,mat:nt.mat,kind:Re,poly:jt,born:n.t,mass:Ge*_n,sm:Math.max(.05,$e*_n),mate:null};return Ye(oi,Zt,we.q),n.pieces.set(yt,oi),{id:yt,p:Zt,c:mt,side:tt.side,poly:tt.poly}}),Jt=xt.find(tt=>tt.side===0),ot=xt.find(tt=>tt.side===1);if(Jt&&ot)for(const[tt,Qt]of[[Jt,ot],[ot,Jt]])n.pieces.get(tt.id).mate={id:Qt.id,p:Xt(tt.c,Qt.c),q:[0,0,0,1]};const nn=tt=>{const Qt=B?xt.filter(yt=>yt.side===B(tt)):xt,mt=yt=>Wd(tt,yt.poly);return Qt.reduce((yt,jt)=>mt(jt)<mt(yt)?jt:yt,Qt[0]||xt[0])};for(const{j:tt,l:Qt,at:mt}of Tt){if(s.has("noreassign")){n.joints.delete(tt.id),n.beads.delete(tt.id);continue}const yt=nn(Qt),jt={...tt,a:tt.a===R?yt.id:tt.a,b:tt.b===R?yt.id:tt.b,at:mt};jt.la=Pn(t.pose(jt.a),mt),n.joints.set(tt.id,jt),t.joint(tt.id,jt.a,jt.b,mt,m(jt)!=="seam");const Zt=n.beads.get(tt.id);Zt&&Zt.a===R&&(Zt.pts=Zt.pts.map(_n=>Pn(t.pose(yt.id),hn(we,_n))),Zt.a=yt.id)}for(const tt of xt)g(tt.id).length||c(tt.id),t.velocity(tt.id,we.v);return a(R,nn,we,xt.map(tt=>tt.id)),i("split",{id:R,into:xt.map(tt=>tt.id),how:J,pieces:n.pieces.size,cells:Xe(),load:+Je().toFixed(1)}),xt.map(tt=>tt.id)}function Ye(R,A,B){t.addPart({id:R.id,shape:"hull",poly:R.poly,h:o_(R.poly),p:A,q:B,mass:R.mass},{}),t.release(R.id),n.partKind.set(R.id,R.kind),n.partSm.set(R.id,R.sm)}function vt(R,A,B,J,Q){let xe=0;for(const ve of A){for(;Je()+1>r&&ct(""););if(Je()+1>r)break;const ue=Bi(ve),Ae=ue.center,we=`${Q}#${++n.splitN}`,Ge={id:we,root:Q,prefab:R,mat:"glass",kind:"shard",poly:gc(ve,Ae),born:n.t,mass:.06,sm:.05,mate:null};Ye(Ge,hn(B,Ae),B.q),n.pieces.set(we,Ge);const $e=Kt(B.q,Ae),Re=dn($e)||1;t.velocity(we,[0,1,2].map(nt=>J[nt]*.25+$e[nt]/Re*.7+(nt===1?.5:0))),xe++}return xe}const _t=(R,A)=>(t.has(R)||s.has("keepgone"))&&R!==n.held&&!g(R).length&&n.t-n.pieces.get(R).born>=A&&t.pose(R).sleep&&t.restsOnStatic(R);function ct(R,A=0){for(const B of[...n.pieces.values()].sort((J,Q)=>J.born-Q.born))if(B.id!==R&&_t(B.id,A))return bt(B.id),!0;return!1}function bt(R){const A=n.pieces.get(R),B=t.pose(R);t.freeze(R),n.pieces.delete(R),n.partKind.delete(R),n.partSm.delete(R);for(const J of n.pieces.values())J.mate&&J.mate.id===R&&(J.mate=null);n.merged.push({id:R,root:A.root,mat:A.mat,poly:A.poly,p:B.p,q:B.q,prefab:A.prefab,kind:A.kind,mass:A.mass,sm:A.sm}),l(R,B),i("merged",{id:R,pieces:n.pieces.size,merged:n.merged.length})}function Nt(R){const A=n.merged.findIndex(Q=>Q.id===R);if(A<0||s.has("nothaw"))return!1;for(;Je()+Ve(n.merged[A].poly)>r&&ct(R););const B=n.merged.splice(A,1)[0];t.thaw(R);const J={id:R,root:B.root,prefab:B.prefab||"",mat:B.mat,kind:B.kind||"crate",poly:B.poly,born:n.t,mass:B.mass||Math.max(.1,Bi(B.poly).volume*300),sm:B.sm??.3,mate:null};return Ye(J,B.p,B.q),n.pieces.set(R,J),i("thawed",{id:R}),!0}let Ot=0;function pt(){if(!(n.t<Ot)){if(Ot=n.t+1,!s.has("keepgone"))for(const R of[...n.pieces.keys()])t.has(R)||I(R);Je()>r*.75&&ct("",Gt.calm)}}function tn(R,A,B,J,Q){if(R.cells||B.cells){let ue={gap:9,at:Q};for(const Ae of ci(R))for(const we of ci(B)){const Ge=tn(Ae,A,we,J,Q);(Ge.gap<ue.gap-1e-4||Ge.gap<Gt.weldGap&&dn(Xt(Ge.at,Q))<dn(Xt(ue.at,Q)))&&(ue=Ge)}return ue}let xe=Q,ve=Q;for(let ue=0;ue<24;ue++){ve=hn(J,xc(B,Pn(J,xe)));const Ae=hn(A,xc(R,Pn(A,ve))),we=dn(Xt(Ae,xe));if(xe=Ae,ue&&we<1e-5)break}return{gap:dn(Xt(xe,ve)),at:zi(Fi(xe,ve),.5)}}const He=[0,0,0,1],Ke=new Map,ut=R=>(Ke.has(R.id)||Ke.set(R.id,{poly:hf([(R.x1-R.x0)/2,(R.y1-R.y0)/2,(R.z1-R.z0)/2]),s:{p:[(R.x0+R.x1)/2,(R.y0+R.y1)/2,(R.z0+R.z1)/2],q:He}}),Ke.get(R.id)),dt=R=>R.kind!=="glass"&&R.kind!=="door"&&R.kind!=="note",ne=R=>R[1]<.06&&e.hatches.some(A=>R[0]>A.x0-.05&&R[0]<A.x1+.05&&R[2]>A.z0-.05&&R[2]<A.z1+.05),Ut=(R,A)=>s.has("weldall")?"":R.kind==="glass"?"окно":R.kind==="door"?"дверь":R.kind==="floor"&&ne(A)?"люк":"",gt=(R,A,B)=>R.x0>A.x1+B||A.x0>R.x1+B||R.y0>A.y1+B||A.y0>R.y1+B||R.z0>A.z1+B||A.z0>R.z1+B;function ft(R,A){const B=[],J=d(R),Q=t.pose(R),xe=t.aabb(R),ve=Gt.weldGap,ue=(Ae,we,Ge,$e=null)=>{const Re=tn(J,Q,we,Ge,A);Re.gap<=ve&&B.push({with:Ae,at:Re.at,gap:Re.gap,d:dn(Xt(Re.at,A)),box:$e,no:$e?Ut($e,Re.at):""})};for(const Ae of t.bodies())Ae!==R&&!gt(xe,t.aabb(Ae),ve)&&ue(Ae,d(Ae),t.pose(Ae));for(const Ae of e.statics)if(Ae.kind!=="note"&&!(Ae.kind==="glass"&&(n.windows.get(Ae.id)||{}).broken)&&!gt(xe,Ae,ve)){const we=ut(Ae);ue("world",we.poly,we.s,Ae)}for(const Ae of n.merged)gt(xe,qe(Ae),ve)||ue("world",Ae.poly,Ae);return B.sort((Ae,we)=>Ae.d-we.d)}const qe=R=>{if(!R.bb){const A={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const B of R.poly.faces)for(const J of B.v){const Q=hn(R,J);A.x0=Math.min(A.x0,Q[0]),A.x1=Math.max(A.x1,Q[0]),A.y0=Math.min(A.y0,Q[1]),A.y1=Math.max(A.y1,Q[1]),A.z0=Math.min(A.z0,Q[2]),A.z1=Math.max(A.z1,Q[2])}R.bb=A}return R.bb},Et=R=>f&&t.has(R)&&n.partKind.get(R)!=="shard"&&(!s.has("weldkind")||yc.has(n.partKind.get(R))),H=(R,A)=>[R,A].sort().join("|"),j=(R,A,B)=>[...n.joints.values()].find(J=>H(J.a,J.b)===H(R,A)&&(A!=="world"||Math.min(...w(J).concat([v(J)]).map(Q=>dn(Xt(Q,B))))<.15))||null,k=R=>E(R&&R.id||n.held||"","weld",()=>C(R),A=>({why:A}));function C(R){if(s.has("weldnone"))return{why:"не варится"};if(n.held&&!n.drag&&f&&t.has(n.held)){const Ae=t.pose(n.held).p,we=n.ray,Ge=we?Math.max(0,wt(Xt(Ae,we.o),we.d)):0,$e=we?Fi(we.o,zi(we.d,Ge)):Ae,Re=ot=>we?dn(Xt(ot.at,Fi(we.o,zi(we.d,Math.max(0,wt(Xt(ot.at,we.o),we.d)))))):ot.d,nt=ft(n.held,$e).filter(ot=>!n.carry.has(ot.with)).sort((ot,nn)=>Re(ot)-Re(nn)),Tt=nt.filter(ot=>!ot.no);if(!nt.length)return{why:"прижми"};if(!Tt.length)return{why:nt[0].no};const xt=Tt[0],Jt=X(n.held,!1);return Jt.ok?{id:n.held,with:xt.with,at:xt.at,box:xt.box,why:""}:{why:"упирается",into:Jt.into}}if(!R)return{why:""};if((R.kind==="bolt"||R.kind==="plate")&&R.box&&!R.seated&&(R={...R,kind:"static"}),R.kind==="bolt"||R.kind==="cable"||R.kind==="plate"&&!R.seated)return{why:"не тот режим"};if(R.kind==="hatch")return{why:"люк"};if(!f||R.kind==="note"||R.kind==="plate")return{why:"не варится"};let A=R.kind==="part"?R.id:null,B=null;if(R.kind==="static"){if(R.box&&!dt(R.box))return{why:R.box.kind==="glass"?"окно":R.box.kind==="door"?"дверь":"не варится"};for(const Ae of t.bodies()){const we=t.aabb(Ae);if(gt(we,{x0:R.at[0],x1:R.at[0],y0:R.at[1],y1:R.at[1],z0:R.at[2],z1:R.at[2]},Gt.wallReach))continue;const Ge=ft(Ae,R.at).filter($e=>$e.with==="world"&&$e.d<Gt.wallReach);Ge.length&&(!B||Ge[0].d<B[0].d)&&(B=Ge,A=Ae)}if(!A)return{why:"нет касания"}}else B=ft(A,R.at);if(!Et(A))return{why:"не варится"};if(s.has("weldthin")&&(B=B.filter(Ae=>Ae.d<.04)),!B.length)return{why:"нет касания"};const J=B.filter(Ae=>Ae.d<=(Ae.with==="world"?Gt.wallReach:Gt.weldReach)),Q=J.filter(Ae=>!Ae.no);if(!Q.length&&(J.length||B.length&&B.every(Ae=>Ae.no)))return{why:(J[0]||B[0]).no};if(B=B.filter(Ae=>!Ae.no),!Q.length)return{why:B.length&&B.some(Ae=>Ae.with!=="world")||B.length&&B[0].d<.6?"далеко от стыка":"нет касания"};const xe=Q.filter(Ae=>!j(A,Ae.with,Ae.at)),ve=xe.find(Ae=>Ae.with!=="world"&&Et(Ae.with))||xe[0];if(!ve){const Ae=j(A,Q[0].with,Q[0].at);return{id:A,with:Q[0].with,done:!0,why:m(Ae)==="seam"?"сварено":"держится"}}const ue=X(A,!1);return ue.ok?{id:A,with:ve.with,at:ve.at,box:ve.box,why:""}:{why:"упирается",into:ue.into}}function X(R,A){if(s.has("weldthrough")||!t.bodyOverlaps||!t.has(R))return{ok:!0};const B=t.pose(R),J=n.carry&&n.carry.has(R)?[...n.carry]:[R],Q=$e=>!J.includes($e),xe=$e=>t.bodyOverlaps(R,$e,B.q,Q).filter(Re=>Re.depth>Gt.weldGap).sort((Re,nt)=>nt.depth-Re.depth);let ve=B.p.slice(),ue=xe(ve);if(!ue.length)return{ok:!0};const Ae=ue[0].id;for(let $e=0;$e<8&&ue.length;$e++)ve=ve.map((Re,nt)=>Re+ue[0].n[nt]*(ue[0].depth-Gt.weldGap*.5)),ue=xe(ve);const we=Xt(ve,B.p),Ge=t.overlaps?t.overlaps(R,ve,B.q,()=>!0).filter($e=>$e.depth>Gt.weldGap):[];if(ue.length||Ge.length||dn(we)>Gt.pushMax)return{ok:!1,into:Ae};if(A)for(const $e of J){const Re=t.pose($e);Re&&t.setPose($e,Fi(Re.p,we),Re.q,!1)}return{ok:!0,shift:we}}function Me(R,A){const B=k(R);if(B.why)return B;const J=H(B.id,B.with);let Q=n.weld;(!Q||Q.key!==J||n.t-Q.seen>Gt.grace)&&(Q=n.weld={key:J,a:B.id,b:B.with,prog:0,path:[]}),Q.seen=n.t,Q.prog+=A/Gt.weld,Q.at=B.at;const xe=t.pose(Q.a),ve=Pn(xe,R&&R.kind==="part"&&R.id===Q.a?R.at:B.at);if((!Q.path.length||dn(Xt(ve,Q.path[Q.path.length-1]))>.012)&&Q.path.length<32&&Q.path.push(ve),Q.prog<1)return{prog:Q.prog,with:B.with};n.weld=null;const ue=X(Q.a,!0);if(!ue.ok)return{why:"упирается",into:ue.into};ue.shift&&(Q.at=Fi(Q.at,ue.shift)),o(Q.a,Q.b);const Ae=`weld:${++n.weldN}`,we=t.pose(Q.a),Ge={id:Ae,prefab:"",a:Q.a,b:Q.b,at:Q.at,la:Pn(we,Q.at),strength:.9,kind:"seam"};return n.joints.set(Ae,Ge),n.beads.set(Ae,{a:Q.a,pts:Q.path}),s.has("weldfake")||t.joint(Ae,Ge.a,Ge.b,Ge.at,!1),i("weld",{id:Ae,a:Ge.a,b:Ge.b}),L("сварка",Ge.a,{pts:Q.path.length,out:"шов с "+(Ge.b==="world"?"миром":Ge.b)}),{prog:1,with:B.with,id:Ae}}function de(R){const A=new Set([R]),B=[R],J={ids:[],mass:0,world:0,bolts:0,seams:0,piece:!1,js:new Set};for(;B.length;){const Q=B.pop();J.ids.push(Q),J.mass+=t.mass(Q)||0,J.piece=J.piece||n.pieces.has(Q);for(const xe of g(Q)){J.js.add(xe);for(const ve of[xe.a,xe.b])ve!=="world"&&!A.has(ve)&&(A.add(ve),B.push(ve))}}for(const Q of J.js)Q.b==="world"&&J.world++,m(Q)==="seam"?J.seams++:J.bolts++;return J}function Ce(R){const A=n.pieces.get(R),B=A&&A.mate;if(!B||!t.has(B.id)||g(R).length)return null;const J=t.pose(B.id),Q=t.pose(R),xe=hn(J,B.p),ve=Ti(J.q,B.q);return dn(Xt(xe,Q.p))>Gt.snap||Math.min(...A.poly.faces.flatMap(Ae=>Ae.v.map(we=>hn({p:xe,q:ve},we)[1])))<-.03?null:{p:xe,q:ve}}const De=()=>({split:n.split.slice(),splitN:n.splitN,weldN:n.weldN,pieces:[...n.pieces.values()].map(R=>({id:R.id,root:R.root,prefab:R.prefab,mat:R.mat,kind:R.kind,mass:yi(R.mass),sm:yi(R.sm),mate:R.mate,poly:bc(R.poly)})),merged:n.merged.map(R=>({id:R.id,root:R.root,mat:R.mat,prefab:R.prefab,kind:R.kind,mass:yi(R.mass||0),sm:yi(R.sm||.3),p:R.p.map(yi),q:R.q.map(yi),poly:bc(R.poly)})),joints:[...n.joints.values()].filter(R=>R.id.startsWith("weld:")||R.id.startsWith("mount:")||n.pieces.has(R.a)||n.pieces.has(R.b)).map(R=>({id:R.id,prefab:R.prefab,a:R.a,b:R.b,la:R.la.map(yi),strength:R.strength,kind:R.kind})),beads:[...n.beads].map(([R,A])=>[R,A.a,A.pts.map(B=>B.map(yi))])});function Te(R){if(R){for(const A of R.joints)n.joints.has(A.id)&&(t.unjoint(A.id),n.joints.delete(A.id));for(const A of R.split){for(const B of g(A))t.unjoint(B.id),n.joints.delete(B.id);t.has(A)&&t.remove(A),n.partKind.delete(A),n.partSm.delete(A)}n.split=R.split.slice(),n.splitN=R.splitN,n.weldN=R.weldN;for(const A of R.pieces){const B={...A,poly:Mc(A.poly),born:0};Ye(B,[0,5,0],[0,0,0,1]),n.pieces.set(B.id,B)}for(const A of R.merged){const B={...A,poly:Mc(A.poly)};t.addFrozen(B),n.merged.push(B)}}}function Le(R){if(R){for(const A of R.joints){if(!t.has(A.a)||A.b!=="world"&&!t.has(A.b))continue;const B=hn(t.pose(A.a),A.la);n.joints.set(A.id,{...A,at:B}),t.joint(A.id,A.a,A.b,B,m(A)!=="seam")}for(const[A,B,J]of R.beads)n.joints.has(A)&&n.beads.set(A,{a:B,pts:J})}}return{can:f,cap:r,load:Je,costOf:Ve,forget:I,note:L,polyOf:d,pieceOf:h,canSplit:u,canWeld:Et,worldAt:v,jointsOf:g,jointKind:m,spots:w,nearJoint:P,stroke:ee,finish:Ee,preview:le,plan:K,addShards:vt,refreshStatics:()=>Ke.clear(),idle:_e,splitPart:pe,cutContour:ze,cellCount:Xe,holeAt:(R,A,B,J)=>ze(R,ca(A,B),J,J.map(()=>!0),"loop"),merge:bt,mergeOldest:ct,thaw:Nt,calm:pt,weld:Me,weldInfo:k,assembly:de,snapPose:Ce,snapshot:De,restoreBodies:Te,restoreJoints:Le}}const k_=[.105,.15,.006],L_=.005,I_={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]};function yf(n,e=[0,1,0]){const t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2];let i=[e[0]-n[0]*t,e[1]-n[1]*t,e[2]-n[2]*t];const s=Math.hypot(...i)||1;i=i.map(o=>o/s);const a=[[i[1]*n[2]-i[2]*n[1],i[2]*n[0]-i[0]*n[2],i[0]*n[1]-i[1]*n[0]],i,n],l=a[0][0]+a[1][1]+a[2][2];let c;if(l>0){const o=Math.sqrt(l+1)*2;c=[(a[1][2]-a[2][1])/o,(a[2][0]-a[0][2])/o,(a[0][1]-a[1][0])/o,o/4]}else if(a[0][0]>a[1][1]&&a[0][0]>a[2][2]){const o=Math.sqrt(1+a[0][0]-a[1][1]-a[2][2])*2;c=[o/4,(a[1][0]+a[0][1])/o,(a[2][0]+a[0][2])/o,(a[1][2]-a[2][1])/o]}else if(a[1][1]>a[2][2]){const o=Math.sqrt(1+a[1][1]-a[0][0]-a[2][2])*2;c=[(a[1][0]+a[0][1])/o,o/4,(a[2][1]+a[1][2])/o,(a[2][0]-a[0][2])/o]}else{const o=Math.sqrt(1+a[2][2]-a[0][0]-a[1][1])*2;c=[(a[2][0]+a[0][2])/o,(a[2][1]+a[1][2])/o,o/4,(a[0][1]-a[1][0])/o]}return c}function D_({S:n,C:e,phys:t,ev:i,mut:s}){n.notes=new Map,n.noteHeld=null;for(const f of e.statics)if(f.kind==="note"){const p=I_[Ns[e.prefabOf[f.prefab].wall]],d=[(f.x0+f.x1)/2,(f.y0+f.y1)/2,(f.z0+f.z1)/2];n.notes.set(f.prefab,{id:f.prefab,on:"world",p:[d[0]+p[0]*.009,d[1],d[2]+p[2]*.009],q:yf(p)})}function r(f){const p=n.notes.get(f);if(!p||n.noteHeld===f)return null;if(p.on==="world")return{p:p.p,q:p.q};const d=t.pose(p.on);return d?{p:hn(d,p.p),q:Ti(d.q,p.q)}:null}function a(f){return!n.notes.has(f)||n.noteHeld?!1:(n.noteHeld=f,i("note_take",{id:f}),!0)}function l(f,p){const d=n.noteHeld;if(!d||!f||!f.at||!f.n||s.has("noteloose"))return!1;const h=Math.abs(f.n[1])>.8?[p[0],0,p[2]]:[0,1,0],u=[0,1,2].map(w=>f.at[w]+f.n[w]*L_),v=yf(f.n,h),g=f.kind==="part"?f.id:null,m=g&&t.pose(g);return n.notes.set(d,m?{id:d,on:g,p:Pn(m,u),q:Ti(Xi(m.q),v)}:{id:d,on:"world",p:u,q:v}),n.noteHeld=null,i("note_stick",{id:d,on:g||f.kind+":"+f.id}),!0}function c(f,p,d){for(const h of n.notes.values())if(h.on===f){const u=hn(d,h.p),v=Ti(d.q,h.q),g=p(h.p),m=t.pose(g.id);Object.assign(h,{on:g.id,p:Pn(m,u),q:Ti(Xi(m.q),v)})}}function o(f,p){for(const d of n.notes.values())d.on===f&&Object.assign(d,{on:"world",p:hn(p,d.p),q:Ti(p.q,d.q)})}return{pose:r,take:a,stick:l,split:c,toFixed:o,ids:()=>[...n.notes.keys()],snapshot:()=>[...n.notes.values()].map(f=>({id:f.id,on:f.on,p:f.p.slice(),q:f.q.slice()})),restore(f){for(const p of f||[])n.notes.set(p.id,{...p})}}}const $o={cut:.6,weld:1.2};function z_({S:n,C:e,ev:t,mut:i,nicheOfPanel:s}){Object.assign(n,{cableBreaks:new Map,cableLinks:[]});for(const _ of e.cables)_.broken&&n.cableBreaks.set(_.id,[_.broken.slice()]);const r=()=>{n.cablesCut=new Set([...n.cableBreaks].filter(([,_])=>_.length).map(([_])=>_)),n.cableCutAt=Object.fromEntries([...n.cableBreaks].filter(([,_])=>_.length).map(([_,b])=>[_,b[b.length-1]]))};r();const a=Object.entries(e.nodes).filter(([,_])=>_.kind==="breaker").map(([_])=>_),l=new Map;for(const[_,b]of e.edges)l.set(_,[...l.get(_)||[],b]),l.set(b,[...l.get(b)||[],_]);const c=new Map,o=a.map(_=>(c.set(_,0),_));for(;o.length;){const _=o.shift();for(const b of l.get(_)||[])c.has(b)||(c.set(b,c.get(_)+1),o.push(b))}const f=_=>(l.get(_)||[]).filter(b=>(c.get(b)??99)<(c.get(_)??99)),p=_=>(l.get(_)||[]).filter(b=>(c.get(b)??-1)>(c.get(_)??99)),d=_=>n.cablesCut.has(_);function h(){const _=new Map,b=(E,L)=>{_.set(E,[..._.get(E)||[],L]),_.set(L,[..._.get(L)||[],E])};for(const[E,L]of e.edges)d(E)||d(L)||b(E,L);if(!i.has("cableweldfake"))for(const E of n.cableLinks)for(const L of f(E.from))for(const I of p(E.to))b(L,I);const T=new Set,y=[...n.breakers].filter(([,E])=>E).map(([E])=>E);for(;y.length;){const E=y.shift();if(!T.has(E)){T.add(E);for(const L of _.get(E)||[])!T.has(L)&&!n.breakers.has(L)&&y.push(L)}}return T}function u(_){const b=s(_),T=[];if(!b)return T;const y=E=>E[0]>b.x0-1e-6&&E[0]<b.x1+1e-6&&E[2]>b.z0-1e-6&&E[2]<b.z1+1e-6;for(const E of e.cables){const L=(n.cableBreaks.get(E.id)||[]).find(y);if(L){T.push({id:E.id,at:L,brk:!0,cut:!0});continue}for(let I=1;I<E.pts.length;I++){const z=E.pts[I-1],D=E.pts[I];if(Math.max(z[0],D[0])<b.x0||Math.min(z[0],D[0])>b.x1||Math.max(z[2],D[2])<b.z0||Math.min(z[2],D[2])>b.z1)continue;const W=Math.max(b.x0+.05,Math.min(b.x1-.05,(b.x0+b.x1)/2)),U=Math.max(b.z0+.05,Math.min(b.z1-.05,(b.z0+b.z1)/2));T.push({id:E.id,at:[z[0]===D[0]?z[0]:W,z[1],z[2]===D[2]?z[2]:U],brk:!1,cut:d(E.id)});break}}return T}function v(_,b){if((n.cableBreaks.get(_.id)||[]).some(L=>Math.hypot(L[0]-_.at[0],L[2]-_.at[2])<.1))return 1;const T="cable:"+_.id+":"+_.panel,y=(n.cutProg.get(T)||0)+b;if(n.cutProg.set(T,y),y<$o.cut)return y/$o.cut;n.cutProg.delete(T);const E=n.cableBreaks.get(_.id)||[];return E.push(_.at.slice()),n.cableBreaks.set(_.id,E),r(),t("cable_cut",{id:_.id,under:_.panel}),1}function g(_,b){if(!_||_.kind!=="cable")return null;const T=u(_.panel),y=T.find(E=>E.id===_.id);if(!y)return{why:"не здесь"};if(y.brk){const E=s(_.panel),L=D=>D[0]>E.x0-1e-6&&D[0]<E.x1+1e-6&&D[2]>E.z0-1e-6&&D[2]<E.z1+1e-6,I=(n.cableBreaks.get(_.id)||[]).some(D=>!L(D)),z=T.find(D=>D.id!==_.id&&D.brk&&f(D.id).some(b));return I&&z&&!n.cableLinks.some(D=>D.from===z.id&&D.to===_.id)?{verb:"link",from:z.id,to:_.id,with:z.id}:{verb:"join"}}return{why:y.cut?"не здесь":"цел"}}function m(_,b,T){const y=g(_,T);if(!y||y.why)return{why:y?y.why:"не здесь"};const E="cweld:"+_.id+":"+_.panel,L=(n.cutProg.get(E)||0)+b;if(n.cutProg.set(E,L),L<$o.weld)return{prog:L/$o.weld,verb:y.verb};n.cutProg.delete(E);const I=s(_.panel),z=D=>D[0]>I.x0-1e-6&&D[0]<I.x1+1e-6&&D[2]>I.z0-1e-6&&D[2]<I.z1+1e-6;if(y.verb==="join")i.has("cableweldfake")||(n.cableBreaks.set(_.id,(n.cableBreaks.get(_.id)||[]).filter(D=>!z(D))),r()),t("cable_weld",{id:_.id,how:"join",under:_.panel});else{const D=(n.cableBreaks.get(y.from)||[]).find(z),W=(n.cableBreaks.get(y.to)||[]).find(z);n.cableLinks.push({from:y.from,to:y.to,a:D,b:W}),t("cable_weld",{id:y.to,from:y.from,how:"link",under:_.panel})}return{prog:1,verb:y.verb}}const w=()=>({breaks:[...n.cableBreaks],links:n.cableLinks.map(_=>({..._}))});function P(_){_&&(n.cableBreaks=new Map(_.breaks.map(([b,T])=>[b,T.map(y=>y.slice())])),n.cableLinks=_.links.map(b=>({...b})),r())}return{powered:h,exposed:u,cutAt:v,weld:m,info:g,snapshot:w,restore:P,feedOf:f,loadOf:p}}const Vr={crateL:1.9,pallet:1.7,crate:.65,tank:.25,leg:.1,top:.6,leaf:.3,plate:.15,debris:.1,plank:.45,sheet:.4,side:.45,door:1.5,monitor:.35,pad:.1,tube:.2,tray:.2,jbox:.25,shard:.05},Wt={wheel:6,reach:2.3,cutRange:2.6,blast:14,cover:.15,pull:40,eject:.45,legKick:1.6,pullMin:3,hatchBurn:.7,light:.3,push:2.4,cableCut:.6,doorTime:.6,cabTime:.45,cabAngle:1.85,body:80,seam:320,arm:.5,impact:5,life:.05,strain:.75,lift:18,drag:1.5,dragForce:700,dragFar:2.4,aimCone:.026},N_={safe:2.6,perM:22,stun:.35,stunMax:2.5,regen:12,wait:5},U_=.05,bf=Math.PI/2,dr=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2]),Mf=n=>[0,Math.sin(n/2),0,Math.cos(n/2)];function wf(n,e,t,i,s){const r=[-i[0],-i[1],-i[2],i[3]],a=Kt(r,[n[0]-t[0],n[1]-t[1],n[2]-t[2]]),l=Kt(r,e);let c=0,o=1e9;for(let f=0;f<3;f++){if(Math.abs(l[f])<1e-9){if(a[f]<-s[f]||a[f]>s[f])return null;continue}let p=(-s[f]-a[f])/l[f],d=(s[f]-a[f])/l[f];if(p>d&&([p,d]=[d,p]),c=Math.max(c,p),o=Math.min(o,d),c>o)return null}return c>1e-4?c:null}function Sf(n,e){const t=[],i=(f,p,d,h,u,v)=>{p-f>1e-4&&h-d>1e-4&&v-u>1e-4&&t.push({...n,x0:f,x1:p,y0:d,y1:h,z0:u,z1:v})},s=Math.max(n.x0,e.x0),r=Math.min(n.x1,e.x1),a=Math.max(n.y0,e.y0),l=Math.min(n.y1,e.y1),c=Math.max(n.z0,e.z0),o=Math.min(n.z1,e.z1);return s>=r||a>=l||c>=o?[n]:(i(n.x0,s,n.y0,n.y1,n.z0,n.z1),i(r,n.x1,n.y0,n.y1,n.z0,n.z1),i(s,r,n.y0,n.y1,n.z0,c),i(s,r,n.y0,n.y1,o,n.z1),i(s,r,n.y0,a,c,o),i(s,r,l,n.y1,c,o),t)}const gl=(n,e,t,i)=>{const s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],r=s[0]*e[0]+s[1]*e[1]+s[2]*e[2],a=s[0]**2+s[1]**2+s[2]**2-i*i;if(a>0&&r>0)return null;const l=r*r-a;if(l<0)return null;const c=-r-Math.sqrt(l);return c>0?c:.001};function F_(n,e,t,{log:i=()=>{},mut:s=new Set,pieces:r=0,seam:a=0,fall:l=null,pieceScale:c=1}={}){const o={t:0,joints:new Map,cutProg:new Map,held:null,heldAt:0,opens:new Map,doors:new Map,windows:new Map,tanks:new Map,cablesCut:new Set,breakers:new Map,p:1,kicks:[],removed:[],burned:[],carry:new Set,drag:!1,slide:new Map,anchored:new Set,sparks:[],strain:null,hp:100,hurtT:9,stun:0,peak:null,exit:!1,leaf:new Map,hatchOpen:new Map,plates:new Map,events:[],evN:0,deaths:0,flash:0,ejected:[],partKind:new Map,partSm:new Map},f=(x,M={})=>{const N={t:+o.t.toFixed(2),kind:x,...M};return o.events.push(N),o.evN++,o.events.length>400&&o.events.shift(),i(N),N};if(t.kind==="rapier"&&!n.doorBodies){n.doorBodies=!0;for(const x of n.doors)if(x.kind==="slide"){const M=x.box,N=[(M.x1-M.x0)/2,(M.y1-M.y0)/2,(M.z1-M.z0)/2].map((q,ge)=>q-(ge===1?.006:.004)),O=[(M.x0+M.x1)/2,(M.y0+M.y1)/2,(M.z0+M.z1)/2];n.parts.push({id:M.id,prefab:x.id,kind:"door",shape:"box",h:N,p:O,yaw:0,mass:40,free:!1,mat:"steelDark"});for(const[q,ge]of[-1,1].entries())n.joints.push({id:`${x.id}.rail${q}`,prefab:x.id,a:M.id,b:"world",at:x.along==="z"?[O[0],M.y1-.06,O[2]+ge*(N[2]-.08)]:[O[0]+ge*(N[0]-.08),M.y1-.06,O[2]],strength:1.2,kind:"rail"})}n.statics=n.statics.filter(x=>!(x.kind==="door"&&n.doors.some(M=>M.id===x.door&&M.kind==="slide"))),n.screenBoxes=n.statics.filter(x=>x.kind==="screen").map(x=>({...x,side:(n.prefabOf[x.prefab]||{}).wall}));for(const x of n.screenBoxes){const M=[(x.x1-x.x0)/2,(x.y1-x.y0)/2,(x.z1-x.z0)/2],N=[(x.x0+x.x1)/2,(x.y0+x.y1)/2,(x.z0+x.z1)/2],O=x.side==="W"||x.side==="E",q=O?2:0,ge=x.side==="W"||x.side==="S"?-1:1;n.parts.push({id:x.id,prefab:x.prefab,kind:"monitor",shape:"box",h:M,p:N,yaw:0,mass:Fs.mass,free:!1,mat:"steelDark",side:x.side});for(const[Y,[G,be]]of[[-1,-1],[1,-1],[1,1],[-1,1]].entries()){const se=N.slice();se[q]+=G*(M[q]-.05),se[1]+=be*(M[1]-.05),se[O?0:2]-=ge*M[O?0:2],n.joints.push({id:`${x.id}.mt${Y}`,prefab:x.prefab,a:x.id,b:"world",at:se,strength:Fs.strength,kind:"mount"})}n.joints.push({id:`${x.id}.hook`,prefab:x.prefab,a:x.id,b:"world",at:N.slice(),strength:.5,kind:"hook"})}n.statics=n.statics.filter(x=>x.kind!=="screen"),n.base=n.statics.slice()}const p=t.kind==="rapier"?y_(n):[],d=new Map(p.map(x=>[x.id,x]));n.tiles=p,n.openNiches=[];for(const x of n.statics)x.kind!=="note"&&t.addStatic(x);for(const x of n.parts)t.addPart(x,{fixed:!x.free}),o.partKind.set(x.id,x.kind),o.partSm.set(x.id,Vr[x.kind]??.3);for(const x of n.joints)t.joint(x.id,x.a,x.b,x.at),o.joints.set(x.id,{...x,la:t.has(x.a)?Pn(t.pose(x.a),x.at):null});const h=D_({S:o,C:n,phys:t,ev:f,mut:s}),u=P_({S:o,C:n,phys:t,ev:f,mut:s,cap:r||Math.round((e.budget&&e.budget.pieces||Gt.cap)*c),onSplit:(x,M,N,O)=>{h.split(x,M,N),o.plates.has(x)&&o.plates.delete(x),g(x,O),w(x,O),te(x,O)},onMerge:(x,M)=>h.toFixed(x,M),onBorn:x=>v.eject([x],"рождение"),onWeld:(x,M)=>{o.held&&(o.carry.has(x)||o.carry.has(M))&&Sn()}}),v=v_({S:o,C:n,phys:t,mut:s,ev:f});for(const x of n.parts)x.hinge&&o.leaf.set(x.id,{cab:x.prefab,hinge:x.hinge,p:x.p.slice(),q:[0,0,0,1],h:x.h});function g(x,M){const N=o.leaf.get(x);if(!N)return;o.leaf.delete(x);const O=b(N.hinge,(o.opens.get(N.cab)||{}).open||0),q=Xi(O);for(const ge of M){const Y=t.pose(ge),G=Kt(q,[0,1,2].map(be=>Y.p[be]-N.hinge.at[be]));o.leaf.set(ge,{cab:N.cab,hinge:N.hinge,p:G.map((be,se)=>be+N.hinge.at[se]),q:Ti(q,Y.q),h:t.half(ge)})}}for(const x of n.doors){const M=n.parts.find(N=>N.prefab===x.id&&N.kind==="door");M&&o.slide.set(M.id,{door:x.id,along:x.along,len:x.along==="z"?x.box.z1-x.box.z0:x.box.x1-x.box.x0,p:M.p.slice(),q:[0,0,0,1]})}const m=(x,M)=>{const N=M*(x.len-.1);return[x.p[0]+(x.along==="x"?N:0),x.p[1],x.p[2]+(x.along==="z"?N:0)]};function w(x,M){const N=o.slide.get(x);if(!N)return;o.slide.delete(x);const O=o.doors.get(N.door),q=O.open*(N.len-.1);O.cut=!0;for(const ge of M){const Y=t.pose(ge);o.slide.set(ge,{...N,p:[Y.p[0]-(N.along==="x"?q:0),Y.p[1],Y.p[2]-(N.along==="z"?q:0)],q:Y.q.slice()})}}const P=x=>o.slide.has(x)&&u.jointsOf(x).some(M=>M.kind==="rail"),_=x=>x?x.kind==="static"&&o.doors.has(x.id)?x.id:x.kind==="part"&&P(x.id)?o.slide.get(x.id).door:"":"",b=(x,M)=>Mf(M*Wt.cabAngle*(x.side===0?-1:1)*x.sg*(x.along==="x"?1:-1)),T=x=>o.leaf.has(x)&&u.jointsOf(x).some(M=>M.kind==="hinge"),y=x=>u.jointsOf(x).some(M=>M.kind!=="hinge"),E=x=>{const M=o.leaf.get(x);if(M)return T(x)?M.cab:"";const N=(n.parts.find(O=>O.id===x)||o.pieces.get(x)||{}).prefab;return o.opens.has(N)&&u.jointsOf(x).some(O=>O.kind==="dowel")?N:""};for(const x of n.opens)o.opens.set(x.id,{...x,open:0,want:0});for(const x of n.doors)o.doors.set(x.id,{...x,open:0,want:0});for(const x of n.windows)o.windows.set(x.id,{...x,hp:x.strength,broken:!1});for(const x of n.parts)x.tank&&o.tanks.set(x.id,{id:x.id,...x.tank,heat:0,gone:!1});const L=new Map;for(const x of n.parts)x.lift&&(L.set(x.id,{...x.lift,y:x.lift.y0,want:0,pt:x,stop:""}),t.setKinematic(x.id,!0));const I=x=>x?x.kind==="part"&&L.has(x.id)?x.id:x.kind==="static"&&x.box&&x.box.lift?x.box.lift:"":"";function z(x){const M=L.get(x);return M?bt(x)?(M.want=M.want?0:1,M.stop="",f("lift_go",{id:x,up:!!M.want}),!0):(f("lift_dead",{id:x}),!1):!1}const D=(x,M)=>{const N=x.pt.p,O=x.pt.h;return!!M&&M.x>N[0]-O[0]-.1&&M.x<N[0]+O[0]+.1&&M.z>N[2]-O[2]-.1&&M.z<N[2]+O[2]+.1&&Math.abs(M.y-(x.y+O[1]))<.1};function W(x,M){for(const[N,O]of L){if(!t.has(N)||!bt(N))continue;const q=O.want?O.y1:O.y0;if(Math.abs(q-O.y)<1e-4)continue;const ge=Math.sign(q-O.y)*Math.min(Math.abs(q-O.y),O.speed*x),Y=O.pt.p,G=O.pt.h,be=[Y[0],O.y+ge,Y[2]],se=D(O,M),We=M&&!se&&M.x>Y[0]-G[0]-Tn.r&&M.x<Y[0]+G[0]+Tn.r&&M.z>Y[2]-G[2]-Tn.r&&M.z<Y[2]+G[2]+Tn.r&&M.y<O.y&&M.y+(M.h||Tn.stand)>O.y-G[1]+ge,je=t.bodyOverlaps?t.bodyOverlaps(N,be,[0,0,0,1],at=>at!==N&&(ge<0||o.anchored.has(at))).filter(at=>at.depth>.01):[],Ne=t.overlaps(N,be,[0,0,0,1],at=>{const Ze=n.statics.find(zt=>zt.id===at);return!!Ze&&Ze.kind!=="note"&&!Ze.lift}).filter(at=>at.depth>.01);if(ge<0&&We||je.length||Ne.length){const at=We?"игрок":je.length?je[0].id:Ne[0].id;O.stop!==at&&(O.stop=at,f("lift_blocked",{id:N,by:at}));continue}O.stop="",O.y+=ge,t.moveKinematic(N,be,[0,0,0,1]),se&&(M.y=O.y+G[1],M.vy=0,M.ground=!0),Math.abs(q-O.y)<1e-4&&f("lift_stop",{id:N,up:!!O.want})}}for(const[x,M]of Object.entries(n.nodes))M.kind==="breaker"&&o.breakers.set(x,M.on!==!1);const U=new Set(e.trap?$v(e.trap,n.hatches).danger:[]),K=p_({panels:[...n.panels,...p]}),ie=new Map([...n.panels,...p].map(x=>[x.id,x])),ee=(x,M)=>x.tile?aa(x,M):hc(x,M),Ee=x=>x.tile?ba(x):Ra(x),le=M_({S:o,C:n,room:e,phys:t,ev:f,mut:s,cutter:u});o.openTiles=[],o.filled=new Set,o.hulls=new Map;function _e(){if(t.kind!=="rapier")return;const x=[...o.openTiles.map(Y=>ba(d.get(Y))),...[...o.hulls.values()].map(Y=>Y.through)],M=Y=>["floor","ceil","wall"].includes(Y.kind)?x.reduce((G,be)=>G.flatMap(se=>Sf(se,be)),[Y]):[Y],N=n.base.flatMap(Y=>{const G=M(Y);return G.length===1&&G[0]===Y?[Y]:G.map((be,se)=>({...be,id:`${Y.id}~${se}`,of:Y.id}))}),O=Y=>`${Y.id}:${Y.x0},${Y.x1},${Y.y0},${Y.y1},${Y.z0},${Y.z1}`,q=new Map(n.statics.map(Y=>[Y.id,O(Y)])),ge=new Map(N.map(Y=>[Y.id,O(Y)]));for(const[Y,G]of q)ge.get(Y)!==G&&n.statics.find(be=>be.id===Y).kind!=="note"&&t.removeStatic(Y);for(const Y of N)q.get(Y.id)!==ge.get(Y.id)&&Y.kind!=="note"&&t.addStatic(Y);n.statics=N,n.openNiches=x,B.key=null,v.refresh(),u.refreshStatics(),o.carveN=(o.carveN||0)+1}function pe(x){const M=d.get(x);!M||M.hull||(o.openTiles.includes(x)||o.openTiles.push(x),o.filled.has(x)||(o.filled.add(x),Fe(M)),_e())}function ke(x){const M=o.openTiles.indexOf(x);M>=0&&(o.openTiles.splice(M,1),_e())}function Fe(x){const M=x.side==="F"&&n.cables.some(N=>N.pts.some((O,q)=>q&&!(Math.max(O[0],N.pts[q-1][0])<x.u0||Math.min(O[0],N.pts[q-1][0])>x.u1||Math.max(O[2],N.pts[q-1][2])<x.v0||Math.min(O[2],N.pts[q-1][2])>x.v1)));if(!s.has("nofill"))for(const{part:N,clips:O}of b_(x,M))n.parts.push(N),t.addPart(N,{fixed:!0}),o.partKind.set(N.id,N.kind),o.partSm.set(N.id,Vr[N.kind]??.2),O.forEach((q,ge)=>{const Y={id:`${N.id}.c${ge}`,prefab:x.id,a:N.id,b:"world",at:q,strength:.35,kind:"clip"};Y.la=Pn(t.pose(N.id),q),n.joints.push(Y),o.joints.set(Y.id,Y),t.joint(Y.id,Y.a,"world",q)})}function te(x,M){const N=String(x).split("#")[0],O=n.parts.find(at=>at.id===N);if(!O||O.kind!=="outersheet"||o.windows.has(N))return;const q=n.prefabOf[O.prefab]||{},ge=q.wall||"N",Y=ge==="W"||ge==="E"?2:0,G=Y===2?0:2,be=O.p[Y]-O.h[Y],se=O.p[Y]+O.h[Y],We=O.p[1]-O.h[1],je=O.p[1]+O.h[1],Ne={id:N+".breach",x0:O.p[0]-O.h[0],x1:O.p[0]+O.h[0],y0:We,y1:je,z0:O.p[2]-O.h[2],z1:O.p[2]+O.h[2]};for(const at of M)t.has(at)&&(de(at),o.ejected.push(at),f("ejected",{id:at,window:N}));o.windows.set(N,{id:N,side:ge,a0:be,a1:se,y0:We,y1:je,strength:9,hp:0,broken:!0,hull:!0,at:O.p.slice(),box:Ne,face:O.p[G]}),o.flash=Math.max(o.flash,.3),f("hull_off",{id:N,face:G===0?"x":"z",outer:!0})}function ze(x){const M=d.get(x);if(!M||o.hulls.has(x))return;K.take(x);const N=M.tileOf,O=Gs(M,-.4,.02),q={...O},ge=gr(M);o.hulls.set(x,{id:x,through:q});const Y=M.side==="W"||M.side==="E"?"x":"z",G=Gs(M,-.06,-.02);o.windows.set(x,{id:x,side:M.side,a0:M.u0,a1:M.u1,y0:M.v0,y1:M.v1,strength:9,hp:0,broken:!0,hull:!0,at:[M.x,(M.v0+M.v1)/2,M.z],box:G}),_e();const be="plate:"+x,se=la({...M}),We=[M.x-ge[0]*.3,M.y,M.z-ge[2]*.3];t.addPart({id:be,kind:"plate",shape:"box",h:se,p:We,q:[0,0,0,1],mass:8},{}),o.partKind.set(be,"plate"),o.partSm.set(be,Vr.plate),o.plates.set(be,x),t.release(be),t.velocity(be,ge.map(je=>-je*6)),o.flash=Math.max(o.flash,.25),f("hull_off",{id:x,face:Y,tile:N})}function Ue(x){const M=x.side==="W"||x.side==="E"?2:0,N=M===2?0:2,O=x.face??{W:0,E:n.size[0],S:0,N:n.size[2]}[x.side],q=x.side==="W"||x.side==="S"?1:-1,ge=6;let Y=0;const G=t.bodies().filter(be=>o.anchored.has(be)&&u.jointsOf(be).some(se=>u.jointKind(se)==="seam")).map(be=>({s:t.pose(be),P:u.polyOf(be),bb:t.aabb(be)}));for(let be=0;be<ge;be++)for(let se=0;se<ge;se++){const We=x.a0+(x.a1-x.a0)*(be+.5)/ge,je=x.y0+(x.y1-x.y0)*(se+.5)/ge,Ne=[0,je,0];Ne[M]=We,Ne[N]=O+q*.6;const at=[0,0,0];at[N]=-q,G.some(Ze=>Jr(Pn(Ze.s,Ne),Kt(Xi(Ze.s.q),at),Ze.P,1.1))&&Y++}return Y/(ge*ge)}let Xe=0;function Ve(){if(!(o.t<Xe)){Xe=o.t+.25;for(const x of o.windows.values())if(x.broken){const M=s.has("noseal")?0:Ue(x);x.cover=M;const N=M>=.9;N!==!!x.sealed&&(x.sealed=N,f(N?"sealed":"unsealed",{id:x.id,cover:+M.toFixed(2)}))}}}const Je=(x,M)=>{const N=t.half(x),O=N.map(Y=>2*Y).sort((Y,G)=>G-Y),q=Math.max(M.a1-M.a0,M.y1-M.y0),ge=Math.min(M.a1-M.a0,M.y1-M.y0);return O[1]<q&&O[2]<ge&&!(O[1]>ge&&O[0]>q)},lt=n.size[0]*n.size[1]*n.size[2],Ye=z_({S:o,C:n,ev:f,mut:s,nicheOfPanel:x=>{const M=ie.get(x);return M&&M.face==="+y"?Ee(M):null}}),vt=()=>Ye.powered();let _t=vt();const ct=new Set(n.edges.flat()),bt=x=>!ct.has(x)||_t.has(x),Nt=()=>{const x=_t;_t=vt();for(const M of ct)x.has(M)!==_t.has(M)&&!o.breakers.has(M)&&f(_t.has(M)?"power_on":"power_off",{id:M})},Ot=x=>[...o.joints.values()].some(M=>M.a===x||M.b===x);function pt(x,M="резак"){const N=o.joints.get(x);if(!N)return!1;o.joints.delete(x),o.beads.delete(x),t.unjoint(x),f("joint_cut",{id:x,prefab:N.prefab,why:M});const O=q=>[...o.joints.values()].filter(ge=>ge.a===q||ge.b===q).length;for(const q of[N.a,N.b]){if(q==="world"||!t.has(q))continue;const ge=o.partKind.get(q),Y=ge==="top"?3:1;if(O(q)<Y&&!(t.kind==="rapier"&&u.assembly(q).world)){t.release(q);const G=t.pose(q),be=t.mass(q)||1;if(G&&ge==="leg"&&N.kind==="weld"){const se=n.parts.find(zt=>zt.id===N.a)||{},We=se.p||G.p,je=G.p[0]-We[0],Ne=G.p[2]-We[2],at=Math.hypot(je,Ne)||1,Ze=t.half(q)[1];o.kicks.push({id:q,v:[je/at*be*Wt.legKick,0,Ne/at*be*Wt.legKick],at:[G.p[0],G.p[1]-Ze*.9,G.p[2]]})}G&&ge==="leaf"&&o.kicks.push({id:q,v:[(Math.random()-.5)*be*.4,0,(Math.random()-.5)*be*.4],at:G.p}),f("part_free",{id:q})}}return!0}let tn="";function He(x=!1){if(t.kind!=="rapier")return;const M=`${o.joints.size}:${o.weldN}:${o.splitN}:${o.removed.length}:${o.held}`;if(M===tn&&!x)return;tn=M;for(const q of[...o.joints.values()])(!t.has(q.a)||q.b!=="world"&&!t.has(q.b))&&(o.joints.delete(q.id),o.beads.delete(q.id));const N=new Set,O=new Set;for(const q of o.joints.values())if(!N.has(q.a)){const ge=u.assembly(q.a);for(const Y of ge.ids)N.add(Y),ge.world&&!o.carry.has(Y)&&O.add(Y)}for(const q of O)t.anchor(q,!0);for(const q of o.anchored)!O.has(q)&&t.has(q)&&t.anchor(q,!1);o.anchored=O}function Ke(x){if(!x||!x.ground)return null;let M=null,N=.05;for(const O of o.extra||[])O.id&&t.has(O.id)&&x.x>O.x0-.23&&x.x<O.x1+.23&&x.z>O.z0-.23&&x.z<O.z1+.23&&Math.abs(O.y1-x.y)<N&&(N=Math.abs(O.y1-x.y),M=O.id);return M}function ut(x){const M=t.aabb(x),N=[];if(M)for(const O of t.bodies()){if(O===x)continue;const q=t.aabb(O);q&&Math.abs(q.y1-M.y0)<.035&&M.x0<q.x1&&M.x1>q.x0&&M.z0<q.z1&&M.z1>q.z0&&N.push(O)}return N}function dt(x,M=0){const N=new Map,O=(ge,Y,G)=>{N.has(ge)||N.set(ge,[]),N.get(ge).push({m:Y,at:G})},q=Ke(x);if(q){let ge=Wt.body;for(const G of o.carry)o.drag||(ge+=t.mass(G)||0);let Y=q;for(let G=0;G<6&&Y&&!o.anchored.has(Y);G++)Y=ut(Y)[0];Y&&O(Y,ge*(1+M/Wt.impact),[x.x,x.y,x.z])}for(const ge of t.bodies()){if(o.anchored.has(ge)||o.carry.has(ge))continue;let Y=ge;for(let G=0;G<6&&Y&&!o.anchored.has(Y);G++)Y=ut(Y)[0];Y&&O(Y,t.mass(ge)||0,t.pose(ge).p)}return N}const ne=a||e.budget&&e.budget.seam||Wt.seam;function Ut(x,M=0){const N=dt(x,M),O=[],q=new Set;for(const ge of o.anchored){if(q.has(ge))continue;const Y=u.assembly(ge);for(const se of Y.ids)q.add(se);const G=[...Y.js].filter(se=>u.jointKind(se)==="seam"),be=[...Y.js].filter(se=>se.b==="world").length;for(const se of G){let We=Y.ids,je=1;if(se.b==="world")je=1/be;else{const zt=S=>{const $=new Set([S]),V=[S];let re=!1;for(;V.length;){const fe=V.pop();for(const Z of Y.js)if(!(Z===se||Z.a!==fe&&Z.b!==fe)){if(Z.b==="world"){re=!0;continue}for(const he of[Z.a,Z.b])$.has(he)||($.add(he),V.push(he))}}return{ids:[...$],w:re}},Bt=zt(se.a),Cn=zt(se.b);if(Bt.w===Cn.w)continue;We=Bt.w?Cn.ids:Bt.ids}const Ne=u.worldAt(se);let at=0;const Ze=(zt,Bt)=>{at+=zt*(1+Math.hypot(Bt[0]-Ne[0],Bt[2]-Ne[2])/Wt.arm)};for(const zt of We){Ze(t.mass(zt)||0,t.pose(zt).p);for(const Bt of N.get(zt)||[])Ze(Bt.m,Bt.at)}O.push({j:se,at:Ne,load:at*je,k:at*je/ne})}}return O}let gt=0;function ft(x,M=0){if(!o.beads.size){o.strain=null;return}if(!(o.t<gt&&!M)){gt=o.t+.2,o.strain=null;for(const N of Ut(x,M))N.k>1&&!s.has("strongseam")?(qe(N.at,34),pt(N.j.id,"перегруз"),f("seam_broke",{id:N.j.id,load:Math.round(N.load),cap:ne,at:N.at.map(O=>+O.toFixed(2))}),o.flash=Math.max(o.flash,.12),He(!0)):N.k>Wt.strain&&(qe(N.at,3),(!o.strain||N.k>o.strain.k)&&(o.strain={k:N.k,id:N.j.id,t:o.t}))}}const qe=(x,M)=>{o.sparks.push({at:x.slice(),n:M,t:o.t,seed:o.sparkN=(o.sparkN||0)+1}),o.sparks.length>6&&o.sparks.shift()},Et={...N_,...n.fall||{},...l||{}};function H(x,M){if(!M||M.ground===void 0)return;if(o.stun=Math.max(0,o.stun-x),o.hurtT+=x,o.hurtT>Et.wait&&o.hp<100&&(o.hp=Math.min(100,o.hp+Et.regen*x)),!M.ground){o.peak=o.peak===null?M.y:Math.max(o.peak,M.y);return}if(o.peak===null)return;const N=o.peak-M.y,O=Ke(M);if(o.peak=null,N<.05)return;o.anchored.size&&ft(M,Math.sqrt(28*N));const q=N-Et.safe;if(q<=0||s.has("nofall"))return;const ge=Math.round(q*Et.perM);o.hp=Math.max(0,o.hp-ge),o.hurtT=0,o.stun=Math.min(Et.stunMax,q*Et.stun+.3),o.hurt=1,f("fall",{h:+N.toFixed(2),dmg:ge,hp:Math.round(o.hp),on:O||"пол"}),o.hp<=0&&(o.deaths++,o.hp=100,o.stun=0,o.held&&di(),f("death",{cause:"fall",h:+N.toFixed(2)}),M.respawn&&M.respawn())}function j(x){if(!o.held||s.has("rideheld"))return;const M=Ke(x);if(!M||o.anchored.has(M))return;const N=new Set([M]),O=[M];for(;O.length;){const q=O.pop();if(o.carry.has(q)){Sn(),f("ride_off",{id:q});return}for(const ge of ut(q))!N.has(ge)&&!o.anchored.has(ge)&&(N.add(ge),O.push(ge))}}function k(){if(o.drag)return{speed:.42,jump:.35};if(!o.held)return{speed:1,jump:1};let x=0;for(const M of o.carry)x+=t.mass(M)||0;return{speed:Math.max(.35,1-.45*(o.partSm.get(o.held)??.3)),jump:Math.max(.45,1-x/45)}}function C(x){if(!o.held||o.drag)return!1;o.turn=((o.turn??-1)+1)%3;const M=t.half(o.held),N=[0,1,2].sort((Ze,zt)=>M[zt]-M[Ze]),O=Math.abs(Math.sin(x.yaw))>Math.abs(Math.cos(x.yaw))?[-Math.sign(Math.sin(x.yaw)),0,0]:[0,0,-Math.sign(Math.cos(x.yaw))],q=[0,1,0],ge=[O[1]*q[2]-O[2]*q[1],O[2]*q[0]-O[0]*q[2],O[0]*q[1]-O[1]*q[0]],Y=o.turn===0?[O,ge,q]:o.turn===1?[ge,O,q]:[q,ge,O],G=[];N.forEach((Ze,zt)=>{G[Ze]=Y[zt]}),G[0][0]*(G[1][1]*G[2][2]-G[1][2]*G[2][1])-G[0][1]*(G[1][0]*G[2][2]-G[1][2]*G[2][0])+G[0][2]*(G[1][0]*G[2][1]-G[1][1]*G[2][0])<0&&(G[N[2]]=G[N[2]].map(Ze=>-Ze));const se=(Ze,zt)=>G[zt][Ze],We=se(0,0)+se(1,1)+se(2,2);let je;if(We>0){const Ze=Math.sqrt(We+1)*2;je=[(se(2,1)-se(1,2))/Ze,(se(0,2)-se(2,0))/Ze,(se(1,0)-se(0,1))/Ze,Ze/4]}else if(se(0,0)>se(1,1)&&se(0,0)>se(2,2)){const Ze=Math.sqrt(1+se(0,0)-se(1,1)-se(2,2))*2;je=[Ze/4,(se(0,1)+se(1,0))/Ze,(se(0,2)+se(2,0))/Ze,(se(2,1)-se(1,2))/Ze]}else if(se(1,1)>se(2,2)){const Ze=Math.sqrt(1+se(1,1)-se(0,0)-se(2,2))*2;je=[(se(0,1)+se(1,0))/Ze,Ze/4,(se(1,2)+se(2,1))/Ze,(se(0,2)-se(2,0))/Ze]}else{const Ze=Math.sqrt(1+se(2,2)-se(0,0)-se(1,1))*2;je=[(se(0,2)+se(2,0))/Ze,(se(1,2)+se(2,1))/Ze,Ze/4,(se(1,0)-se(0,1))/Ze]}const Ne=t.pose(o.held),at=Ti(je,Xi(Ne.q));for(const Ze of o.carry){const zt=t.pose(Ze),Bt=Kt(at,[0,1,2].map(Cn=>zt.p[Cn]-Ne.p[Cn]));t.setPose(Ze,Ze===o.held?Ne.p:[0,1,2].map(Cn=>Ne.p[Cn]+Bt[Cn]),Ze===o.held?je:Ti(at,zt.q),!1),Ze===o.held&&t.moveKinematic(Ze,Ne.p,je)}return f("turn",{id:o.held,mode:o.turn}),!0}const X=()=>n.statics.filter(x=>x.kind!=="glass"&&x.kind!=="note"&&!(x.kind==="door"&&(o.doors.get(x.door)||{}).open>.5));function Me(x,M){const N=[M[0]-x[0],M[1]-x[1],M[2]-x[2]],O=Math.hypot(...N);if(O<.001)return!1;const q=N.map(Y=>Y/O);return!!fr(x,q,X(),O-.05)}function de(x){(o.held===x||o.carry&&o.carry.has(x))&&Sn(),t.remove(x),o.removed.push(x),s.has("keepgone")||u.forget(x)}function Ce(x){const M=o.tanks.get(x);if(!M||M.gone)return;const N=t.pose(x),O=N?N.p:[0,0,0];M.gone=!0,M.at=O.slice(),(o.held===x||o.carry.has(x))&&Sn(),de(x);const q=Wt.blast*M.charge,ge=[];for(const Y of t.bodies()){const G=t.pose(Y);if(!G)continue;const be=dr(G.p,O),se=Me(O,G.p)?Wt.cover:1,We=q/(1+be*be)*se;if(be>M.radius||We<.2)continue;const je=be>.001?[(G.p[0]-O[0])/be,(G.p[1]-O[1])/be+.3,(G.p[2]-O[2])/be]:[0,1,0];Ot(Y)||t.release(Y),t.impulse(Y,je.map(Ne=>Ne*We*(t.mass(Y)||1))),ge.push(Y)}for(const[Y,G]of[...o.joints]){const be=u.worldAt(G),se=dr(be,O);q/(1+se*se)*(Me(O,be)?Wt.cover:1)>=G.strength*hl.blastK&&pt(Y,"взрыв")}for(const Y of o.windows.values()){if(Y.broken)continue;const G=dr(Y.at,O);q/(1+G*G)*(Me(O,Y.at)?Wt.cover:1)>=Y.strength*hl.blastK*.8&&De(Y.id,"взрыв")}o.flash=1,o.blast={at:O,K:q,t:o.t},f("explode",{id:x,at:O.map(Y=>+Y.toFixed(2)),hit:ge.length})}function De(x,M){const N=o.windows.get(x);!N||N.broken||(N.broken=!0,N.hp=0,t.setStatic(x,!1),f("window_broken",{id:x,why:M}))}function Te(x){const M=o.doors.get(x);return!M||M.open>=1?!1:(M.want=1,M.manual=!0,f("door_wheel",{id:x,powered:bt(x)}),!0)}function Le(x){const M=o.doors.get(x);return M?M.kind==="sealed"?(f("door_sealed",{id:x}),!1):bt(x)?(M.want=M.want?0:1,f(M.want?"door_open":"door_close",{id:x}),!0):(f("door_dead",{id:x}),!1):!1}function R(x){const M=o.opens.get(x);return M?([...o.leaf].some(([N,O])=>O.cab===x&&T(N)&&y(N))&&f("cab_welded",{id:x}),M.want=M.want?0:1,f(M.want?"cab_open":"cab_close",{id:x}),!0):!1}function A(x){return o.breakers.has(x)?(o.breakers.set(x,!o.breakers.get(x)),f("breaker",{id:x,on:o.breakers.get(x)}),Nt(),!0):!1}let B={key:null,boxes:null};function J(){const x=n.panels.filter(q=>K.view(q.id).plate!=="on").map(q=>q.id),M=x.join(",")+"|"+(o.carveN||0);if(B.key===M)return B.boxes;const N=x.map(q=>Ee(ie.get(q)));let O=n.statics;return N.length&&(O=n.statics.flatMap(q=>q.kind==="floor"||q.kind==="ceil"||q.kind==="wall"?N.reduce((ge,Y)=>ge.flatMap(G=>Sf(G,Y)),[q]):[q])),B={key:M,boxes:O},O}const Q=new Map;for(const x of p)if(!x.hull)for(let M=x.u0+.25;M<x.u1;M+=.5)for(let N=x.v0+.25;N<x.v1;N+=.5)Q.set(`${x.side}:${Math.floor(M/.5)}:${Math.floor(N/.5)}`,x);function xe(x,M,N){const O=x.box.kind;if(!p.length||!["wall","floor","ceil"].includes(O))return x;const q=[0,1,2].map(Ne=>M[Ne]+N[Ne]*x.t),ge=O==="wall"?x.box.side:O==="floor"?"F":"C",[Y,G]=ge==="W"||ge==="E"?[q[2],q[1]]:"SN".includes(ge)?[q[0],q[1]]:[q[0],q[2]],be={W:q[0],E:n.size[0]-q[0],S:q[2],N:n.size[2]-q[2],F:q[1],C:n.size[1]-q[1]}[ge];if(Math.abs(be)>.02)return{...x,box:{...x.box,kind:"truss"},id:"truss"};if("WESN".includes(ge)&&n.portals.find(at=>at.side===ge&&Y>at.a0-.13&&Y<at.a1+.13&&G>at.y0-.02&&G<at.y1+.13))return{...x,box:{...x.box,kind:"gate"},id:"gate"};const se=Q.get(`${ge}:${Math.floor(Y/.5)}:${Math.floor(G/.5)}`);if(!se)return{...x,box:{...x.box,kind:"truss"},id:"truss",shell:O};const We=K.view(se.id);if(We.seated)return{kind:"plate",id:se.id,t:x.t,n:x.n,seated:!0,box:x.box};if(We.plate!=="on")return s.has("rimwall")?x:{...x,box:{...x.box,kind:"truss"},id:"truss"};const je=[0,1,2,3].find(Ne=>!We.bolts[Ne]&&dr(aa(se,Ne),q)<ii.bolt);return je!==void 0?{kind:"bolt",id:se.id,i:je,t:x.t,n:x.n,box:x.box}:{kind:"plate",id:se.id,t:x.t,n:x.n,box:x.box}}function ve(x,M,N=Wt.cutRange){const O=[],q=fr(x,M,J().filter(Y=>Y.kind!=="note").filter(Y=>Y.kind!=="glass"||!(o.windows.get(Y.id)||{}).broken).filter(Y=>!(Y.kind==="door"&&(o.doors.get(Y.door)||{}).open>.5)),N);q&&O.push(xe({kind:"static",id:q.box.prefab||q.box.of||q.box.id,box:q.box,t:q.t,n:q.n},x,M));for(const Y of o.openTiles){const G=d.get(Y+".hull");if(!G)continue;const be=K.view(G.id);if(be.plate!=="on")continue;const se=fr(x,M,[Gs(G,-.01,.012)],N);if(!se)continue;const We=[0,1,2].map(Ne=>x[Ne]+M[Ne]*se.t),je=[0,1,2,3].find(Ne=>!be.bolts[Ne]&&dr(aa(G,Ne),We)<ii.bolt);O.push(je!==void 0?{kind:"bolt",id:G.id,i:je,t:se.t-.001,n:gr(G)}:{kind:"plate",id:G.id,t:se.t-.001,n:gr(G)})}for(const Y of t.bodies()){if(Y===o.held||o.carry.has(Y))continue;const G=t.pose(Y),be=t.poly(Y);if(!be&&wf(x,M,G.p,G.q,t.half(Y))===null)continue;const se=Jr(Pn(G,x),Kt([-G.q[0],-G.q[1],-G.q[2],G.q[3]],M),be||u.polyOf(Y),N);se&&O.push({kind:"part",id:Y,t:se.t,n:Kt(G.q,se.n),cut:se.cut})}for(const Y of o.merged){const G=Jr(Pn(Y,x),Kt([-Y.q[0],-Y.q[1],-Y.q[2],Y.q[3]],M),Y.poly,N);G&&O.push({kind:"static",id:Y.id,box:{kind:"scrap"},t:G.t,n:Kt(Y.q,G.n)})}for(const Y of h.ids()){const G=h.pose(Y);if(!G)continue;const be=wf(x,M,G.p,G.q,k_);be!==null&&be<N&&O.push({kind:"note",id:Y,t:be-.004})}for(const Y of n.panels){const G=K.view(Y.id);if(G.plate==="on"&&!G.seated){for(let We=0;We<4;We++)if(!G.bolts[We]){const je=gl(x,M,hc(Y,We),.06);je!==null&&je<N&&O.push({kind:"bolt",id:Y.id,i:We,t:je-.02})}const be=of(Y),se=fr(x,M,[be],N);se&&O.push({kind:"plate",id:Y.id,t:se.t,n:se.n})}else if(G.seated){const be=fr(x,M,[of(Y)],N);be&&O.push({kind:"plate",id:Y.id,t:be.t,seated:!0})}else for(const be of Ge(Y.id)){const se=gl(x,M,be.at,.1);se!==null&&se<N&&O.push({kind:"cable",id:be.id,panel:Y.id,at:be.at,t:se})}}for(const Y of o.openTiles)if(d.get(Y).side==="F")for(const G of Ge(Y)){const be=gl(x,M,G.at,.1);be!==null&&be<N&&O.push({kind:"cable",id:G.id,panel:Y,at:G.at,t:be})}for(const Y of n.hatches){const G=s.has("nohatch")?0:U_,be={x0:Y.x0-G,x1:Y.x1+G,y0:-.02,y1:.012,z0:Y.z0-G,z1:Y.z1+G},se=fr(x,M,[be],N);se&&O.push({kind:"hatch",id:Y.id,t:se.t,number:Y.number,n:[0,1,0]})}O.sort((Y,G)=>Y.t-G.t);const ge=O[0]||null;return ge&&(ge.at=ge.at||[x[0]+M[0]*ge.t,x[1]+M[1]*ge.t,x[2]+M[2]*ge.t]),ge}function ue(x,M){const N=[-x[2],0,x[0]],O=Math.hypot(...N)||1,q=Math.hypot(...N)<1e-6?[1,0,0]:N.map(Y=>Y/O),ge=[q[1]*x[2]-q[2]*x[1],q[2]*x[0]-q[0]*x[2],q[0]*x[1]-q[1]*x[0]];return[...Array(8).keys()].map(Y=>{const G=Y*bf/2,be=[0,1,2].map(We=>x[We]+M*(Math.cos(G)*q[We]+Math.sin(G)*ge[We])),se=Math.hypot(...be);return be.map(We=>We/se)})}function Ae(x,M,N=Wt.cutRange){o.ray={o:x,d:M};const O=ve(x,M,N);if(O&&O.kind!=="static"&&!((O.kind==="plate"||O.kind==="bolt")&&O.box)||s.has("seethrough"))return O;let q=null;for(const ge of ue(M,.012)){const Y=ve(x,ge,N);Y&&Y.kind==="part"&&Y.t<(O?O.t:99)-.05&&(!q||Y.t<q.t)&&(q=Y)}return q||O}function we(x,M,N=Wt.reach){const O=ve(x,M,N);if(o.held||o.noteHeld||xt(O)||s.has("noaid"))return O;const q=t.bodies().filter(Y=>o.pieces.has(Y)&&Zt(Y)&&Math.min(...t.half(Y))<.08&&dr(t.pose(Y).p,x)<N+.5);let ge=null;if(q.length)for(const Y of ue(M,Wt.aimCone))for(const G of q){const be=t.pose(G),se=Jr(Pn(be,x),Kt(Xi(be.q),Y),u.polyOf(G),N);se&&(!ge||se.t<ge.t)&&!(O&&O.t<se.t-.15)&&(ge={kind:"part",id:G,t:se.t,n:Kt(be.q,se.n),at:x.map((We,je)=>We+Y[je]*se.t)})}return ge||O}const Ge=x=>Ye.exposed(x),$e=x=>{const M=d.get(x);M&&M.hull&&K.loose(x)&&ze(x)};function Re(x,M,N=null,O="cut"){if(O==="weld"&&x&&x.kind==="cable"){const q=Ye.weld(x,M,bt);return q.prog>=1&&Nt(),q.why?"":"кабель"}if(O==="weld"&&!(x&&x.kind==="plate"&&x.seated))return!x&&!o.held||u.weld(x,M).why?"":"сварка";if(!x)return"";if(x=ot(x),x.kind==="bolt"){const q=K.cut(x.id,x.i,M);return q!==null&&q>=1&&(f("bolt_cut",{id:x.id,i:x.i}),$e(x.id)),"болт"}if(x.kind==="plate"){const q=K.view(x.id);if(q.seated)return K.weld(x.id,M)>=1&&(f("panel_weld",{id:x.id}),ke(x.id)),"шов";const ge=q.bolts.findIndex(Y=>!Y);return ge>=0&&K.cut(x.id,ge,M)>=1&&(f("bolt_cut",{id:x.id,i:ge}),$e(x.id)),"болт"}if(x.kind==="cable")return Ye.cutAt(x,M)>=1&&Nt(),"кабель";if(x.kind==="static"){const q=o.windows.get(x.id);return q&&!q.broken?(q.hp-=M,q.hp<=0&&De(q.id,"резак"),"стекло"):""}if(x.kind==="part"){const q=o.tanks.get(x.id);if(q)return q.heat+=M,q.heat>=q.fuse&&Ce(q.id),"баллон";if(o.t-(o.cutT??-9)>.12&&(o.cutLock=null),o.cutT=o.t,o.cutLock&&o.cutLock.has(x.id)&&!s.has("nolock"))return"крепление";const ge=o.evN,Y=()=>{for(const je of o.events.slice(-(o.evN-ge)||o.events.length))if(je.kind==="split"||je.kind==="joint_cut")if(o.cutLock=o.cutLock||new Set,je.kind==="split")for(const Ne of je.into)o.cutLock.add(Ne);else o.cutLock.add(x.id)},G=u.nearJoint(x.id,x.at),be=o.stroke&&o.stroke.id===x.id;if(N&&u.canSplit(x.id)&&(be||!G))return u.stroke(x,N.o,N.d,M),o.evN>ge&&Y(),"деталь";const se=G;if(!se)return"";const We=(o.cutProg.get(se.id)||0)+M*hl.cutRate;return o.cutProg.set(se.id,We),We>=se.strength&&(pt(se.id),u.note("крепление",x.id,{out:se.kind}),N&&Y()),"крепление"}return""}function nt(x){if(!x)return"";const M=x.id;if(x.kind==="static")return o.breakers.has(M)?(A(M),"щиток"):x.box&&x.box.kind==="wheel"?(Te(x.box.door),"штурвал"):I(x)?(z(I(x)),"платформа"):_(x)?(Le(_(x)),"дверь"):o.opens.has(M)?(R(M),"шкаф"):"";if(x.kind==="note")return f("read",{id:M,key:n.prefabOf[M].text}),"запись";if(x.kind==="part"){const N=_(x);if(N)return Le(N),"дверь";const O=E(M);if(O)return R(O),"шкаф"}return""}function Tt(x){if(!x)return"";if(x.kind==="static")return o.breakers.has(x.id)?"breaker":x.box&&x.box.kind==="wheel"?"wheel":I(x)?"lift":o.doors.has(x.id)?o.doors.get(x.id).want?"shut":"open":o.opens.has(x.id)?o.opens.get(x.id).want?"shut":"open":"";if(x.kind==="note")return"read";if(x.kind==="part"){const M=_(x);if(M)return o.doors.get(M).want?"shut":"open";const N=E(x.id);if(N)return o.opens.get(N).want?"shut":"open"}return""}const xt=x=>!!x&&!o.held&&!o.noteHeld&&(x.kind==="note"||x.kind==="plate"&&K.loose(x.id)&&!yt(x.id)||x.kind==="part"&&Zt(x.id)||Jt(x)),Jt=x=>!!x&&x.kind==="static"&&!!x.box&&x.box.kind==="scrap",ot=x=>Jt(x)&&u.thaw(x.id)?{...x,kind:"part",box:void 0}:x,nn=x=>!!x&&(Jt(x)||x.kind==="part"&&u.canSplit(x.id)||x.kind==="bolt"||x.kind==="cable"||x.kind==="plate"&&K.view(x.id).bolts.some(M=>!M)||x.kind==="static"&&o.windows.has(x.id)&&!o.windows.get(x.id).broken||x.kind==="part"&&(o.tanks.has(x.id)||u.nearJoint(x.id,x.at)));function tt(x){if(!x)return null;if(x.kind==="bolt")return{verb:"снять"};if(x.kind==="plate")return x.seated?{verb:"прихватить"}:K.view(x.id).bolts.some(N=>!N)?{verb:"болты",n:K.view(x.id).bolts.filter(N=>!N).length}:{verb:"сорвать"};if(x.kind==="cable")return{verb:"перерезать"};if(x.kind==="note")return null;if(Jt(x))return{verb:"резать"};if(x.kind==="static"){const N=o.windows.get(x.id);return N&&!N.broken?{verb:"разбить"}:{verb:"нет",shell:!!x.box&&["wall","floor","ceil","stub","truss","gate"].includes(x.box.kind)}}if(x.kind==="hatch")return{verb:"нет"};if(o.tanks.has(x.id))return{verb:"взорвётся"};const M=u.nearJoint(x.id,x.at);return M&&!(o.stroke&&o.stroke.id===x.id)?{verb:"снять",j:M}:jt(x.id)?{verb:"сорвать"}:{verb:u.canSplit(x.id)?"резать":"нет"}}function Qt(x){if(!x||x.kind!=="part"||!t.has(x.id))return null;const M=u.assembly(x.id);if(!Zt(x.id)){const N=u.jointsOf(x.id).filter(ge=>ge.kind!=="hook"),O=N.length?N:[...M.js],q=O.length?u.jointKind(O[0]):"";return q?{why:"держится",kind:q,n:O.length}:null}return _n(x.id)?{why:"тяжело"}:null}function mt(x){if(!x)return 0;if(x.kind==="part"&&o.tanks.has(x.id))return o.tanks.get(x.id).heat/o.tanks.get(x.id).fuse;if(o.weld&&x.kind==="part")return o.weld.prog;if(o.stroke&&o.stroke.id===x.id)return o.stroke.prog;if(x.kind==="part"){const M=u.nearJoint(x.id,x.at);return M?(o.cutProg.get(M.id)||0)/M.strength:0}if(x.kind==="cable")return Math.max(o.cutProg.get("cable:"+x.id+":"+x.panel)||0,o.cutProg.get("cweld:"+x.id+":"+x.panel)||0)/Wt.cableCut;if(x.kind==="static"&&o.windows.has(x.id)){const M=o.windows.get(x.id);return 1-M.hp/M.strength}return 0}const yt=x=>{const M=d.get(x);if(!M)return!1;const N=Gs(M,-.05,.06);return[...o.joints.values()].some(O=>O.b==="world"&&u.jointKind(O)==="seam"&&(q=>q[0]>N.x0&&q[0]<N.x1&&q[1]>N.y0&&q[1]<N.y1&&q[2]>N.z0&&q[2]<N.z1)(u.worldAt(O)))},jt=x=>o.screens.has(x)&&!le.mounted(x)&&u.jointsOf(x).every(M=>M.kind==="hook")&&u.jointsOf(x).length>0,Zt=x=>{if(!x||!t.has(x)||L.has(x))return!1;if(jt(x))return!0;const M=u.assembly(x);return!M.world&&(M.ids.length===1||M.piece||!M.bolts)},_n=x=>{const M=u.assembly(x);return M.mass>Wt.lift&&(M.ids.length>1||o.pieces.has(x))&&t.kind==="rapier"},oi=x=>!u.jointsOf(x).length;function ds(x,M){o.held=x,o.turn=-1,o.drag=!M,o.carry=new Set(u.assembly(x).ids);for(const N of o.carry)t.carry(N,!0)}function Sn(){for(const N of o.carry)t.carry(N,!1);const x=o.held,M=o.drag;o.carry=new Set,o.held=null,o.drag=!1,x&&t.has(x)&&!M&&t.setKinematic(x,!1)}function As(x){if(o.noteHeld)return!1;if(o.held)return di();if(!x)return!1;if(x=ot(x),x.kind==="note")return h.take(x.id);if(x.kind==="plate"&&K.loose(x.id)&&yt(x.id))return f("plate_welded",{id:x.id}),!1;if(x.kind==="plate"&&K.loose(x.id)){K.take(x.id);const M=ie.get(x.id),N="plate:"+x.id,O=M.tile||M.face==="+y"||M.face==="-y"?[0,0,0,1]:M.face[1]==="x"?Mf(bf):[0,0,0,1],q=M.tile?la(M):M.face[1]==="y"?[fn.w/2,.012,fn.w/2]:M.face[1]==="x"?[.012,fn.w/2,fn.w/2]:[fn.w/2,fn.w/2,.012];return t.addPart({id:N,kind:"plate",shape:"box",h:q,p:M.tile?[0,1,2].map(ge=>[M.x,M.y,M.z][ge]+gr(M)[ge]*.03):[M.x,M.y+.02,M.z],q:O,mass:M.tile?Math.max(2,ii.mass*(M.u1-M.u0)*(M.v1-M.v0)):3},{}),M.tile&&pe(M.id),o.partKind.set(N,"plate"),o.partSm.set(N,Vr.plate),o.plates.set(N,x.id),f("panel_off",{id:x.id}),ds(N,!0),t.setKinematic(N,!0,s.has("ghostplate")&&M.tile),!0}if(x.kind==="part"&&Zt(x.id)){const M=x.id;if(jt(M)){for(const O of u.jointsOf(M))pt(O.id,"захват");le.calm(M)}const N=_n(M);return ds(M,!N),N||t.setKinematic(M,!0,!!(o.pieces.get(M)||{}).mate&&!s.has("rambo")),f(N?"drag":"grab",{id:M}),!0}return!1}function di(x=null){const M=o.held,N=[...o.carry],O=o.drag;if(!M)return!1;if(Sn(),O)return f("drop",{id:M}),!0;const q=o.plates.get(M);if(q&&!x){const Y=t.pose(M);if(!(ie.get(q)||{}).hull&&K.seat(q,Y.p))return t.remove(M),o.plates.delete(M),f("panel_seat",{id:q}),!0}if(!x&&o.screens.has(M)&&le.seat(M))return!0;o.screens.has(M)&&le.calm(M);const ge=!x&&u.snapPose(M);return ge?(t.setPose(M,ge.p,ge.q,!1),t.velocity(M,[0,0,0]),f("snap",{id:M,to:o.pieces.get(M).mate.id}),!0):(v.eject(N.length?N:[M],"отпущен"),x&&t.velocity(M,x),f(x?"throw":"drop",{id:M}),!0)}function Rs(x,M=1){if(!o.held)return!1;const N=o.held;return di(zv(x,o.partSm.get(N)??.3,M))}function Cs(x){const M=Math.cos(x.pitch),N=[-Math.sin(x.yaw)*M,Math.sin(x.pitch),-Math.cos(x.yaw)*M],O=t.half(o.held)||[.2,.2,.2],q=Math.max(...O),ge=sf.dist+q,Y=Math.max(ge*M,Tn.r+Math.hypot(O[0],O[2])*.75+.05),G=Math.max(x.y+Math.min(...O),x.y+x.eye-sf.drop+N[1]*ge);return[x.x-Math.sin(x.yaw)*Y,G,x.z-Math.cos(x.yaw)*Y]}function Ys(x,M){const N=x.hinge,O=[x.p[0]-N.at[0],x.p[1]-N.at[1],x.p[2]-N.at[2]],q=b(N,M),ge=Kt(q,O);return{p:[N.at[0]+ge[0],N.at[1]+ge[1],N.at[2]+ge[2]],q:Ti(q,x.q||[0,0,0,1])}}function jn(x,M){const N=o.held,O=t.pose(N),q=Cs(M);if(!O)return Sn();const ge=[q[0]-O.p[0],q[2]-O.p[2]],Y=Math.hypot(...ge);if(Y>Wt.dragFar)return f("drop",{id:N,why:"далеко"}),Sn();const G=u.assembly(N).mass,be=Math.min(Wt.drag,Y*4),se=Y>.02?be/Y:0,We=[ge[0]*se-O.v[0],ge[1]*se-O.v[2]],je=Math.hypot(...We)*G/x,Ne=Math.min(1,Wt.dragForce/(je||1));t.impulse(N,[We[0]*G*Ne,0,We[1]*G*Ne])}function Ks(x,M){o.t+=x;for(const G of o.doors.values()){const be=G.open,se=G.box;!G.want&&G.open>.5&&M&&M.x>se.x0-Tn.r&&M.x<se.x1+Tn.r&&M.z>se.z0-Tn.r&&M.z<se.z1+Tn.r&&(G.want=1,f("door_blocked",{id:G.id}));const We=[...o.slide].filter(([je,Ne])=>Ne.door===G.id&&t.has(je)&&P(je));if(We.some(([je])=>u.jointsOf(je).some(Ne=>Ne.kind!=="rail"))&&G.want!==G.open&&(G.want=G.open,f("door_welded",{id:G.id})),G.open+=Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/(G.manual&&!bt(G.id)?Wt.wheel:Wt.doorTime)),be!==G.open)for(const[je,Ne]of We)t.moveKinematic(je,m(Ne,G.open),Ne.q);be>.5!=G.open>.5&&t.setStatic(G.box.id,G.open<=.5)}for(const G of o.opens.values()){const be=G.open+Math.sign(G.want-G.open)*Math.min(Math.abs(G.want-G.open),x/Wt.cabTime),se=[];let We=!1;for(const[je,Ne]of o.leaf)Ne.cab===G.id&&t.has(je)&&T(je)&&(y(je)&&(We=!0),se.push([je,Ne,Ys(Ne,be)]));if(We){G.want=G.open;continue}if(!(M&&be!==G.open&&!s.has("thruleaf")&&se.some(([,je,Ne])=>_c([M.x,Math.max(Ne.p[1]-je.h[1],Math.min(Ne.p[1]+je.h[1],M.y+.6)),M.z],Ne,je.h)<Tn.r-.02))){G.open=be;for(const[je,,Ne]of se)t.moveKinematic(je,Ne.p,Ne.q)}}if(u.idle(),u.calm(),Ve(),He(),W(x,M),j(M),H(x,M),ft(M),n.climb&&M&&!o.exit){const G=n.portals.find(se=>se.id===n.climb.exit),be=G&&{W:-M.x,E:M.x-n.size[0],S:-M.z,N:M.z-n.size[2]}[G.side];G&&be>.2&&M.y>G.y0-.1&&(o.exit=!0,f("exit",{id:G.id}))}o.held&&M&&(o.drag?jn(x,M):t.moveKinematic(o.held,v.hold([o.held,...[...o.carry].filter(G=>G!==o.held)],Cs(M)),null));let N=0,O=0;for(const G of o.windows.values())G.broken&&!G.sealed&&(N+=(G.a1-G.a0)*(G.y1-G.y0)*(1-.8*(G.cover||0)));for(const G of n.portals){const be=o.doors.get(G.id);!be||be.open>.5?O+=(G.a1-G.a0)*(G.y1-G.y0):be.cut&&(O+=.4)}const q=2.4*N*o.p,ge=2.4*O*(1-o.p)*.3;if(o.p=Math.max(0,Math.min(1,o.p+(ge-q)*x*8/lt)),N===0&&o.p<1&&!s.has("nolife")&&(o.p=Math.min(1,o.p+Wt.life*x)),o.flow=q,N>0&&o.p>.02)for(const G of o.windows.values()){if(!G.broken||G.sealed)continue;const be=G.box||n.statics.find(se=>se.id===G.id);for(const se of t.bodies()){if(se===o.held||o.anchored.has(se))continue;const We=t.pose(se),je=[Math.max(be.x0,Math.min(We.p[0],be.x1)),Math.max(be.y0,Math.min(We.p[1],be.y1)),Math.max(be.z0,Math.min(We.p[2],be.z1))],Ne=[je[0]-We.p[0],je[1]-We.p[1]+.25,je[2]-We.p[2]],at=Math.hypot(...Ne)||1,Ze=Wt.pull*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+at*at);Ze<Wt.pullMin||(Ot(se)||t.release(se),t.impulse(se,Ne.map(zt=>zt/at*Ze*x*(t.mass(se)||1))),Math.hypot(je[0]-We.p[0],je[1]-We.p[1],je[2]-We.p[2])<Wt.eject&&Je(se,G)&&(de(se),o.ejected.push(se),f("ejected",{id:se,window:G.id})))}if(M){const se=[G.at[0]-M.x,G.at[2]-M.z],We=Math.hypot(...se)||1,je=Wt.pull*.35*o.p*(G.a1-G.a0)*(G.y1-G.y0)/(1+We*We);M.kx=(M.kx||0)+se[0]/We*je*x,M.kz=(M.kz||0)+se[1]/We*je*x}}for(const G of o.windows.values()){if(G.broken)continue;const be=n.statics.find(se=>se.id===G.id);for(const se of t.bodies()){if(se===o.held)continue;const We=t.pose(se),je=Math.hypot(...We.v),Ne=t.aabb(se);if(je>5&&Ne.x0<be.x1+.05&&Ne.x1>be.x0-.05&&Ne.y0<be.y1&&Ne.y1>be.y0&&Ne.z0<be.z1+.05&&Ne.z1>be.z0-.05){De(G.id,"удар "+se);break}}}for(const G of n.hatches){if(!U.has(G.id)&&!s.has("alltrap"))continue;let be=o.hatchOpen.get(G.id)||0;for(const se of t.bodies()){if(se===o.held)continue;const We=t.pose(se);We.p[0]>G.x0&&We.p[0]<G.x1&&We.p[2]>G.z0&&We.p[2]<G.z1&&We.p[1]<.6&&(be||f("hatch_open",{id:G.id,by:se}),be=Math.max(be,.01),(We.p[1]<-.05||o.t-(o.hatchSeen?.[se]??o.t)>Wt.hatchBurn)&&(de(se),o.burned.push({id:se,hatch:G.id}),o.flash=Math.max(o.flash,.6),f("burned",{id:se,hatch:G.id})),o.hatchSeen=o.hatchSeen||{},se in o.hatchSeen||(o.hatchSeen[se]=o.t))}M&&M.x>G.x0&&M.x<G.x1&&M.z>G.z0&&M.z<G.z1&&M.y<.1&&(be||f("hatch_open",{id:G.id,by:"player"}),be=Math.max(be,.01),o.deaths++,f("death",{cause:"hatch",id:G.id}),M.respawn&&M.respawn()),be&&(be=Math.min(1,be+x/.35)),be&&be>=1&&![...t.bodies()].some(se=>{const We=t.pose(se);return We.p[0]>G.x0&&We.p[0]<G.x1&&We.p[2]>G.z0&&We.p[2]<G.z1})&&o.t-(o.hatchClose?.[G.id]??0)>2&&(o.hatchClose=o.hatchClose||{},o.hatchClose[G.id]=o.t,be=0,f("hatch_close",{id:G.id})),o.hatchOpen.set(G.id,be)}if(M){const G=M.input||{},be=Math.abs(G.forward||0)+Math.abs(G.strafe||0)>.1,se=G.forward||0,We=G.strafe||0,je=Math.sin(M.yaw),Ne=Math.cos(M.yaw),at=[-je*se+Ne*We,-Ne*se-je*We];if(be)for(const Ze of t.bodies()){if(Ze===o.held||(o.partSm.get(Ze)??1)>Wt.light||!oi(Ze))continue;const zt=t.aabb(Ze);if(!zt||zt.y0>M.y+.6||zt.y1<M.y+.02||zt.x0>M.x+.6||zt.x1<M.x-.6||zt.z0>M.z+.6||zt.z1<M.z-.6)continue;const Bt=t.pose(Ze),Cn=Math.max(zt.y0,Math.min(zt.y1,M.y+.3));if(_c([M.x,Cn,M.z],Bt,t.half(Ze),ae(Ze))>Tn.r+.05)continue;const $=Bt.p[0]-M.x,V=Bt.p[2]-M.z,re=Math.hypot($,V)||1,fe=[$/re,V/re];if(fe[0]*at[0]+fe[1]*at[1]<.2)continue;const Z=Bt.v[0]*fe[0]+Bt.v[2]*fe[1];Z<Wt.push&&!s.has("nopush")&&t.velocity(Ze,[Bt.v[0]+fe[0]*(Wt.push-Z),Math.max(Bt.v[1],.3),Bt.v[2]+fe[1]*(Wt.push-Z)])}t.setPlayer({x:M.x,y:M.y,z:M.z,h:M.h||Tn.stand})}const Y=t.step(x);if(le.step(),o.kicks.length)for(const G of o.kicks.splice(0))t.has(G.id)&&t.impulseAt(G.id,G.v,G.at);for(const G of t.bodies()){if(G===o.held||o.carry.has(G)&&!o.drag)continue;const be=t.aabb(G);if(!be||be.x0>-.01&&be.z0>-.01&&be.x1<n.size[0]+.01&&be.z1<n.size[2]+.01&&be.y0>-.06&&be.y1<n.size[1]+.01||v.depth(G)<.02)continue;const se=u.assembly(G);!se.world&&!o.ejected.includes(G)&&v.eject(se.ids,"сеть")}for(const G of t.bodies())t.pose(G).p[1]<-3&&(de(G),f("lost",{id:G}));return o.flash=Math.max(0,o.flash-x*2),Y}function F(x){const M=n.statics.filter(O=>!(O.kind==="glass"&&(o.windows.get(O.id)||{}).broken)&&!(O.kind==="door"&&(o.doors.get(O.door)||{}).open>.5)&&O.kind!=="note"),N=[];if(!s.has("ghost"))for(const O of t.bodies()){if((O===o.held||o.carry.has(O))&&!s.has("rideheld"))continue;const q=t.aabb(O);q&&N.push(...vc(O,t.pose(O),t.half(O),q,x?x.x:0,x?x.z:0,ae(O)))}for(const O of o.merged)O.bb=O.bb||Ie(O),N.push(...vc(O.id,O,null,O.bb,x?x.x:0,x?x.z:0,O.poly.cells?O.poly:O.poly.faces));return o.extra=N,{col:{boxes:M,circles:[]},extra:N,soft:[]}}const ae=x=>{const M=t.poly(x);return M?M.cells?M:M.faces:null};function Ie(x){const M={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9};for(const N of x.poly.faces)for(const O of N.v){const q=hn(x,O);M.x0=Math.min(M.x0,q[0]),M.x1=Math.max(M.x1,q[0]),M.y0=Math.min(M.y0,q[1]),M.y1=Math.max(M.y1,q[1]),M.z0=Math.min(M.z0,q[2]),M.z1=Math.max(M.z1,q[2])}return M}function ye(){return{v:1,room:n.id,t:+o.t.toFixed(3),p:+o.p.toFixed(4),joints:[...o.joints.keys()],cut:[...o.cutProg].map(([x,M])=>[x,+M.toFixed(3)]),panels:[...n.panels.map(x=>x.id),...p.filter(x=>{const M=K.view(x.id);return M.plate!=="on"||M.seated||M.bolts.some(N=>N)}).map(x=>x.id)].map(x=>({id:x,...K.view(x)})),tiles:o.openTiles.slice(),filled:[...o.filled],hulls:[...o.hulls.keys()],screens:le.snapshot(),cables:[...o.cablesCut],cablesNet:Ye.snapshot(),lifts:[...L].map(([x,M])=>[x,+M.y.toFixed(4),M.want]),manual:[...o.doors].filter(([,x])=>x.manual).map(([x])=>x),breakers:[...o.breakers],doors:[...o.doors].map(([x,M])=>[x,M.want]),opens:[...o.opens].map(([x,M])=>[x,M.want]),windows:[...o.windows].filter(([,x])=>x.broken).map(([x])=>x),tanks:[...o.tanks].map(([x,M])=>[x,+M.heat.toFixed(3),M.gone]),hp:Math.round(o.hp),exit:o.exit,cut2:u.snapshot(),notes:h.snapshot(),leaf:[...o.leaf].filter(([x])=>o.pieces.has(x)).map(([x,M])=>[x,M.cab,M.hinge,M.p,M.q]),slide:[...o.slide].filter(([x])=>o.pieces.has(x)),removed:o.removed.slice(),burned:o.burned.slice(),ejected:o.ejected.slice(),plates:[...o.plates],bodies:t.bodies().map(x=>{const M=t.pose(x);return{id:x,p:M.p.map(N=>+N.toFixed(4)),q:M.q.map(N=>+N.toFixed(5)),sleep:M.sleep,free:Zt(x)}})}}function Se(x){if(!x||x.room!==n.id)throw new Error("снимок другой комнаты");o.t=x.t,o.p=x.p;for(const M of[...o.joints.keys()])x.joints.includes(M)||(o.joints.delete(M),t.unjoint(M));o.cutProg=new Map(x.cut);for(const M of x.panels){for(let N=0;N<4;N++)M.bolts[N]&&K.cut(M.id,N,99);M.plate==="off"&&K.take(M.id),M.plate==="off"&&M.seated}for(const M of x.filled||[]){o.filled.add(M),Fe(d.get(M));for(const N of[...o.joints.values()].filter(O=>O.prefab===M))x.joints.includes(N.id)||(o.joints.delete(N.id),t.unjoint(N.id))}o.openTiles=(x.tiles||[]).slice(),_e();for(const M of x.hulls||[])ze(M),t.remove("plate:"+M),o.plates.delete("plate:"+M);le.restore(x.screens);for(const[M,N,O]of x.lifts||[]){const q=L.get(M);q&&(q.y=N,q.want=O,t.moveKinematic(M,[q.pt.p[0],N,q.pt.p[2]],[0,0,0,1]))}for(const M of x.manual||[]){const N=o.doors.get(M);N&&(N.manual=!0)}x.cablesNet?Ye.restore(x.cablesNet):(o.cableBreaks=new Map((x.cables||[]).map(M=>[M,[[0,-.16,0]]])),o.cablesCut=new Set(x.cables)),o.breakers=new Map(x.breakers);for(const[M,N]of x.doors){const O=o.doors.get(M);O&&(O.want=O.open=N,t.setStatic(O.box.id,N<=.5))}for(const[M,N]of x.opens){const O=o.opens.get(M);O&&(O.want=O.open=N)}for(const M of x.windows)(x.hulls||[]).includes(M)||Qe(M);for(const[M,N,O]of x.tanks){const q=o.tanks.get(M);q&&(q.heat=N,q.gone=O)}o.removed=x.removed.slice(),o.burned=x.burned.slice(),o.ejected=x.ejected.slice();for(const M of x.removed)t.has(M)&&t.remove(M);for(const[M,N]of x.plates){const O=x.bodies.find(ge=>ge.id===M),q=ie.get(N);!O||!q||(t.addPart({id:M,kind:"plate",shape:"box",h:q.tile?la(q):q.face[1]==="y"?[fn.w/2,.012,fn.w/2]:q.face[1]==="x"?[.012,fn.w/2,fn.w/2]:[fn.w/2,fn.w/2,.012],p:O.p,q:O.q,mass:3},{}),o.partKind.set(M,"plate"),o.partSm.set(M,Vr.plate),o.plates.set(M,N))}u.restoreBodies(x.cut2);for(const M of x.bodies)t.has(M.id)&&(M.free&&t.release(M.id),t.setPose(M.id,M.p,M.q));u.restoreJoints(x.cut2);for(const M of x.bodies)t.has(M.id)&&t.setPose(M.id,M.p,M.q);h.restore(x.notes),He(!0),x.hp!==void 0&&(o.hp=x.hp),o.exit=!!x.exit;for(const M of[...o.leaf.keys()])t.has(M)||o.leaf.delete(M);for(const M of[...o.slide.keys()])t.has(M)||(o.doors.get(o.slide.get(M).door).cut=!0,o.slide.delete(M));for(const[M,N]of x.slide||[])t.has(M)&&o.slide.set(M,N);for(const[M,N,O,q,ge]of x.leaf||[])t.has(M)&&o.leaf.set(M,{cab:N,hinge:O,p:q,q:ge,h:t.half(M)});Nt(),f("restored",{bodies:x.bodies.length,joints:x.joints.length})}function Qe(x){const M=o.windows.get(x);M&&(M.broken=!0,M.hp=0,t.setStatic(x,!1))}return{S:o,C:n,phys:t,panels:K,danger:U,weld:(x,M)=>u.weld(x,M),cutter:u,notes:h,shell:v,doorOf:_,anchors:He,standing:Ke,seamLoads:Ut,seamCap:ne,fallRule:Et,burden:k,turnHeld:C,grabbable:Zt,heavy:_n,grabInfo:Qt,cutInfo:tt,aimGrip:we,aimWeld:Ae,isScrap:Jt,boltAt:(x,M)=>ee(ie.get(x),M),tiles:p,tileOf:x=>d.get(x),monitors:le,screenOn:x=>bt(x)&&le.on(x),coverOf:Ue,blowHull:ze,letGo:Sn,powered:()=>_t,isOn:bt,aim:ve,cut:Re,use:nt,grab:As,drop:di,throwHeld:Rs,step:Ks,playerCol:F,usable:Tt,canGrab:xt,canCut:nn,progress:mt,explode:Ce,cutJoint:pt,toggleDoor:Le,toggleBreaker:A,toggleCab:R,breakWindow:De,snapshot:ye,restore:Se,exposedCables:Ge,holdPoint:Cs,cableInfo:x=>Ye.info(x,bt),cables:Ye,lifts:L,toggleLift:z,crank:Te,liftOf:I}}const O_={lineH:.085};function jr(n){if(n.attributes.aMkHalf)return n;n.computeBoundingBox();const e=n.boundingBox,t=n.attributes.position.count,i=new Float32Array(t*3),s=new Float32Array(t*3),r=(e.max.x-e.min.x)/2,a=(e.max.y-e.min.y)/2,l=(e.max.z-e.min.z)/2,c=(e.max.x+e.min.x)/2,o=(e.max.y+e.min.y)/2,f=(e.max.z+e.min.z)/2;for(let p=0;p<t;p++)i[p*3]=r,i[p*3+1]=a,i[p*3+2]=l,s[p*3]=c,s[p*3+1]=o,s[p*3+2]=f;return n.setAttribute("aMkHalf",new mn(i,3)),n.setAttribute("aMkMid",new mn(s,3)),n}const Ef=7,Tf=n=>Object.keys(n.attributes).sort().join(",");function B_(n,e=new Set){const t=new Map,i=new Map,s=new WeakMap;let r=!0;function a(_){let b=s.get(_);return b||(b=_.index?_.toNonIndexed():_,s.set(_,b)),b}function l(_,b){let T=t.get(_);if(T&&T.attrs!==Tf(b))return null;if(!T){const y=new vp(16,4096,0,_);y.castShadow=!0,y.receiveShadow=!0,y.frustumCulled=!1,y.perObjectFrustumCulled=!1,y.sortObjects=!1,y.userData.batch=!0,n.add(y),T={bm:y,attrs:Tf(b),geo:new Map,n:0,verts:0,cap:16,vcap:4096},t.set(_,T)}return T}function c(_,b){if(_.n+1>_.cap&&(_.cap*=2,_.bm.setInstanceCount(_.cap)),_.verts+b>_.vcap){for(;_.verts+b>_.vcap;)_.vcap*=2;_.bm.setGeometrySize(_.vcap,0)}}function o(_){if(!_.isMesh||_.isInstancedMesh||_.userData.batch||i.has(_)||Array.isArray(_.material)||!_.geometry)return;const b=_.material.userData&&_.material.userData.mk?jr(a(_.geometry)):a(_.geometry),T=l(_.material,b);if(!T)return;let y=T.geo.get(b);y===void 0?(c(T,b.attributes.position.count),y=T.bm.addGeometry(b),T.geo.set(b,y),T.verts+=b.attributes.position.count):c(T,0);const E=T.bm.addInstance(y);T.n++,i.set(_,{b:T,iid:E,g:b}),e.has("twice")||_.layers.set(Ef)}const f=_=>_.traverse(o);function p(_){const b=i.get(_);if(b){if(b.b.bm.deleteInstance(b.iid),b.b.n--,![...i.values()].some(T=>T!==b&&T.g===b.g)){const T=b.b.geo.get(b.g);T!==void 0&&(b.b.bm.deleteGeometry(T),b.b.geo.delete(b.g),b.b.verts-=b.g.attributes.position.count)}i.delete(_),_.layers.set(0)}}const d=_=>_.traverse(p),h=_=>{for(let b=_;b;b=b.parent)if(!b.visible)return!1;return!0};function u(){if(r){n.updateMatrixWorld();for(const[_,b]of i)b.b.bm.setMatrixAt(b.iid,_.matrixWorld),b.b.bm.setVisibleAt(b.iid,h(_))}}function v(){r=!1;for(const _ of t.values())_.bm.visible=!1;for(const _ of i.keys())_.layers.set(0)}function g(){r=!0;for(const _ of t.values())_.bm.visible=!0;if(!e.has("twice"))for(const _ of i.keys())_.layers.set(Ef);u()}const m=()=>r?[...i.keys()].filter(_=>_.layers.isEnabled(0)).length:0;return{adopt:f,drop:d,sync:u,off:v,on:g,stats:()=>({batches:[...t.values()].filter(_=>_.n>0).length,members:i.size,doubled:m()}),has:_=>i.has(_)}}const Ma={plate:.006,bevel:.0026,minV:.2},Af=["vent","handle","label","screen"],Kd=8,wc=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Xc={W:["x",1,"z","y"],E:["x",-1,"z","y"],S:["z",1,"x","y"],N:["z",-1,"x","y"],F:["y",1,"x","z"],C:["y",-1,"x","z"]};function es(n,e,t,i,s,r,a){const[l,c,o,f]=Xc[n.side],p={x:n.x,y:n.y,z:n.z}[l],d={},h=p+c*r,u=p+c*a;return d[l+"0"]=Math.min(h,u),d[l+"1"]=Math.max(h,u),d[o+"0"]=e,d[o+"1"]=t,d[f+"0"]=i,d[f+"1"]=s,d}const bs=(n,e,t,i)=>n.slab(e,t.x0,t.y0,t.z0,t.x1,t.y1,t.z1,i),G_=["wall","ceil","floor"];function Rf(n){const e={};for(const t of G_)n[t]&&(e["mk_plate_"+t]=["mk_plate_"+t,n[t][1]]);return e}function H_(n,e){const[t,i,s,r]=Xc[n.side],a=Ma.plate,l=Ma.bevel,c=i>0?e[t+"0"]:e[t+"1"],o=e[s+"0"],f=e[s+"1"],p=e[r+"0"],d=e[r+"1"],h=(E,L,I)=>{const z={x:0,y:0,z:0};return z[s]=E,z[r]=L,z[t]=c+i*I,[z.x,z.y,z.z]},u=[h(o,p,0),h(f,p,0),h(f,d,0),h(o,d,0)],v=[h(o+l,p+l,a),h(f-l,p+l,a),h(f-l,d-l,a),h(o+l,d-l,a)],g=[[v[0],v[1],v[2],v[3]],[u[0],u[1],v[1],v[0]],[u[1],u[2],v[2],v[1]],[u[2],u[3],v[3],v[2]],[u[3],u[0],v[0],v[3]]],m=[],w=[],P={x:0,y:0,z:0};P[t]=i;const _=(E,L)=>[E[0]-L[0],E[1]-L[1],E[2]-L[2]],b=(E,L)=>[E[1]*L[2]-E[2]*L[1],E[2]*L[0]-E[0]*L[2],E[0]*L[1]-E[1]*L[0]],T=[(v[0][0]+v[2][0])/2,(v[0][1]+v[2][1])/2,(v[0][2]+v[2][2])/2];for(const E of g){let L=b(_(E[1],E[0]),_(E[2],E[0]));const I=[(E[0][0]+E[2][0])/2,(E[0][1]+E[2][1])/2,(E[0][2]+E[2][2])/2],z=_(I,[T[0]-P.x*a,T[1]-P.y*a,T[2]-P.z*a]);let D=[0,1,2,0,2,3];L[0]*z[0]+L[1]*z[1]+L[2]*z[2]<0&&(D=[0,2,1,0,3,2],L=L.map(U=>-U));const W=Math.hypot(...L)||1;for(const U of D)m.push(...E[U]),w.push(L[0]/W,L[1]/W,L[2]/W)}const y=new pn;return y.setAttribute("position",new Pt(m,3)),y.setAttribute("normal",new Pt(w,3)),y}function V_(n,e,t,i){const s=t.x1-t.x0,r=t.y1-t.y0,a=t.z1-t.z0,l=(t.x0+t.x1)/2,c=(t.y0+t.y1)/2,o=(t.z0+t.z1)/2,f=H_(i,t),p=f.attributes.position.count,d=new Float32Array(p*3),h=new Float32Array(p*3);for(let u=0;u<p;u++)d.set([s/2,r/2,a/2],u*3),h.set([l,c,o],u*3);f.setAttribute("aMkHalf",new mn(d,3)),f.setAttribute("aMkMid",new mn(h,3)),n.add("mk_plate_"+e,f)}function W_(n,e=0,t=.35){if(!"WESN".includes(n.side)||n.hull||wc(n.id+":"+e)>=t)return null;const s=Af[Math.floor(wc(n.id+"#"+e)*Af.length)];return s==="screen"&&n.v0<1.2?"label":s==="handle"&&n.v0>1.6?"vent":s}function X_(n,{tiles:e=[],open:t=new Set,dado:i=.9,seed:s=0,density:r=.35,screens:a=null,keepOpen:l=!1,gap:c=.01}={}){const o=Ma.plate,f=c,p={plates:0,vent:0,handle:0,label:0,screen:0};let d=0;for(const h of e){if(h.hull||t.has(h.id)&&!l)continue;const u="WESN".includes(h.side),v=u?Math.max(h.v0,i+.03):h.v0,g=h.v1;if(g-v<Ma.minV)continue;const m=u?"wall":h.side==="C"?"ceil":"floor";V_(n,m,es(h,h.u0+f,h.u1-f,v+f,g-f,0,o),h),p.plates++;const w=u&&v===h.v0?W_(h,s,r):null;if(!w)continue;const P=(h.u0+h.u1)/2,_=(v+g)/2,b=h.u1-h.u0-.16,T=g-v-.16;if(w==="vent"){bs(n,"steelDark",es(h,P-b/2+.03,P+b/2-.03,_-T*.3,_+T*.3,o-.004,o+.001),{bevel:0});for(let y=0;y<5;y++){const E=_-T*.3+(y+.5)*T*.6/5;bs(n,"steel",es(h,P-b/2+.04,P+b/2-.04,E-.009,E+.009,o,o+.012),{bevel:.003})}for(const y of[-1,1])bs(n,"steel",es(h,P+y*(b/2-.015)-.015,P+y*(b/2-.015)+.015,_-T*.32,_+T*.32,o,o+.016),{bevel:.004})}else if(w==="handle"){const y=P+b*.35;for(const E of[-1,1])bs(n,"steelDark",es(h,y-.015,y+.015,_+E*.09-.015,_+E*.09+.015,o,o+.035),{bevel:.004});bs(n,"steel",es(h,y-.012,y+.012,_-.11,_+.11,o+.03,o+.05),{bevel:.006})}else if(w==="label"){const y=h.u0+.12+.11,E=g-.12-.05,L=wc(h.id+"c")<.5?"yellow":"white";bs(n,L,es(h,y-.11,y+.11,E-.045,E+.045,o,o+.003),{bevel:.0012});for(const I of[-1,1])bs(n,"steelDark",es(h,y+I*.09-.006,y+I*.09+.006,E-.006,E+.006,o+.003,o+.006),{bevel:0})}else if(w==="screen"&&a){const y=Math.min(.34,b),E=Math.min(.2,T);bs(n,"steelDark",es(h,P-y/2-.02,P+y/2+.02,_-E/2-.02,_+E/2+.02,o,o+.02),{bevel:.004}),n.add("mk_screen",a.quad(h,P,_,y,E,o+.021,d++%Kd))}else continue;p[w]++}return p}function q_(n,{lang:e="ru"}={}){const a=typeof document<"u"?document.createElement("canvas"):null;a&&(a.width=512,a.height=256);const l=a?new to(a):null;l&&(l.colorSpace=kn,l.minFilter=Xn,l.generateMipmaps=!1);const c=new us({map:l,color:16777215,toneMapped:!1});c.userData.unlit=!0,c.userData.noShadow=!0,c.userData.mkName="screen";const o=e==="en"?{p:"PRESS",pw:"POWER",t:"TIME",tmp:"TEMP"}:{p:"ДАВЛ",pw:"ПИТ",t:"ВРЕМЯ",tmp:"ТЕМП"};function f(d,h){if(!a)return;const u=a.getContext("2d");u.fillStyle="#041015",u.fillRect(0,0,512,256);const v=h&&h.pressure!==void 0?h.pressure:101,g=h&&h.power!==void 0?h.power:1;for(let m=0;m<Kd;m++){const w=m%4*128,P=Math.floor(m/4)*128,_=m%4,b=.5+.5*Math.sin(d*.7+m);u.strokeStyle="rgba(120,220,230,0.35)",u.strokeRect(w+4,P+4,120,120),u.fillStyle="#7fe3ea",u.font="600 15px monospace";const T=[[o.p,`${(+v).toFixed(0)} kPa`],[o.pw,g?"OK":"--"],[o.t,new Date(d*1e3).toISOString().slice(14,19)],[o.tmp,`${(4+2*b).toFixed(1)}°`]],[y,E]=T[_];u.fillText(y,w+12,P+30),u.font="700 26px monospace",u.fillStyle=_===1&&!g?"#ff5a3a":"#bff6f8",u.fillText(E,w+12,P+66),u.fillStyle="rgba(127,227,234,0.5)";for(let L=0;L<12;L++){const I=6+22*(.5+.5*Math.sin(d*1.3+L*.8+m));u.fillRect(w+12+L*9,P+128-14-I,6,I)}}l.needsUpdate=!0}let p=-1;return{mat:c,quad(d,h,u,v,g,m,w){const P=new Hi(1,1),[_,b,T,y]=Xc[d.side],E={x:d.x,y:d.y,z:d.z}[_],L=w%4/4,I=1-(Math.floor(w/4)+1)/2,z=P.attributes.uv;for(let Ee=0;Ee<z.count;Ee++)z.setXY(Ee,L+z.getX(Ee)/4,I+z.getY(Ee)/2);const D=new qt,W={x:new oe(1,0,0),y:new oe(0,1,0),z:new oe(0,0,1)},U=W[T].clone().multiplyScalar(v),K=W[y].clone().multiplyScalar(g),ie=W[_].clone().multiplyScalar(b);ie.clone().cross(U).dot(K)<0&&U.negate();const ee={x:0,y:0,z:0};return ee[T]=h,ee[y]=u,ee[_]=E+b*m,D.makeBasis(U,K,ie).setPosition(ee.x,ee.y,ee.z),P.applyMatrix4(D),P},tick(d,h){d-p<.5||(p=d,f(d,h))}}}const xl={move:.012,turn:.02};function $_(n,e=new Set){const t=new Map;let i=0;const s=r=>{i++,n(r[0],r[2])};return{see(r,a){const l=t.get(r);if(!a){l&&(t.delete(r),e.has("stillshadow")||s(l.p));return}if(!l){t.set(r,{p:a.p.slice(),q:a.q.slice()}),e.has("stillshadow")||s(a.p);return}const c=Math.hypot(a.p[0]-l.p[0],a.p[1]-l.p[1],a.p[2]-l.p[2]),o=1-Math.abs(a.q[0]*l.q[0]+a.q[1]*l.q[1]+a.q[2]*l.q[2]+a.q[3]*l.q[3]);c<xl.move&&o<xl.turn*xl.turn/8||(e.has("stillshadow")||(s(l.p),c>.5&&s(a.p)),l.p=a.p.slice(),l.q=a.q.slice())},sweep(r){for(const a of[...t.keys()])if(!r(a)){const l=t.get(a);t.delete(a),e.has("stillshadow")||s(l.p)}},touched:()=>i}}const rn={bevel:0},Gn=Math.PI/2,Sc=new Rn,Yo=new Rn,vl=new oe,Y_={wood:9071173,orange:13132830,teal:3112838,white:14276559,steel:11910338,steelDark:4869458,pad:10129258,copper:11036474,yellow:13672480,glass:10470616,O2:3108792,N2:3948356,H2:12071978};function cn(n,e,t){Bs(e[2],n.quaternion),t&&n.quaternion.multiply(Sc.set(t[0],t[1],t[2],t[3])),ni(e[0],e[1],e[2],n.position)}function Ar(n,e,t){const i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new to(i);return s.colorSpace=kn,s.anisotropy=4,s}function Cf(n,e,t,i){const r=Math.round(e*256),a=Math.round(t*256);return Ar(r,a,(l,c,o)=>{if(l.fillStyle=i?"#06121a":"#020304",l.fillRect(0,0,c,o),!i||!n)return;const f=O_.lineH*256,p=Math.round(f*.72);l.font=`600 ${p}px ui-monospace, Menlo, monospace`,l.textBaseline="top",l.fillStyle="#ffcf6a",l.fillText(n.title,10,6),l.fillStyle="#9fe3e6",(n.rows||[]).forEach((d,h)=>l.fillText(d,10,6+f*(h+1))),l.fillStyle="rgba(160,230,255,0.05)";for(let d=0;d<o;d+=4)l.fillRect(0,d,c,1)})}function K_(n,e){return Ar(Math.round(n*200),Math.round(e*200),(t,i,s)=>{t.fillStyle="#05070a",t.fillRect(0,0,i,s),t.strokeStyle="rgba(190,215,230,0.55)",t.lineWidth=1.5;const r=[i*.56,s*.54];for(let a=0;a<14;a++){const l=a/14*Math.PI*2+Math.sin(a*5)*.2;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[0]+Math.cos(l)*i*.7,r[1]+Math.sin(l)*i*.7),t.stroke()}for(const a of[.08,.17])t.beginPath(),t.arc(r[0],r[1],i*a,0,7),t.stroke()})}function J_(n){return Ar(256,360,(e,t,i)=>{e.fillStyle="#e8e0c8",e.fillRect(0,0,t,i),e.fillStyle="rgba(80,60,30,0.15)";for(let l=0;l<18;l++)e.fillRect(14,30+l*18,t-28,1);e.fillStyle="#2a2a33",e.font="15px Georgia, serif";const s=String(n||"").split(" ");let r="",a=34;for(const l of s){const c=r?r+" "+l:l;if(e.measureText(c).width>t-30){if(e.fillText(r,16,a),a+=18,r=l,a>i-12)break}else r=c}a<=i-12&&e.fillText(r,16,a)})}function j_(n){return Ar(256,256,(e,t,i)=>{e.fillStyle="#4a4d52",e.fillRect(0,0,t,i),e.strokeStyle="#c9a227",e.lineWidth=10,e.strokeRect(12,12,t-24,i-24),e.fillStyle="#d8b030",e.font="bold 92px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function Z_(n,e,{scene:t,lang:i="ru",tier:s={},mut:r=new Set,mk:a=null}={}){const l=po[n.kit],[c,o,f]=n.size,p=e.texts[i]||e.texts.ru,d=ev([0,0,0],[c,o,f]),h={lamp:Ui(13624063,3.2),lampWarm:Ui(16765600,3),emerg:Ui(16722458,2.6),glowWarm:Ui(16756832,4),lampOff:new bn({color:1776671,roughness:.6,metalness:.2})},u=r.has("nichelamp")?{emissive:2303788,emissiveIntensity:1}:{},v={niche:new bn({color:9080982,roughness:.65,metalness:.3,...u}),nicheFrame:new bn({color:11055288,roughness:.45,metalness:.5})},g={...a?{}:tv(d),lamp:h.lamp,emerg:h.emerg,glowWarm:h.glowWarm,...v},m=a?a.levelMats():null,w=a?{tints:{...a.tints,...Rf(a.tints)}}:{};m&&Object.assign(g,m);const P=a?q_(n.id,{lang:i}):null;if(a){for(const[S,$]of Object.entries(Rf(a.tints)))g[S]=g[a.tints[S.slice(9)][0]];g.mk_screen=P.mat}let _=null;const b=new Os,T=B_(b,r);b.userData.room=n.id,t.add(b);const y=[],E=new fi(w),L=n.hatches.map(S=>({x0:S.x0,x1:S.x1,y0:-.36,y1:.001,z0:S.z0,z1:S.z1,id:S.id})),I=S=>[...n.portals.filter($=>$.side===S).map($=>({a0:$.a0,a1:$.a1,y0:$.y0,y1:$.y1})),...n.windows.filter($=>$.side===S).map($=>({a0:$.a0,a1:$.a1,y0:$.y0,y1:$.y1}))],z=l.dado,D=(n.base||n.statics).filter(S=>["floor","ceil","wall","stub"].includes(S.kind));let W=null;function U(S){const $=S&&S.S,V=$?$.openTiles.map(S.tileOf):[],re=new fi(w);fi.holes=[...n.niches.map(Z=>({...Z})),...L,...V.map(Z=>({...ba(Z),id:Z.id})),...$?[...$.hulls.values()].map(Z=>({...Z.through,id:Z.id})):[]];try{for(const Z of D)Z.kind==="floor"||Z.kind==="stub"&&Z.id.endsWith("_floor")?re.slab("floor",Z.x0,Z.y0,Z.z0,Z.x1,Z.y1,Z.z1,{bevel:0}):Z.kind==="ceil"||Z.kind==="stub"&&Z.id.endsWith("_ceil")?re.slab("ceil",Z.x0,Z.y0,Z.z0,Z.x1,Z.y1,Z.z1,{bevel:0}):(Z.kind==="wall"||Z.kind==="stub")&&re.slab("wall",Z.x0,Z.y0,Z.z0,Z.x1,Z.y1,Z.z1,{bevel:0})}finally{fi.holes=null}a&&!r.has("noplates")&&(_=X_(re,{tiles:n.tiles||[],open:new Set(V.map(Z=>Z.id)),dado:z,seed:[...n.id].reduce((Z,he)=>Z*31+he.charCodeAt(0)>>>0,7)%1e3,density:r.has("nodress")?0:.35,screens:P,keepOpen:r.has("dresskeep"),gap:ii.gap}));for(const[Z,he,Pe,Oe]of[["W","x",.012,f],["E","x",c-.012,f],["S","z",.012,c],["N","z",f-.012,c]]){const me=V.filter(et=>et.side===Z).map(et=>({a0:et.u0+.02,a1:et.u1-.02,y0:0,y1:9,v0:et.v0,v1:et.v1})),ce=et=>{const At=et.sort((rt,It)=>rt.a0-It.a0),Lt=[];for(const rt of At){const It=Lt[Lt.length-1];It&&rt.a0<=It.a1+.02?(It.a1=Math.max(It.a1,rt.a1),It.y1=Math.max(It.y1,rt.y1)):Lt.push({...rt})}return Lt},Be=I(Z).filter(et=>et.y0<z).map(et=>({...et,a0:et.a0-.1,a1:et.a1+.1,y0:0,y1:z+.1})),it=(et,At,Lt)=>ce([...et,...me.filter(rt=>rt.v0<Lt&&rt.v1>At)]);re.wall("wallDark",he,Pe,0,Oe,.08,z,.024,it(Be,.08,z)),re.wall("steelDark",he,Pe,0,Oe,0,.08,.03,it(Be.map(et=>({...et,y1:.2})),0,.08)),re.wall("steel",he,Pe,0,Oe,z,z+.03,.03,it(I(Z).filter(et=>et.y0<z+.03).map(et=>({...et,a0:et.a0-.12,a1:et.a1+.12,y0:0,y1:9})),z,z+.03))}for(const Z of V){const he=ba(Z),Pe=gr(Z),Oe=.012,me=S.tileOf(Z.id+".hull"),ce=me&&$.hulls.has(me.id);for(const[Mt,yn]of[["x",0],["y",1],["z",2]]){const Zn=he[Mt+"0"],gn=he[Mt+"1"],hi=(Yi,hs)=>{const ps={...he};ps[Mt+"0"]=Yi,ps[Mt+"1"]=hs,re.slab("niche",ps.x0,ps.y0,ps.z0,ps.x1,ps.y1,ps.z1,{bevel:0})};if(Pe[yn]){const Yi=Pe[yn]>0?Zn:gn;ce||hi(Yi-Oe/2,Yi+Oe/2)}else hi(Zn,Zn+Oe),hi(gn-Oe,gn)}if(me&&!ce){const Mt=Gs(me,.004,.02);re.slab("steel",Mt.x0,Mt.y0,Mt.z0,Mt.x1,Mt.y1,Mt.z1,{bevel:0})}const Be=Pe.findIndex(Mt=>Mt),it="xyz"[Be],et=Pe[Be]>0?he[it+"1"]:he[it+"0"],At=["x","y","z"].filter(Mt=>Mt!==it),Lt=.04,rt=.035,It=(Mt,yn,Zn)=>{const gn={...he};gn[it+"0"]=Pe[Be]>0?et-rt:et,gn[it+"1"]=Pe[Be]>0?et:et+rt,gn[Mt+"0"]=yn,gn[Mt+"1"]=Zn,re.slab("nicheFrame",gn.x0,gn.y0,gn.z0,gn.x1,gn.y1,gn.z1,{bevel:0})};for(const Mt of At)It(Mt,he[Mt+"0"]+Oe,he[Mt+"0"]+Oe+Lt),It(Mt,he[Mt+"1"]-Oe-Lt,he[Mt+"1"]-Oe);if(!Pe[1]&&r.has("nichelamp")){const Mt={...he},yn=At.find(Zn=>Zn!=="y");Mt.y0=he.y1-Oe-.016,Mt.y1=he.y1-Oe,Mt[yn+"0"]=he[yn+"0"]+.05,Mt[yn+"1"]=he[yn+"1"]-.05,Mt[it+"0"]=Pe[Be]>0?et-.05:et+.03,Mt[it+"1"]=Pe[Be]>0?et-.03:et+.05,re.slab("lamp",Mt.x0,Mt.y0,Mt.z0,Mt.x1,Mt.y1,Mt.z1,{bevel:0})}}const fe=re.build(g);fe.userData.room=n.id;for(const Z of fe.children)Z.name.startsWith("mk_plate_")&&(Z.renderOrder=-1);W&&(b.remove(W),W.traverse(Z=>{Z.isMesh&&Z.geometry.dispose()})),W=fe,b.add(fe)}U(null);for(let S=l.beam/2;S<c;S+=l.beam)E.box("steelDark",S,o-.06,f/2,.14,.12,f,rn);E.pipe("steel",[.25,o-.22,.2],[.25,o-.22,f-.2],.05,{seg:10}),E.pipe("copper",[.42,o-.18,.2],[.42,o-.18,f-.2],.03,{seg:8});for(const S of n.portals){const re=(S.a0+S.a1)/2,fe=S.a1-S.a0,Z=(Pe,Oe,me,ce)=>{if(S.along==="z"){const Be=S.side==="W"?.025:c-.025;E.box("orange",Be,Oe,Pe,.05,ce,me,rn)}else{const Be=S.side==="S"?.025:f-.025;E.box("orange",Pe,Oe,Be,me,ce,.05,rn)}};Z(S.a0-.12/2,(S.y0+S.y1)/2,.12,S.y1-S.y0),Z(S.a1+.12/2,(S.y0+S.y1)/2,.12,S.y1-S.y0),Z(re,S.y1+.12/2,fe+2*.12,.12);const he=S.along==="z"?[S.side==="W"?.03:c-.03,S.y0+.3,S.a0-.3]:[S.a0-.3,S.y0+.3,S.side==="S"?.03:f-.03];E.box("emerg",he[0],he[1],he[2],S.along==="z"?.02:.2,.05,S.along==="z"?.2:.02,rn)}for(const S of n.windows){const V=S.side==="W"||S.side==="E"?"z":"x",re={W:0,E:c,S:0,N:f}[S.side],fe=S.side==="W"||S.side==="S"?1:-1,Z=.04,he=(S.a0+S.a1)/2,Pe=S.a1-S.a0,Oe=(me,ce,Be,it)=>V==="z"?E.box("steel",re+fe*Z/2,ce,me,Z,it,Be,rn):E.box("steel",me,ce,re+fe*Z/2,Be,it,Z,rn);Oe(S.a0-.06/2,(S.y0+S.y1)/2,.06,S.y1-S.y0+2*.06),Oe(S.a1+.06/2,(S.y0+S.y1)/2,.06,S.y1-S.y0+2*.06),Oe(he,S.y0-.06/2,Pe+2*.06,.06),Oe(he,S.y1+.06/2,Pe+2*.06,.06),Oe(he,S.y0-.1,Pe+.3,.05)}for(const S of n.statics)S.kind==="screen"&&E.slab("steelDark",S.x0-(S.x1-S.x0>.2?.03:0),S.y0-.03,S.z0-(S.z1-S.z0>.2?.03:0),S.x1+(S.x1-S.x0>.2?.03:0),S.y1+.03,S.z1+(S.z1-S.z0>.2?.03:0),rn),S.kind==="cabinet"&&E.slab(S.mat,S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,rn);for(const S of n.parts)if(S.hinge){const $=S.hinge,V=$.sg;((fe,Z,he)=>{for(const Pe of $.ys){const Oe=($.along==="x"?$.at[0]:$.at[2])+fe,me=$.along==="x"?$.at[2]:$.at[0],ce=me-V*.036,Be=ce+V*he;$.along==="x"?E.slab("steel",Oe-Z/2,$.at[1]+Pe-.05,Math.min(ce,Be),Oe+Z/2,$.at[1]+Pe+.05,Math.max(ce,Be),rn):E.slab("steel",Math.min(ce,Be),$.at[1]+Pe-.05,Oe-Z/2,Math.max(ce,Be),$.at[1]+Pe+.05,Oe+Z/2,rn)}})($.side===0?-.006:.006,.012,.04)}for(const S of n.joints)S.kind==="rivet"&&E.box("steelDark",S.at[0],S.at[1],S.at[2],.05,.05,.05,rn);for(const S of n.fixtures)E.box("steelDark",S.x,S.y-.04,S.z,S.w+.1,.08,S.l+.1,rn);const K=new Set(n.keys.map(S=>S.id)),ie=new Map,ee=S=>{const $=K.has(S.id)?S.id:K.has(S.prefab)?S.prefab:null;if(!$)return E;ie.has($)||ie.set($,new fi(w));const V=ie.get($),re=.002;return{slab:(fe,Z,he,Pe,Oe,me,ce,Be)=>{E.slab(fe,Z,he,Pe,Oe,me,ce,Be),V.slab(fe,Z-re,he-re,Pe-re,Oe+re,me+re,ce+re,Be)}}};for(const S of n.statics){const $=ee(S);if(S.kind==="shelf"&&E.slab(S.mat||"steel",S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,{bevel:.006}),S.kind==="button"&&($.slab("steelDark",S.x0+.03,S.y0,S.z0+.03,S.x1-.03,S.y1-.1,S.z1-.03,rn),$.slab("red",S.x0,S.y1-.1,S.z0,S.x1,S.y1,S.z1,rn)),S.kind==="wheel"){const V=[S.x1-S.x0,S.y1-S.y0,S.z1-S.z0],re=V.indexOf(Math.min(...V)),[fe,Z]=[0,1,2].filter(it=>it!==re),he=[S.x0,S.y0,S.z0],Pe=[S.x1,S.y1,S.z1],Oe=.035,me=(it,et,At,Lt)=>{const rt=he.slice(),It=Pe.slice();rt[fe]=it,It[fe]=et,rt[Z]=At,It[Z]=Lt,$.slab("yellow",rt[0],rt[1],rt[2],It[0],It[1],It[2],rn)},ce=(he[fe]+Pe[fe])/2,Be=(he[Z]+Pe[Z])/2;me(he[fe],Pe[fe],he[Z],he[Z]+Oe),me(he[fe],Pe[fe],Pe[Z]-Oe,Pe[Z]),me(he[fe],he[fe]+Oe,he[Z],Pe[Z]),me(Pe[fe]-Oe,Pe[fe],he[Z],Pe[Z]),me(ce-.012,ce+.012,he[Z],Pe[Z]),me(he[fe],Pe[fe],Be-.012,Be+.012)}if(S.kind==="rail"){const V=S.x1-S.x0>S.z1-S.z0?"x":"z",re=S[V+"0"],fe=S[V+"1"],Z=S.draw||"steel",he=(Pe,Oe,me,ce)=>V==="x"?$.slab(Z,Pe,me,S.z0,Oe,ce,S.z1,rn):$.slab(Z,S.x0,me,Pe,S.x1,ce,Oe,rn);he(re,fe,S.y1-.05,S.y1),he(re,fe,S.y0+.48,S.y0+.52);for(let Pe=re;Pe<=fe-.03+1e-6;Pe+=Math.max(.3,(fe-re)/Math.max(1,Math.round((fe-re)/.5))))he(Pe,Math.min(fe,Pe+.04),S.y0,S.y1);he(fe-.04,fe,S.y0,S.y1)}else S.draw&&$.slab(S.draw,S.x0,S.y0,S.z0,S.x1,S.y1,S.z1,S.bevel?{bevel:S.bevel}:rn);if(S.kind==="pipe"){const V={W:[S.off,null],E:[c-S.off,null],S:[null,S.off],N:[null,f-S.off]}[S.side],re=fe=>V[0]!==null?[V[0],S.y,fe]:[fe,S.y,V[1]];E.pipe(S.mat==="copper"?"copper":S.mat,re(S.a0),re(S.a1),S.r,{seg:10});for(let fe=S.a0+.25;fe<S.a1;fe+=1){const Z=re(fe),he={W:[0,null],E:[c,null],S:[null,0],N:[null,f]}[S.side];he[0]!==null?E.slab("steelDark",Math.min(he[0],Z[0]),S.y-.02,fe-.03,Math.max(he[0],Z[0]),S.y+.02,fe+.03,rn):E.slab("steelDark",fe-.03,S.y-.02,Math.min(he[1],Z[2]),fe+.03,S.y+.02,Math.max(he[1],Z[2]),rn)}}}for(const S of n.hatches){const V=L.find(re=>re.id===S.id);E.slab("steel",S.x0-.05,-.004,S.z0-.05,S.x1+.05,.006,S.z0,rn),E.slab("steel",S.x0-.05,-.004,S.z1,S.x1+.05,.006,S.z1+.05,rn),E.slab("steel",S.x0-.05,-.004,S.z0,S.x0,.006,S.z1,rn),E.slab("steel",S.x1,-.004,S.z0,S.x1+.05,.006,S.z1,rn);for(const[re,fe,Z,he]of[[V.x0,V.x1,V.z0,V.z0+.012],[V.x0,V.x1,V.z1-.012,V.z1],[V.x0,V.x0+.012,V.z0,V.z1],[V.x1-.012,V.x1,V.z0,V.z1]])E.slab("steelDark",re,V.y0,Z,fe,-.004,he,rn);E.slab("steelDark",V.x0,V.y0,V.z0,V.x1,V.y0+.012,V.z1,rn)}for(const S of n.panels){const $=Ra(S),V={"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1],"+y":[0,1,0],"-y":[0,-1,0]}[S.face],re=.012;for(const[fe,Z]of[["x",0],["y",1],["z",2]]){const he=$[fe+"0"],Pe=$[fe+"1"],Oe=(me,ce)=>{const Be={...$};Be[fe+"0"]=me,Be[fe+"1"]=ce,E.slab("steelDark",Be.x0,Be.y0,Be.z0,Be.x1,Be.y1,Be.z1,{bevel:0})};if(V[Z]){const me=V[Z]>0?he:Pe;Oe(me-re/2,me+re/2)}else Oe(he,he+re),Oe(Pe-re,Pe)}}const Ee=E.build(g);Ee.userData.room=n.id,b.add(Ee);const le=new Map;for(const[S,$]of ie){const V=$.build(g);V.userData.room=n.id,V.userData.key=S,V.visible=!1,b.add(V),le.set(S,V)}const _e=S=>{for(const $ of le.values())$.visible=S},pe=new dv(t,{spots:3,points:3});s.spots&&pe.setTier(s);const ke=new Map;for(const S of n.lights)ke.set(S.id,pe.add({...S,pos:S.pos.slice(),to:S.to.slice(),reach:30}));for(const S of n.portals){const $={W:[-1.2,S.y1-.2,(S.a0+S.a1)/2],E:[c+1.2,S.y1-.2,(S.a0+S.a1)/2],S:[(S.a0+S.a1)/2,S.y1-.2,-1.2],N:[(S.a0+S.a1)/2,S.y1-.2,f+1.2]}[S.side];pe.add({kind:"point",pos:$,color:l.stub.light,power:3,dist:5,reach:30})}if(o>5)for(let S=1.6;S<o-1;S+=3.2)pe.add({kind:"point",pos:[c/2,S,f-.25],color:13623551,power:4,dist:6,reach:30});pe.add({kind:"point",pos:[c/2,.4,f/2],color:16724e3,power:1.6,dist:9,reach:30,prio:.5,name:"emergency"});const Fe=S=>{const $=(n.voids||[]).find(V=>S.x0>=V.x0-.1&&S.x1<=V.x1+.1);return $?($.z0+$.z1)/2:(S.z0+S.z1)/2},te=r.has("ductdark")?[]:n.statics.filter(S=>S.kind==="ductlamp").map(S=>pe.add({kind:"point",pos:[(S.x0+S.x1)/2,S.y0-.12,Fe(S)],color:16738888,power:3.2,dist:3.2,reach:30,prio:5,name:"duct",off:!0})),ze=S=>!!S&&(n.voids||[]).some($=>S[0]>$.x0&&S[0]<$.x1&&S[2]>$.z0&&S[2]<$.z1&&S[1]>$.y0-.2&&S[1]<$.y1+.5),Ue=new Map;for(const S of n.fixtures){const $=n.lights.find(re=>re.id===S.id),V=new kt(new $t(S.w-.06,.02,S.l-.06),$&&$.color===16765600?h.lampWarm:h.lamp);cn(V,[S.x,S.y-.09,S.z]),b.add(V),Ue.set(S.id,{m:V,on:V.material})}const Xe=new Map,Ve=new Map,Je=a?null:Od(),lt=S=>{if(Ve.has(S))return Ve.get(S);if(a){const fe=a.material(S);return Ve.set(S,fe),fe}const $=Y_[S]??(dc[S]?dc[S][1]:9080726),V=["steel","steelDark","O2","N2","H2"].includes(S),re=new bn({color:$,roughness:V?.45:.7,metalness:V?.7:.1,map:V?Je.metal.map:Je.paint.map,normalMap:V?Je.metal.normalMap:Je.paint.normalMap});return Ve.set(S,re),re},Ye={wood:["#b98d55","#7d5a30","#d9b27a"],board:["#cbb488","#8f7a52","#e6d4a8"],metal:["#9aa3ab","#5c646c","#dfe6ea"]},vt=new Map;function _t(S){if(vt.has(S))return vt.get(S);const[$,V,re]=Ye[S],fe=Ar(128,128,(Z,he,Pe)=>{Z.fillStyle=$,Z.fillRect(0,0,he,Pe);let Oe=7;const me=()=>(Oe=Oe*16807%2147483647,Oe/2147483647);if(S==="metal")for(let ce=0;ce<260;ce++)Z.fillStyle=me()<.5?V:re,Z.globalAlpha=.12+me()*.25,Z.fillRect(me()*he,Math.floor(me()*Pe),10+me()*50,1);else for(let ce=0;ce<420;ce++)Z.fillStyle=me()<.6?V:re,Z.globalAlpha=.2+me()*.4,S==="wood"?Z.fillRect(me()*he,me()*Pe,1+me()*2,8+me()*26):Z.fillRect(me()*he,me()*Pe,2+me()*6,1+me()*3);Z.globalAlpha=1});return fe&&(fe.wrapS=fe.wrapT=Mr,y.push(fe)),vt.set(S,fe),fe}const ct=S=>["steel","steelDark","copper","glass"].includes(S)?"metal":S==="white"?"board":"wood",bt=new Map;function Nt(S){if(bt.has(S))return bt.get(S);if(a){const re=a.material(S,{cut:!0});return bt.set(S,re),re}const $=lt(S).clone(),V=_t(ct(S));return $.onBeforeCompile=re=>{re.uniforms.uCutMap={value:V},re.vertexShader=`attribute float aCut;
varying float vCut;
varying vec2 vCutUv;
`+re.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vCut = aCut; vCutUv = uv;`),re.fragmentShader=`uniform sampler2D uCutMap;
varying float vCut;
varying vec2 vCutUv;
`+re.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  if (vCut > 0.5) diffuseColor.rgb = texture2D(uCutMap, vCutUv).rgb;`)},$.customProgramCacheKey=()=>"roomcut",bt.set(S,$),$}function Ot(S){const $=[],V=[],re=[],fe=[],Z=new Dt,he=new oe;for(const{poly:Oe,m:me}of S){me&&Z.getNormalMatrix(me);for(const ce of Oe.faces){const Be=he.set(...ce.n);me&&Be.applyMatrix3(Z).normalize();const it=Be.x,et=Be.y,At=Be.z;for(let Lt=1;Lt+1<ce.v.length;Lt++)for(const rt of[ce.v[0],ce.v[Lt],ce.v[Lt+1]])he.set(rt[0],rt[1],rt[2]),me&&he.applyMatrix4(me),$.push(he.x,he.y,he.z),V.push(it,et,At),re.push(rt[3],rt[4]),fe.push(ce.cut?1:0)}}const Pe=new pn;return Pe.setAttribute("position",new Pt($,3)),Pe.setAttribute("normal",new Pt(V,3)),Pe.setAttribute("uv",new Pt(re,2)),Pe.setAttribute("aCut",new Pt(fe,1)),Pe}const pt=new Map;let tn=!1;const He=new Set;function Ke(S){let $;if(S.shape==="cyl"){const re=S.h[0],fe=S.h[1],Z=[new Oi(re,re,fe*2-.1,18,1),new is(re,18,8,0,Math.PI*2,0,Gn),new Oi(.025,.03,.08,10)];Z[1].translate(0,fe-.05,0),Z[2].translate(0,fe+.03,0),$=new pn;const he=Z.map(ce=>ce.toNonIndexed()),Pe=[],Oe=[],me=[];for(const ce of he)Pe.push(...ce.attributes.position.array),Oe.push(...ce.attributes.normal.array),me.push(...ce.attributes.uv.array);$.setAttribute("position",new Pt(Pe,3)),$.setAttribute("normal",new Pt(Oe,3)),$.setAttribute("uv",new Pt(me,2))}else{const re=S.h.map(fe=>fe.toFixed(3)).join(",");$=Xe.get(re),$||($=new $t(S.h[0]*2,S.h[1]*2,S.h[2]*2),$.setAttribute("aCut",new Pt(new Float32Array($.attributes.position.count),1))),Xe.set(re,$)}const V=new kt($,yc.has(S.kind)?Nt(S.mat||S.kind):lt(S.mat||S.kind));return V.castShadow=!0,V.receiveShadow=!0,V.userData.part=S.id,V.userData.prefab=S.prefab,b.add(V),pt.set(S.id,V),V}function ut(S,$){const V=S.hinge,re=V.along==="x",fe=re?S.h[0]:S.h[2],Z=S.h[1],he=V.sg,Pe=S.h[re?2:0],Oe=V.side===0?1:-1,me=Mt=>{const yn=[],Zn=[],gn=[];for(const Yi of Mt){const hs=Yi.toNonIndexed();yn.push(...hs.attributes.position.array),Zn.push(...hs.attributes.normal.array),gn.push(...hs.attributes.uv.array)}const hi=new pn;return hi.setAttribute("position",new Pt(yn,3)),hi.setAttribute("normal",new Pt(Zn,3)),hi.setAttribute("uv",new Pt(gn,2)),hi},ce=(Mt,yn,Zn,gn,hi,Yi)=>{const hs=re?new $t(gn,hi,Yi):new $t(Yi,hi,gn);return hs.translate(re?Mt:Zn,yn,re?Zn:Mt),hs},Be=he*(Pe+.004),it=.035,et=me([ce(0,Z-it,Be,2*fe,2*it,.008),ce(0,-Z+it,Be,2*fe,2*it,.008),ce(-fe+it,0,Be,2*it,2*Z,.008),ce(fe-it,0,Be,2*it,2*Z,.008)]),At=new kt(et,$.material);At.castShadow=!1,At.receiveShadow=!0,$.add(At);const Lt=re?V.at[0]-S.p[0]:V.at[2]-S.p[2];re?V.at[2]-S.p[2]:V.at[0]-S.p[0];const rt=[ce(Oe*(fe-.07),.05,he*(Pe+.035),.018,.16,.018),ce(Oe*(fe-.07),.12,he*(Pe+.018),.014,.014,.036),ce(Oe*(fe-.07),-.02,he*(Pe+.018),.014,.014,.036)];for(const Mt of V.ys)rt.push(ce(Lt+Oe*.035,Mt,he*(Pe+.004),.06,.09,.006));const It=new kt(me(rt),lt("yellow"));It.castShadow=!1,It.receiveShadow=!0,$.add(It)}for(const S of n.parts){const $=Ke(S);S.hinge&&ut(S,$),T.adopt($)}const dt=new Map;for(const S of n.doors){if(n.parts.some(re=>re.prefab===S.id&&re.kind==="door"))continue;const $=S.box,V=new kt(new $t($.x1-$.x0,$.y1-$.y0,$.z1-$.z0),lt(S.kind==="sealed"?"red":"steelDark"));V.castShadow=!0,V.receiveShadow=!0,V.userData.door=S.id,b.add(V),T.adopt(V),dt.set(S.id,{m:V,d:S})}const ne=new Map,Ut=l.wallT;for(const S of n.portals){const $=S.a1-S.a0,V=S.along==="z"?new $t(Ut+.1,.012,$):new $t($,.012,Ut+.1),re={W:[-Ut/2,(S.a0+S.a1)/2],E:[c+Ut/2,(S.a0+S.a1)/2],S:[(S.a0+S.a1)/2,-Ut/2],N:[(S.a0+S.a1)/2,f+Ut/2]}[S.side],fe=S.y0>0,Z=fe?S.along==="z"?new $t(.05,.16,$):new $t($,.16,.05):V,he=new kt(Z,fe?h.lampWarm:lt("yellow"));he.receiveShadow=!0,cn(he,fe?S.along==="z"?[S.side==="W"?.02:c-.02,S.y0-.09,re[1]]:[re[0],S.y0-.09,S.side==="S"?.02:f-.02]:[re[0],.006,re[1]]),b.add(he),ne.set(S.id,he)}const gt=new bn({color:10470616,roughness:.05,metalness:.2,transparent:!0,opacity:.22,depthWrite:!1}),ft=new Map;for(const S of n.windows){const $=n.statics.find(re=>re.id===S.id),V=new kt(new $t($.x1-$.x0,$.y1-$.y0,$.z1-$.z0),gt);cn(V,[($.x0+$.x1)/2,($.y0+$.y1)/2,($.z0+$.z1)/2]),V.userData.window=S.id,b.add(V),ft.set(S.id,V)}const qe=Ar(512,256,(S,$,V)=>{S.fillStyle="#01030a",S.fillRect(0,0,$,V);for(let re=0;re<260;re++){const fe=Math.random();S.fillStyle=`rgba(${200+fe*55},${210+fe*45},255,${.3+fe*.7})`,S.fillRect(Math.random()*$,Math.random()*V,fe>.92?2:1,fe>.92?2:1)}});for(const S of n.windows){const $=new kt(new Hi((S.a1-S.a0)*3,(S.y1-S.y0)*3),new us({map:qe,toneMapped:!1})),V=3,re={W:[-V,null],E:[c+V,null],S:[null,-V],N:[null,f+V]}[S.side],fe=(S.a0+S.a1)/2,Z=(S.y0+S.y1)/2,he=re[0]!==null?[re[0],Z,fe]:[fe,Z,re[1]],Pe={W:Gn,E:-Gn,S:0,N:Math.PI}[S.side];cn($,he,[0,Math.sin(Pe/2),0,Math.cos(Pe/2)]),b.add($)}const Et=new Map;for(const S of n.texts){const $=n.statics.find(me=>me.id===S.id)||(n.screenBoxes||[]).find(me=>me.id===S.id),V=n.prefabOf[S.id],re=V.wall,fe={W:Gn,E:-Gn,S:0,N:Math.PI}[re],Z=.004,he={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[re],Pe=re==="W"?$.x1:re==="E"?$.x0:($.x0+$.x1)/2,Oe=re==="S"?$.z1:re==="N"?$.z0:($.z0+$.z1)/2;if(S.kind==="screen"){const me=Cf(p[S.key],S.w,S.h,!0),ce=new kt(new Hi(S.w,S.h),new us({map:me,toneMapped:!1,color:16777215}));cn(ce,[Pe+he[0]*Z,($.y0+$.y1)/2,Oe+he[1]*Z],[0,Math.sin(fe/2),0,Math.cos(fe/2)]),ce.userData.screen=S.id,b.add(ce),Et.set(S.id,{m:ce,texOn:me,texOff:Cf(null,S.w,S.h,!1),texBad:K_(S.w,S.h),t:S,at:[Pe+he[0]*Z,($.y0+$.y1)/2,Oe+he[1]*Z],yaw:[0,Math.sin(fe/2),0,Math.cos(fe/2)],body:n.parts.some(Be=>Be.id===S.id&&Be.kind==="monitor")?S.id:null,home:[($.x0+$.x1)/2,($.y0+$.y1)/2,($.z0+$.z1)/2]}),me&&y.push(me)}else{const me=J_(p[S.key]),ce=new kt(new Hi(.21,.3),new bn({map:me,roughness:.9,metalness:0,emissive:2761750,emissiveIntensity:.4}));cn(ce,[Pe+he[0]*Z,($.y0+$.y1)/2,Oe+he[1]*Z],[0,Math.sin(fe/2),0,Math.cos(fe/2)]),ce.userData.note=S.id,b.add(ce),Et.set(S.id,{m:ce,note:!0,t:S})}}const H=new Map,j=new Map;for(const S of n.statics.filter($=>$.kind==="breaker")){const $=new kt(new $t(.05,.16,.05),lt("red")),V=n.prefabOf[S.prefab],re={W:[1,0],E:[-1,0],S:[0,1],N:[0,-1]}[V.wall],fe=V.wall==="W"?S.x1:V.wall==="E"?S.x0:(S.x0+S.x1)/2,Z=V.wall==="S"?S.z1:V.wall==="N"?S.z0:(S.z0+S.z1)/2;$.userData.base=[fe+re[0]*.04,(S.y0+S.y1)/2,Z+re[1]*.04],$.userData.side=V.wall;const he=new kt(new $t(V.wall==="W"||V.wall==="E"?.005:S.x1-S.x0,.04,V.wall==="W"||V.wall==="E"?S.z1-S.z0:.005),lt("yellow"));cn(he,[fe+re[0]*.003,S.y1-.05,Z+re[1]*.003]),b.add(he),b.add($),H.set(S.prefab,$);const Pe=new kt(new $t(S.x1-S.x0,S.y1-S.y0,S.z1-S.z0),lt("steelDark"));cn(Pe,[(S.x0+S.x1)/2,(S.y0+S.y1)/2,(S.z0+S.z1)/2]),Pe.castShadow=!0,Pe.receiveShadow=!0,b.add(Pe),j.set(S.prefab,Pe)}const k=new Map;for(const S of n.hatches){const $=j_(S.number),V=new kt(new $t(S.x1-S.x0-.02,.03,S.z1-S.z0-.02),new bn({map:$,roughness:.6,metalness:.5}));V.receiveShadow=!0,V.userData.hatch=S.id,b.add(V),k.set(S.id,{m:V,h:S})}const C=new kt(new Hi(.85,.85),h.glowWarm);C.visible=!1,b.add(C);const X={plate:new bn({color:8094344,metalness:.55,roughness:.5,vertexColors:!0}),bolt:new bn({color:11910338,metalness:.8,roughness:.35}),head:new bn({color:2369323,metalness:.4,roughness:.5})};a&&(X.plate=a.material("steel_bare",{vertex:!0}),X.bolt=a.material("steel_bare"),X.head=a.material("steel_bare:dark"));const Me=(()=>{const S=fn.w,$=.03,V=[[S,S,.018,0,0,.009,8094344]];for(const me of[-1,1])V.push([S+2*$,$,.004,0,me*(S/2+$/2),.002,14856732]),V.push([$,S,.004,me*(S/2+$/2),0,.002,14856732]);const re=[],fe=[],Z=[],he=[],Pe=new St;for(const[me,ce,Be,it,et,At,Lt]of V){const rt=new $t(me,ce,Be).toNonIndexed();rt.translate(it,et,At),re.push(...rt.attributes.position.array),fe.push(...rt.attributes.normal.array),he.push(...rt.attributes.uv.array),Pe.set(Lt);for(let It=0;It<rt.attributes.position.count;It++)Z.push(Pe.r/.48,Pe.g/.51,Pe.b/.53)}const Oe=new pn;return Oe.setAttribute("position",new Pt(re,3)),Oe.setAttribute("normal",new Pt(fe,3)),Oe.setAttribute("uv",new Pt(he,2)),Oe.setAttribute("color",new Pt(Z,3)),Oe})(),de=(()=>{const S=fn.w,$=.035,V=[[S,$,.02,0,S/2-$/2,.01],[S,$,.02,0,-S/2+$/2,.01],[$,S,.02,S/2-$/2,0,.01],[$,S,.02,-S/2+$/2,0,.01]];for(let me=0;me<5;me++)V.push([S-2*$,.022,.012,0,-S/2+$+(me+.5)*(S-2*$)/5,.012,!0]);const re=[],fe=[],Z=[],he=[],Pe=new St(6120555);for(const[me,ce,Be,it,et,At,Lt]of V){const rt=new $t(me,ce,Be).toNonIndexed();Lt&&rt.rotateX(.6),rt.translate(it,et,At),re.push(...rt.attributes.position.array),fe.push(...rt.attributes.normal.array),he.push(...rt.attributes.uv.array);for(let It=0;It<rt.attributes.position.count;It++)Z.push(Pe.r/.48,Pe.g/.51,Pe.b/.53)}const Oe=new pn;return Oe.setAttribute("position",new Pt(re,3)),Oe.setAttribute("normal",new Pt(fe,3)),Oe.setAttribute("uv",new Pt(he,2)),Oe.setAttribute("color",new Pt(Z,3)),Oe})(),Ce=new Map,De=S=>{if(S&&S.tile){const $=la(S),V=$.map(re=>re.toFixed(3)).join();if(!Ce.has(V)){const re=new $t($[0]*2,$[1]*2,$[2]*2);re.setAttribute("color",new Pt(new Float32Array(re.attributes.position.count*3).fill(1),3)),Ce.set(V,re)}return Ce.get(V)}return S&&S.panel==="vent"?de:Me},Te=(S,$)=>n.panels.find(V=>V.id===$)||S.tileOf($),Le={"+y":[-Gn,0],"-y":[Gn,0],"+x":[0,Gn],"-x":[0,-Gn],"+z":[0,0],"-z":[0,Math.PI]},R=new Map;for(const S of n.panels){const $=new kt(De(S),X.plate),[V,re]=Le[S.face],fe=new On(V,re,0,"YXZ"),Z=new Rn().setFromEuler(fe),he={"+y":[0,.003,0],"-y":[0,-.003,0],"+x":[.003,0,0],"-x":[-.003,0,0],"+z":[0,0,.003],"-z":[0,0,-.003]}[S.face];cn($,[S.x+he[0],S.y+he[1],S.z+he[2]],[Z.x,Z.y,Z.z,Z.w]),$.receiveShadow=!0,$.userData.panel=S.id,b.add($),T.adopt($),R.set(S.id,{m:$,q:[Z.x,Z.y,Z.z,Z.w]})}const A=new vi(new Oi(fn.bolt*.6,fn.bolt*.72,.014,6),X.head,Math.max(1,n.panels.length*4));A.count=n.panels.length*4,b.add(A);const B=n.tiles||[];B.filter(S=>!S.hull);const J=new vi(new Oi(.017,.021,.012,6),X.head,Math.max(1,B.length*4));J.castShadow=!1,J.frustumCulled=!1,b.add(J);const Q=new oe(0,1,0),xe=new oe;let ve="";function ue(S){const $=S.S,V=`${$.evN}:${$.carveN||0}`;if(V===ve)return;ve=V;let re=0;for(const fe of B){if(fe.hull&&!($.openTiles.includes(fe.tileOf)&&!$.hulls.has(fe.id)))continue;const Z=S.panels.view(fe.id);if(Z.plate==="on")for(let he=0;he<4;he++){if(Z.bolts[he])continue;const Pe=aa(fe,he),Oe=gr(fe);ot.position.copy(ni(Pe[0]-Oe[0]*.014,Pe[1]-Oe[1]*.014,Pe[2]-Oe[2]*.014,vl)),ot.quaternion.copy(Bs(Pe[2])).multiply(Sc.setFromUnitVectors(Q,xe.set(Oe[0],Oe[1],Oe[2]))),ot.scale.setScalar(1),ot.updateMatrix(),J.setMatrixAt(re++,ot.matrix)}}J.count=re,J.instanceMatrix.needsUpdate=!0,Ae!==($.carveN||0)&&(Ae=$.carveN||0,U(S),mt=!0)}let Ae=0;const we={pad:[new $t(1,1,1),"pad"],tray:[new $t(1,1,1),"steelDark"],jbox:[new $t(1,1,1),"yellow"],tubeC:[new Oi(.5,.5,1,8),"copper"],tubeS:[new Oi(.5,.5,1,8),"steel"]},Ge={};for(const S of Object.keys(we)){const $=new vi(we[S][0],lt(we[S][1]),160);$.frustumCulled=!1,$.castShadow=!1,$.receiveShadow=!0,$.visible=!1,$.count=0,b.add($),Ge[S]=$}function $e(S){const $={};for(const V of Object.keys(we))$[V]=0;for(const V of n.parts){if(!V.fill)continue;const re=S.phys.pose(V.id);if(!re)continue;const fe=V.kind==="tube"?V.mat==="copper"?"tubeC":"tubeS":V.kind;if($[fe]>=160)continue;cn(ot,re.p,re.q);const Z=V.h;if(V.kind==="tube"){const he=Z.indexOf(Math.max(...Z));he===0&&ot.quaternion.multiply(Yo.setFromAxisAngle(Y,-Gn)),he===2&&ot.quaternion.multiply(Yo.setFromAxisAngle(xe.set(1,0,0),Gn));const Pe=Math.min(...Z)*2;ot.scale.set(Pe,Math.max(...Z)*2,Pe)}else ot.scale.set(Z[0]*2,Z[1]*2,Z[2]*2);ot.updateMatrix(),Ge[fe].setMatrixAt($[fe]++,ot.matrix)}for(const V of Object.keys(we))Ge[V].count=$[V],Ge[V].visible=$[V]>0,$[V]&&(Ge[V].instanceMatrix.needsUpdate=!0)}const Re=new Map;function nt(S){for(const[$]of S.S.hulls){if(Re.has($))continue;const V=S.S.windows.get($),re=new kt(new Hi((V.a1-V.a0)*6,(V.y1-V.y0)*6),new us({map:qe,toneMapped:!1})),fe=3,Z={W:[-fe,null],E:[c+fe,null],S:[null,-fe],N:[null,f+fe]}[V.side],he=(V.a0+V.a1)/2,Pe=(V.y0+V.y1)/2,Oe={W:Gn,E:-Gn,S:0,N:Math.PI}[V.side];cn(re,Z[0]!==null?[Z[0],Pe,he]:[he,Pe,Z[1]],[0,Math.sin(Oe/2),0,Math.cos(Oe/2)]),b.add(re),Re.set($,re)}}const Tt={live:new bn({color:12071978,roughness:.5,metalness:.1}),dead:new bn({color:2761252,roughness:.8})};let xt=null;function Jt(S=new Map,$=[]){xt&&(b.remove(xt),xt.geometry.dispose());const V=new fi(a?{tints:{...a.tints,rubber:["mk_cable",12071978]}}:{}),re=(Z,he,Pe)=>Math.abs((Z[0]===he[0]?Z[0]:Pe[0])-Pe[0])<.001&&Math.abs((Z[2]===he[2]?Z[2]:Pe[2])-Pe[2])<.001&&Pe[0]>=Math.min(Z[0],he[0])-.001&&Pe[0]<=Math.max(Z[0],he[0])+.001&&Pe[2]>=Math.min(Z[2],he[2])-.001&&Pe[2]<=Math.max(Z[2],he[2])+.001;for(const Z of n.cables){const he=Z.pts,Pe=S.get(Z.id)||[];for(let Oe=1;Oe<he.length;Oe++){const me=he[Oe-1],ce=he[Oe],Be=[ce[0]-me[0],0,ce[2]-me[2]],it=Math.hypot(Be[0],Be[2])||1,et=[Be[0]/it,0,Be[2]/it],At=Pe.filter(rt=>re(me,ce,rt)).map(rt=>(rt[0]-me[0])*et[0]+(rt[2]-me[2])*et[2]).sort((rt,It)=>rt-It);let Lt=0;for(const rt of[...At,it+.04]){const It=Math.min(it,rt-.04);It>Lt+.001&&V.pipe("rubber",[me[0]+et[0]*Lt,me[1],me[2]+et[2]*Lt],[me[0]+et[0]*It,me[1],me[2]+et[2]*It],.022,{seg:8}),Lt=rt+.04}}}for(const Z of $)Z.a&&Z.b&&V.pipe("rubber",[Z.a[0],Z.a[1]+.03,Z.a[2]],[Z.b[0],Z.b[1]+.03,Z.b[2]],.016,{seg:6});const fe=V.build(a?{mk_cable:m.mk_cable}:{cloth:Tt.live});xt=fe.children[0]||null,xt&&(fe.remove(xt),xt.castShadow=!1,b.add(xt))}Jt(),new qt;const ot=new vn;let nn="",tt="",Qt=0,mt=!1;const yt=$_((S,$)=>pe.touch(S,$),r),jt=[],Zt=new bn({color:11121079,roughness:.45,metalness:.3,emissive:2759180,emissiveIntensity:.8}),_n=Ui(16756832,5),oi=Math.max(1,n.joints.filter(S=>S.kind==="hinge").length),ds=Math.max(1,n.joints.filter(S=>S.kind!=="hinge"&&S.kind!=="rivet").length),Sn=new vi(new Oi(.013,.013,.1,10),lt("yellow"),oi),As=new vi(new is(.011,8,6),X.bolt,ds),di=new vi(new is(.021,12,8),Ui(16753722,6),64);for(const S of[Sn,As,di])S.frustumCulled=!1,S.castShadow=!1,S.visible=!1,S.count=0,b.add(S);let Rs=[];const Cs=S=>{Rs=S},Ys=120,jn=new vi(new is(.016,6,4),Ui(16760944,9),Ys);jn.frustumCulled=!1,jn.castShadow=!1,jn.visible=!1,jn.count=0,b.add(jn);function Ks(S){const $=S.S;let V=0;for(const re of $.sparks){const fe=$.t-re.t;if(!(fe<0||fe>.9))for(let Z=0;Z<re.n&&V<Ys;Z++){const he=Be=>{const it=Math.sin((Z+1)*12.9898+re.seed*78.233+Be*37.719)*43758.5453;return it-Math.floor(it)},Pe=he(0)*Math.PI*2,Oe=.6+he(1)*2.2,me=-.5+he(2)*2.6,ce=.35+he(3)*.55;fe>ce||(cn(ot,[re.at[0]+Math.cos(Pe)*Oe*fe,re.at[1]+me*fe-4.9*fe*fe,re.at[2]+Math.sin(Pe)*Oe*fe],null),ot.scale.setScalar(1.2-fe/ce),ot.updateMatrix(),jn.setMatrixAt(V++,ot.matrix))}}jn.count=V,jn.visible=V>0,V&&(jn.instanceMatrix.needsUpdate=!0)}function F(S,$){const V=(he,Pe,Oe,me,ce)=>{cn(ot,Oe,me),ot.scale.setScalar(ce),ot.updateMatrix(),he.setMatrixAt(Pe,ot.matrix)};let re=0,fe=0,Z=0;for(const he of S.S.joints.values())He.has(he.prefab)||(he.kind==="hinge"&&re<oi?V(Sn,re++,S.cutter.worldAt(he),null,1):he.kind==="dowel"&&fe<ds&&V(As,fe++,S.cutter.worldAt(he),null,1));for(const he of Rs)Z<64&&V(di,Z++,he.at,null,he.hot?1.35+.25*Math.sin($*9):.85);for(const[he,Pe]of[[Sn,re],[As,fe],[di,Z]])he.count=Pe,he.visible=Pe>0,Pe&&(he.instanceMatrix.needsUpdate=!0)}const ae=new is(.0075,8,6),Ie=480,ye=96,Se=new vi(ae,Zt,Ie),Qe=new vi(new is(.006,6,4),_n,ye);for(const S of[Se,Qe])S.frustumCulled=!1,S.castShadow=!1,S.visible=!1,S.count=0,b.add(S);const x=480,M=new vi(new $t(1,1,1),Ui(5832602,4),x),N=Ui(13623551,2.2),O=M.material;M.frustumCulled=!1,M.castShadow=!1,M.visible=!1,M.count=0,b.add(M);const q=new oe,ge=new oe,Y=new oe(0,0,1),G=new oe,be={ok:{k:.0075,dash:0,gap:0},short:{k:.0035,dash:.018,gap:.016}};let se="";function We(S){const $=S.cutter.preview?S.cutter.preview():null,V=$&&S.phys.pose($.id),re=be[$&&$.ok?"ok":"short"];let fe=0;const Z=(he,Pe)=>{const Oe=he.distanceTo(Pe);Oe<1e-4||fe>=x||(ot.position.copy(he).add(Pe).multiplyScalar(.5),ot.quaternion.setFromUnitVectors(Y,G.copy(Pe).sub(he).normalize()),ot.scale.set(re.k,re.k,Oe),ot.updateMatrix(),M.setMatrixAt(fe++,ot.matrix))};if(V)for(const[he,Pe]of $.plan){const Oe=hn(V,he),me=hn(V,Pe);if(ni(Oe[0],Oe[1],Oe[2],q),ni(me[0],me[1],me[2],ge),!re.dash){Z(q,ge);continue}const ce=q.distanceTo(ge),Be=re.dash+re.gap,it=q.clone(),et=ge.clone();for(let At=0;At<ce&&fe<x;At+=Be)Z(q.copy(it).lerp(et,At/ce),ge.copy(it).lerp(et,Math.min(ce,At+re.dash)/ce))}M.material=$&&$.ok?O:N,se=fe?$.ok?"ok":"short":"",M.count=fe,M.visible=fe>0,fe&&(M.instanceMatrix.needsUpdate=!0)}function je(S){const $=S.S;for(const[Oe,me]of $.pieces)if(!pt.has(Oe)){const ce=new kt(Ot([{poly:me.poly}]),Nt(me.mat));ce.castShadow=!0,ce.receiveShadow=!0,ce.userData.part=Oe,ce.userData.prefab=me.prefab,ce.userData.piece=!0,b.add(ce),T.adopt(ce),pt.set(Oe,ce)}for(const[Oe,me]of pt)me.userData.piece&&!$.pieces.has(Oe)&&(T.drop(me),b.remove(me),me.geometry.dispose(),pt.delete(Oe));if($.merged.length!==Qt){Qt=$.merged.length,mt=!0;for(const ce of jt.splice(0))b.remove(ce),ce.geometry.dispose();const Oe=new Map,me=new vn;for(const ce of $.merged){cn(me,ce.p,ce.q),me.updateMatrix();const Be=Nt(ce.mat);Oe.has(Be)||Oe.set(Be,[]),Oe.get(Be).push({poly:ce.poly,m:me.matrix.clone()})}for(const[ce,Be]of Oe){const it=new kt(Ot(Be),ce);it.receiveShadow=!0,it.castShadow=!0,b.add(it),jt.push(it)}}const V=(Oe,me,ce)=>{ot.position.copy(ni(ce[0],ce[1],ce[2],vl)),ot.quaternion.identity(),ot.scale.setScalar(1),ot.updateMatrix(),Oe.setMatrixAt(me,ot.matrix)};let re=0;const fe=(Oe,me)=>{const ce=S.phys.pose(Oe);if(ce)for(let Be=0;Be<me.length;Be++){const it=me[Be],et=me[Be+1]||it,At=Math.hypot(it[0]-et[0],it[1]-et[1],it[2]-et[2]),Lt=Math.max(1,Math.round(At/.004));for(let rt=0;rt<Lt&&re<Ie;rt++)V(Se,re++,hn(ce,[0,1,2].map(It=>it[It]+(et[It]-it[It])*rt/Lt)))}};for(const[,Oe]of $.beads)fe(Oe.a,Oe.pts);Se.count=re,Se.visible=re>0,re&&(Se.instanceMatrix.needsUpdate=!0),re=0;const Z=$.stroke,he=$.weld,Pe=Z?S.phys.pose(Z.id):he?S.phys.pose(he.a):null;if(We(S),Z&&Pe){const Oe=Math.max(1,Math.ceil(Z.path.length/ye));for(let me=0;me<Z.path.length&&re<ye;me+=Oe)V(Qe,re++,hn(Pe,Z.path[me]))}else if(he&&Pe)for(const Oe of he.path)re<ye&&V(Qe,re++,hn(Pe,Oe));Qe.count=re,Qe.visible=re>0,re&&(Qe.instanceMatrix.needsUpdate=!0)}function Ne(S,$,V,re){P&&P.tick($,{pressure:101.3*(S.S.p??1),power:(S.S.p??1)>.3});const fe=S.S,Z=S.phys;je(S),F(S,$),Ks(S),ue(S),$e(S),nt(S);for(const[me,ce]of Et)if(ce.body){const Be=Z.pose(me);if(!Be){ce.m.visible=!1;continue}ce.m.visible=!He.has(me);const it=hn(Be,[0,1,2].map(rt=>ce.at[rt]-ce.home[rt])),et=new Rn(...Be.q).multiply(Yo.set(...ce.yaw));cn(ce.m,it,[et.x,et.y,et.z,et.w]);const At=fe.screens.get(me),Lt=At&&At.broken?"b":S.screenOn(me)?"1":"0";ce.st!==Lt&&(ce.st=Lt,ce.m.material.map=Lt==="b"?ce.texBad:Lt==="1"?ce.texOn:ce.texOff,ce.m.material.needsUpdate=!0)}for(const me of S.notes.ids()){const ce=Et.get(me),Be=S.notes.pose(me);if(ce)if(fe.noteHeld===me&&V&&re){const it=Math.cos(re.pitch),et=[-Math.sin(re.yaw)*it,Math.sin(re.pitch),-Math.cos(re.yaw)*it],At=[Math.cos(re.yaw),0,-Math.sin(re.yaw)],Lt=new Rn().setFromEuler(new On(re.pitch,re.yaw,0,"YXZ"));ce.m.visible=!0,cn(ce.m,[0,1,2].map(rt=>V[rt]+et[rt]*.5+At[rt]*.16-(rt===1?.14:0)),[Lt.x,Lt.y,Lt.z,Lt.w])}else ce.m.visible=!!Be&&!He.has(me),Be&&cn(ce.m,Be.p,Be.q)}for(const[me,ce]of pt){const Be=Z.pose(me);if(!Be||He.has(ce.userData.prefab)){ce.visible=!1;continue}ce.visible=!0,cn(ce,Be.p,Be.q)}for(const[me]of fe.plates)if(!pt.has(me)){const ce=new kt(De(Te(S,fe.plates.get(me))),X.plate);ce.castShadow=!0,b.add(ce),T.adopt(ce),pt.set(me,ce),ce.userData.part=me,ce.userData.plateLocal=!0}for(const[me,ce]of pt)if(ce.userData.plateLocal){const Be=Z.pose(me);if(!Be){T.drop(ce),b.remove(ce),pt.delete(me);continue}const it=Te(S,fe.plates.get(me));if(it.tile){ce.visible=!0,cn(ce,Be.p,Be.q);continue}const et=R.get(it.id).q,At=new Rn(...Be.q).multiply(Yo.set(...et));ce.visible=!0,cn(ce,Be.p,[At.x,At.y,At.z,At.w])}for(const[me,{m:ce,d:Be}]of dt){const it=fe.doors.get(me),et=Be.box,At=it.open*((Be.along==="z"?et.z1-et.z0:et.x1-et.x0)-.1);cn(ce,[(et.x0+et.x1)/2+(Be.along==="x"?At:0),(et.y0+et.y1)/2,(et.z0+et.z1)/2+(Be.along==="z"?At:0)])}for(const[me,ce]of ft)ce.visible=!fe.windows.get(me).broken;const he=[...S.powered()].sort().join(",")+"|"+[...fe.breakers].map(([me,ce])=>me+ce).join(",");if(he!==nn){nn=he;for(const[me,ce]of ke)ce.off=tn||!S.isOn(me);for(const[me,ce]of Ue)ce.m.material=S.isOn(me)?ce.on:h.lampOff;for(const[me,ce]of Et)!ce.note&&!ce.body&&(ce.m.material.map=S.isOn(me)?ce.texOn:ce.texOff,ce.m.material.needsUpdate=!0);for(const[me,ce]of H){const Be=fe.breakers.get(me)?-.5:.5,it=ce.userData.side;cn(ce,ce.userData.base,it==="W"||it==="E"?[0,0,Math.sin(Be/2),Math.cos(Be/2)]:[Math.sin(Be/2),0,0,Math.cos(Be/2)])}}const Pe=JSON.stringify([[...fe.cableBreaks||[]],(fe.cableLinks||[]).length]);Pe!==tt&&(tt=Pe,Jt(fe.cableBreaks||new Map,fe.cableLinks||[]));for(const[me,{m:ce,h:Be}]of k){const it=fe.hatchOpen.get(me)||0,et=Be.x0+.01,At=it*1.75,Lt=(Be.x0+Be.x1)/2,rt=(Be.z0+Be.z1)/2,It=(Be.x1-Be.x0)/2,Mt=[0,0,Math.sin(-At/2),Math.cos(-At/2)];if(cn(ce,[et+Math.cos(At)*It,-.016-Math.sin(At)*It,rt],Mt),S.danger.has(me)){C.visible=it>.05;const yn=new Rn().setFromEuler(new On(-Gn,0,0));cn(C,[Lt,-.34,rt],[yn.x,yn.y,yn.z,yn.w])}}let Oe=0;for(const me of n.panels){const ce=S.panels.view(me.id),Be=R.get(me.id);Be.m.visible=ce.plate==="on";for(let it=0;it<4;it++){const et=ce.plate==="on"&&!ce.bolts[it],At=hc(me,it),[Lt,rt]=Le[me.face],It={"+y":[0,1,0],"-y":[0,-1,0],"+x":[1,0,0],"-x":[-1,0,0],"+z":[0,0,1],"-z":[0,0,-1]}[me.face],Mt=.0075;ot.position.copy(ni(At[0]+It[0]*Mt,At[1]+It[1]*Mt,At[2]+It[2]*Mt,vl)),ot.quaternion.copy(Bs(At[2])).multiply(Sc.setFromEuler(new On(Lt+Gn,rt,0,"YXZ"))),ot.scale.setScalar(et?1:1e-4),ot.updateMatrix(),A.setMatrixAt(Oe++,ot.matrix)}}if(A.instanceMatrix.needsUpdate=!0,pe.spots.some(me=>me.castShadow&&me.visible)){for(const[me,ce]of pt)ce.castShadow&&yt.see(me,ce.visible?Z.pose(me):null);yt.sweep(me=>pt.has(me)||me.startsWith("door:")||me.startsWith("lid:"));for(const[me]of dt){const ce=fe.doors.get(me),Be=ce.box;yt.see("door:"+me,{p:[(Be.x0+Be.x1)/2+ce.open*(Be.x1-Be.x0),0,(Be.z0+Be.z1)/2+ce.open*(Be.z1-Be.z0)],q:[0,0,0,1]})}for(const[me,{h:ce}]of k)yt.see("lid:"+me,{p:[(ce.x0+ce.x1)/2,-(fe.hatchOpen.get(me)||0),(ce.z0+ce.z1)/2],q:[0,0,0,1]});mt&&(mt=!1,r.has("stillshadow")||pe.touch(c/2,f/2))}if(T.sync(),te.length&&!tn){const me=ze(V)?te.map(ce=>[Math.hypot(ce.pos[0]-V[0],ce.pos[1]-V[1],ce.pos[2]-V[2]),ce]).sort((ce,Be)=>ce[0]-Be[0]).slice(0,3).map(ce=>ce[1]):[];for(const ce of te)ce.off=!me.includes(ce)}pe.update(V?V[0]:c/2,V?V[2]:f/2,$)}function at(){const S=new Map,$=(V,re)=>{re&&(S.has(V)||S.set(V,[]),S.get(V).push(re))};for(const V of n.keys){V.portal&&($(V.id,(dt.get(V.id)||{}).m),$(V.id,ne.get(V.id)));for(const[ce,Be]of pt)Be.userData.prefab===V.id&&$(V.id,Be);const re=Et.get(V.id);re&&$(V.id,re.m);const fe=k.get(V.id);fe&&$(V.id,fe.m);const Z=ft.get(V.id);Z&&$(V.id,Z);const he=H.get(V.id);he&&$(V.id,he);const Pe=R.get(V.id);Pe&&$(V.id,Pe.m);const Oe=j.get(V.id);Oe&&$(V.id,Oe);const me=le.get(V.id);me&&me.traverse(ce=>{ce.isMesh&&$(V.id,ce)})}return S}function Ze(){let S=0,$=0;return b.traverse(V=>{if(V.isMesh&&V.visible&&!V.userData.batch){$++;const re=V.geometry,fe=re.index?re.index.count/3:re.attributes.position.count/3;S+=V.isInstancedMesh?fe*V.count:fe}}),{tris:Math.round(S),meshes:$,plan:se,planN:M.count,...T.stats()}}function zt(){t.remove(b),b.traverse(S=>{S.isMesh&&S.geometry.dispose()});for(const S of y)S.dispose();for(const S of[...pe.spots,...pe.points])t.remove(S),S.target&&t.remove(S.target),S.shadow&&S.shadow.map&&S.shadow.map.dispose()}function Bt(){tn=!0;for(const S of pe.defs)S.off=!0;b.traverse(S=>{S.isMesh&&S.material&&(S.material.isMeshBasicMaterial||S.material.userData.unlit)&&(S.visible=!1)}),Ee.traverse(S=>{S.isMesh&&S.material.userData.unlit&&(S.visible=!1)})}function Cn(S){for(const $ of S){He.add($);for(const V of at().get($)||[])V.visible=!1,V.userData.gateHidden=!0}}return{group:b,staticGroup:Ee,pool:pe,update:Ne,keyMeshes:at,stats:Ze,dispose:zt,marks:Cs,shade:yt,partMesh:pt,mats:g,darken:Bt,hide:Cn,batch:T,idOnly:_e,dress:()=>_}}const wi={cutter:'<svg viewBox="0 0 40 40"><path d="M8 26 L22 12 L28 18 L14 32 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 10 l6 -4 M30 14 l6 -2 M24 6 l2 -4" stroke="#ffb060" stroke-width="2.4" stroke-linecap="round"/></svg>',jump:'<svg viewBox="0 0 40 40"><path d="M20 30 V10 M11 18 L20 9 L29 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',crouch:'<svg viewBox="0 0 40 40"><path d="M20 9 V29 M11 21 L20 30 L29 21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 34 H31" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',kick:'<svg viewBox="0 0 40 40"><path d="M12 8 L16 22 L28 26 L30 31 L14 31 L8 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M31 14 l4 -3 M32 19 h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',pause:'<svg viewBox="0 0 40 40"><path d="M14 11 V29 M26 11 V29" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>',full:'<svg viewBox="0 0 40 40"><path d="M9 16 V9 H16 M24 9 H31 V16 M31 24 V31 H24 M16 31 H9 V24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',hand:'<svg viewBox="0 0 40 40"><path d="M12 22 V12 a2.5 2.5 0 0 1 5 0 V20 V9 a2.5 2.5 0 0 1 5 0 V20 V11 a2.5 2.5 0 0 1 5 0 V22 V16 a2.5 2.5 0 0 1 5 0 V25 c0 6 -4 10 -10 10 h-2 c-4 0 -7 -2 -9 -6 l-4 -7 a2.4 2.4 0 0 1 4 -2.5 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',use:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="20" r="3.5" fill="currentColor"/></svg>',throwI:'<svg viewBox="0 0 40 40"><path d="M9 30 Q14 12 31 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7 L32 10 L28 17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',put:'<svg viewBox="0 0 40 40"><rect x="12" y="10" width="16" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 24 V31 M15 27 L20 32 L25 27 M8 35 H32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'},Q_=`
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
`;function An(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function Pf(n,e,t,i){const s=2*Math.PI*n;return`<svg class="ring" viewBox="0 0 ${2*n+i+2} ${2*n+i+2}"><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="rgba(223,230,238,.18)"/><circle cx="${n+i/2+1}" cy="${n+i/2+1}" r="${n}" stroke="${t}" stroke-dasharray="${(s*e).toFixed(1)} ${s.toFixed(1)}" stroke-linecap="round"/></svg>`}function ey(n,e,{sim:t=null}={}){if(!document.getElementById("thud-css")){const r=An("style");r.id="thud-css",r.textContent=Q_,document.head.appendChild(r)}const i=An("div");if(i.id="thud",t){const[r,a,l,c]=t;for(const[o,f]of[["l",r],["r",a],["b",l],["t",c]])n.style.setProperty("--sim-"+o,f+"px")}const s={cut:An("div","tbn cut",wi.cutter),jmp:An("div","tbn jmp",wi.jump),cro:An("div","tbn cro",wi.crouch),kck:An("div","tbn kck",wi.kick),pz:An("div","tbn pz",wi.pause),ghost:An("div","ghost"),ctx:An("div","ctx")};s.cut.dataset.act="cutter",s.jmp.dataset.act="jump",s.cro.dataset.act="crouch",s.kck.dataset.act="kick",s.pz.dataset.act="pause";for(const[r,a]of[["fire",s.cut],["jump",s.jmp],["crouch",s.cro],["kick",s.kck],["pause",s.pz]])a.dataset.key=r,a.classList.add("tb");return i.append(s.ghost,s.ctx,s.kck,s.cro,s.jmp,s.cut,s.pz),n.appendChild(i),{hud:i,E:s}}const xr={key:"drift.mob.v1",def:{sens:1,inv:!1,k:1,op:.9,mir:!1,txt:1},lim:{sens:[.4,2.5],k:[.85,1.3],op:[.35,1],txt:[.9,1.5]}};function kf(n){const e={...xr.def};try{const t=JSON.parse(n&&n.getItem(xr.key)||"null");if(t&&typeof t=="object")for(const i of Object.keys(e))typeof t[i]==typeof e[i]&&(e[i]=t[i])}catch{}for(const[t,[i,s]]of Object.entries(xr.lim))e[t]=Math.max(i,Math.min(s,+e[t]||xr.def[t]));return e}const Fn={radius:56,deadIn:.12,deadOut:.08,runOn:.92,runOff:.8,runHold:.25,look:1.6,accel:.6,accelV:1500,ladderCone:.6,dbl:.3},Lf="drift.mob.tut.v1",Wr=["move","look","jump","crouch","use"];function ty(n,e,{input:t,onPause:i,onFull:s=null,haptic:r=()=>{},store:a=null,sim:l=null,mut:c=[]}={}){const o=new Set(c),{hud:f,E:p}=ey(n,e,{sim:o.has("nosafe")?null:l}),d=An("div","szone",'<div class="stick"></div>'),h=An("div","stk","<i></i>"),u=h.firstChild;p.ghost.remove(),f.prepend(d),f.appendChild(h);const v=An("div","",Pf(43,0,"#ffb060",4)).firstChild;v.setAttribute("class","hr"),p.cut.appendChild(v);const g=v.lastChild,m=2*Math.PI*43,w=An("span","tag");w.hidden=!0,p.cro.appendChild(w);const P=An("div","hpb","<i></i>");f.appendChild(P);const _=An("div","tbn fsb off",wi.full);_.dataset.act="full",_.dataset.key="full",_.classList.add("tb"),f.appendChild(_);const b=He=>{He.stopPropagation(),He.cancelable&&He.preventDefault(),!_.classList.contains("off")&&s&&s()};_.addEventListener("pointerdown",He=>{He.stopPropagation(),t.setDevice("touch"),He.cancelable&&He.preventDefault()}),_.addEventListener("pointerup",b),_.addEventListener("click",b);let T=kf(a);const y=()=>{o.has("noset")||(f.style.setProperty("--k",o.has("smallbtn")?.5:T.k),f.style.setProperty("--op",T.op),n.style.setProperty("--txt",T.txt),f.classList.toggle("mir",!!T.mir),n.classList.toggle("mir",!!T.mir))};y();const E={act:"",text:"",hold:!1,ring:0,held:!1,ladder:!1,heat:0,over:!1,kickCd:0,slow:1,hp:1},L=new Map,I={downs:0,cancels:0,roles:{}};let z=!1,D=!1,W=-1,U=-1,K=!1,ie=[0,0];const ee=()=>performance.now()/1e3,Ee=(He,Ke)=>{try{He.setPointerCapture(Ke)}catch{}};function le(He){let Ke=(He.x-He.ox)/Fn.radius,ut=(He.y-He.oy)/Fn.radius,dt=Math.hypot(Ke,ut);dt>1&&(Ke/=dt,ut/=dt,dt=1),u.style.transform=`translate(${(Ke*Fn.radius).toFixed(1)}px, ${(ut*Fn.radius).toFixed(1)}px)`,!K&&dt>Fn.deadIn?K=!0:K&&dt<Fn.deadOut&&(K=!1),o.has("nodead")&&(K=dt>0);const ne=K?Math.min(1,(dt-Fn.deadOut)/(1-Fn.deadOut))/Math.max(dt,1e-6):0;let Ut=Ke*ne*dt,gt=-ut*ne*dt;E.ladder&&Math.abs(Ut)<Fn.ladderCone&&!o.has("noladdersnap")&&(Ut=0),ie=[Ut,gt];const ft=ee();dt>=Fn.runOn?U<0&&(U=ft):dt<Fn.runOff&&(U=-1);const qe=U>=0&&ft-U>=Fn.runHold&&!o.has("norun");h.classList.toggle("run",qe),t.stick(Ut,gt,qe)}function _e(){K=!1,U=-1,ie=[0,0],t.stick(0,0,!1),h.classList.remove("on","run"),u.style.transform=""}function pe(He,Ke,ut){const dt=ee(),ne=Math.max(.001,dt-He.t),Ut=Ke-He.x,gt=ut-He.y,ft=Math.hypot(Ut,gt)/ne,qe=1+Fn.accel*Math.min(1,ft/Fn.accelV),Et=Fn.look*T.sens*qe*(o.has("noslow")?1:E.slow);t.look(Ut*Et,(T.inv?-gt:gt)*Et),ct+=Math.abs(Ut)+Math.abs(gt),He.t=dt}function ke(He,Ke,ut){if(He.pointerType==="mouse"||o.has("onefinger")&&L.size)return;t.setDevice("touch"),I.downs++,I.roles[Ke]=(I.roles[Ke]||0)+1;const dt={role:Ke,el:ut,x:He.clientX,y:He.clientY,t:ee(),ox:He.clientX,oy:He.clientY};if(L.set(He.pointerId,dt),ut&&Ee(ut,He.pointerId),Ke==="stick"){const ne=innerWidth,Ut=innerHeight,gt=64;dt.ox=Math.max(gt+20,Math.min(ne-gt-20,He.clientX)),dt.oy=Math.max(gt+20,Math.min(Ut-gt-20,He.clientY)),h.style.left=dt.ox+"px",h.style.top=dt.oy+"px",h.classList.add("on"),le(dt)}if(Ke==="cutter"&&(t.hold("cutter",!0),p.cut.classList.add("on")),Ke==="jump"&&(t.press("jump"),ze(p.jmp)),Ke==="kick"&&(t.press("kick"),ze(p.kck),r("kick")),Ke==="crouch"){const ne=ee();D?(D=!1,z=!1):z&&W>=0&&ne-W<Fn.dbl&&!o.has("nocrawl")?D=!0:z=!z,W=ne,t.hold("crouch",z),t.hold("crawl",D),Ue()}Ke==="pause"&&i&&i(),Ke==="use"&&(Ye.used=!0,E.hold?t.hold("interactHold",!0):t.press("interact"),ut.classList.add("on")),(Ke==="grab"||Ke==="put")&&(t.press("grab"),Ke==="put"&&r("throw")),Ke==="throw"&&(t.press("throw"),t.hold("throwHold",!0),r("throw")),Ke==="off"&&t.press("jump"),He.preventDefault()}function Fe(He){const Ke=L.get(He.pointerId);if(Ke){if(Ke.role==="stick"){Ke.x=He.clientX,Ke.y=He.clientY,le(Ke);return}(Ke.role==="look"||Ke.role==="cutter")&&(pe(Ke,He.clientX,He.clientY),Ke.x=He.clientX,Ke.y=He.clientY)}}function te(He){const Ke=L.get(He.pointerId);Ke&&(He.type==="pointercancel"&&I.cancels++,L.delete(He.pointerId),Ke.role==="stick"&&_e(),Ke.role==="cutter"&&(t.hold("cutter",!1),p.cut.classList.remove("on")),Ke.role==="use"&&(t.hold("interactHold",!1),Ke.el&&Ke.el.classList.remove("on")),Ke.role==="throw"&&t.hold("throwHold",!1))}function ze(He){He.classList.add("on"),setTimeout(()=>He.classList.remove("on"),140)}function Ue(){w.hidden=!(z||D),w.textContent=e(D?"mob.tag.crawl":"mob.tag.crouch"),p.cro.classList.toggle("on",z||D)}d.addEventListener("pointerdown",He=>ke(He,"stick",d));for(const[He,Ke]of[[p.cut,"cutter"],[p.jmp,"jump"],[p.cro,"crouch"],[p.kck,"kick"],[p.pz,"pause"]])He.addEventListener("pointerdown",ut=>{ut.stopPropagation(),ke(ut,Ke,He)});addEventListener("pointerdown",He=>{He.pointerType!=="touch"||L.has(He.pointerId)||(t.setDevice("touch"),!(He.target.closest&&He.target.closest("#thud .szone, #thud .tbn, #thud .pill, #thud .tut, .panel, .mscr, button, a, input"))&&(!n.classList.contains("mob")||n.classList.contains("paused")||ke(He,"look",null)))},!0),addEventListener("pointermove",Fe,!0),addEventListener("pointerup",te,!0),o.has("nocancel")||addEventListener("pointercancel",te,!0);const Xe=()=>{if(!o.has("noreset"))for(const[He]of[...L])te({pointerId:He,type:"pointercancel"})};for(const He of["dblclick","contextmenu"])f.addEventListener(He,Ke=>Ke.preventDefault());let Ve="";function Je(He,Ke,ut,dt,ne,Ut){const gt=An("div","pill tb "+He,`<span class="ic">${Ke}${Ut?Pf(18,0,"#84cbcd",3.5):""}</span><span>${ut}${dt?`<span class="pv">${dt}</span>`:""}</span>`);return gt.dataset.key=ne==="use"?"e":ne,gt.dataset.act=ne,gt.addEventListener("pointerdown",ft=>{ft.stopPropagation(),ke(ft,ne,gt)}),gt}function lt(){const He=[E.act,E.text,E.hold,E.held,E.ladder].join("|");if(He!==Ve){Ve=He;for(const[Ke,ut]of[...L])(ut.role==="use"||ut.role==="grab"||ut.role==="throw"||ut.role==="put"||ut.role==="off")&&te({pointerId:Ke,type:"pointerup"});p.ctx.textContent="",!o.has("noctx")&&(E.act==="e"&&E.text&&p.ctx.appendChild(Je(E.hold?"hold":"",wi.use,E.text,E.hold?e("mob.btn.hold"):"","use",E.hold)),E.held?(p.ctx.appendChild(Je("",wi.throwI,e("mob.btn.throw"),"","throw")),p.ctx.appendChild(Je("alt",wi.put,e("mob.btn.put"),"","put"))):E.act==="grip"&&p.ctx.appendChild(Je("alt",wi.hand,e("mob.btn.grab"),E.text,"grab")),E.ladder&&p.ctx.appendChild(Je("alt",wi.jump,e("mob.btn.off"),"","off")))}}const Ye={i:-1,done:!1,log:[]};try{Ye.done=!!(a&&a.getItem(Lf))}catch{Ye.done=!1}let vt=null,_t=0,ct=0,bt=0;function Nt(){if(vt&&vt.remove(),Ye.i>=Wr.length){Ye.done=!0,vt=null;try{a&&a.setItem(Lf,"1")}catch{}return}vt=An("div","tut",`<p>${e("mob.tut."+Wr[Ye.i])}</p>`),vt.dataset.step=Wr[Ye.i];const He=An("button","",e("mob.tut.skip"));He.type="button",He.addEventListener("pointerdown",Ke=>{Ke.stopPropagation(),Ye.log.push("skip"),Ye.i=Wr.length,Nt()}),vt.appendChild(He),f.appendChild(vt),_t=ct=bt=0}function Ot(He){if(Ye.done||o.has("notut"))return;if(Ye.i<0){Ye.i=0,Nt();return}const Ke=Wr[Ye.i];let ut=!1;bt+=He,Ke==="move"&&(Math.hypot(ie[0],ie[1])>.3&&(_t+=He),ut=_t>1),Ke==="look"&&(ut=ct>120),Ke==="jump"&&(ut=!!Ye.jumped),Ke==="crouch"&&(ut=!!Ye.crouched),Ke==="use"&&(ut=!!Ye.used||bt>25),ut&&(Ye.log.push(Ke),Ye.i++,Nt())}d.addEventListener("pointerdown",()=>{},!0),p.jmp.addEventListener("pointerdown",()=>{Ye.jumped=!0}),p.cro.addEventListener("pointerdown",()=>{Ye.crouched=!0});let pt=ee();return{hud:f,E:p,zone:d,update(He){Object.assign(E,He);const Ke=ee(),ut=Math.min(.5,Ke-pt);if(pt=Ke,lt(),E.act==="e"&&E.hold){const dt=p.ctx.querySelector(".pill.hold .ring circle:last-child");if(dt){const ne=2*Math.PI*18;dt.setAttribute("stroke-dasharray",`${(ne*Math.max(0,Math.min(1,E.ring))).toFixed(1)} ${ne.toFixed(1)}`)}}g.setAttribute("stroke-dasharray",`${(m*Math.max(0,Math.min(1,E.heat))).toFixed(1)} ${m.toFixed(1)}`),g.setAttribute("stroke",E.over?"#ff5a3a":"#ffb060"),p.cut.classList.toggle("over",!!E.over),p.cut.classList.toggle("hint",E.act==="cut"),p.kck.classList.toggle("cd",E.kickCd>0),P.firstChild.style.width=(Math.max(0,Math.min(1,E.hp))*100).toFixed(0)+"%";for(const dt of L.values())dt.role==="stick"&&le(dt);E.used&&(Ye.used=!0),n.classList.contains("mob")&&!n.classList.contains("paused")&&Ot(ut),f.dataset.ctx=p.ctx.children.length?[...p.ctx.children].map(dt=>dt.dataset.act).join(","):"",f.dataset.touches=String(L.size),f.dataset.crouch=D?"crawl":z?"1":"0"},settings:()=>({...T}),set(He,Ke){He==="reset"?T={...xr.def}:T={...T,[He]:Ke},T=kf({getItem:()=>JSON.stringify(T)}),y();try{a&&a.setItem(xr.key,JSON.stringify(T))}catch{}},releaseAll:Xe,setFull(He){const Ke=o.has("fsbtnalways")?!1:!He||o.has("nofsbtn");_.classList.toggle("off",Ke),n.style.setProperty("--fsw",Ke?"0px":"60px"),f.dataset.full=Ke?"":"1"},crouchState:()=>({crouch:z,crawl:D}),clearCrouch(){z=D=!1,t.hold("crouch",!1),t.hold("crawl",!1),Ue()},tut:Ye,stats:()=>({...I,touches:L.size,roles:[...L.values()].map(He=>He.role),stick:ie.slice()})}}const ny={"mob.mock.zone.move":"стик: где лёг палец","mob.mock.zone.look":"обзор: веди пальцем","mob.mock.verb.use":"Открыть","mob.mock.verb.use.sub":"торговый терминал","mob.mock.verb.wheel":"Крутить","mob.mock.verb.wheel.sub":"держи палец","mob.mock.crouch.tag":"вкл","mob.btn.grab":"Схватить","mob.btn.throw":"Бросить","mob.btn.put":"Положить","mob.btn.use":"Взаимодействовать","mob.btn.off":"Слезть","mob.btn.hold":"держи","mob.tag.crouch":"вкл","mob.tag.crawl":"ползу","mob.start.title":"Нажми, чтобы начать","mob.start.sub":"Касание включит звук и полный экран","mob.resume":"Нажми, чтобы продолжить","mob.rotate.title":"Поверни устройство","mob.rotate.sub":"ДРЕЙФ играется в альбомной ориентации","mob.a2hs":"Полный экран в Safari: «Поделиться», потом «На экран Домой», и открывай игру оттуда","mob.a2hs.close":"Понятно","mob.inapp":"Для полного экрана откройте игру кнопкой ▶️ в боте или в Safari","mob.tut.move":"Стик слева: положи палец и веди, чтобы идти. До упора - бег","mob.tut.look":"Правая половина экрана: веди пальцем, чтобы оглядеться","mob.tut.jump":"Кнопка со стрелкой вверх: прыжок","mob.tut.crouch":"Кнопка со стрелкой вниз: присесть. Двойное касание: ползти","mob.tut.use":"Когда рядом что-то можно сделать, над кнопками появится кнопка с действием","mob.tut.skip":"Пропустить","tab.controls":"Управление","mob.set.title":"Управление","mob.set.sens":"Чувствительность обзора","mob.set.inv":"Инверсия по вертикали","mob.set.size":"Размер кнопок","mob.set.alpha":"Прозрачность кнопок","mob.set.mirror":"Кнопки слева, стик справа","mob.set.text":"Размер текста","mob.set.on":"вкл","mob.set.off":"выкл","mob.set.reset":"Сбросить управление","mob.lost.title":"Картинка остановилась","mob.lost.sub":"Видеокарта сбросила игру. Прогресс сохранён на входе в последнюю комнату","mob.lost.restart":"Перезапустить","mob.lost.wait":"Восстанавливаю картинку…"},iy={"mob.mock.zone.move":"stick: wherever your thumb lands","mob.mock.zone.look":"look: drag","mob.mock.verb.use":"Open","mob.mock.verb.use.sub":"trade terminal","mob.mock.verb.wheel":"Turn","mob.mock.verb.wheel.sub":"keep holding","mob.mock.crouch.tag":"on","mob.btn.grab":"Grab","mob.btn.throw":"Throw","mob.btn.put":"Put down","mob.btn.use":"Interact","mob.btn.off":"Let go","mob.btn.hold":"hold","mob.tag.crouch":"on","mob.tag.crawl":"crawl","mob.start.title":"Tap to start","mob.start.sub":"This tap turns on sound and full screen","mob.resume":"Tap to continue","mob.rotate.title":"Rotate your device","mob.rotate.sub":"DRIFT is played in landscape","mob.a2hs":"Full screen in Safari: tap Share, then Add to Home Screen, and open the game from there","mob.a2hs.close":"Got it","mob.inapp":"For full screen, open the game with the ▶️ button in the bot or in Safari","mob.tut.move":"Stick on the left: put your thumb down and slide to walk. All the way: run","mob.tut.look":"Right half of the screen: drag to look around","mob.tut.jump":"Button pointing up: jump","mob.tut.crouch":"Button pointing down: crouch. Double tap: crawl","mob.tut.use":"When there is something to do nearby, a button with the action appears above the others","mob.tut.skip":"Skip","tab.controls":"Controls","mob.set.title":"Controls","mob.set.sens":"Look sensitivity","mob.set.inv":"Invert vertical look","mob.set.size":"Button size","mob.set.alpha":"Button opacity","mob.set.mirror":"Buttons left, stick right","mob.set.text":"Text size","mob.set.on":"on","mob.set.off":"off","mob.set.reset":"Reset controls","mob.lost.title":"The picture stopped","mob.lost.sub":"The graphics card reset the game. Progress is saved at the entrance to the last room","mob.lost.restart":"Restart","mob.lost.wait":"Restoring the picture…"},If={ru:{grip:"Захват",cut:"Резак",weld:"Сварка",toWeld:"Режим: рез",toCut:"Режим: сварка",snap:"отпусти: встанет на место среза",refuse:{мелко:"слишком мелко","много кусков":"много обрезков - убери лишние на пол или в люк","в руках":"сначала положи",контур:"контур сам себя пересекает",объёмная:"вырез - только в плоской детали",сложно:"слишком сложный рез: веди линию проще",сбой:"рез не вышел, деталь цела"},short:"мало - доведи линию до края детали",cablev:{join:"кабель - сварить концы",link:"кабель - сварить с кабелем «{with}»",цел:"кабель цел","не здесь":"разрыв не здесь"},cutv:{снять:"снять",резать:"резать",прихватить:"прихватить",сорвать:"болты сняты: сорви захватом ({F})",перерезать:"перерезать",разбить:"разбить",взорвётся:"нагреть, взорвётся",нет:"не режется",болты:"болтов осталось {n}, они светятся"},shell:"не режется",weldv:"варить",seamHere:"стык: {R} - сварка",keyR:"R",keyF:"F",touchR:"«Режим»",touchF:"«Схватить»",world:"неподвижное",tooFar:"далеко",lead:"веди резаком: линия будущего реза",release:"отпусти - разрежет по линии",poly:"отпусти - разрежет по ломаной",hole:"отпусти - вырежет отверстие",weldno:{упирается:"не варится: упирается в {B}","нет касания":"не варится: нет касания","далеко от стыка":"не варится: далеко от стыка","не тот режим":"не тот режим: {R} - рез","не варится":"это не варится",окно:"к окну не варится",дверь:"к двери не варится",люк:"к люку не варится",прижми:"прижми деталь к стене или к другой детали",сварено:"сварено",держится:"уже держится",далеко:"не варится: далеко"},holds:"держится на {k} ({n})",heavy:"тяжело: потащишь волоком",dragging:"тяжело: тащишь волоком",strain:"шов трещит: {k} %",broke:"Шов порвался",fell:"Падение с {h} м: -{d}",died:"Разбилась. Начать сначала.",exit:"Выход. Отсек пройден.",done:"Отсек пройден",doneT:"Время {t} · путь: {p}",again:"Ещё раз",route:{weld:"сварка вверх",duct:"воздуховод",power:"питание",link:"перемычка",other:"свой"},ride:"На своей ноше не стоят: отпущена",turn:"Повернуть",hint:"WASD ход · мышь взгляд · F инструмент · R рез или сварка, с ношей - повернуть · ЛКМ действие · Q бросок · E взаимодействие · любая панель снимается с четырёх болтов",dead:"нет питания",close:"E или касание: закрыть",dying:"Люк открылся. Начать сначала.",touch:"слева ход, справа взгляд, Резак - срезать болты панелей, бросок на люк - проверить его",v:{open:"Открыть",shut:"Закрыть",breaker:"Рубильник",read:"Читать",wheel:"Крутить штурвал",lift:"Платформа"}},en:{grip:"Grab",cut:"Cutter",weld:"Welder",toWeld:"Mode: cut",toCut:"Mode: weld",snap:"release: it fits back on the cut",refuse:{мелко:"too small to cut","много кусков":"too many offcuts - clear some to the floor or the hatch","в руках":"put it down first",контур:"the outline crosses itself",объёмная:"holes only in flat parts",сложно:"too complex a cut: draw a simpler line",сбой:"the cut failed, the part is intact"},short:"too short - take the line to the edge of the part",cablev:{join:"cable - weld the ends",link:"cable - weld to «{with}»",цел:"the cable is whole","не здесь":"the break is not here"},cutv:{снять:"remove",резать:"cut",прихватить:"tack",сорвать:"bolts are off: pull it with the grip ({F})",перерезать:"sever",разбить:"break",взорвётся:"heat it, it will blow",нет:"cannot be cut",болты:"bolts left {n}, they glow"},shell:"cannot be cut",weldv:"weld",seamHere:"seam: {R} to weld",keyR:"R",keyF:"F",touchR:'"Mode"',touchF:'"Grab"',world:"fixed structure",tooFar:"too far",lead:"move the cutter: the line of the cut",release:"release to cut along the line",poly:"release to cut along the path",hole:"release to cut the hole out",weldno:{упирается:"no weld: it sits inside {B}","нет касания":"no weld: not touching","далеко от стыка":"no weld: far from the seam","не тот режим":"wrong mode: {R} to cut","не варится":"cannot be welded",окно:"no weld to a window",дверь:"no weld to a door",люк:"no weld to a hatch",прижми:"press the part against a wall or another part",сварено:"welded",держится:"already held",далеко:"no weld: too far"},holds:"held by {k} ({n})",heavy:"heavy: you will drag it",dragging:"heavy: dragging",strain:"the seam is cracking: {k}%",broke:"The seam tore",fell:"Fell {h} m: -{d}",died:"The fall was fatal. Starting over.",exit:"Exit. The compartment is cleared.",done:"Compartment cleared",doneT:"Time {t} · route: {p}",again:"Again",route:{weld:"welded steps",duct:"air duct",power:"power",link:"jumper cable",other:"your own"},ride:"You cannot stand on what you carry: dropped",turn:"Rotate",hint:"WASD move · mouse look · F tool · R cut or weld, rotate when carrying · LMB act · Q throw · E use · panels come off after four bolts",dead:"no power",close:"E or tap to close",dying:"The hatch opened. Starting over.",touch:"left side moves, right side looks, Cutter cuts panel bolts, throw something on a hatch to test it",v:{open:"Open",shut:"Close",breaker:"Breaker",read:"Read",wheel:"Turn the wheel",lift:"Lift"}}},Df="drift.room.hint.v1",zf="drift.mob.tut.v1";function sy(n,e,{fps:t=!1,input:i,coarse:s=!1,sim:r=null}={}){const a=If[e]||If.ru,l=n.createElement("div");l.id="rhud",l.innerHTML=`<div id="rx"></div><div id="rtgt"></div><div id="rbar"><i></i></div><div id="rhp"><i></i></div><div id="rtool"></div><div id="rhelp">${a.hint}</div>
    <div id="rnote" class="panel" hidden><div id="rnotet"></div><div id="rnotec">${a.close}</div></div><div id="rflash"></div><div id="rmsg" hidden></div><div id="rdone" hidden><b id="rdonet"></b><div id="rdones"></div><button id="rdoneb" type="button">${a.again}</button></div>
    <div id="rhint" hidden></div><button id="rmode" type="button">${a.toWeld}</button><button id="rturn" type="button">${a.turn}</button><pre id="rfps" ${t?"":"hidden"}></pre>`,n.body.appendChild(l);const c=_=>l.querySelector("#"+_),o=n.createElement("style");o.textContent=`#rhud{position:fixed;inset:0;pointer-events:none;font:13px/1.35 system-ui,sans-serif;color:#cfe2ff;z-index:5}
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
  html,body,canvas{touch-action:none;overscroll-behavior:none}`,n.head.appendChild(o);const f=n.createElement("div");f.id="ui",n.body.appendChild(f);const p=e==="en"?iy:ny,d=(()=>{try{return localStorage}catch{return null}})(),h={getItem:_=>_===zf?"1":d?d.getItem(_):null,setItem:(_,b)=>{_!==zf&&d&&d.setItem(_,b)}},u=n.documentElement,v=()=>!!(u.requestFullscreen&&n.fullscreenEnabled&&!n.fullscreenElement),g=ty(f,_=>p[_]??_,{input:i,onPause:()=>{},onFull:()=>{const _=u.requestFullscreen&&u.requestFullscreen();_&&_.catch&&_.catch(()=>{})},store:h,sim:r});g.setFull(v()),n.addEventListener("fullscreenchange",()=>g.setFull(v()));const m=_=>{const b=_==="touch";f.classList.toggle("mob",b),l.classList.toggle("mob",b),n.documentElement.dataset.roomInput=_};if(m(i.device),i.onDevice(m),s){let _=!1;try{_=!!(d&&d.getItem(Df))}catch{}if(!_){const b=c("rhint");b.textContent=a.touch,b.hidden=!1,setTimeout(()=>{b.hidden=!0},14e3);try{d&&d.setItem(Df,"1")}catch{}}}let w=!1;const P={root:l,ui:f,touch:g,tool(_,b){c("rtool").textContent=_==="cut"?b==="weld"?a.weld:a.cut:a.grip,c("rmode").textContent=b==="weld"?a.toCut:a.toWeld,c("rmode").classList.toggle("weld",b==="weld")},onMode(_){c("rmode").addEventListener("click",_)},target(_,b,T,y){c("rtgt").classList.toggle("no",!!y);const E=_?_+(T?" · "+a.dead:b&&i.device!=="touch"?" · E: "+b.toLowerCase():""):"";c("rtgt").textContent!==E&&(c("rtgt").textContent=E)},bar(_){const b=c("rbar");b.style.display=_>0&&_<1?"block":"none",b.firstChild.style.width=Math.round(_*100)+"%"},note(_){w=!!_,c("rnote").hidden=!_,c("rnotet").textContent=_||""},get noteOpen(){return w},hp(_){c("rhp").style.display=_<99.5?"block":"none",c("rhp").firstChild.style.width=Math.max(0,_)+"%"},carry(_){P.carrying!==_&&(P.carrying=_,l.classList.toggle("carry",_))},onTurn(_){c("rturn").addEventListener("click",_)},flash(_){c("rflash").style.opacity=String(Math.min(.85,_))},msg(_){const b=c("rmsg");b.hidden=!_,b.textContent=_||""},done(_,b){const T=Math.floor(_/60),y=Math.floor(_%60);c("rdonet").textContent=a.done,c("rdones").textContent=a.doneT.replace("{t}",T+":"+String(y).padStart(2,"0")).replace("{p}",a.route[b]||a.route.other),c("rdone").hidden=!1},fps(_){c("rfps").textContent=_},L:a};return c("rnote").addEventListener("click",()=>P.note("")),c("rdoneb").addEventListener("click",()=>location.reload()),P}const Nf={ru:{flight:"пролёт трапа",gallery:"пол галереи",rail:"перила галереи",stairstub:"остаток трапа",coldbox:"холодильная камера",grille:"решётка воздуховода",outerwall:"внешний лист",ductlamp:"аварийный огонь",lift:"грузовая платформа",button:"кнопка платформы",wheel:"штурвал гермодвери",hermetic:"гермодверь",duct:"воздуховод",ductwall:"стенка воздуховода",outersheet:"внешний лист",wall:"обшивка",floor:"пол",ceil:"потолок",stub:"обшивка тамбура",door:"дверь",glass:"окно",breaker:"щиток",screen:"табло",note:"записка",cabinet:"каркас шкафа",shelf:"стеллаж",pipe:"труба",crate:"ящик",crateL:"большой ящик",tank:"баллон",top:"столешница",leg:"ножка стола",rod:"обрезок ножки",monitor:"табло",shard:"осколок",pad:"утеплитель",tube:"труба",tray:"кабельный лоток",jbox:"распредкоробка",truss:"несущий каркас",gate:"рама шлюза",tileW:"панель стены",tileF:"панель пола",tileC:"панель потолка",hull:"внешняя обшивка",hullBolt:"болт внешней обшивки",leaf:"дверца шкафа",side:"стенка шкафа",pallet:"поддон",plate:"снятая панель",plank:"полка",sheet:"лист обшивки",scrap:"обломок",piece:"{s}, кусок",frame:"{s}, каркас",hatch:"люк {n}",bolt:"болт панели",panel:"панель",vent:"вентрешётка",ventBolt:"винт решётки",cable:"кабель"},en:{flight:"stair flight",gallery:"gallery deck",rail:"gallery rail",stairstub:"stair remains",coldbox:"cold chamber",grille:"duct grille",outerwall:"outer skin",ductlamp:"emergency light",lift:"cargo lift",button:"lift button",wheel:"blast door wheel",hermetic:"blast door",duct:"air duct",ductwall:"duct wall",outersheet:"outer skin",wall:"plating",floor:"floor",ceil:"ceiling",stub:"passage plating",door:"door",glass:"window",breaker:"breaker",screen:"screen",note:"note",cabinet:"cabinet frame",shelf:"rack",pipe:"pipe",crate:"crate",crateL:"large crate",tank:"gas tank",top:"table top",leg:"table leg",rod:"rod offcut",monitor:"screen",shard:"shard",pad:"insulation",tube:"pipe",tray:"cable tray",jbox:"junction box",truss:"load-bearing frame",gate:"gate frame",tileW:"wall panel",tileF:"floor panel",tileC:"ceiling panel",hull:"outer plating",hullBolt:"outer plating bolt",leaf:"cabinet door",side:"cabinet wall",pallet:"pallet",plate:"loose panel",plank:"shelf",sheet:"plating sheet",scrap:"scrap",piece:"{s}, piece",frame:"{s}, frame",hatch:"hatch {n}",bolt:"panel bolt",panel:"panel",vent:"vent grille",ventBolt:"grille screw",cable:"cable"}},Ko={ru:{hinge:"петля",rivet:"заклёпка",weld:"крепление",dowel:"крепление",seam:"шов",rail:"рельс",clip:"хомут",mount:"болт кронштейна",many:{hinge:"петлях",rivet:"заклёпках",weld:"креплениях",dowel:"креплениях",seam:"шве",rail:"рельсе",clip:"хомутах",mount:"болтах кронштейна"}},en:{hinge:"hinge",rivet:"rivet",weld:"fastening",dowel:"fastening",seam:"seam",rail:"rail",clip:"clip",mount:"bracket bolt",many:{hinge:"hinges",rivet:"rivets",weld:"fastenings",dowel:"fastenings",seam:"the seam",rail:"the rail",clip:"clips",mount:"bracket bolts"}}};function ry(n,e,t,i,s){if(!i)return"";const r=Nf[t]||Nf.ru,a=l=>{const c=((e.texts||{})[t]||{})["name."+l];return typeof c=="string"?c:""};if(i.kind==="hatch")return a(i.id)||r.hatch.replace("{n}",String(i.number));if((i.kind==="bolt"||i.kind==="plate")&&/^t[wesnfc]\d/.test(i.id)){const l=i.id.endsWith(".hull"),c=i.id[1];return i.kind==="bolt"?l?r.hullBolt:r.bolt:l?r.hull:c==="f"?r.tileF:c==="c"?r.tileC:r.tileW}if(i.kind==="bolt"||i.kind==="plate"){const l=n.panels.find(o=>o.id===i.id),c=l&&l.panel==="vent";return i.kind==="bolt"?c?r.ventBolt:r.bolt:a(i.id)||(c?r.vent:r.panel)}if(i.kind==="cable")return a(i.id)||r.cable;if(i.kind==="note")return a(i.id)||r.note;if(i.kind==="part"){const l=String(i.id).split("#")[0],c=s&&s.get(i.id)==="door"?n.parts.find(f=>f.id===l):null,o=a(l)||c&&a(c.prefab)||r[s&&s.get(i.id)]||"";return o&&l!==i.id?r.piece.replace("{s}",o):o}return i.kind==="static"&&i.box&&i.box.kind==="cabinet"?a(i.id)?r.frame.replace("{s}",a(i.id)):r.cabinet:i.kind==="static"&&i.box&&i.box.kind==="door"&&n.doors.some(l=>l.id===i.box.door&&l.kind==="hermetic")?a(i.id)||r.hermetic:i.kind==="static"&&(a(i.id)||r[i.box?i.box.kind:""])||""}const oy=["ring.sec07.coldstore"],Jd=["panel_off","bolt_cut","joint_cut","split","part_free","cable_cut","cable_weld","weld","plate_welded","panel_weld","panel_seat","door_welded","grab","drop","turn","lift_go","lift_blocked","lift_dead","door_wheel","door_open","door_dead","hull_off","sealed","death","hatch_open","breaker","explode","window_broken","cut_refused","note_take","read"],hr={stall:180,stalls:4,seq:48,lift:1.5,duct:4,up:.25},ay=new Set(["bolt_cut","joint_cut","split","cable_cut"]),ly=new Set(["weld","cable_weld","plate_welded","panel_weld","door_welded"]),cy=new Set(Jd.filter(n=>!["grab","drop","turn","read","note_take","cut_refused","door_dead","lift_dead","lift_blocked"].includes(n)));function uy({C:n,S:e,lifts:t=null,mut:i=new Set}){const s=!!(n&&n.climb&&Array.isArray(n.climb.paths)),r=s&&oy.includes(n.id),a=s&&n.portals.find(Fe=>Fe.id===n.climb.exit),l=s&&n.statics.find(Fe=>Fe.kind==="gallery"),c=s?l?l.y1:a&&a.y0||0:0,o=s&&n.voids||[];let f=0,p=0,d=!1,h=-99,u=-99,v=!1,g="",m=0,w=0,P=0,_=0,b=0,T=0,y=0,E=null,L=!1;const I=[],z=[],D=new Uint32Array(201),W=(Fe,te)=>te.x>Fe.x0&&te.x<Fe.x1&&te.z>Fe.z0&&te.z<Fe.z1&&te.y+.3>Fe.y0&&te.y<Fe.y1,U=Fe=>{if(!t)return!1;for(const te of t.values()){const ze=te.pt.p,Ue=te.pt.h;if(Fe.x>ze[0]-Ue[0]-.1&&Fe.x<ze[0]+Ue[0]+.1&&Fe.z>ze[2]-Ue[2]-.1&&Fe.z<ze[2]+Ue[2]+.1&&Math.abs(Fe.y-(te.y+Ue[1]))<.2)return!0}return!1},K=()=>i.has("telpath")?"other":f-h<hr.lift?d?"link":"power":f-u<hr.duct?"duct":m>0?"weld":"other";function ie(Fe){const te=Fe.kind;if(ay.has(te)&&w++,ly.has(te)&&m++,te==="hull_off"&&P++,te==="sealed"&&_++,te==="death"&&b++,te==="cable_weld"&&Fe.how==="link"&&(d=!0),cy.has(te)&&ee(),!Jd.includes(te))return;const ze=z[z.length-1];ze&&ze[0]===te?ze[1]++:(z.push([te,1]),z.length>hr.seq&&z.shift())}function ee(){y=f,E=null}function Ee(Fe,te,ze){if(!s||L)return;f+=Fe,ze>0&&D[Math.min(200,Math.round(ze))]++;const Ue=e.evN||0;if(Ue>p){const Ve=e.events.slice(-Math.min(Ue-p,e.events.length));p=Ue;for(const Je of Ve)ie(Je)}if(!te)return;U(te)&&(h=f),o.some(Ve=>W(Ve,te))&&(u=f);const Xe=te.y>c-hr.up;if(Xe&&!v&&(g=K()),v=Xe,te.y>T+.3&&(T=te.y,ee()),f-y>=hr.stall&&(!E&&I.length<hr.stalls&&(E=[Math.round(te.x*10),Math.round(te.y*10),Math.round(te.z*10),0],I.push(E)),E&&(E[3]=Math.min(86400,Math.round(f-y)))),e.exit)return ke("exit")}function le(){let Fe=0;for(const ze of D)Fe+=ze;if(!Fe)return 0;let te=0;for(let ze=0;ze<=200;ze++)if(te+=D[ze],te>=.95*Fe)return ze;return 200}function _e(Fe){const te={v:1,room:n.id,path:Fe,sec:Math.min(86400,Math.round(f)),cuts:Math.min(1e5,w),welds:Math.min(1e5,m),breaches:Math.min(1e3,P),seals:Math.min(1e3,_),deaths:Math.min(1e3,b),fp95:le(),stalls:I.map(ze=>ze.slice())};return Fe==="other"&&(te.seq=z.map(([ze,Ue])=>Ue>1?`${ze}*${Math.min(9999,Ue)}`:ze).join(",")),te}let pe=null;function ke(Fe){if(!s||L||Fe!=="exit"&&f<5)return null;L=!0;const te=_e(Fe==="exit"?g||K():"none");return pe&&pe(te,Fe),te}return{on:s,known:r,frame:Ee,packet:_e,finish:ke,get sent(){return L},set onSend(Fe){pe=Fe},path:()=>g}}function fy({cfg:n,dev:e,tier:t,send:i=null}){const s=String(n&&n.api||"").replace(/\/+$/,""),r=String(n&&n.bot||"");return!s||!r?null:(a,l)=>{const c=JSON.stringify({...a,bot:r,dev:e,tier:t});if(i)return i(s+"/drift/rev",c);try{l!=="exit"&&navigator.sendBeacon?navigator.sendBeacon(s+"/drift/rev",c):fetch(s+"/drift/rev",{method:"POST",body:c,keepalive:!0}).catch(()=>{})}catch{}return!0}}var _l={api:"https://rtc.harma.cc",bot:"theundertaker_test_bot",flavor:"test",url:"https://hara-apps.github.io/drift-test/",net:"https://net.harma.cc",ver:"7188522"};function dy(n=typeof location<"u"?location:null){const e=typeof _l<"u"&&_l?{..._l}:{api:"",bot:"",flavor:"none"};try{if(n&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname)){const t=new URLSearchParams(n.search);t.get("api")&&(e.api=t.get("api")),t.get("bot")&&(e.bot=t.get("bot"))}}catch{}return e.api=String(e.api||"").replace(/\/+$/,""),e}function hy(n=typeof location<"u"?location:null,{bench:e=!1,game:t=!0}={}){if(!t||!n)return!1;let i=!1;try{i=new URLSearchParams(n.search).has("api")}catch{i=!1}return/^(localhost|127\.0\.0\.1|\[::1\])$/.test(n.hostname||"")||e?i:!0}const Uf=["всё","без теней","без постобработки","простой шейдер","без света комнаты","всё снова"];async function py(n){const{renderer:e,scene:t,post:i,el:s}=n,r=e.getContext(),a=new Uint8Array(4),l=T=>new Promise(y=>setTimeout(y,T)),c=(T,y)=>{y(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,a);const E=[];for(let L=0;L<T;L++){const I=performance.now();y(),r.readPixels(0,0,1,1,r.RGBA,r.UNSIGNED_BYTE,a),E.push(performance.now()-I)}return E.sort((L,I)=>L-I),E[E.length>>1]},o=new us({color:8421504}),f=n.lights.filter(T=>T.castShadow),p=n.lights.map(T=>[T,T.visible]),d=T=>{for(const y of f)y.castShadow=T!=="без теней";t.overrideMaterial=T==="простой шейдер"?o:null;for(const[y,E]of p)y.visible=T==="без света комнаты"?!1:E;for(const y of f)y.shadow&&(y.shadow.needsUpdate=!0)},h=T=>()=>{for(const y of f)y.shadow&&(y.shadow.needsUpdate=!0);T==="без постобработки"?(e.setRenderTarget(null),e.clear(),e.render(t,n.camera)):n.renderScene()},u=[1,1.5,2].filter(T=>T<=Math.max(1,n.dprMax)+1e-6),v=[],g=n.views.length*u.length*Uf.length,m=T=>{s.textContent=T};for(const T of n.views)for(const y of u){e.setPixelRatio(y),e.setSize(innerWidth,innerHeight),i&&i.resize&&i.resize(),n.pose(T);for(const E of Uf){d(E),await l(30);const L=c(n.frames||15,h(E));v.push([T,y,E,L]),m(`ЗАМЕР ${v.length}/${g}
`+v.slice(-6).map(I=>`${I[0]}  ${I[1]}  ${I[2]}  ${I[3].toFixed(1)}`).join(`
`))}}d("всё");const w=r.getExtension("WEBGL_debug_renderer_info"),_=`ЗАМЕР КАДРА КОМНАТЫ (мс, без синхронизации с экраном; 16,7 мс = 60 к/с)
${w?r.getParameter(w.UNMASKED_RENDERER_WEBGL):r.getParameter(r.VERSION)}
экран ${innerWidth}x${innerHeight}, devicePixelRatio ${devicePixelRatio}, комната ${n.roomId}, уровень ${n.tier}
`+v.map(([T,y,E,L])=>`${String(T).padEnd(6)} dpr ${String(y).padEnd(3)} ${E.padEnd(20)} ${L.toFixed(1).padStart(6)}`).join(`
`)+`

Скопируйте этот текст или сделайте снимок экрана.`;document.documentElement.dataset.roomProbe=JSON.stringify(v),m(_);const b=document.createElement("button");return b.textContent="Скопировать таблицу",b.style.cssText="position:fixed;left:8px;bottom:40px;padding:8px 14px;font:14px system-ui;background:#05090d;color:#dfe6ee;border:1px solid #84cbcd;border-radius:5px;z-index:10",b.onclick=async()=>{try{await navigator.clipboard.writeText(_),b.textContent="Скопировано"}catch{const T=document.createElement("textarea");T.value=_,document.body.appendChild(T),T.select();try{document.execCommand("copy"),b.textContent="Скопировано"}catch{b.textContent="Выделите текст"}T.remove()}},document.body.appendChild(b),v}const my={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"wood_board",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},gy={paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c9c1ab",rough:[.55,.78],metal:0,normal:.8,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"steel_bare"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#3d4247"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#2f7f86",rough:[.5,.7],metal:0,normal:.8,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"steel_bare"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",rough:[.5,.7],metal:0,normal:.8,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"steel_bare"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.55,.75],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},xy={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},_i={aliases:my,materials:gy,cores:xy},vy={paint:{source:"https://ambientcg.com/view?id=Paint004",license:"CC0-1.0",credit:"ambientCG (Paint004), CC0",from:"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.7216,files:[{path:"mat/paint_512_c.webp",size:512,kind:"c",bytes:1954,sha256:"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{path:"mat/paint_512_n.webp",size:512,kind:"n",bytes:51638,sha256:"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{path:"mat/paint_512_orm.webp",size:512,kind:"orm",bytes:79328,sha256:"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{path:"mat/paint_1024_c.webp",size:1024,kind:"c",bytes:6134,sha256:"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{path:"mat/paint_1024_n.webp",size:1024,kind:"n",bytes:244270,sha256:"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{path:"mat/paint_1024_orm.webp",size:1024,kind:"orm",bytes:291056,sha256:"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},steel:{source:"https://ambientcg.com/view?id=Metal009",license:"CC0-1.0",credit:"ambientCG (Metal009), CC0",from:"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2976,files:[{path:"mat/steel_512_c.webp",size:512,kind:"c",bytes:15272,sha256:"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{path:"mat/steel_512_n.webp",size:512,kind:"n",bytes:3058,sha256:"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{path:"mat/steel_512_orm.webp",size:512,kind:"orm",bytes:32378,sha256:"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{path:"mat/steel_1024_c.webp",size:1024,kind:"c",bytes:54110,sha256:"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{path:"mat/steel_1024_n.webp",size:1024,kind:"n",bytes:52266,sha256:"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{path:"mat/steel_1024_orm.webp",size:1024,kind:"orm",bytes:116954,sha256:"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},tread:{source:"https://ambientcg.com/view?id=DiamondPlate001",license:"CC0-1.0",credit:"ambientCG (DiamondPlate001), CC0",from:"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2064,files:[{path:"mat/tread_512_c.webp",size:512,kind:"c",bytes:24566,sha256:"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{path:"mat/tread_512_n.webp",size:512,kind:"n",bytes:60100,sha256:"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{path:"mat/tread_512_orm.webp",size:512,kind:"orm",bytes:104578,sha256:"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{path:"mat/tread_1024_c.webp",size:1024,kind:"c",bytes:72022,sha256:"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{path:"mat/tread_1024_n.webp",size:1024,kind:"n",bytes:276818,sha256:"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{path:"mat/tread_1024_orm.webp",size:1024,kind:"orm",bytes:316304,sha256:"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},alu:{source:"https://ambientcg.com/view?id=Metal032",license:"CC0-1.0",credit:"ambientCG (Metal032), CC0",from:"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.2424,files:[{path:"mat/alu_512_c.webp",size:512,kind:"c",bytes:1754,sha256:"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{path:"mat/alu_512_n.webp",size:512,kind:"n",bytes:548,sha256:"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{path:"mat/alu_512_orm.webp",size:512,kind:"orm",bytes:2542,sha256:"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{path:"mat/alu_1024_c.webp",size:1024,kind:"c",bytes:15470,sha256:"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{path:"mat/alu_1024_n.webp",size:1024,kind:"n",bytes:1948,sha256:"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{path:"mat/alu_1024_orm.webp",size:1024,kind:"orm",bytes:11818,sha256:"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},plastic:{source:"https://ambientcg.com/view?id=Plastic010",license:"CC0-1.0",credit:"ambientCG (Plastic010), CC0",from:"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1,mean:.3813,files:[{path:"mat/plastic_512_c.webp",size:512,kind:"c",bytes:716,sha256:"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{path:"mat/plastic_512_n.webp",size:512,kind:"n",bytes:720,sha256:"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{path:"mat/plastic_512_orm.webp",size:512,kind:"orm",bytes:20420,sha256:"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{path:"mat/plastic_1024_c.webp",size:1024,kind:"c",bytes:2572,sha256:"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{path:"mat/plastic_1024_n.webp",size:1024,kind:"n",bytes:4656,sha256:"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{path:"mat/plastic_1024_orm.webp",size:1024,kind:"orm",bytes:88034,sha256:"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},fabric:{source:"https://ambientcg.com/view?id=Fabric045",license:"CC0-1.0",credit:"ambientCG (Fabric045), CC0",from:"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:.6,mean:.5477,files:[{path:"mat/fabric_512_c.webp",size:512,kind:"c",bytes:77034,sha256:"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{path:"mat/fabric_512_n.webp",size:512,kind:"n",bytes:156840,sha256:"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{path:"mat/fabric_512_orm.webp",size:512,kind:"orm",bytes:51314,sha256:"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{path:"mat/fabric_1024_c.webp",size:1024,kind:"c",bytes:305958,sha256:"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{path:"mat/fabric_1024_n.webp",size:1024,kind:"n",bytes:648394,sha256:"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{path:"mat/fabric_1024_orm.webp",size:1024,kind:"orm",bytes:186704,sha256:"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},wood:{source:"https://ambientcg.com/view?id=Wood049",license:"CC0-1.0",credit:"ambientCG (Wood049), CC0",from:"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:1.2,mean:.1375,files:[{path:"mat/wood_512_c.webp",size:512,kind:"c",bytes:37248,sha256:"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{path:"mat/wood_512_n.webp",size:512,kind:"n",bytes:52082,sha256:"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{path:"mat/wood_512_orm.webp",size:512,kind:"orm",bytes:58066,sha256:"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{path:"mat/wood_1024_c.webp",size:1024,kind:"c",bytes:128480,sha256:"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{path:"mat/wood_1024_n.webp",size:1024,kind:"n",bytes:245894,sha256:"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{path:"mat/wood_1024_orm.webp",size:1024,kind:"orm",bytes:315146,sha256:"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},rubber:{source:"https://ambientcg.com/view?id=Rubber004",license:"CC0-1.0",credit:"ambientCG (Rubber004), CC0",from:"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion",tile:.8,mean:.0248,files:[{path:"mat/rubber_512_c.webp",size:512,kind:"c",bytes:51756,sha256:"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{path:"mat/rubber_512_n.webp",size:512,kind:"n",bytes:106114,sha256:"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{path:"mat/rubber_512_orm.webp",size:512,kind:"orm",bytes:54540,sha256:"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{path:"mat/rubber_1024_c.webp",size:1024,kind:"c",bytes:217106,sha256:"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{path:"mat/rubber_1024_n.webp",size:1024,kind:"n",bytes:565042,sha256:"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{path:"mat/rubber_1024_orm.webp",size:1024,kind:"orm",bytes:366618,sha256:"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]}},jd={sets:vy},yl=(n,e)=>!!n&&Object.prototype.hasOwnProperty.call(n,e);function Xr(n,e){if(!e||typeof e!="string")return null;let t=e,i=0;for(;yl(n.aliases,t)&&i++<4;)t=n.aliases[t];const[s,r="",a]=t.split(":");if(a!==void 0||!yl(n.materials,s))return null;const l=n.materials[s];if(r&&!yl(l.variants,r))return null;const c=r?{...l,...l.variants[r]}:{...l};return delete c.variants,{key:e,name:s,variant:r,def:c}}const Ca=8,_y={none:0,scratch:1,grain:2,fibre:3,pores:4},yy=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,by=`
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
`,My=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${Ca}];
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
`,wy=`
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
  float mkRough = mix(uMkRough.x, uMkRough.y, mkOs.g), mkMetal = uMkMetal, mkAO = mkOs.r;
  // лист к листу: у неподвижного - ячейка 1 м (по грани), у тела - сама деталь (по её месту в мире):
  // тон ±7 %, блеск ±0.06. Одинаково ровные поверхности - половина «нарисованного» вида (этап 1, отличие 4)
#ifdef MK_FLAT
  float mkSheet = vMkH.x > 0.0 ? mkHash(floor(vMkM * 3.0) + 0.37) : mkHash(floor(vMkP + vMkN * 0.5) + 0.37);      // лист обшивки - сам лист
#else
  float mkSheet = mkHash(floor(vMkO * 3.0) + 1.91);
#endif
  mkAlb *= 0.93 + 0.14 * mkSheet;
  mkRough = clamp(mkRough + (mkSheet - 0.5) * 0.12, 0.02, 1.0);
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
  for (int i = 0; i < ${Ca}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

  // ── краска на подложке: скол по маскам и шуму ──
  // кромка облезает УЧАСТКАМИ: крупный шум вдоль ребра гасит часть длины (29.11 этап 2: сплошная светлая линия по
  // каждому листу обшивки читалась как обводка, а не как износ)
  float mkEdgeRun = smoothstep(0.42, 0.68, mkFbm(vMkP * 2.3 + 11.0));
  float mkWearM = max(max(mkEdge * uMkWear.x * mkEdgeRun, mkFloor * uMkWear.y * 0.8), max(mkCorner * uMkWear.z * 0.6, mkTouch * uMkWear.w));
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
#else
  // голый металл и прочее: там, где трут, - блеск и светлее; на кромке - тоже
  float mkPolish = max(mkTouch * uMkWear.w, mkEdge * uMkWear.x) * (0.6 + 0.4 * mkN2);
  mkRough = mix(mkRough, mkRough * 0.45, mkPolish);
  mkAlb *= 1.0 + 0.25 * mkPolish * mkMetal;
#endif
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
`;function Sy(n,e){Object.assign(n.uniforms,e.userData.mk),n.vertexShader=yy+n.vertexShader.replace("#include <worldpos_vertex>",by),n.fragmentShader=My+n.fragmentShader.replace("#include <map_fragment>",wy).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`)}function Ey(n){return"mk1:"+Object.keys(n).sort().join(",")}const Ty={c:()=>bl([204,204,204,255],!0),n:()=>bl([128,128,255,255],!1),orm:()=>bl([255,140,0,255],!1)};function bl(n,e){const t=new yr(new Uint8Array(n),1,1,ri);return t.colorSpace=e?kn:Si,t.needsUpdate=!0,t}const Ec={phone:{size:512,tri:!1,aniso:2},desktop:{size:1024,tri:!0,aniso:8},high:{size:1024,tri:!0,aniso:16},cine:{size:1024,tri:!0,aniso:16}},Ff=(n,e)=>Ec[e]?e:n==="lite"?"phone":"desktop",Ml=n=>new St(n),wl=new Map,Tc=new Set;function Sl(n,e,t,i,s){const r=`${e}:${t}:${i}`;if(wl.has(r))return wl.get(r);const a=jd.sets[e],l=a&&a.files.find(o=>o.size===t&&o.kind===i),c={value:Ty[i]()};if(l&&typeof Image<"u"){const o=new Promise(f=>{const p=new Image;p.decoding="async",p.onload=()=>{const d=new Dn(p);d.colorSpace=i==="c"?kn:Si,d.wrapS=d.wrapT=Mr,d.anisotropy=s,d.needsUpdate=!0;const h=c.value;c.value=d,h.dispose(),f(!0)},p.onerror=()=>f(!1),p.src=n+l.path});Tc.add(o),o.then(()=>Tc.delete(o))}return wl.set(r,c),c}function Of({tier:n="desktop",size:e=null,touch:t=[],base:i=""}={}){const s=Ec[n]||Ec.desktop,r={uRoomMin:{value:new oe(0,0,0)},uRoomMax:{value:e?new oe(...e):new oe(1e3,1e3,1e3)}},a={value:Array.from({length:Ca},(u,v)=>t[v]?new an(t[v][0],t[v][1],t[v][2],t[v][3]||.35):new an(0,-100,0,0))},l={value:0},c=new Map,o=[];function f(u,{flat:v=!1,cut:g=!1,vertex:m=!1}={}){const w=u.def;if(w.class==="glow"){const z=Ui(w.color,w.power);return z.userData.mkName=u.name,z}if(w.class==="glass"){const z=new bn({color:w.color,roughness:w.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return z.userData.mkName=u.name,z}const P=jd.sets[w.set],_=_i.cores[w.core],b=w.wear&&w.wear.under?Xr(_i,w.wear.under).def:null,T={};w.class==="paint"&&(T.MK_PAINT=""),v&&(T.MK_FLAT=""),g&&(T.MK_CUT=""),s.tri&&(T.MK_TRI="");const y=w.wear||{},E={uMkC:Sl(i,w.set,s.size,"c",s.aniso),uMkN:Sl(i,w.set,s.size,"n",s.aniso),uMkORM:Sl(i,w.set,s.size,"orm",s.aniso),uMkTile:{value:P.tile},uMkColor:{value:Ml(w.color)},uMkRough:{value:new ht(w.rough[0],w.rough[1])},uMkMetal:{value:w.metal},uMkNormal:{value:w.normal??1},uMkTint:{value:w.tint?1:0},uMkMean:{value:P.mean||.6},uMkContrast:{value:w.contrast??.6},uMkWear:{value:new an(y.edge||0,y.floor||0,y.corner||0,y.touch||0)},uMkUnder:{value:Ml(b?b.color:"#000000")},uMkUnderRM:{value:new ht(b?b.rough[0]:.5,b?b.metal:0)},uMkCore:{value:_.color?Ml(_.color):new St(0,0,0)},uMkCoreRM:{value:new ht(_.rough,_.metal)},uMkCorePat:{value:_y[_.pattern]||0},uRoomMin:r.uRoomMin,uRoomMax:r.uRoomMax,uMkTouch:a,uMkOff:l},L=new bn({color:16777215,roughness:1,metalness:1,vertexColors:m});L.defines=T,L.userData.mk=E,L.userData.mkName=u.name,L.userData.mkKey=u.key,L.onBeforeCompile=z=>Sy(z,L);const I=Ey(T);return L.customProgramCacheKey=()=>I,o.push(L),L}function p(u,{cut:v=!1,vertex:g=!1}={}){const m=(v?"cut|":"body|")+(g?"v|":"")+u;if(c.has(m))return c.get(m);const w=Xr(_i,u);if(!w)throw new Error("matkit: нет материала "+u);const P=f(w,{cut:v&&w.def.class!=="glow"&&w.def.class!=="glass",vertex:g&&w.def.class!=="glow"&&w.def.class!=="glass"});return c.set(m,P),P}const d={};for(const u of[...Object.keys(_i.aliases),...Object.keys(_i.materials)]){const v=Xr(_i,u);v&&v.def.class!=="glow"&&(d[u]=["mk_"+v.name,new St(v.def.color).getHex()])}for(const[u,v]of Object.entries(_i.materials))for(const g of Object.keys(v.variants||{})){const m=Xr(_i,u+":"+g);m.def.class!=="glow"&&(d[u+":"+g]=["mk_"+u,new St(m.def.color).getHex()])}function h(){const u={};for(const v of Object.keys(_i.materials)){const g=Xr(_i,v);g.def.class!=="glow"&&(u["mk_"+v]=f(g,{flat:!0,vertex:g.def.class!=="glass"}))}return u}return{tier:n,material:p,tints:d,levelMats:h,ready:()=>Promise.all([...Tc]),setOff(u){l.value=u?1:0},names:()=>[...c.keys()],dispose(){for(const u of o)u.dispose()}}}function Ay(n){const e=[];for(const t of n.keys||[])Array.isArray(t.at)&&e.push([t.at[0],t.at[1],t.at[2],.35]);for(const t of n.portals||[])t.door&&t.inside&&e.push([t.inside[0],1.05,t.inside[1],.45]);return e.slice(0,Ca)}const ns=1.6;function Ry({scene:n,mk:e,lib:t}){const i=Object.keys(t.materials).filter(d=>!["glow"].includes(t.materials[d].class)),s=new Os;n.add(s);const r=jr(new is(.28,48,32)),a=jr(new Aa(.62,.62,.05,3,.012)),l=jr(new $t(ns*i.length+8,.04,3.2)),c=jr(new $t(ns*i.length+8,2.6,.06)),o=new kt(l,e.material("steel_tread"));o.position.set(ns*(i.length-1)/2,-.02,.6),o.receiveShadow=!0,s.add(o);const f=new kt(c,e.material("paint_worn_cream"));f.position.set(ns*(i.length-1)/2,1.3,-.6),f.receiveShadow=!0,s.add(f),i.forEach((d,h)=>{const u=e.material(d),v=h*ns,g=new kt(r,u);g.position.set(v-.32,.29,.3),g.castShadow=g.receiveShadow=!0,s.add(g);const m=new kt(a,u);m.position.set(v+.36,.33,.1),m.rotation.y=-.35,m.castShadow=m.receiveShadow=!0,s.add(m)});const p=i.map((d,h)=>{const u=new Ed(16765600,9,7,.75,.6,1.6);return u.position.set(h*ns+.7,2.3,1.6),u.target.position.set(h*ns,.3,.2),u.castShadow=h===0,u.shadow.mapSize.set(1024,1024),u.visible=h===0,s.add(u,u.target),u});return{names:i,group:s,focus(d,h){const u=d*ns;p.forEach((v,g)=>{v.visible=g===d,v.castShadow=g===d}),h.position.set(u+.05,.85,1.75),h.lookAt(u+.02,.32,.1)}}}const Bf={g:14,gBody:9.8,jumpH:1.15,stand:1.3,crouch:.72,eye:1.2,eyeCrouch:.66,step:.28,ledge:.12,crouchSpeed:.5,crawl:dl.body,eyeCrawl:dl.eye,crawlSpeed:dl.speed,squeeze:3},Gf=Object.assign({"../rooms/ring.sec07.coldstore.json":()=>qr(()=>import("./ring.sec07.coldstore-BGNzCitf.js"),[],import.meta.url),"../rooms/ring.sec07.corridor.json":()=>qr(()=>import("./ring.sec07.corridor-L7GKCMCB.js"),[],import.meta.url),"../rooms/ring.sec07.galley.json":()=>qr(()=>import("./ring.sec07.galley-DmIsS2DK.js"),[],import.meta.url),"../rooms/ring.sec07.shaft.json":()=>qr(()=>import("./ring.sec07.shaft-BROt9FpV.js"),[],import.meta.url)}),un=new URLSearchParams(location.search),Mi=document.documentElement,Cy=un.get("room")||"ring.sec07.galley",Ms=un.get("lang")==="en"?"en":"ru",Hf=un.get("fps")==="1",Zr=un.get("bench")==="1",Vf=un.get("probe")==="1"&&!Zr,Py=un.get("mk")==="1",ky=un.get("matlib")==="1",Jo=un.get("phys")==="box"?"box":"rapier",ua=un.get("touch")==="1"||un.get("touch")!=="0"&&matchMedia("(pointer: coarse)").matches,Ni=["high","medium","lite"].includes(un.get("q"))?un.get("q"):ua?"lite":"high",Ly=Math.max(0,Math.min(200,parseInt(un.get("pieces")||"0",10)||0)),Iy={high:2,medium:1.5,lite:1},Dy=Math.max(0,Math.min(5e3,parseInt(un.get("seam")||"0",10)||0)),jo=(un.get("fall")||"").split(",").map(Number),zy=jo.length===2&&jo.every(Number.isFinite)?{safe:jo[0],perM:jo[1]}:null,ts=new Set((un.get("mut")||"").split(",").filter(Boolean));Mi.dataset.room="loading";const Ny=n=>{Mi.dataset.room="error",Mi.dataset.roomError=String(n&&n.message||n);const e=document.getElementById("err");e&&(e.hidden=!1,e.textContent="Комната не загрузилась: "+Mi.dataset.roomError),console.error(n)};async function Uy(n){const e=`../rooms/${n}.json`;if(!Gf[e])throw new Error("нет комнаты "+n);const t=await Gf[e]();return JSON.parse(JSON.stringify(t.default||t))}async function Fy(){const n=document.createElement("canvas");document.body.appendChild(n);const e=new O1({canvas:n,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Zr}),t={lost:0,restored:0};n.addEventListener("webglcontextlost",H=>{t.lost++,Mi.dataset.roomGlLost=String(t.lost),H.preventDefault()}),n.addEventListener("webglcontextrestored",()=>{t.restored++}),e.shadowMap.enabled=!0,e.shadowMap.type=Qr,e.toneMapping=qi,e.autoClear=!1,e.info.autoReset=!1;const i={...Av[Ni]},s=Ni==="lite"?Math.min(devicePixelRatio,1.5)*.8:Math.min(devicePixelRatio,2);e.setPixelRatio(s),e.setSize(innerWidth,innerHeight);const r=new hd;r.fog=new Uc(724242,.012);const a=new uo(e),l=a.fromScene(new B1,.04).texture;a.dispose(),r.environment=ts.has("dark")?null:l,r.environmentIntensity=.06;const c=new Hp(16763024,2365970,ts.has("dark")?0:.2);r.add(c);const o=new ti(70,innerWidth/innerHeight,.05,200);r.add(o);const f=Tv(e,r,o,null);if(f.configure({msaa:i.msaa,bloom:i.bloom,hdr:i.hdr,prepass:!1,ldr:!1}),f.uniforms.uTint.value.set(1.05,1,.93),ky){const H=Of({tier:Ff(Ni,un.get("mkq")),size:[ns*16,2.6,3.2],base:"./"}),j=Ry({scene:r,mk:H,lib:_i});j.group.position.z=.63,await H.ready();let k=Math.max(0,Math.min(j.names.length-1,parseInt(un.get("i")||"0",10)||0));const C=X=>{k=(X+j.names.length)%j.names.length,j.focus(k,o),o.position.z+=.63,f.render(),Mi.dataset.matlib=j.names[k]};window.__matlib={names:j.names,show:C,off:X=>{H.setOff(X),f.render()}},addEventListener("keydown",X=>{X.code==="ArrowRight"&&C(k+1),X.code==="ArrowLeft"&&C(k-1)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),f.resize(),C(k)}),C(k),Mi.dataset.room="ready";return}const p=kv({coarse:ua});Lv(window,document,p);const d=(un.get("sa")||"").split(",").map(Number),h=sy(document,Ms,{fps:Hf,input:p,coarse:ua,sim:d.length===4&&d.every(Number.isFinite)?d:null});Zr&&un.get("hud")!=="1"&&(h.root.style.display="none",h.ui.style.display="none");let u=null,v=null,g=null,m=0;async function w(H,j=null){const k=performance.now(),C=Qv(H);if(C.length)throw new Error("схема: "+C.slice(0,3).map(Q=>Q.path+" "+Q.msg).join("; "));const X=Xv(H),[Me,de,Ce]=X.size,De={x0:-2.4,x1:Me+2.4,z0:-2.4,z1:Ce+2.4,h:de},Te=await h_(Jo,{bounds:De,bind:!1});Gd({PH:Bf,playerR:Tn.r,spawn:{x:X.spawn.x,z:X.spawn.z,yaw:X.spawn.yaw,pitch:0},speed:3.2,boundsAt:()=>De,placeAt:()=>!0,roomHeight:()=>de});const Le=F_(X,H,Te,{mut:ts,pieces:Ly,seam:Dy,fall:zy,pieceScale:Iy[Ni]||1}),R=Py?Of({tier:Ff(Ni,un.get("mkq")),size:X.size,touch:Ay(X),base:"./"}):null,A=Z_(X,H,{scene:r,lang:Ms,mut:ts,mk:R,tier:ts.has("dark")?{...i,spots:0,points:0}:i});R&&await R.ready(),ts.has("dark")&&A.darken(),A.hide((un.get("hide")||"").split(",").filter(Boolean));const B=mv(X.spawn.x,X.spawn.z);B.yaw=X.spawn.yaw,B.pitch=-.08,B.respawn=()=>{B.x=X.spawn.x,B.z=X.spawn.z,B.y=0,B.vy=0,B.yaw=X.spawn.yaw},j&&Le.restore(j);const J=performance.now()-k;return{room:H,C:X,phys:Te,sys:Le,view:A,pl:B,mk:R,buildMs:J}}function P(){u&&(u.view.dispose(),u.phys.dispose(),u.mk&&u.mk.dispose(),u=null)}let _="grip",b=null;const T=Nv();h.tool(_);let y="cut";const E=H=>{y=H,h.tool(_,y)},L=()=>{if(u&&_==="grip"&&u.sys.S.held){u.sys.turnHeld(u.pl);return}_!=="cut"&&(_="cut"),E(y==="cut"?"weld":"cut")};h.onMode(()=>E(y==="cut"?"weld":"cut")),h.onTurn(()=>{u&&u.sys.turnHeld(u.pl)});const I={press:new Set,fire:!1,rmb:!1},z=(H,j)=>{u&&(u.pl.yaw-=H*.0022,u.pl.pitch=Math.max(-1.45,Math.min(1.45,u.pl.pitch-j*.0022)))};addEventListener("keydown",H=>{H.repeat||(p.setDevice("kbm"),p.keyDown(H.code),H.code==="KeyR"&&L(),["Space","KeyQ","KeyF","KeyE"].includes(H.code)&&H.preventDefault())}),addEventListener("keyup",H=>p.keyUp(H.code)),addEventListener("pointermove",H=>{H.pointerType==="mouse"&&(H.movementX||H.movementY)&&p.setDevice("kbm")},{passive:!0}),n.addEventListener("mousedown",H=>{if(p.device!=="touch"){if(h.noteOpen){h.note("");return}if(document.pointerLockElement!==n){try{const j=n.requestPointerLock();j&&j.catch&&j.catch(()=>{})}catch{}return}H.button===0&&(I.fire=!0,I.press.add("fire")),H.button===2&&(I.press.add("throw"),I.rmb=!0)}}),addEventListener("mouseup",H=>{H.button===0&&(I.fire=!1),H.button===2&&(I.rmb=!1)}),addEventListener("blur",()=>{I.fire=!1,I.rmb=!1}),addEventListener("contextmenu",H=>H.preventDefault()),addEventListener("mousemove",H=>{document.pointerLockElement===n&&z(H.movementX,H.movementY)}),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),f.resize()});const D=H=>[H.x,H.y+H.eye,H.z],W=H=>{const j=Math.cos(H.pitch);return[-Math.sin(H.yaw)*j,Math.sin(H.pitch),-Math.cos(H.yaw)*j]},U=H=>ry(u.C,u.room,Ms,H,u.sys.S.partKind);function K(H,j,k){const{sys:C}=u,X=C.S,Me=h.L,de=U(H);if(X.drag)return{text:Me.dragging};if(X.held&&C.cutter.snapPose(X.held))return{text:Me.snap};const Ce=!!(H&&H.kind==="static"&&H.box&&["truss","gate"].includes(H.box.kind));if(_==="grip"){const R=!X.held&&!X.noteHeld?C.grabInfo(H):null;return Ce?{text:`${de} - ${Me.shell}`,no:!0}:R?R.why==="тяжело"?{text:`${de} · ${Me.heavy}`}:{text:`${de} · ${Me.holds.replace("{k}",Ko[Ms].many[R.kind]||Ko[Ms].many.weld).replace("{n}",R.n)}`,no:!0}:{text:de}}if(X.strain&&X.t-X.strain.t<.4)return{text:Me.strain.replace("{k}",Math.round(X.strain.k*100)),no:!0};if(X.stroke&&I.fire&&y==="cut"){const R=X.stroke,A=U({kind:"part",id:R.id});return R.why?{text:`${A} · ${Me.refuse[R.why]||R.why}`,no:!0}:R.ok?{text:`${A} · ${R.kind==="loop"?Me.hole:R.kind==="open"?Me.poly:Me.release}`}:{text:`${A} · ${R.t>.45?Me.short:Me.lead}`,no:R.t>.45}}if(!H&&!(y==="weld"&&X.held)){const R=C.aim(j,k,6);return R&&R.kind==="part"?{text:`${U(R)} · ${y==="weld"?Me.weldno.далеко:Me.tooFar}`,no:!0}:{text:""}}if(y==="weld"&&H&&H.kind==="cable"){const R=C.cableInfo(H);return R.why?{text:`${de} · ${Me.cablev[R.why]}`,no:!0}:{text:R.verb==="join"?Me.cablev.join:Me.cablev.link.replace("{with}",U({kind:"cable",id:R.with}))}}if(y==="weld"&&!(H&&H.kind==="plate"&&H.seated)){const R=C.cutter.weldInfo(H);return R.why?{text:`${X.held?U({kind:"part",id:X.held}):de} · ${(Me.weldno[R.why]||R.why).replace("{B}",R.into?U({kind:"part",id:R.into}):"")}`,no:!R.done}:{text:`${U({kind:"part",id:R.id})} + ${R.with==="world"?R.box&&U({kind:"static",id:R.box.prefab||R.box.id,box:R.box})||Me.world:U({kind:"part",id:R.with})} - ${Me.weldv}`}}if(X.refused&&X.t-X.refused.t<1.2&&I.fire)return{text:`${de} · ${Me.refuse[X.refused.why]}`,no:!0};const De=C.cutInfo(H);if(!De)return{text:de};if(De.j)return{text:`${Ko[Ms][C.cutter.jointKind(De.j)]||Ko[Ms].weld} - ${Me.cutv[De.verb]}`};if(De.verb==="нет")return{text:`${de} ${Ce?"-":"·"} ${De.shell?Me.shell:Me.cutv.нет}`,no:!0};if(De.verb==="болты")return{text:`${de} · ${Me.cutv.болты.replace("{n}",De.n)}`};const Te=De.verb==="резать"&&H.kind==="part"?C.cutter.weldInfo(H):null,Le=Te&&!Te.why&&Te.with!=="world"&&Math.hypot(...Te.at.map((R,A)=>R-H.at[A]))<.05;return{text:`${de} - ${Me.cutv[De.verb]}${Le?" · "+Me.seamHere:""}`}}function ie(H){if(_!=="cut"||y!=="cut"||!H)return[];const{sys:j}=u,k=[];if(H.kind==="bolt"||H.kind==="plate"){const C=j.panels.view(H.id);if(C.plate==="on"&&!C.seated)for(let X=0;X<4;X++)C.bolts[X]||k.push({at:j.boltAt(H.id,X),hot:H.kind==="bolt"?H.i===X:X===C.bolts.findIndex(Me=>!Me)})}else if(H.kind==="part"){const C=j.cutter.nearJoint(H.id,H.at);for(const X of j.cutter.jointsOf(H.id))if(j.cutter.jointKind(X)!=="seam"||X===C)for(const Me of j.cutter.spots(X))k.push({at:Me,hot:X===C})}return k}let ee="grip",Ee={text:""},le="",_e=-1;const pe=H=>{const j=u.sys.usable(H);return j?h.L.v[j]:""},ke={frame:[],phys:[],gap:[]},Fe=(H,j)=>{H.push(j),H.length>240&&H.shift()},te=H=>{if(!H.length)return 0;const j=H.slice().sort((k,C)=>k-C);return j[Math.floor(.95*(j.length-1))]},ze=8,Ue={cut:null,blast:null};let Xe=0;function Ve(H,j){const k=u.sys.S;for(;Xe<k.evN;Xe++){const C=k.events[k.events.length-(k.evN-Xe)];if(!C)continue;const X=C.kind==="explode"?"blast":C.kind==="joint_cut"||C.kind==="split"?"cut":"";X&&(Ue[X]={until:k.t+ze,f:Ue[X]&&k.t<Ue[X].until?Ue[X].f:[],p:Ue[X]&&k.t<Ue[X].until?Ue[X].p:[]})}for(const C of Object.values(Ue))C&&k.t<C.until&&C.f.length<2e3&&(C.f.push(H),C.p.push(j))}let Je=0,lt=-9;const Ye=H=>{h.msg(H),lt=u.sys.S.t};function vt(){const H=u.sys.S,j=h.L;for(Je>H.evN&&(Je=0);Je<H.evN;Je++){const k=H.events[H.events.length-(H.evN-Je)];k&&(k.kind==="seam_broke"?Ye(j.broke):k.kind==="fall"?Ye(j.fell.replace("{h}",k.h.toFixed(1)).replace("{d}",k.dmg)):k.kind==="death"?Ye(k.cause==="fall"?j.died:j.dying):k.kind==="exit"?v?h.done(H.t,v.path()||"other"):Ye(j.exit):k.kind==="ride_off"?Ye(j.ride):k.kind==="cut_short"&&!k.why?Ye(j.short):k.kind==="cut_refused"?Ye(j.refuse[k.why]||k.why):k.kind==="cut_error"&&Ye(j.refuse.сбой))}lt>-5&&(H.t-lt>2.5||H.t<lt)&&(h.msg(""),lt=-9),h.hp(H.hp),h.carry(!!H.held&&!H.drag)}function _t(H){if(!u)return;const{sys:j,pl:k}=u;p.frame(I,z),T.sense(I),h.noteOpen&&((I.press.has("e")||I.fireNew)&&h.note(""),I.press.clear(),I.fire=!1);for(const ve of T.modes(I,_))_=ve,h.tool(_,y);k.input.forward=I.fwd||0,k.input.strafe=I.strafe||0,k.input.jump=I.press.has("jump"),k.input.crouch=!!I.crouch,k.input.crawl=!!I.crawl;const C=j.burden(),X=j.S.stun>0;k.speed=(I.run?5.2:3.2)*C.speed*(X?.25:1),k.jumpH=Bf.jumpH*C.jump,X&&(k.input.jump=!1),ct(H);const Me=D(k),de=W(k);if(b=_!=="cut"?j.aimGrip(Me,de,2.3):y==="weld"?j.aimWeld(Me,de,2.6):j.aim(Me,de,2.6),I.press.has("e")&&j.use(b)==="запись"){const ue=u.C.prefabOf[b.id];h.note((u.room.texts[Ms]||u.room.texts.ru)[ue.text])}const Ce=T.grip(I,{able:_==="grip"&&!h.noteOpen,holding:!!(j.S.held||j.S.noteHeld),t:j.S.t});I.fireNew&&(ee=_);const De=()=>j.S.noteHeld?j.notes.stick(b,de):j.drop();Ce==="take"?j.grab(b)&&T.took(j.S.t):Ce==="drop"&&ee==="grip"&&De();const Te=T.throw(I,{holding:!!(j.S.held||j.S.noteHeld),t:j.S.t});Te&&(j.S.noteHeld?De():j.throwHeld(de,Te)),j.S.firing=T.cutting(I,_)&&y==="cut";const Le=T.cutting(I,_)&&(b||y==="weld"&&j.S.held)?j.cut(b,H,{o:Me,d:de},y):"",R=j.step(H,k);v&&v.frame(H,k,m),Fe(ke.phys,R),vt(),I.press.clear();const A=!!(b&&j.doorOf(b)&&!j.isOn(j.doorOf(b))),B=U(b),J=pe(b),Q=j.canGrab(b),xe=[b&&b.kind+b.id+(b.i??""),_,y,j.S.held,j.S.drag].join("|");return(xe!==le||j.S.t-_e>.1||j.S.t<_e)&&(Ee=K(b,Me,de),le=xe,_e=j.S.t),h.target(Ee.text.replace(/\{([RF])\}/g,(ve,ue)=>h.L[(p.device==="touch"?"touch":"key")+ue]),J,A,Ee.no),u.view.marks(ie(b)),h.touch.update({act:J?"e":Q?"grip":b&&j.canCut(b)?"cut":"",text:J||(Q?B:""),hold:!1,ring:0,held:!!(j.S.held||j.S.noteHeld),ladder:!1,heat:0,over:!1,kickCd:0,slow:b&&b.kind==="bolt"?.55:1,hp:1}),h.bar(Le?j.S.stroke?j.S.stroke.prog:j.progress(b):0),h.flash(j.S.flash),R}function ct(H){const{sys:j,pl:k}=u,C=j.playerCol(k);if(gv(k,C.col,H,C.extra,C.soft),k.kx||k.kz){const X=k.x,Me=k.z;k.x+=k.kx*H,k.z+=k.kz*H,va(k,X,Me,[C.col.boxes,C.extra],[],Tn.r,de=>de.y1>k.y+Tn.step&&de.y0<k.y+k.h),k.kx*=Math.pow(.05,H),k.kz*=Math.pow(.05,H)}}function bt(H){if(!u)return;const{pl:j,view:k}=u,C=D(j);return ni(C[0],C[1],C[2],o.position),Bs(C[2],o.quaternion).multiply(new Rn().setFromEuler(new On(j.pitch,j.yaw,0,"YXZ"))),k.update(u.sys,H,C,j),e.info.reset(),f.render(),e.info.render}function Nt(){const H=u.sys.S,j=H.last,k=H.work;let C="";return j&&(C+=`
последнее: ${j.what} · ${U({kind:"part",id:j.id})||j.id} (${j.id})${j.pts?` · точек ${j.pts}`:""}${j.cells?`, ячеек ${j.cells}`:""} -> ${j.out||"?"} · ${j.ms} мс, шагов ${j.n} · ${(H.t-j.t).toFixed(0)} с назад`),k&&k.ms>8&&(C+=`
расчёт: ${k.what} ${k.ms.toFixed(1)} мс, шагов ${k.n}`),Ot.n&&(C+=`
ошибка кадра (${Ot.n}): ${Ot.msg}`),C}const Ot={n:0,msg:""},pt=H=>{Ot.n++,Ot.msg=String(H&&H.message||H).slice(0,120),Mi.dataset.roomFault=Ot.n,Ot.n<5&&console.error("[room] кадр:",H)};let tn=0,He=0,Ke=0,ut=0;function dt(H){if(He++,H-tn<500)return;Ke=He*1e3/(H-tn),He=0,tn=H;const j=u.phys.stats(),k=u.view.stats(),C=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+" МБ":"н/д",X=(de,Ce)=>{const De=Ue[de];return De&&De.f.length?`
после ${Ce} (${ze} с): кадр p95 ${te(De.f).toFixed(1)}, худший ${Math.max(...De.f).toFixed(1)} мс; физика p95 ${te(De.p).toFixed(2)}, худший ${Math.max(...De.p).toFixed(2)} мс`:""},Me=`${u.room.id} · ${Jo} · ${Ni}
кадр ${Ke.toFixed(0)} к/с, p95 ${te(ke.frame).toFixed(1)} мс · физика p95 ${te(ke.phys).toFixed(2)} мс
тела: не спят ${j.awake}, спят ${j.asleep} из ${j.total} · куски ${u.sys.S.pieces.size} (ячеек ${u.sys.cutter.cellCount()}), запас ${u.sys.cutter.load().toFixed(1)} из ${u.sys.cutter.cap}, слито ${u.sys.S.merged.length}${Nt()}
вызовы ${ut}, треуг. ${k.tris}, память ${C}, геом. ${e.info.memory.geometries}, текст. ${e.info.memory.textures}
кадр в кадр p95 ${te(ke.gap).toFixed(1)} мс, экран ${innerWidth}x${innerHeight} x${devicePixelRatio.toFixed(2)}${X("cut","реза")}${X("blast","взрыва")}`;h.fps(Me),Mi.dataset.roomFps=Ke.toFixed(1)}const ne=un.get("src");u=await w(ne&&/^[a-z0-9_./-]+\.json$/i.test(ne)&&!ne.includes("..")?await(await fetch(ne,{cache:"no-store"})).json():await Uy(Cy));{const H=uy({C:u.C,S:u.sys.S,lifts:u.sys.lifts||null,mut:ts}),j=H.known&&!ts.has("notel")&&hy(location,{bench:Zr})&&fy({cfg:dy(),dev:ua?"touch":"pc",tier:Ni});H.on&&(v=H,v.onSend=(k,C)=>{g=k,j&&j(k,C)},j&&addEventListener("pagehide",()=>v.finish("leave"))),Mi.dataset.roomTel=v?j?"on":"local":"off"}h.note("");let Ut=performance.now(),gt=Ut,ft=0;if(!Zr&&!Vf){const H=j=>{const k=!ts.has("noloopguard");k&&requestAnimationFrame(H);const C=Math.min(.05,(j-Ut)/1e3);Ut=j;const X=performance.now();Fe(ke.gap,j-gt),gt=j;let Me=0;try{Me=_t(C),ft+=C;const Ce=bt(ft);ut=Ce?Ce.calls:0}catch(Ce){if(!k)throw Ce;pt(Ce)}const de=performance.now()-X;if(Fe(ke.frame,de),Ve(de,Me||0),m=de,Hf)try{dt(j)}catch(Ce){pt(Ce)}k||requestAnimationFrame(H)};requestAnimationFrame(H)}const qe=1/60,Et={get id(){return u&&u.room.id},tel(){return v?{path:v.path(),sent:g,now:v.packet(v.path()||"none")}:null},state(){const H=u.sys.S;return{id:u.room.id,phys:Jo,tier:Ni,t:+H.t.toFixed(2),player:{x:+u.pl.x.toFixed(3),y:+u.pl.y.toFixed(3),ground:u.pl.ground,z:+u.pl.z.toFixed(3),yaw:+u.pl.yaw.toFixed(3),pitch:+u.pl.pitch.toFixed(3),crouch:!!u.pl.crouch,crawl:!!u.pl.crawl,eye:+u.pl.eye.toFixed(3)},tool:_,held:H.held,target:b&&{kind:b.kind,id:b.id},lit:u.C.lights.map(j=>[j.id,u.sys.isOn(j.id)]),joints:[...H.joints.keys()],cables:[...H.cablesCut],windows:[...H.windows].map(([j,k])=>[j,k.broken]),p:+H.p.toFixed(3),doors:[...H.doors].map(([j,k])=>[j,+k.open.toFixed(2)]),hp:+H.hp.toFixed(1),stun:+H.stun.toFixed(2),exit:H.exit,anchored:[...H.anchored],strain:H.strain,pieces:[...H.pieces.keys()],merged:H.merged.map(j=>j.id),noteHeld:H.noteHeld,notes:[...H.notes.values()].map(j=>[j.id,j.on]),panels:u.C.panels.map(j=>[j.id,u.sys.panels.view(j.id).plate]),burned:H.burned,ejected:H.ejected,deaths:H.deaths,events:H.events.slice(-40),bodies:u.phys.stats()}},put(H,j){const k=u.pl;if(k.x=H[0],k.z=H[1],k.y=H[2]||0,k.vy=0,k.ground=!H[2],u.sys.S.peak=null,j){const C=D(k),X=[j[0]-C[0],j[1]-C[1],j[2]-C[2]];k.yaw=Math.atan2(-X[0],-X[2]),k.pitch=Math.atan2(X[1],Math.hypot(X[0],X[2]))}return Et.aim()},frameIn(H){const j=u.pl;H.yaw!==void 0&&(j.yaw=H.yaw),H.pitch!==void 0&&(j.pitch=H.pitch),H.tool&&H.tool!==_&&(_=H.tool,h.tool(_,y)),H.mode&&H.mode!==y&&E(H.mode),H.turn&&u.sys.turnHeld(j);const k={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",crouch:"KeyC"};for(const X in k)H[X]?p.keyDown(k[X]):p.keyUp(k[X]);H.jump&&p.press("jump"),H.use&&p.press("interact");const C=I.fire;I.fire=!!H.fire,H.fire&&!C&&I.press.add("fire"),_t(qe),ft+=qe},frameEnd(){for(const H of["KeyW","KeyS","KeyA","KeyD","KeyC"])p.keyUp(H);I.fire=!1},aim(){return b=u.sys.aim(D(u.pl),W(u.pl),_==="cut"?2.6:2.3),b&&{kind:b.kind,id:b.id,t:+b.t.toFixed(2),i:b.i}},tool(H,j){return _=H,j&&(y=j),h.tool(H,y),_},act(H,j=0){const k=()=>D(u.pl),C=()=>W(u.pl);if(H==="cut"){_="cut";let X=0;for(let Me=0;Me<Math.round(j/qe);Me++)b=u.sys.aim(k(),C(),2.6),b&&(u.sys.cut(b,qe,{o:k(),d:C()},y),X++),u.sys.step(qe,u.pl);return X}return H==="grab"?(_="grip",b=u.sys.aimGrip(k(),C(),2.3),u.sys.grab(b)):H==="use"?(b=u.sys.aim(k(),C(),2.3),u.sys.use(b)):H==="throw"?u.sys.throwHeld(C(),j||1):null},advance(H){const j=Math.round(H/1e3/qe);for(let k=0;k<j;k++)u.pl.input.forward=0,u.pl.input.strafe=0,u.pl.input.jump=!1,ct(qe),u.sys.step(qe,u.pl);return ft+=j*qe,j},drive(H,j={}){const k=Math.max(1,Math.round(H/1e3/qe)),C={fwd:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",crouch:"KeyC"},X=Object.keys(C).filter(de=>j[de]);for(const de of X)p.keyDown(C[de]);j.fire&&(I.fire=!0,I.press.add("fire"));for(const de of j.press||[])p.press(de);const Me=de=>{const Ce=D(u.pl),De=[de[0]-Ce[0],de[1]-Ce[1],de[2]-Ce[2]];u.pl.yaw=Math.atan2(-De[0],-De[2]),u.pl.pitch=Math.atan2(De[1],Math.hypot(De[0],De[2]))};for(let de=0;de<k;de++){if(j.from){const Ce=k>1?de/(k-1):1;Me(j.to?j.from.map((De,Te)=>De+(j.to[Te]-De)*Ce):j.from)}_t(qe)}for(const de of X)p.keyUp(C[de]);return j.fire&&(I.fire=!1),ft+=k*qe,k},frame(){const H=bt(ft);return{calls:H.calls,triangles:H.triangles}},frameFrom(H,j){const k=u.pl;Et.ghost||(Et.ghost=new kt(new Fc(.26,.78,6,16),new bn({color:14263361,roughness:.5,emissive:3810308})),r.add(Et.ghost));const C=Et.ghost;C.visible=!0,ni(k.x,k.y+.65,k.z,C.position),Bs(k.z,C.quaternion),u.view.update(u.sys,ft,H,k),ni(H[0],H[1],H[2],o.position);const X=ni(j[0],j[1],j[2],new oe);o.up.set(0,1,0).applyQuaternion(Bs(H[2])),o.lookAt(X),e.info.reset(),f.render(),C.visible=!1,o.up.set(0,1,0)},idFrame(){u.view.batch.off(),u.view.idOnly(!0);try{return Et.idFrameRaw()}finally{u.view.idOnly(!1),u.view.batch.on()}},idFrameRaw(){const H=u.view.keyMeshes(),j=[],k=[...H.keys()],C=new Map;r.traverse(A=>{(A.isMesh||A.isInstancedMesh)&&j.push([A,A.material,A.visible])});const X=new us({color:0});for(const[A]of j)A.material=X;k.forEach((A,B)=>{const J=new St().setHSL(B/k.length,1,.5),Q=new us({color:J});C.set(A,J);for(const xe of H.get(A))xe.visible&&(xe.material=Q)});const Me=r.fog;r.fog=null;const de=new ht;e.getDrawingBufferSize(de);const Ce=new Jn(Math.max(1,de.x>>1),Math.max(1,de.y>>1));e.setRenderTarget(Ce),e.setClearColor(0,1),e.clear();const De=D(u.pl);ni(De[0],De[1],De[2],o.position),Bs(De[2],o.quaternion).multiply(new Rn().setFromEuler(new On(u.pl.pitch,u.pl.yaw,0,"YXZ"))),u.view.update(u.sys,ft,De,u.pl);for(const[A]of j)A.isMesh&&A.material===X&&A.material.transparent&&(A.visible=!1);e.render(r,o);const Te=new Uint8Array(Ce.width*Ce.height*4);e.readRenderTargetPixels(Ce,0,0,Ce.width,Ce.height,Te),e.setRenderTarget(null),Ce.dispose(),r.fog=Me;for(const[A,B,J]of j)A.material=B,A.visible=J;const Le=Object.fromEntries(k.map(A=>[A,0])),R=k.map(A=>C.get(A)).map(A=>[A.r*255,A.g*255,A.b*255]);for(let A=0;A<Te.length;A+=4){if(Te[A]+Te[A+1]+Te[A+2]<30)continue;let B=-1,J=1e9;R.forEach((Q,xe)=>{const ve=Math.abs(Q[0]-Te[A])+Math.abs(Q[1]-Te[A+1])+Math.abs(Q[2]-Te[A+2]);ve<J&&(J=ve,B=xe)}),B>=0&&J<60&&Le[k[B]]++}return{px:Le,total:Ce.width*Ce.height}},passCalls(){bt(ft),e.info.reset(),e.setRenderTarget(null);const H=[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate];e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1;for(const k of u.view.pool.spots)k.shadow.needsUpdate=!1;e.render(r,o),[e.shadowMap.autoUpdate,e.shadowMap.needsUpdate]=H;const j={calls:e.info.render.calls,triangles:e.info.render.triangles};return bt(ft),j},weldMany(H,j=10){const k=u.sys,C=k.cutter,X=k.phys,Me=k.S,[de,Ce,De]=u.C.size;Et.cutMany(H+j);const Te=[...Me.pieces.keys()].sort((Q,xe)=>Math.max(...X.half(Q))-Math.max(...X.half(xe))),Le=Te.length&&H>30?.5:.8,R=Math.floor((de-.8)/Le),A=Math.floor((De-.8)/Le);for(const Q of Te)for(const xe of C.jointsOf(Q))k.cutJoint(xe.id);u.sys.step(qe,null);let B=0,J=0;for(const Q of Te){if(J>=H||B>=R*A)break;const xe=X.half(Q),ve=.6+B%R*Le,ue=.6+Math.floor(B/R)*Le,Ae=X.pose(Q);B++,X.setPose(Q,[ve,Ce-xe[1]-.004,ue],[0,0,0,1],!1);let we={};for(let Ge=0;Ge<70&&!we.id&&!we.why;Ge++)we=C.weld({kind:"part",id:Q,at:[ve,Ce-.001,ue]},qe),Me.t+=qe;we.id?J++:X.setPose(Q,Ae.p,Ae.q,!1)}return k.anchors(!0),J},stripRoom(H=10,j=3,k=!0){const C=u.sys,X=C.phys,Me=C.S,de=C.tiles,Ce={panels:0,holes:0,breach:!1},De=A=>{for(let J=0;J<4;J++)C.panels.cut(A.id,J,99);C.grab({kind:"plate",id:A.id});const B=Me.held;B&&(C.letGo(),X.setPose(B,[1.5+Ce.panels%5*1.05,.05+.03*Math.floor(Ce.panels/5),3.2],[0,0,0,1],!1),Ce.panels++)},Te=de.filter(A=>!A.hull&&A.u1-A.u0>.9&&A.v1-A.v0>.9),Le=["W","N","E","F","C","S"].flatMap(A=>Te.filter(B=>B.side===A).slice(0,2));for(const A of Le)Ce.panels<H&&De(A);const R=(A,B,J,Q,xe)=>[...Array(10).keys()].map(ve=>{const ue=ve/10*Math.PI*2;return[Math.cos(ue)*xe,Math.sin(ue)*xe]});for(const A of["sheet1","table.top","door_a.door","cupboard.leaf0","cupboard.l"]){if(Ce.holes>=j||!X.has(A))continue;const B=X.half(A),J=B.indexOf(Math.min(...B)),Q=[0,0,0];Q[J]=1;const xe=[0,0,0];xe[J]=B[J];const ve=Math.min(...B.filter((ue,Ae)=>Ae!==J))*.55;C.cutter.holeAt(A,Q,xe,R(0,0,0,0,ve))&&Ce.holes++}if(k){const A=de.find(B=>B.hull&&Me.openTiles.includes(B.tileOf));A&&(C.blowHull(A.id),Ce.breach=!0)}return Ce},stats(){const H=u.phys.stats(),j=u.view.stats();return{phys:Jo,tier:Ni,bodies:H,tris:j.tris,meshes:j.meshes,batches:j.batches,members:j.members,doubled:j.doubled,plan:j.plan,planN:j.planN,buildMs:+u.buildMs.toFixed(1),geometries:e.info.memory.geometries,textures:e.info.memory.textures,heapMB:performance.memory?+(performance.memory.usedJSHeapSize/1048576).toFixed(1):null,physP95:+te(ke.phys).toFixed(3),frameP95:+te(ke.frame).toFixed(2),fps:Ke?+Ke.toFixed(1):null}},nan(){const H=[];return r.updateMatrixWorld(!0),r.traverse(j=>{j.matrixWorld.elements.some(k=>!Number.isFinite(k))&&H.push(j.type+":"+(j.userData.part||j.userData.door||j.userData.hatch||j.name||""))}),{objects:H.slice(0,20),cam:o.matrixWorld.elements.every(Number.isFinite),lights:u.view.pool.spots.concat(u.view.pool.points).map(j=>[+j.intensity.toFixed(2),j.position.toArray().every(Number.isFinite)])}},gl(){return{lost:t.lost,restored:t.restored,programs:(e.info.programs||[]).length,shadows:u.view.pool.spots.map(H=>H.shadow.needsUpdate),calls:ut}},perfReset(){ke.frame.length=0,ke.phys.length=0},perfRun(H=120){const j=[];for(let k=0;k<H;k++)_t(qe),ft+=qe,j.push(ke.phys[ke.phys.length-1]);return{physP95:+te(j).toFixed(3),physMax:+Math.max(...j).toFixed(3)}},frameRun(H=10){const j=[],k=[],C=e.getContext(),X=new Uint8Array(4);for(let de=0;de<H;de++){const Ce=performance.now();_t(qe),ft+=qe;const De=bt(ft);k.push(performance.now()-Ce),C.readPixels(0,0,1,1,C.RGBA,C.UNSIGNED_BYTE,X),j.push(performance.now()-Ce),ut=De.calls}const Me=j.slice().sort((de,Ce)=>de-Ce);return{frameP95:+te(j).toFixed(1),frameP50:+Me[Math.floor(H/2)].toFixed(1),cpuP50:+k.slice().sort((de,Ce)=>de-Ce)[Math.floor(H/2)].toFixed(1),cpuP95:+te(k).toFixed(1),calls:ut}},cutMany(H){const j=u.sys.cutter,k=u.sys.phys,C=u.sys.S;for(let X=0;X<400&&C.pieces.size<H;X++){const Me=k.bodies().filter(Ce=>j.canSplit(Ce)).map(Ce=>({id:Ce,h:k.half(Ce)})).sort((Ce,De)=>De.h[0]*De.h[1]*De.h[2]-Ce.h[0]*Ce.h[1]*Ce.h[2]);if(!Me.length)break;let de=!1;for(const{id:Ce,h:De}of Me){const Te=De.indexOf(Math.max(...De)),Le=[.25,.2,.15];if(Le[Te]=1,j.splitPart(Ce,Le,0)){de=!0;break}}if(!de)break}return C.pieces.size},snapshot(){return JSON.stringify(u.sys.snapshot())},async reload(H){const j=u.room,k={x:u.pl.x,z:u.pl.z,yaw:u.pl.yaw,pitch:u.pl.pitch},C=performance.now();P();const X=performance.now();return u=await w(j,H?JSON.parse(H):null),Object.assign(u.pl,k),bt(ft),{unloadMs:+(X-C).toFixed(1),loadMs:+(performance.now()-X).toFixed(1)}},fpsNow(){return tn=-1e9,He=Math.max(He,1),dt(performance.now()),document.getElementById("rfps").textContent},hud:()=>({target:document.getElementById("rtgt").textContent,hint:document.getElementById("rhint").hidden?"":document.getElementById("rhint").textContent,note:document.getElementById("rnote").hidden?"":document.getElementById("rnotet").textContent,msg:document.getElementById("rmsg").hidden?"":document.getElementById("rmsg").textContent,fps:(document.getElementById("rfps")||{}).textContent||"",fault:Ot.n}),sys:()=>u.sys,view:()=>u.view};if(window.__room=Et,bt(0),Mi.dataset.room="ready",Vf){const H=document.getElementById("rfps");H.hidden=!1,H.style.userSelect="text",H.style.pointerEvents="auto";const j=u.pl,k=j.yaw;await py({renderer:e,scene:r,camera:o,post:f,el:H,roomId:u.room.id,tier:Ni,dprMax:devicePixelRatio,frames:Math.max(1,Math.min(30,parseInt(un.get("pn")||"15",10)||15)),lights:[...u.view.pool.spots,...u.view.pool.points,c],views:["вход","назад"],pose:C=>{j.yaw=C==="назад"?k+Math.PI:k,bt(ft)},renderScene:()=>bt(ft)})}}Fy().catch(Ny);
